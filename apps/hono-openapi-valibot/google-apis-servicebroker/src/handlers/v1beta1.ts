import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  GoogleCloudServicebrokerV1beta1BindingSchema,
  GoogleCloudServicebrokerV1beta1BrokerSchema,
  GoogleCloudServicebrokerV1beta1CreateBindingResponseSchema,
  GoogleCloudServicebrokerV1beta1CreateServiceInstanceResponseSchema,
  GoogleCloudServicebrokerV1beta1DeleteBindingResponseSchema,
  GoogleCloudServicebrokerV1beta1GetBindingResponseSchema,
  GoogleCloudServicebrokerV1beta1ListBindingsResponseSchema,
  GoogleCloudServicebrokerV1beta1ListBrokersResponseSchema,
  GoogleCloudServicebrokerV1beta1ListCatalogResponseSchema,
  GoogleCloudServicebrokerV1beta1ListServiceInstancesResponseSchema,
  GoogleCloudServicebrokerV1beta1OperationSchema,
  GoogleCloudServicebrokerV1beta1ServiceInstanceSchema,
  GoogleCloudServicebrokerV1beta1UpdateServiceInstanceResponseSchema,
  GoogleIamV1PolicySchema,
  GoogleIamV1SetIamPolicyRequestSchema,
  GoogleIamV1TestIamPermissionsRequestSchema,
  GoogleIamV1TestIamPermissionsResponseSchema,
} from '../components'

export const v1beta1Handler = new Hono()
  .get(
    '/v1beta1/:name',
    describeRoute({
      description: 'GetBinding returns the binding information.',
      operationId: 'servicebroker.projects.brokers.v2.service_instances.service_bindings.get',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(GoogleCloudServicebrokerV1beta1GetBindingResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        callback: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
        access_token: v.optional(v.string()),
        key: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        quotaUser: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        planId: v.optional(v.string()),
        serviceId: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1beta1/:name',
    describeRoute({
      description:
        'Unbinds from a service instance.\nFor synchronous/asynchronous request details see CreateServiceInstance\nmethod.\nIf binding does not exist HTTP 410 status will be returned.',
      operationId: 'servicebroker.projects.brokers.v2.service_instances.service_bindings.delete',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(GoogleCloudServicebrokerV1beta1DeleteBindingResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        callback: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
        access_token: v.optional(v.string()),
        key: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        quotaUser: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        acceptsIncomplete: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        planId: v.optional(v.string()),
        serviceId: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1beta1/:name',
    describeRoute({
      description:
        'Updates an existing service instance.\nSee CreateServiceInstance for possible response codes.',
      operationId: 'servicebroker.projects.brokers.v2.service_instances.patch',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(GoogleCloudServicebrokerV1beta1UpdateServiceInstanceResponseSchema),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        callback: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
        access_token: v.optional(v.string()),
        key: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        quotaUser: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        acceptsIncomplete: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    validator('json', GoogleCloudServicebrokerV1beta1ServiceInstanceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/:name/last_operation',
    describeRoute({
      description:
        'Returns the state of the last operation for the binding.\nOnly last (or current) operation can be polled.',
      operationId:
        'servicebroker.projects.brokers.v2.service_instances.service_bindings.getLast_operation',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(GoogleCloudServicebrokerV1beta1OperationSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        callback: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
        access_token: v.optional(v.string()),
        key: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        quotaUser: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        operation: v.optional(v.string()),
        planId: v.optional(v.string()),
        serviceId: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/:parent/bindings',
    describeRoute({
      description: 'Lists all the bindings in the instance.',
      operationId: 'servicebroker.projects.brokers.instances.bindings.list',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(GoogleCloudServicebrokerV1beta1ListBindingsResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.object({
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        callback: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
        access_token: v.optional(v.string()),
        key: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        quotaUser: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/:parent/brokers',
    describeRoute({
      description: 'ListBrokers lists brokers.',
      operationId: 'servicebroker.projects.brokers.list',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(GoogleCloudServicebrokerV1beta1ListBrokersResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.object({
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        callback: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
        access_token: v.optional(v.string()),
        key: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        quotaUser: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta1/:parent/brokers',
    describeRoute({
      description: 'CreateBroker creates a Broker.',
      operationId: 'servicebroker.projects.brokers.create',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(GoogleCloudServicebrokerV1beta1BrokerSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.object({
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        callback: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
        access_token: v.optional(v.string()),
        key: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        quotaUser: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator('json', GoogleCloudServicebrokerV1beta1BrokerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/:parent/instances',
    describeRoute({
      description:
        'Lists all the instances in the brokers\nThis API is an extension and not part of the OSB spec.\nHence the path is a standard Google API URL.',
      operationId: 'servicebroker.projects.brokers.instances.list',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(GoogleCloudServicebrokerV1beta1ListServiceInstancesResponseSchema),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.object({
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        callback: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
        access_token: v.optional(v.string()),
        key: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        quotaUser: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1beta1/:parent/service_bindings/:binding_id',
    describeRoute({
      description:
        'CreateBinding generates a service binding to an existing service instance.\nSee ProviServiceInstance for async operation details.',
      operationId: 'servicebroker.projects.brokers.v2.service_instances.service_bindings.create',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(GoogleCloudServicebrokerV1beta1CreateBindingResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', v.object({ parent: v.string(), binding_id: v.string() })),
    validator(
      'query',
      v.object({
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        callback: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
        access_token: v.optional(v.string()),
        key: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        quotaUser: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        acceptsIncomplete: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    validator('json', GoogleCloudServicebrokerV1beta1BindingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/:parent/v2/catalog',
    describeRoute({
      description:
        'Lists all the Services registered with this broker for consumption for\ngiven service registry broker, which contains an set of services.\nNote, that Service producer API is separate from Broker API.',
      operationId: 'servicebroker.projects.brokers.v2.catalog.list',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(GoogleCloudServicebrokerV1beta1ListCatalogResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.object({
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        callback: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
        access_token: v.optional(v.string()),
        key: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        quotaUser: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1beta1/:parent/v2/service_instances/:instance_id',
    describeRoute({
      description:
        'Provisions a service instance.\nIf `request.accepts_incomplete` is false and Broker cannot execute request\nsynchronously HTTP 422 error will be returned along with\nFAILED_PRECONDITION status.\nIf `request.accepts_incomplete` is true and the Broker decides to execute\nresource asynchronously then HTTP 202 response code will be returned and a\nvalid polling operation in the response will be included.\nIf Broker executes the request synchronously and it succeeds HTTP 201\nresponse will be furnished.\nIf identical instance exists, then HTTP 200 response will be returned.\nIf an instance with identical ID but mismatching parameters exists, then\nHTTP 409 status code will be returned.',
      operationId: 'servicebroker.projects.brokers.v2.service_instances.create',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(GoogleCloudServicebrokerV1beta1CreateServiceInstanceResponseSchema),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', v.object({ parent: v.string(), instance_id: v.string() })),
    validator(
      'query',
      v.object({
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        callback: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
        access_token: v.optional(v.string()),
        key: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        quotaUser: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        acceptsIncomplete: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    validator('json', GoogleCloudServicebrokerV1beta1ServiceInstanceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/:resource:getIamPolicy',
    describeRoute({
      description:
        'Gets the access control policy for a resource.\nReturns an empty policy if the resource exists and does not have a policy\nset.',
      operationId: 'servicebroker.getIamPolicy',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(GoogleIamV1PolicySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['v1beta1'],
    }),
    validator('param', v.object({ resource: v.string() })),
    validator(
      'query',
      v.object({
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        callback: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
        access_token: v.optional(v.string()),
        key: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        quotaUser: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        'options.requestedPolicyVersion': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta1/:resource:setIamPolicy',
    describeRoute({
      description:
        'Sets the access control policy on the specified resource. Replaces any\nexisting policy.\n\nCan return Public Errors: NOT_FOUND, INVALID_ARGUMENT and PERMISSION_DENIED',
      operationId: 'servicebroker.setIamPolicy',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(GoogleIamV1PolicySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['v1beta1'],
    }),
    validator('param', v.object({ resource: v.string() })),
    validator(
      'query',
      v.object({
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        callback: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
        access_token: v.optional(v.string()),
        key: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        quotaUser: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator('json', GoogleIamV1SetIamPolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta1/:resource:testIamPermissions',
    describeRoute({
      description:
        'Returns permissions that a caller has on the specified resource.\nIf the resource does not exist, this will return an empty set of\npermissions, not a NOT_FOUND error.\n\nNote: This operation is designed to be used for building permission-aware\nUIs and command-line tools, not for authorization checking. This operation\nmay "fail open" without warning.',
      operationId: 'servicebroker.testIamPermissions',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(GoogleIamV1TestIamPermissionsResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['v1beta1'],
    }),
    validator('param', v.object({ resource: v.string() })),
    validator(
      'query',
      v.object({
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        callback: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
        access_token: v.optional(v.string()),
        key: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        quotaUser: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator('json', GoogleIamV1TestIamPermissionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
