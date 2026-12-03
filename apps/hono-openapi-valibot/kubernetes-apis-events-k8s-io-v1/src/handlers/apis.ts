import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  IoK8sApiEventsV1EventSchema,
  IoK8sApiEventsV1EventListSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
  IoK8sApimachineryPkgApisMetaV1PatchSchema,
  IoK8sApimachineryPkgApisMetaV1StatusSchema,
  IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
} from '../components'

export const apisHandler = new Hono()
  .get(
    '/apis/events.k8s.io/v1/',
    describeRoute({
      description: 'get available resources',
      operationId: 'getEventsV1APIResources',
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
      tags: ['events_v1'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/events.k8s.io/v1/events',
    describeRoute({
      description: 'list or watch objects of kind Event',
      operationId: 'listEventsV1EventForAllNamespaces',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiEventsV1EventListSchema) },
            'application/cbor-seq': { schema: resolver(IoK8sApiEventsV1EventListSchema) },
            'application/json': { schema: resolver(IoK8sApiEventsV1EventListSchema) },
            'application/json;stream=watch': { schema: resolver(IoK8sApiEventsV1EventListSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiEventsV1EventListSchema),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(IoK8sApiEventsV1EventListSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiEventsV1EventListSchema) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['events_v1'],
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
    '/apis/events.k8s.io/v1/namespaces/:namespace/events',
    describeRoute({
      description: 'list or watch objects of kind Event',
      operationId: 'listEventsV1NamespacedEvent',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiEventsV1EventListSchema) },
            'application/cbor-seq': { schema: resolver(IoK8sApiEventsV1EventListSchema) },
            'application/json': { schema: resolver(IoK8sApiEventsV1EventListSchema) },
            'application/json;stream=watch': { schema: resolver(IoK8sApiEventsV1EventListSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiEventsV1EventListSchema),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(IoK8sApiEventsV1EventListSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiEventsV1EventListSchema) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['events_v1'],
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
    '/apis/events.k8s.io/v1/namespaces/:namespace/events',
    describeRoute({
      description: 'create an Event',
      operationId: 'createEventsV1NamespacedEvent',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiEventsV1EventSchema) },
            'application/json': { schema: resolver(IoK8sApiEventsV1EventSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiEventsV1EventSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiEventsV1EventSchema) },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiEventsV1EventSchema) },
            'application/json': { schema: resolver(IoK8sApiEventsV1EventSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiEventsV1EventSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiEventsV1EventSchema) },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiEventsV1EventSchema) },
            'application/json': { schema: resolver(IoK8sApiEventsV1EventSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiEventsV1EventSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiEventsV1EventSchema) },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['events_v1'],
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
    '/apis/events.k8s.io/v1/namespaces/:namespace/events',
    describeRoute({
      description: 'delete collection of Event',
      operationId: 'deleteEventsV1CollectionNamespacedEvent',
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
      tags: ['events_v1'],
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
    '/apis/events.k8s.io/v1/namespaces/:namespace/events/:name',
    describeRoute({
      description: 'read the specified Event',
      operationId: 'readEventsV1NamespacedEvent',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiEventsV1EventSchema) },
            'application/json': { schema: resolver(IoK8sApiEventsV1EventSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiEventsV1EventSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiEventsV1EventSchema) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['events_v1'],
    }),
    validator('param', v.object({ name: v.string(), namespace: v.string() })),
    validator('query', v.partial(v.object({ pretty: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/events.k8s.io/v1/namespaces/:namespace/events/:name',
    describeRoute({
      description: 'replace the specified Event',
      operationId: 'replaceEventsV1NamespacedEvent',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiEventsV1EventSchema) },
            'application/json': { schema: resolver(IoK8sApiEventsV1EventSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiEventsV1EventSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiEventsV1EventSchema) },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiEventsV1EventSchema) },
            'application/json': { schema: resolver(IoK8sApiEventsV1EventSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiEventsV1EventSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiEventsV1EventSchema) },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['events_v1'],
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
    '/apis/events.k8s.io/v1/namespaces/:namespace/events/:name',
    describeRoute({
      description: 'delete an Event',
      operationId: 'deleteEventsV1NamespacedEvent',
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
      tags: ['events_v1'],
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
    '/apis/events.k8s.io/v1/namespaces/:namespace/events/:name',
    describeRoute({
      description: 'partially update the specified Event',
      operationId: 'patchEventsV1NamespacedEvent',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiEventsV1EventSchema) },
            'application/json': { schema: resolver(IoK8sApiEventsV1EventSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiEventsV1EventSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiEventsV1EventSchema) },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiEventsV1EventSchema) },
            'application/json': { schema: resolver(IoK8sApiEventsV1EventSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiEventsV1EventSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiEventsV1EventSchema) },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['events_v1'],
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
    '/apis/events.k8s.io/v1/watch/events',
    describeRoute({
      description:
        "watch individual changes to a list of Event. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchEventsV1EventListForAllNamespaces',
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
      tags: ['events_v1'],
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
    '/apis/events.k8s.io/v1/watch/namespaces/:namespace/events',
    describeRoute({
      description:
        "watch individual changes to a list of Event. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchEventsV1NamespacedEventList',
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
      tags: ['events_v1'],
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
    '/apis/events.k8s.io/v1/watch/namespaces/:namespace/events/:name',
    describeRoute({
      description:
        "watch changes to an object of kind Event. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchEventsV1NamespacedEvent',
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
      tags: ['events_v1'],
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
