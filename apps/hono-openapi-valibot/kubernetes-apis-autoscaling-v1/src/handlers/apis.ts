import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema,
  IoK8sApiAutoscalingV1HorizontalPodAutoscalerListSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
  IoK8sApimachineryPkgApisMetaV1PatchSchema,
  IoK8sApimachineryPkgApisMetaV1StatusSchema,
  IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
} from '../components'

export const apisHandler = new Hono()
  .get(
    '/apis/autoscaling/v1/',
    describeRoute({
      description: 'get available resources',
      operationId: 'getAutoscalingV1APIResources',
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
      tags: ['autoscaling_v1'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/autoscaling/v1/horizontalpodautoscalers',
    describeRoute({
      description: 'list or watch objects of kind HorizontalPodAutoscaler',
      operationId: 'listAutoscalingV1HorizontalPodAutoscalerForAllNamespaces',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerListSchema),
            },
            'application/cbor-seq': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerListSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerListSchema),
            },
            'application/json;stream=watch': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerListSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerListSchema),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerListSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerListSchema),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['autoscaling_v1'],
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
    '/apis/autoscaling/v1/namespaces/:namespace/horizontalpodautoscalers',
    describeRoute({
      description: 'list or watch objects of kind HorizontalPodAutoscaler',
      operationId: 'listAutoscalingV1NamespacedHorizontalPodAutoscaler',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerListSchema),
            },
            'application/cbor-seq': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerListSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerListSchema),
            },
            'application/json;stream=watch': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerListSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerListSchema),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerListSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerListSchema),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['autoscaling_v1'],
    }),
    validator('param', v.object({ namespace: v.string() })),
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
    '/apis/autoscaling/v1/namespaces/:namespace/horizontalpodautoscalers',
    describeRoute({
      description: 'create a HorizontalPodAutoscaler',
      operationId: 'createAutoscalingV1NamespacedHorizontalPodAutoscaler',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['autoscaling_v1'],
    }),
    validator('param', v.object({ namespace: v.string() })),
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
    '/apis/autoscaling/v1/namespaces/:namespace/horizontalpodautoscalers',
    describeRoute({
      description: 'delete collection of HorizontalPodAutoscaler',
      operationId: 'deleteAutoscalingV1CollectionNamespacedHorizontalPodAutoscaler',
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
      tags: ['autoscaling_v1'],
    }),
    validator('param', v.object({ namespace: v.string() })),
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
    '/apis/autoscaling/v1/namespaces/:namespace/horizontalpodautoscalers/:name',
    describeRoute({
      description: 'read the specified HorizontalPodAutoscaler',
      operationId: 'readAutoscalingV1NamespacedHorizontalPodAutoscaler',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['autoscaling_v1'],
    }),
    validator('param', v.object({ name: v.string(), namespace: v.string() })),
    validator('query', v.partial(v.object({ pretty: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/autoscaling/v1/namespaces/:namespace/horizontalpodautoscalers/:name',
    describeRoute({
      description: 'replace the specified HorizontalPodAutoscaler',
      operationId: 'replaceAutoscalingV1NamespacedHorizontalPodAutoscaler',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['autoscaling_v1'],
    }),
    validator('param', v.object({ name: v.string(), namespace: v.string() })),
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
    '/apis/autoscaling/v1/namespaces/:namespace/horizontalpodautoscalers/:name',
    describeRoute({
      description: 'delete a HorizontalPodAutoscaler',
      operationId: 'deleteAutoscalingV1NamespacedHorizontalPodAutoscaler',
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
      tags: ['autoscaling_v1'],
    }),
    validator('param', v.object({ name: v.string(), namespace: v.string() })),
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
    '/apis/autoscaling/v1/namespaces/:namespace/horizontalpodautoscalers/:name',
    describeRoute({
      description: 'partially update the specified HorizontalPodAutoscaler',
      operationId: 'patchAutoscalingV1NamespacedHorizontalPodAutoscaler',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['autoscaling_v1'],
    }),
    validator('param', v.object({ name: v.string(), namespace: v.string() })),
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
    '/apis/autoscaling/v1/namespaces/:namespace/horizontalpodautoscalers/:name/status',
    describeRoute({
      description: 'read status of the specified HorizontalPodAutoscaler',
      operationId: 'readAutoscalingV1NamespacedHorizontalPodAutoscalerStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['autoscaling_v1'],
    }),
    validator('param', v.object({ name: v.string(), namespace: v.string() })),
    validator('query', v.partial(v.object({ pretty: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/autoscaling/v1/namespaces/:namespace/horizontalpodautoscalers/:name/status',
    describeRoute({
      description: 'replace status of the specified HorizontalPodAutoscaler',
      operationId: 'replaceAutoscalingV1NamespacedHorizontalPodAutoscalerStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['autoscaling_v1'],
    }),
    validator('param', v.object({ name: v.string(), namespace: v.string() })),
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
    '/apis/autoscaling/v1/namespaces/:namespace/horizontalpodautoscalers/:name/status',
    describeRoute({
      description: 'partially update status of the specified HorizontalPodAutoscaler',
      operationId: 'patchAutoscalingV1NamespacedHorizontalPodAutoscalerStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['autoscaling_v1'],
    }),
    validator('param', v.object({ name: v.string(), namespace: v.string() })),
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
    '/apis/autoscaling/v1/watch/horizontalpodautoscalers',
    describeRoute({
      description:
        "watch individual changes to a list of HorizontalPodAutoscaler. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchAutoscalingV1HorizontalPodAutoscalerListForAllNamespaces',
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
      tags: ['autoscaling_v1'],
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
    '/apis/autoscaling/v1/watch/namespaces/:namespace/horizontalpodautoscalers',
    describeRoute({
      description:
        "watch individual changes to a list of HorizontalPodAutoscaler. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchAutoscalingV1NamespacedHorizontalPodAutoscalerList',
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
      tags: ['autoscaling_v1'],
    }),
    validator('param', v.object({ namespace: v.string() })),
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
    '/apis/autoscaling/v1/watch/namespaces/:namespace/horizontalpodautoscalers/:name',
    describeRoute({
      description:
        "watch changes to an object of kind HorizontalPodAutoscaler. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchAutoscalingV1NamespacedHorizontalPodAutoscaler',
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
      tags: ['autoscaling_v1'],
    }),
    validator('param', v.object({ name: v.string(), namespace: v.string() })),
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
