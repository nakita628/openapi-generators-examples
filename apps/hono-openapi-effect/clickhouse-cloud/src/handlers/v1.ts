import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ScalingScheduleSchema,
  ScalingSchedulePostRequestSchema,
  ServiceSchema,
  PrivateEndpointConfigSchema,
  ServiceQueryAPIEndpointSchema,
  InstancePrivateEndpointSchema,
  ByocConfigSchema,
  ByocInfrastructureEnrollmentTokenSchema,
  OrganizationSchema,
  OrganizationCloudRegionPrivateEndpointConfigSchema,
  PrometheusDiscoveryTargetGroupSchema,
  ByocInfrastructureValidationSchema,
  ByocInfrastructureTagsResponseSchema,
  ByocInfrastructurePrivateEndpointConfigSchema,
  ByocInfrastructureDetailsSchema,
  ByocInfrastructureProgressSchema,
  RBACRoleSchema,
  RoleCreateRequestSchema,
  RoleUpdateRequestSchema,
  UsageCostSchema,
  CreateReversePrivateEndpointSchema,
  UpdateReversePrivateEndpointSchema,
  ReversePrivateEndpointSchema,
  ClickPipesServiceContextSchema,
  ClickPipeSettingsSchema,
  ClickPipeSchema,
  ClickPipeSettingsPutRequestSchema,
  ClickPipesCdcScalingSchema,
  ClickPipeSchemaDiscoveryResponseSchema,
  ActivitySchema,
  BackupBucketSchema,
  BackupBucketPostRequestSchema,
  BackupBucketPatchRequestSchema,
  BackupConfigurationSchema,
  BackupSchema,
  SnapshotSchema,
  NotificationSchema,
  SnapshotConfigurationSchema,
  ReplicaAwareRoutingSchema,
  ReplicaAwareRoutingPatchRequestSchema,
  ClickStackAlertResponseSchema,
  ClickStackCreateAlertRequestSchema,
  ClickStackUpdateAlertRequestSchema,
  ClickStackCreateDashboardRequestSchema,
  ClickStackValidateDashboardResponseSchema,
  ClickStackUpdateDashboardRequestSchema,
  ClickStackDashboardResponseSchema,
  ClickStackRoleSchema,
  ClickStackCreateRoleRequestSchema,
  ClickStackUpdateRoleRequestSchema,
  ClickStackSavedSearchSchema,
  ClickStackSavedSearchInputSchema,
  ClickStackSourceSchema,
  ClickStackWebhookSchema,
  ClickStackWebhookInputSchema,
  ClickStackSilenceAlertRequestSchema,
  ClickStackValidateWebhookResponseSchema,
  MemberSchema,
  InvitationSchema,
  ApiKeySchema,
  ByocCustomerAuthorizedAccessSchema,
  ByocCustomerAuthorizedAccessPatchRequestSchema,
  WhoamiSchema,
  NotificationSettingSchema,
  MemberNotificationSettingsPatchResponseSchema,
  NotificationTypeSchema,
  PublicPreviewSchema,
  OrganizationQuotaSchema,
  ServiceProfileSchema,
  ActiveBalancesSchema,
  CreditBalancesSchema,
  InferenceUsageCostSchema,
  ServiceClickhouseSettingSchema,
  ServiceClickhouseSettingsListSchema,
  ServiceClickhouseSettingsPatchResponseSchema,
  ServiceClickhouseSettingDeleteResponseSchema,
  ServiceClickhouseSettingsSchemaSchema,
  PostgresServiceSchema,
  PostgresServicePostRequestSchema,
  PostgresServicePatchRequestSchema,
  PostgresServiceRestoreRequestSchema,
  PostgresServiceSetPasswordSchema,
  PostgresServicePasswordResourceSchema,
  PostgresServiceListItemSchema,
  PostgresServiceSetStateSchema,
  PostgresServiceReadReplicaRequestSchema,
  PostgresInstanceConfigSchema,
  PostgresInstanceUpdateConfigResponseSchema,
  PostgresPrivateEndpointSchema,
  PostgresPrivateEndpointPostRequestSchema,
  PostgresPrivateEndpointPatchRequestSchema,
  PostgresBackupSchema,
  PostgresMetricsSchema,
  PostgresSlowQueryPatternSchema,
  PostgresSlowQueryPatternDetailSchema,
  PostgresLogEntrySchema,
  PostgresBlockingQuerySchema,
  UpgradeWindowSchema,
  UpgradeWindowPutRequestSchema,
  JwtProviderSchema,
  JwtProviderPostRequestSchema,
  JwtProviderPutRequestSchema,
  OrganizationPatchRequestSchema,
  PublicPreviewPatchRequestSchema,
  InstanceServiceQueryApiEndpointsPostRequestSchema,
  ServicePostResponseSchema,
  ServicePostRequestSchema,
  ServicePatchRequestSchema,
  ServiceStatePatchRequestSchema,
  ServiceScalingPatchRequestSchema,
  ServiceScalingPatchResponseSchema,
  ServiceReplicaScalingPatchRequestSchema,
  ServicePasswordPatchResponseSchema,
  ServicePasswordPatchRequestSchema,
  ServicPrivateEndpointePostRequestSchema,
  ServiceClickhouseSettingsPatchRequestSchema,
  BackupConfigurationPatchRequestSchema,
  SnapshotConfigurationPatchRequestSchema,
  ApiKeyPostResponseSchema,
  ApiKeyPostRequestSchema,
  ApiKeyPatchRequestSchema,
  MemberPatchRequestSchema,
  InvitationPostRequestSchema,
  MemberNotificationSettingsPatchRequestSchema,
  ClickPipePostRequestSchema,
  ClickPipeSchemaDiscoveryRequestSchema,
  ClickPipePatchRequestSchema,
  ClickPipeScalingPatchRequestSchema,
  ClickPipeStatePatchRequestSchema,
  ClickPipesCdcScalingPatchRequestSchema,
  ByocInfrastructurePostRequestSchema,
  ByocInfrastructureValidatePostRequestSchema,
  ByocInfrastructureEnrollmentTokenPostRequestSchema,
  ByocInfrastructurePatchRequestSchema,
  PublicQueryApiEndpointRequestSchema,
  PublicSavedQueryRequestSchema,
  UdfCreateRequestSchema,
  UdfVersionCreateRequestSchema,
  PublicQueryApiEndpointListItemSchema,
  PublicQueryApiEndpointSchema,
  PublicSavedQueryListItemSchema,
  PublicSavedQuerySchema,
  UdfUploadSessionSchema,
  UdfSchema,
  UdfAttachmentSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/whoami',
    describeRoute({
      summary: 'Resolve the caller identity',
      description:
        '**Disclaimer:** This beta endpoint is evolving; the API contract may change. <br /><br /> Returns the identity of the authenticated caller. For a user (JWT or clickhousectl token) the result carries the user fields; for an organization API key it carries the key fields instead. Use `actorType` to tell the two apart.',
      operationId: 'whoamiGet',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(WhoamiSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      tags: ['User management'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations',
    describeRoute({
      summary: 'Get list of available organizations',
      description:
        'Returns the organizations available to the caller, oldest first. An API key resolves to the single organization it belongs to; a user token returns every organization the user is a member of. Results are capped at `limit` (default 250) per page; the server may return fewer and caps the value at its own maximum. Every response carries `limit` and `nextCursor`; pass `nextCursor` as the `cursor` query parameter to fetch the next page, repeating until it is null.',
      operationId: 'organizationGetList',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(Schema.Array(OrganizationSchema)),
                    limit: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Maximum number of results returned in this page.',
                      }),
                    ),
                    nextCursor: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description:
                          'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      tags: ['Organization'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(250))),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId',
    describeRoute({
      summary: 'Get organization details',
      description:
        'Returns details of a single organization. In order to get the details, the auth key must belong to the organization.',
      operationId: 'organizationGet',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(OrganizationSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:organization:view'] }],
      tags: ['Organization'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId',
    describeRoute({
      summary: 'Update organization details',
      description: 'Updates organization fields. Requires ADMIN auth key role.',
      operationId: 'organizationUpdate',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(OrganizationSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:organization:manage'] }],
      tags: ['Organization'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(OrganizationPatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/prometheus',
    describeRoute({
      summary: 'Get organization metrics',
      description:
        '**Deprecated.** This endpoint is disabled on 1 January 2027. It is already disabled for new organizations.\n\nMigrate before then to the service discovery endpoint, `GET /v1/organizations/{organizationId}/prometheus/discovery`. It returns one scrape target per service in the [`http_sd`](https://prometheus.io/docs/prometheus/latest/http_sd/) format, and Prometheus picks up new and deleted services automatically. The [Prometheus integration guide](https://clickhouse.com/docs/integrations/prometheus) has a `prometheus.yml` example.\n\nIf you need this endpoint after 1 January 2027, contact ClickHouse support to have it enabled for your organization.\n\nReturns Prometheus metrics for the services in the organization. Only services the API key is authorized to view are included.',
      operationId: 'organizationPrometheusGet',
      responses: {
        '200': {
          description: 'Successful response',
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      deprecated: true,
      tags: ['Prometheus'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ filtered_metrics: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/prometheus/discovery',
    describeRoute({
      summary: 'Get Prometheus service discovery targets',
      description:
        'Returns one Prometheus scrape target per service in the organization, in the [HTTP service discovery](https://prometheus.io/docs/prometheus/latest/http_sd/) (`http_sd`) format. Only services the API key is authorized to view are included; services that are being deleted or have been deleted are omitted.\n\nPoint an [`http_sd_configs`](https://prometheus.io/docs/prometheus/latest/configuration/configuration/#http_sd_config) job at this endpoint to discover and scrape all services in the organization automatically. Prometheus refreshes the target list on every discovery poll, so newly created and deleted services are picked up without configuration changes.\n\nFilter targets in `relabel_configs` by `__meta_clickhouse_region`, `__meta_clickhouse_provider` or `__meta_clickhouse_tag_<key>`. Invalid label name characters in tag keys become `_`. `__meta_clickhouse_tagpresent_<key>` is `true` for every tag, including tags without a value.\n\nDiscovered targets scrape with `filtered_metrics=true` by default; pass `?filtered_metrics=false` to this endpoint to discover unfiltered targets. See the [Prometheus integration guide](https://clickhouse.com/docs/integrations/prometheus) for more on the exported metrics.',
      operationId: 'organizationPrometheusDiscoveryGet',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(PrometheusDiscoveryTargetGroupSchema)),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      tags: ['Prometheus'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ filtered_metrics: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/roles',
    describeRoute({
      summary: 'List all available roles for an organization',
      description:
        'Returns available roles (system + custom) for an organization, ordered by unique role ID ascending. Results are capped at `limit` (default and maximum 250) per page. Pass `nextCursor` as the `cursor` query parameter to fetch the next page until it is null.',
      operationId: 'organizationRolesGetList',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(Schema.Array(RBACRoleSchema)),
                    limit: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Maximum number of results returned in this page.',
                      }),
                    ),
                    nextCursor: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description:
                          'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:organization:manage'] }],
      tags: ['Role Management'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(250))),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/roles',
    describeRoute({
      summary: 'Create a new role',
      description:
        'Creates a new custom role for an organization with specified policies and actors.',
      operationId: 'organizationRolePost',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(RBACRoleSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:organization:manage'] }],
      tags: ['Role Management'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(RoleCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/roles/:roleId',
    describeRoute({
      summary: 'Get role details',
      description: 'Returns details for a specific role.',
      operationId: 'organizationRoleGet',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(RBACRoleSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:organization:manage'] }],
      tags: ['Role Management'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          roleId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/roles/:roleId',
    describeRoute({
      summary: 'Delete a role',
      description:
        'Deletes an existing custom role. System roles cannot be deleted. This operation will remove the role and all its associated policies.',
      operationId: 'organizationRoleDelete',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:organization:manage'] }],
      tags: ['Role Management'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          roleId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/roles/:roleId',
    describeRoute({
      summary: 'Update a role',
      description:
        'Updates an existing custom role. System roles cannot be updated. All fields are optional - only provided fields will be updated.',
      operationId: 'organizationRolePatch',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(RBACRoleSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:organization:manage'] }],
      tags: ['Role Management'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          roleId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(RoleUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/quotas',
    describeRoute({
      summary: 'Get organization quotas',
      description:
        '**Disclaimer:** This beta endpoint is evolving; the API contract may change. <br /><br /> Returns the resource quotas enforced for the organization together with their current usage where available. Quotas that do not apply to the organization are omitted. Quota values reflect the limits currently enforced, so they can be polled to detect changes, for example after a billing status change. The response contains one entry per quota code; quotas enforced per resource may additionally appear under resource-scoped endpoints in the future.',
      operationId: 'organizationQuotasGetList',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(Schema.Array(OrganizationQuotaSchema)),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:organization:view'] }],
      tags: ['Organization'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/quotas/:quotaCode',
    describeRoute({
      summary: 'Get organization quota details',
      description:
        '**Disclaimer:** This beta endpoint is evolving; the API contract may change. <br /><br /> Returns a single organization quota identified by its quota code. Responds with a not found error when the quota code is unknown or the quota does not apply to the organization.',
      operationId: 'organizationQuotaGet',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(OrganizationQuotaSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:organization:view'] }],
      tags: ['Organization'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          quotaCode: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/serviceProfiles',
    describeRoute({
      summary: 'List available service profiles',
      description:
        'Returns the custom instance profiles the organization can use in a region. Pass byoc_id to list the profiles configured for a BYOC infrastructure; the region is then taken from the infrastructure and region_id may be omitted. v2-default (Gen 2 hardware) is listed for organizations with Gen 2 enabled and included in their plan (SCALE or ENTERPRISE) or settings, in AWS regions where Gen 2 is available, and never for BYOC infrastructure. Some other profiles have their own availability rules; every other profile, v1-default included, is listed only when the organization has custom hardware profiles (through its plan or a per-organization override).',
      operationId: 'serviceProfilesList',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(Schema.Array(ServiceProfileSchema)),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:organization:view'] }],
      tags: ['Service'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          region_id: Schema.optionalKey(Schema.String),
          byoc_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/previews',
    describeRoute({
      summary: 'Get list of organization preview features',
      description:
        '**Disclaimer:** This beta endpoint is evolving; the API contract may change. <br /><br /> Returns the preview features offered to the organization, with whether each one is on and whether the caller can switch it.',
      operationId: 'organizationPublicPreviewsGetList',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(Schema.Array(PublicPreviewSchema)),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:organization:view'] }],
      tags: ['Organization'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/previews/:previewId',
    describeRoute({
      summary: 'Update organization preview feature',
      description:
        '**Disclaimer:** This beta endpoint is evolving; the API contract may change. <br /><br /> Switches a preview feature on or off for the organization. Use an ID returned by the list endpoint; an unknown ID returns 404. Only previews offered to the organization can be switched on, otherwise the request returns 403; switching off is always allowed.',
      operationId: 'organizationPublicPreviewPatch',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(PublicPreviewSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:organization:manage'] }],
      tags: ['Organization'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          previewId: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PublicPreviewPatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services',
    describeRoute({
      summary: 'List of organization services',
      description: 'Returns a list of all services in the organization.',
      operationId: 'instanceGetList',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(Schema.Array(ServiceSchema)),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      tags: ['Service'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services',
    describeRoute({
      summary: 'Create new service',
      description:
        'Creates a new service in the organization, and returns the current service state and a password to access the service. The service is started asynchronously.',
      operationId: 'instanceCreate',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(ServicePostResponseSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [
        {
          basicAuth: ['control-plane:organization:create-service', 'control-plane:service:manage'],
        },
      ],
      tags: ['Service'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ServicePostRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId',
    describeRoute({
      summary: 'Get service details',
      description: 'Returns a service that belongs to the organization',
      operationId: 'instanceGet',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(ServiceSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:view'] }],
      tags: ['Service'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId',
    describeRoute({
      summary: 'Delete service',
      description:
        'Deletes the service. The service must be in stopped state and is deleted asynchronously after this method call. Returns 409 if deletion protection is enabled for the service.',
      operationId: 'instanceDelete',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:delete'] }],
      tags: ['Service'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId',
    describeRoute({
      summary: 'Update service basic details',
      description: 'Updates basic service details like service name or IP access list.',
      operationId: 'instanceUpdate',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(ServiceSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage'] }],
      tags: ['Service'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ServicePatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/privateEndpointConfig',
    describeRoute({
      summary: 'Get private endpoint configuration',
      description: 'Information required to set up a private endpoint',
      operationId: 'instancePrivateEndpointConfigGet',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(PrivateEndpointConfigSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:view-private-endpoints'] }],
      tags: ['Service'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/serviceQueryEndpoint',
    describeRoute({
      summary: 'Get the service query endpoint for a given instance',
      description:
        'Get the configuration for the service query endpoint that allows executing queries via API.',
      operationId: 'instanceQueryEndpointGet',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(ServiceQueryAPIEndpointSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:view-query-api-endpoints'] }],
      tags: ['Service'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/serviceQueryEndpoint',
    describeRoute({
      summary: 'Upsert the service query endpoint for a given instance',
      description: 'Create the service query endpoint that allows executing queries via API.',
      operationId: 'instanceQueryEndpointUpsert',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(ServiceQueryAPIEndpointSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage-query-api-endpoints'] }],
      tags: ['Service'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(InstanceServiceQueryApiEndpointsPostRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/serviceQueryEndpoint',
    describeRoute({
      summary: 'Delete the service query endpoint for a given instance',
      description: 'Removes the service query endpoint.',
      operationId: 'instanceQueryEndpointDelete',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage-query-api-endpoints'] }],
      tags: ['Service'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/state',
    describeRoute({
      summary: 'Update service state',
      description:
        'Starts, stops, or wakes a service. The `start` and `stop` commands require the `control-plane:service:manage` permission on the service. The `awake` command requires only `control-plane:service:view` and applies to an idle service; it does not start a stopped service.',
      operationId: 'instanceStateUpdate',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(ServiceSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      tags: ['Service'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ServiceStatePatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/scaling',
    describeRoute({
      summary: 'Update service auto scaling settings',
      description:
        'Updates minimum and maximum total memory limits and idle mode scaling behavior for the service. The memory settings are available only for "production" services and must be a multiple of 12 starting from 24GB. Gen 2 (v2-default) services use a fixed size and cannot idle: minTotalMemoryGb must equal maxTotalMemoryGb and idleScaling cannot be true.',
      operationId: 'instanceScalingUpdate',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(ServiceSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage-scaling-config'] }],
      deprecated: true,
      tags: ['Service'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ServiceScalingPatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/replicaScaling',
    describeRoute({
      summary: 'Update service auto scaling settings',
      description:
        'Updates minimum and maximum memory limits per replica and idle mode scaling behavior for the service. Supports both vertical autoscaling (fixed replica count, variable memory) and horizontal autoscaling (variable replica count, fixed memory). The memory settings are available only for "production" services and must be a multiple of 4 starting from 8GB. For horizontal autoscaling (autoscalingMode "horizontal" with minReplicas/maxReplicas), contact support to enable the feature for your organization. An optional profile changes the custom instance profile in place. Omit it to keep the current profile. On a BYOC service, equal memory values without a profile must be one of the following sizes: 48, 116, 172, 232; send a BYOC profile to pin a size from the infrastructure\'s catalogue. When BYOC vertical autoscaling is enabled for the organization (contact support), a minReplicaMemoryGb lower than maxReplicaMemoryGb scales the service vertically between sizes listed by the serviceProfiles endpoint; this unpins any BYOC profile, and the service then reports \'v1-default\'. Gen 2 (v2-default) services use a fixed size and cannot idle: minReplicaMemoryGb must equal maxReplicaMemoryGb, the replica count is fixed (numReplicas, or equal minReplicas and maxReplicas in either mode), and idleScaling cannot be true.',
      operationId: 'instanceReplicaScalingUpdate',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(ServiceScalingPatchResponseSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage-scaling-config'] }],
      tags: ['Service'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ServiceReplicaScalingPatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/password',
    describeRoute({
      summary: 'Update service password',
      description: 'Sets a new password for the service',
      operationId: 'instancePasswordUpdate',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(ServicePasswordPatchResponseSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage'] }],
      tags: ['Service'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ServicePasswordPatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/privateEndpoint',
    describeRoute({
      summary: 'Create a private endpoint',
      description:
        'Create a new private endpoint. The private endpoint will be associated with this service and organization',
      operationId: 'instancePrivateEndpointCreate',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(InstancePrivateEndpointSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage-private-endpoints'] }],
      tags: ['Service'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ServicPrivateEndpointePostRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/prometheus',
    describeRoute({
      summary: 'Get service metrics',
      description: 'Returns prometheus metrics for a service.',
      operationId: 'instancePrometheusGet',
      responses: {
        '200': {
          description: 'Successful response',
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:view'] }],
      tags: ['Prometheus'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ filtered_metrics: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/scalingSchedule',
    describeRoute({
      summary: 'Get service autoscaling schedule',
      description:
        'Returns the autoscaling schedule for a service. Returns 404 if no schedule has been configured or if the schedule was cleared. Requires the scheduled autoscaling feature to be enabled for the organization. On a Gen 2 (v2-default) service, no entry has a memory range, a replica range or idling on; fields an entry leaves to the base config are omitted.',
      operationId: 'scalingScheduleGet',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(ScalingScheduleSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:view'] }],
      tags: ['Service'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/scalingSchedule',
    describeRoute({
      summary: 'Create or replace service autoscaling schedule',
      description:
        'Creates or fully replaces the autoscaling schedule for a service. Pass an empty `entries` array to clear the schedule — a subsequent GET will return 404, and the response will contain an empty `baseConfig` (all fields absent). The base scaling config (applied when no entry is active) is managed separately via the `replicaScaling` endpoint. Requires the scheduled autoscaling feature to be enabled for the organization. Gen 2 (v2-default) services use a fixed size and cannot idle. An entry may leave out fields it takes from the base config, but each entry combined with those fields must have equal minReplicaMemoryGb and maxReplicaMemoryGb, a fixed replica count (numReplicas, or equal minReplicas and maxReplicas), and idling off; otherwise the request is rejected.',
      operationId: 'scalingScheduleUpsert',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(ScalingScheduleSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage-scaling-config'] }],
      tags: ['Service'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ScalingSchedulePostRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/scalingSchedule',
    describeRoute({
      summary: 'Delete service scheduled scaling',
      description:
        'Deletes the autoscaling schedule for a service. If a schedule entry is currently active, the base scaling config is restored to the instance before the schedule is removed. Returns 404 if no schedule exists. Requires the scheduled autoscaling feature to be enabled for the organization.',
      operationId: 'scalingScheduleDelete',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage-scaling-config'] }],
      tags: ['Service'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/upgradeWindow',
    describeRoute({
      summary: 'Get service upgrade window',
      description:
        'Returns the configured upgrade window for a service.\n\nErrors:\n- 401: missing, invalid, or disabled API key.\n- 403: caller lacks `control-plane:service:view` on the service.\n- 404: service does not exist, is not visible to the caller, or no upgrade window has been configured.',
      operationId: 'upgradeWindowGet',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(UpgradeWindowSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:view'] }],
      tags: ['Service'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/organizations/:organizationId/services/:serviceId/upgradeWindow',
    describeRoute({
      summary: 'Set service upgrade window',
      description:
        'Creates or fully replaces the upgrade window for a service. The upgrade window currently lasts 6 hours from `startHourUtc`. The upgrade window can only be set on primary services; secondary services inherit the primary service window.\n\nErrors:\n- 400: invalid field values (`weekday` not in 0–6, `startHourUtc` not in {0, 6, 12, 18}), or the service is a secondary service.\n- 401: missing, invalid, or disabled API key.\n- 403: caller lacks `control-plane:service:manage` on the service, or the organization does not have the scheduled upgrades feature enabled.\n- 404: service does not exist or is not visible to the caller.',
      operationId: 'upgradeWindowUpdate',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(UpgradeWindowSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage'] }],
      tags: ['Service'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpgradeWindowPutRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/upgradeWindow',
    describeRoute({
      summary: 'Delete service upgrade window',
      description:
        'Deletes the upgrade window for a service, restoring the default scheduling behaviour. The upgrade window can only be deleted on primary services. Deletion succeeds even if the organization has lost the scheduled upgrades entitlement, so a window can be cleared after entitlement loss.\n\nErrors:\n- 400: the service is a secondary service.\n- 401: missing, invalid, or disabled API key.\n- 403: caller lacks `control-plane:service:manage` on the service.\n- 404: service does not exist, is not visible to the caller, or no upgrade window is configured.',
      operationId: 'upgradeWindowDelete',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage'] }],
      tags: ['Service'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/jwtProviders',
    describeRoute({
      summary: 'List service JWT providers',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Returns the JWT authentication providers configured on the service. A service has at most 5 providers.\n\nErrors:\n- 401: missing, invalid, or disabled API key.\n- 403: caller lacks `control-plane:service:manage` on the service, or the organization does not have the JWT authentication providers feature (Enterprise tier).\n- 404: service does not exist or is not visible to the caller.',
      operationId: 'jwtProviderGetList',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(Schema.Array(JwtProviderSchema)),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage'] }],
      tags: ['Service'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/jwtProviders',
    describeRoute({
      summary: 'Create service JWT provider',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Adds a JWT authentication provider to the service. Users can then connect to the service with a JWT issued by the provider; they are signed in as the `default` user and receive the roles listed in the roles claim. The JWKS URL is fetched and validated before the provider is saved. If the service already has a provider with this name and the same configuration, the request succeeds without changing it, so it is safe to retry.\n\nErrors:\n- 400: invalid field values, the JWKS URL is unreachable or does not return a key set with a supported signing key, or the service already has 5 providers.\n- 401: missing, invalid, or disabled API key.\n- 403: caller lacks `control-plane:service:manage` on the service, or the organization does not have the JWT authentication providers feature (Enterprise tier).\n- 404: service does not exist or is not visible to the caller.\n- 409: the service already has a provider with this name and a different configuration.',
      operationId: 'jwtProviderCreate',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(JwtProviderSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage'] }],
      tags: ['Service'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(JwtProviderPostRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/jwtProviders/:jwtProviderName',
    describeRoute({
      summary: 'Get service JWT provider',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Returns a single JWT authentication provider of the service.\n\nErrors:\n- 400: invalid provider name.\n- 401: missing, invalid, or disabled API key.\n- 403: caller lacks `control-plane:service:manage` on the service, or the organization does not have the JWT authentication providers feature (Enterprise tier).\n- 404: service does not exist, is not visible to the caller, or has no provider with this name.',
      operationId: 'jwtProviderGet',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(JwtProviderSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage'] }],
      tags: ['Service'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          jwtProviderName: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/organizations/:organizationId/services/:serviceId/jwtProviders/:jwtProviderName',
    describeRoute({
      summary: 'Update service JWT provider',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Replaces the configuration of a JWT authentication provider. The JWKS URL is fetched and validated before the change is saved.\n\nErrors:\n- 400: invalid provider name or field values, or the JWKS URL is unreachable or does not return a key set with a supported signing key.\n- 401: missing, invalid, or disabled API key.\n- 403: caller lacks `control-plane:service:manage` on the service, or the organization does not have the JWT authentication providers feature (Enterprise tier).\n- 404: service does not exist, is not visible to the caller, or has no provider with this name.',
      operationId: 'jwtProviderUpdate',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(JwtProviderSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage'] }],
      tags: ['Service'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          jwtProviderName: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(JwtProviderPutRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/jwtProviders/:jwtProviderName',
    describeRoute({
      summary: 'Delete service JWT provider',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Removes a JWT authentication provider from the service. Tokens issued by the provider are no longer accepted.\n\nErrors:\n- 400: invalid provider name.\n- 401: missing, invalid, or disabled API key.\n- 403: caller lacks `control-plane:service:manage` on the service, or the organization does not have the JWT authentication providers feature (Enterprise tier).\n- 404: service does not exist, is not visible to the caller, or has no provider with this name.',
      operationId: 'jwtProviderDelete',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage'] }],
      tags: ['Service'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          jwtProviderName: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickhouseSettings',
    describeRoute({
      summary: 'List ClickHouse settings',
      description:
        '**Disclaimer:** This beta endpoint is evolving; the API contract may change. <br /><br /> Returns the configured ClickHouse settings for the service. Only settings that have been explicitly set are included.',
      operationId: 'serviceClickhouseSettingsListGet',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(ServiceClickhouseSettingsListSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:view'] }],
      tags: ['Service'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/clickhouseSettings',
    describeRoute({
      summary: 'Update ClickHouse settings',
      description:
        '**Disclaimer:** This beta endpoint is evolving; the API contract may change. <br /><br /> Updates one or more ClickHouse settings for the service. To reset a setting to its platform default, use the [DELETE single setting](#tag/Service/operation/serviceClickhouseSettingDelete) endpoint. Use the [schema endpoint](#tag/Service/operation/serviceClickhouseSettingsSchemaGet) to discover which settings are configurable.',
      operationId: 'serviceClickhouseSettingsUpdate',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(ServiceClickhouseSettingsPatchResponseSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage'] }],
      tags: ['Service'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ServiceClickhouseSettingsPatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickhouseSettings/schema',
    describeRoute({
      summary: 'Get ClickHouse settings schema',
      description:
        '**Disclaimer:** This beta endpoint is evolving; the API contract may change. <br /><br /> Returns the schema of all configurable ClickHouse settings, including types, valid values, descriptions, and warnings.',
      operationId: 'serviceClickhouseSettingsSchemaGet',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(ServiceClickhouseSettingsSchemaSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:view'] }],
      tags: ['Service'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickhouseSettings/:settingName',
    describeRoute({
      summary: 'Get ClickHouse setting',
      description:
        '**Disclaimer:** This beta endpoint is evolving; the API contract may change. <br /><br /> Returns the current value of a ClickHouse setting for the service. Use the [schema endpoint](#tag/Service/operation/serviceClickhouseSettingsSchemaGet) to discover which settings are configurable.',
      operationId: 'serviceClickhouseSettingGet',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(ServiceClickhouseSettingSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:view'] }],
      tags: ['Service'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          settingName: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/clickhouseSettings/:settingName',
    describeRoute({
      summary: 'Reset ClickHouse setting to default',
      description:
        "**Disclaimer:** This beta endpoint is evolving; the API contract may change. <br /><br /> Removes a previously-configured ClickHouse setting, reverting its effective value to the platform default. The reset is applied before this endpoint responds, so the response `warnings` describe what happens next and cannot prevent it. To find out beforehand, check the setting's `warning` field in the [schema endpoint](#tag/Service/operation/serviceClickhouseSettingsSchemaGet) (`GET /v1/organizations/{organizationId}/services/{serviceId}/clickhouseSettings/schema`, one entry per setting in `settings`). It says whether changing or resetting the setting triggers a ClickHouse server rollout restart (e.g. `compatibility`, `keep_alive_timeout`, `mark_cache_ram_ratio`) or takes effect after a short delay. When the setting was configured, the response `warnings` repeat that same message. Deleting a setting that was never configured is a no-op (200 OK) and returns no warnings.",
      operationId: 'serviceClickhouseSettingDelete',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(ServiceClickhouseSettingDeleteResponseSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage'] }],
      tags: ['Service'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          settingName: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/backups',
    describeRoute({
      summary: 'List of service backups',
      description:
        'Returns a list of all backups for the service. The most recent backups comes first in the list.',
      operationId: 'backupGetList',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(Schema.Array(BackupSchema)),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:view-backups'] }],
      tags: ['Backup'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/backups/:backupId',
    describeRoute({
      summary: 'Get backup details',
      description: 'Returns a single backup info.',
      operationId: 'backupGet',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(BackupSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:view-backups'] }],
      tags: ['Backup'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          backupId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/snapshots',
    describeRoute({
      summary: 'List of service snapshots',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Returns a list of snapshots for the service, most recent first. Results are capped at `limit` (default 250) per page; the server may return fewer and caps the value at its own maximum. Every response carries `limit`, `totalCount` and `nextCursor`; pass `nextCursor` as the `cursor` query parameter to fetch the next page, repeating until it is null.',
      operationId: 'snapshotGetList',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(Schema.Array(SnapshotSchema)),
                    limit: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Maximum number of results returned in this page.',
                      }),
                    ),
                    totalCount: Schema.optionalKey(
                      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                        description:
                          'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
                      }),
                    ),
                    nextCursor: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description:
                          'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:view-snapshots'] }],
      tags: ['Snapshot'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(250))),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/snapshots/:snapshotId',
    describeRoute({
      summary: 'Get snapshot details',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Returns a single snapshot info.',
      operationId: 'snapshotGet',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(SnapshotSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:view-snapshots'] }],
      tags: ['Snapshot'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          snapshotId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/backupConfiguration',
    describeRoute({
      summary: 'Get service backup configuration',
      description: 'Returns the service backup configuration.',
      operationId: 'backupConfigurationGet',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(BackupConfigurationSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:view-backups'] }],
      tags: ['Backup'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/backupConfiguration',
    describeRoute({
      summary: 'Update service backup configuration',
      description:
        'Updates service backup configuration. Requires ADMIN auth key role. Setting the properties with null value, will reset the properties to theirs default values.',
      operationId: 'backupConfigurationUpdate',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(BackupConfigurationSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage-backups'] }],
      tags: ['Backup'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(BackupConfigurationPatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/snapshotConfiguration',
    describeRoute({
      summary: 'Get service snapshot configuration',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Returns the service snapshot configuration.',
      operationId: 'snapshotConfigurationGet',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(SnapshotConfigurationSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:view-snapshots'] }],
      tags: ['Snapshot'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/snapshotConfiguration',
    describeRoute({
      summary: 'Update service snapshot configuration',
      description:
        "**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Updates the service snapshot configuration. Requires ADMIN auth key role. Enables or disables scheduled snapshots and sets the cadence; when enabled, the resulting configuration (in minutes) must satisfy: gap must be one of 10, 20, 30, 60; timeFrame must be a whole number of days (a multiple of 1440), at least 1440; and timeFrame / gap (the number of snapshots the configuration keeps) must not exceed 300. Provide at least one of enabled, gap, timeFrame; omit a field to leave it unchanged (null is not accepted). Gap or timeFrame may be changed on its own; the rules are checked against the configuration that results from merging the request into the stored one. After a change to gap or timeFrame, snapshots taken under the previous configuration expire by the new timeFrame, and cleanup also deletes the oldest snapshots beyond the limit of 300, including ones still inside the new timeFrame. Enabling snapshots or changing the cadence requires an eligible organization (see the organization's capabilities.snapshots).",
      operationId: 'snapshotConfigurationUpdate',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(SnapshotConfigurationSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage-snapshots'] }],
      tags: ['Snapshot'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SnapshotConfigurationPatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/replicaAwareRouting',
    describeRoute({
      summary: 'Get replica aware routing',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Returns whether replica aware routing (sticky routing) is enabled for HTTP and native connections on the service.',
      operationId: 'replicaAwareRoutingGet',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(ReplicaAwareRoutingSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:view'] }],
      tags: ['Service'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/replicaAwareRouting',
    describeRoute({
      summary: 'Update replica aware routing',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Updates replica aware routing (sticky routing) for the service. Requires the organization feature to be enabled. Provide at least one of httpEnabled, nativeEnabled; omit a field to leave it unchanged.',
      operationId: 'replicaAwareRoutingUpdate',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(ReplicaAwareRoutingSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage'] }],
      tags: ['Service'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ReplicaAwareRoutingPatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/backupBucket',
    describeRoute({
      summary: 'Get service backup bucket',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Returns the service backup bucket.',
      operationId: 'backupBucketGet',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(BackupBucketSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:view-backups'] }],
      tags: ['Backup'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/backupBucket',
    describeRoute({
      summary: 'Create service backup bucket',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Create service backup bucket. Requires ADMIN auth key role.',
      operationId: 'backupBucketCreate',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(BackupBucketSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage-backups'] }],
      tags: ['Backup'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(BackupBucketPostRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/backupBucket',
    describeRoute({
      summary: 'Delete service backup bucket',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Delete service backup bucket. Requires ADMIN auth key role.',
      operationId: 'backupBucketDelete',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage-backups'] }],
      tags: ['Backup'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/backupBucket',
    describeRoute({
      summary: 'Update service backup bucket',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Update service backup bucket. Requires ADMIN auth key role. The secrets of the specified bucket provider are always required',
      operationId: 'backupBucketUpdate',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(BackupBucketSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage-backups'] }],
      tags: ['Backup'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(BackupBucketPatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/keys',
    describeRoute({
      summary: 'Get list of keys',
      description:
        'Returns a list of keys in the organization, ordered by creation date, oldest first. Results are capped at `limit` (default 250) per page; the server may return fewer and caps the value at its own maximum. Every response carries `limit`, `totalCount` and `nextCursor`; pass `nextCursor` as the `cursor` query parameter to fetch the next page, repeating until it is null.',
      operationId: 'openapiKeyGetList',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(Schema.Array(ApiKeySchema)),
                    limit: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Maximum number of results returned in this page.',
                      }),
                    ),
                    totalCount: Schema.optionalKey(
                      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                        description:
                          'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
                      }),
                    ),
                    nextCursor: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description:
                          'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:organization:view-api-keys'] }],
      tags: ['API keys'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(250))),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/keys',
    describeRoute({
      summary: 'Create key',
      description: 'Creates new API key.',
      operationId: 'openapiKeyCreate',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(ApiKeyPostResponseSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:organization:create-api-keys'] }],
      tags: ['API keys'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ApiKeyPostRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/keys/:keyId',
    describeRoute({
      summary: 'Get key details',
      description: 'Returns a single key details.',
      operationId: 'openapiKeyGet',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(ApiKeySchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:organization:view-api-keys'] }],
      tags: ['API keys'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          keyId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/keys/:keyId',
    describeRoute({
      summary: 'Delete key',
      description:
        'Deletes API key. Only a key not used to authenticate the active request can be deleted.',
      operationId: 'openapiKeyDelete',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:organization:view-api-keys'] }],
      tags: ['API keys'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          keyId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/keys/:keyId',
    describeRoute({
      summary: 'Update key',
      description: 'Updates API key properties.',
      operationId: 'openapiKeyUpdate',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(ApiKeySchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:organization:view-api-keys'] }],
      tags: ['API keys'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          keyId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ApiKeyPatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/members',
    describeRoute({
      summary: 'List organization members',
      description: 'Returns a list of all members in the organization.',
      operationId: 'memberGetList',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(Schema.Array(MemberSchema)),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:organization:view'] }],
      tags: ['User management'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/members/:userId',
    describeRoute({
      summary: 'Get member details',
      description: 'Returns a single organization member details.',
      operationId: 'memberGet',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(MemberSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:organization:view'] }],
      tags: ['User management'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          userId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/members/:userId',
    describeRoute({
      summary: 'Remove an organization member',
      description: 'Removes a user from the organization',
      operationId: 'memberDelete',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:organization:manage'] }],
      tags: ['User management'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          userId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/members/:userId',
    describeRoute({
      summary: 'Update organization member',
      description: 'Updates organization member role.',
      operationId: 'memberUpdate',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(MemberSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:organization:manage'] }],
      tags: ['User management'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          userId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(MemberPatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/invitations',
    describeRoute({
      summary: 'List all invitations',
      description: 'Returns list of all organization invitations.',
      operationId: 'invitationGetList',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(Schema.Array(InvitationSchema)),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:organization:view'] }],
      tags: ['User management'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/invitations',
    describeRoute({
      summary: 'Create an invitation',
      description: 'Creates organization invitation.',
      operationId: 'invitationCreate',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(InvitationSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:organization:manage'] }],
      tags: ['User management'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(InvitationPostRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/invitations/:invitationId',
    describeRoute({
      summary: 'Get invitation details',
      description: 'Returns details for a single organization invitation.',
      operationId: 'invitationGet',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(InvitationSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:organization:view'] }],
      tags: ['User management'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          invitationId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/invitations/:invitationId',
    describeRoute({
      summary: 'Delete organization invitation',
      description: 'Deletes a single organization invitation.',
      operationId: 'invitationDelete',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:organization:manage'] }],
      tags: ['User management'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          invitationId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/activities',
    describeRoute({
      summary: 'List of organization activities',
      description: 'Returns a list of all organization activities.',
      operationId: 'activityGetList',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(Schema.Array(ActivitySchema)),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:organization:view-activities'] }],
      tags: ['Organization'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          to_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/activities/:activityId',
    describeRoute({
      summary: 'Organization activity',
      description: 'Returns a single organization activity by ID.',
      operationId: 'activityGet',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(ActivitySchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:organization:view-activities'] }],
      tags: ['Organization'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          activityId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/notifications',
    describeRoute({
      summary: 'List of organization notifications',
      description:
        '**Disclaimer:** This beta endpoint is evolving; the API contract may change. <br /><br /> Returns notifications for the organization, most recent first. Only notifications about resources the caller can access are returned, so two keys in the same organization can see different results. The [notification types endpoint](#tag/Notifications/operation/notificationTypesGetList) lists the types this organization can receive, so it shows what to expect here. Notifications are retained for 180 days. A page holds at most `limit` notifications (default 100, maximum 250; a larger value is clamped) and the server may return fewer. Every response carries `limit` and `nextCursor`; pass `nextCursor` as the `cursor` query parameter to fetch the next page, repeating until it is null.',
      operationId: 'notificationGetList',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(Schema.Array(NotificationSchema)),
                    limit: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Maximum number of results returned in this page.',
                      }),
                    ),
                    nextCursor: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description:
                          'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      tags: ['Notifications'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          cursor: Schema.optionalKey(Schema.String),
          severity: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['warning'] })),
          type: Schema.optionalKey(Schema.String),
          resource_id: Schema.optionalKey(Schema.String),
          resource_type: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['service'] }),
          ),
          from_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2026-10-01T00:00:00Z'] }),
          ),
          to_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2026-10-08T00:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/notificationTypes',
    describeRoute({
      summary: 'List notification types',
      description:
        '**Disclaimer:** This beta endpoint is evolving; the API contract may change. <br /><br /> Returns every notification type the organization is entitled to, each flagged with whether the caller may use it. Types the organization is not entitled to are omitted; types the caller lacks permission to use are returned with `isAvailable` set to false. Every type supports the `ui`, `email` and `slack` channels, so channels are a property of the API rather than of a type. The effective delivery default is a function of type, role and channel, so no per-type default is reported here.',
      operationId: 'notificationTypesGetList',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(Schema.Array(NotificationTypeSchema)),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:organization:view'] }],
      tags: ['Notifications'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/members/:userId/notificationSettings',
    describeRoute({
      summary: "List a member's notification settings",
      description:
        "**Disclaimer:** This beta endpoint is evolving; the API contract may change. <br /><br /> Returns the notification settings an organization member has explicitly chosen. A member who has never changed a setting has none, so an empty list means every notification follows the platform default for their role — it does not mean notifications are off. Settings for notification types the member cannot use are omitted, which depends on their permissions rather than the caller's. Slack is configured for the whole organization and never appears here. A page holds at most `limit` settings (default 100, maximum 250; a larger value is clamped) and the server may return fewer. Every response carries `limit` and `nextCursor`; pass `nextCursor` as the `cursor` query parameter to fetch the next page, repeating until it is null.",
      operationId: 'memberNotificationSettingsGetList',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(Schema.Array(NotificationSettingSchema)),
                    limit: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Maximum number of results returned in this page.',
                      }),
                    ),
                    nextCursor: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description:
                          'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:organization:view-notification-settings'] }],
      tags: ['Notifications'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          userId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          cursor: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['service_backup_failed'] }),
          ),
          resource_id: Schema.optionalKey(Schema.String),
          resource_type: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['service'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/members/:userId/notificationSettings',
    describeRoute({
      summary: "Update a member's notification settings",
      description:
        "**Disclaimer:** This beta endpoint is evolving; the API contract may change. <br /><br /> Sets the notification settings an organization member has explicitly chosen. Each rule names notification types, resources and channels, and applies one effect to every combination of them. A notification type no rule names keeps the setting it had, so this endpoint never has to carry a member's whole configuration. Three effects: 'enabled' and 'disabled' store an explicit choice, and 'inherit' removes the stored setting so the notification follows the platform default again. Sending the same body twice changes nothing the second time. The request either applies completely or changes nothing: a rule naming a notification type that does not exist, that the member cannot configure, or a resource the caller cannot access is rejected whole, as is a request that names the same type, resource and channel twice. A request carries at most 100 rules, addressing at most 1000 settings in total.",
      operationId: 'memberNotificationSettingsUpdate',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(MemberNotificationSettingsPatchResponseSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:organization:manage-notification-settings'] }],
      tags: ['Notifications'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          userId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(MemberNotificationSettingsPatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/usageCost',
    describeRoute({
      summary: 'Get organization usage costs',
      description:
        'Returns a grand total and a list of daily, per-entity organization usage cost records for the organization in the queried time period (maximum 31 days). All days in both the request and the response are evaluated based on the UTC timezone.',
      operationId: 'usageCostGet',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(UsageCostSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:organization:view'] }],
      tags: ['Billing'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          to_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          filter: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/inferenceUsageCost',
    describeRoute({
      summary: 'Get organization AI inference usage costs',
      description:
        '**Disclaimer:** This beta endpoint is evolving; the API contract may change. <br /><br /> Returns a grand total and a list of daily AI inference usage cost records for the organization in the queried time period (maximum 31 days). There is one record per day, provider and model. Each record lists the tokens used, the average price and the cost for each metric, such as input, output, cache read and each cache write duration. All costs are at list price. All days in both the request and the response are evaluated based on the UTC timezone.',
      operationId: 'inferenceUsageCostGet',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(InferenceUsageCostSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:organization:view-billing'] }],
      tags: ['Billing'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          to_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/activeBalances',
    describeRoute({
      summary: 'Get organization active prepaid balances',
      description:
        'DEPRECATED. Use the `/v1/organizations/{organizationId}/creditBalances` endpoint instead. <br /><br /> Returns the active prepaid credit balances for the organization, each with its own balance ID and remaining credits, along with the total remaining credits across all active balances. A balance is active when it has started, has not expired, and has credits remaining. Balances are ordered by expiration date, soonest first, and the returned page is capped at `limit` (default and maximum 100). When `totalCount` exceeds the number of returned balances, page with `limit`/`offset` to retrieve them all. `totalRemainingPrepaidCredits` always covers every active balance, not just the returned page.',
      operationId: 'activeBalancesGet',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(ActiveBalancesSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:organization:view-billing'] }],
      deprecated: true,
      tags: ['Billing'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/creditBalances',
    describeRoute({
      summary: 'Get organization active credit balances',
      description:
        '**Disclaimer:** This beta endpoint is evolving; the API contract may change. <br /><br /> Returns the active credit balances for the organization, each with its own balance ID, type and remaining credits, along with the total remaining credits across all of them. A balance is active when it has started, has not expired, and has credits remaining. Balances are ordered by expiration date, soonest first. The list is always present and is empty when the organization has no active balances.',
      operationId: 'creditBalancesGet',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(CreditBalancesSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:organization:view-billing'] }],
      tags: ['Billing'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes',
    describeRoute({
      summary: 'List ClickPipes',
      description:
        'Returns the ClickPipes in the specified service. If neither `limit` nor `cursor` is provided, returns all ClickPipes. In this case, `limit` and `totalCount` both equal the number of ClickPipes, and `nextCursor` is `null`. To paginate results, provide `limit` or `cursor`. Paginated results are sorted by creation date in descending order. Use `limit` to set the page size (default: 50). The server caps `limit` at its maximum page size and may return fewer results. Each response includes `limit`, `totalCount`, and `nextCursor`. To retrieve the next page, pass `nextCursor` as the `cursor` query parameter. Continue until `nextCursor` is `null`.',
      operationId: 'clickPipeGetList',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(Schema.Array(ClickPipeSchema)),
                    limit: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Maximum number of results returned in this page.',
                      }),
                    ),
                    totalCount: Schema.optionalKey(
                      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                        description:
                          'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
                      }),
                    ),
                    nextCursor: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description:
                          'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage-clickpipes'] }],
      tags: ['ClickPipes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes',
    describeRoute({
      summary: 'Create ClickPipe',
      description: 'Create a new ClickPipe.',
      operationId: 'clickPipeCreate',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(ClickPipeSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage-clickpipes'] }],
      tags: ['ClickPipes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ClickPipePostRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes/context',
    describeRoute({
      summary: 'Get ClickPipes service context',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Returns service-level ClickPipes capabilities and Beta workload identity context, including the GCP service account to grant access to customer source resources.',
      operationId: 'clickPipesServiceContextGet',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(ClickPipesServiceContextSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage-clickpipes'] }],
      tags: ['ClickPipes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes/:clickPipeId',
    describeRoute({
      summary: 'Get ClickPipe',
      description: 'Returns the specified ClickPipe.',
      operationId: 'clickPipeGet',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(ClickPipeSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage-clickpipes'] }],
      tags: ['ClickPipes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          clickPipeId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes/:clickPipeId',
    describeRoute({
      summary: 'Delete ClickPipe',
      description: 'Delete the specified ClickPipe.',
      operationId: 'clickPipeDelete',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage-clickpipes'] }],
      tags: ['ClickPipes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          clickPipeId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes/:clickPipeId',
    describeRoute({
      summary: 'Update ClickPipe',
      description:
        'Update the specified ClickPipe. Source fields not present in the per-source update schemas are immutable after creation. For Kafka sources, values submitted for immutable fields (type, format, brokers, topics, consumerGroup, offset, schemaRegistry, exactlyOnce, tombstoneMode) are not applied, except schema registry credentials, which are rejected.',
      operationId: 'clickPipeUpdate',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(ClickPipeSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage-clickpipes'] }],
      tags: ['ClickPipes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          clickPipeId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ClickPipePatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes/:clickPipeId/settings',
    describeRoute({
      summary: 'Get ClickPipe settings',
      description: 'Returns the advanced settings for the specified ClickPipe.',
      operationId: 'clickPipeSettingsGet',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(ClickPipeSettingsSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage-clickpipes'] }],
      tags: ['ClickPipes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          clickPipeId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes/:clickPipeId/settings',
    describeRoute({
      summary: 'Update ClickPipe settings',
      description:
        'Update the advanced settings for the specified ClickPipe. Send key-value pairs where values can be strings, numbers, or booleans. Omitted keys keep their current value. `null` is not accepted; to reset a setting, send its default value.',
      operationId: 'clickPipeSettingsUpdate',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(ClickPipeSettingsSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage-clickpipes'] }],
      tags: ['ClickPipes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          clickPipeId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ClickPipeSettingsPutRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes/schemaDiscovery',
    describeRoute({
      summary: 'Discover ClickPipe source schema',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Infers the schema (field names and ClickHouse data types) of a ClickPipe source without creating a pipe. Supported for Kafka, Kinesis, Pub/Sub, and object storage sources. Object storage inference runs on the destination service, which must be running.',
      operationId: 'clickPipeSchemaDiscovery',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(ClickPipeSchemaDiscoveryResponseSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage-clickpipes'] }],
      tags: ['ClickPipes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ClickPipeSchemaDiscoveryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes/:clickPipeId/scaling',
    describeRoute({
      summary: 'Update ClickPipe scaling',
      description:
        'Change scaling settings for the specified ClickPipe. This endpoint supports Kafka, Kinesis, and object storage pipes (S3, GCS, Azure Blob).\n\n**Note:** For database ClickPipes (PostgreSQL, MySQL, MongoDB, BigQuery), use the [Update CDC ClickPipes scaling](#tag/ClickPipes/operation/clickPipeCdcScalingUpdate) endpoint instead.',
      operationId: 'clickPipeScalingUpdate',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(ClickPipeSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage-clickpipes'] }],
      tags: ['ClickPipes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          clickPipeId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ClickPipeScalingPatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes/:clickPipeId/state',
    describeRoute({
      summary: 'Update ClickPipe state',
      description:
        'Start, stop or resync ClickPipe. Stopping a ClickPipe will stop the ingestion process from any state. Starting is allowed for ClickPipes in the "Stopped" state or with a "Failed" state. Resyncing is only for Postgres and MySQL pipes and can be done from any state.',
      operationId: 'clickPipeStateUpdate',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(ClickPipeSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage-clickpipes'] }],
      tags: ['ClickPipes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          clickPipeId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ClickPipeStatePatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipesCdcScaling',
    describeRoute({
      summary: 'Get CDC ClickPipes scaling',
      description:
        'Get scaling settings for database ClickPipes (PostgreSQL, MySQL, MongoDB, BigQuery).\n\nThe infrastructure is shared between all database ClickPipes in the service, both for initial load and CDC. For billing purposes, 2 CPU cores and 8 GB of RAM [correspond](https://clickhouse.com/docs/cloud/manage/billing/overview#clickpipes-for-postgres-cdc) to one compute unit.\n\n**Note:** For Kafka, Kinesis, and object storage pipes (S3, GCS, Azure Blob), see [Get ClickPipe](#tag/ClickPipes/operation/clickPipeGet).\n\n**This endpoint becomes available once at least one database ClickPipe was provisioned.**',
      operationId: 'clickPipeCdcScalingGet',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(ClickPipesCdcScalingSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage-clickpipes'] }],
      tags: ['ClickPipes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipesCdcScaling',
    describeRoute({
      summary: 'Update CDC ClickPipes scaling',
      description:
        'Update scaling settings for database ClickPipes (PostgreSQL, MySQL, MongoDB, BigQuery).\n\nThe infrastructure is shared between all database ClickPipes in the service, both for initial load and CDC. Scaling settings may take a few minutes to fully propagate.\n\nFor billing purposes, 2 CPU cores and 8 GB of RAM [correspond](https://clickhouse.com/docs/cloud/manage/billing/overview#clickpipes-for-postgres-cdc) to one compute unit. If your organization tier changes, database ClickPipes will be [rescaled](https://clickhouse.com/docs/cloud/manage/billing/overview#compute) appropriately.\n\n**Note:** For Kafka, Kinesis, and object storage pipes (S3, GCS, Azure Blob), see [Get ClickPipe](#tag/ClickPipes/operation/clickPipeGet).\n\n**This endpoint becomes available once at least one database ClickPipe was provisioned.**',
      operationId: 'clickPipeCdcScalingUpdate',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(ClickPipesCdcScalingSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage-clickpipes'] }],
      tags: ['ClickPipes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ClickPipesCdcScalingPatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/dashboards',
    describeRoute({
      summary: 'ClickStack: List Dashboards',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Retrieves a list of all dashboards for the authenticated team',
      operationId: 'clickStackListDashboards',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(Schema.Array(ClickStackDashboardResponseSchema)),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage-clickstack-api'] }],
      tags: ['ClickStack'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/dashboards',
    describeRoute({
      summary: 'ClickStack: Create Dashboard',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Creates a new dashboard',
      operationId: 'clickStackCreateDashboard',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(ClickStackDashboardResponseSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage-clickstack-api'] }],
      tags: ['ClickStack'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ClickStackCreateDashboardRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/dashboards/:clickStackDashboardId',
    describeRoute({
      summary: 'ClickStack: Get Dashboard',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Retrieves a specific dashboard by ID',
      operationId: 'clickStackGetDashboard',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(ClickStackDashboardResponseSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage-clickstack-api'] }],
      tags: ['ClickStack'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          clickStackDashboardId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/dashboards/:clickStackDashboardId',
    describeRoute({
      summary: 'ClickStack: Update Dashboard',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Updates an existing dashboard.  **Concurrency:** This endpoint does not support optimistic concurrency control. Concurrent PUT requests for the same dashboard may silently overwrite each other, which can leave orphan tile-to-container references on layout-shape edits. Clients should serialize edits to a given dashboard.',
      operationId: 'clickStackUpdateDashboard',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(ClickStackDashboardResponseSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage-clickstack-api'] }],
      tags: ['ClickStack'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          clickStackDashboardId: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ClickStackUpdateDashboardRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/dashboards/:clickStackDashboardId',
    describeRoute({
      summary: 'ClickStack: Delete Dashboard',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Deletes a dashboard',
      operationId: 'clickStackDeleteDashboard',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage-clickstack-api'] }],
      tags: ['ClickStack'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          clickStackDashboardId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/dashboards/validate',
    describeRoute({
      summary: 'ClickStack: Validate Dashboard',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Validates a dashboard body against the same schema and tile rules used by POST /api/v2/dashboards. The dashboard is **never persisted**. Use this endpoint at plan time (e.g. from a Terraform provider) to check that a dashboard configuration is valid before applying it.',
      operationId: 'clickStackValidateDashboard',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(ClickStackValidateDashboardResponseSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage-clickstack-api'] }],
      tags: ['ClickStack'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ClickStackCreateDashboardRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/alerts',
    describeRoute({
      summary: 'ClickStack: List Alerts',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Retrieves alerts for the authenticated team (paginated). Results are capped at `limit` (default and maximum 1000). When `totalCount` exceeds the number of returned items, page with `limit`/`offset` to retrieve them all. Optional filters narrow the result set, and `totalCount` counts only the matching alerts.',
      operationId: 'clickStackListAlerts',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(Schema.Array(ClickStackAlertResponseSchema)),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage-clickstack-api'] }],
      tags: ['ClickStack'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          tag: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 32, {
                      expected: 'a string of at most 32 characters',
                    }),
                  ),
                ).check(Schema.isMaxLength(50)),
              ),
            ),
          ),
          search: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 512, {
                expected: 'a string of at most 512 characters',
              }),
            ),
          ),
          source: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['saved_search', 'tile', 'inline']))),
            ),
          ),
          state: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['ALERT', 'OK', 'INSUFFICIENT_DATA', 'DISABLED', 'PENDING']),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/alerts',
    describeRoute({
      summary: 'ClickStack: Create Alert',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Creates a new alert',
      operationId: 'clickStackCreateAlert',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(ClickStackAlertResponseSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage-clickstack-api'] }],
      tags: ['ClickStack'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ClickStackCreateAlertRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/sources',
    describeRoute({
      summary: 'ClickStack: List Sources',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Retrieves a list of all sources for the authenticated team',
      operationId: 'clickStackListSources',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(Schema.Array(ClickStackSourceSchema)),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage-clickstack-api'] }],
      tags: ['ClickStack'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/sources',
    describeRoute({
      summary: 'ClickStack: Create Source',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Creates a new source.  The request body is a source object without the `id` field. If an `id` is sent anyway it is silently ignored (stripped before validation — the request is never rejected because of it). Granularity fields (`materializedViews[].minGranularity` and `metadataMaterializedViews.granularity`) accept the same short format the API returns (e.g. `5m`, `15s`, `1h`, `1d`).',
      operationId: 'clickStackCreateSource',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(ClickStackSourceSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage-clickstack-api'] }],
      tags: ['ClickStack'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ClickStackSourceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/sources/:clickStackSourceId',
    describeRoute({
      summary: 'ClickStack: Get Source',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Retrieves a specific source by ID',
      operationId: 'clickStackGetSource',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(ClickStackSourceSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage-clickstack-api'] }],
      tags: ['ClickStack'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          clickStackSourceId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/sources/:clickStackSourceId',
    describeRoute({
      summary: 'ClickStack: Update Source',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Updates an existing source. The full source object must be provided; this is a replace, not a patch.  The request body is a source object without the `id` field. If an `id` is sent anyway it is silently ignored (stripped before validation — never a 400); the path parameter alone identifies the source. Granularity fields (`materializedViews[].minGranularity` and `metadataMaterializedViews.granularity`) accept the same short format the API returns (e.g. `5m`, `15s`, `1h`, `1d`).',
      operationId: 'clickStackUpdateSource',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(ClickStackSourceSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage-clickstack-api'] }],
      tags: ['ClickStack'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          clickStackSourceId: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ClickStackSourceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/sources/:clickStackSourceId',
    describeRoute({
      summary: 'ClickStack: Delete Source',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Deletes a source',
      operationId: 'clickStackDeleteSource',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage-clickstack-api'] }],
      tags: ['ClickStack'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          clickStackSourceId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/alerts/:clickStackAlertId',
    describeRoute({
      summary: 'ClickStack: Get Alert',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Retrieves a specific alert by ID',
      operationId: 'clickStackGetAlert',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(ClickStackAlertResponseSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage-clickstack-api'] }],
      tags: ['ClickStack'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          clickStackAlertId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/alerts/:clickStackAlertId',
    describeRoute({
      summary: 'ClickStack: Update Alert',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Updates an existing alert',
      operationId: 'clickStackUpdateAlert',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(ClickStackAlertResponseSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage-clickstack-api'] }],
      tags: ['ClickStack'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          clickStackAlertId: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ClickStackUpdateAlertRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/alerts/:clickStackAlertId',
    describeRoute({
      summary: 'ClickStack: Delete Alert',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Deletes an alert',
      operationId: 'clickStackDeleteAlert',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage-clickstack-api'] }],
      tags: ['ClickStack'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          clickStackAlertId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/alerts/:clickStackAlertId/silenced',
    describeRoute({
      summary: 'ClickStack: Silence Alert',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Silences an alert until the given time. Notifications are suppressed while the alert is silenced.',
      operationId: 'clickStackSilenceAlert',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(ClickStackAlertResponseSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage-clickstack-api'] }],
      tags: ['ClickStack'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          clickStackAlertId: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ClickStackSilenceAlertRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/alerts/:clickStackAlertId/silenced',
    describeRoute({
      summary: 'ClickStack: Unsilence Alert',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Clears the silence on an alert so notifications resume',
      operationId: 'clickStackUnsilenceAlert',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage-clickstack-api'] }],
      tags: ['ClickStack'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          clickStackAlertId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/webhooks',
    describeRoute({
      summary: 'ClickStack: List Webhooks',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Retrieves webhooks for the authenticated team (paginated). Results are capped at `limit` (default and maximum 1000). When `totalCount` exceeds the number of returned items, page with `limit`/`offset` to retrieve them all.',
      operationId: 'clickStackListWebhooks',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(Schema.Array(ClickStackWebhookSchema)),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage-clickstack-api'] }],
      tags: ['ClickStack'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/webhooks',
    describeRoute({
      summary: 'ClickStack: Create Webhook',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Creates a new webhook for the authenticated team.',
      operationId: 'clickStackCreateWebhook',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(ClickStackWebhookSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage-clickstack-api'] }],
      tags: ['ClickStack'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ClickStackWebhookInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/webhooks/validate',
    describeRoute({
      summary: 'ClickStack: Validate Webhook',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Validates a webhook body against the same schema, URL rules, and body template check used by POST /api/v2/webhooks. The webhook is **never persisted**. Use this endpoint at plan time (e.g. from a Terraform provider) to check that a webhook configuration is valid before applying it. Name uniqueness is not checked.',
      operationId: 'clickStackValidateWebhook',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(ClickStackValidateWebhookResponseSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage-clickstack-api'] }],
      tags: ['ClickStack'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ClickStackWebhookInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/webhooks/:clickStackWebhookId',
    describeRoute({
      summary: 'ClickStack: Update Webhook',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Replaces an existing webhook. Readable optional fields (`description`, `body`) are a full replace: omitting them clears them. The write-only fields `headers` and `queryParams` are never returned on read, so omitting them preserves the stored values; send an explicit empty object (`{}`) to clear them. Exception: if the destination (`url` or `service`) changes, omitted `headers`/ `queryParams` are cleared rather than preserved so stored secrets are never forwarded to a new destination.',
      operationId: 'clickStackUpdateWebhook',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(ClickStackWebhookSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage-clickstack-api'] }],
      tags: ['ClickStack'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          clickStackWebhookId: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ClickStackWebhookInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/webhooks/:clickStackWebhookId',
    describeRoute({
      summary: 'ClickStack: Delete Webhook',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Deletes a webhook. Blocked with a 409 while any alert still references it — reassign or remove those alerts first — so deletion never leaves an alert pointing at a missing webhook (which would silently drop notifications). Mirrors the internal webhook delete guard.',
      operationId: 'clickStackDeleteWebhook',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage-clickstack-api'] }],
      tags: ['ClickStack'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          clickStackWebhookId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/roles',
    describeRoute({
      summary: 'ClickStack: List Roles',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Retrieves all roles for the authenticated team, including predefined roles.',
      operationId: 'clickStackListRoles',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(Schema.Array(ClickStackRoleSchema)),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage-clickstack-api'] }],
      tags: ['ClickStack'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/roles',
    describeRoute({
      summary: 'ClickStack: Create Role',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Creates a new custom role for the team.',
      operationId: 'clickStackCreateRole',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(ClickStackRoleSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage-clickstack-api'] }],
      tags: ['ClickStack'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ClickStackCreateRoleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/roles/:clickStackRoleId',
    describeRoute({
      summary: 'ClickStack: Get Role',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Retrieves a specific role by ID.',
      operationId: 'clickStackGetRole',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(ClickStackRoleSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage-clickstack-api'] }],
      tags: ['ClickStack'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          clickStackRoleId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/roles/:clickStackRoleId',
    describeRoute({
      summary: 'ClickStack: Update Role',
      description:
        "**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Updates a custom role's permissions, name, and description. Predefined roles cannot be modified.",
      operationId: 'clickStackUpdateRole',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(ClickStackRoleSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage-clickstack-api'] }],
      tags: ['ClickStack'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          clickStackRoleId: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ClickStackUpdateRoleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/roles/:clickStackRoleId',
    describeRoute({
      summary: 'ClickStack: Delete Role',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Deletes a custom role. Predefined roles, the team default user role, and roles assigned to users cannot be deleted.',
      operationId: 'clickStackDeleteRole',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage-clickstack-api'] }],
      tags: ['ClickStack'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          clickStackRoleId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/saved-searches',
    describeRoute({
      summary: 'ClickStack: List Saved Searches',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Retrieves saved searches for the authenticated team (paginated). Results are capped at `limit` (default and maximum 1000). When `totalCount` exceeds the number of returned items, page with `limit`/`offset` to retrieve them all.',
      operationId: 'clickStackListSavedSearches',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(Schema.Array(ClickStackSavedSearchSchema)),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage-clickstack-api'] }],
      tags: ['ClickStack'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/saved-searches',
    describeRoute({
      summary: 'ClickStack: Create Saved Search',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Creates a new saved search.',
      operationId: 'clickStackCreateSavedSearch',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(ClickStackSavedSearchSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage-clickstack-api'] }],
      tags: ['ClickStack'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ClickStackSavedSearchInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/saved-searches/:clickStackSavedSearchId',
    describeRoute({
      summary: 'ClickStack: Get Saved Search',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Retrieves a specific saved search by ID.',
      operationId: 'clickStackGetSavedSearch',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(ClickStackSavedSearchSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage-clickstack-api'] }],
      tags: ['ClickStack'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          clickStackSavedSearchId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/saved-searches/:clickStackSavedSearchId',
    describeRoute({
      summary: 'ClickStack: Update Saved Search',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Updates an existing saved search. This is a full replace: send the full object. Every optional field (`select`, `where`, `whereLanguage`, `orderBy`, `tags`, `filters`) is always written and falls back to its default when omitted, so omitting a field resets it rather than preserving the stored value.',
      operationId: 'clickStackUpdateSavedSearch',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(ClickStackSavedSearchSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage-clickstack-api'] }],
      tags: ['ClickStack'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          clickStackSavedSearchId: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ClickStackSavedSearchInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/saved-searches/:clickStackSavedSearchId',
    describeRoute({
      summary: 'ClickStack: Delete Saved Search',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Deletes a saved search and any alerts attached to it.',
      operationId: 'clickStackDeleteSavedSearch',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage-clickstack-api'] }],
      tags: ['ClickStack'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          clickStackSavedSearchId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/postgres',
    describeRoute({
      summary: 'List of organization Postgres services',
      description: 'Returns a list of all Postgres services in the organization.',
      operationId: 'postgresServiceGetList',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(Schema.Array(PostgresServiceListItemSchema)),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:postgres-service:view'] }],
      tags: ['Postgres'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/postgres',
    describeRoute({
      summary: 'Create new Postgres service',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Creates a new Postgres service in the organization and returns it. The service is started asynchronously.',
      operationId: 'postgresServiceCreate',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(PostgresServiceSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:organization:create-service'] }],
      tags: ['Postgres'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PostgresServicePostRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/postgres/prometheus',
    describeRoute({
      summary: 'Get organization PostgreSQL metrics',
      description:
        'Returns Prometheus metrics for all PostgreSQL services in an organization. Maximum 100 services supported.',
      operationId: 'postgresOrgPrometheusGet',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'text/plain; charset=UTF-8': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:organization:view'] }],
      tags: ['Prometheus'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/postgres/:postgresId',
    describeRoute({
      summary: 'Get PostgreSQL service details',
      description: 'Returns a Postgres service that belongs to the organization',
      operationId: 'postgresServiceGet',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(PostgresServiceSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:postgres-service:view'] }],
      tags: ['Postgres'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          postgresId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/postgres/:postgresId',
    describeRoute({
      summary: 'Delete a PostgreSQL service',
      description:
        'Deletes a Postgres service that belongs to the organization. Returns 409 if deletion protection is enabled for the service.',
      operationId: 'postgresServiceDelete',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:postgres-service:manage'] }],
      tags: ['Postgres'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          postgresId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/postgres/:postgresId',
    describeRoute({
      summary: 'Update a PostgreSQL service',
      description:
        'Update a Postgres service that belongs to the organization. **WARNING:** Changing the name also updates the host name and certificates for the service.',
      operationId: 'postgresServicePatch',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(PostgresServiceSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:postgres-service:manage'] }],
      tags: ['Postgres'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          postgresId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PostgresServicePatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/postgres/:postgresId/caCertificates',
    describeRoute({
      summary: 'Get Postgres CA certs',
      description: 'Download CA certificates for a PostgreSQL service',
      operationId: 'postgresServiceCertsGet',
      responses: {
        '200': {
          description: 'Successful response',
          headers: {
            'Content-Disposition': {
              schema: {
                type: 'string',
                example: 'attachment; filename="postgres-ca-certificate.pem"',
              },
            },
          },
          content: {
            'application/x-pem-file': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:postgres-service:view'] }],
      tags: ['Postgres'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          postgresId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/postgres/:postgresId/restoredService',
    describeRoute({
      summary: 'Restore a Postgres service',
      description:
        'Restore a Postgres database from continuous backup, optionally at a specific point in time.',
      operationId: 'postgresInstanceRestore',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(PostgresServiceSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [
        {
          basicAuth: [
            'control-plane:postgres-service:manage',
            'control-plane:organization:create-service',
          ],
        },
      ],
      tags: ['Postgres'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          postgresId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PostgresServiceRestoreRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/postgres/:postgresId/password',
    describeRoute({
      summary: 'Update Postgres superuser password',
      description: "Sets a new password for a Postgres service's superuser account.",
      operationId: 'postgresServiceSetPassword',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(PostgresServicePasswordResourceSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:postgres-service:manage'] }],
      tags: ['Postgres'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          postgresId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PostgresServiceSetPasswordSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/postgres/:postgresId/state',
    describeRoute({
      summary: 'Update Postgres service state',
      description:
        'Initiate a process for a Postgres service:\n* restart: Initiates a service restart\n* promote: Promotes a read replica to primary\n* switchover: Switch a primary over to a standby. If there is no standby, replace the primary with a newly provisioned server and switch over to it.\n',
      operationId: 'postgresServicePatchState',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(PostgresServiceSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:postgres-service:manage'] }],
      tags: ['Postgres'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          postgresId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PostgresServiceSetStateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/postgres/:postgresId/readReplica',
    describeRoute({
      summary: 'Create a read replica for a Postgres service',
      description: 'Initiate the process to create a new read replica for a Postgres service.',
      operationId: 'postgresInstanceCreateReadReplica',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(PostgresServiceSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [
        {
          basicAuth: [
            'control-plane:postgres-service:manage',
            'control-plane:organization:create-service',
          ],
        },
      ],
      tags: ['Postgres'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          postgresId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PostgresServiceReadReplicaRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/postgres/:postgresId/config',
    describeRoute({
      summary: 'Get PostgreSQL service configuration',
      description:
        'Returns the configuration data for a Postgres service and its PgBouncer service.',
      operationId: 'postgresInstanceConfigGet',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(PostgresInstanceConfigSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:postgres-service:view'] }],
      tags: ['Postgres'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          postgresId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/postgres/:postgresId/config',
    describeRoute({
      summary: 'Replace Postgres service configuration',
      description: 'Replace the existing Postgres service and pgBouncer configuration.',
      operationId: 'postgresInstanceConfigPost',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(PostgresInstanceUpdateConfigResponseSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:postgres-service:manage'] }],
      tags: ['Postgres'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          postgresId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PostgresInstanceConfigSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/postgres/:postgresId/config',
    describeRoute({
      summary: 'Update Postgres service configuration',
      description: 'Update the existing Postgres service and pgBouncer configuration.',
      operationId: 'postgresInstanceConfigPatch',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(PostgresInstanceUpdateConfigResponseSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:postgres-service:manage'] }],
      tags: ['Postgres'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          postgresId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PostgresInstanceConfigSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/postgres/:postgresId/prometheus',
    describeRoute({
      summary: 'Get PostgreSQL service metrics',
      description: 'Returns Prometheus metrics for a PostgreSQL service.',
      operationId: 'postgresInstancePrometheusGet',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'text/plain; charset=UTF-8': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:postgres-service:view'] }],
      tags: ['Prometheus'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          postgresId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/postgres/:postgresId/metrics',
    describeRoute({
      summary: 'Get Postgres time-series metrics',
      description:
        'Returns bucketed time-series metrics for a PostgreSQL service over the requested window (CPU, memory, disk, network, connections, cache hit ratio, throughput, transactions, wait events, lock waits, and more). Use this to chart or analyze how a service behaved over time.',
      operationId: 'postgresInstanceMetricsGet',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(PostgresMetricsSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:postgres-service:view'] }],
      tags: ['Postgres'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          postgresId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          to_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          bucket_size_seconds: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/postgres/:postgresId/privateEndpoint',
    describeRoute({
      summary: 'Get the PostgreSQL private endpoint',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Returns the AWS private endpoint service of a Postgres service, or 404 if it has not been created. Private endpoints are available only for AWS Postgres services, and only for organizations with the feature enabled.',
      operationId: 'postgresPrivateEndpointGet',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(PostgresPrivateEndpointSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:postgres-service:view'] }],
      tags: ['Postgres'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          postgresId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/postgres/:postgresId/privateEndpoint',
    describeRoute({
      summary: 'Create the PostgreSQL private endpoint',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Creates the AWS private endpoint service of a Postgres service. Creation takes about 5 to 10 minutes: `state` is `creating` until the service is `available`. A VPC endpoint can connect only after its ID is approved with the update endpoint. Returns 409 if the service already has a private endpoint. Private endpoints are available only for AWS Postgres services, and only for organizations with the feature enabled. Available on the Scale and Enterprise plans; Basic organizations get a 403.',
      operationId: 'postgresPrivateEndpointPost',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(PostgresPrivateEndpointSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:postgres-service:manage'] }],
      tags: ['Postgres'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          postgresId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PostgresPrivateEndpointPostRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/postgres/:postgresId/privateEndpoint',
    describeRoute({
      summary: 'Delete the PostgreSQL private endpoint',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Deletes the AWS private endpoint service of a Postgres service. Connections through approved VPC endpoints stop working. Private endpoints are available only for AWS Postgres services, and only for organizations with the feature enabled.',
      operationId: 'postgresPrivateEndpointDelete',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:postgres-service:manage'] }],
      tags: ['Postgres'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          postgresId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/postgres/:postgresId/privateEndpoint',
    describeRoute({
      summary: 'Update the PostgreSQL private endpoint',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Approves VPC endpoints by ID and sets the supported regions. At least one of `allowedVpcEndpoints` and `supportedRegions` is required, and each one provided replaces the existing list in full, so include every entry to keep. Private endpoints are available only for AWS Postgres services, and only for organizations with the feature enabled. Available on the Scale and Enterprise plans; Basic organizations get a 403.',
      operationId: 'postgresPrivateEndpointPatch',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(PostgresPrivateEndpointSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:postgres-service:manage'] }],
      tags: ['Postgres'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          postgresId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PostgresPrivateEndpointPatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/postgres/:postgresId/backups',
    describeRoute({
      summary: 'List of Postgres service backups',
      description:
        "Returns a list of the base backups retained for a Postgres service, ordered by last modified date, newest first. Results are capped at `limit` (default and maximum 100) per page. Every response carries `limit`, `totalCount` and `nextCursor`; pass `nextCursor` as the `cursor` query parameter to fetch the next page, repeating until it is null. A Postgres service is recovered to a point in time rather than to a single backup, so restore it with the restore endpoint and a timestamp between the service's `earliestRestoreTime` and now, rather than with a backup key from this list.",
      operationId: 'postgresServiceBackupGetList',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(Schema.Array(PostgresBackupSchema)),
                    limit: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Maximum number of results returned in this page.',
                      }),
                    ),
                    totalCount: Schema.optionalKey(
                      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                        description:
                          'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
                      }),
                    ),
                    nextCursor: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description:
                          'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:postgres-service:view'] }],
      tags: ['Postgres'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          postgresId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/postgres/:postgresId/slowQueryPatterns',
    describeRoute({
      summary: 'List Postgres slow query patterns',
      description:
        'Returns aggregate metrics for the slowest query patterns observed on a Postgres service during the given time window. Use this to discover which queries dominate total execution time, CPU, I/O, or WAL generation.',
      operationId: 'slowQueryPatternsGetList',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(Schema.Array(PostgresSlowQueryPatternSchema)),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:postgres-service:view'] }],
      tags: ['Postgres'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          postgresId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          to_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          db_name: Schema.optionalKey(Schema.String),
          db_user: Schema.optionalKey(Schema.String),
          db_operation: Schema.optionalKey(Schema.String),
          app: Schema.optionalKey(Schema.String),
          sort_by: Schema.Literals([
            'total_duration',
            'avg_duration',
            'call_count',
            'total_blks_read',
            'total_cpu_time',
            'error_count',
            'max_duration',
            'p50_duration',
            'p95_duration',
            'p99_duration',
            'total_rows',
            'total_shared_blks_hit',
            'total_wal_bytes',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('total_duration'))),
          sort_order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(500),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/postgres/:postgresId/slowQueryPatterns/:queryId',
    describeRoute({
      summary: 'Get a Postgres slow query pattern with recent executions',
      description:
        'Returns aggregate metrics for a single slow query pattern together with its most recent individual executions.',
      operationId: 'slowQueryPatternGet',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(PostgresSlowQueryPatternDetailSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:postgres-service:view'] }],
      tags: ['Postgres'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          postgresId: Schema.String.check(Schema.isUUID()),
          queryId: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          db_name: Schema.String,
          db_user: Schema.String,
          db_operation: Schema.String,
          app: Schema.optionalKey(Schema.String),
          timestamp: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/postgres/:postgresId/blockingQueries',
    describeRoute({
      summary: 'List Postgres blocking queries',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Returns which queries waited on locks held by other queries on a Postgres service during the given time window. Each item groups one waiting query with one direct blocker, most-sampled first. Groups come only from periods when blocking query collection was on for the service; turn it on in the console. Results are paginated with `limit`/`offset` and include `totalCount`. The time range must not exceed 31 days, and `to_date` must be after `from_date`.',
      operationId: 'postgresBlockingQueriesGetList',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(Schema.Array(PostgresBlockingQuerySchema)),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:postgres-service:view'] }],
      tags: ['Postgres'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          postgresId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          to_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          db_name: Schema.optionalKey(Schema.String),
          db_user: Schema.optionalKey(Schema.String),
          app: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/postgres/:postgresId/logs',
    describeRoute({
      summary: 'List Postgres server logs',
      description:
        'Returns PostgreSQL server log entries for a Postgres service within the given time window, most recent first by default (override with `sort_order`). Results are paginated with `limit`/`offset`; advance `offset` until a page returns fewer than `limit` entries to read the full window. The time range must not exceed 30 days, and `to_date` must be after `from_date`.',
      operationId: 'postgresLogsGetList',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(Schema.Array(PostgresLogEntrySchema)),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:postgres-service:view'] }],
      tags: ['Postgres'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          postgresId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          to_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          body_contains: Schema.optionalKey(Schema.String),
          severity: Schema.optionalKey(
            Schema.Literals([
              'DEBUG',
              'LOG',
              'INFO',
              'NOTICE',
              'WARNING',
              'ERROR',
              'FATAL',
              'PANIC',
            ]),
          ),
          sort_order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/privateEndpointConfig',
    describeRoute({
      summary:
        'Get private endpoint configuration for region within cloud provider for an organization',
      description:
        'Deprecated. Please follow [documentation](https://clickhouse.com/docs/manage/security/aws-privatelink#add-endpoint-id-to-services-allow-list) for the updated process.',
      operationId: 'organizationPrivateEndpointConfigGetList',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(OrganizationCloudRegionPrivateEndpointConfigSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:organization:view'] }],
      deprecated: true,
      tags: ['Organization'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ cloud_provider: Schema.String, region_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/byocInfrastructure',
    describeRoute({
      summary: 'Create BYOC Infrastructure',
      description:
        'Create a new BYOC Infrastructure in the organization. Returns the configuration of the newly created infrastructure',
      operationId: 'organizationByocInfrastructureCreate',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(ByocConfigSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:organization:manage'] }],
      tags: ['Organization'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ByocInfrastructurePostRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/byocInfrastructure/validate',
    describeRoute({
      summary: 'Validate BYOC infrastructure prerequisites',
      description:
        '**Disclaimer:** This beta endpoint is evolving; the API contract may change. <br /><br /> Preflight-validates that a cloud account is ready for BYOC infrastructure creation: simulates the cloud permissions ClickHouse needs (and, for BYO-VPC, checks the provided network resources) without creating anything. Takes the same parameters as infrastructure creation, so a payload that passes validation will not be rejected by create for the same inputs.',
      operationId: 'organizationByocInfrastructureValidate',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(ByocInfrastructureValidationSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:organization:manage'] }],
      tags: ['Organization'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ByocInfrastructureValidatePostRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/byocInfrastructure/:byocInfrastructureId/enrollmentToken',
    describeRoute({
      summary: 'Create BYOC infrastructure enrollment token',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Restricted access only. Mints a token the connector enrolls the infrastructure with. Every call mints a new token; earlier tokens stay valid until they expire. Answers 409 until ClickHouse has admitted the roles the infrastructure registered, which follows creation within minutes.',
      operationId: 'organizationByocInfrastructureEnrollmentTokenCreate',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(ByocInfrastructureEnrollmentTokenSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:organization:manage'] }],
      tags: ['Organization'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          byocInfrastructureId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(ByocInfrastructureEnrollmentTokenPostRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/byocInfrastructure/:byocInfrastructureId',
    describeRoute({
      summary: 'Get BYOC infrastructure details',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Returns the full configuration of a BYOC infrastructure, including private link and load balancer state, network layout, and BYO-VPC settings read from the data plane.',
      operationId: 'organizationByocInfrastructureGet',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(ByocInfrastructureDetailsSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:organization:view'] }],
      tags: ['Organization'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          byocInfrastructureId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/byocInfrastructure/:byocInfrastructureId',
    describeRoute({
      summary: 'Remove a BYOC infrastructure',
      description: 'Removes a BYOC Infrastructure from the organization',
      operationId: 'organizationByocInfrastructureDelete',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:organization:manage'] }],
      tags: ['Organization'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          byocInfrastructureId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/byocInfrastructure/:byocInfrastructureId',
    describeRoute({
      summary: 'Update BYOC Infrastructure',
      description:
        'Update configuration of the BYOC infrastructure: rename it, toggle private link and load balancers, or replace its tags. The request is validated as a whole before anything is applied. If applying a field then fails in the data plane, client errors name the fields already applied, while internal errors return a generic message; retrying the same request is safe either way and converges the infrastructure to the requested state. Returns the modified infrastructure',
      operationId: 'organizationByocInfrastructureUpdate',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(ByocConfigSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:organization:manage'] }],
      tags: ['Organization'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          byocInfrastructureId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ByocInfrastructurePatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/byocInfrastructure/:byocInfrastructureId/progress',
    describeRoute({
      summary: 'Get BYOC infrastructure provisioning progress',
      description:
        '**Disclaimer:** This beta endpoint is evolving; the API contract may change. <br /><br /> Returns the stage-by-stage provisioning progress of a BYOC infrastructure, more granular than the `state` field: overall status plus a tree of provisioning stages down to individual cloud resources.',
      operationId: 'organizationByocInfrastructureProgressGet',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(ByocInfrastructureProgressSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:organization:view'] }],
      tags: ['Organization'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          byocInfrastructureId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/byocInfrastructure/:byocInfrastructureId/tags',
    describeRoute({
      summary: 'Get BYOC infrastructure tags',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Returns the additional tags currently applied to the cloud resources of the BYOC infrastructure. Tags are replaced as a whole through the infrastructure update endpoint.',
      operationId: 'organizationByocInfrastructureTagsGet',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(ByocInfrastructureTagsResponseSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:organization:view'] }],
      tags: ['Organization'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          byocInfrastructureId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/byocInfrastructure/:byocInfrastructureId/privateEndpointConfig',
    describeRoute({
      summary: 'Get BYOC infrastructure private endpoint configuration',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Returns the private link endpoint service details of a BYOC infrastructure. For BYOC organizations this replaces the deprecated organization-level `privateEndpointConfig` endpoint.',
      operationId: 'organizationByocInfrastructurePrivateEndpointConfigGet',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(ByocInfrastructurePrivateEndpointConfigSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:organization:view'] }],
      tags: ['Organization'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          byocInfrastructureId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/byocInfrastructure/:byocInfrastructureId/customerAuthorizedAccess',
    describeRoute({
      summary: 'Get BYOC infrastructure customer-authorized access',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Returns the customer setting that controls when ClickHouse personnel may access the BYOC infrastructure, together with the data plane verdict at the time of the request.',
      operationId: 'organizationByocInfrastructureCustomerAuthorizedAccessGet',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(ByocCustomerAuthorizedAccessSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:organization:view'] }],
      tags: ['Organization'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          byocInfrastructureId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/byocInfrastructure/:byocInfrastructureId/customerAuthorizedAccess',
    describeRoute({
      summary: 'Update BYOC infrastructure customer-authorized access',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Replaces the customer setting that controls when ClickHouse personnel may access the BYOC infrastructure. Allow access with `mode: always`, deny it with `mode: never`, or allow it for a single window with `mode: window`, `startTimestamp` and `durationSeconds`. Returns the stored setting together with the data plane verdict.',
      operationId: 'organizationByocInfrastructureCustomerAuthorizedAccessUpdate',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(ByocCustomerAuthorizedAccessSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:organization:manage'] }],
      tags: ['Organization'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          byocInfrastructureId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ByocCustomerAuthorizedAccessPatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipesReversePrivateEndpoints',
    describeRoute({
      summary: 'List reverse private endpoints',
      description: 'Returns a list of reverse private endpoints for the specified service.',
      operationId: 'clickPipeReversePrivateEndpointGetList',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(Schema.Array(ReversePrivateEndpointSchema)),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage-clickpipes'] }],
      tags: ['ClickPipes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipesReversePrivateEndpoints',
    describeRoute({
      summary: 'Create reverse private endpoint',
      description: 'Create a new reverse private endpoint.',
      operationId: 'clickPipeReversePrivateEndpointCreate',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(ReversePrivateEndpointSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage-clickpipes'] }],
      tags: ['ClickPipes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateReversePrivateEndpointSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipesReversePrivateEndpoints/:reversePrivateEndpointId',
    describeRoute({
      summary: 'Get reverse private endpoint',
      description: 'Returns the reverse private endpoint with the specified ID.',
      operationId: 'clickPipeReversePrivateEndpointGet',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(ReversePrivateEndpointSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage-clickpipes'] }],
      tags: ['ClickPipes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          reversePrivateEndpointId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipesReversePrivateEndpoints/:reversePrivateEndpointId',
    describeRoute({
      summary: 'Delete reverse private endpoint',
      description: 'Delete the reverse private endpoint with the specified ID.',
      operationId: 'clickPipeReversePrivateEndpointDelete',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage-clickpipes'] }],
      tags: ['ClickPipes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          reversePrivateEndpointId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipesReversePrivateEndpoints/:reversePrivateEndpointId',
    describeRoute({
      summary: 'Update reverse private endpoint',
      description:
        'Update mutable fields for an existing reverse private endpoint. customPrivateDnsMappings is a full replacement list. Use an empty array to clear mappings.',
      operationId: 'clickPipeReversePrivateEndpointUpdate',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                    result: Schema.optionalKey(ReversePrivateEndpointSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detailed error description.' }),
                    ),
                    requestId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique id assigned to every request. UUIDv4',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: ['control-plane:service:manage-clickpipes'] }],
      tags: ['ClickPipes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          reversePrivateEndpointId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateReversePrivateEndpointSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/query-api-endpoints',
    describeRoute({
      operationId: 'queryApiEndpointList',
      summary: 'List Query API endpoints',
      description: 'Returns all active Query API endpoints for the service.',
      tags: ['Query API endpoints'],
      security: [{ basicAuth: ['control-plane:service:view-query-api-endpoints'] }],
      responses: {
        '200': {
          description: 'Successful response.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      result: Schema.Array(PublicQueryApiEndpointListItemSchema).annotate({
                        description: 'Active Query API endpoints for the service.',
                      }),
                      limit: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Maximum number of results returned in this page.',
                      }),
                      totalCount: Schema.Union([
                        Schema.Number.check(Schema.isInt()),
                        Schema.Null,
                      ]).annotate({
                        description:
                          'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
                      }),
                      nextCursor: Schema.Union([Schema.String, Schema.Null]).annotate({
                        description:
                          'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
                      }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'result',
                          'limit',
                          'totalCount',
                          'nextCursor',
                          'status',
                          'requestId',
                        ].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'The request cannot be processed due to a client error.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({
                        description: 'Human-readable error message.',
                      }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['error', 'status', 'requestId'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'The request is forbidden.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({
                        description: 'Human-readable error message.',
                      }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [403],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['error', 'status', 'requestId'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Service not found.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({
                        description: 'Human-readable error message.',
                      }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [404],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['error', 'status', 'requestId'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({ description: 'Error message.' }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.entries(input).every(
                        ([key, value]) =>
                          ['error', 'status', 'requestId'].includes(key) ||
                          Schema.is(Schema.toEncoded(Schema.Unknown))(value),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested organization.' }),
          serviceId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested service.' }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Cursor returned as `nextCursor` on the previous page.',
            }),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThan(0), Schema.isLessThanOrEqualTo(100))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
            .annotate({
              description:
                'Maximum number of records to return per page. Defaults to 100. Maximum is 100.',
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/query-api-endpoints',
    describeRoute({
      operationId: 'queryApiEndpointCreate',
      summary: 'Create a Query API endpoint',
      description: 'Creates a Query API endpoint.',
      tags: ['Query API endpoints'],
      security: [{ basicAuth: ['control-plane:service:manage-query-api-endpoints'] }],
      responses: {
        '201': {
          description: 'The Query API endpoint was created.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [201],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                      result: PublicQueryApiEndpointSchema,
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['status', 'requestId', 'result'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'The request cannot be processed due to a client error.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({
                        description: 'Human-readable error message.',
                      }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['error', 'status', 'requestId'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'The request is forbidden.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({
                        description: 'Human-readable error message.',
                      }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [403],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['error', 'status', 'requestId'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Service not found.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({
                        description: 'Human-readable error message.',
                      }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [404],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['error', 'status', 'requestId'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({ description: 'Error message.' }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.entries(input).every(
                        ([key, value]) =>
                          ['error', 'status', 'requestId'].includes(key) ||
                          Schema.is(Schema.toEncoded(Schema.Unknown))(value),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested organization.' }),
          serviceId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested service.' }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PublicQueryApiEndpointRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/query-api-endpoints/:endpointId',
    describeRoute({
      operationId: 'queryApiEndpointGet',
      summary: 'Get a Query API endpoint',
      description: 'Returns a Query API endpoint.',
      tags: ['Query API endpoints'],
      security: [{ basicAuth: ['control-plane:service:view-query-api-endpoints'] }],
      responses: {
        '200': {
          description: 'Successful response.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                      result: PublicQueryApiEndpointSchema,
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['status', 'requestId', 'result'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({ description: 'Error message.' }),
                      issues: Schema.optionalKey(
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              path: Schema.Array(
                                Schema.Union([Schema.String, Schema.Number]),
                              ).annotate({ description: 'Path to the invalid field.' }),
                              code: Schema.String.annotate({
                                description: 'Validation issue code.',
                              }),
                              message: Schema.String.annotate({
                                description: 'Human-readable description of the issue.',
                              }),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                ['path', 'code', 'message'].includes(key),
                              ),
                            ),
                          ),
                        ).annotate({
                          description: 'Validation issues that caused the request to be rejected.',
                        }),
                      ),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['error', 'issues', 'status', 'requestId'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'The request is forbidden.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({
                        description: 'Human-readable error message.',
                      }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [403],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['error', 'status', 'requestId'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Query API endpoint not found.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({
                        description: 'Human-readable error message.',
                      }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [404],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['error', 'status', 'requestId'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({ description: 'Error message.' }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.entries(input).every(
                        ([key, value]) =>
                          ['error', 'status', 'requestId'].includes(key) ||
                          Schema.is(Schema.toEncoded(Schema.Unknown))(value),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested organization.' }),
          serviceId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested service.' }),
          endpointId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested Query API endpoint.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/organizations/:organizationId/services/:serviceId/query-api-endpoints/:endpointId',
    describeRoute({
      operationId: 'queryApiEndpointUpdate',
      summary: 'Update a Query API endpoint',
      description: 'Updates a Query API endpoint.',
      tags: ['Query API endpoints'],
      security: [{ basicAuth: ['control-plane:service:manage-query-api-endpoints'] }],
      responses: {
        '200': {
          description: 'The Query API endpoint was updated.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                      result: PublicQueryApiEndpointSchema,
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['status', 'requestId', 'result'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'The request cannot be processed due to a client error.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({
                        description: 'Human-readable error message.',
                      }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['error', 'status', 'requestId'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'The request is forbidden.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({
                        description: 'Human-readable error message.',
                      }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [403],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['error', 'status', 'requestId'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Query API endpoint not found.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({
                        description: 'Human-readable error message.',
                      }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [404],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['error', 'status', 'requestId'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '409': {
          description: 'Query API endpoint can not be managed via this API.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({
                        description: 'Human-readable error message.',
                      }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [409],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['error', 'status', 'requestId'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({ description: 'Error message.' }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.entries(input).every(
                        ([key, value]) =>
                          ['error', 'status', 'requestId'].includes(key) ||
                          Schema.is(Schema.toEncoded(Schema.Unknown))(value),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested organization.' }),
          serviceId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested service.' }),
          endpointId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested Query API endpoint.' }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PublicQueryApiEndpointRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/query-api-endpoints/:endpointId',
    describeRoute({
      operationId: 'queryApiEndpointDelete',
      summary: 'Delete a Query API endpoint',
      description: 'Deletes a Query API endpoint.',
      tags: ['Query API endpoints'],
      security: [{ basicAuth: ['control-plane:service:manage-query-api-endpoints'] }],
      responses: {
        '200': {
          description: 'The Query API endpoint was deleted.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['status', 'requestId'].includes(key)),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({ description: 'Error message.' }),
                      issues: Schema.optionalKey(
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              path: Schema.Array(
                                Schema.Union([Schema.String, Schema.Number]),
                              ).annotate({ description: 'Path to the invalid field.' }),
                              code: Schema.String.annotate({
                                description: 'Validation issue code.',
                              }),
                              message: Schema.String.annotate({
                                description: 'Human-readable description of the issue.',
                              }),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                ['path', 'code', 'message'].includes(key),
                              ),
                            ),
                          ),
                        ).annotate({
                          description: 'Validation issues that caused the request to be rejected.',
                        }),
                      ),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['error', 'issues', 'status', 'requestId'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'The request is forbidden.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({
                        description: 'Human-readable error message.',
                      }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [403],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['error', 'status', 'requestId'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Query API endpoint not found.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({
                        description: 'Human-readable error message.',
                      }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [404],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['error', 'status', 'requestId'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '409': {
          description: 'Query API endpoint can not be managed via this API.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({
                        description: 'Human-readable error message.',
                      }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [409],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['error', 'status', 'requestId'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({ description: 'Error message.' }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.entries(input).every(
                        ([key, value]) =>
                          ['error', 'status', 'requestId'].includes(key) ||
                          Schema.is(Schema.toEncoded(Schema.Unknown))(value),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested organization.' }),
          serviceId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested service.' }),
          endpointId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested Query API endpoint.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/saved-queries',
    describeRoute({
      operationId: 'savedQueryList',
      summary: 'List saved queries',
      description: 'Returns saved queries for the service.',
      tags: ['Saved queries'],
      security: [{ basicAuth: ['control-plane:service:view'] }],
      responses: {
        '200': {
          description: 'Successful response.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      result: Schema.Array(PublicSavedQueryListItemSchema).annotate({
                        description: 'Saved queries for the service.',
                      }),
                      limit: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Maximum number of results returned in this page.',
                      }),
                      totalCount: Schema.Union([
                        Schema.Number.check(Schema.isInt()),
                        Schema.Null,
                      ]).annotate({
                        description:
                          'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
                      }),
                      nextCursor: Schema.Union([Schema.String, Schema.Null]).annotate({
                        description:
                          'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
                      }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'result',
                          'limit',
                          'totalCount',
                          'nextCursor',
                          'status',
                          'requestId',
                        ].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({ description: 'Error message.' }),
                      issues: Schema.optionalKey(
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              path: Schema.Array(
                                Schema.Union([Schema.String, Schema.Number]),
                              ).annotate({ description: 'Path to the invalid field.' }),
                              code: Schema.String.annotate({
                                description: 'Validation issue code.',
                              }),
                              message: Schema.String.annotate({
                                description: 'Human-readable description of the issue.',
                              }),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                ['path', 'code', 'message'].includes(key),
                              ),
                            ),
                          ),
                        ).annotate({
                          description: 'Validation issues that caused the request to be rejected.',
                        }),
                      ),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['error', 'issues', 'status', 'requestId'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'The request is forbidden.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({
                        description: 'Human-readable error message.',
                      }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [403],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['error', 'status', 'requestId'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Service not found.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({
                        description: 'Human-readable error message.',
                      }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [404],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['error', 'status', 'requestId'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({ description: 'Error message.' }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.entries(input).every(
                        ([key, value]) =>
                          ['error', 'status', 'requestId'].includes(key) ||
                          Schema.is(Schema.toEncoded(Schema.Unknown))(value),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested organization.' }),
          serviceId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested service.' }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Cursor returned as `nextCursor` on the previous page.',
            }),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThan(0), Schema.isLessThanOrEqualTo(100))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
            .annotate({
              description:
                'Maximum number of records to return per page. Defaults to 100. Maximum is 100.',
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/saved-queries',
    describeRoute({
      operationId: 'savedQueryCreate',
      summary: 'Create a saved query',
      description: 'Creates a saved query.',
      tags: ['Saved queries'],
      security: [{ basicAuth: ['control-plane:service:manage'] }],
      responses: {
        '201': {
          description: 'The saved query was created.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [201],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                      result: PublicSavedQuerySchema,
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['status', 'requestId', 'result'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({ description: 'Error message.' }),
                      issues: Schema.optionalKey(
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              path: Schema.Array(
                                Schema.Union([Schema.String, Schema.Number]),
                              ).annotate({ description: 'Path to the invalid field.' }),
                              code: Schema.String.annotate({
                                description: 'Validation issue code.',
                              }),
                              message: Schema.String.annotate({
                                description: 'Human-readable description of the issue.',
                              }),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                ['path', 'code', 'message'].includes(key),
                              ),
                            ),
                          ),
                        ).annotate({
                          description: 'Validation issues that caused the request to be rejected.',
                        }),
                      ),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['error', 'issues', 'status', 'requestId'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'The request is forbidden.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({
                        description: 'Human-readable error message.',
                      }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [403],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['error', 'status', 'requestId'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Service not found.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({
                        description: 'Human-readable error message.',
                      }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [404],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['error', 'status', 'requestId'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '409': {
          description: 'A saved query with this name already exists.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({
                        description: 'Human-readable error message.',
                      }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [409],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['error', 'status', 'requestId'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({ description: 'Error message.' }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.entries(input).every(
                        ([key, value]) =>
                          ['error', 'status', 'requestId'].includes(key) ||
                          Schema.is(Schema.toEncoded(Schema.Unknown))(value),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested organization.' }),
          serviceId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested service.' }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PublicSavedQueryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/saved-queries/:queryId',
    describeRoute({
      operationId: 'savedQueryGet',
      summary: 'Get a saved query',
      description: 'Returns a saved query.',
      tags: ['Saved queries'],
      security: [{ basicAuth: ['control-plane:service:view'] }],
      responses: {
        '200': {
          description: 'Successful response.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                      result: PublicSavedQuerySchema,
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['status', 'requestId', 'result'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({ description: 'Error message.' }),
                      issues: Schema.optionalKey(
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              path: Schema.Array(
                                Schema.Union([Schema.String, Schema.Number]),
                              ).annotate({ description: 'Path to the invalid field.' }),
                              code: Schema.String.annotate({
                                description: 'Validation issue code.',
                              }),
                              message: Schema.String.annotate({
                                description: 'Human-readable description of the issue.',
                              }),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                ['path', 'code', 'message'].includes(key),
                              ),
                            ),
                          ),
                        ).annotate({
                          description: 'Validation issues that caused the request to be rejected.',
                        }),
                      ),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['error', 'issues', 'status', 'requestId'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'The request is forbidden.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({
                        description: 'Human-readable error message.',
                      }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [403],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['error', 'status', 'requestId'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Saved query not found.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({
                        description: 'Human-readable error message.',
                      }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [404],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['error', 'status', 'requestId'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({ description: 'Error message.' }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.entries(input).every(
                        ([key, value]) =>
                          ['error', 'status', 'requestId'].includes(key) ||
                          Schema.is(Schema.toEncoded(Schema.Unknown))(value),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested organization.' }),
          serviceId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested service.' }),
          queryId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested saved query.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/organizations/:organizationId/services/:serviceId/saved-queries/:queryId',
    describeRoute({
      operationId: 'savedQueryUpdate',
      summary: 'Update a saved query',
      description: 'Updates a saved query.',
      tags: ['Saved queries'],
      security: [{ basicAuth: ['control-plane:service:manage'] }],
      responses: {
        '200': {
          description: 'The saved query was updated.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                      result: PublicSavedQuerySchema,
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['status', 'requestId', 'result'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({ description: 'Error message.' }),
                      issues: Schema.optionalKey(
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              path: Schema.Array(
                                Schema.Union([Schema.String, Schema.Number]),
                              ).annotate({ description: 'Path to the invalid field.' }),
                              code: Schema.String.annotate({
                                description: 'Validation issue code.',
                              }),
                              message: Schema.String.annotate({
                                description: 'Human-readable description of the issue.',
                              }),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                ['path', 'code', 'message'].includes(key),
                              ),
                            ),
                          ),
                        ).annotate({
                          description: 'Validation issues that caused the request to be rejected.',
                        }),
                      ),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['error', 'issues', 'status', 'requestId'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'The request is forbidden.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({
                        description: 'Human-readable error message.',
                      }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [403],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['error', 'status', 'requestId'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Saved query not found.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({
                        description: 'Human-readable error message.',
                      }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [404],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['error', 'status', 'requestId'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '409': {
          description:
            'Saved query can not be managed via this API, or a saved query with this name already exists.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({
                        description: 'Human-readable error message.',
                      }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [409],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['error', 'status', 'requestId'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({ description: 'Error message.' }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.entries(input).every(
                        ([key, value]) =>
                          ['error', 'status', 'requestId'].includes(key) ||
                          Schema.is(Schema.toEncoded(Schema.Unknown))(value),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested organization.' }),
          serviceId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested service.' }),
          queryId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested saved query.' }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PublicSavedQueryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/saved-queries/:queryId',
    describeRoute({
      operationId: 'savedQueryDelete',
      summary: 'Delete a saved query',
      description: 'Deletes a saved query.',
      tags: ['Saved queries'],
      security: [{ basicAuth: ['control-plane:service:manage'] }],
      responses: {
        '200': {
          description: 'The saved query was deleted.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['status', 'requestId'].includes(key)),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({ description: 'Error message.' }),
                      issues: Schema.optionalKey(
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              path: Schema.Array(
                                Schema.Union([Schema.String, Schema.Number]),
                              ).annotate({ description: 'Path to the invalid field.' }),
                              code: Schema.String.annotate({
                                description: 'Validation issue code.',
                              }),
                              message: Schema.String.annotate({
                                description: 'Human-readable description of the issue.',
                              }),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                ['path', 'code', 'message'].includes(key),
                              ),
                            ),
                          ),
                        ).annotate({
                          description: 'Validation issues that caused the request to be rejected.',
                        }),
                      ),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['error', 'issues', 'status', 'requestId'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'The request is forbidden.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({
                        description: 'Human-readable error message.',
                      }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [403],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['error', 'status', 'requestId'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Saved query not found.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({
                        description: 'Human-readable error message.',
                      }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [404],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['error', 'status', 'requestId'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '409': {
          description: 'Saved query can not be managed via this API.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({
                        description: 'Human-readable error message.',
                      }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [409],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['error', 'status', 'requestId'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({ description: 'Error message.' }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.entries(input).every(
                        ([key, value]) =>
                          ['error', 'status', 'requestId'].includes(key) ||
                          Schema.is(Schema.toEncoded(Schema.Unknown))(value),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested organization.' }),
          serviceId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested service.' }),
          queryId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested saved query.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/udfUploads/url',
    describeRoute({
      operationId: 'udfUploadSessionCreate',
      summary: 'Create UDF upload URL',
      description:
        'Creates an org-scoped presigned application/zip upload URL. Callers must use an upload ID for only one create or version attempt and request a new upload URL when retrying.',
      tags: ['UDF'],
      security: [{ basicAuth: ['control-plane:organization:manage-udfs'] }],
      responses: {
        '201': {
          description: 'Upload URL created.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [201],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                      result: UdfUploadSessionSchema,
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['status', 'requestId', 'result'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({ description: 'Error message.' }),
                      issues: Schema.optionalKey(
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              path: Schema.Array(
                                Schema.Union([Schema.String, Schema.Number]),
                              ).annotate({ description: 'Path to the invalid field.' }),
                              code: Schema.String.annotate({
                                description: 'Validation issue code.',
                              }),
                              message: Schema.String.annotate({
                                description: 'Human-readable description of the issue.',
                              }),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                ['path', 'code', 'message'].includes(key),
                              ),
                            ),
                          ),
                        ).annotate({
                          description: 'Validation issues that caused the request to be rejected.',
                        }),
                      ),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['error', 'issues', 'status', 'requestId'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({ description: 'Error message.' }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.entries(input).every(
                        ([key, value]) =>
                          ['error', 'status', 'requestId'].includes(key) ||
                          Schema.is(Schema.toEncoded(Schema.Unknown))(value),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested organization.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/udfs',
    describeRoute({
      operationId: 'udfList',
      summary: 'List UDFs',
      description: 'Returns the latest version of each UDF in the organization.',
      tags: ['UDF'],
      security: [{ basicAuth: ['control-plane:organization:view-udfs'] }],
      responses: {
        '200': {
          description: 'Successful response.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      result: Schema.Array(UdfSchema).annotate({
                        description: 'Latest version of each UDF in the organization.',
                      }),
                      limit: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Maximum number of results returned in this page.',
                      }),
                      totalCount: Schema.Union([
                        Schema.Number.check(Schema.isInt()),
                        Schema.Null,
                      ]).annotate({
                        description:
                          'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
                      }),
                      nextCursor: Schema.Union([Schema.String, Schema.Null]).annotate({
                        description:
                          'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
                      }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'result',
                          'limit',
                          'totalCount',
                          'nextCursor',
                          'status',
                          'requestId',
                        ].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({ description: 'Error message.' }),
                      issues: Schema.optionalKey(
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              path: Schema.Array(
                                Schema.Union([Schema.String, Schema.Number]),
                              ).annotate({ description: 'Path to the invalid field.' }),
                              code: Schema.String.annotate({
                                description: 'Validation issue code.',
                              }),
                              message: Schema.String.annotate({
                                description: 'Human-readable description of the issue.',
                              }),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                ['path', 'code', 'message'].includes(key),
                              ),
                            ),
                          ),
                        ).annotate({
                          description: 'Validation issues that caused the request to be rejected.',
                        }),
                      ),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['error', 'issues', 'status', 'requestId'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({ description: 'Error message.' }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.entries(input).every(
                        ([key, value]) =>
                          ['error', 'status', 'requestId'].includes(key) ||
                          Schema.is(Schema.toEncoded(Schema.Unknown))(value),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested organization.' }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Cursor returned as `nextCursor` on the previous page.',
            }),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThan(0), Schema.isLessThanOrEqualTo(100))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
            .annotate({
              description:
                'Maximum number of records to return per page. Defaults to 100. Maximum is 100.',
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/udfs',
    describeRoute({
      operationId: 'udfCreate',
      summary: 'Create UDF',
      description:
        'Creates a new UDF. See [User-defined functions in Cloud](https://clickhouse.com/docs/products/cloud/features/sql-console-features/user-defined-functions).',
      tags: ['UDF'],
      security: [{ basicAuth: ['control-plane:organization:manage-udfs'] }],
      responses: {
        '201': {
          description: 'UDF created and building.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [201],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                      result: UdfSchema,
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['status', 'requestId', 'result'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({ description: 'Error message.' }),
                      issues: Schema.optionalKey(
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              path: Schema.Array(
                                Schema.Union([Schema.String, Schema.Number]),
                              ).annotate({ description: 'Path to the invalid field.' }),
                              code: Schema.String.annotate({
                                description: 'Validation issue code.',
                              }),
                              message: Schema.String.annotate({
                                description: 'Human-readable description of the issue.',
                              }),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                ['path', 'code', 'message'].includes(key),
                              ),
                            ),
                          ),
                        ).annotate({
                          description: 'Validation issues that caused the request to be rejected.',
                        }),
                      ),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['error', 'issues', 'status', 'requestId'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Requested UDF features are not enabled.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({
                        description: 'Human-readable error message.',
                      }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [403],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['error', 'status', 'requestId'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '409': {
          description: 'The function name already exists.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({
                        description: 'Human-readable error message.',
                      }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [409],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['error', 'status', 'requestId'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '410': {
          description: 'The source archive is unavailable.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({
                        description: 'Human-readable error message.',
                      }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [410],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['error', 'status', 'requestId'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({ description: 'Error message.' }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.entries(input).every(
                        ([key, value]) =>
                          ['error', 'status', 'requestId'].includes(key) ||
                          Schema.is(Schema.toEncoded(Schema.Unknown))(value),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested organization.' }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UdfCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/udfs/:functionName',
    describeRoute({
      operationId: 'udfGet',
      summary: 'Get UDF',
      description: 'Returns the latest version of a UDF.',
      tags: ['UDF'],
      security: [{ basicAuth: ['control-plane:organization:view-udfs'] }],
      responses: {
        '200': {
          description: 'Successful response.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                      result: UdfSchema,
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['status', 'requestId', 'result'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({ description: 'Error message.' }),
                      issues: Schema.optionalKey(
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              path: Schema.Array(
                                Schema.Union([Schema.String, Schema.Number]),
                              ).annotate({ description: 'Path to the invalid field.' }),
                              code: Schema.String.annotate({
                                description: 'Validation issue code.',
                              }),
                              message: Schema.String.annotate({
                                description: 'Human-readable description of the issue.',
                              }),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                ['path', 'code', 'message'].includes(key),
                              ),
                            ),
                          ),
                        ).annotate({
                          description: 'Validation issues that caused the request to be rejected.',
                        }),
                      ),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['error', 'issues', 'status', 'requestId'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'UDF not found.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({
                        description: 'Human-readable error message.',
                      }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [404],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['error', 'status', 'requestId'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({ description: 'Error message.' }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.entries(input).every(
                        ([key, value]) =>
                          ['error', 'status', 'requestId'].includes(key) ||
                          Schema.is(Schema.toEncoded(Schema.Unknown))(value),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested organization.' }),
          functionName: Schema.String.check(Schema.isPattern(/^[A-Za-z][A-Za-z0-9_]*$/)).annotate({
            description: 'Name of the UDF.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/udfs/:functionName',
    describeRoute({
      operationId: 'udfDelete',
      summary: 'Delete UDF',
      description:
        'Deletes every version of a UDF and detaches it from all services. Removal from services completes asynchronously.',
      tags: ['UDF'],
      security: [{ basicAuth: ['control-plane:organization:manage-udfs'] }],
      responses: {
        '200': {
          description: 'UDF deleted.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['status', 'requestId'].includes(key)),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({ description: 'Error message.' }),
                      issues: Schema.optionalKey(
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              path: Schema.Array(
                                Schema.Union([Schema.String, Schema.Number]),
                              ).annotate({ description: 'Path to the invalid field.' }),
                              code: Schema.String.annotate({
                                description: 'Validation issue code.',
                              }),
                              message: Schema.String.annotate({
                                description: 'Human-readable description of the issue.',
                              }),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                ['path', 'code', 'message'].includes(key),
                              ),
                            ),
                          ),
                        ).annotate({
                          description: 'Validation issues that caused the request to be rejected.',
                        }),
                      ),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['error', 'issues', 'status', 'requestId'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'UDF not found.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({
                        description: 'Human-readable error message.',
                      }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [404],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['error', 'status', 'requestId'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '409': {
          description: 'A UDF version is still building.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({
                        description: 'Human-readable error message.',
                      }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [409],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['error', 'status', 'requestId'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({ description: 'Error message.' }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.entries(input).every(
                        ([key, value]) =>
                          ['error', 'status', 'requestId'].includes(key) ||
                          Schema.is(Schema.toEncoded(Schema.Unknown))(value),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested organization.' }),
          functionName: Schema.String.check(Schema.isPattern(/^[A-Za-z][A-Za-z0-9_]*$/)).annotate({
            description: 'Name of the UDF.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/udfs/:functionName/attachments',
    describeRoute({
      operationId: 'udfAttachmentList',
      summary: 'List UDF attachments',
      description:
        'Returns the current service attachments for a UDF, with at most one attachment per service.',
      tags: ['UDF'],
      security: [{ basicAuth: ['control-plane:organization:view-udfs'] }],
      responses: {
        '200': {
          description: 'Successful response.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      result: Schema.Array(UdfAttachmentSchema).annotate({
                        description: 'Current service attachments for the UDF in this page.',
                      }),
                      limit: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Maximum number of results returned in this page.',
                      }),
                      totalCount: Schema.Union([
                        Schema.Number.check(Schema.isInt()),
                        Schema.Null,
                      ]).annotate({
                        description:
                          'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
                      }),
                      nextCursor: Schema.Union([Schema.String, Schema.Null]).annotate({
                        description:
                          'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
                      }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'result',
                          'limit',
                          'totalCount',
                          'nextCursor',
                          'status',
                          'requestId',
                        ].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({ description: 'Error message.' }),
                      issues: Schema.optionalKey(
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              path: Schema.Array(
                                Schema.Union([Schema.String, Schema.Number]),
                              ).annotate({ description: 'Path to the invalid field.' }),
                              code: Schema.String.annotate({
                                description: 'Validation issue code.',
                              }),
                              message: Schema.String.annotate({
                                description: 'Human-readable description of the issue.',
                              }),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                ['path', 'code', 'message'].includes(key),
                              ),
                            ),
                          ),
                        ).annotate({
                          description: 'Validation issues that caused the request to be rejected.',
                        }),
                      ),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['error', 'issues', 'status', 'requestId'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'UDF not found.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({
                        description: 'Human-readable error message.',
                      }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [404],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['error', 'status', 'requestId'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({ description: 'Error message.' }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.entries(input).every(
                        ([key, value]) =>
                          ['error', 'status', 'requestId'].includes(key) ||
                          Schema.is(Schema.toEncoded(Schema.Unknown))(value),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested organization.' }),
          functionName: Schema.String.check(Schema.isPattern(/^[A-Za-z][A-Za-z0-9_]*$/)).annotate({
            description: 'Name of the UDF.',
          }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Cursor returned as `nextCursor` on the previous page.',
            }),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThan(0), Schema.isLessThanOrEqualTo(100))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
            .annotate({
              description:
                'Maximum number of records to return per page. Defaults to 100. Maximum is 100.',
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/udfs/:functionName/attachments/:serviceId',
    describeRoute({
      operationId: 'udfAttachmentGet',
      summary: 'Get UDF attachment',
      description: 'Returns the current attachment of a UDF to one service.',
      tags: ['UDF'],
      security: [{ basicAuth: ['control-plane:organization:view-udfs'] }],
      responses: {
        '200': {
          description: 'Successful response.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                      result: UdfAttachmentSchema,
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['status', 'requestId', 'result'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({ description: 'Error message.' }),
                      issues: Schema.optionalKey(
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              path: Schema.Array(
                                Schema.Union([Schema.String, Schema.Number]),
                              ).annotate({ description: 'Path to the invalid field.' }),
                              code: Schema.String.annotate({
                                description: 'Validation issue code.',
                              }),
                              message: Schema.String.annotate({
                                description: 'Human-readable description of the issue.',
                              }),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                ['path', 'code', 'message'].includes(key),
                              ),
                            ),
                          ),
                        ).annotate({
                          description: 'Validation issues that caused the request to be rejected.',
                        }),
                      ),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['error', 'issues', 'status', 'requestId'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'UDF not found or not attached to this service.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({
                        description: 'Human-readable error message.',
                      }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [404],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['error', 'status', 'requestId'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({ description: 'Error message.' }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.entries(input).every(
                        ([key, value]) =>
                          ['error', 'status', 'requestId'].includes(key) ||
                          Schema.is(Schema.toEncoded(Schema.Unknown))(value),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested organization.' }),
          functionName: Schema.String.check(Schema.isPattern(/^[A-Za-z][A-Za-z0-9_]*$/)).annotate({
            description: 'Name of the UDF.',
          }),
          serviceId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested service.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/organizations/:organizationId/udfs/:functionName/attachments/:serviceId',
    describeRoute({
      operationId: 'udfAttach',
      summary: 'Attach UDF to service',
      description:
        'Attaches one UDF version to a service, replacing the current version when necessary. When version is omitted, the latest ready version is attached.',
      tags: ['UDF'],
      security: [{ basicAuth: ['control-plane:organization:manage-udfs'] }],
      responses: {
        '200': {
          description: 'Current attachment state.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                      result: UdfAttachmentSchema,
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['status', 'requestId', 'result'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'The service does not support UDFs.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({
                        description: 'Human-readable error message.',
                      }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['error', 'status', 'requestId'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'UDF, version, or service not found.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({
                        description: 'Human-readable error message.',
                      }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [404],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['error', 'status', 'requestId'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '409': {
          description:
            'The requested version is not ready or another attachment transition is in progress.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({
                        description: 'Human-readable error message.',
                      }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [409],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['error', 'status', 'requestId'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '422': {
          description: 'Service UDF attachment limit exceeded.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({
                        description: 'Human-readable error message.',
                      }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [422],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['error', 'status', 'requestId'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '424': {
          description: 'The service must be running before the UDF can be attached.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({
                        description: 'Human-readable error message.',
                      }),
                      code: Schema.Literals([
                        'SERVICE_IDLE',
                        'SERVICE_NOT_RUNNING',
                        'SERVICE_STOPPED',
                      ]).annotate({ description: 'Reason the attachment could not be started.' }),
                      serviceState: Schema.Literals([
                        'starting',
                        'stopping',
                        'terminating',
                        'softdeleting',
                        'awaking',
                        'partially_running',
                        'provisioning',
                        'running',
                        'stopped',
                        'terminated',
                        'softdeleted',
                        'degraded',
                        'failed',
                        'idle',
                      ]).annotate({ description: 'Current state of the service.' }),
                      canWake: Schema.Boolean.annotate({
                        description:
                          'Whether the service can be woken before retrying the attachment.',
                      }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [424],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'error',
                          'code',
                          'serviceState',
                          'canWake',
                          'status',
                          'requestId',
                        ].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({ description: 'Error message.' }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.entries(input).every(
                        ([key, value]) =>
                          ['error', 'status', 'requestId'].includes(key) ||
                          Schema.is(Schema.toEncoded(Schema.Unknown))(value),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested organization.' }),
          functionName: Schema.String.check(Schema.isPattern(/^[A-Za-z][A-Za-z0-9_]*$/)).annotate({
            description: 'Name of the UDF.',
          }),
          serviceId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested service.' }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0)).annotate({
              description: 'Version to attach. When omitted, the latest ready version is attached.',
              jsonSchemaExamples: [1],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/udfs/:functionName/attachments/:serviceId',
    describeRoute({
      operationId: 'udfDetach',
      summary: 'Detach UDF from service',
      description: 'Detaches a UDF from a service.',
      tags: ['UDF'],
      security: [{ basicAuth: ['control-plane:organization:manage-udfs'] }],
      responses: {
        '200': {
          description: 'UDF detached.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['status', 'requestId'].includes(key)),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({ description: 'Error message.' }),
                      issues: Schema.optionalKey(
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              path: Schema.Array(
                                Schema.Union([Schema.String, Schema.Number]),
                              ).annotate({ description: 'Path to the invalid field.' }),
                              code: Schema.String.annotate({
                                description: 'Validation issue code.',
                              }),
                              message: Schema.String.annotate({
                                description: 'Human-readable description of the issue.',
                              }),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                ['path', 'code', 'message'].includes(key),
                              ),
                            ),
                          ),
                        ).annotate({
                          description: 'Validation issues that caused the request to be rejected.',
                        }),
                      ),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['error', 'issues', 'status', 'requestId'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'UDF not found.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({
                        description: 'Human-readable error message.',
                      }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [404],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['error', 'status', 'requestId'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '409': {
          description: 'An attachment transition is already in progress.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({
                        description: 'Human-readable error message.',
                      }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [409],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['error', 'status', 'requestId'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({ description: 'Error message.' }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.entries(input).every(
                        ([key, value]) =>
                          ['error', 'status', 'requestId'].includes(key) ||
                          Schema.is(Schema.toEncoded(Schema.Unknown))(value),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested organization.' }),
          functionName: Schema.String.check(Schema.isPattern(/^[A-Za-z][A-Za-z0-9_]*$/)).annotate({
            description: 'Name of the UDF.',
          }),
          serviceId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested service.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/udfs/:functionName/versions',
    describeRoute({
      operationId: 'udfVersionList',
      summary: 'List UDF versions',
      description: 'Returns all versions of a UDF.',
      tags: ['UDF'],
      security: [{ basicAuth: ['control-plane:organization:view-udfs'] }],
      responses: {
        '200': {
          description: 'Successful response.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      result: Schema.Array(UdfSchema).annotate({
                        description: 'Versions of the UDF in this page.',
                      }),
                      limit: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Maximum number of results returned in this page.',
                      }),
                      totalCount: Schema.Union([
                        Schema.Number.check(Schema.isInt()),
                        Schema.Null,
                      ]).annotate({
                        description:
                          'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
                      }),
                      nextCursor: Schema.Union([Schema.String, Schema.Null]).annotate({
                        description:
                          'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
                      }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'result',
                          'limit',
                          'totalCount',
                          'nextCursor',
                          'status',
                          'requestId',
                        ].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({ description: 'Error message.' }),
                      issues: Schema.optionalKey(
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              path: Schema.Array(
                                Schema.Union([Schema.String, Schema.Number]),
                              ).annotate({ description: 'Path to the invalid field.' }),
                              code: Schema.String.annotate({
                                description: 'Validation issue code.',
                              }),
                              message: Schema.String.annotate({
                                description: 'Human-readable description of the issue.',
                              }),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                ['path', 'code', 'message'].includes(key),
                              ),
                            ),
                          ),
                        ).annotate({
                          description: 'Validation issues that caused the request to be rejected.',
                        }),
                      ),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['error', 'issues', 'status', 'requestId'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'UDF not found.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({
                        description: 'Human-readable error message.',
                      }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [404],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['error', 'status', 'requestId'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({ description: 'Error message.' }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.entries(input).every(
                        ([key, value]) =>
                          ['error', 'status', 'requestId'].includes(key) ||
                          Schema.is(Schema.toEncoded(Schema.Unknown))(value),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested organization.' }),
          functionName: Schema.String.check(Schema.isPattern(/^[A-Za-z][A-Za-z0-9_]*$/)).annotate({
            description: 'Name of the UDF.',
          }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Cursor returned as `nextCursor` on the previous page.',
            }),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThan(0), Schema.isLessThanOrEqualTo(100))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
            .annotate({
              description:
                'Maximum number of records to return per page. Defaults to 100. Maximum is 100.',
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/udfs/:functionName/versions',
    describeRoute({
      operationId: 'udfVersionCreate',
      summary: 'Create UDF version',
      description:
        'Consumes a source archive, assigns a version, and starts the UDF build. Optional configuration fields omitted from the request use the defaults documented in the request schema; values are not inherited from the previous version. Retry by requesting a new upload URL and re-uploading.',
      tags: ['UDF'],
      security: [{ basicAuth: ['control-plane:organization:manage-udfs'] }],
      responses: {
        '201': {
          description: 'UDF version created and building.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [201],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                      result: UdfSchema,
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['status', 'requestId', 'result'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({ description: 'Error message.' }),
                      issues: Schema.optionalKey(
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              path: Schema.Array(
                                Schema.Union([Schema.String, Schema.Number]),
                              ).annotate({ description: 'Path to the invalid field.' }),
                              code: Schema.String.annotate({
                                description: 'Validation issue code.',
                              }),
                              message: Schema.String.annotate({
                                description: 'Human-readable description of the issue.',
                              }),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                ['path', 'code', 'message'].includes(key),
                              ),
                            ),
                          ),
                        ).annotate({
                          description: 'Validation issues that caused the request to be rejected.',
                        }),
                      ),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['error', 'issues', 'status', 'requestId'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Requested UDF features are not enabled.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({
                        description: 'Human-readable error message.',
                      }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [403],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['error', 'status', 'requestId'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'UDF not found.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({
                        description: 'Human-readable error message.',
                      }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [404],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['error', 'status', 'requestId'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '409': {
          description: 'A concurrent request conflicted with this request.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({
                        description: 'Human-readable error message.',
                      }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [409],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['error', 'status', 'requestId'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '410': {
          description: 'The source archive is unavailable.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({
                        description: 'Human-readable error message.',
                      }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [410],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['error', 'status', 'requestId'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({ description: 'Error message.' }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.entries(input).every(
                        ([key, value]) =>
                          ['error', 'status', 'requestId'].includes(key) ||
                          Schema.is(Schema.toEncoded(Schema.Unknown))(value),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested organization.' }),
          functionName: Schema.String.check(Schema.isPattern(/^[A-Za-z][A-Za-z0-9_]*$/)).annotate({
            description: 'Name of the UDF.',
          }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UdfVersionCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/udfs/:functionName/versions/:version',
    describeRoute({
      operationId: 'udfVersionDelete',
      summary: 'Delete UDF version',
      description: 'Deletes a UDF version. The UDF must not be attached to any services.',
      tags: ['UDF'],
      security: [{ basicAuth: ['control-plane:organization:manage-udfs'] }],
      responses: {
        '200': {
          description: 'UDF version deleted.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [200],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['status', 'requestId'].includes(key)),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request cannot be processed due to a client error. Please verify your request parameters and try again.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({ description: 'Error message.' }),
                      issues: Schema.optionalKey(
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              path: Schema.Array(
                                Schema.Union([Schema.String, Schema.Number]),
                              ).annotate({ description: 'Path to the invalid field.' }),
                              code: Schema.String.annotate({
                                description: 'Validation issue code.',
                              }),
                              message: Schema.String.annotate({
                                description: 'Human-readable description of the issue.',
                              }),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                ['path', 'code', 'message'].includes(key),
                              ),
                            ),
                          ),
                        ).annotate({
                          description: 'Validation issues that caused the request to be rejected.',
                        }),
                      ),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [400],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['error', 'issues', 'status', 'requestId'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'UDF or version not found.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({
                        description: 'Human-readable error message.',
                      }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [404],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['error', 'status', 'requestId'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '409': {
          description:
            'The UDF version is the latest version, is attached to a service, or is still building.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({
                        description: 'Human-readable error message.',
                      }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [409],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['error', 'status', 'requestId'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'An internal server error has occurred. If this issue persists, please contact ClickHouse Cloud support for assistance.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      error: Schema.String.annotate({ description: 'Error message.' }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'HTTP status code.',
                        jsonSchemaExamples: [500],
                      }),
                      requestId: Schema.String.check(
                        Schema.isUUID(),
                        Schema.isPattern(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                        ),
                      ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.entries(input).every(
                        ([key, value]) =>
                          ['error', 'status', 'requestId'].includes(key) ||
                          Schema.is(Schema.toEncoded(Schema.Unknown))(value),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested organization.' }),
          functionName: Schema.String.check(Schema.isPattern(/^[A-Za-z][A-Za-z0-9_]*$/)).annotate({
            description: 'Name of the UDF.',
          }),
          version: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThan(0))
            .annotate({ description: 'Version number of the UDF.', jsonSchemaExamples: [1] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
