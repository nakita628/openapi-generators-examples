import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('param', v.object({ name: v.string() })),
    validator('query', v.partial(v.object({ pretty: v.string() }))),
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
    validator('param', v.object({ name: v.string() })),
    validator('query', v.partial(v.object({ pretty: v.string() }))),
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
