import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    validator('json', CodeReferenceRequestSchema),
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
    validator('json', DeleteRepositoryReportsRequestSchema),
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
            'application/hal+json': { schema: resolver(ConfigModelHaljsonSchema) },
            'application/json': { schema: resolver(ConfigModelSchema) },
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
    validator('param', type({ configId: 'string.uuid' })),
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
            'application/hal+json': { schema: resolver(ConfigModelHaljsonSchema) },
            'application/json': { schema: resolver(ConfigModelSchema) },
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
    validator('param', type({ configId: 'string.uuid' })),
    validator('json', UpdateConfigRequestSchema),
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
    validator('param', type({ configId: 'string.uuid' })),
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
            'application/hal+json': { schema: resolver(type(SettingModelHaljsonSchema).array()) },
            'application/json': { schema: resolver(type(SettingModelSchema).array()) },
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
    validator('param', type({ configId: 'string.uuid' })),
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
            'application/hal+json': { schema: resolver(SdkKeysModelSchema) },
            'application/json': { schema: resolver(SdkKeysModelSchema) },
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
    validator('param', type({ configId: 'string.uuid', environmentId: 'string.uuid' })),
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
            'application/hal+json': { schema: resolver(ConfigSettingValuesModelSchema) },
            'application/json': { schema: resolver(ConfigSettingValuesModelSchema) },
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
    validator('param', type({ configId: 'string.uuid', environmentId: 'string.uuid' })),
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
            'application/hal+json': { schema: resolver(type(SettingModelHaljsonSchema).array()) },
            'application/json': { schema: resolver(type(SettingModelSchema).array()) },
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
    validator('param', type({ configId: 'string.uuid' })),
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
            'application/hal+json': { schema: resolver(SettingModelHaljsonSchema) },
            'application/json': { schema: resolver(SettingModelSchema) },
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
    validator('param', type({ configId: 'string.uuid' })),
    validator('json', CreateSettingInitialValuesSchema),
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
            'application/hal+json': { schema: resolver(EnvironmentModelHaljsonSchema) },
            'application/json': { schema: resolver(EnvironmentModelSchema) },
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
    validator('param', type({ environmentId: 'string.uuid' })),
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
            'application/hal+json': { schema: resolver(EnvironmentModelHaljsonSchema) },
            'application/json': { schema: resolver(EnvironmentModelSchema) },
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
    validator('param', type({ environmentId: 'string.uuid' })),
    validator('json', UpdateEnvironmentModelSchema),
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
    validator('param', type({ environmentId: 'string.uuid' })),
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
            'application/hal+json': { schema: resolver(IntegrationLinkModelSchema) },
            'application/json': { schema: resolver(IntegrationLinkModelSchema) },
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
      type({
        environmentId: 'string.uuid',
        settingId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        integrationLinkType: IntegrationLinkTypeSchema,
        key: 'string',
      }),
    ),
    validator('json', AddOrUpdateIntegrationLinkModelSchema),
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
            'application/hal+json': { schema: resolver(DeleteIntegrationLinkModelSchema) },
            'application/json': { schema: resolver(DeleteIntegrationLinkModelSchema) },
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
      type({
        environmentId: 'string.uuid',
        settingId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        integrationLinkType: IntegrationLinkTypeSchema,
        key: 'string',
      }),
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
            'application/hal+json': { schema: resolver(SettingValueModelHaljsonSchema) },
            'application/json': { schema: resolver(SettingValueModelSchema) },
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
      type({
        environmentId: 'string.uuid',
        settingId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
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
            'application/hal+json': { schema: resolver(SettingValueModelHaljsonSchema) },
            'application/json': { schema: resolver(SettingValueModelSchema) },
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
      type({
        environmentId: 'string.uuid',
        settingId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('query', type({ 'reason?': 'string' })),
    validator('json', UpdateSettingValueModelSchema),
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
            'application/hal+json': { schema: resolver(SettingValueModelHaljsonSchema) },
            'application/json': { schema: resolver(SettingValueModelSchema) },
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
      type({
        environmentId: 'string.uuid',
        settingId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('query', type({ 'reason?': 'string' })),
    validator('json', JsonPatchSchema),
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
            'application/hal+json': { schema: resolver(IntegrationLinkDetailsModelSchema) },
            'application/json': { schema: resolver(IntegrationLinkDetailsModelSchema) },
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
    validator('param', type({ integrationLinkType: IntegrationLinkTypeSchema, key: 'string' })),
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
    validator('json', ConnectRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jira/environments/:environmentId/settings/:settingId/integrationLinks/:key',
    describeRoute({
      operationId: 'jira-add-or-update-integration-link',
      responses: {
        '200': {
          content: {
            'application/hal+json': { schema: resolver(IntegrationLinkModelSchema) },
            'application/json': { schema: resolver(IntegrationLinkModelSchema) },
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
      type({
        environmentId: 'string.uuid',
        settingId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        key: 'string',
      }),
    ),
    validator('json', AddOrUpdateJiraIntegrationLinkModelSchema),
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
            'application/hal+json': { schema: resolver(MeModelSchema) },
            'application/json': { schema: resolver(MeModelSchema) },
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
              schema: resolver(type(OrganizationModelHaljsonSchema).array()),
            },
            'application/json': { schema: resolver(type(OrganizationModelSchema).array()) },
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
            'application/hal+json': { schema: resolver(type(AuditLogItemModelSchema).array()) },
            'application/json': { schema: resolver(type(AuditLogItemModelSchema).array()) },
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
    validator('param', type({ organizationId: 'string.uuid' })),
    validator(
      'query',
      type({
        'productId?': 'string.uuid',
        'configId?': 'string.uuid',
        'environmentId?': 'string.uuid',
        'auditLogType?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(AuditLogTypeSchema).or('null'),
        ),
        'fromUtcDateTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'toUtcDateTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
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
            'application/hal+json': { schema: resolver(type(UserModelSchema).array()) },
            'application/json': { schema: resolver(type(UserModelSchema).array()) },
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
    validator('param', type({ organizationId: 'string.uuid' })),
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
    validator('param', type({ organizationId: 'string.uuid', userId: 'string' })),
    validator('json', AddUserToGroupRequestSchema),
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
    validator('param', type({ organizationId: 'string.uuid', userId: 'string' })),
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
            'application/hal+json': { schema: resolver(ProductModelHaljsonSchema) },
            'application/json': { schema: resolver(ProductModelSchema) },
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
    validator('param', type({ organizationId: 'string.uuid' })),
    validator('json', CreateProductRequestSchema),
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
            'application/hal+json': { schema: resolver(PermissionGroupModelHaljsonSchema) },
            'application/json': { schema: resolver(PermissionGroupModelSchema) },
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
      type({
        permissionGroupId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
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
            'application/hal+json': { schema: resolver(PermissionGroupModelHaljsonSchema) },
            'application/json': { schema: resolver(PermissionGroupModelSchema) },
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
      type({
        permissionGroupId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator('json', UpdatePermissionGroupRequestSchema),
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
      type({
        permissionGroupId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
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
            'application/hal+json': { schema: resolver(type(ProductModelHaljsonSchema).array()) },
            'application/json': { schema: resolver(type(ProductModelSchema).array()) },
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
            'application/hal+json': { schema: resolver(ProductModelHaljsonSchema) },
            'application/json': { schema: resolver(ProductModelSchema) },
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
    validator('param', type({ productId: 'string.uuid' })),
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
            'application/hal+json': { schema: resolver(ProductModelHaljsonSchema) },
            'application/json': { schema: resolver(ProductModelSchema) },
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
    validator('param', type({ productId: 'string.uuid' })),
    validator('json', UpdateProductRequestSchema),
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
    validator('param', type({ productId: 'string.uuid' })),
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
            'application/hal+json': { schema: resolver(type(AuditLogItemModelSchema).array()) },
            'application/json': { schema: resolver(type(AuditLogItemModelSchema).array()) },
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
    validator('param', type({ productId: 'string.uuid' })),
    validator(
      'query',
      type({
        'configId?': 'string.uuid',
        'environmentId?': 'string.uuid',
        'auditLogType?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(AuditLogTypeSchema).or('null'),
        ),
        'fromUtcDateTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'toUtcDateTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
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
            'application/hal+json': { schema: resolver(type(ConfigModelHaljsonSchema).array()) },
            'application/json': { schema: resolver(type(ConfigModelSchema).array()) },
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
    validator('param', type({ productId: 'string.uuid' })),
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
            'application/hal+json': { schema: resolver(ConfigModelHaljsonSchema) },
            'application/json': { schema: resolver(ConfigModelSchema) },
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
    validator('param', type({ productId: 'string.uuid' })),
    validator('json', CreateConfigRequestSchema),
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
              schema: resolver(type(EnvironmentModelHaljsonSchema).array()),
            },
            'application/json': { schema: resolver(type(EnvironmentModelSchema).array()) },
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
    validator('param', type({ productId: 'string.uuid' })),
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
            'application/hal+json': { schema: resolver(EnvironmentModelHaljsonSchema) },
            'application/json': { schema: resolver(EnvironmentModelSchema) },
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
    validator('param', type({ productId: 'string.uuid' })),
    validator('json', CreateEnvironmentModelSchema),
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
            'application/hal+json': { schema: resolver(type(MemberModelSchema).array()) },
            'application/json': { schema: resolver(type(MemberModelSchema).array()) },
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
    validator('param', type({ productId: 'string.uuid' })),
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
    validator('param', type({ productId: 'string.uuid' })),
    validator('json', InviteMembersRequestSchema),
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
    validator('param', type({ productId: 'string.uuid', userId: 'string' })),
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
              schema: resolver(type(PermissionGroupModelHaljsonSchema).array()),
            },
            'application/json': { schema: resolver(type(PermissionGroupModelSchema).array()) },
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
    validator('param', type({ productId: 'string.uuid' })),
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
            'application/hal+json': { schema: resolver(PermissionGroupModelHaljsonSchema) },
            'application/json': { schema: resolver(PermissionGroupModelSchema) },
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
    validator('param', type({ productId: 'string.uuid' })),
    validator('json', CreatePermissionGroupRequestSchema),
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
              schema: resolver(type(SegmentListModelHaljsonSchema).array()),
            },
            'application/json': { schema: resolver(type(SegmentListModelSchema).array()) },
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
    validator('param', type({ productId: 'string.uuid' })),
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
            'application/hal+json': { schema: resolver(SegmentModelHaljsonSchema) },
            'application/json': { schema: resolver(SegmentModelSchema) },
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
    validator('param', type({ productId: 'string.uuid' })),
    validator('json', CreateSegmentModelSchema),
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
            'application/hal+json': { schema: resolver(type(TagModelHaljsonSchema).array()) },
            'application/json': { schema: resolver(type(TagModelSchema).array()) },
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
    validator('param', type({ productId: 'string.uuid' })),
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
            'application/hal+json': { schema: resolver(TagModelHaljsonSchema) },
            'application/json': { schema: resolver(TagModelSchema) },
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
    validator('param', type({ productId: 'string.uuid' })),
    validator('json', CreateTagModelSchema),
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
            'application/hal+json': { schema: resolver(SegmentModelHaljsonSchema) },
            'application/json': { schema: resolver(SegmentModelSchema) },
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
    validator('param', type({ segmentId: 'string.uuid' })),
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
            'application/hal+json': { schema: resolver(SegmentModelHaljsonSchema) },
            'application/json': { schema: resolver(SegmentModelSchema) },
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
    validator('param', type({ segmentId: 'string.uuid' })),
    validator('json', UpdateSegmentModelSchema),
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
    validator('param', type({ segmentId: 'string.uuid' })),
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
            'application/hal+json': { schema: resolver(SettingModelHaljsonSchema) },
            'application/json': { schema: resolver(SettingModelSchema) },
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
      type({
        settingId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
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
      type({
        settingId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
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
            'application/hal+json': { schema: resolver(SettingModelHaljsonSchema) },
            'application/json': { schema: resolver(SettingModelSchema) },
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
      type({
        settingId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('json', JsonPatchSchema),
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
            'application/hal+json': { schema: resolver(SettingValueModelHaljsonSchema) },
            'application/json': { schema: resolver(SettingValueModelSchema) },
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
    validator('param', type({ settingKeyOrId: 'string' })),
    validator('header', type({ 'x-configcat-sdkkey?': 'string' })),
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
            'application/hal+json': { schema: resolver(SettingValueModelHaljsonSchema) },
            'application/json': { schema: resolver(SettingValueModelSchema) },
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
    validator('param', type({ settingKeyOrId: 'string' })),
    validator('query', type({ 'reason?': 'string' })),
    validator('header', type({ 'x-configcat-sdkkey?': 'string' })),
    validator('json', UpdateSettingValueModelSchema),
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
            'application/hal+json': { schema: resolver(SettingValueModelHaljsonSchema) },
            'application/json': { schema: resolver(SettingValueModelSchema) },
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
    validator('param', type({ settingKeyOrId: 'string' })),
    validator('query', type({ 'reason?': 'string' })),
    validator('header', type({ 'x-configcat-sdkkey?': 'string' })),
    validator('json', JsonPatchSchema),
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
            'application/hal+json': { schema: resolver(TagModelHaljsonSchema) },
            'application/json': { schema: resolver(TagModelSchema) },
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
      type({
        tagId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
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
            'application/hal+json': { schema: resolver(TagModelHaljsonSchema) },
            'application/json': { schema: resolver(TagModelSchema) },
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
      type({
        tagId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator('json', UpdateTagModelSchema),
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
      type({
        tagId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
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
            'application/hal+json': { schema: resolver(type(SettingModelHaljsonSchema).array()) },
            'application/json': { schema: resolver(type(SettingModelSchema).array()) },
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
      type({
        tagId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
