import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  IoK8sApiFlowcontrolV1FlowSchemaSchema,
  IoK8sApiFlowcontrolV1FlowSchemaListSchema,
  IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema,
  IoK8sApiFlowcontrolV1PriorityLevelConfigurationListSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
  IoK8sApimachineryPkgApisMetaV1PatchSchema,
  IoK8sApimachineryPkgApisMetaV1StatusSchema,
  IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
} from '../components'

export const apisHandler = new Hono()
  .get(
    '/apis/flowcontrol.apiserver.k8s.io/v1/',
    describeRoute({
      description: 'get available resources',
      operationId: 'getFlowcontrolApiserverV1APIResources',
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
      tags: ['flowcontrolApiserver_v1'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas',
    describeRoute({
      description: 'list or watch objects of kind FlowSchema',
      operationId: 'listFlowcontrolApiserverV1FlowSchema',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiFlowcontrolV1FlowSchemaListSchema) },
            'application/cbor-seq': { schema: resolver(IoK8sApiFlowcontrolV1FlowSchemaListSchema) },
            'application/json': { schema: resolver(IoK8sApiFlowcontrolV1FlowSchemaListSchema) },
            'application/json;stream=watch': {
              schema: resolver(IoK8sApiFlowcontrolV1FlowSchemaListSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiFlowcontrolV1FlowSchemaListSchema),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(IoK8sApiFlowcontrolV1FlowSchemaListSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiFlowcontrolV1FlowSchemaListSchema) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['flowcontrolApiserver_v1'],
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
    '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas',
    describeRoute({
      description: 'create a FlowSchema',
      operationId: 'createFlowcontrolApiserverV1FlowSchema',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiFlowcontrolV1FlowSchemaSchema) },
            'application/json': { schema: resolver(IoK8sApiFlowcontrolV1FlowSchemaSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiFlowcontrolV1FlowSchemaSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiFlowcontrolV1FlowSchemaSchema) },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiFlowcontrolV1FlowSchemaSchema) },
            'application/json': { schema: resolver(IoK8sApiFlowcontrolV1FlowSchemaSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiFlowcontrolV1FlowSchemaSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiFlowcontrolV1FlowSchemaSchema) },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiFlowcontrolV1FlowSchemaSchema) },
            'application/json': { schema: resolver(IoK8sApiFlowcontrolV1FlowSchemaSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiFlowcontrolV1FlowSchemaSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiFlowcontrolV1FlowSchemaSchema) },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['flowcontrolApiserver_v1'],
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
    '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas',
    describeRoute({
      description: 'delete collection of FlowSchema',
      operationId: 'deleteFlowcontrolApiserverV1CollectionFlowSchema',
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
      tags: ['flowcontrolApiserver_v1'],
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
    '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas/:name',
    describeRoute({
      description: 'read the specified FlowSchema',
      operationId: 'readFlowcontrolApiserverV1FlowSchema',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiFlowcontrolV1FlowSchemaSchema) },
            'application/json': { schema: resolver(IoK8sApiFlowcontrolV1FlowSchemaSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiFlowcontrolV1FlowSchemaSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiFlowcontrolV1FlowSchemaSchema) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['flowcontrolApiserver_v1'],
    }),
    validator('param', z.object({ name: z.string() })),
    validator('query', z.object({ pretty: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas/:name',
    describeRoute({
      description: 'replace the specified FlowSchema',
      operationId: 'replaceFlowcontrolApiserverV1FlowSchema',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiFlowcontrolV1FlowSchemaSchema) },
            'application/json': { schema: resolver(IoK8sApiFlowcontrolV1FlowSchemaSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiFlowcontrolV1FlowSchemaSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiFlowcontrolV1FlowSchemaSchema) },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiFlowcontrolV1FlowSchemaSchema) },
            'application/json': { schema: resolver(IoK8sApiFlowcontrolV1FlowSchemaSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiFlowcontrolV1FlowSchemaSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiFlowcontrolV1FlowSchemaSchema) },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['flowcontrolApiserver_v1'],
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
    '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas/:name',
    describeRoute({
      description: 'delete a FlowSchema',
      operationId: 'deleteFlowcontrolApiserverV1FlowSchema',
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
      tags: ['flowcontrolApiserver_v1'],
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
    '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas/:name',
    describeRoute({
      description: 'partially update the specified FlowSchema',
      operationId: 'patchFlowcontrolApiserverV1FlowSchema',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiFlowcontrolV1FlowSchemaSchema) },
            'application/json': { schema: resolver(IoK8sApiFlowcontrolV1FlowSchemaSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiFlowcontrolV1FlowSchemaSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiFlowcontrolV1FlowSchemaSchema) },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiFlowcontrolV1FlowSchemaSchema) },
            'application/json': { schema: resolver(IoK8sApiFlowcontrolV1FlowSchemaSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiFlowcontrolV1FlowSchemaSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiFlowcontrolV1FlowSchemaSchema) },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['flowcontrolApiserver_v1'],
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
    '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas/:name/status',
    describeRoute({
      description: 'read status of the specified FlowSchema',
      operationId: 'readFlowcontrolApiserverV1FlowSchemaStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiFlowcontrolV1FlowSchemaSchema) },
            'application/json': { schema: resolver(IoK8sApiFlowcontrolV1FlowSchemaSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiFlowcontrolV1FlowSchemaSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiFlowcontrolV1FlowSchemaSchema) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['flowcontrolApiserver_v1'],
    }),
    validator('param', z.object({ name: z.string() })),
    validator('query', z.object({ pretty: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas/:name/status',
    describeRoute({
      description: 'replace status of the specified FlowSchema',
      operationId: 'replaceFlowcontrolApiserverV1FlowSchemaStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiFlowcontrolV1FlowSchemaSchema) },
            'application/json': { schema: resolver(IoK8sApiFlowcontrolV1FlowSchemaSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiFlowcontrolV1FlowSchemaSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiFlowcontrolV1FlowSchemaSchema) },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiFlowcontrolV1FlowSchemaSchema) },
            'application/json': { schema: resolver(IoK8sApiFlowcontrolV1FlowSchemaSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiFlowcontrolV1FlowSchemaSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiFlowcontrolV1FlowSchemaSchema) },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['flowcontrolApiserver_v1'],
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
    '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas/:name/status',
    describeRoute({
      description: 'partially update status of the specified FlowSchema',
      operationId: 'patchFlowcontrolApiserverV1FlowSchemaStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiFlowcontrolV1FlowSchemaSchema) },
            'application/json': { schema: resolver(IoK8sApiFlowcontrolV1FlowSchemaSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiFlowcontrolV1FlowSchemaSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiFlowcontrolV1FlowSchemaSchema) },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiFlowcontrolV1FlowSchemaSchema) },
            'application/json': { schema: resolver(IoK8sApiFlowcontrolV1FlowSchemaSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiFlowcontrolV1FlowSchemaSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiFlowcontrolV1FlowSchemaSchema) },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['flowcontrolApiserver_v1'],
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
    '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations',
    describeRoute({
      description: 'list or watch objects of kind PriorityLevelConfiguration',
      operationId: 'listFlowcontrolApiserverV1PriorityLevelConfiguration',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiFlowcontrolV1PriorityLevelConfigurationListSchema),
            },
            'application/cbor-seq': {
              schema: resolver(IoK8sApiFlowcontrolV1PriorityLevelConfigurationListSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiFlowcontrolV1PriorityLevelConfigurationListSchema),
            },
            'application/json;stream=watch': {
              schema: resolver(IoK8sApiFlowcontrolV1PriorityLevelConfigurationListSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiFlowcontrolV1PriorityLevelConfigurationListSchema),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(IoK8sApiFlowcontrolV1PriorityLevelConfigurationListSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiFlowcontrolV1PriorityLevelConfigurationListSchema),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['flowcontrolApiserver_v1'],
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
    '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations',
    describeRoute({
      description: 'create a PriorityLevelConfiguration',
      operationId: 'createFlowcontrolApiserverV1PriorityLevelConfiguration',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
            },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['flowcontrolApiserver_v1'],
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
    '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations',
    describeRoute({
      description: 'delete collection of PriorityLevelConfiguration',
      operationId: 'deleteFlowcontrolApiserverV1CollectionPriorityLevelConfiguration',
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
      tags: ['flowcontrolApiserver_v1'],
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
    '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations/:name',
    describeRoute({
      description: 'read the specified PriorityLevelConfiguration',
      operationId: 'readFlowcontrolApiserverV1PriorityLevelConfiguration',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['flowcontrolApiserver_v1'],
    }),
    validator('param', z.object({ name: z.string() })),
    validator('query', z.object({ pretty: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations/:name',
    describeRoute({
      description: 'replace the specified PriorityLevelConfiguration',
      operationId: 'replaceFlowcontrolApiserverV1PriorityLevelConfiguration',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['flowcontrolApiserver_v1'],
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
    '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations/:name',
    describeRoute({
      description: 'delete a PriorityLevelConfiguration',
      operationId: 'deleteFlowcontrolApiserverV1PriorityLevelConfiguration',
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
      tags: ['flowcontrolApiserver_v1'],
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
    '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations/:name',
    describeRoute({
      description: 'partially update the specified PriorityLevelConfiguration',
      operationId: 'patchFlowcontrolApiserverV1PriorityLevelConfiguration',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['flowcontrolApiserver_v1'],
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
    '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations/:name/status',
    describeRoute({
      description: 'read status of the specified PriorityLevelConfiguration',
      operationId: 'readFlowcontrolApiserverV1PriorityLevelConfigurationStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['flowcontrolApiserver_v1'],
    }),
    validator('param', z.object({ name: z.string() })),
    validator('query', z.object({ pretty: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations/:name/status',
    describeRoute({
      description: 'replace status of the specified PriorityLevelConfiguration',
      operationId: 'replaceFlowcontrolApiserverV1PriorityLevelConfigurationStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['flowcontrolApiserver_v1'],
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
    '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations/:name/status',
    describeRoute({
      description: 'partially update status of the specified PriorityLevelConfiguration',
      operationId: 'patchFlowcontrolApiserverV1PriorityLevelConfigurationStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['flowcontrolApiserver_v1'],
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
    '/apis/flowcontrol.apiserver.k8s.io/v1/watch/flowschemas',
    describeRoute({
      description:
        "watch individual changes to a list of FlowSchema. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchFlowcontrolApiserverV1FlowSchemaList',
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
      tags: ['flowcontrolApiserver_v1'],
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
    '/apis/flowcontrol.apiserver.k8s.io/v1/watch/flowschemas/:name',
    describeRoute({
      description:
        "watch changes to an object of kind FlowSchema. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchFlowcontrolApiserverV1FlowSchema',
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
      tags: ['flowcontrolApiserver_v1'],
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
  .get(
    '/apis/flowcontrol.apiserver.k8s.io/v1/watch/prioritylevelconfigurations',
    describeRoute({
      description:
        "watch individual changes to a list of PriorityLevelConfiguration. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchFlowcontrolApiserverV1PriorityLevelConfigurationList',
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
      tags: ['flowcontrolApiserver_v1'],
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
    '/apis/flowcontrol.apiserver.k8s.io/v1/watch/prioritylevelconfigurations/:name',
    describeRoute({
      description:
        "watch changes to an object of kind PriorityLevelConfiguration. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchFlowcontrolApiserverV1PriorityLevelConfiguration',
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
      tags: ['flowcontrolApiserver_v1'],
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
