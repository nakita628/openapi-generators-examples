import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AddOrUpdateIntegrationLinkModelSchema,
  AddOrUpdateJiraIntegrationLinkModelSchema,
  AddUserToGroupRequestSchema,
  AuditLogItemModelSchema,
  AuditLogTypeSchema,
  CodeReferenceRequestSchema,
  ConfigModelSchema,
  ConfigModelHaljsonSchema,
  ConfigSettingValuesModelSchema,
  ConnectRequestSchema,
  CreateConfigRequestSchema,
  CreateEnvironmentModelSchema,
  CreatePermissionGroupRequestSchema,
  CreateProductRequestSchema,
  CreateSegmentModelSchema,
  CreateSettingInitialValuesSchema,
  CreateTagModelSchema,
  DeleteIntegrationLinkModelSchema,
  DeleteRepositoryReportsRequestSchema,
  EnvironmentModelSchema,
  EnvironmentModelHaljsonSchema,
  IntegrationLinkDetailsModelSchema,
  IntegrationLinkModelSchema,
  IntegrationLinkTypeSchema,
  InviteMembersRequestSchema,
  JsonPatchSchema,
  MeModelSchema,
  MemberModelSchema,
  OrganizationModelSchema,
  OrganizationModelHaljsonSchema,
  PermissionGroupModelSchema,
  PermissionGroupModelHaljsonSchema,
  ProductModelSchema,
  ProductModelHaljsonSchema,
  SdkKeysModelSchema,
  SegmentListModelSchema,
  SegmentListModelHaljsonSchema,
  SegmentModelSchema,
  SegmentModelHaljsonSchema,
  SettingModelSchema,
  SettingModelHaljsonSchema,
  SettingValueModelSchema,
  SettingValueModelHaljsonSchema,
  TagModelSchema,
  TagModelHaljsonSchema,
  UpdateConfigRequestSchema,
  UpdateEnvironmentModelSchema,
  UpdatePermissionGroupRequestSchema,
  UpdateProductRequestSchema,
  UpdateSegmentModelSchema,
  UpdateSettingValueModelSchema,
  UpdateTagModelSchema,
  UserModelSchema,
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

export const v1Handler = new Hono()
  .post(
    '/v1/code-references',
    describeRoute({
      responses: {
        '200': { description: 'Success' },
        '400': { description: 'Bad request.' },
        '401': {
          description:
            'Unauthorized. In case of the Public Management API credentials are invalid.',
        },
        '404': { description: 'Not found.' },
        '429': {
          description: 'Too many requests. In case of the request rate exceeds the rate limits.',
        },
      },
      tags: ['Code References'],
    }),
    validator('json', toStandardSchemaV1(CodeReferenceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/code-references/delete-reports',
    describeRoute({
      responses: {
        '200': { description: 'Success' },
        '400': { description: 'Bad request.' },
        '401': {
          description:
            'Unauthorized. In case of the Public Management API credentials are invalid.',
        },
        '404': { description: 'Not found.' },
        '429': {
          description: 'Too many requests. In case of the request rate exceeds the rate limits.',
        },
      },
      tags: ['Code References'],
    }),
    validator('json', toStandardSchemaV1(DeleteRepositoryReportsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/configs/:configId',
    describeRoute({
      description: 'This endpoint returns the metadata of a Config\nidentified by the `configId`.',
      operationId: 'get-config',
      responses: {
        '200': {
          content: {
            'application/hal+json': {
              schema: resolver(toStandardSchemaV1(ConfigModelHaljsonSchema)),
            },
            'application/json': { schema: resolver(toStandardSchemaV1(ConfigModelSchema)) },
          },
          description: 'When everything is ok, the config data returned.',
        },
        '400': { description: 'Bad request.' },
        '401': {
          description:
            'Unauthorized. In case of the Public Management API credentials are invalid.',
        },
        '404': { description: 'Not found.' },
        '429': {
          description: 'Too many requests. In case of the request rate exceeds the rate limits.',
        },
      },
      summary: 'Get Config',
      tags: ['Configs'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ configId: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/configs/:configId',
    describeRoute({
      description: 'This endpoint updates a Config identified by the `configId` parameter.',
      operationId: 'update-config',
      responses: {
        '200': {
          content: {
            'application/hal+json': {
              schema: resolver(toStandardSchemaV1(ConfigModelHaljsonSchema)),
            },
            'application/json': { schema: resolver(toStandardSchemaV1(ConfigModelSchema)) },
          },
          description: '',
        },
        '400': { description: 'Bad request.' },
        '401': {
          description:
            'Unauthorized. In case of the Public Management API credentials are invalid.',
        },
        '404': { description: 'Not found.' },
        '429': {
          description: 'Too many requests. In case of the request rate exceeds the rate limits.',
        },
      },
      summary: 'Update Config',
      tags: ['Configs'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ configId: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(UpdateConfigRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/configs/:configId',
    describeRoute({
      description: 'This endpoint removes a Config identified by the `configId` parameter.',
      operationId: 'delete-config',
      responses: {
        '204': { description: 'When the delete was successful.' },
        '400': { description: 'Bad request.' },
        '401': {
          description:
            'Unauthorized. In case of the Public Management API credentials are invalid.',
        },
        '404': { description: 'Not found.' },
        '429': {
          description: 'Too many requests. In case of the request rate exceeds the rate limits.',
        },
      },
      summary: 'Delete Config',
      tags: ['Configs'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ configId: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/configs/:configId/deleted-settings',
    describeRoute({
      description:
        'This endpoint returns the list of Feature Flags and Settings that were deleted from the given Config.',
      operationId: 'get-deleted-settings',
      responses: {
        '200': {
          content: {
            'application/hal+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(SettingModelHaljsonSchema))),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(SettingModelSchema))),
            },
          },
          description: '',
        },
        '400': { description: 'Bad request.' },
        '401': {
          description:
            'Unauthorized. In case of the Public Management API credentials are invalid.',
        },
        '404': { description: 'Not found.' },
        '429': {
          description: 'Too many requests. In case of the request rate exceeds the rate limits.',
        },
      },
      summary: 'List Deleted Settings',
      tags: ['Audit logs'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ configId: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/configs/:configId/environments/:environmentId',
    describeRoute({
      description: 'This endpoint returns the SDK Key for your Config in a specified Environment.',
      operationId: 'get-sdk-keys',
      responses: {
        '200': {
          content: {
            'application/hal+json': { schema: resolver(toStandardSchemaV1(SdkKeysModelSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(SdkKeysModelSchema)) },
          },
          description: '',
        },
        '400': { description: 'Bad request.' },
        '401': {
          description:
            'Unauthorized. In case of the Public Management API credentials are invalid.',
        },
        '404': { description: 'Not found.' },
        '429': {
          description: 'Too many requests. In case of the request rate exceeds the rate limits.',
        },
      },
      summary: 'Get SDK Key',
      tags: ['SDK Keys'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          configId: Type.String({ format: 'uuid' }),
          environmentId: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/configs/:configId/environments/:environmentId/values',
    describeRoute({
      description:
        "This endpoint returns the value of a specified Config's Feature Flags or Settings identified by the `configId` parameter\nin a specified Environment identified by the `environmentId` parameter.\n\nThe most important attributes in the response are the `value`, `rolloutRules` and `percentageRules`.\nThe `value` represents what the clients will get when the evaluation requests of our SDKs \nare not matching to any of the defined Targeting or Percentage Rules, or when there are no additional rules to evaluate.\n\nThe `rolloutRules` and `percentageRules` attributes are representing the current \nTargeting and Percentage Rules configuration of the actual Feature Flag or Setting \nin an **ordered** collection, which means the order of the returned rules is matching to the\nevaluation order. You can read more about these rules [here](https://configcat.com/docs/advanced/targeting/).",
      operationId: 'get-setting-values',
      responses: {
        '200': {
          content: {
            'application/hal+json': {
              schema: resolver(toStandardSchemaV1(ConfigSettingValuesModelSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(ConfigSettingValuesModelSchema)),
            },
          },
          description: 'When everything is ok, the setting values returned.',
        },
        '400': { description: 'Bad request.' },
        '401': {
          description:
            'Unauthorized. In case of the Public Management API credentials are invalid.',
        },
        '404': { description: 'Not found.' },
        '429': {
          description: 'Too many requests. In case of the request rate exceeds the rate limits.',
        },
      },
      summary: 'Get values',
      tags: ['Feature Flag & Setting values'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          configId: Type.String({ format: 'uuid' }),
          environmentId: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/configs/:configId/settings',
    describeRoute({
      description:
        'This endpoint returns the list of the Feature Flags and Settings defined in a \nspecified Config, identified by the `configId` parameter.',
      operationId: 'get-settings',
      responses: {
        '200': {
          content: {
            'application/hal+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(SettingModelHaljsonSchema))),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(SettingModelSchema))),
            },
          },
          description: '',
        },
        '400': { description: 'Bad request.' },
        '401': {
          description:
            'Unauthorized. In case of the Public Management API credentials are invalid.',
        },
        '404': { description: 'Not found.' },
        '429': {
          description: 'Too many requests. In case of the request rate exceeds the rate limits.',
        },
      },
      summary: 'List Flags',
      tags: ['Feature Flags & Settings'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ configId: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/configs/:configId/settings',
    describeRoute({
      description:
        'This endpoint creates a new Feature Flag or Setting in a specified Config\nidentified by the `configId` parameter.\n\n**Important:** The `key` attribute must be unique within the given Config.',
      operationId: 'create-setting',
      responses: {
        '201': {
          content: {
            'application/hal+json': {
              schema: resolver(toStandardSchemaV1(SettingModelHaljsonSchema)),
            },
            'application/json': { schema: resolver(toStandardSchemaV1(SettingModelSchema)) },
          },
          description: 'When the creation was successful.',
        },
        '400': { description: 'Bad request.' },
        '401': {
          description:
            'Unauthorized. In case of the Public Management API credentials are invalid.',
        },
        '404': { description: 'Not found.' },
        '429': {
          description: 'Too many requests. In case of the request rate exceeds the rate limits.',
        },
      },
      summary: 'Create Flag',
      tags: ['Feature Flags & Settings'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ configId: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(CreateSettingInitialValuesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/environments/:environmentId',
    describeRoute({
      description:
        'This endpoint returns the metadata of an Environment \nidentified by the `environmentId`.',
      operationId: 'get-environment',
      responses: {
        '200': {
          content: {
            'application/hal+json': {
              schema: resolver(toStandardSchemaV1(EnvironmentModelHaljsonSchema)),
            },
            'application/json': { schema: resolver(toStandardSchemaV1(EnvironmentModelSchema)) },
          },
          description: 'When everything is ok, the environment data returned.',
        },
        '400': { description: 'Bad request.' },
        '401': {
          description:
            'Unauthorized. In case of the Public Management API credentials are invalid.',
        },
        '404': { description: 'Not found.' },
        '429': {
          description: 'Too many requests. In case of the request rate exceeds the rate limits.',
        },
      },
      summary: 'Get Environment',
      tags: ['Environments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ environmentId: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/environments/:environmentId',
    describeRoute({
      description:
        'This endpoint updates an Environment identified by the `environmentId` parameter.',
      operationId: 'update-environment',
      responses: {
        '200': {
          content: {
            'application/hal+json': {
              schema: resolver(toStandardSchemaV1(EnvironmentModelHaljsonSchema)),
            },
            'application/json': { schema: resolver(toStandardSchemaV1(EnvironmentModelSchema)) },
          },
          description: '',
        },
        '400': { description: 'Bad request.' },
        '401': {
          description:
            'Unauthorized. In case of the Public Management API credentials are invalid.',
        },
        '404': { description: 'Not found.' },
        '429': {
          description: 'Too many requests. In case of the request rate exceeds the rate limits.',
        },
      },
      summary: 'Update Environment',
      tags: ['Environments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ environmentId: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(UpdateEnvironmentModelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/environments/:environmentId',
    describeRoute({
      description:
        'This endpoint removes an Environment identified by the `environmentId` parameter.',
      operationId: 'delete-environment',
      responses: {
        '204': { description: 'When the delete was successful.' },
        '400': { description: 'Bad request.' },
        '401': {
          description:
            'Unauthorized. In case of the Public Management API credentials are invalid.',
        },
        '404': { description: 'Not found.' },
        '429': {
          description: 'Too many requests. In case of the request rate exceeds the rate limits.',
        },
      },
      summary: 'Delete Environment',
      tags: ['Environments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ environmentId: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/environments/:environmentId/settings/:settingId/integrationLinks/:integrationLinkType/:key',
    describeRoute({
      description: '',
      operationId: 'add-or-update-integration-link',
      responses: {
        '200': {
          content: {
            'application/hal+json': {
              schema: resolver(toStandardSchemaV1(IntegrationLinkModelSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IntegrationLinkModelSchema)),
            },
          },
          description: 'When everything is ok, the integration link data returned.',
        },
        '400': { description: 'Bad request.' },
        '401': {
          description:
            'Unauthorized. In case of the Public Management API credentials are invalid.',
        },
        '404': { description: 'Not found.' },
        '429': {
          description: 'Too many requests. In case of the request rate exceeds the rate limits.',
        },
      },
      summary: 'Add or update Integration link',
      tags: ['Integration links'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          environmentId: Type.String({ format: 'uuid' }),
          settingId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          integrationLinkType: IntegrationLinkTypeSchema,
          key: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AddOrUpdateIntegrationLinkModelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/environments/:environmentId/settings/:settingId/integrationLinks/:integrationLinkType/:key',
    describeRoute({
      description: '',
      operationId: 'delete-integration-link',
      responses: {
        '200': {
          content: {
            'application/hal+json': {
              schema: resolver(toStandardSchemaV1(DeleteIntegrationLinkModelSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteIntegrationLinkModelSchema)),
            },
          },
          description: 'When everything is ok.',
        },
        '400': { description: 'Bad request.' },
        '401': {
          description:
            'Unauthorized. In case of the Public Management API credentials are invalid.',
        },
        '404': { description: 'Not found.' },
        '429': {
          description: 'Too many requests. In case of the request rate exceeds the rate limits.',
        },
      },
      summary: 'Delete Integration link',
      tags: ['Integration links'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          environmentId: Type.String({ format: 'uuid' }),
          settingId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          integrationLinkType: IntegrationLinkTypeSchema,
          key: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/environments/:environmentId/settings/:settingId/value',
    describeRoute({
      description:
        'This endpoint returns the value of a Feature Flag or Setting \nin a specified Environment identified by the `environmentId` parameter.\n\nThe most important attributes in the response are the `value`, `rolloutRules` and `percentageRules`.\nThe `value` represents what the clients will get when the evaluation requests of our SDKs \nare not matching to any of the defined Targeting or Percentage Rules, or when there are no additional rules to evaluate.\n\nThe `rolloutRules` and `percentageRules` attributes are representing the current \nTargeting and Percentage Rules configuration of the actual Feature Flag or Setting \nin an **ordered** collection, which means the order of the returned rules is matching to the\nevaluation order. You can read more about these rules [here](https://configcat.com/docs/advanced/targeting/).',
      operationId: 'get-setting-value',
      responses: {
        '200': {
          content: {
            'application/hal+json': {
              schema: resolver(toStandardSchemaV1(SettingValueModelHaljsonSchema)),
            },
            'application/json': { schema: resolver(toStandardSchemaV1(SettingValueModelSchema)) },
          },
          description: 'When everything is ok, the setting value data returned.',
        },
        '400': { description: 'Bad request.' },
        '401': {
          description:
            'Unauthorized. In case of the Public Management API credentials are invalid.',
        },
        '404': { description: 'Not found.' },
        '429': {
          description: 'Too many requests. In case of the request rate exceeds the rate limits.',
        },
      },
      summary: 'Get value',
      tags: ['Feature Flag & Setting values'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          environmentId: Type.String({ format: 'uuid' }),
          settingId: Codec(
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
    '/v1/environments/:environmentId/settings/:settingId/value',
    describeRoute({
      description:
        'This endpoint replaces the whole value of a Feature Flag or Setting in a specified Environment.\n\nOnly the `value`, `rolloutRules` and `percentageRules` attributes are modifiable by this endpoint.\n\n**Important:** As this endpoint is doing a complete replace, it\'s important to set every other attribute that you don\'t \nwant to change in its original state. Not listing one means that it will reset.\n\nFor example: We have the following resource.\n```\n{\n\t"rolloutPercentageItems": [\n\t\t{\n\t\t\t"percentage": 30,\n\t\t\t"value": true\n\t\t},\n\t\t{\n\t\t\t"percentage": 70,\n\t\t\t"value": false\n\t\t}\n\t],\n\t"rolloutRules": [],\n\t"value": false\n}\n```\nIf we send a replace request body as below:\n```\n{\n\t"value": true\n}\n```\nThen besides that the default value is set to `true`, all the Percentage Rules are deleted. \nSo we get a response like this:\n```\n{\n\t"rolloutPercentageItems": [],\n\t"rolloutRules": [],\n\t"value": true\n}\n```\n\nThe `rolloutRules` property describes two types of rules:\n\n- **Targeting rules**: When you want to add or update a targenting rule, the `comparator`, `comparisonAttribute`, and `comparisonValue` members are required.\n- **Segment rules**: When you want to add add or update a segment rule, the `segmentId` which identifies the desired segment and the `segmentComparator` members are required.',
      operationId: 'replace-setting-value',
      responses: {
        '200': {
          content: {
            'application/hal+json': {
              schema: resolver(toStandardSchemaV1(SettingValueModelHaljsonSchema)),
            },
            'application/json': { schema: resolver(toStandardSchemaV1(SettingValueModelSchema)) },
          },
          description: '',
        },
        '400': { description: 'Bad request.' },
        '401': {
          description:
            'Unauthorized. In case of the Public Management API credentials are invalid.',
        },
        '404': { description: 'Not found.' },
        '429': {
          description: 'Too many requests. In case of the request rate exceeds the rate limits.',
        },
      },
      summary: 'Replace value',
      tags: ['Feature Flag & Setting values'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          environmentId: Type.String({ format: 'uuid' }),
          settingId: Codec(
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
    validator('query', toStandardSchemaV1(Type.Object({ reason: Type.Optional(Type.String()) }))),
    validator('json', toStandardSchemaV1(UpdateSettingValueModelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/environments/:environmentId/settings/:settingId/value',
    describeRoute({
      description:
        'This endpoint updates the value of a Feature Flag or Setting \nwith a collection of [JSON Patch](http://jsonpatch.com) operations in a specified Environment.\n\nOnly the `value`, `rolloutRules` and `percentageRules` attributes are modifiable by this endpoint.\n\nThe advantage of using JSON Patch is that you can describe individual update operations on a resource\nwithout touching attributes that you don\'t want to change. It supports collection reordering, so it also \ncan be used for reordering the targeting rules of a Feature Flag or Setting.\n\nFor example: We have the following resource.\n```\n{\n\t"rolloutPercentageItems": [\n\t\t{\n\t\t\t"percentage": 30,\n\t\t\t"value": true\n\t\t},\n\t\t{\n\t\t\t"percentage": 70,\n\t\t\t"value": false\n\t\t}\n\t],\n\t"rolloutRules": [],\n\t"value": false\n}\n```\nIf we send an update request body as below:\n```\n[\n\t{\n\t\t"op": "replace",\n\t\t"path": "/value",\n\t\t"value": true\n\t}\n]\n```\nOnly the default value is going to be set to `true` and all the Percentage Rules are remaining unchanged.\nSo we get a response like this:\n```\n{\n\t"rolloutPercentageItems": [\n\t\t{\n\t\t\t"percentage": 30,\n\t\t\t"value": true\n\t\t},\n\t\t{\n\t\t\t"percentage": 70,\n\t\t\t"value": false\n\t\t}\n\t],\n\t"rolloutRules": [],\n\t"value": true\n}\n```\n\nThe `rolloutRules` property describes two types of rules:\n\n- **Targeting rules**: When you want to add or update a targenting rule, the `comparator`, `comparisonAttribute`, and `comparisonValue` members are required.\n- **Segment rules**: When you want to add add or update a segment rule, the `segmentId` which identifies the desired segment and the `segmentComparator` members are required.',
      operationId: 'update-setting-value',
      responses: {
        '200': {
          content: {
            'application/hal+json': {
              schema: resolver(toStandardSchemaV1(SettingValueModelHaljsonSchema)),
            },
            'application/json': { schema: resolver(toStandardSchemaV1(SettingValueModelSchema)) },
          },
          description: 'When the patch was successful.',
        },
        '204': { description: 'When no change applied on the resource.' },
        '400': { description: 'Bad request.' },
        '401': {
          description:
            'Unauthorized. In case of the Public Management API credentials are invalid.',
        },
        '404': { description: 'Not found.' },
        '429': {
          description: 'Too many requests. In case of the request rate exceeds the rate limits.',
        },
      },
      summary: 'Update value',
      tags: ['Feature Flag & Setting values'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          environmentId: Type.String({ format: 'uuid' }),
          settingId: Codec(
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
    validator('query', toStandardSchemaV1(Type.Object({ reason: Type.Optional(Type.String()) }))),
    validator('json', toStandardSchemaV1(JsonPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/integrationLink/:integrationLinkType/:key/details',
    describeRoute({
      description: '',
      operationId: 'get-integration-link-details',
      responses: {
        '200': {
          content: {
            'application/hal+json': {
              schema: resolver(toStandardSchemaV1(IntegrationLinkDetailsModelSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IntegrationLinkDetailsModelSchema)),
            },
          },
          description: 'When everything is ok, the details for the integration link returned.',
        },
        '400': { description: 'Bad request.' },
        '401': {
          description:
            'Unauthorized. In case of the Public Management API credentials are invalid.',
        },
        '404': { description: 'Not found.' },
        '429': {
          description: 'Too many requests. In case of the request rate exceeds the rate limits.',
        },
      },
      summary: 'Get Integration link',
      tags: ['Integration links'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ integrationLinkType: IntegrationLinkTypeSchema, key: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jira/Connect',
    describeRoute({
      responses: {
        '200': { description: 'Success' },
        '401': {
          description:
            'Unauthorized. In case of the Public Management API credentials are invalid.',
        },
        '429': {
          description: 'Too many requests. In case of the request rate exceeds the rate limits.',
        },
      },
      tags: ['Integration links'],
    }),
    validator('json', toStandardSchemaV1(ConnectRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jira/environments/:environmentId/settings/:settingId/integrationLinks/:key',
    describeRoute({
      operationId: 'jira-add-or-update-integration-link',
      responses: {
        '200': {
          content: {
            'application/hal+json': {
              schema: resolver(toStandardSchemaV1(IntegrationLinkModelSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IntegrationLinkModelSchema)),
            },
          },
          description: 'When everything is ok, the integration link data returned.',
        },
        '400': { description: 'Bad request.' },
        '401': {
          description:
            'Unauthorized. In case of the Public Management API credentials are invalid.',
        },
        '404': { description: 'Not found.' },
        '429': {
          description: 'Too many requests. In case of the request rate exceeds the rate limits.',
        },
      },
      tags: ['Integration links'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          environmentId: Type.String({ format: 'uuid' }),
          settingId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          key: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AddOrUpdateJiraIntegrationLinkModelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/me',
    describeRoute({
      description: '',
      operationId: 'get-me',
      responses: {
        '200': {
          content: {
            'application/hal+json': { schema: resolver(toStandardSchemaV1(MeModelSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(MeModelSchema)) },
          },
          description: '',
        },
        '401': {
          description:
            'Unauthorized. In case of the Public Management API credentials are invalid.',
        },
        '429': {
          description: 'Too many requests. In case of the request rate exceeds the rate limits.',
        },
      },
      summary: 'Get authenticated user details',
      tags: ['Me'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations',
    describeRoute({
      description: 'This endpoint returns the list of the Organizations that belongs to the user.',
      operationId: 'get-organizations',
      responses: {
        '200': {
          content: {
            'application/hal+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(OrganizationModelHaljsonSchema))),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(OrganizationModelSchema))),
            },
          },
          description: '',
        },
        '401': {
          description:
            'Unauthorized. In case of the Public Management API credentials are invalid.',
        },
        '429': {
          description: 'Too many requests. In case of the request rate exceeds the rate limits.',
        },
      },
      summary: 'List Organizations',
      tags: ['Organizations'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/auditlogs',
    describeRoute({
      description:
        'This endpoint returns the list of Audit log items for a given Organization \nand the result can be optionally filtered by Product and/or Config and/or Environment.',
      operationId: 'get-organization-auditlogs',
      responses: {
        '200': {
          content: {
            'application/hal+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(AuditLogItemModelSchema))),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(AuditLogItemModelSchema))),
            },
          },
          description: '',
        },
        '400': { description: 'Bad request.' },
        '401': {
          description:
            'Unauthorized. In case of the Public Management API credentials are invalid.',
        },
        '404': { description: 'Not found.' },
        '429': {
          description: 'Too many requests. In case of the request rate exceeds the rate limits.',
        },
      },
      summary: 'List Audit log items for Organization',
      tags: ['Audit logs'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ organizationId: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          productId: Type.Optional(Type.String({ format: 'uuid' })),
          configId: Type.Optional(Type.String({ format: 'uuid' })),
          environmentId: Type.Optional(Type.String({ format: 'uuid' })),
          auditLogType: Type.Optional(Type.Union([AuditLogTypeSchema, Type.Null()])),
          fromUtcDateTime: Type.Optional(Type.String({ format: 'date-time' })),
          toUtcDateTime: Type.Optional(Type.String({ format: 'date-time' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/members',
    describeRoute({
      description:
        'This endpoint returns the list of Members that belongs \nto the given Organization, identified by the `organizationId` parameter.',
      operationId: 'get-organization-members',
      responses: {
        '200': {
          content: {
            'application/hal+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(UserModelSchema))),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(UserModelSchema))),
            },
          },
          description: '',
        },
        '400': { description: 'Bad request.' },
        '401': {
          description:
            'Unauthorized. In case of the Public Management API credentials are invalid.',
        },
        '404': { description: 'Not found.' },
        '429': {
          description: 'Too many requests. In case of the request rate exceeds the rate limits.',
        },
      },
      summary: 'List Organization Members',
      tags: ['Members'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ organizationId: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/members/:userId',
    describeRoute({
      description:
        'This endpoint adds a Member identified by the `userId` to one or more Permission Groups. \nThis endpoint can also be used to move a Member between Permission Groups within a Product.\nOnly a single Permission Group can be set per Product.',
      operationId: 'add-member-to-group',
      responses: {
        '200': { description: 'When the addition was successful.' },
        '400': { description: 'Bad request.' },
        '401': {
          description:
            'Unauthorized. In case of the Public Management API credentials are invalid.',
        },
        '404': { description: 'Not found.' },
        '429': {
          description: 'Too many requests. In case of the request rate exceeds the rate limits.',
        },
      },
      summary: 'Update Member Permissions',
      tags: ['Members'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ organizationId: Type.String({ format: 'uuid' }), userId: Type.String() }),
      ),
    ),
    validator('json', toStandardSchemaV1(AddUserToGroupRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/members/:userId',
    describeRoute({
      description:
        'This endpoint removes a Member identified by the `userId` from the \ngiven Organization identified by the `organizationId` parameter.',
      operationId: 'delete-organization-member',
      responses: {
        '204': { description: 'When the delete was successful.' },
        '400': { description: 'Bad request.' },
        '401': {
          description:
            'Unauthorized. In case of the Public Management API credentials are invalid.',
        },
        '404': { description: 'Not found.' },
        '429': {
          description: 'Too many requests. In case of the request rate exceeds the rate limits.',
        },
      },
      summary: 'Delete Member from Organization',
      tags: ['Members'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ organizationId: Type.String({ format: 'uuid' }), userId: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/products',
    describeRoute({
      description:
        'This endpoint creates a new Product in a specified Organization \nidentified by the `organizationId` parameter, which can be obtained from the [List Organizations](#operation/get-organizations) endpoint.',
      operationId: 'create-product',
      responses: {
        '201': {
          content: {
            'application/hal+json': {
              schema: resolver(toStandardSchemaV1(ProductModelHaljsonSchema)),
            },
            'application/json': { schema: resolver(toStandardSchemaV1(ProductModelSchema)) },
          },
          description: 'When the creation was successful.',
        },
        '400': { description: 'Bad request.' },
        '401': {
          description:
            'Unauthorized. In case of the Public Management API credentials are invalid.',
        },
        '404': { description: 'Not found.' },
        '429': {
          description: 'Too many requests. In case of the request rate exceeds the rate limits.',
        },
      },
      summary: 'Create Product',
      tags: ['Products'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ organizationId: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(CreateProductRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/permissions/:permissionGroupId',
    describeRoute({
      description:
        'This endpoint returns the metadata of a Permission Group \nidentified by the `permissionGroupId`.',
      operationId: 'get-permission-group',
      responses: {
        '200': {
          content: {
            'application/hal+json': {
              schema: resolver(toStandardSchemaV1(PermissionGroupModelHaljsonSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(PermissionGroupModelSchema)),
            },
          },
          description: 'When everything is ok, the permission group data returned.',
        },
        '400': { description: 'Bad request.' },
        '401': {
          description:
            'Unauthorized. In case of the Public Management API credentials are invalid.',
        },
        '404': { description: 'Not found.' },
        '429': {
          description: 'Too many requests. In case of the request rate exceeds the rate limits.',
        },
      },
      summary: 'Get Permission Group',
      tags: ['Permission Groups'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          permissionGroupId: Codec(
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
    '/v1/permissions/:permissionGroupId',
    describeRoute({
      description:
        'This endpoint updates a Permission Group identified by the `permissionGroupId` parameter.',
      operationId: 'update-permission-group',
      responses: {
        '200': {
          content: {
            'application/hal+json': {
              schema: resolver(toStandardSchemaV1(PermissionGroupModelHaljsonSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(PermissionGroupModelSchema)),
            },
          },
          description: '',
        },
        '400': { description: 'Bad request.' },
        '401': {
          description:
            'Unauthorized. In case of the Public Management API credentials are invalid.',
        },
        '404': { description: 'Not found.' },
        '429': {
          description: 'Too many requests. In case of the request rate exceeds the rate limits.',
        },
      },
      summary: 'Update Permission Group',
      tags: ['Permission Groups'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          permissionGroupId: Codec(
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
    validator('json', toStandardSchemaV1(UpdatePermissionGroupRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/permissions/:permissionGroupId',
    describeRoute({
      description:
        'This endpoint removes a Permission Group identified by the `permissionGroupId` parameter.',
      operationId: 'delete-permission-group',
      responses: {
        '204': { description: 'When the delete was successful.' },
        '400': { description: 'Bad request.' },
        '401': {
          description:
            'Unauthorized. In case of the Public Management API credentials are invalid.',
        },
        '404': { description: 'Not found.' },
        '429': {
          description: 'Too many requests. In case of the request rate exceeds the rate limits.',
        },
      },
      summary: 'Delete Permission Group',
      tags: ['Permission Groups'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          permissionGroupId: Codec(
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
    '/v1/products',
    describeRoute({
      description: 'This endpoint returns the list of the Products that belongs to the user.',
      operationId: 'get-products',
      responses: {
        '200': {
          content: {
            'application/hal+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ProductModelHaljsonSchema))),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ProductModelSchema))),
            },
          },
          description: '',
        },
        '401': {
          description:
            'Unauthorized. In case of the Public Management API credentials are invalid.',
        },
        '429': {
          description: 'Too many requests. In case of the request rate exceeds the rate limits.',
        },
      },
      summary: 'List Products',
      tags: ['Products'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/products/:productId',
    describeRoute({
      description:
        'This endpoint returns the metadata of a Product \nidentified by the `productId`.',
      operationId: 'get-product',
      responses: {
        '200': {
          content: {
            'application/hal+json': {
              schema: resolver(toStandardSchemaV1(ProductModelHaljsonSchema)),
            },
            'application/json': { schema: resolver(toStandardSchemaV1(ProductModelSchema)) },
          },
          description: 'When everything is ok, the product data returned.',
        },
        '400': { description: 'Bad request.' },
        '401': {
          description:
            'Unauthorized. In case of the Public Management API credentials are invalid.',
        },
        '404': { description: 'Not found.' },
        '429': {
          description: 'Too many requests. In case of the request rate exceeds the rate limits.',
        },
      },
      summary: 'Get Product',
      tags: ['Products'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ productId: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/products/:productId',
    describeRoute({
      description: 'This endpoint updates a Product identified by the `productId` parameter.',
      operationId: 'update-product',
      responses: {
        '200': {
          content: {
            'application/hal+json': {
              schema: resolver(toStandardSchemaV1(ProductModelHaljsonSchema)),
            },
            'application/json': { schema: resolver(toStandardSchemaV1(ProductModelSchema)) },
          },
          description: '',
        },
        '400': { description: 'Bad request.' },
        '401': {
          description:
            'Unauthorized. In case of the Public Management API credentials are invalid.',
        },
        '404': { description: 'Not found.' },
        '429': {
          description: 'Too many requests. In case of the request rate exceeds the rate limits.',
        },
      },
      summary: 'Update Product',
      tags: ['Products'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ productId: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(UpdateProductRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/products/:productId',
    describeRoute({
      description: 'This endpoint removes a Product identified by the `productId` parameter.',
      operationId: 'delete-product',
      responses: {
        '204': { description: 'When the delete was successful.' },
        '400': { description: 'Bad request.' },
        '401': {
          description:
            'Unauthorized. In case of the Public Management API credentials are invalid.',
        },
        '404': { description: 'Not found.' },
        '429': {
          description: 'Too many requests. In case of the request rate exceeds the rate limits.',
        },
      },
      summary: 'Delete Product',
      tags: ['Products'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ productId: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/products/:productId/auditlogs',
    describeRoute({
      description:
        'This endpoint returns the list of Audit log items for a given Product \nand the result can be optionally filtered by Config and/or Environment.',
      operationId: 'get-auditlogs',
      responses: {
        '200': {
          content: {
            'application/hal+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(AuditLogItemModelSchema))),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(AuditLogItemModelSchema))),
            },
          },
          description: '',
        },
        '400': { description: 'Bad request.' },
        '401': {
          description:
            'Unauthorized. In case of the Public Management API credentials are invalid.',
        },
        '404': { description: 'Not found.' },
        '429': {
          description: 'Too many requests. In case of the request rate exceeds the rate limits.',
        },
      },
      summary: 'List Audit log items for Product',
      tags: ['Audit logs'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ productId: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          configId: Type.Optional(Type.String({ format: 'uuid' })),
          environmentId: Type.Optional(Type.String({ format: 'uuid' })),
          auditLogType: Type.Optional(Type.Union([AuditLogTypeSchema, Type.Null()])),
          fromUtcDateTime: Type.Optional(Type.String({ format: 'date-time' })),
          toUtcDateTime: Type.Optional(Type.String({ format: 'date-time' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/products/:productId/configs',
    describeRoute({
      description:
        'This endpoint returns the list of the Configs that belongs to the given Product identified by the\n`productId` parameter, which can be obtained from the [List Products](#operation/get-products) endpoint.',
      operationId: 'get-configs',
      responses: {
        '200': {
          content: {
            'application/hal+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ConfigModelHaljsonSchema))),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ConfigModelSchema))),
            },
          },
          description: '',
        },
        '400': { description: 'Bad request.' },
        '401': {
          description:
            'Unauthorized. In case of the Public Management API credentials are invalid.',
        },
        '404': { description: 'Not found.' },
        '429': {
          description: 'Too many requests. In case of the request rate exceeds the rate limits.',
        },
      },
      summary: 'List Configs',
      tags: ['Configs'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ productId: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/products/:productId/configs',
    describeRoute({
      description:
        'This endpoint creates a new Config in a specified Product \nidentified by the `productId` parameter, which can be obtained from the [List Products](#operation/get-products) endpoint.',
      operationId: 'create-config',
      responses: {
        '201': {
          content: {
            'application/hal+json': {
              schema: resolver(toStandardSchemaV1(ConfigModelHaljsonSchema)),
            },
            'application/json': { schema: resolver(toStandardSchemaV1(ConfigModelSchema)) },
          },
          description: 'When the creation was successful.',
        },
        '400': { description: 'Bad request.' },
        '401': {
          description:
            'Unauthorized. In case of the Public Management API credentials are invalid.',
        },
        '404': { description: 'Not found.' },
        '429': {
          description: 'Too many requests. In case of the request rate exceeds the rate limits.',
        },
      },
      summary: 'Create Config',
      tags: ['Configs'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ productId: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(CreateConfigRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/products/:productId/environments',
    describeRoute({
      description:
        'This endpoint returns the list of the Environments that belongs to the given Product identified by the\n`productId` parameter, which can be obtained from the [List Products](#operation/get-products) endpoint.',
      operationId: 'get-environments',
      responses: {
        '200': {
          content: {
            'application/hal+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(EnvironmentModelHaljsonSchema))),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(EnvironmentModelSchema))),
            },
          },
          description: '',
        },
        '400': { description: 'Bad request.' },
        '401': {
          description:
            'Unauthorized. In case of the Public Management API credentials are invalid.',
        },
        '404': { description: 'Not found.' },
        '429': {
          description: 'Too many requests. In case of the request rate exceeds the rate limits.',
        },
      },
      summary: 'List Environments',
      tags: ['Environments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ productId: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/products/:productId/environments',
    describeRoute({
      description:
        'This endpoint creates a new Environment in a specified Product \nidentified by the `productId` parameter, which can be obtained from the [List Products](#operation/get-products) endpoint.',
      operationId: 'create-environment',
      responses: {
        '201': {
          content: {
            'application/hal+json': {
              schema: resolver(toStandardSchemaV1(EnvironmentModelHaljsonSchema)),
            },
            'application/json': { schema: resolver(toStandardSchemaV1(EnvironmentModelSchema)) },
          },
          description: 'When the creation was successful.',
        },
        '400': { description: 'Bad request.' },
        '401': {
          description:
            'Unauthorized. In case of the Public Management API credentials are invalid.',
        },
        '404': { description: 'Not found.' },
        '429': {
          description: 'Too many requests. In case of the request rate exceeds the rate limits.',
        },
      },
      summary: 'Create Environment',
      tags: ['Environments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ productId: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(CreateEnvironmentModelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/products/:productId/members',
    describeRoute({
      description:
        'This endpoint returns the list of Members that belongs \nto the given Product, identified by the `productId` parameter.',
      operationId: 'get-product-members',
      responses: {
        '200': {
          content: {
            'application/hal+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(MemberModelSchema))),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(MemberModelSchema))),
            },
          },
          description: '',
        },
        '400': { description: 'Bad request.' },
        '401': {
          description:
            'Unauthorized. In case of the Public Management API credentials are invalid.',
        },
        '404': { description: 'Not found.' },
        '429': {
          description: 'Too many requests. In case of the request rate exceeds the rate limits.',
        },
      },
      summary: 'List Product Members',
      tags: ['Members'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ productId: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/products/:productId/members/invite',
    describeRoute({
      description:
        'This endpoint invites a Member into the given Product identified by the `productId` parameter.',
      operationId: 'invite-member',
      responses: {
        '200': { description: 'When the invite was successful.' },
        '400': { description: 'Bad request.' },
        '401': {
          description:
            'Unauthorized. In case of the Public Management API credentials are invalid.',
        },
        '404': { description: 'Not found.' },
        '429': {
          description: 'Too many requests. In case of the request rate exceeds the rate limits.',
        },
      },
      summary: 'Invite Member',
      tags: ['Members'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ productId: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(InviteMembersRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/products/:productId/members/:userId',
    describeRoute({
      description:
        'This endpoint removes a Member identified by the `userId` from the \ngiven Product identified by the `productId` parameter.',
      operationId: 'delete-product-member',
      responses: {
        '204': { description: 'When the delete was successful.' },
        '400': { description: 'Bad request.' },
        '401': {
          description:
            'Unauthorized. In case of the Public Management API credentials are invalid.',
        },
        '404': { description: 'Not found.' },
        '429': {
          description: 'Too many requests. In case of the request rate exceeds the rate limits.',
        },
      },
      summary: 'Delete Member from Product',
      tags: ['Members'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ productId: Type.String({ format: 'uuid' }), userId: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/products/:productId/permissions',
    describeRoute({
      description:
        'This endpoint returns the list of the Permission Groups that belongs to the given Product identified by the\n`productId` parameter, which can be obtained from the [List Products](#operation/get-products) endpoint.',
      operationId: 'get-permission-groups',
      responses: {
        '200': {
          content: {
            'application/hal+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(PermissionGroupModelHaljsonSchema))),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(PermissionGroupModelSchema))),
            },
          },
          description: '',
        },
        '400': { description: 'Bad request.' },
        '401': {
          description:
            'Unauthorized. In case of the Public Management API credentials are invalid.',
        },
        '404': { description: 'Not found.' },
        '429': {
          description: 'Too many requests. In case of the request rate exceeds the rate limits.',
        },
      },
      summary: 'List Permission Groups',
      tags: ['Permission Groups'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ productId: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/products/:productId/permissions',
    describeRoute({
      description:
        'This endpoint creates a new Permission Group in a specified Product \nidentified by the `productId` parameter, which can be obtained from the [List Products](#operation/get-products) endpoint.',
      operationId: 'create-permission-group',
      responses: {
        '201': {
          content: {
            'application/hal+json': {
              schema: resolver(toStandardSchemaV1(PermissionGroupModelHaljsonSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(PermissionGroupModelSchema)),
            },
          },
          description: 'When the creation was successful.',
        },
        '400': { description: 'Bad request.' },
        '401': {
          description:
            'Unauthorized. In case of the Public Management API credentials are invalid.',
        },
        '404': { description: 'Not found.' },
        '429': {
          description: 'Too many requests. In case of the request rate exceeds the rate limits.',
        },
      },
      summary: 'Create Permission Group',
      tags: ['Permission Groups'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ productId: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(CreatePermissionGroupRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/products/:productId/segments',
    describeRoute({
      description:
        'This endpoint returns the list of the Segments that belongs to the given Product identified by the\n`productId` parameter, which can be obtained from the [List Products](#operation/get-products) endpoint.',
      operationId: 'get-segments',
      responses: {
        '200': {
          content: {
            'application/hal+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(SegmentListModelHaljsonSchema))),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(SegmentListModelSchema))),
            },
          },
          description: '',
        },
        '400': { description: 'Bad request.' },
        '401': {
          description:
            'Unauthorized. In case of the Public Management API credentials are invalid.',
        },
        '404': { description: 'Not found.' },
        '429': {
          description: 'Too many requests. In case of the request rate exceeds the rate limits.',
        },
      },
      summary: 'List Segments',
      tags: ['Segments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ productId: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/products/:productId/segments',
    describeRoute({
      description:
        'This endpoint creates a new Segment in a specified Product \nidentified by the `productId` parameter, which can be obtained from the [List Products](#operation/get-products) endpoint.',
      operationId: 'create-segment',
      responses: {
        '201': {
          content: {
            'application/hal+json': {
              schema: resolver(toStandardSchemaV1(SegmentModelHaljsonSchema)),
            },
            'application/json': { schema: resolver(toStandardSchemaV1(SegmentModelSchema)) },
          },
          description: 'When the creation was successful.',
        },
        '400': { description: 'Bad request.' },
        '401': {
          description:
            'Unauthorized. In case of the Public Management API credentials are invalid.',
        },
        '404': { description: 'Not found.' },
        '429': {
          description: 'Too many requests. In case of the request rate exceeds the rate limits.',
        },
      },
      summary: 'Create Segment',
      tags: ['Segments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ productId: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(CreateSegmentModelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/products/:productId/tags',
    describeRoute({
      description:
        'This endpoint returns the list of the Tags in a \nspecified Product, identified by the `productId` parameter.',
      operationId: 'get-tags',
      responses: {
        '200': {
          content: {
            'application/hal+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(TagModelHaljsonSchema))),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(TagModelSchema))),
            },
          },
          description: '',
        },
        '401': {
          description:
            'Unauthorized. In case of the Public Management API credentials are invalid.',
        },
        '429': {
          description: 'Too many requests. In case of the request rate exceeds the rate limits.',
        },
      },
      summary: 'List Tags',
      tags: ['Tags'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ productId: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/products/:productId/tags',
    describeRoute({
      description:
        'This endpoint creates a new Tag in a specified Product \nidentified by the `productId` parameter, which can be obtained from the [List Products](#operation/get-products) endpoint.',
      operationId: 'create-tag',
      responses: {
        '201': {
          content: {
            'application/hal+json': { schema: resolver(toStandardSchemaV1(TagModelHaljsonSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(TagModelSchema)) },
          },
          description: 'When the creation was successful.',
        },
        '400': { description: 'Bad request.' },
        '401': {
          description:
            'Unauthorized. In case of the Public Management API credentials are invalid.',
        },
        '404': { description: 'Not found.' },
        '429': {
          description: 'Too many requests. In case of the request rate exceeds the rate limits.',
        },
      },
      summary: 'Create Tag',
      tags: ['Tags'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ productId: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(CreateTagModelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/segments/:segmentId',
    describeRoute({
      description:
        'This endpoint returns the metadata of a Segment\nidentified by the `segmentId`.',
      operationId: 'get-segment',
      responses: {
        '200': {
          content: {
            'application/hal+json': {
              schema: resolver(toStandardSchemaV1(SegmentModelHaljsonSchema)),
            },
            'application/json': { schema: resolver(toStandardSchemaV1(SegmentModelSchema)) },
          },
          description: 'When everything is ok, the config data returned.',
        },
        '400': { description: 'Bad request.' },
        '401': {
          description:
            'Unauthorized. In case of the Public Management API credentials are invalid.',
        },
        '404': { description: 'Not found.' },
        '429': {
          description: 'Too many requests. In case of the request rate exceeds the rate limits.',
        },
      },
      summary: 'Get Segment',
      tags: ['Segments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ segmentId: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/segments/:segmentId',
    describeRoute({
      description: 'This endpoint updates a Segment identified by the `segmentId` parameter.',
      operationId: 'update-segment',
      responses: {
        '200': {
          content: {
            'application/hal+json': {
              schema: resolver(toStandardSchemaV1(SegmentModelHaljsonSchema)),
            },
            'application/json': { schema: resolver(toStandardSchemaV1(SegmentModelSchema)) },
          },
          description: '',
        },
        '400': { description: 'Bad request.' },
        '401': {
          description:
            'Unauthorized. In case of the Public Management API credentials are invalid.',
        },
        '404': { description: 'Not found.' },
        '429': {
          description: 'Too many requests. In case of the request rate exceeds the rate limits.',
        },
      },
      summary: 'Update Segment',
      tags: ['Segments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ segmentId: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(UpdateSegmentModelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/segments/:segmentId',
    describeRoute({
      description: 'This endpoint removes a Segment identified by the `segmentId` parameter.',
      operationId: 'delete-segment',
      responses: {
        '204': { description: 'When the delete was successful.' },
        '400': { description: 'Bad request.' },
        '401': {
          description:
            'Unauthorized. In case of the Public Management API credentials are invalid.',
        },
        '404': { description: 'Not found.' },
        '429': {
          description: 'Too many requests. In case of the request rate exceeds the rate limits.',
        },
      },
      summary: 'Delete Segment',
      tags: ['Segments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ segmentId: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/settings/:settingId',
    describeRoute({
      description:
        'This endpoint returns the metadata attributes of a Feature Flag or Setting \nidentified by the `settingId` parameter.',
      operationId: 'get-setting',
      responses: {
        '200': {
          content: {
            'application/hal+json': {
              schema: resolver(toStandardSchemaV1(SettingModelHaljsonSchema)),
            },
            'application/json': { schema: resolver(toStandardSchemaV1(SettingModelSchema)) },
          },
          description: 'When everything is ok, the setting data returned.',
        },
        '400': { description: 'Bad request.' },
        '401': {
          description:
            'Unauthorized. In case of the Public Management API credentials are invalid.',
        },
        '404': { description: 'Not found.' },
        '429': {
          description: 'Too many requests. In case of the request rate exceeds the rate limits.',
        },
      },
      summary: 'Get Flag',
      tags: ['Feature Flags & Settings'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          settingId: Codec(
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
    '/v1/settings/:settingId',
    describeRoute({
      description:
        'This endpoint removes a Feature Flag or Setting from a specified Config, \nidentified by the `configId` parameter.',
      operationId: 'delete-setting',
      responses: {
        '204': { description: 'When the delete was successful.' },
        '400': { description: 'Bad request.' },
        '401': {
          description:
            'Unauthorized. In case of the Public Management API credentials are invalid.',
        },
        '404': { description: 'Not found.' },
        '429': {
          description: 'Too many requests. In case of the request rate exceeds the rate limits.',
        },
      },
      summary: 'Delete Flag',
      tags: ['Feature Flags & Settings'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          settingId: Codec(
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
    '/v1/settings/:settingId',
    describeRoute({
      description:
        'This endpoint updates the metadata of a Feature Flag or Setting \nwith a collection of [JSON Patch](http://jsonpatch.com) operations in a specified Config.\n\nOnly the `name`, `hint` and `tags` attributes are modifiable by this endpoint.\nThe `tags` attribute is a simple collection of the [tag IDs](#operation/get-tags) attached to the given setting.\n\nThe advantage of using JSON Patch is that you can describe individual update operations on a resource\nwithout touching attributes that you don\'t want to change.\n\nFor example: We have the following resource.\n```\n{\n\t"settingId": 5345,\n\t"key": "myGrandFeature",\n\t"name": "Tihs is a naem with soem typos.",\n\t"hint": "This flag controls my grandioso feature.",\n\t"settingType": "boolean",\n\t"tags": [\n\t\t{\n\t\t\t"tagId": 0,\n\t\t\t"name": "sample tag",\n\t\t\t"color": "whale"\n\t\t}\n\t]\n}\n```\nIf we send an update request body as below (it changes the name and adds the already existing tag with the id 2):\n```\n[\n\t{\n\t\t"op": "replace",\n\t\t"path": "/name",\n\t\t"value": "This is the name without typos."\n\t},\n\t{\n\t\t"op": "add",\n\t\t"path": "/tags/-",\n\t\t"value": 2\n\t}\n]\n```\nOnly the `name` and `tags` are going to be updated and all the other attributes are remaining unchanged.\nSo we get a response like this:\n```\n{\n\t"settingId": 5345,\n\t"key": "myGrandFeature",\n\t"name": "This is the name without typos.",\n\t"hint": "This flag controls my grandioso feature.",\n\t"settingType": "boolean",\n\t"tags": [\n\t\t{\n\t\t\t"tagId": 0,\n\t\t\t"name": "sample tag",\n\t\t\t"color": "whale"\n\t\t},\n\t\t{\n\t\t\t"tagId": 2,\n\t\t\t"name": "another tag",\n\t\t\t"color": "koala"\n\t\t}\n\t]\n}\n```',
      operationId: 'update-setting',
      responses: {
        '200': {
          content: {
            'application/hal+json': {
              schema: resolver(toStandardSchemaV1(SettingModelHaljsonSchema)),
            },
            'application/json': { schema: resolver(toStandardSchemaV1(SettingModelSchema)) },
          },
          description: 'When the update was successful.',
        },
        '400': { description: 'Bad request.' },
        '401': {
          description:
            'Unauthorized. In case of the Public Management API credentials are invalid.',
        },
        '404': { description: 'Not found.' },
        '429': {
          description: 'Too many requests. In case of the request rate exceeds the rate limits.',
        },
      },
      summary: 'Update Flag',
      tags: ['Feature Flags & Settings'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          settingId: Codec(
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
    validator('json', toStandardSchemaV1(JsonPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/settings/:settingKeyOrId/value',
    describeRoute({
      description:
        'This endpoint returns the value of a Feature Flag or Setting \nin a specified Environment identified by the <a target="_blank" rel="noopener noreferrer" href="https://app.configcat.com/sdkkey">SDK key</a> passed in the `X-CONFIGCAT-SDKKEY` header.\n\nThe most important attributes in the response are the `value`, `rolloutRules` and `percentageRules`.\nThe `value` represents what the clients will get when the evaluation requests of our SDKs \nare not matching to any of the defined Targeting or Percentage Rules, or when there are no additional rules to evaluate.\n\nThe `rolloutRules` and `percentageRules` attributes are representing the current \nTargeting and Percentage Rules configuration of the actual Feature Flag or Setting \nin an **ordered** collection, which means the order of the returned rules is matching to the\nevaluation order. You can read more about these rules [here](https://configcat.com/docs/advanced/targeting/).',
      operationId: 'get-setting-value-by-sdkkey',
      responses: {
        '200': {
          content: {
            'application/hal+json': {
              schema: resolver(toStandardSchemaV1(SettingValueModelHaljsonSchema)),
            },
            'application/json': { schema: resolver(toStandardSchemaV1(SettingValueModelSchema)) },
          },
          description: '',
        },
        '400': { description: 'Bad request.' },
        '401': {
          description:
            'Unauthorized. In case of the Public Management API credentials are invalid.',
        },
        '404': { description: 'Not found.' },
        '429': {
          description: 'Too many requests. In case of the request rate exceeds the rate limits.',
        },
      },
      summary: 'Get value',
      tags: ['Feature Flag & Setting values using SDK Key'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ settingKeyOrId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-configcat-sdkkey': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/settings/:settingKeyOrId/value',
    describeRoute({
      description:
        'This endpoint replaces the value of a Feature Flag or Setting \nin a specified Environment identified by the <a target="_blank" rel="noopener noreferrer" href="https://app.configcat.com/sdkkey">SDK key</a> passed in the `X-CONFIGCAT-SDKKEY` header.\n\nOnly the `value`, `rolloutRules` and `percentageRules` attributes are modifiable by this endpoint.\n\n**Important:** As this endpoint is doing a complete replace, it\'s important to set every other attribute that you don\'t \nwant to change to its original state. Not listing one means that it will reset.\n\nFor example: We have the following resource.\n```\n{\n\t"rolloutPercentageItems": [\n\t\t{\n\t\t\t"percentage": 30,\n\t\t\t"value": true\n\t\t},\n\t\t{\n\t\t\t"percentage": 70,\n\t\t\t"value": false\n\t\t}\n\t],\n\t"rolloutRules": [],\n\t"value": false\n}\n```\nIf we send a replace request body as below:\n```\n{\n\t"value": true\n}\n```\nThen besides that the default served value is set to `true`, all the Percentage Rules are deleted. \nSo we get a response like this:\n```\n{\n\t"rolloutPercentageItems": [],\n\t"rolloutRules": [],\n\t"value": true\n}\n```',
      operationId: 'replace-setting-value-by-sdkkey',
      responses: {
        '200': {
          content: {
            'application/hal+json': {
              schema: resolver(toStandardSchemaV1(SettingValueModelHaljsonSchema)),
            },
            'application/json': { schema: resolver(toStandardSchemaV1(SettingValueModelSchema)) },
          },
          description: '',
        },
        '400': { description: 'Bad request.' },
        '401': {
          description:
            'Unauthorized. In case of the Public Management API credentials are invalid.',
        },
        '404': { description: 'Not found.' },
        '429': {
          description: 'Too many requests. In case of the request rate exceeds the rate limits.',
        },
      },
      summary: 'Replace value',
      tags: ['Feature Flag & Setting values using SDK Key'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ settingKeyOrId: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ reason: Type.Optional(Type.String()) }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-configcat-sdkkey': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(UpdateSettingValueModelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/settings/:settingKeyOrId/value',
    describeRoute({
      description:
        'This endpoint updates the value of a Feature Flag or Setting \nwith a collection of [JSON Patch](http://jsonpatch.com) operations in a specified Environment\nidentified by the <a target="_blank" rel="noopener noreferrer" href="https://app.configcat.com/sdkkey">SDK key</a> passed in the `X-CONFIGCAT-SDKKEY` header.\n\nOnly the `value`, `rolloutRules` and `percentageRules` attributes are modifiable by this endpoint.\n\nThe advantage of using JSON Patch is that you can describe individual update operations on a resource\nwithout touching attributes that you don\'t want to change. It supports collection reordering, so it also \ncan be used for reordering the targeting rules of a Feature Flag or Setting.\n\nFor example: We have the following resource.\n```\n{\n\t"rolloutPercentageItems": [\n\t\t{\n\t\t\t"percentage": 30,\n\t\t\t"value": true\n\t\t},\n\t\t{\n\t\t\t"percentage": 70,\n\t\t\t"value": false\n\t\t}\n\t],\n\t"rolloutRules": [],\n\t"value": false\n}\n```\nIf we send an update request body as below:\n```\n[\n\t{\n\t\t"op": "replace",\n\t\t"path": "/value",\n\t\t"value": true\n\t}\n]\n```\nOnly the default served value is going to be set to `true` and all the Percentage Rules are remaining unchanged.\nSo we get a response like this:\n```\n{\n\t"rolloutPercentageItems": [\n\t\t{\n\t\t\t"percentage": 30,\n\t\t\t"value": true\n\t\t},\n\t\t{\n\t\t\t"percentage": 70,\n\t\t\t"value": false\n\t\t}\n\t],\n\t"rolloutRules": [],\n\t"value": true\n}\n```',
      operationId: 'update-setting-value-by-sdkkey',
      responses: {
        '200': {
          content: {
            'application/hal+json': {
              schema: resolver(toStandardSchemaV1(SettingValueModelHaljsonSchema)),
            },
            'application/json': { schema: resolver(toStandardSchemaV1(SettingValueModelSchema)) },
          },
          description: '',
        },
        '204': { description: 'When no change applied on the resource.' },
        '400': { description: 'Bad request.' },
        '401': {
          description:
            'Unauthorized. In case of the Public Management API credentials are invalid.',
        },
        '404': { description: 'Not found.' },
        '429': {
          description: 'Too many requests. In case of the request rate exceeds the rate limits.',
        },
      },
      summary: 'Update value',
      tags: ['Feature Flag & Setting values using SDK Key'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ settingKeyOrId: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ reason: Type.Optional(Type.String()) }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-configcat-sdkkey': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(JsonPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tags/:tagId',
    describeRoute({
      description: 'This endpoint returns the metadata of a Tag \nidentified by the `tagId`.',
      operationId: 'get-tag',
      responses: {
        '200': {
          content: {
            'application/hal+json': { schema: resolver(toStandardSchemaV1(TagModelHaljsonSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(TagModelSchema)) },
          },
          description: 'When everything is ok, the tag data returned.',
        },
        '400': { description: 'Bad request.' },
        '401': {
          description:
            'Unauthorized. In case of the Public Management API credentials are invalid.',
        },
        '404': { description: 'Not found.' },
        '429': {
          description: 'Too many requests. In case of the request rate exceeds the rate limits.',
        },
      },
      summary: 'Get Tag',
      tags: ['Tags'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          tagId: Codec(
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
    '/v1/tags/:tagId',
    describeRoute({
      description: 'This endpoint updates a Tag identified by the `tagId` parameter.',
      operationId: 'update-tag',
      responses: {
        '200': {
          content: {
            'application/hal+json': { schema: resolver(toStandardSchemaV1(TagModelHaljsonSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(TagModelSchema)) },
          },
          description: '',
        },
        '400': { description: 'Bad request.' },
        '401': {
          description:
            'Unauthorized. In case of the Public Management API credentials are invalid.',
        },
        '404': { description: 'Not found.' },
        '429': {
          description: 'Too many requests. In case of the request rate exceeds the rate limits.',
        },
      },
      summary: 'Update Tag',
      tags: ['Tags'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          tagId: Codec(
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
    validator('json', toStandardSchemaV1(UpdateTagModelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/tags/:tagId',
    describeRoute({
      description:
        'This endpoint deletes a Tag identified by the `tagId` parameter. To remove a Tag from a Feature Flag or Setting use the [Update Flag](#operation/update-setting) endpoint.',
      operationId: 'delete-tag',
      responses: {
        '204': { description: 'When the delete was successful.' },
        '400': { description: 'Bad request.' },
        '401': {
          description:
            'Unauthorized. In case of the Public Management API credentials are invalid.',
        },
        '404': { description: 'Not found.' },
        '429': {
          description: 'Too many requests. In case of the request rate exceeds the rate limits.',
        },
      },
      summary: 'Delete Tag',
      tags: ['Tags'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          tagId: Codec(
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
    '/v1/tags/:tagId/settings',
    describeRoute({
      description:
        'This endpoint returns the list of the Settings that \nhas the specified Tag, identified by the `tagId` parameter.',
      operationId: 'get-settings-by-tag',
      responses: {
        '200': {
          content: {
            'application/hal+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(SettingModelHaljsonSchema))),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(SettingModelSchema))),
            },
          },
          description: 'When everything is ok, the settings data returned.',
        },
        '400': { description: 'Bad request.' },
        '401': {
          description:
            'Unauthorized. In case of the Public Management API credentials are invalid.',
        },
        '404': { description: 'Not found.' },
        '429': {
          description: 'Too many requests. In case of the request rate exceeds the rate limits.',
        },
      },
      summary: 'List Settings by Tag',
      tags: ['Tags'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          tagId: Codec(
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
