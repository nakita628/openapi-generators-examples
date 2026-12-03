import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  IoK8sApiDiscoveryV1EndpointSliceSchema,
  IoK8sApiDiscoveryV1EndpointSliceListSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
  IoK8sApimachineryPkgApisMetaV1PatchSchema,
  IoK8sApimachineryPkgApisMetaV1StatusSchema,
  IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
} from '../components'

export const apisHandler = new Hono()
  .get(
    '/apis/discovery.k8s.io/v1/',
    describeRoute({
      description: 'get available resources',
      operationId: 'getDiscoveryV1APIResources',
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
      tags: ['discovery_v1'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/discovery.k8s.io/v1/endpointslices',
    describeRoute({
      description: 'list or watch objects of kind EndpointSlice',
      operationId: 'listDiscoveryV1EndpointSliceForAllNamespaces',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiDiscoveryV1EndpointSliceListSchema) },
            'application/cbor-seq': {
              schema: resolver(IoK8sApiDiscoveryV1EndpointSliceListSchema),
            },
            'application/json': { schema: resolver(IoK8sApiDiscoveryV1EndpointSliceListSchema) },
            'application/json;stream=watch': {
              schema: resolver(IoK8sApiDiscoveryV1EndpointSliceListSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiDiscoveryV1EndpointSliceListSchema),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(IoK8sApiDiscoveryV1EndpointSliceListSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiDiscoveryV1EndpointSliceListSchema) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['discovery_v1'],
    }),
    validator(
      'query',
      z.object({
        allowWatchBookmarks: z.stringbool().exactOptional(),
        continue: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pretty: z.string().exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.stringbool().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/discovery.k8s.io/v1/namespaces/:namespace/endpointslices',
    describeRoute({
      description: 'list or watch objects of kind EndpointSlice',
      operationId: 'listDiscoveryV1NamespacedEndpointSlice',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiDiscoveryV1EndpointSliceListSchema) },
            'application/cbor-seq': {
              schema: resolver(IoK8sApiDiscoveryV1EndpointSliceListSchema),
            },
            'application/json': { schema: resolver(IoK8sApiDiscoveryV1EndpointSliceListSchema) },
            'application/json;stream=watch': {
              schema: resolver(IoK8sApiDiscoveryV1EndpointSliceListSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiDiscoveryV1EndpointSliceListSchema),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(IoK8sApiDiscoveryV1EndpointSliceListSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiDiscoveryV1EndpointSliceListSchema) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['discovery_v1'],
    }),
    validator('param', z.object({ namespace: z.string() })),
    validator(
      'query',
      z.object({
        pretty: z.string().exactOptional(),
        allowWatchBookmarks: z.stringbool().exactOptional(),
        continue: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.stringbool().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apis/discovery.k8s.io/v1/namespaces/:namespace/endpointslices',
    describeRoute({
      description: 'create an EndpointSlice',
      operationId: 'createDiscoveryV1NamespacedEndpointSlice',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiDiscoveryV1EndpointSliceSchema) },
            'application/json': { schema: resolver(IoK8sApiDiscoveryV1EndpointSliceSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiDiscoveryV1EndpointSliceSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiDiscoveryV1EndpointSliceSchema) },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiDiscoveryV1EndpointSliceSchema) },
            'application/json': { schema: resolver(IoK8sApiDiscoveryV1EndpointSliceSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiDiscoveryV1EndpointSliceSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiDiscoveryV1EndpointSliceSchema) },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiDiscoveryV1EndpointSliceSchema) },
            'application/json': { schema: resolver(IoK8sApiDiscoveryV1EndpointSliceSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiDiscoveryV1EndpointSliceSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiDiscoveryV1EndpointSliceSchema) },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['discovery_v1'],
    }),
    validator('param', z.object({ namespace: z.string() })),
    validator(
      'query',
      z.object({
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apis/discovery.k8s.io/v1/namespaces/:namespace/endpointslices',
    describeRoute({
      description: 'delete collection of EndpointSlice',
      operationId: 'deleteDiscoveryV1CollectionNamespacedEndpointSlice',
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
      tags: ['discovery_v1'],
    }),
    validator('param', z.object({ namespace: z.string() })),
    validator(
      'query',
      z.object({
        pretty: z.string().exactOptional(),
        continue: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        gracePeriodSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ignoreStoreReadErrorWithClusterBreakingPotential: z.stringbool().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        orphanDependents: z.stringbool().exactOptional(),
        propagationPolicy: z.string().exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.stringbool().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/discovery.k8s.io/v1/namespaces/:namespace/endpointslices/:name',
    describeRoute({
      description: 'read the specified EndpointSlice',
      operationId: 'readDiscoveryV1NamespacedEndpointSlice',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiDiscoveryV1EndpointSliceSchema) },
            'application/json': { schema: resolver(IoK8sApiDiscoveryV1EndpointSliceSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiDiscoveryV1EndpointSliceSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiDiscoveryV1EndpointSliceSchema) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['discovery_v1'],
    }),
    validator('param', z.object({ name: z.string(), namespace: z.string() })),
    validator('query', z.object({ pretty: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/discovery.k8s.io/v1/namespaces/:namespace/endpointslices/:name',
    describeRoute({
      description: 'replace the specified EndpointSlice',
      operationId: 'replaceDiscoveryV1NamespacedEndpointSlice',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiDiscoveryV1EndpointSliceSchema) },
            'application/json': { schema: resolver(IoK8sApiDiscoveryV1EndpointSliceSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiDiscoveryV1EndpointSliceSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiDiscoveryV1EndpointSliceSchema) },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiDiscoveryV1EndpointSliceSchema) },
            'application/json': { schema: resolver(IoK8sApiDiscoveryV1EndpointSliceSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiDiscoveryV1EndpointSliceSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiDiscoveryV1EndpointSliceSchema) },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['discovery_v1'],
    }),
    validator('param', z.object({ name: z.string(), namespace: z.string() })),
    validator(
      'query',
      z.object({
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apis/discovery.k8s.io/v1/namespaces/:namespace/endpointslices/:name',
    describeRoute({
      description: 'delete an EndpointSlice',
      operationId: 'deleteDiscoveryV1NamespacedEndpointSlice',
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
      tags: ['discovery_v1'],
    }),
    validator('param', z.object({ name: z.string(), namespace: z.string() })),
    validator(
      'query',
      z.object({
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        gracePeriodSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ignoreStoreReadErrorWithClusterBreakingPotential: z.stringbool().exactOptional(),
        orphanDependents: z.stringbool().exactOptional(),
        propagationPolicy: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/apis/discovery.k8s.io/v1/namespaces/:namespace/endpointslices/:name',
    describeRoute({
      description: 'partially update the specified EndpointSlice',
      operationId: 'patchDiscoveryV1NamespacedEndpointSlice',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiDiscoveryV1EndpointSliceSchema) },
            'application/json': { schema: resolver(IoK8sApiDiscoveryV1EndpointSliceSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiDiscoveryV1EndpointSliceSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiDiscoveryV1EndpointSliceSchema) },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiDiscoveryV1EndpointSliceSchema) },
            'application/json': { schema: resolver(IoK8sApiDiscoveryV1EndpointSliceSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiDiscoveryV1EndpointSliceSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiDiscoveryV1EndpointSliceSchema) },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['discovery_v1'],
    }),
    validator('param', z.object({ name: z.string(), namespace: z.string() })),
    validator(
      'query',
      z.object({
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
        force: z.stringbool().exactOptional(),
      }),
    ),
    validator('json', IoK8sApimachineryPkgApisMetaV1PatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/discovery.k8s.io/v1/watch/endpointslices',
    describeRoute({
      description:
        "watch individual changes to a list of EndpointSlice. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchDiscoveryV1EndpointSliceListForAllNamespaces',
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
      tags: ['discovery_v1'],
    }),
    validator(
      'query',
      z.object({
        allowWatchBookmarks: z.stringbool().exactOptional(),
        continue: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pretty: z.string().exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.stringbool().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/discovery.k8s.io/v1/watch/namespaces/:namespace/endpointslices',
    describeRoute({
      description:
        "watch individual changes to a list of EndpointSlice. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchDiscoveryV1NamespacedEndpointSliceList',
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
      tags: ['discovery_v1'],
    }),
    validator('param', z.object({ namespace: z.string() })),
    validator(
      'query',
      z.object({
        allowWatchBookmarks: z.stringbool().exactOptional(),
        continue: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pretty: z.string().exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.stringbool().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/discovery.k8s.io/v1/watch/namespaces/:namespace/endpointslices/:name',
    describeRoute({
      description:
        "watch changes to an object of kind EndpointSlice. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchDiscoveryV1NamespacedEndpointSlice',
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
      tags: ['discovery_v1'],
    }),
    validator('param', z.object({ name: z.string(), namespace: z.string() })),
    validator(
      'query',
      z.object({
        allowWatchBookmarks: z.stringbool().exactOptional(),
        continue: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pretty: z.string().exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.stringbool().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
