import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  IoK8sApiSchedulingV1PriorityClassSchema,
  IoK8sApiSchedulingV1PriorityClassListSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
  IoK8sApimachineryPkgApisMetaV1PatchSchema,
  IoK8sApimachineryPkgApisMetaV1StatusSchema,
  IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
} from '../components'

export const apisHandler = new Hono()
  .get(
    '/apis/scheduling.k8s.io/v1/',
    describeRoute({
      description: 'get available resources',
      operationId: 'getSchedulingV1APIResources',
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
      tags: ['scheduling_v1'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/scheduling.k8s.io/v1/priorityclasses',
    describeRoute({
      description: 'list or watch objects of kind PriorityClass',
      operationId: 'listSchedulingV1PriorityClass',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiSchedulingV1PriorityClassListSchema) },
            'application/cbor-seq': {
              schema: resolver(IoK8sApiSchedulingV1PriorityClassListSchema),
            },
            'application/json': { schema: resolver(IoK8sApiSchedulingV1PriorityClassListSchema) },
            'application/json;stream=watch': {
              schema: resolver(IoK8sApiSchedulingV1PriorityClassListSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiSchedulingV1PriorityClassListSchema),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(IoK8sApiSchedulingV1PriorityClassListSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiSchedulingV1PriorityClassListSchema) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['scheduling_v1'],
    }),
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
    '/apis/scheduling.k8s.io/v1/priorityclasses',
    describeRoute({
      description: 'create a PriorityClass',
      operationId: 'createSchedulingV1PriorityClass',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiSchedulingV1PriorityClassSchema) },
            'application/json': { schema: resolver(IoK8sApiSchedulingV1PriorityClassSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiSchedulingV1PriorityClassSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiSchedulingV1PriorityClassSchema) },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiSchedulingV1PriorityClassSchema) },
            'application/json': { schema: resolver(IoK8sApiSchedulingV1PriorityClassSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiSchedulingV1PriorityClassSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiSchedulingV1PriorityClassSchema) },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiSchedulingV1PriorityClassSchema) },
            'application/json': { schema: resolver(IoK8sApiSchedulingV1PriorityClassSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiSchedulingV1PriorityClassSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiSchedulingV1PriorityClassSchema) },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['scheduling_v1'],
    }),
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
    '/apis/scheduling.k8s.io/v1/priorityclasses',
    describeRoute({
      description: 'delete collection of PriorityClass',
      operationId: 'deleteSchedulingV1CollectionPriorityClass',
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
      tags: ['scheduling_v1'],
    }),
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
    '/apis/scheduling.k8s.io/v1/priorityclasses/:name',
    describeRoute({
      description: 'read the specified PriorityClass',
      operationId: 'readSchedulingV1PriorityClass',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiSchedulingV1PriorityClassSchema) },
            'application/json': { schema: resolver(IoK8sApiSchedulingV1PriorityClassSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiSchedulingV1PriorityClassSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiSchedulingV1PriorityClassSchema) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['scheduling_v1'],
    }),
    validator('param', z.object({ name: z.string() })),
    validator('query', z.object({ pretty: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/scheduling.k8s.io/v1/priorityclasses/:name',
    describeRoute({
      description: 'replace the specified PriorityClass',
      operationId: 'replaceSchedulingV1PriorityClass',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiSchedulingV1PriorityClassSchema) },
            'application/json': { schema: resolver(IoK8sApiSchedulingV1PriorityClassSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiSchedulingV1PriorityClassSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiSchedulingV1PriorityClassSchema) },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiSchedulingV1PriorityClassSchema) },
            'application/json': { schema: resolver(IoK8sApiSchedulingV1PriorityClassSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiSchedulingV1PriorityClassSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiSchedulingV1PriorityClassSchema) },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['scheduling_v1'],
    }),
    validator('param', z.object({ name: z.string() })),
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
    '/apis/scheduling.k8s.io/v1/priorityclasses/:name',
    describeRoute({
      description: 'delete a PriorityClass',
      operationId: 'deleteSchedulingV1PriorityClass',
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
      tags: ['scheduling_v1'],
    }),
    validator('param', z.object({ name: z.string() })),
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
    '/apis/scheduling.k8s.io/v1/priorityclasses/:name',
    describeRoute({
      description: 'partially update the specified PriorityClass',
      operationId: 'patchSchedulingV1PriorityClass',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiSchedulingV1PriorityClassSchema) },
            'application/json': { schema: resolver(IoK8sApiSchedulingV1PriorityClassSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiSchedulingV1PriorityClassSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiSchedulingV1PriorityClassSchema) },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiSchedulingV1PriorityClassSchema) },
            'application/json': { schema: resolver(IoK8sApiSchedulingV1PriorityClassSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiSchedulingV1PriorityClassSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiSchedulingV1PriorityClassSchema) },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['scheduling_v1'],
    }),
    validator('param', z.object({ name: z.string() })),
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
    '/apis/scheduling.k8s.io/v1/watch/priorityclasses',
    describeRoute({
      description:
        "watch individual changes to a list of PriorityClass. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchSchedulingV1PriorityClassList',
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
      tags: ['scheduling_v1'],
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
    '/apis/scheduling.k8s.io/v1/watch/priorityclasses/:name',
    describeRoute({
      description:
        "watch changes to an object of kind PriorityClass. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchSchedulingV1PriorityClass',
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
      tags: ['scheduling_v1'],
    }),
    validator('param', z.object({ name: z.string() })),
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
