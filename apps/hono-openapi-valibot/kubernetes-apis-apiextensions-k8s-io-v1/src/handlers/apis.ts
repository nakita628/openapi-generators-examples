import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema,
  IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionListSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
  IoK8sApimachineryPkgApisMetaV1PatchSchema,
  IoK8sApimachineryPkgApisMetaV1StatusSchema,
  IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
} from '../components'

export const apisHandler = new Hono()
  .get(
    '/apis/apiextensions.k8s.io/v1/',
    describeRoute({
      description: 'get available resources',
      operationId: 'getApiextensionsV1APIResources',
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
      tags: ['apiextensions_v1'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/apiextensions.k8s.io/v1/customresourcedefinitions',
    describeRoute({
      description: 'list or watch objects of kind CustomResourceDefinition',
      operationId: 'listApiextensionsV1CustomResourceDefinition',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionListSchema,
              ),
            },
            'application/cbor-seq': {
              schema: resolver(
                IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionListSchema,
              ),
            },
            'application/json': {
              schema: resolver(
                IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionListSchema,
              ),
            },
            'application/json;stream=watch': {
              schema: resolver(
                IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionListSchema,
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionListSchema,
              ),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(
                IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionListSchema,
              ),
            },
            'application/yaml': {
              schema: resolver(
                IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionListSchema,
              ),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apiextensions_v1'],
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
    '/apis/apiextensions.k8s.io/v1/customresourcedefinitions',
    describeRoute({
      description: 'create a CustomResourceDefinition',
      operationId: 'createApiextensionsV1CustomResourceDefinition',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema,
              ),
            },
            'application/json': {
              schema: resolver(
                IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema,
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema,
              ),
            },
            'application/yaml': {
              schema: resolver(
                IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema,
              ),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(
                IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema,
              ),
            },
            'application/json': {
              schema: resolver(
                IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema,
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema,
              ),
            },
            'application/yaml': {
              schema: resolver(
                IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema,
              ),
            },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(
                IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema,
              ),
            },
            'application/json': {
              schema: resolver(
                IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema,
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema,
              ),
            },
            'application/yaml': {
              schema: resolver(
                IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema,
              ),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apiextensions_v1'],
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
    '/apis/apiextensions.k8s.io/v1/customresourcedefinitions',
    describeRoute({
      description: 'delete collection of CustomResourceDefinition',
      operationId: 'deleteApiextensionsV1CollectionCustomResourceDefinition',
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
      tags: ['apiextensions_v1'],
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
    '/apis/apiextensions.k8s.io/v1/customresourcedefinitions/:name',
    describeRoute({
      description: 'read the specified CustomResourceDefinition',
      operationId: 'readApiextensionsV1CustomResourceDefinition',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema,
              ),
            },
            'application/json': {
              schema: resolver(
                IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema,
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema,
              ),
            },
            'application/yaml': {
              schema: resolver(
                IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema,
              ),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apiextensions_v1'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator('query', v.partial(v.object({ pretty: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/apiextensions.k8s.io/v1/customresourcedefinitions/:name',
    describeRoute({
      description: 'replace the specified CustomResourceDefinition',
      operationId: 'replaceApiextensionsV1CustomResourceDefinition',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema,
              ),
            },
            'application/json': {
              schema: resolver(
                IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema,
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema,
              ),
            },
            'application/yaml': {
              schema: resolver(
                IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema,
              ),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(
                IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema,
              ),
            },
            'application/json': {
              schema: resolver(
                IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema,
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema,
              ),
            },
            'application/yaml': {
              schema: resolver(
                IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema,
              ),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apiextensions_v1'],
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
    '/apis/apiextensions.k8s.io/v1/customresourcedefinitions/:name',
    describeRoute({
      description: 'delete a CustomResourceDefinition',
      operationId: 'deleteApiextensionsV1CustomResourceDefinition',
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
      tags: ['apiextensions_v1'],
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
    '/apis/apiextensions.k8s.io/v1/customresourcedefinitions/:name',
    describeRoute({
      description: 'partially update the specified CustomResourceDefinition',
      operationId: 'patchApiextensionsV1CustomResourceDefinition',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema,
              ),
            },
            'application/json': {
              schema: resolver(
                IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema,
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema,
              ),
            },
            'application/yaml': {
              schema: resolver(
                IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema,
              ),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(
                IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema,
              ),
            },
            'application/json': {
              schema: resolver(
                IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema,
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema,
              ),
            },
            'application/yaml': {
              schema: resolver(
                IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema,
              ),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apiextensions_v1'],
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
    '/apis/apiextensions.k8s.io/v1/customresourcedefinitions/:name/status',
    describeRoute({
      description: 'read status of the specified CustomResourceDefinition',
      operationId: 'readApiextensionsV1CustomResourceDefinitionStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema,
              ),
            },
            'application/json': {
              schema: resolver(
                IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema,
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema,
              ),
            },
            'application/yaml': {
              schema: resolver(
                IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema,
              ),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apiextensions_v1'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator('query', v.partial(v.object({ pretty: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/apiextensions.k8s.io/v1/customresourcedefinitions/:name/status',
    describeRoute({
      description: 'replace status of the specified CustomResourceDefinition',
      operationId: 'replaceApiextensionsV1CustomResourceDefinitionStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema,
              ),
            },
            'application/json': {
              schema: resolver(
                IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema,
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema,
              ),
            },
            'application/yaml': {
              schema: resolver(
                IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema,
              ),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(
                IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema,
              ),
            },
            'application/json': {
              schema: resolver(
                IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema,
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema,
              ),
            },
            'application/yaml': {
              schema: resolver(
                IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema,
              ),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apiextensions_v1'],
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
    '/apis/apiextensions.k8s.io/v1/customresourcedefinitions/:name/status',
    describeRoute({
      description: 'partially update status of the specified CustomResourceDefinition',
      operationId: 'patchApiextensionsV1CustomResourceDefinitionStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema,
              ),
            },
            'application/json': {
              schema: resolver(
                IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema,
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema,
              ),
            },
            'application/yaml': {
              schema: resolver(
                IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema,
              ),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(
                IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema,
              ),
            },
            'application/json': {
              schema: resolver(
                IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema,
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema,
              ),
            },
            'application/yaml': {
              schema: resolver(
                IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema,
              ),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apiextensions_v1'],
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
    '/apis/apiextensions.k8s.io/v1/watch/customresourcedefinitions',
    describeRoute({
      description:
        "watch individual changes to a list of CustomResourceDefinition. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchApiextensionsV1CustomResourceDefinitionList',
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
      tags: ['apiextensions_v1'],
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
    '/apis/apiextensions.k8s.io/v1/watch/customresourcedefinitions/:name',
    describeRoute({
      description:
        "watch changes to an object of kind CustomResourceDefinition. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchApiextensionsV1CustomResourceDefinition',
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
      tags: ['apiextensions_v1'],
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
