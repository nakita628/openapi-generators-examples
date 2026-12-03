import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
  IoK8sApimachineryPkgApisMetaV1PatchSchema,
  IoK8sApimachineryPkgApisMetaV1StatusSchema,
  IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
  IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema,
  IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceListSchema,
} from '../components'

export const apisHandler = new Hono()
  .get(
    '/apis/apiregistration.k8s.io/v1/',
    describeRoute({
      description: 'get available resources',
      operationId: 'getApiregistrationV1APIResources',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apiregistration_v1'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/apiregistration.k8s.io/v1/apiservices',
    describeRoute({
      description: 'list or watch objects of kind APIService',
      operationId: 'listApiregistrationV1APIService',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceListSchema),
            },
            'application/cbor-seq': {
              schema: resolver(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceListSchema),
            },
            'application/json': {
              schema: resolver(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceListSchema),
            },
            'application/json;stream=watch': {
              schema: resolver(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceListSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceListSchema),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceListSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceListSchema),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apiregistration_v1'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          pretty: v.string(),
          allowWatchBookmarks: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          continue: v.string(),
          fieldSelector: v.string(),
          labelSelector: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          resourceVersion: v.string(),
          resourceVersionMatch: v.string(),
          sendInitialEvents: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          shardSelector: v.string(),
          timeoutSeconds: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          watch: v.pipe(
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
    '/apis/apiregistration.k8s.io/v1/apiservices',
    describeRoute({
      description: 'create an APIService',
      operationId: 'createApiregistrationV1APIService',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema),
            },
            'application/json': {
              schema: resolver(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema),
            },
            'application/json': {
              schema: resolver(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema),
            },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema),
            },
            'application/json': {
              schema: resolver(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apiregistration_v1'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          pretty: v.string(),
          dryRun: v.string(),
          fieldManager: v.string(),
          fieldValidation: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apis/apiregistration.k8s.io/v1/apiservices',
    describeRoute({
      description: 'delete collection of APIService',
      operationId: 'deleteApiregistrationV1CollectionAPIService',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApimachineryPkgApisMetaV1StatusSchema) },
            'application/json': { schema: resolver(IoK8sApimachineryPkgApisMetaV1StatusSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1StatusSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApimachineryPkgApisMetaV1StatusSchema) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apiregistration_v1'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          pretty: v.string(),
          continue: v.string(),
          dryRun: v.string(),
          fieldSelector: v.string(),
          gracePeriodSeconds: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          ignoreStoreReadErrorWithClusterBreakingPotential: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          labelSelector: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          orphanDependents: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          propagationPolicy: v.string(),
          resourceVersion: v.string(),
          resourceVersionMatch: v.string(),
          sendInitialEvents: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          shardSelector: v.string(),
          timeoutSeconds: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/apiregistration.k8s.io/v1/apiservices/:name',
    describeRoute({
      description: 'read the specified APIService',
      operationId: 'readApiregistrationV1APIService',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema),
            },
            'application/json': {
              schema: resolver(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apiregistration_v1'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator('query', v.partial(v.object({ pretty: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/apiregistration.k8s.io/v1/apiservices/:name',
    describeRoute({
      description: 'replace the specified APIService',
      operationId: 'replaceApiregistrationV1APIService',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema),
            },
            'application/json': {
              schema: resolver(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema),
            },
            'application/json': {
              schema: resolver(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apiregistration_v1'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          pretty: v.string(),
          dryRun: v.string(),
          fieldManager: v.string(),
          fieldValidation: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apis/apiregistration.k8s.io/v1/apiservices/:name',
    describeRoute({
      description: 'delete an APIService',
      operationId: 'deleteApiregistrationV1APIService',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApimachineryPkgApisMetaV1StatusSchema) },
            'application/json': { schema: resolver(IoK8sApimachineryPkgApisMetaV1StatusSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1StatusSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApimachineryPkgApisMetaV1StatusSchema) },
          },
          description: 'OK',
        },
        '202': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApimachineryPkgApisMetaV1StatusSchema) },
            'application/json': { schema: resolver(IoK8sApimachineryPkgApisMetaV1StatusSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1StatusSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApimachineryPkgApisMetaV1StatusSchema) },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apiregistration_v1'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          pretty: v.string(),
          dryRun: v.string(),
          gracePeriodSeconds: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          ignoreStoreReadErrorWithClusterBreakingPotential: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          orphanDependents: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          propagationPolicy: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/apis/apiregistration.k8s.io/v1/apiservices/:name',
    describeRoute({
      description: 'partially update the specified APIService',
      operationId: 'patchApiregistrationV1APIService',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema),
            },
            'application/json': {
              schema: resolver(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema),
            },
            'application/json': {
              schema: resolver(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apiregistration_v1'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          pretty: v.string(),
          dryRun: v.string(),
          fieldManager: v.string(),
          fieldValidation: v.string(),
          force: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    validator('json', IoK8sApimachineryPkgApisMetaV1PatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/apiregistration.k8s.io/v1/apiservices/:name/status',
    describeRoute({
      description: 'read status of the specified APIService',
      operationId: 'readApiregistrationV1APIServiceStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema),
            },
            'application/json': {
              schema: resolver(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apiregistration_v1'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator('query', v.partial(v.object({ pretty: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/apiregistration.k8s.io/v1/apiservices/:name/status',
    describeRoute({
      description: 'replace status of the specified APIService',
      operationId: 'replaceApiregistrationV1APIServiceStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema),
            },
            'application/json': {
              schema: resolver(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema),
            },
            'application/json': {
              schema: resolver(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apiregistration_v1'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          pretty: v.string(),
          dryRun: v.string(),
          fieldManager: v.string(),
          fieldValidation: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/apis/apiregistration.k8s.io/v1/apiservices/:name/status',
    describeRoute({
      description: 'partially update status of the specified APIService',
      operationId: 'patchApiregistrationV1APIServiceStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema),
            },
            'application/json': {
              schema: resolver(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema),
            },
            'application/json': {
              schema: resolver(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apiregistration_v1'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          pretty: v.string(),
          dryRun: v.string(),
          fieldManager: v.string(),
          fieldValidation: v.string(),
          force: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    validator('json', IoK8sApimachineryPkgApisMetaV1PatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/apiregistration.k8s.io/v1/watch/apiservices',
    describeRoute({
      description:
        "watch individual changes to a list of APIService. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchApiregistrationV1APIServiceList',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/cbor-seq': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/json;stream=watch': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apiregistration_v1'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          allowWatchBookmarks: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          continue: v.string(),
          fieldSelector: v.string(),
          labelSelector: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pretty: v.string(),
          resourceVersion: v.string(),
          resourceVersionMatch: v.string(),
          sendInitialEvents: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          shardSelector: v.string(),
          timeoutSeconds: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          watch: v.pipe(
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
    '/apis/apiregistration.k8s.io/v1/watch/apiservices/:name',
    describeRoute({
      description:
        "watch changes to an object of kind APIService. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchApiregistrationV1APIService',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/cbor-seq': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/json;stream=watch': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apiregistration_v1'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          allowWatchBookmarks: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          continue: v.string(),
          fieldSelector: v.string(),
          labelSelector: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pretty: v.string(),
          resourceVersion: v.string(),
          resourceVersionMatch: v.string(),
          sendInitialEvents: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          shardSelector: v.string(),
          timeoutSeconds: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          watch: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
