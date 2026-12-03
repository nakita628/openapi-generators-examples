import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'pretty?': 'string',
        'allowWatchBookmarks?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'continue?': 'string',
        'fieldSelector?': 'string',
        'labelSelector?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'resourceVersion?': 'string',
        'resourceVersionMatch?': 'string',
        'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'shardSelector?': 'string',
        'timeoutSeconds?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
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
      type({
        'pretty?': 'string',
        'dryRun?': 'string',
        'fieldManager?': 'string',
        'fieldValidation?': 'string',
      }),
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
      type({
        'pretty?': 'string',
        'continue?': 'string',
        'dryRun?': 'string',
        'fieldSelector?': 'string',
        'gracePeriodSeconds?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ignoreStoreReadErrorWithClusterBreakingPotential?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'labelSelector?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'orphanDependents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'propagationPolicy?': 'string',
        'resourceVersion?': 'string',
        'resourceVersionMatch?': 'string',
        'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'shardSelector?': 'string',
        'timeoutSeconds?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
    validator('param', type({ name: 'string' })),
    validator('query', type({ 'pretty?': 'string' })),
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
    validator('param', type({ name: 'string' })),
    validator(
      'query',
      type({
        'pretty?': 'string',
        'dryRun?': 'string',
        'fieldManager?': 'string',
        'fieldValidation?': 'string',
      }),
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
    validator('param', type({ name: 'string' })),
    validator(
      'query',
      type({
        'pretty?': 'string',
        'dryRun?': 'string',
        'gracePeriodSeconds?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ignoreStoreReadErrorWithClusterBreakingPotential?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'orphanDependents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'propagationPolicy?': 'string',
      }),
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
    validator('param', type({ name: 'string' })),
    validator(
      'query',
      type({
        'pretty?': 'string',
        'dryRun?': 'string',
        'fieldManager?': 'string',
        'fieldValidation?': 'string',
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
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
    validator('param', type({ name: 'string' })),
    validator('query', type({ 'pretty?': 'string' })),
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
    validator('param', type({ name: 'string' })),
    validator(
      'query',
      type({
        'pretty?': 'string',
        'dryRun?': 'string',
        'fieldManager?': 'string',
        'fieldValidation?': 'string',
      }),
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
    validator('param', type({ name: 'string' })),
    validator(
      'query',
      type({
        'pretty?': 'string',
        'dryRun?': 'string',
        'fieldManager?': 'string',
        'fieldValidation?': 'string',
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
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
      type({
        'allowWatchBookmarks?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'continue?': 'string',
        'fieldSelector?': 'string',
        'labelSelector?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pretty?': 'string',
        'resourceVersion?': 'string',
        'resourceVersionMatch?': 'string',
        'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'shardSelector?': 'string',
        'timeoutSeconds?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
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
    validator('param', type({ name: 'string' })),
    validator(
      'query',
      type({
        'allowWatchBookmarks?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'continue?': 'string',
        'fieldSelector?': 'string',
        'labelSelector?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pretty?': 'string',
        'resourceVersion?': 'string',
        'resourceVersionMatch?': 'string',
        'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'shardSelector?': 'string',
        'timeoutSeconds?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
