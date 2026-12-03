import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  IoK8sApiStoragemigrationV1StorageVersionMigrationSchema,
  IoK8sApiStoragemigrationV1StorageVersionMigrationListSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
  IoK8sApimachineryPkgApisMetaV1PatchSchema,
  IoK8sApimachineryPkgApisMetaV1StatusSchema,
  IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
} from '../components'

export const apisHandler = new Hono()
  .get(
    '/apis/storagemigration.k8s.io/v1/',
    describeRoute({
      description: 'get available resources',
      operationId: 'getStoragemigrationV1APIResources',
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
      tags: ['storagemigration_v1'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/storagemigration.k8s.io/v1/storageversionmigrations',
    describeRoute({
      description: 'list or watch objects of kind StorageVersionMigration',
      operationId: 'listStoragemigrationV1StorageVersionMigration',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiStoragemigrationV1StorageVersionMigrationListSchema),
            },
            'application/cbor-seq': {
              schema: resolver(IoK8sApiStoragemigrationV1StorageVersionMigrationListSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiStoragemigrationV1StorageVersionMigrationListSchema),
            },
            'application/json;stream=watch': {
              schema: resolver(IoK8sApiStoragemigrationV1StorageVersionMigrationListSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiStoragemigrationV1StorageVersionMigrationListSchema),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(IoK8sApiStoragemigrationV1StorageVersionMigrationListSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiStoragemigrationV1StorageVersionMigrationListSchema),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['storagemigration_v1'],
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
    '/apis/storagemigration.k8s.io/v1/storageversionmigrations',
    describeRoute({
      description: 'create a StorageVersionMigration',
      operationId: 'createStoragemigrationV1StorageVersionMigration',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
            },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['storagemigration_v1'],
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
    '/apis/storagemigration.k8s.io/v1/storageversionmigrations',
    describeRoute({
      description: 'delete collection of StorageVersionMigration',
      operationId: 'deleteStoragemigrationV1CollectionStorageVersionMigration',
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
      tags: ['storagemigration_v1'],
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
    '/apis/storagemigration.k8s.io/v1/storageversionmigrations/:name',
    describeRoute({
      description: 'read the specified StorageVersionMigration',
      operationId: 'readStoragemigrationV1StorageVersionMigration',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['storagemigration_v1'],
    }),
    validator('param', z.object({ name: z.string() })),
    validator('query', z.object({ pretty: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/storagemigration.k8s.io/v1/storageversionmigrations/:name',
    describeRoute({
      description: 'replace the specified StorageVersionMigration',
      operationId: 'replaceStoragemigrationV1StorageVersionMigration',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['storagemigration_v1'],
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
    '/apis/storagemigration.k8s.io/v1/storageversionmigrations/:name',
    describeRoute({
      description: 'delete a StorageVersionMigration',
      operationId: 'deleteStoragemigrationV1StorageVersionMigration',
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
      tags: ['storagemigration_v1'],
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
    '/apis/storagemigration.k8s.io/v1/storageversionmigrations/:name',
    describeRoute({
      description: 'partially update the specified StorageVersionMigration',
      operationId: 'patchStoragemigrationV1StorageVersionMigration',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['storagemigration_v1'],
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
    '/apis/storagemigration.k8s.io/v1/storageversionmigrations/:name/status',
    describeRoute({
      description: 'read status of the specified StorageVersionMigration',
      operationId: 'readStoragemigrationV1StorageVersionMigrationStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['storagemigration_v1'],
    }),
    validator('param', z.object({ name: z.string() })),
    validator('query', z.object({ pretty: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/storagemigration.k8s.io/v1/storageversionmigrations/:name/status',
    describeRoute({
      description: 'replace status of the specified StorageVersionMigration',
      operationId: 'replaceStoragemigrationV1StorageVersionMigrationStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['storagemigration_v1'],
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
  .patch(
    '/apis/storagemigration.k8s.io/v1/storageversionmigrations/:name/status',
    describeRoute({
      description: 'partially update status of the specified StorageVersionMigration',
      operationId: 'patchStoragemigrationV1StorageVersionMigrationStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['storagemigration_v1'],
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
    '/apis/storagemigration.k8s.io/v1/watch/storageversionmigrations',
    describeRoute({
      description:
        "watch individual changes to a list of StorageVersionMigration. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchStoragemigrationV1StorageVersionMigrationList',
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
      tags: ['storagemigration_v1'],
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
    '/apis/storagemigration.k8s.io/v1/watch/storageversionmigrations/:name',
    describeRoute({
      description:
        "watch changes to an object of kind StorageVersionMigration. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchStoragemigrationV1StorageVersionMigration',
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
      tags: ['storagemigration_v1'],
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
