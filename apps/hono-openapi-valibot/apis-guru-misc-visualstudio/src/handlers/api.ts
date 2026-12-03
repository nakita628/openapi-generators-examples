import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AddForwardedPortSettingsSchema,
  AgentResponseSchema,
  BillSummarySchema,
  ChangeResourceDeletionRequestBodySchema,
  ClaimVMBodySchema,
  CloudEnvironmentFolderBodySchema,
  CloudEnvironmentResultSchema,
  CreateCloudEnvironmentBodySchema,
  CreateEnvironmentPoolResourceBodySchema,
  CreateEnvironmentStateChangeBodySchema,
  CreateOrUpdatePoolBodySchema,
  CreatePoolGroupBodySchema,
  CreatePrebuildTemplateBodySchema,
  CreateTemplateResultSchema,
  DeletePrebuildTemplatesBodySchema,
  EnvironmentRegistrationCallbackBodySchema,
  EnvironmentStateChangeSchema,
  HeartBeatBodySchema,
  IssueDelegatePlanAccessTokenBodySchema,
  LocationInfoResultSchema,
  LocationsResultSchema,
  MessageCodesSchema,
  NetworkSettingsResourceSchema,
  NetworkSettingsResourceListSchema,
  NotificationDataBodySchema,
  PlanResourceSchema,
  PlanResourceHeadersSchema,
  PlanResourceListSchema,
  PlanResourceUpdateBodySchema,
  PoolConfigRequestBodySchema,
  PoolDefinitionInputSchema,
  PoolGroupResultSchema,
  PoolResultSchema,
  PoolSettingsBodySchema,
  PoolStatusResponseBodySchema,
  PrebuildReadinessResultSchema,
  PrebuildTemplateInfoResultSchema,
  ProblemDetailsSchema,
  RPSubscriptionNotificationSchema,
  RefreshProfileTelemetryPropertiesRequestSchema,
  RefreshProfileTelemetryPropertiesResponseSchema,
  ReplayBillRequestBodySchema,
  ScopedCreateSecretBodySchema,
  ScopedSecretResultBodySchema,
  ScopedUpdateSecretBodySchema,
  SecretScopeSchema,
  StorageTypeSchema,
  SystemConfigurationResponseSchema,
  TelemetryDataSchema,
  TenantInfoResultSchema,
  TunnelPortInfoResultSchema,
  UnderInvestigationResponseBodySchema,
  UnfilteredCloudEnvironmentResultSchema,
  UpdateCloudEnvironmentBodySchema,
  UpdatePoolGroupBodySchema,
  UpdatePrebuildTemplateBodySchema,
  UpdatePrebuildTemplateVersionsBodySchema,
  UpdateSystemConfigurationBodySchema,
  UpdateUserSecretsRequestBodySchema,
  VMResultSchema,
  VmLogsUploadInfoSchema,
} from '../components'

export const apiHandler = new Hono()
  .post(
    '/api/v1/AgentTelemetry',
    describeRoute({
      responses: {
        '204': { description: 'No Content' },
        '401': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Unauthorized',
        },
      },
      tags: ['AgentTelemetry'],
    }),
    validator('json', v.array(TelemetryDataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/AgentTelemetry/standalone',
    describeRoute({
      responses: {
        '204': { description: 'No Content' },
        '401': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Unauthorized',
        },
      },
      tags: ['AgentTelemetry'],
    }),
    validator('json', v.array(TelemetryDataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Agents/:family',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(AgentResponseSchema) },
            'text/json': { schema: resolver(AgentResponseSchema) },
            'text/plain': { schema: resolver(AgentResponseSchema) },
          },
          description: 'Success',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
      },
      tags: ['Agents'],
    }),
    validator('param', v.object({ family: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Environments',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(CloudEnvironmentResultSchema)) },
            'text/json': { schema: resolver(v.array(CloudEnvironmentResultSchema)) },
            'text/plain': { schema: resolver(v.array(CloudEnvironmentResultSchema)) },
          },
          description: 'Success',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Unauthorized',
        },
      },
      tags: ['Environments'],
    }),
    validator(
      'query',
      v.object({
        name: v.optional(v.string()),
        planId: v.optional(v.string()),
        deleted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Environments',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(CloudEnvironmentResultSchema) },
            'text/json': { schema: resolver(CloudEnvironmentResultSchema) },
            'text/plain': { schema: resolver(CloudEnvironmentResultSchema) },
          },
          description: 'Created',
        },
        '307': {
          content: {
            'application/json': { schema: resolver(MessageCodesSchema) },
            'text/json': { schema: resolver(MessageCodesSchema) },
            'text/plain': { schema: resolver(MessageCodesSchema) },
          },
          description: 'Redirect',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(MessageCodesSchema) },
            'text/json': { schema: resolver(MessageCodesSchema) },
            'text/plain': { schema: resolver(MessageCodesSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(MessageCodesSchema) },
            'text/json': { schema: resolver(MessageCodesSchema) },
            'text/plain': { schema: resolver(MessageCodesSchema) },
          },
          description: 'Forbidden',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(MessageCodesSchema) },
            'text/json': { schema: resolver(MessageCodesSchema) },
            'text/plain': { schema: resolver(MessageCodesSchema) },
          },
          description: 'Conflict',
        },
        '503': {
          content: {
            'application/json': { schema: resolver(MessageCodesSchema) },
            'text/json': { schema: resolver(MessageCodesSchema) },
            'text/plain': { schema: resolver(MessageCodesSchema) },
          },
          description: 'Server Error',
        },
      },
      tags: ['Environments'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          access: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    validator('json', CreateCloudEnvironmentBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Environments/:environmentId',
    describeRoute({
      operationId: 'GetEnvironmentRoute',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CloudEnvironmentResultSchema) },
            'text/json': { schema: resolver(CloudEnvironmentResultSchema) },
            'text/plain': { schema: resolver(CloudEnvironmentResultSchema) },
          },
          description: 'Success',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
      },
      tags: ['Environments'],
    }),
    validator(
      'param',
      v.object({
        environmentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        connect: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        pfConnect: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        deleted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/Environments/:environmentId',
    describeRoute({
      responses: {
        '204': { description: 'No Content' },
        '401': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
      },
      tags: ['Environments'],
    }),
    validator(
      'param',
      v.object({
        environmentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/Environments/:environmentId',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CloudEnvironmentResultSchema) },
            'text/json': { schema: resolver(CloudEnvironmentResultSchema) },
            'text/plain': { schema: resolver(CloudEnvironmentResultSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(v.array(MessageCodesSchema)) },
            'text/json': { schema: resolver(v.array(MessageCodesSchema)) },
            'text/plain': { schema: resolver(v.array(MessageCodesSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Conflict',
        },
      },
      tags: ['Environments'],
    }),
    validator('param', v.object({ environmentId: v.string() })),
    validator('json', UpdateCloudEnvironmentBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Environments/:environmentId/_callback',
    describeRoute({
      operationId: 'UpdateEnvironmentRoute',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CloudEnvironmentResultSchema) },
            'text/json': { schema: resolver(CloudEnvironmentResultSchema) },
            'text/plain': { schema: resolver(CloudEnvironmentResultSchema) },
          },
          description: 'Success',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
      },
      tags: ['Environments'],
    }),
    validator('param', v.object({ environmentId: v.string() })),
    validator('json', EnvironmentRegistrationCallbackBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Environments/:environmentId/archive',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(UnfilteredCloudEnvironmentResultSchema) },
            'text/json': { schema: resolver(UnfilteredCloudEnvironmentResultSchema) },
            'text/plain': { schema: resolver(UnfilteredCloudEnvironmentResultSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(MessageCodesSchema) },
            'text/json': { schema: resolver(MessageCodesSchema) },
            'text/plain': { schema: resolver(MessageCodesSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
        '503': {
          content: {
            'application/json': { schema: resolver(MessageCodesSchema) },
            'text/json': { schema: resolver(MessageCodesSchema) },
            'text/plain': { schema: resolver(MessageCodesSchema) },
          },
          description: 'Server Error',
        },
      },
      tags: ['Environments'],
    }),
    validator(
      'param',
      v.object({
        environmentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Environments/:environmentId/archive',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CloudEnvironmentResultSchema) },
            'text/json': { schema: resolver(CloudEnvironmentResultSchema) },
            'text/plain': { schema: resolver(CloudEnvironmentResultSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(MessageCodesSchema) },
            'text/json': { schema: resolver(MessageCodesSchema) },
            'text/plain': { schema: resolver(MessageCodesSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
        '503': {
          content: {
            'application/json': { schema: resolver(MessageCodesSchema) },
            'text/json': { schema: resolver(MessageCodesSchema) },
            'text/plain': { schema: resolver(MessageCodesSchema) },
          },
          description: 'Server Error',
        },
      },
      tags: ['Environments'],
    }),
    validator(
      'param',
      v.object({
        environmentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Environments/:environmentId/export',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CloudEnvironmentResultSchema) },
            'text/json': { schema: resolver(CloudEnvironmentResultSchema) },
            'text/plain': { schema: resolver(CloudEnvironmentResultSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(MessageCodesSchema) },
            'text/json': { schema: resolver(MessageCodesSchema) },
            'text/plain': { schema: resolver(MessageCodesSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
        '503': {
          content: {
            'application/json': { schema: resolver(MessageCodesSchema) },
            'text/json': { schema: resolver(MessageCodesSchema) },
            'text/plain': { schema: resolver(MessageCodesSchema) },
          },
          description: 'Server Error',
        },
      },
      tags: ['Environments'],
    }),
    validator(
      'param',
      v.object({
        environmentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/Environments/:environmentId/folder',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CloudEnvironmentResultSchema) },
            'text/json': { schema: resolver(CloudEnvironmentResultSchema) },
            'text/plain': { schema: resolver(CloudEnvironmentResultSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(v.array(MessageCodesSchema)) },
            'text/json': { schema: resolver(v.array(MessageCodesSchema)) },
            'text/plain': { schema: resolver(v.array(MessageCodesSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
      },
      tags: ['Environments'],
    }),
    validator('param', v.object({ environmentId: v.string() })),
    validator('json', CloudEnvironmentFolderBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Environments/:environmentId/heartbeattoken',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CloudEnvironmentResultSchema) },
            'text/json': { schema: resolver(CloudEnvironmentResultSchema) },
            'text/plain': { schema: resolver(CloudEnvironmentResultSchema) },
          },
          description: 'Success',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
      },
      tags: ['Environments'],
    }),
    validator('param', v.object({ environmentId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Environments/:environmentId/notify',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.string()) },
            'text/json': { schema: resolver(v.string()) },
            'text/plain': { schema: resolver(v.string()) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(MessageCodesSchema) },
            'text/json': { schema: resolver(MessageCodesSchema) },
            'text/plain': { schema: resolver(MessageCodesSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
      },
      tags: ['Environments'],
    }),
    validator(
      'param',
      v.object({
        environmentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', NotificationDataBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/Environments/:environmentId/ports/:port',
    describeRoute({
      responses: {
        '200': { description: 'Success' },
        '400': {
          content: {
            'application/json': { schema: resolver(MessageCodesSchema) },
            'text/json': { schema: resolver(MessageCodesSchema) },
            'text/plain': { schema: resolver(MessageCodesSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
        '503': {
          content: {
            'application/json': { schema: resolver(MessageCodesSchema) },
            'text/json': { schema: resolver(MessageCodesSchema) },
            'text/plain': { schema: resolver(MessageCodesSchema) },
          },
          description: 'Server Error',
        },
      },
      tags: ['Environments'],
    }),
    validator(
      'param',
      v.object({
        environmentId: v.string(),
        port: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 65535 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(65535),
        ),
      }),
    ),
    validator('json', AddForwardedPortSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/Environments/:environmentId/ports/:port',
    describeRoute({
      responses: {
        '200': { description: 'Success' },
        '400': {
          content: {
            'application/json': { schema: resolver(MessageCodesSchema) },
            'text/json': { schema: resolver(MessageCodesSchema) },
            'text/plain': { schema: resolver(MessageCodesSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
        '503': {
          content: {
            'application/json': { schema: resolver(MessageCodesSchema) },
            'text/json': { schema: resolver(MessageCodesSchema) },
            'text/plain': { schema: resolver(MessageCodesSchema) },
          },
          description: 'Server Error',
        },
      },
      tags: ['Environments'],
    }),
    validator(
      'param',
      v.object({
        environmentId: v.string(),
        port: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 65535 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(65535),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/Environments/:environmentId/restore',
    describeRoute({
      responses: {
        '200': { description: 'Success' },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Forbidden',
        },
      },
      tags: ['Environments'],
    }),
    validator(
      'param',
      v.object({
        environmentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/Environments/:environmentId/secrets',
    describeRoute({
      responses: {
        '204': {
          content: {
            'application/json': { schema: resolver(CloudEnvironmentResultSchema) },
            'text/json': { schema: resolver(CloudEnvironmentResultSchema) },
            'text/plain': { schema: resolver(CloudEnvironmentResultSchema) },
          },
          description: 'No Content',
        },
        '307': {
          content: {
            'application/json': { schema: resolver(MessageCodesSchema) },
            'text/json': { schema: resolver(MessageCodesSchema) },
            'text/plain': { schema: resolver(MessageCodesSchema) },
          },
          description: 'Redirect',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(MessageCodesSchema) },
            'text/json': { schema: resolver(MessageCodesSchema) },
            'text/plain': { schema: resolver(MessageCodesSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(MessageCodesSchema) },
            'text/json': { schema: resolver(MessageCodesSchema) },
            'text/plain': { schema: resolver(MessageCodesSchema) },
          },
          description: 'Forbidden',
        },
        '503': {
          content: {
            'application/json': { schema: resolver(MessageCodesSchema) },
            'text/json': { schema: resolver(MessageCodesSchema) },
            'text/plain': { schema: resolver(MessageCodesSchema) },
          },
          description: 'Server Error',
        },
      },
      tags: ['Environments'],
    }),
    validator(
      'param',
      v.object({
        environmentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', UpdateUserSecretsRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Environments/:environmentId/shutdown',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CloudEnvironmentResultSchema) },
            'text/json': { schema: resolver(CloudEnvironmentResultSchema) },
            'text/plain': { schema: resolver(CloudEnvironmentResultSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(MessageCodesSchema) },
            'text/json': { schema: resolver(MessageCodesSchema) },
            'text/plain': { schema: resolver(MessageCodesSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
      },
      tags: ['Environments'],
    }),
    validator(
      'param',
      v.object({
        environmentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Environments/:environmentId/start',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CloudEnvironmentResultSchema) },
            'text/json': { schema: resolver(CloudEnvironmentResultSchema) },
            'text/plain': { schema: resolver(CloudEnvironmentResultSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(MessageCodesSchema) },
            'text/json': { schema: resolver(MessageCodesSchema) },
            'text/plain': { schema: resolver(MessageCodesSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
        '503': {
          content: {
            'application/json': { schema: resolver(MessageCodesSchema) },
            'text/json': { schema: resolver(MessageCodesSchema) },
            'text/plain': { schema: resolver(MessageCodesSchema) },
          },
          description: 'Server Error',
        },
      },
      tags: ['Environments'],
    }),
    validator(
      'param',
      v.object({
        environmentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          access: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Environments/:environmentId/state',
    describeRoute({
      responses: {
        '200': { description: 'Success' },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
      },
      tags: ['Environments'],
    }),
    validator(
      'param',
      v.object({
        environmentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Environments/:environmentId/updates',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CloudEnvironmentResultSchema) },
            'text/json': { schema: resolver(CloudEnvironmentResultSchema) },
            'text/plain': { schema: resolver(CloudEnvironmentResultSchema) },
          },
          description: 'Success',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
      },
      tags: ['Environments'],
    }),
    validator('param', v.object({ environmentId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/Billing/resend',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BillSummarySchema) },
            'text/json': { schema: resolver(BillSummarySchema) },
            'text/plain': { schema: resolver(BillSummarySchema) },
          },
          description: 'Success',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
      },
      tags: ['Billing'],
    }),
    validator('json', ReplayBillRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/GenevaActions/Billing/:environmentId',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BillSummarySchema) },
            'text/json': { schema: resolver(BillSummarySchema) },
            'text/plain': { schema: resolver(BillSummarySchema) },
          },
          description: 'Success',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
      },
      tags: ['Billing'],
    }),
    validator(
      'param',
      v.object({
        environmentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ startTime: v.string(), endTime: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/GenevaActions/Billing/:environmentId/state-changes',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(EnvironmentStateChangeSchema) },
            'text/json': { schema: resolver(EnvironmentStateChangeSchema) },
            'text/plain': { schema: resolver(EnvironmentStateChangeSchema) },
          },
          description: 'Success',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
      },
      tags: ['Billing'],
    }),
    validator(
      'param',
      v.object({
        environmentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/Billing/:environmentId/state-changes',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(EnvironmentStateChangeSchema) },
            'text/json': { schema: resolver(EnvironmentStateChangeSchema) },
            'text/plain': { schema: resolver(EnvironmentStateChangeSchema) },
          },
          description: 'Success',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
      },
      tags: ['Billing'],
    }),
    validator(
      'param',
      v.object({
        environmentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', CreateEnvironmentStateChangeBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/Configuration/:target',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SystemConfigurationResponseSchema) },
            'text/json': { schema: resolver(SystemConfigurationResponseSchema) },
            'text/plain': { schema: resolver(SystemConfigurationResponseSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
      },
      tags: ['Configuration'],
    }),
    validator('param', v.object({ target: v.string() })),
    validator('json', UpdateSystemConfigurationBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/GenevaActions/Configuration/:target/:key',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SystemConfigurationResponseSchema) },
            'text/json': { schema: resolver(SystemConfigurationResponseSchema) },
            'text/plain': { schema: resolver(SystemConfigurationResponseSchema) },
          },
          description: 'Success',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
      },
      tags: ['Configuration'],
    }),
    validator('param', v.object({ target: v.string(), key: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/GenevaActions/Configuration/:target/:key',
    describeRoute({
      responses: {
        '200': { description: 'Success' },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
      },
      tags: ['Configuration'],
    }),
    validator('param', v.object({ target: v.string(), key: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/GenevaActions/Environments/:environmentId',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CloudEnvironmentResultSchema) },
            'text/json': { schema: resolver(CloudEnvironmentResultSchema) },
            'text/plain': { schema: resolver(CloudEnvironmentResultSchema) },
          },
          description: 'Success',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
      },
      tags: ['Environments'],
    }),
    validator('param', v.object({ environmentId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/GenevaActions/Environments/:environmentId',
    describeRoute({
      responses: {
        '204': { description: 'No Content' },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
      },
      tags: ['Environments'],
    }),
    validator(
      'param',
      v.object({
        environmentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ deletionType: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/GenevaActions/Environments/:environmentId/archive',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CloudEnvironmentResultSchema) },
            'text/json': { schema: resolver(CloudEnvironmentResultSchema) },
            'text/plain': { schema: resolver(CloudEnvironmentResultSchema) },
          },
          description: 'Success',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
      },
      tags: ['Environments'],
    }),
    validator(
      'param',
      v.object({
        environmentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/GenevaActions/Environments/:environmentId/archived_storage_sas/:targetBlob',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.string()) },
            'text/json': { schema: resolver(v.string()) },
            'text/plain': { schema: resolver(v.string()) },
          },
          description: 'Success',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
      },
      tags: ['Environments'],
    }),
    validator('param', v.object({ environmentId: v.string(), targetBlob: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/GenevaActions/Environments/:environmentId/shutdown',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CloudEnvironmentResultSchema) },
            'text/json': { schema: resolver(CloudEnvironmentResultSchema) },
            'text/plain': { schema: resolver(CloudEnvironmentResultSchema) },
          },
          description: 'Success',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
      },
      tags: ['Environments'],
    }),
    validator(
      'param',
      v.object({
        environmentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/Environments/:environmentId/upload/running/vm/logs',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(VmLogsUploadInfoSchema) },
            'text/json': { schema: resolver(VmLogsUploadInfoSchema) },
            'text/plain': { schema: resolver(VmLogsUploadInfoSchema) },
          },
          description: 'Success',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
      },
      tags: ['Environments'],
    }),
    validator('param', v.object({ environmentId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/Pools/change-resource-deletion-setting',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SystemConfigurationResponseSchema) },
            'text/json': { schema: resolver(SystemConfigurationResponseSchema) },
            'text/plain': { schema: resolver(SystemConfigurationResponseSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
      },
      tags: ['Pools'],
    }),
    validator('json', ChangeResourceDeletionRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/Pools/:poolCode/rotate-pool',
    describeRoute({
      responses: {
        '200': { description: 'Success' },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
        '503': { description: 'Server Error' },
      },
      tags: ['Pools'],
    }),
    validator('param', v.object({ poolCode: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/Pools/:target',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SystemConfigurationResponseSchema) },
            'text/json': { schema: resolver(SystemConfigurationResponseSchema) },
            'text/plain': { schema: resolver(SystemConfigurationResponseSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
      },
      tags: ['Pools'],
    }),
    validator('param', v.object({ target: v.string() })),
    validator('json', PoolConfigRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/Prebuilds/pools/createorupdatesettings',
    describeRoute({
      responses: {
        '201': { description: 'Created' },
        '400': {
          content: {
            'application/json': { schema: resolver(MessageCodesSchema) },
            'text/json': { schema: resolver(MessageCodesSchema) },
            'text/plain': { schema: resolver(MessageCodesSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
      },
      tags: ['Prebuilds'],
    }),
    validator('json', PoolSettingsBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/Prebuilds/pools/delete',
    describeRoute({
      responses: {
        '201': { description: 'Created' },
        '401': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
      },
      tags: ['Prebuilds'],
    }),
    validator('json', PoolSettingsBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/Privacy/refresh-profile-telemetry-properties',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(RefreshProfileTelemetryPropertiesResponseSchema),
            },
            'text/json': { schema: resolver(RefreshProfileTelemetryPropertiesResponseSchema) },
            'text/plain': { schema: resolver(RefreshProfileTelemetryPropertiesResponseSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
      },
      tags: ['Privacy'],
    }),
    validator('json', RefreshProfileTelemetryPropertiesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/Resources/:resourceId/under-investigation',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(UnderInvestigationResponseBodySchema) },
            'text/json': { schema: resolver(UnderInvestigationResponseBodySchema) },
            'text/plain': { schema: resolver(UnderInvestigationResponseBodySchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
      },
      tags: ['Resources'],
    }),
    validator('param', v.object({ resourceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/VnetPoolDefinitions',
    describeRoute({
      responses: {
        '200': { description: 'Success' },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
        '503': { description: 'Server Error' },
      },
      tags: ['VnetPoolDefinitions'],
    }),
    validator('json', PoolDefinitionInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/GenevaActions/VnetPoolDefinitions',
    describeRoute({
      responses: {
        '200': { description: 'Success' },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
        '503': { description: 'Server Error' },
      },
      tags: ['VnetPoolDefinitions'],
    }),
    validator('json', PoolDefinitionInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/HeartBeat',
    describeRoute({
      responses: {
        '204': { description: 'No Content' },
        '422': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Client Error',
        },
      },
      tags: ['HeartBeat'],
    }),
    validator('json', HeartBeatBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Locations',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(LocationsResultSchema) },
            'text/json': { schema: resolver(LocationsResultSchema) },
            'text/plain': { schema: resolver(LocationsResultSchema) },
          },
          description: 'Success',
        },
      },
      tags: ['Locations'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Locations/:location',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(LocationInfoResultSchema) },
            'text/json': { schema: resolver(LocationInfoResultSchema) },
            'text/plain': { schema: resolver(LocationInfoResultSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
      },
      tags: ['Locations'],
    }),
    validator('param', v.object({ location: v.string() })),
    validator('query', v.partial(v.object({ planId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/Prebuilds/pools/:poolId/instances',
    describeRoute({
      responses: {
        '201': { description: 'Created' },
        '401': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
      },
      tags: ['Prebuilds'],
    }),
    validator('param', v.object({ poolId: v.string() })),
    validator('json', CreateEnvironmentPoolResourceBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Prebuilds/pools/:poolId/instances',
    describeRoute({
      responses: {
        '201': { description: 'Created' },
        '401': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
      },
      tags: ['Prebuilds'],
    }),
    validator('param', v.object({ poolId: v.string() })),
    validator('json', CreateEnvironmentPoolResourceBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Prebuilds/template/:environmentId',
    describeRoute({
      operationId: 'GetTemplateInfoRoute',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PrebuildTemplateInfoResultSchema) },
            'text/json': { schema: resolver(PrebuildTemplateInfoResultSchema) },
            'text/plain': { schema: resolver(PrebuildTemplateInfoResultSchema) },
          },
          description: 'Success',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
      },
      tags: ['Prebuilds'],
    }),
    validator(
      'param',
      v.object({
        environmentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Prebuilds/templates/repo/:repoId/branch/:branchName/hash/:prebuildHash/location/:location/skus',
    describeRoute({
      operationId: 'GetPrebuildReadinessRoute',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PrebuildReadinessResultSchema) },
            'text/json': { schema: resolver(PrebuildReadinessResultSchema) },
            'text/plain': { schema: resolver(PrebuildReadinessResultSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(v.string()) },
            'text/json': { schema: resolver(v.string()) },
            'text/plain': { schema: resolver(v.string()) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
      },
      tags: ['Prebuilds'],
    }),
    validator(
      'param',
      v.object({
        repoId: v.string(),
        branchName: v.string(),
        prebuildHash: v.string(),
        location: v.string(),
      }),
    ),
    validator('query', v.partial(v.object({ storageType: StorageTypeSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Sas',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(ScopedSecretResultBodySchema)) },
            'text/json': { schema: resolver(v.array(ScopedSecretResultBodySchema)) },
            'text/plain': { schema: resolver(v.array(ScopedSecretResultBodySchema)) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Forbidden',
        },
      },
      tags: ['Sas'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Secrets',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(ScopedSecretResultBodySchema)) },
            'text/json': { schema: resolver(v.array(ScopedSecretResultBodySchema)) },
            'text/plain': { schema: resolver(v.array(ScopedSecretResultBodySchema)) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Forbidden',
        },
      },
      tags: ['Secrets'],
    }),
    validator('query', v.partial(v.object({ planId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Secrets',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ScopedSecretResultBodySchema) },
            'text/json': { schema: resolver(ScopedSecretResultBodySchema) },
            'text/plain': { schema: resolver(ScopedSecretResultBodySchema) },
          },
          description: 'Success',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Forbidden',
        },
      },
      tags: ['Secrets'],
    }),
    validator('query', v.partial(v.object({ planId: v.string() }))),
    validator('json', ScopedCreateSecretBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/Secrets/:secretId',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ScopedSecretResultBodySchema) },
            'text/json': { schema: resolver(ScopedSecretResultBodySchema) },
            'text/plain': { schema: resolver(ScopedSecretResultBodySchema) },
          },
          description: 'Success',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Forbidden',
        },
      },
      tags: ['Secrets'],
    }),
    validator(
      'param',
      v.object({
        secretId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ planId: v.string() }))),
    validator('json', ScopedUpdateSecretBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/Secrets/:secretId',
    describeRoute({
      responses: {
        '204': { description: 'No Content' },
        '401': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Forbidden',
        },
      },
      tags: ['Secrets'],
    }),
    validator(
      'param',
      v.object({
        secretId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ planId: v.string(), scope: SecretScopeSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Tenant/:tenantId',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(TenantInfoResultSchema) },
            'text/json': { schema: resolver(TenantInfoResultSchema) },
            'text/plain': { schema: resolver(TenantInfoResultSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
        '500': { description: 'Server Error' },
        '503': { description: 'Server Error' },
      },
      tags: ['Tenant'],
    }),
    validator(
      'param',
      v.object({
        tenantId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/Tenant/:tenantId',
    describeRoute({
      responses: {
        '200': { description: 'Success' },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Unauthorized',
        },
        '500': { description: 'Server Error' },
        '503': { description: 'Server Error' },
      },
      tags: ['Tenant'],
    }),
    validator(
      'param',
      v.object({
        tenantId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/Tenant/:tenantId',
    describeRoute({
      responses: {
        '200': { description: 'Success' },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
        '500': { description: 'Server Error' },
        '503': { description: 'Server Error' },
      },
      tags: ['Tenant'],
    }),
    validator(
      'param',
      v.object({
        tenantId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/plans/:planName/deleteAllCodespaces',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Tokens'] }),
    validator('param', v.object({ planName: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          expiration: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    validator('header', v.partial(v.object({ 'x-subscription-id': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/plans/:planName/readAllCodespaces',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Tokens'] }),
    validator('param', v.object({ planName: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          expiration: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    validator('header', v.partial(v.object({ 'x-subscription-id': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/plans/:planName/writeCodespaces',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Tokens'] }),
    validator('param', v.object({ planName: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          expiration: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    validator('header', v.partial(v.object({ 'x-subscription-id': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/plans/:planName/writeDelegates',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Tokens'] }),
    validator('param', v.object({ planName: v.string() })),
    validator('header', v.partial(v.object({ 'x-subscription-id': v.string() }))),
    validator('json', IssueDelegatePlanAccessTokenBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/Tokens/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/:providerNamespace/plans/:resourceName',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Tokens'] }),
    validator(
      'param',
      v.object({
        subscriptionId: v.string(),
        resourceGroup: v.string(),
        providerNamespace: v.string(),
        resourceName: v.string(),
      }),
    ),
    validator('header', v.partial(v.object({ headers: PlanResourceHeadersSchema }))),
    validator('json', PlanResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/:providerNamespace/plans/:resourceName/deleteAllCodespaces',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Tokens'] }),
    validator(
      'param',
      v.object({
        subscriptionId: v.string(),
        resourceGroup: v.string(),
        providerNamespace: v.string(),
        resourceName: v.string(),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          expiration: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/:providerNamespace/plans/:resourceName/deleteAllEnvironments',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Tokens'] }),
    validator(
      'param',
      v.object({
        subscriptionId: v.string(),
        resourceGroup: v.string(),
        providerNamespace: v.string(),
        resourceName: v.string(),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          expiration: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/:providerNamespace/plans/:resourceName/readAllCodespaces',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Tokens'] }),
    validator(
      'param',
      v.object({
        subscriptionId: v.string(),
        resourceGroup: v.string(),
        providerNamespace: v.string(),
        resourceName: v.string(),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          expiration: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/:providerNamespace/plans/:resourceName/readAllEnvironments',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Tokens'] }),
    validator(
      'param',
      v.object({
        subscriptionId: v.string(),
        resourceGroup: v.string(),
        providerNamespace: v.string(),
        resourceName: v.string(),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          expiration: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/:providerNamespace/plans/:resourceName/writeCodespaces',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Tokens'] }),
    validator(
      'param',
      v.object({
        subscriptionId: v.string(),
        resourceGroup: v.string(),
        providerNamespace: v.string(),
        resourceName: v.string(),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          expiration: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/:providerNamespace/plans/:resourceName/writeDelegates',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Tokens'] }),
    validator(
      'param',
      v.object({
        subscriptionId: v.string(),
        resourceGroup: v.string(),
        providerNamespace: v.string(),
        resourceName: v.string(),
      }),
    ),
    validator('json', IssueDelegatePlanAccessTokenBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/:providerNamespace/plans/:resourceName/writeEnvironments',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Tokens'] }),
    validator(
      'param',
      v.object({
        subscriptionId: v.string(),
        resourceGroup: v.string(),
        providerNamespace: v.string(),
        resourceName: v.string(),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          expiration: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Tunnel/:environmentId/portInfo',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(TunnelPortInfoResultSchema) },
            'text/json': { schema: resolver(TunnelPortInfoResultSchema) },
            'text/plain': { schema: resolver(TunnelPortInfoResultSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
      },
      tags: ['Tunnel'],
    }),
    validator(
      'param',
      v.object({
        environmentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          portNumber: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/UserSubscriptions',
    describeRoute({
      responses: { '200': { description: 'Success' } },
      tags: ['UserSubscriptions'],
    }),
    validator('query', v.partial(v.object({ email: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/UserSubscriptions',
    describeRoute({
      responses: { '200': { description: 'Success' } },
      tags: ['UserSubscriptions'],
    }),
    validator('query', v.partial(v.object({ email: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/pools/default',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(PoolStatusResponseBodySchema)) },
            'text/json': { schema: resolver(v.array(PoolStatusResponseBodySchema)) },
            'text/plain': { schema: resolver(v.array(PoolStatusResponseBodySchema)) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
      },
      tags: ['Pools'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          skuName: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/subscriptions/:subscriptionId/providers/GitHub.Network/:resourceType/SubscriptionLifeCycleNotification',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['NetworkSettings'] }),
    validator('param', v.object({ subscriptionId: v.string(), resourceType: v.string() })),
    validator('json', RPSubscriptionNotificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/providers/GitHub.Network/:resourceType/resourceReadBegin',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['NetworkSettings'] }),
    validator('param', v.object({ subscriptionId: v.string(), resourceType: v.string() })),
    validator('json', NetworkSettingsResourceListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/subscriptions/:subscriptionId/providers/Microsoft.Codespaces/plans/SubscriptionLifeCycleNotification',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator('param', v.object({ subscriptionId: v.string() })),
    validator('json', RPSubscriptionNotificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/providers/Microsoft.Codespaces/plans/resourceReadBegin',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator('param', v.object({ subscriptionId: v.string() })),
    validator('json', PlanResourceListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/subscriptions/:subscriptionId/providers/Microsoft.VSOnline/plans/SubscriptionLifeCycleNotification',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator('param', v.object({ subscriptionId: v.string() })),
    validator('json', RPSubscriptionNotificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/providers/Microsoft.VSOnline/plans/resourceReadBegin',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator('param', v.object({ subscriptionId: v.string() })),
    validator('json', PlanResourceListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/resourceReadBegin',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['NetworkSettings'] }),
    validator(
      'param',
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceType: v.string() }),
    ),
    validator('json', NetworkSettingsResourceListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['NetworkSettings'] }),
    validator(
      'param',
      v.object({
        subscriptionId: v.string(),
        resourceGroup: v.string(),
        resourceType: v.string(),
        resourceName: v.string(),
      }),
    ),
    validator('json', NetworkSettingsResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['NetworkSettings'] }),
    validator(
      'param',
      v.object({
        subscriptionId: v.string(),
        resourceGroup: v.string(),
        resourceType: v.string(),
        resourceName: v.string(),
      }),
    ),
    validator('json', NetworkSettingsResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['NetworkSettings'] }),
    validator(
      'param',
      v.object({
        subscriptionId: v.string(),
        resourceGroup: v.string(),
        resourceType: v.string(),
        resourceName: v.string(),
      }),
    ),
    validator('json', NetworkSettingsResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName/resourceCreationCompleted',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['NetworkSettings'] }),
    validator(
      'param',
      v.object({
        subscriptionId: v.string(),
        resourceGroup: v.string(),
        resourceType: v.string(),
        resourceName: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName/resourceCreationValidate',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['NetworkSettings'] }),
    validator(
      'param',
      v.object({
        subscriptionId: v.string(),
        resourceGroup: v.string(),
        resourceType: v.string(),
        resourceName: v.string(),
      }),
    ),
    validator('json', NetworkSettingsResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName/resourceDeletionCompleted',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['NetworkSettings'] }),
    validator(
      'param',
      v.object({
        subscriptionId: v.string(),
        resourceGroup: v.string(),
        resourceType: v.string(),
        resourceName: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName/resourceDeletionValidate',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['NetworkSettings'] }),
    validator(
      'param',
      v.object({
        subscriptionId: v.string(),
        resourceGroup: v.string(),
        resourceType: v.string(),
        resourceName: v.string(),
      }),
    ),
    validator('json', NetworkSettingsResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName/resourcePatchCompleted',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['NetworkSettings'] }),
    validator(
      'param',
      v.object({
        subscriptionId: v.string(),
        resourceGroup: v.string(),
        resourceType: v.string(),
        resourceName: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName/resourcePatchValidate',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['NetworkSettings'] }),
    validator(
      'param',
      v.object({
        subscriptionId: v.string(),
        resourceGroup: v.string(),
        resourceType: v.string(),
        resourceName: v.string(),
      }),
    ),
    validator('json', NetworkSettingsResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName/resourceReadBegin',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['NetworkSettings'] }),
    validator(
      'param',
      v.object({
        subscriptionId: v.string(),
        resourceGroup: v.string(),
        resourceType: v.string(),
        resourceName: v.string(),
      }),
    ),
    validator('json', NetworkSettingsResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/resourceReadBegin',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator('param', v.object({ subscriptionId: v.string(), resourceGroup: v.string() })),
    validator('json', PlanResourceListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator(
      'param',
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    ),
    validator('header', v.partial(v.object({ headers: PlanResourceHeadersSchema }))),
    validator('json', PlanResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/deleteAllCodespaces',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator(
      'param',
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          expiration: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/deleteAllEnvironments',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator(
      'param',
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          expiration: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/readAllCodespaces',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator(
      'param',
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          expiration: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/readAllEnvironments',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator(
      'param',
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          expiration: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/readDelegates',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator(
      'param',
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/resourceCreationCompleted',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator(
      'param',
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/resourceCreationValidate',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator(
      'param',
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    ),
    validator('json', PlanResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/resourceDeletionValidate',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator(
      'param',
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/resourcePatchCompleted',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator(
      'param',
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    ),
    validator('header', v.partial(v.object({ headers: PlanResourceHeadersSchema }))),
    validator('json', PlanResourceUpdateBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/resourcePatchValidate',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator(
      'param',
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    ),
    validator('json', PlanResourceUpdateBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/resourceReadBegin',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator(
      'param',
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    ),
    validator('json', PlanResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/writeCodespaces',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator(
      'param',
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          expiration: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/writeDelegates',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator(
      'param',
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    ),
    validator('json', IssueDelegatePlanAccessTokenBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/writeEnvironments',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator(
      'param',
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          expiration: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/resourceReadBegin',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator('param', v.object({ subscriptionId: v.string(), resourceGroup: v.string() })),
    validator('json', PlanResourceListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator(
      'param',
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    ),
    validator('header', v.partial(v.object({ headers: PlanResourceHeadersSchema }))),
    validator('json', PlanResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/deleteAllCodespaces',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator(
      'param',
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          expiration: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/deleteAllEnvironments',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator(
      'param',
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          expiration: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/readAllCodespaces',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator(
      'param',
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          expiration: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/readAllEnvironments',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator(
      'param',
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          expiration: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/readDelegates',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator(
      'param',
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/resourceCreationCompleted',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator(
      'param',
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/resourceCreationValidate',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator(
      'param',
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    ),
    validator('json', PlanResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/resourceDeletionValidate',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator(
      'param',
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/resourcePatchCompleted',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator(
      'param',
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    ),
    validator('header', v.partial(v.object({ headers: PlanResourceHeadersSchema }))),
    validator('json', PlanResourceUpdateBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/resourcePatchValidate',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator(
      'param',
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    ),
    validator('json', PlanResourceUpdateBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/resourceReadBegin',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator(
      'param',
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    ),
    validator('json', PlanResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/writeCodespaces',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator(
      'param',
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          expiration: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/writeDelegates',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator(
      'param',
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    ),
    validator('json', IssueDelegatePlanAccessTokenBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/writeEnvironments',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator(
      'param',
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          expiration: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/deleteDelegates',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator(
      'param',
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/deleteDelegates',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator(
      'param',
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tenant/:tenantId/Pool/:poolName',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PoolResultSchema) },
            'text/json': { schema: resolver(PoolResultSchema) },
            'text/plain': { schema: resolver(PoolResultSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
        '500': { description: 'Server Error' },
        '503': { description: 'Server Error' },
      },
      tags: ['Pool'],
    }),
    validator(
      'param',
      v.object({
        tenantId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        poolName: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/tenant/:tenantId/Pool/:poolName',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PoolResultSchema) },
            'text/json': { schema: resolver(PoolResultSchema) },
            'text/plain': { schema: resolver(PoolResultSchema) },
          },
          description: 'Success',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(PoolResultSchema) },
            'text/json': { schema: resolver(PoolResultSchema) },
            'text/plain': { schema: resolver(PoolResultSchema) },
          },
          description: 'Accepted',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Unauthorized',
        },
        '500': { description: 'Server Error' },
        '503': { description: 'Server Error' },
      },
      tags: ['Pool'],
    }),
    validator(
      'param',
      v.object({
        tenantId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        poolName: v.string(),
      }),
    ),
    validator('json', CreateOrUpdatePoolBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/tenant/:tenantId/Pool/:poolName',
    describeRoute({
      responses: {
        '200': { description: 'Success' },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
        '500': { description: 'Server Error' },
        '503': { description: 'Server Error' },
      },
      tags: ['Pool'],
    }),
    validator(
      'param',
      v.object({
        tenantId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        poolName: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/tenant/:tenantId/Pool/:poolName',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PoolResultSchema) },
            'text/json': { schema: resolver(PoolResultSchema) },
            'text/plain': { schema: resolver(PoolResultSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
        '500': { description: 'Server Error' },
        '503': { description: 'Server Error' },
      },
      tags: ['Pool'],
    }),
    validator(
      'param',
      v.object({
        tenantId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        poolName: v.string(),
      }),
    ),
    validator('json', CreateOrUpdatePoolBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tenant/:tenantId/PoolGroup/:poolGroupName',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PoolGroupResultSchema) },
            'text/json': { schema: resolver(PoolGroupResultSchema) },
            'text/plain': { schema: resolver(PoolGroupResultSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
        '500': { description: 'Server Error' },
        '503': { description: 'Server Error' },
      },
      tags: ['PoolGroup'],
    }),
    validator(
      'param',
      v.object({
        tenantId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        poolGroupName: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/tenant/:tenantId/PoolGroup/:poolGroupName',
    describeRoute({
      responses: {
        '200': { description: 'Success' },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Unauthorized',
        },
        '500': { description: 'Server Error' },
        '503': { description: 'Server Error' },
      },
      tags: ['PoolGroup'],
    }),
    validator(
      'param',
      v.object({
        tenantId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        poolGroupName: v.string(),
      }),
    ),
    validator('json', CreatePoolGroupBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/tenant/:tenantId/PoolGroup/:poolGroupName',
    describeRoute({
      responses: {
        '200': { description: 'Success' },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
        '500': { description: 'Server Error' },
        '503': { description: 'Server Error' },
      },
      tags: ['PoolGroup'],
    }),
    validator(
      'param',
      v.object({
        tenantId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        poolGroupName: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/tenant/:tenantId/PoolGroup/:poolGroupName',
    describeRoute({
      responses: {
        '200': { description: 'Success' },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
        '500': { description: 'Server Error' },
        '503': { description: 'Server Error' },
      },
      tags: ['PoolGroup'],
    }),
    validator(
      'param',
      v.object({
        tenantId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        poolGroupName: v.string(),
      }),
    ),
    validator('json', UpdatePoolGroupBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tenant/:tenantId/pool/:poolName/Vm',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(VMResultSchema)) },
            'text/json': { schema: resolver(v.array(VMResultSchema)) },
            'text/plain': { schema: resolver(v.array(VMResultSchema)) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
        '500': { description: 'Server Error' },
        '503': { description: 'Server Error' },
      },
      tags: ['Vm'],
    }),
    validator(
      'param',
      v.object({
        tenantId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        poolName: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tenant/:tenantId/pool/:poolName/Vm/:vmName',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(VMResultSchema) },
            'text/json': { schema: resolver(VMResultSchema) },
            'text/plain': { schema: resolver(VMResultSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
        '500': { description: 'Server Error' },
        '503': { description: 'Server Error' },
      },
      tags: ['Vm'],
    }),
    validator(
      'param',
      v.object({
        tenantId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        poolName: v.string(),
        vmName: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/tenant/:tenantId/pool/:poolName/Vm/:vmName',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(VMResultSchema) },
            'text/json': { schema: resolver(VMResultSchema) },
            'text/plain': { schema: resolver(VMResultSchema) },
          },
          description: 'Success',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(VMResultSchema) },
            'text/json': { schema: resolver(VMResultSchema) },
            'text/plain': { schema: resolver(VMResultSchema) },
          },
          description: 'Accepted',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Unauthorized',
        },
        '500': { description: 'Server Error' },
        '503': { description: 'Server Error' },
      },
      tags: ['Vm'],
    }),
    validator(
      'param',
      v.object({
        tenantId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        poolName: v.string(),
        vmName: v.string(),
      }),
    ),
    validator('json', ClaimVMBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/tenant/:tenantId/pool/:poolName/Vm/:vmName',
    describeRoute({
      responses: {
        '200': { description: 'Success' },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
        '500': { description: 'Server Error' },
        '503': { description: 'Server Error' },
      },
      tags: ['Vm'],
    }),
    validator(
      'param',
      v.object({
        tenantId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        poolName: v.string(),
        vmName: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/tenant/:tenantId/pool/:poolName/Vm/:vmName/start',
    describeRoute({
      responses: {
        '200': { description: 'Success' },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
        '500': { description: 'Server Error' },
        '503': { description: 'Server Error' },
      },
      tags: ['Vm'],
    }),
    validator(
      'param',
      v.object({
        tenantId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        poolName: v.string(),
        vmName: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/tenant/:tenantId/pool/:poolName/Vm/:vmName/stop',
    describeRoute({
      responses: {
        '200': { description: 'Success' },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
        '500': { description: 'Server Error' },
        '503': { description: 'Server Error' },
      },
      tags: ['Vm'],
    }),
    validator(
      'param',
      v.object({
        tenantId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        poolName: v.string(),
        vmName: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/prebuilds/delete',
    describeRoute({
      responses: {
        '200': { description: 'Success' },
        '400': {
          content: {
            'application/json': { schema: resolver(MessageCodesSchema) },
            'text/json': { schema: resolver(MessageCodesSchema) },
            'text/plain': { schema: resolver(MessageCodesSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
        '503': {
          content: {
            'application/json': { schema: resolver(MessageCodesSchema) },
            'text/json': { schema: resolver(MessageCodesSchema) },
            'text/plain': { schema: resolver(MessageCodesSchema) },
          },
          description: 'Server Error',
        },
      },
      tags: ['PrebuildsV'],
    }),
    validator('json', DeletePrebuildTemplatesBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/prebuilds/repository/:repoId/branch/:branchName',
    describeRoute({
      responses: {
        '200': { description: 'Success' },
        '400': {
          content: {
            'application/json': { schema: resolver(MessageCodesSchema) },
            'text/json': { schema: resolver(MessageCodesSchema) },
            'text/plain': { schema: resolver(MessageCodesSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
        '503': {
          content: {
            'application/json': { schema: resolver(MessageCodesSchema) },
            'text/json': { schema: resolver(MessageCodesSchema) },
            'text/plain': { schema: resolver(MessageCodesSchema) },
          },
          description: 'Server Error',
        },
      },
      tags: ['PrebuildsV'],
    }),
    validator(
      'param',
      v.object({
        repoId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        branchName: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/prebuilds/templates',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(CreateTemplateResultSchema) },
            'text/json': { schema: resolver(CreateTemplateResultSchema) },
            'text/plain': { schema: resolver(CreateTemplateResultSchema) },
          },
          description: 'Created',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(MessageCodesSchema) },
            'text/json': { schema: resolver(MessageCodesSchema) },
            'text/plain': { schema: resolver(MessageCodesSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Unauthorized',
        },
      },
      tags: ['PrebuildsV'],
    }),
    validator('json', CreatePrebuildTemplateBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/prebuilds/templates/skus/repo/:repoId/branch/:branchName/hash/:prebuildHash/location/:location/devcontainerpath/:devContainerPath',
    describeRoute({
      operationId: 'GetPrebuildReadinessSkusRoute',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PrebuildReadinessResultSchema) },
            'text/json': { schema: resolver(PrebuildReadinessResultSchema) },
            'text/plain': { schema: resolver(PrebuildReadinessResultSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(v.string()) },
            'text/json': { schema: resolver(v.string()) },
            'text/plain': { schema: resolver(v.string()) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
      },
      tags: ['PrebuildsV'],
    }),
    validator(
      'param',
      v.object({
        repoId: v.string(),
        branchName: v.string(),
        prebuildHash: v.string(),
        location: v.string(),
        devContainerPath: v.string(),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          storageType: StorageTypeSchema,
          fastPathEnabled: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/prebuilds/templates/updatemaxversions',
    describeRoute({
      responses: {
        '200': { description: 'Success' },
        '400': {
          content: {
            'application/json': { schema: resolver(MessageCodesSchema) },
            'text/json': { schema: resolver(MessageCodesSchema) },
            'text/plain': { schema: resolver(MessageCodesSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
        '503': {
          content: {
            'application/json': { schema: resolver(MessageCodesSchema) },
            'text/json': { schema: resolver(MessageCodesSchema) },
            'text/plain': { schema: resolver(MessageCodesSchema) },
          },
          description: 'Server Error',
        },
      },
      tags: ['PrebuildsV'],
    }),
    validator('json', UpdatePrebuildTemplateVersionsBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/prebuilds/templates/:templateId/updatestatus',
    describeRoute({
      responses: {
        '200': { description: 'Success' },
        '401': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
      },
      tags: ['PrebuildsV'],
    }),
    validator(
      'param',
      v.object({
        templateId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', UpdatePrebuildTemplateBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
