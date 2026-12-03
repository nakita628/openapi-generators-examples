import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
  .post(
    '/api/v1/AgentTelemetry',
    describeRoute({
      responses: {
        '204': { description: 'No Content' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Unauthorized',
        },
      },
      tags: ['AgentTelemetry'],
    }),
    validator('json', toStandardSchemaV1(Type.Array(TelemetryDataSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/AgentTelemetry/standalone',
    describeRoute({
      responses: {
        '204': { description: 'No Content' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Unauthorized',
        },
      },
      tags: ['AgentTelemetry'],
    }),
    validator('json', toStandardSchemaV1(Type.Array(TelemetryDataSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Agents/:family',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AgentResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(AgentResponseSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(AgentResponseSchema)) },
          },
          description: 'Success',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Not Found',
        },
      },
      tags: ['Agents'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ family: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Environments',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(CloudEnvironmentResultSchema))),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(CloudEnvironmentResultSchema))),
            },
            'text/plain': {
              schema: resolver(toStandardSchemaV1(Type.Array(CloudEnvironmentResultSchema))),
            },
          },
          description: 'Success',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Unauthorized',
        },
      },
      tags: ['Environments'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(Type.String()),
          planId: Type.Optional(Type.String()),
          deleted: Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Environments',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CloudEnvironmentResultSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(CloudEnvironmentResultSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(CloudEnvironmentResultSchema)) },
          },
          description: 'Created',
        },
        '307': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
          },
          description: 'Redirect',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
          },
          description: 'Forbidden',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
          },
          description: 'Conflict',
        },
        '503': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
          },
          description: 'Server Error',
        },
      },
      tags: ['Environments'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          access: Type.Optional(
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
      ),
    ),
    validator('json', toStandardSchemaV1(CreateCloudEnvironmentBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Environments/:environmentId',
    describeRoute({
      operationId: 'GetEnvironmentRoute',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CloudEnvironmentResultSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(CloudEnvironmentResultSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(CloudEnvironmentResultSchema)) },
          },
          description: 'Success',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Not Found',
        },
      },
      tags: ['Environments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ environmentId: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          connect: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          pfConnect: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          deleted: Type.Optional(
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
        }),
      ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Not Found',
        },
      },
      tags: ['Environments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ environmentId: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/Environments/:environmentId',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CloudEnvironmentResultSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(CloudEnvironmentResultSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(CloudEnvironmentResultSchema)) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(MessageCodesSchema))),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Array(MessageCodesSchema))) },
            'text/plain': { schema: resolver(toStandardSchemaV1(Type.Array(MessageCodesSchema))) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Conflict',
        },
      },
      tags: ['Environments'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ environmentId: Type.String() }))),
    validator('json', toStandardSchemaV1(UpdateCloudEnvironmentBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Environments/:environmentId/_callback',
    describeRoute({
      operationId: 'UpdateEnvironmentRoute',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CloudEnvironmentResultSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(CloudEnvironmentResultSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(CloudEnvironmentResultSchema)) },
          },
          description: 'Success',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Not Found',
        },
      },
      tags: ['Environments'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ environmentId: Type.String() }))),
    validator('json', toStandardSchemaV1(EnvironmentRegistrationCallbackBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Environments/:environmentId/archive',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnfilteredCloudEnvironmentResultSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(UnfilteredCloudEnvironmentResultSchema)),
            },
            'text/plain': {
              schema: resolver(toStandardSchemaV1(UnfilteredCloudEnvironmentResultSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Not Found',
        },
        '503': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
          },
          description: 'Server Error',
        },
      },
      tags: ['Environments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ environmentId: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Environments/:environmentId/archive',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CloudEnvironmentResultSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(CloudEnvironmentResultSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(CloudEnvironmentResultSchema)) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Not Found',
        },
        '503': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
          },
          description: 'Server Error',
        },
      },
      tags: ['Environments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ environmentId: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Environments/:environmentId/export',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CloudEnvironmentResultSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(CloudEnvironmentResultSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(CloudEnvironmentResultSchema)) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Not Found',
        },
        '503': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
          },
          description: 'Server Error',
        },
      },
      tags: ['Environments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ environmentId: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/Environments/:environmentId/folder',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CloudEnvironmentResultSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(CloudEnvironmentResultSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(CloudEnvironmentResultSchema)) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(MessageCodesSchema))),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Array(MessageCodesSchema))) },
            'text/plain': { schema: resolver(toStandardSchemaV1(Type.Array(MessageCodesSchema))) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Not Found',
        },
      },
      tags: ['Environments'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ environmentId: Type.String() }))),
    validator('json', toStandardSchemaV1(CloudEnvironmentFolderBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Environments/:environmentId/heartbeattoken',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CloudEnvironmentResultSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(CloudEnvironmentResultSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(CloudEnvironmentResultSchema)) },
          },
          description: 'Success',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Not Found',
        },
      },
      tags: ['Environments'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ environmentId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Environments/:environmentId/notify',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Not Found',
        },
      },
      tags: ['Environments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ environmentId: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(NotificationDataBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/Environments/:environmentId/ports/:port',
    describeRoute({
      responses: {
        '200': { description: 'Success' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Not Found',
        },
        '503': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
          },
          description: 'Server Error',
        },
      },
      tags: ['Environments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          environmentId: Type.String(),
          port: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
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
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AddForwardedPortSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/Environments/:environmentId/ports/:port',
    describeRoute({
      responses: {
        '200': { description: 'Success' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Not Found',
        },
        '503': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
          },
          description: 'Server Error',
        },
      },
      tags: ['Environments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          environmentId: Type.String(),
          port: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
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
        }),
      ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Forbidden',
        },
      },
      tags: ['Environments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ environmentId: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/Environments/:environmentId/secrets',
    describeRoute({
      responses: {
        '204': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CloudEnvironmentResultSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(CloudEnvironmentResultSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(CloudEnvironmentResultSchema)) },
          },
          description: 'No Content',
        },
        '307': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
          },
          description: 'Redirect',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
          },
          description: 'Forbidden',
        },
        '503': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
          },
          description: 'Server Error',
        },
      },
      tags: ['Environments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ environmentId: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(UpdateUserSecretsRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Environments/:environmentId/shutdown',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CloudEnvironmentResultSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(CloudEnvironmentResultSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(CloudEnvironmentResultSchema)) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Not Found',
        },
      },
      tags: ['Environments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ environmentId: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Environments/:environmentId/start',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CloudEnvironmentResultSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(CloudEnvironmentResultSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(CloudEnvironmentResultSchema)) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Not Found',
        },
        '503': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
          },
          description: 'Server Error',
        },
      },
      tags: ['Environments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ environmentId: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          access: Type.Optional(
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
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Not Found',
        },
      },
      tags: ['Environments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ environmentId: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Environments/:environmentId/updates',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CloudEnvironmentResultSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(CloudEnvironmentResultSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(CloudEnvironmentResultSchema)) },
          },
          description: 'Success',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Not Found',
        },
      },
      tags: ['Environments'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ environmentId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/Billing/resend',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BillSummarySchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(BillSummarySchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(BillSummarySchema)) },
          },
          description: 'Success',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Not Found',
        },
      },
      tags: ['Billing'],
    }),
    validator('json', toStandardSchemaV1(ReplayBillRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/GenevaActions/Billing/:environmentId',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BillSummarySchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(BillSummarySchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(BillSummarySchema)) },
          },
          description: 'Success',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Not Found',
        },
      },
      tags: ['Billing'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ environmentId: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          startTime: Type.Optional(Type.String()),
          endTime: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/GenevaActions/Billing/:environmentId/state-changes',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EnvironmentStateChangeSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(EnvironmentStateChangeSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(EnvironmentStateChangeSchema)) },
          },
          description: 'Success',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Not Found',
        },
      },
      tags: ['Billing'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ environmentId: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/Billing/:environmentId/state-changes',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EnvironmentStateChangeSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(EnvironmentStateChangeSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(EnvironmentStateChangeSchema)) },
          },
          description: 'Success',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Not Found',
        },
      },
      tags: ['Billing'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ environmentId: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(CreateEnvironmentStateChangeBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/Configuration/:target',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SystemConfigurationResponseSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(SystemConfigurationResponseSchema)),
            },
            'text/plain': {
              schema: resolver(toStandardSchemaV1(SystemConfigurationResponseSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
      },
      tags: ['Configuration'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target: Type.String() }))),
    validator('json', toStandardSchemaV1(UpdateSystemConfigurationBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/GenevaActions/Configuration/:target/:key',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SystemConfigurationResponseSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(SystemConfigurationResponseSchema)),
            },
            'text/plain': {
              schema: resolver(toStandardSchemaV1(SystemConfigurationResponseSchema)),
            },
          },
          description: 'Success',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Not Found',
        },
      },
      tags: ['Configuration'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ target: Type.String(), key: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/GenevaActions/Configuration/:target/:key',
    describeRoute({
      responses: {
        '200': { description: 'Success' },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Not Found',
        },
      },
      tags: ['Configuration'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ target: Type.String(), key: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/GenevaActions/Environments/:environmentId',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CloudEnvironmentResultSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(CloudEnvironmentResultSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(CloudEnvironmentResultSchema)) },
          },
          description: 'Success',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Not Found',
        },
      },
      tags: ['Environments'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ environmentId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/GenevaActions/Environments/:environmentId',
    describeRoute({
      responses: {
        '204': { description: 'No Content' },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Not Found',
        },
      },
      tags: ['Environments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ environmentId: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ deletionType: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/GenevaActions/Environments/:environmentId/archive',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CloudEnvironmentResultSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(CloudEnvironmentResultSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(CloudEnvironmentResultSchema)) },
          },
          description: 'Success',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Not Found',
        },
      },
      tags: ['Environments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ environmentId: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/GenevaActions/Environments/:environmentId/archived_storage_sas/:targetBlob',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: 'Success',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Not Found',
        },
      },
      tags: ['Environments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ environmentId: Type.String(), targetBlob: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/GenevaActions/Environments/:environmentId/shutdown',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CloudEnvironmentResultSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(CloudEnvironmentResultSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(CloudEnvironmentResultSchema)) },
          },
          description: 'Success',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Not Found',
        },
      },
      tags: ['Environments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ environmentId: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/Environments/:environmentId/upload/running/vm/logs',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VmLogsUploadInfoSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(VmLogsUploadInfoSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(VmLogsUploadInfoSchema)) },
          },
          description: 'Success',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Not Found',
        },
      },
      tags: ['Environments'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ environmentId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/Pools/change-resource-deletion-setting',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SystemConfigurationResponseSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(SystemConfigurationResponseSchema)),
            },
            'text/plain': {
              schema: resolver(toStandardSchemaV1(SystemConfigurationResponseSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
      },
      tags: ['Pools'],
    }),
    validator('json', toStandardSchemaV1(ChangeResourceDeletionRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/Pools/:poolCode/rotate-pool',
    describeRoute({
      responses: {
        '200': { description: 'Success' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
        '503': { description: 'Server Error' },
      },
      tags: ['Pools'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ poolCode: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/Pools/:target',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SystemConfigurationResponseSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(SystemConfigurationResponseSchema)),
            },
            'text/plain': {
              schema: resolver(toStandardSchemaV1(SystemConfigurationResponseSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
      },
      tags: ['Pools'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target: Type.String() }))),
    validator('json', toStandardSchemaV1(PoolConfigRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/Prebuilds/pools/createorupdatesettings',
    describeRoute({
      responses: {
        '201': { description: 'Created' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Not Found',
        },
      },
      tags: ['Prebuilds'],
    }),
    validator('json', toStandardSchemaV1(PoolSettingsBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/Prebuilds/pools/delete',
    describeRoute({
      responses: {
        '201': { description: 'Created' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Not Found',
        },
      },
      tags: ['Prebuilds'],
    }),
    validator('json', toStandardSchemaV1(PoolSettingsBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/Privacy/refresh-profile-telemetry-properties',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RefreshProfileTelemetryPropertiesResponseSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(RefreshProfileTelemetryPropertiesResponseSchema)),
            },
            'text/plain': {
              schema: resolver(toStandardSchemaV1(RefreshProfileTelemetryPropertiesResponseSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
      },
      tags: ['Privacy'],
    }),
    validator('json', toStandardSchemaV1(RefreshProfileTelemetryPropertiesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/Resources/:resourceId/under-investigation',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnderInvestigationResponseBodySchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(UnderInvestigationResponseBodySchema)),
            },
            'text/plain': {
              schema: resolver(toStandardSchemaV1(UnderInvestigationResponseBodySchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
      },
      tags: ['Resources'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ resourceId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/VnetPoolDefinitions',
    describeRoute({
      responses: {
        '200': { description: 'Success' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Not Found',
        },
        '503': { description: 'Server Error' },
      },
      tags: ['VnetPoolDefinitions'],
    }),
    validator('json', toStandardSchemaV1(PoolDefinitionInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/GenevaActions/VnetPoolDefinitions',
    describeRoute({
      responses: {
        '200': { description: 'Success' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Not Found',
        },
        '503': { description: 'Server Error' },
      },
      tags: ['VnetPoolDefinitions'],
    }),
    validator('json', toStandardSchemaV1(PoolDefinitionInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/HeartBeat',
    describeRoute({
      responses: {
        '204': { description: 'No Content' },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Client Error',
        },
      },
      tags: ['HeartBeat'],
    }),
    validator('json', toStandardSchemaV1(HeartBeatBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Locations',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LocationsResultSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(LocationsResultSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(LocationsResultSchema)) },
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
            'application/json': { schema: resolver(toStandardSchemaV1(LocationInfoResultSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(LocationInfoResultSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(LocationInfoResultSchema)) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Not Found',
        },
      },
      tags: ['Locations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ location: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ planId: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/Prebuilds/pools/:poolId/instances',
    describeRoute({
      responses: {
        '201': { description: 'Created' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Not Found',
        },
      },
      tags: ['Prebuilds'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ poolId: Type.String() }))),
    validator('json', toStandardSchemaV1(CreateEnvironmentPoolResourceBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Prebuilds/pools/:poolId/instances',
    describeRoute({
      responses: {
        '201': { description: 'Created' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Not Found',
        },
      },
      tags: ['Prebuilds'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ poolId: Type.String() }))),
    validator('json', toStandardSchemaV1(CreateEnvironmentPoolResourceBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Prebuilds/template/:environmentId',
    describeRoute({
      operationId: 'GetTemplateInfoRoute',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PrebuildTemplateInfoResultSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(PrebuildTemplateInfoResultSchema)) },
            'text/plain': {
              schema: resolver(toStandardSchemaV1(PrebuildTemplateInfoResultSchema)),
            },
          },
          description: 'Success',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Not Found',
        },
      },
      tags: ['Prebuilds'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ environmentId: Type.String({ format: 'uuid' }) })),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(PrebuildReadinessResultSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(PrebuildReadinessResultSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(PrebuildReadinessResultSchema)) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Not Found',
        },
      },
      tags: ['Prebuilds'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          repoId: Type.String(),
          branchName: Type.String(),
          prebuildHash: Type.String(),
          location: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ storageType: Type.Optional(StorageTypeSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Sas',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ScopedSecretResultBodySchema))),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ScopedSecretResultBodySchema))),
            },
            'text/plain': {
              schema: resolver(toStandardSchemaV1(Type.Array(ScopedSecretResultBodySchema))),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ScopedSecretResultBodySchema))),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ScopedSecretResultBodySchema))),
            },
            'text/plain': {
              schema: resolver(toStandardSchemaV1(Type.Array(ScopedSecretResultBodySchema))),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Forbidden',
        },
      },
      tags: ['Secrets'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ planId: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Secrets',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ScopedSecretResultBodySchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ScopedSecretResultBodySchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ScopedSecretResultBodySchema)) },
          },
          description: 'Success',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Forbidden',
        },
      },
      tags: ['Secrets'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ planId: Type.Optional(Type.String()) }))),
    validator('json', toStandardSchemaV1(ScopedCreateSecretBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/Secrets/:secretId',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ScopedSecretResultBodySchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ScopedSecretResultBodySchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ScopedSecretResultBodySchema)) },
          },
          description: 'Success',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Forbidden',
        },
      },
      tags: ['Secrets'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ secretId: Type.String({ format: 'uuid' }) })),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ planId: Type.Optional(Type.String()) }))),
    validator('json', toStandardSchemaV1(ScopedUpdateSecretBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/Secrets/:secretId',
    describeRoute({
      responses: {
        '204': { description: 'No Content' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Forbidden',
        },
      },
      tags: ['Secrets'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ secretId: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          planId: Type.Optional(Type.String()),
          scope: Type.Optional(SecretScopeSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Tenant/:tenantId',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TenantInfoResultSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(TenantInfoResultSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(TenantInfoResultSchema)) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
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
      toStandardSchemaV1(Type.Object({ tenantId: Type.String({ format: 'uuid' }) })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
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
      toStandardSchemaV1(Type.Object({ tenantId: Type.String({ format: 'uuid' }) })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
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
      toStandardSchemaV1(Type.Object({ tenantId: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/plans/:planName/deleteAllCodespaces',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Tokens'] }),
    validator('param', toStandardSchemaV1(Type.Object({ planName: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ expiration: Type.Optional(Type.String({ format: 'date-time' })) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-subscription-id': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/plans/:planName/readAllCodespaces',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Tokens'] }),
    validator('param', toStandardSchemaV1(Type.Object({ planName: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ expiration: Type.Optional(Type.String({ format: 'date-time' })) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-subscription-id': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/plans/:planName/writeCodespaces',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Tokens'] }),
    validator('param', toStandardSchemaV1(Type.Object({ planName: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ expiration: Type.Optional(Type.String({ format: 'date-time' })) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-subscription-id': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/plans/:planName/writeDelegates',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Tokens'] }),
    validator('param', toStandardSchemaV1(Type.Object({ planName: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-subscription-id': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(IssueDelegatePlanAccessTokenBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/Tokens/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/:providerNamespace/plans/:resourceName',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Tokens'] }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          subscriptionId: Type.String(),
          resourceGroup: Type.String(),
          providerNamespace: Type.String(),
          resourceName: Type.String(),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ headers: Type.Optional(PlanResourceHeadersSchema) })),
    ),
    validator('json', toStandardSchemaV1(PlanResourceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/:providerNamespace/plans/:resourceName/deleteAllCodespaces',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Tokens'] }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          subscriptionId: Type.String(),
          resourceGroup: Type.String(),
          providerNamespace: Type.String(),
          resourceName: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ expiration: Type.Optional(Type.String({ format: 'date-time' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/:providerNamespace/plans/:resourceName/deleteAllEnvironments',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Tokens'] }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          subscriptionId: Type.String(),
          resourceGroup: Type.String(),
          providerNamespace: Type.String(),
          resourceName: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ expiration: Type.Optional(Type.String({ format: 'date-time' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/:providerNamespace/plans/:resourceName/readAllCodespaces',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Tokens'] }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          subscriptionId: Type.String(),
          resourceGroup: Type.String(),
          providerNamespace: Type.String(),
          resourceName: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ expiration: Type.Optional(Type.String({ format: 'date-time' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/:providerNamespace/plans/:resourceName/readAllEnvironments',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Tokens'] }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          subscriptionId: Type.String(),
          resourceGroup: Type.String(),
          providerNamespace: Type.String(),
          resourceName: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ expiration: Type.Optional(Type.String({ format: 'date-time' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/:providerNamespace/plans/:resourceName/writeCodespaces',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Tokens'] }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          subscriptionId: Type.String(),
          resourceGroup: Type.String(),
          providerNamespace: Type.String(),
          resourceName: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ expiration: Type.Optional(Type.String({ format: 'date-time' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/:providerNamespace/plans/:resourceName/writeDelegates',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Tokens'] }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          subscriptionId: Type.String(),
          resourceGroup: Type.String(),
          providerNamespace: Type.String(),
          resourceName: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(IssueDelegatePlanAccessTokenBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/:providerNamespace/plans/:resourceName/writeEnvironments',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Tokens'] }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          subscriptionId: Type.String(),
          resourceGroup: Type.String(),
          providerNamespace: Type.String(),
          resourceName: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ expiration: Type.Optional(Type.String({ format: 'date-time' })) }),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(TunnelPortInfoResultSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(TunnelPortInfoResultSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(TunnelPortInfoResultSchema)) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Not Found',
        },
      },
      tags: ['Tunnel'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ environmentId: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          portNumber: Type.Optional(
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
    '/api/v1/UserSubscriptions',
    describeRoute({
      responses: { '200': { description: 'Success' } },
      tags: ['UserSubscriptions'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ email: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/UserSubscriptions',
    describeRoute({
      responses: { '200': { description: 'Success' } },
      tags: ['UserSubscriptions'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ email: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/pools/default',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(PoolStatusResponseBodySchema))),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(PoolStatusResponseBodySchema))),
            },
            'text/plain': {
              schema: resolver(toStandardSchemaV1(Type.Array(PoolStatusResponseBodySchema))),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
      },
      tags: ['Pools'],
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ skuName: Type.Optional(Type.Array(Type.String())) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/subscriptions/:subscriptionId/providers/GitHub.Network/:resourceType/SubscriptionLifeCycleNotification',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['NetworkSettings'] }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ subscriptionId: Type.String(), resourceType: Type.String() }),
      ),
    ),
    validator('json', toStandardSchemaV1(RPSubscriptionNotificationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/providers/GitHub.Network/:resourceType/resourceReadBegin',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['NetworkSettings'] }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ subscriptionId: Type.String(), resourceType: Type.String() }),
      ),
    ),
    validator('json', toStandardSchemaV1(NetworkSettingsResourceListSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/subscriptions/:subscriptionId/providers/Microsoft.Codespaces/plans/SubscriptionLifeCycleNotification',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator('param', toStandardSchemaV1(Type.Object({ subscriptionId: Type.String() }))),
    validator('json', toStandardSchemaV1(RPSubscriptionNotificationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/providers/Microsoft.Codespaces/plans/resourceReadBegin',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator('param', toStandardSchemaV1(Type.Object({ subscriptionId: Type.String() }))),
    validator('json', toStandardSchemaV1(PlanResourceListSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/subscriptions/:subscriptionId/providers/Microsoft.VSOnline/plans/SubscriptionLifeCycleNotification',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator('param', toStandardSchemaV1(Type.Object({ subscriptionId: Type.String() }))),
    validator('json', toStandardSchemaV1(RPSubscriptionNotificationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/providers/Microsoft.VSOnline/plans/resourceReadBegin',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator('param', toStandardSchemaV1(Type.Object({ subscriptionId: Type.String() }))),
    validator('json', toStandardSchemaV1(PlanResourceListSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/resourceReadBegin',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['NetworkSettings'] }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          subscriptionId: Type.String(),
          resourceGroup: Type.String(),
          resourceType: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(NetworkSettingsResourceListSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['NetworkSettings'] }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          subscriptionId: Type.String(),
          resourceGroup: Type.String(),
          resourceType: Type.String(),
          resourceName: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(NetworkSettingsResourceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['NetworkSettings'] }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          subscriptionId: Type.String(),
          resourceGroup: Type.String(),
          resourceType: Type.String(),
          resourceName: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(NetworkSettingsResourceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['NetworkSettings'] }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          subscriptionId: Type.String(),
          resourceGroup: Type.String(),
          resourceType: Type.String(),
          resourceName: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(NetworkSettingsResourceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName/resourceCreationCompleted',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['NetworkSettings'] }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          subscriptionId: Type.String(),
          resourceGroup: Type.String(),
          resourceType: Type.String(),
          resourceName: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName/resourceCreationValidate',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['NetworkSettings'] }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          subscriptionId: Type.String(),
          resourceGroup: Type.String(),
          resourceType: Type.String(),
          resourceName: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(NetworkSettingsResourceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName/resourceDeletionCompleted',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['NetworkSettings'] }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          subscriptionId: Type.String(),
          resourceGroup: Type.String(),
          resourceType: Type.String(),
          resourceName: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName/resourceDeletionValidate',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['NetworkSettings'] }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          subscriptionId: Type.String(),
          resourceGroup: Type.String(),
          resourceType: Type.String(),
          resourceName: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(NetworkSettingsResourceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName/resourcePatchCompleted',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['NetworkSettings'] }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          subscriptionId: Type.String(),
          resourceGroup: Type.String(),
          resourceType: Type.String(),
          resourceName: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName/resourcePatchValidate',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['NetworkSettings'] }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          subscriptionId: Type.String(),
          resourceGroup: Type.String(),
          resourceType: Type.String(),
          resourceName: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(NetworkSettingsResourceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName/resourceReadBegin',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['NetworkSettings'] }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          subscriptionId: Type.String(),
          resourceGroup: Type.String(),
          resourceType: Type.String(),
          resourceName: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(NetworkSettingsResourceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/resourceReadBegin',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ subscriptionId: Type.String(), resourceGroup: Type.String() }),
      ),
    ),
    validator('json', toStandardSchemaV1(PlanResourceListSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          subscriptionId: Type.String(),
          resourceGroup: Type.String(),
          resourceName: Type.String(),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ headers: Type.Optional(PlanResourceHeadersSchema) })),
    ),
    validator('json', toStandardSchemaV1(PlanResourceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/deleteAllCodespaces',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          subscriptionId: Type.String(),
          resourceGroup: Type.String(),
          resourceName: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ expiration: Type.Optional(Type.String({ format: 'date-time' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/deleteAllEnvironments',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          subscriptionId: Type.String(),
          resourceGroup: Type.String(),
          resourceName: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ expiration: Type.Optional(Type.String({ format: 'date-time' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/readAllCodespaces',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          subscriptionId: Type.String(),
          resourceGroup: Type.String(),
          resourceName: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ expiration: Type.Optional(Type.String({ format: 'date-time' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/readAllEnvironments',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          subscriptionId: Type.String(),
          resourceGroup: Type.String(),
          resourceName: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ expiration: Type.Optional(Type.String({ format: 'date-time' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/readDelegates',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          subscriptionId: Type.String(),
          resourceGroup: Type.String(),
          resourceName: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/resourceCreationCompleted',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          subscriptionId: Type.String(),
          resourceGroup: Type.String(),
          resourceName: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/resourceCreationValidate',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          subscriptionId: Type.String(),
          resourceGroup: Type.String(),
          resourceName: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PlanResourceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/resourceDeletionValidate',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          subscriptionId: Type.String(),
          resourceGroup: Type.String(),
          resourceName: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/resourcePatchCompleted',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          subscriptionId: Type.String(),
          resourceGroup: Type.String(),
          resourceName: Type.String(),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ headers: Type.Optional(PlanResourceHeadersSchema) })),
    ),
    validator('json', toStandardSchemaV1(PlanResourceUpdateBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/resourcePatchValidate',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          subscriptionId: Type.String(),
          resourceGroup: Type.String(),
          resourceName: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PlanResourceUpdateBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/resourceReadBegin',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          subscriptionId: Type.String(),
          resourceGroup: Type.String(),
          resourceName: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PlanResourceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/writeCodespaces',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          subscriptionId: Type.String(),
          resourceGroup: Type.String(),
          resourceName: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ expiration: Type.Optional(Type.String({ format: 'date-time' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/writeDelegates',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          subscriptionId: Type.String(),
          resourceGroup: Type.String(),
          resourceName: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(IssueDelegatePlanAccessTokenBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/writeEnvironments',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          subscriptionId: Type.String(),
          resourceGroup: Type.String(),
          resourceName: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ expiration: Type.Optional(Type.String({ format: 'date-time' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/resourceReadBegin',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ subscriptionId: Type.String(), resourceGroup: Type.String() }),
      ),
    ),
    validator('json', toStandardSchemaV1(PlanResourceListSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          subscriptionId: Type.String(),
          resourceGroup: Type.String(),
          resourceName: Type.String(),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ headers: Type.Optional(PlanResourceHeadersSchema) })),
    ),
    validator('json', toStandardSchemaV1(PlanResourceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/deleteAllCodespaces',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          subscriptionId: Type.String(),
          resourceGroup: Type.String(),
          resourceName: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ expiration: Type.Optional(Type.String({ format: 'date-time' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/deleteAllEnvironments',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          subscriptionId: Type.String(),
          resourceGroup: Type.String(),
          resourceName: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ expiration: Type.Optional(Type.String({ format: 'date-time' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/readAllCodespaces',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          subscriptionId: Type.String(),
          resourceGroup: Type.String(),
          resourceName: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ expiration: Type.Optional(Type.String({ format: 'date-time' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/readAllEnvironments',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          subscriptionId: Type.String(),
          resourceGroup: Type.String(),
          resourceName: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ expiration: Type.Optional(Type.String({ format: 'date-time' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/readDelegates',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          subscriptionId: Type.String(),
          resourceGroup: Type.String(),
          resourceName: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/resourceCreationCompleted',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          subscriptionId: Type.String(),
          resourceGroup: Type.String(),
          resourceName: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/resourceCreationValidate',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          subscriptionId: Type.String(),
          resourceGroup: Type.String(),
          resourceName: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PlanResourceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/resourceDeletionValidate',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          subscriptionId: Type.String(),
          resourceGroup: Type.String(),
          resourceName: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/resourcePatchCompleted',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          subscriptionId: Type.String(),
          resourceGroup: Type.String(),
          resourceName: Type.String(),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ headers: Type.Optional(PlanResourceHeadersSchema) })),
    ),
    validator('json', toStandardSchemaV1(PlanResourceUpdateBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/resourcePatchValidate',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          subscriptionId: Type.String(),
          resourceGroup: Type.String(),
          resourceName: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PlanResourceUpdateBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/resourceReadBegin',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          subscriptionId: Type.String(),
          resourceGroup: Type.String(),
          resourceName: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PlanResourceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/writeCodespaces',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          subscriptionId: Type.String(),
          resourceGroup: Type.String(),
          resourceName: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ expiration: Type.Optional(Type.String({ format: 'date-time' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/writeDelegates',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          subscriptionId: Type.String(),
          resourceGroup: Type.String(),
          resourceName: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(IssueDelegatePlanAccessTokenBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/writeEnvironments',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          subscriptionId: Type.String(),
          resourceGroup: Type.String(),
          resourceName: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ expiration: Type.Optional(Type.String({ format: 'date-time' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/deleteDelegates',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          subscriptionId: Type.String(),
          resourceGroup: Type.String(),
          resourceName: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/deleteDelegates',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Plans'] }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          subscriptionId: Type.String(),
          resourceGroup: Type.String(),
          resourceName: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tenant/:tenantId/Pool/:poolName',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PoolResultSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(PoolResultSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(PoolResultSchema)) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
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
      toStandardSchemaV1(
        Type.Object({ tenantId: Type.String({ format: 'uuid' }), poolName: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/tenant/:tenantId/Pool/:poolName',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PoolResultSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(PoolResultSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(PoolResultSchema)) },
          },
          description: 'Success',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PoolResultSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(PoolResultSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(PoolResultSchema)) },
          },
          description: 'Accepted',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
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
      toStandardSchemaV1(
        Type.Object({ tenantId: Type.String({ format: 'uuid' }), poolName: Type.String() }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreateOrUpdatePoolBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/tenant/:tenantId/Pool/:poolName',
    describeRoute({
      responses: {
        '200': { description: 'Success' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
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
      toStandardSchemaV1(
        Type.Object({ tenantId: Type.String({ format: 'uuid' }), poolName: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/tenant/:tenantId/Pool/:poolName',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PoolResultSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(PoolResultSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(PoolResultSchema)) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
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
      toStandardSchemaV1(
        Type.Object({ tenantId: Type.String({ format: 'uuid' }), poolName: Type.String() }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreateOrUpdatePoolBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tenant/:tenantId/PoolGroup/:poolGroupName',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PoolGroupResultSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(PoolGroupResultSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(PoolGroupResultSchema)) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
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
      toStandardSchemaV1(
        Type.Object({ tenantId: Type.String({ format: 'uuid' }), poolGroupName: Type.String() }),
      ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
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
      toStandardSchemaV1(
        Type.Object({ tenantId: Type.String({ format: 'uuid' }), poolGroupName: Type.String() }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreatePoolGroupBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/tenant/:tenantId/PoolGroup/:poolGroupName',
    describeRoute({
      responses: {
        '200': { description: 'Success' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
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
      toStandardSchemaV1(
        Type.Object({ tenantId: Type.String({ format: 'uuid' }), poolGroupName: Type.String() }),
      ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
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
      toStandardSchemaV1(
        Type.Object({ tenantId: Type.String({ format: 'uuid' }), poolGroupName: Type.String() }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdatePoolGroupBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tenant/:tenantId/pool/:poolName/Vm',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(VMResultSchema))),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Array(VMResultSchema))) },
            'text/plain': { schema: resolver(toStandardSchemaV1(Type.Array(VMResultSchema))) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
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
      toStandardSchemaV1(
        Type.Object({ tenantId: Type.String({ format: 'uuid' }), poolName: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tenant/:tenantId/pool/:poolName/Vm/:vmName',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VMResultSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(VMResultSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(VMResultSchema)) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          tenantId: Type.String({ format: 'uuid' }),
          poolName: Type.String(),
          vmName: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/tenant/:tenantId/pool/:poolName/Vm/:vmName',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VMResultSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(VMResultSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(VMResultSchema)) },
          },
          description: 'Success',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VMResultSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(VMResultSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(VMResultSchema)) },
          },
          description: 'Accepted',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          tenantId: Type.String({ format: 'uuid' }),
          poolName: Type.String(),
          vmName: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ClaimVMBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/tenant/:tenantId/pool/:poolName/Vm/:vmName',
    describeRoute({
      responses: {
        '200': { description: 'Success' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          tenantId: Type.String({ format: 'uuid' }),
          poolName: Type.String(),
          vmName: Type.String(),
        }),
      ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          tenantId: Type.String({ format: 'uuid' }),
          poolName: Type.String(),
          vmName: Type.String(),
        }),
      ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          tenantId: Type.String({ format: 'uuid' }),
          poolName: Type.String(),
          vmName: Type.String(),
        }),
      ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Not Found',
        },
        '503': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
          },
          description: 'Server Error',
        },
      },
      tags: ['PrebuildsV'],
    }),
    validator('json', toStandardSchemaV1(DeletePrebuildTemplatesBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/prebuilds/repository/:repoId/branch/:branchName',
    describeRoute({
      responses: {
        '200': { description: 'Success' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Not Found',
        },
        '503': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
          },
          description: 'Server Error',
        },
      },
      tags: ['PrebuildsV'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          repoId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          branchName: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/prebuilds/templates',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateTemplateResultSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(CreateTemplateResultSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(CreateTemplateResultSchema)) },
          },
          description: 'Created',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Unauthorized',
        },
      },
      tags: ['PrebuildsV'],
    }),
    validator('json', toStandardSchemaV1(CreatePrebuildTemplateBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/prebuilds/templates/skus/repo/:repoId/branch/:branchName/hash/:prebuildHash/location/:location/devcontainerpath/:devContainerPath',
    describeRoute({
      operationId: 'GetPrebuildReadinessSkusRoute',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PrebuildReadinessResultSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(PrebuildReadinessResultSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(PrebuildReadinessResultSchema)) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Not Found',
        },
      },
      tags: ['PrebuildsV'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          repoId: Type.String(),
          branchName: Type.String(),
          prebuildHash: Type.String(),
          location: Type.String(),
          devContainerPath: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          storageType: Type.Optional(StorageTypeSchema),
          fastPathEnabled: Type.Optional(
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
            'application/json': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Not Found',
        },
        '503': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(MessageCodesSchema)) },
          },
          description: 'Server Error',
        },
      },
      tags: ['PrebuildsV'],
    }),
    validator('json', toStandardSchemaV1(UpdatePrebuildTemplateVersionsBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/prebuilds/templates/:templateId/updatestatus',
    describeRoute({
      responses: {
        '200': { description: 'Success' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Not Found',
        },
      },
      tags: ['PrebuildsV'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ templateId: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(UpdatePrebuildTemplateBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
