import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicySchema,
  IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyBindingSchema,
  IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyBindingListSchema,
  IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyListSchema,
  IoK8sApiAdmissionregistrationV1MutatingWebhookConfigurationSchema,
  IoK8sApiAdmissionregistrationV1MutatingWebhookConfigurationListSchema,
  IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicySchema,
  IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyBindingSchema,
  IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyBindingListSchema,
  IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyListSchema,
  IoK8sApiAdmissionregistrationV1ValidatingWebhookConfigurationSchema,
  IoK8sApiAdmissionregistrationV1ValidatingWebhookConfigurationListSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
  IoK8sApimachineryPkgApisMetaV1PatchSchema,
  IoK8sApimachineryPkgApisMetaV1StatusSchema,
  IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const apisHandler = new Hono()
  .get(
    '/apis/admissionregistration.k8s.io/v1/',
    describeRoute({
      description: 'get available resources',
      operationId: 'getAdmissionregistrationV1APIResources',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema),
              ),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['admissionregistration_v1'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicies',
    describeRoute({
      description: 'list or watch objects of kind MutatingAdmissionPolicy',
      operationId: 'listAdmissionregistrationV1MutatingAdmissionPolicy',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyListSchema,
                ),
              ),
            },
            'application/cbor-seq': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyListSchema,
                ),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyListSchema,
                ),
              ),
            },
            'application/json;stream=watch': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyListSchema,
                ),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyListSchema,
                ),
              ),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyListSchema,
                ),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyListSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['admissionregistration_v1'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pretty: Type.Optional(Type.String()),
          allowWatchBookmarks: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          continue: Type.Optional(Type.String()),
          fieldSelector: Type.Optional(Type.String()),
          labelSelector: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          resourceVersion: Type.Optional(Type.String()),
          resourceVersionMatch: Type.Optional(Type.String()),
          sendInitialEvents: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          shardSelector: Type.Optional(Type.String()),
          timeoutSeconds: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          watch: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicies',
    describeRoute({
      description: 'create a MutatingAdmissionPolicy',
      operationId: 'createAdmissionregistrationV1MutatingAdmissionPolicy',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicySchema),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicySchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicySchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicySchema),
              ),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicySchema),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicySchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicySchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicySchema),
              ),
            },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicySchema),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicySchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicySchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicySchema),
              ),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['admissionregistration_v1'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pretty: Type.Optional(Type.String()),
          dryRun: Type.Optional(Type.String()),
          fieldManager: Type.Optional(Type.String()),
          fieldValidation: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicies',
    describeRoute({
      description: 'delete collection of MutatingAdmissionPolicy',
      operationId: 'deleteAdmissionregistrationV1CollectionMutatingAdmissionPolicy',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['admissionregistration_v1'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pretty: Type.Optional(Type.String()),
          continue: Type.Optional(Type.String()),
          dryRun: Type.Optional(Type.String()),
          fieldSelector: Type.Optional(Type.String()),
          gracePeriodSeconds: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          ignoreStoreReadErrorWithClusterBreakingPotential: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          labelSelector: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          orphanDependents: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          propagationPolicy: Type.Optional(Type.String()),
          resourceVersion: Type.Optional(Type.String()),
          resourceVersionMatch: Type.Optional(Type.String()),
          sendInitialEvents: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          shardSelector: Type.Optional(Type.String()),
          timeoutSeconds: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicies/:name',
    describeRoute({
      description: 'read the specified MutatingAdmissionPolicy',
      operationId: 'readAdmissionregistrationV1MutatingAdmissionPolicy',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicySchema),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicySchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicySchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicySchema),
              ),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['admissionregistration_v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ pretty: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicies/:name',
    describeRoute({
      description: 'replace the specified MutatingAdmissionPolicy',
      operationId: 'replaceAdmissionregistrationV1MutatingAdmissionPolicy',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicySchema),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicySchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicySchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicySchema),
              ),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicySchema),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicySchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicySchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicySchema),
              ),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['admissionregistration_v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pretty: Type.Optional(Type.String()),
          dryRun: Type.Optional(Type.String()),
          fieldManager: Type.Optional(Type.String()),
          fieldValidation: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicies/:name',
    describeRoute({
      description: 'delete a MutatingAdmissionPolicy',
      operationId: 'deleteAdmissionregistrationV1MutatingAdmissionPolicy',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
          },
          description: 'OK',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['admissionregistration_v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pretty: Type.Optional(Type.String()),
          dryRun: Type.Optional(Type.String()),
          gracePeriodSeconds: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          ignoreStoreReadErrorWithClusterBreakingPotential: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          orphanDependents: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          propagationPolicy: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicies/:name',
    describeRoute({
      description: 'partially update the specified MutatingAdmissionPolicy',
      operationId: 'patchAdmissionregistrationV1MutatingAdmissionPolicy',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicySchema),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicySchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicySchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicySchema),
              ),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicySchema),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicySchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicySchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicySchema),
              ),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['admissionregistration_v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pretty: Type.Optional(Type.String()),
          dryRun: Type.Optional(Type.String()),
          fieldManager: Type.Optional(Type.String()),
          fieldValidation: Type.Optional(Type.String()),
          force: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1PatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicybindings',
    describeRoute({
      description: 'list or watch objects of kind MutatingAdmissionPolicyBinding',
      operationId: 'listAdmissionregistrationV1MutatingAdmissionPolicyBinding',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyBindingListSchema,
                ),
              ),
            },
            'application/cbor-seq': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyBindingListSchema,
                ),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyBindingListSchema,
                ),
              ),
            },
            'application/json;stream=watch': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyBindingListSchema,
                ),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyBindingListSchema,
                ),
              ),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyBindingListSchema,
                ),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyBindingListSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['admissionregistration_v1'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pretty: Type.Optional(Type.String()),
          allowWatchBookmarks: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          continue: Type.Optional(Type.String()),
          fieldSelector: Type.Optional(Type.String()),
          labelSelector: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          resourceVersion: Type.Optional(Type.String()),
          resourceVersionMatch: Type.Optional(Type.String()),
          sendInitialEvents: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          shardSelector: Type.Optional(Type.String()),
          timeoutSeconds: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          watch: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicybindings',
    describeRoute({
      description: 'create a MutatingAdmissionPolicyBinding',
      operationId: 'createAdmissionregistrationV1MutatingAdmissionPolicyBinding',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyBindingSchema,
                ),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyBindingSchema,
                ),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyBindingSchema,
                ),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyBindingSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyBindingSchema,
                ),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyBindingSchema,
                ),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyBindingSchema,
                ),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyBindingSchema,
                ),
              ),
            },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyBindingSchema,
                ),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyBindingSchema,
                ),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyBindingSchema,
                ),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyBindingSchema,
                ),
              ),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['admissionregistration_v1'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pretty: Type.Optional(Type.String()),
          dryRun: Type.Optional(Type.String()),
          fieldManager: Type.Optional(Type.String()),
          fieldValidation: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicybindings',
    describeRoute({
      description: 'delete collection of MutatingAdmissionPolicyBinding',
      operationId: 'deleteAdmissionregistrationV1CollectionMutatingAdmissionPolicyBinding',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['admissionregistration_v1'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pretty: Type.Optional(Type.String()),
          continue: Type.Optional(Type.String()),
          dryRun: Type.Optional(Type.String()),
          fieldSelector: Type.Optional(Type.String()),
          gracePeriodSeconds: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          ignoreStoreReadErrorWithClusterBreakingPotential: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          labelSelector: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          orphanDependents: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          propagationPolicy: Type.Optional(Type.String()),
          resourceVersion: Type.Optional(Type.String()),
          resourceVersionMatch: Type.Optional(Type.String()),
          sendInitialEvents: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          shardSelector: Type.Optional(Type.String()),
          timeoutSeconds: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicybindings/:name',
    describeRoute({
      description: 'read the specified MutatingAdmissionPolicyBinding',
      operationId: 'readAdmissionregistrationV1MutatingAdmissionPolicyBinding',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyBindingSchema,
                ),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyBindingSchema,
                ),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyBindingSchema,
                ),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyBindingSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['admissionregistration_v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ pretty: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicybindings/:name',
    describeRoute({
      description: 'replace the specified MutatingAdmissionPolicyBinding',
      operationId: 'replaceAdmissionregistrationV1MutatingAdmissionPolicyBinding',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyBindingSchema,
                ),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyBindingSchema,
                ),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyBindingSchema,
                ),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyBindingSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyBindingSchema,
                ),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyBindingSchema,
                ),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyBindingSchema,
                ),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyBindingSchema,
                ),
              ),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['admissionregistration_v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pretty: Type.Optional(Type.String()),
          dryRun: Type.Optional(Type.String()),
          fieldManager: Type.Optional(Type.String()),
          fieldValidation: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicybindings/:name',
    describeRoute({
      description: 'delete a MutatingAdmissionPolicyBinding',
      operationId: 'deleteAdmissionregistrationV1MutatingAdmissionPolicyBinding',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
          },
          description: 'OK',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['admissionregistration_v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pretty: Type.Optional(Type.String()),
          dryRun: Type.Optional(Type.String()),
          gracePeriodSeconds: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          ignoreStoreReadErrorWithClusterBreakingPotential: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          orphanDependents: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          propagationPolicy: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicybindings/:name',
    describeRoute({
      description: 'partially update the specified MutatingAdmissionPolicyBinding',
      operationId: 'patchAdmissionregistrationV1MutatingAdmissionPolicyBinding',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyBindingSchema,
                ),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyBindingSchema,
                ),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyBindingSchema,
                ),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyBindingSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyBindingSchema,
                ),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyBindingSchema,
                ),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyBindingSchema,
                ),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyBindingSchema,
                ),
              ),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['admissionregistration_v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pretty: Type.Optional(Type.String()),
          dryRun: Type.Optional(Type.String()),
          fieldManager: Type.Optional(Type.String()),
          fieldValidation: Type.Optional(Type.String()),
          force: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1PatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/admissionregistration.k8s.io/v1/mutatingwebhookconfigurations',
    describeRoute({
      description: 'list or watch objects of kind MutatingWebhookConfiguration',
      operationId: 'listAdmissionregistrationV1MutatingWebhookConfiguration',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingWebhookConfigurationListSchema,
                ),
              ),
            },
            'application/cbor-seq': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingWebhookConfigurationListSchema,
                ),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingWebhookConfigurationListSchema,
                ),
              ),
            },
            'application/json;stream=watch': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingWebhookConfigurationListSchema,
                ),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingWebhookConfigurationListSchema,
                ),
              ),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingWebhookConfigurationListSchema,
                ),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingWebhookConfigurationListSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['admissionregistration_v1'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pretty: Type.Optional(Type.String()),
          allowWatchBookmarks: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          continue: Type.Optional(Type.String()),
          fieldSelector: Type.Optional(Type.String()),
          labelSelector: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          resourceVersion: Type.Optional(Type.String()),
          resourceVersionMatch: Type.Optional(Type.String()),
          sendInitialEvents: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          shardSelector: Type.Optional(Type.String()),
          timeoutSeconds: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          watch: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apis/admissionregistration.k8s.io/v1/mutatingwebhookconfigurations',
    describeRoute({
      description: 'create a MutatingWebhookConfiguration',
      operationId: 'createAdmissionregistrationV1MutatingWebhookConfiguration',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingWebhookConfigurationSchema,
                ),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingWebhookConfigurationSchema,
                ),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingWebhookConfigurationSchema,
                ),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingWebhookConfigurationSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingWebhookConfigurationSchema,
                ),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingWebhookConfigurationSchema,
                ),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingWebhookConfigurationSchema,
                ),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingWebhookConfigurationSchema,
                ),
              ),
            },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingWebhookConfigurationSchema,
                ),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingWebhookConfigurationSchema,
                ),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingWebhookConfigurationSchema,
                ),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingWebhookConfigurationSchema,
                ),
              ),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['admissionregistration_v1'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pretty: Type.Optional(Type.String()),
          dryRun: Type.Optional(Type.String()),
          fieldManager: Type.Optional(Type.String()),
          fieldValidation: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apis/admissionregistration.k8s.io/v1/mutatingwebhookconfigurations',
    describeRoute({
      description: 'delete collection of MutatingWebhookConfiguration',
      operationId: 'deleteAdmissionregistrationV1CollectionMutatingWebhookConfiguration',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['admissionregistration_v1'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pretty: Type.Optional(Type.String()),
          continue: Type.Optional(Type.String()),
          dryRun: Type.Optional(Type.String()),
          fieldSelector: Type.Optional(Type.String()),
          gracePeriodSeconds: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          ignoreStoreReadErrorWithClusterBreakingPotential: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          labelSelector: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          orphanDependents: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          propagationPolicy: Type.Optional(Type.String()),
          resourceVersion: Type.Optional(Type.String()),
          resourceVersionMatch: Type.Optional(Type.String()),
          sendInitialEvents: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          shardSelector: Type.Optional(Type.String()),
          timeoutSeconds: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/admissionregistration.k8s.io/v1/mutatingwebhookconfigurations/:name',
    describeRoute({
      description: 'read the specified MutatingWebhookConfiguration',
      operationId: 'readAdmissionregistrationV1MutatingWebhookConfiguration',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingWebhookConfigurationSchema,
                ),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingWebhookConfigurationSchema,
                ),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingWebhookConfigurationSchema,
                ),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingWebhookConfigurationSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['admissionregistration_v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ pretty: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/admissionregistration.k8s.io/v1/mutatingwebhookconfigurations/:name',
    describeRoute({
      description: 'replace the specified MutatingWebhookConfiguration',
      operationId: 'replaceAdmissionregistrationV1MutatingWebhookConfiguration',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingWebhookConfigurationSchema,
                ),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingWebhookConfigurationSchema,
                ),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingWebhookConfigurationSchema,
                ),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingWebhookConfigurationSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingWebhookConfigurationSchema,
                ),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingWebhookConfigurationSchema,
                ),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingWebhookConfigurationSchema,
                ),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingWebhookConfigurationSchema,
                ),
              ),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['admissionregistration_v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pretty: Type.Optional(Type.String()),
          dryRun: Type.Optional(Type.String()),
          fieldManager: Type.Optional(Type.String()),
          fieldValidation: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apis/admissionregistration.k8s.io/v1/mutatingwebhookconfigurations/:name',
    describeRoute({
      description: 'delete a MutatingWebhookConfiguration',
      operationId: 'deleteAdmissionregistrationV1MutatingWebhookConfiguration',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
          },
          description: 'OK',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['admissionregistration_v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pretty: Type.Optional(Type.String()),
          dryRun: Type.Optional(Type.String()),
          gracePeriodSeconds: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          ignoreStoreReadErrorWithClusterBreakingPotential: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          orphanDependents: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          propagationPolicy: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/apis/admissionregistration.k8s.io/v1/mutatingwebhookconfigurations/:name',
    describeRoute({
      description: 'partially update the specified MutatingWebhookConfiguration',
      operationId: 'patchAdmissionregistrationV1MutatingWebhookConfiguration',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingWebhookConfigurationSchema,
                ),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingWebhookConfigurationSchema,
                ),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingWebhookConfigurationSchema,
                ),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingWebhookConfigurationSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingWebhookConfigurationSchema,
                ),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingWebhookConfigurationSchema,
                ),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingWebhookConfigurationSchema,
                ),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1MutatingWebhookConfigurationSchema,
                ),
              ),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['admissionregistration_v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pretty: Type.Optional(Type.String()),
          dryRun: Type.Optional(Type.String()),
          fieldManager: Type.Optional(Type.String()),
          fieldValidation: Type.Optional(Type.String()),
          force: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1PatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicies',
    describeRoute({
      description: 'list or watch objects of kind ValidatingAdmissionPolicy',
      operationId: 'listAdmissionregistrationV1ValidatingAdmissionPolicy',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyListSchema,
                ),
              ),
            },
            'application/cbor-seq': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyListSchema,
                ),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyListSchema,
                ),
              ),
            },
            'application/json;stream=watch': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyListSchema,
                ),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyListSchema,
                ),
              ),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyListSchema,
                ),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyListSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['admissionregistration_v1'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pretty: Type.Optional(Type.String()),
          allowWatchBookmarks: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          continue: Type.Optional(Type.String()),
          fieldSelector: Type.Optional(Type.String()),
          labelSelector: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          resourceVersion: Type.Optional(Type.String()),
          resourceVersionMatch: Type.Optional(Type.String()),
          sendInitialEvents: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          shardSelector: Type.Optional(Type.String()),
          timeoutSeconds: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          watch: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicies',
    describeRoute({
      description: 'create a ValidatingAdmissionPolicy',
      operationId: 'createAdmissionregistrationV1ValidatingAdmissionPolicy',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicySchema),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicySchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicySchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicySchema),
              ),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicySchema),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicySchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicySchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicySchema),
              ),
            },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicySchema),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicySchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicySchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicySchema),
              ),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['admissionregistration_v1'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pretty: Type.Optional(Type.String()),
          dryRun: Type.Optional(Type.String()),
          fieldManager: Type.Optional(Type.String()),
          fieldValidation: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicies',
    describeRoute({
      description: 'delete collection of ValidatingAdmissionPolicy',
      operationId: 'deleteAdmissionregistrationV1CollectionValidatingAdmissionPolicy',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['admissionregistration_v1'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pretty: Type.Optional(Type.String()),
          continue: Type.Optional(Type.String()),
          dryRun: Type.Optional(Type.String()),
          fieldSelector: Type.Optional(Type.String()),
          gracePeriodSeconds: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          ignoreStoreReadErrorWithClusterBreakingPotential: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          labelSelector: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          orphanDependents: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          propagationPolicy: Type.Optional(Type.String()),
          resourceVersion: Type.Optional(Type.String()),
          resourceVersionMatch: Type.Optional(Type.String()),
          sendInitialEvents: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          shardSelector: Type.Optional(Type.String()),
          timeoutSeconds: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicies/:name',
    describeRoute({
      description: 'read the specified ValidatingAdmissionPolicy',
      operationId: 'readAdmissionregistrationV1ValidatingAdmissionPolicy',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicySchema),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicySchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicySchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicySchema),
              ),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['admissionregistration_v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ pretty: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicies/:name',
    describeRoute({
      description: 'replace the specified ValidatingAdmissionPolicy',
      operationId: 'replaceAdmissionregistrationV1ValidatingAdmissionPolicy',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicySchema),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicySchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicySchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicySchema),
              ),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicySchema),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicySchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicySchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicySchema),
              ),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['admissionregistration_v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pretty: Type.Optional(Type.String()),
          dryRun: Type.Optional(Type.String()),
          fieldManager: Type.Optional(Type.String()),
          fieldValidation: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicies/:name',
    describeRoute({
      description: 'delete a ValidatingAdmissionPolicy',
      operationId: 'deleteAdmissionregistrationV1ValidatingAdmissionPolicy',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
          },
          description: 'OK',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['admissionregistration_v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pretty: Type.Optional(Type.String()),
          dryRun: Type.Optional(Type.String()),
          gracePeriodSeconds: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          ignoreStoreReadErrorWithClusterBreakingPotential: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          orphanDependents: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          propagationPolicy: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicies/:name',
    describeRoute({
      description: 'partially update the specified ValidatingAdmissionPolicy',
      operationId: 'patchAdmissionregistrationV1ValidatingAdmissionPolicy',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicySchema),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicySchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicySchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicySchema),
              ),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicySchema),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicySchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicySchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicySchema),
              ),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['admissionregistration_v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pretty: Type.Optional(Type.String()),
          dryRun: Type.Optional(Type.String()),
          fieldManager: Type.Optional(Type.String()),
          fieldValidation: Type.Optional(Type.String()),
          force: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1PatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicies/:name/status',
    describeRoute({
      description: 'read status of the specified ValidatingAdmissionPolicy',
      operationId: 'readAdmissionregistrationV1ValidatingAdmissionPolicyStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicySchema),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicySchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicySchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicySchema),
              ),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['admissionregistration_v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ pretty: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicies/:name/status',
    describeRoute({
      description: 'replace status of the specified ValidatingAdmissionPolicy',
      operationId: 'replaceAdmissionregistrationV1ValidatingAdmissionPolicyStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicySchema),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicySchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicySchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicySchema),
              ),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicySchema),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicySchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicySchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicySchema),
              ),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['admissionregistration_v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pretty: Type.Optional(Type.String()),
          dryRun: Type.Optional(Type.String()),
          fieldManager: Type.Optional(Type.String()),
          fieldValidation: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicies/:name/status',
    describeRoute({
      description: 'partially update status of the specified ValidatingAdmissionPolicy',
      operationId: 'patchAdmissionregistrationV1ValidatingAdmissionPolicyStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicySchema),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicySchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicySchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicySchema),
              ),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicySchema),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicySchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicySchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicySchema),
              ),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['admissionregistration_v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pretty: Type.Optional(Type.String()),
          dryRun: Type.Optional(Type.String()),
          fieldManager: Type.Optional(Type.String()),
          fieldValidation: Type.Optional(Type.String()),
          force: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1PatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicybindings',
    describeRoute({
      description: 'list or watch objects of kind ValidatingAdmissionPolicyBinding',
      operationId: 'listAdmissionregistrationV1ValidatingAdmissionPolicyBinding',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyBindingListSchema,
                ),
              ),
            },
            'application/cbor-seq': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyBindingListSchema,
                ),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyBindingListSchema,
                ),
              ),
            },
            'application/json;stream=watch': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyBindingListSchema,
                ),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyBindingListSchema,
                ),
              ),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyBindingListSchema,
                ),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyBindingListSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['admissionregistration_v1'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pretty: Type.Optional(Type.String()),
          allowWatchBookmarks: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          continue: Type.Optional(Type.String()),
          fieldSelector: Type.Optional(Type.String()),
          labelSelector: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          resourceVersion: Type.Optional(Type.String()),
          resourceVersionMatch: Type.Optional(Type.String()),
          sendInitialEvents: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          shardSelector: Type.Optional(Type.String()),
          timeoutSeconds: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          watch: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicybindings',
    describeRoute({
      description: 'create a ValidatingAdmissionPolicyBinding',
      operationId: 'createAdmissionregistrationV1ValidatingAdmissionPolicyBinding',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyBindingSchema,
                ),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyBindingSchema,
                ),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyBindingSchema,
                ),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyBindingSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyBindingSchema,
                ),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyBindingSchema,
                ),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyBindingSchema,
                ),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyBindingSchema,
                ),
              ),
            },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyBindingSchema,
                ),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyBindingSchema,
                ),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyBindingSchema,
                ),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyBindingSchema,
                ),
              ),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['admissionregistration_v1'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pretty: Type.Optional(Type.String()),
          dryRun: Type.Optional(Type.String()),
          fieldManager: Type.Optional(Type.String()),
          fieldValidation: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicybindings',
    describeRoute({
      description: 'delete collection of ValidatingAdmissionPolicyBinding',
      operationId: 'deleteAdmissionregistrationV1CollectionValidatingAdmissionPolicyBinding',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['admissionregistration_v1'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pretty: Type.Optional(Type.String()),
          continue: Type.Optional(Type.String()),
          dryRun: Type.Optional(Type.String()),
          fieldSelector: Type.Optional(Type.String()),
          gracePeriodSeconds: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          ignoreStoreReadErrorWithClusterBreakingPotential: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          labelSelector: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          orphanDependents: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          propagationPolicy: Type.Optional(Type.String()),
          resourceVersion: Type.Optional(Type.String()),
          resourceVersionMatch: Type.Optional(Type.String()),
          sendInitialEvents: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          shardSelector: Type.Optional(Type.String()),
          timeoutSeconds: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicybindings/:name',
    describeRoute({
      description: 'read the specified ValidatingAdmissionPolicyBinding',
      operationId: 'readAdmissionregistrationV1ValidatingAdmissionPolicyBinding',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyBindingSchema,
                ),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyBindingSchema,
                ),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyBindingSchema,
                ),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyBindingSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['admissionregistration_v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ pretty: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicybindings/:name',
    describeRoute({
      description: 'replace the specified ValidatingAdmissionPolicyBinding',
      operationId: 'replaceAdmissionregistrationV1ValidatingAdmissionPolicyBinding',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyBindingSchema,
                ),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyBindingSchema,
                ),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyBindingSchema,
                ),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyBindingSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyBindingSchema,
                ),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyBindingSchema,
                ),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyBindingSchema,
                ),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyBindingSchema,
                ),
              ),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['admissionregistration_v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pretty: Type.Optional(Type.String()),
          dryRun: Type.Optional(Type.String()),
          fieldManager: Type.Optional(Type.String()),
          fieldValidation: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicybindings/:name',
    describeRoute({
      description: 'delete a ValidatingAdmissionPolicyBinding',
      operationId: 'deleteAdmissionregistrationV1ValidatingAdmissionPolicyBinding',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
          },
          description: 'OK',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['admissionregistration_v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pretty: Type.Optional(Type.String()),
          dryRun: Type.Optional(Type.String()),
          gracePeriodSeconds: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          ignoreStoreReadErrorWithClusterBreakingPotential: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          orphanDependents: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          propagationPolicy: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicybindings/:name',
    describeRoute({
      description: 'partially update the specified ValidatingAdmissionPolicyBinding',
      operationId: 'patchAdmissionregistrationV1ValidatingAdmissionPolicyBinding',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyBindingSchema,
                ),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyBindingSchema,
                ),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyBindingSchema,
                ),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyBindingSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyBindingSchema,
                ),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyBindingSchema,
                ),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyBindingSchema,
                ),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyBindingSchema,
                ),
              ),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['admissionregistration_v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pretty: Type.Optional(Type.String()),
          dryRun: Type.Optional(Type.String()),
          fieldManager: Type.Optional(Type.String()),
          fieldValidation: Type.Optional(Type.String()),
          force: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1PatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/admissionregistration.k8s.io/v1/validatingwebhookconfigurations',
    describeRoute({
      description: 'list or watch objects of kind ValidatingWebhookConfiguration',
      operationId: 'listAdmissionregistrationV1ValidatingWebhookConfiguration',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingWebhookConfigurationListSchema,
                ),
              ),
            },
            'application/cbor-seq': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingWebhookConfigurationListSchema,
                ),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingWebhookConfigurationListSchema,
                ),
              ),
            },
            'application/json;stream=watch': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingWebhookConfigurationListSchema,
                ),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingWebhookConfigurationListSchema,
                ),
              ),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingWebhookConfigurationListSchema,
                ),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingWebhookConfigurationListSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['admissionregistration_v1'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pretty: Type.Optional(Type.String()),
          allowWatchBookmarks: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          continue: Type.Optional(Type.String()),
          fieldSelector: Type.Optional(Type.String()),
          labelSelector: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          resourceVersion: Type.Optional(Type.String()),
          resourceVersionMatch: Type.Optional(Type.String()),
          sendInitialEvents: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          shardSelector: Type.Optional(Type.String()),
          timeoutSeconds: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          watch: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apis/admissionregistration.k8s.io/v1/validatingwebhookconfigurations',
    describeRoute({
      description: 'create a ValidatingWebhookConfiguration',
      operationId: 'createAdmissionregistrationV1ValidatingWebhookConfiguration',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingWebhookConfigurationSchema,
                ),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingWebhookConfigurationSchema,
                ),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingWebhookConfigurationSchema,
                ),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingWebhookConfigurationSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingWebhookConfigurationSchema,
                ),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingWebhookConfigurationSchema,
                ),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingWebhookConfigurationSchema,
                ),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingWebhookConfigurationSchema,
                ),
              ),
            },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingWebhookConfigurationSchema,
                ),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingWebhookConfigurationSchema,
                ),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingWebhookConfigurationSchema,
                ),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingWebhookConfigurationSchema,
                ),
              ),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['admissionregistration_v1'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pretty: Type.Optional(Type.String()),
          dryRun: Type.Optional(Type.String()),
          fieldManager: Type.Optional(Type.String()),
          fieldValidation: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apis/admissionregistration.k8s.io/v1/validatingwebhookconfigurations',
    describeRoute({
      description: 'delete collection of ValidatingWebhookConfiguration',
      operationId: 'deleteAdmissionregistrationV1CollectionValidatingWebhookConfiguration',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['admissionregistration_v1'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pretty: Type.Optional(Type.String()),
          continue: Type.Optional(Type.String()),
          dryRun: Type.Optional(Type.String()),
          fieldSelector: Type.Optional(Type.String()),
          gracePeriodSeconds: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          ignoreStoreReadErrorWithClusterBreakingPotential: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          labelSelector: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          orphanDependents: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          propagationPolicy: Type.Optional(Type.String()),
          resourceVersion: Type.Optional(Type.String()),
          resourceVersionMatch: Type.Optional(Type.String()),
          sendInitialEvents: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          shardSelector: Type.Optional(Type.String()),
          timeoutSeconds: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/admissionregistration.k8s.io/v1/validatingwebhookconfigurations/:name',
    describeRoute({
      description: 'read the specified ValidatingWebhookConfiguration',
      operationId: 'readAdmissionregistrationV1ValidatingWebhookConfiguration',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingWebhookConfigurationSchema,
                ),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingWebhookConfigurationSchema,
                ),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingWebhookConfigurationSchema,
                ),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingWebhookConfigurationSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['admissionregistration_v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ pretty: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/admissionregistration.k8s.io/v1/validatingwebhookconfigurations/:name',
    describeRoute({
      description: 'replace the specified ValidatingWebhookConfiguration',
      operationId: 'replaceAdmissionregistrationV1ValidatingWebhookConfiguration',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingWebhookConfigurationSchema,
                ),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingWebhookConfigurationSchema,
                ),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingWebhookConfigurationSchema,
                ),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingWebhookConfigurationSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingWebhookConfigurationSchema,
                ),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingWebhookConfigurationSchema,
                ),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingWebhookConfigurationSchema,
                ),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingWebhookConfigurationSchema,
                ),
              ),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['admissionregistration_v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pretty: Type.Optional(Type.String()),
          dryRun: Type.Optional(Type.String()),
          fieldManager: Type.Optional(Type.String()),
          fieldValidation: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apis/admissionregistration.k8s.io/v1/validatingwebhookconfigurations/:name',
    describeRoute({
      description: 'delete a ValidatingWebhookConfiguration',
      operationId: 'deleteAdmissionregistrationV1ValidatingWebhookConfiguration',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
          },
          description: 'OK',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['admissionregistration_v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pretty: Type.Optional(Type.String()),
          dryRun: Type.Optional(Type.String()),
          gracePeriodSeconds: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          ignoreStoreReadErrorWithClusterBreakingPotential: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          orphanDependents: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          propagationPolicy: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/apis/admissionregistration.k8s.io/v1/validatingwebhookconfigurations/:name',
    describeRoute({
      description: 'partially update the specified ValidatingWebhookConfiguration',
      operationId: 'patchAdmissionregistrationV1ValidatingWebhookConfiguration',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingWebhookConfigurationSchema,
                ),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingWebhookConfigurationSchema,
                ),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingWebhookConfigurationSchema,
                ),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingWebhookConfigurationSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingWebhookConfigurationSchema,
                ),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingWebhookConfigurationSchema,
                ),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingWebhookConfigurationSchema,
                ),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(
                  IoK8sApiAdmissionregistrationV1ValidatingWebhookConfigurationSchema,
                ),
              ),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['admissionregistration_v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pretty: Type.Optional(Type.String()),
          dryRun: Type.Optional(Type.String()),
          fieldManager: Type.Optional(Type.String()),
          fieldValidation: Type.Optional(Type.String()),
          force: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1PatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/admissionregistration.k8s.io/v1/watch/mutatingadmissionpolicies',
    describeRoute({
      description:
        "watch individual changes to a list of MutatingAdmissionPolicy. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchAdmissionregistrationV1MutatingAdmissionPolicyList',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/cbor-seq': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/json;stream=watch': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['admissionregistration_v1'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          allowWatchBookmarks: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          continue: Type.Optional(Type.String()),
          fieldSelector: Type.Optional(Type.String()),
          labelSelector: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pretty: Type.Optional(Type.String()),
          resourceVersion: Type.Optional(Type.String()),
          resourceVersionMatch: Type.Optional(Type.String()),
          sendInitialEvents: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          shardSelector: Type.Optional(Type.String()),
          timeoutSeconds: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          watch: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/admissionregistration.k8s.io/v1/watch/mutatingadmissionpolicies/:name',
    describeRoute({
      description:
        "watch changes to an object of kind MutatingAdmissionPolicy. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchAdmissionregistrationV1MutatingAdmissionPolicy',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/cbor-seq': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/json;stream=watch': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['admissionregistration_v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          allowWatchBookmarks: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          continue: Type.Optional(Type.String()),
          fieldSelector: Type.Optional(Type.String()),
          labelSelector: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pretty: Type.Optional(Type.String()),
          resourceVersion: Type.Optional(Type.String()),
          resourceVersionMatch: Type.Optional(Type.String()),
          sendInitialEvents: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          shardSelector: Type.Optional(Type.String()),
          timeoutSeconds: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          watch: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/admissionregistration.k8s.io/v1/watch/mutatingadmissionpolicybindings',
    describeRoute({
      description:
        "watch individual changes to a list of MutatingAdmissionPolicyBinding. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchAdmissionregistrationV1MutatingAdmissionPolicyBindingList',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/cbor-seq': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/json;stream=watch': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['admissionregistration_v1'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          allowWatchBookmarks: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          continue: Type.Optional(Type.String()),
          fieldSelector: Type.Optional(Type.String()),
          labelSelector: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pretty: Type.Optional(Type.String()),
          resourceVersion: Type.Optional(Type.String()),
          resourceVersionMatch: Type.Optional(Type.String()),
          sendInitialEvents: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          shardSelector: Type.Optional(Type.String()),
          timeoutSeconds: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          watch: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/admissionregistration.k8s.io/v1/watch/mutatingadmissionpolicybindings/:name',
    describeRoute({
      description:
        "watch changes to an object of kind MutatingAdmissionPolicyBinding. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchAdmissionregistrationV1MutatingAdmissionPolicyBinding',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/cbor-seq': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/json;stream=watch': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['admissionregistration_v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          allowWatchBookmarks: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          continue: Type.Optional(Type.String()),
          fieldSelector: Type.Optional(Type.String()),
          labelSelector: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pretty: Type.Optional(Type.String()),
          resourceVersion: Type.Optional(Type.String()),
          resourceVersionMatch: Type.Optional(Type.String()),
          sendInitialEvents: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          shardSelector: Type.Optional(Type.String()),
          timeoutSeconds: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          watch: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/admissionregistration.k8s.io/v1/watch/mutatingwebhookconfigurations',
    describeRoute({
      description:
        "watch individual changes to a list of MutatingWebhookConfiguration. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchAdmissionregistrationV1MutatingWebhookConfigurationList',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/cbor-seq': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/json;stream=watch': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['admissionregistration_v1'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          allowWatchBookmarks: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          continue: Type.Optional(Type.String()),
          fieldSelector: Type.Optional(Type.String()),
          labelSelector: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pretty: Type.Optional(Type.String()),
          resourceVersion: Type.Optional(Type.String()),
          resourceVersionMatch: Type.Optional(Type.String()),
          sendInitialEvents: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          shardSelector: Type.Optional(Type.String()),
          timeoutSeconds: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          watch: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/admissionregistration.k8s.io/v1/watch/mutatingwebhookconfigurations/:name',
    describeRoute({
      description:
        "watch changes to an object of kind MutatingWebhookConfiguration. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchAdmissionregistrationV1MutatingWebhookConfiguration',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/cbor-seq': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/json;stream=watch': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['admissionregistration_v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          allowWatchBookmarks: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          continue: Type.Optional(Type.String()),
          fieldSelector: Type.Optional(Type.String()),
          labelSelector: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pretty: Type.Optional(Type.String()),
          resourceVersion: Type.Optional(Type.String()),
          resourceVersionMatch: Type.Optional(Type.String()),
          sendInitialEvents: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          shardSelector: Type.Optional(Type.String()),
          timeoutSeconds: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          watch: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/admissionregistration.k8s.io/v1/watch/validatingadmissionpolicies',
    describeRoute({
      description:
        "watch individual changes to a list of ValidatingAdmissionPolicy. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchAdmissionregistrationV1ValidatingAdmissionPolicyList',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/cbor-seq': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/json;stream=watch': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['admissionregistration_v1'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          allowWatchBookmarks: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          continue: Type.Optional(Type.String()),
          fieldSelector: Type.Optional(Type.String()),
          labelSelector: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pretty: Type.Optional(Type.String()),
          resourceVersion: Type.Optional(Type.String()),
          resourceVersionMatch: Type.Optional(Type.String()),
          sendInitialEvents: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          shardSelector: Type.Optional(Type.String()),
          timeoutSeconds: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          watch: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/admissionregistration.k8s.io/v1/watch/validatingadmissionpolicies/:name',
    describeRoute({
      description:
        "watch changes to an object of kind ValidatingAdmissionPolicy. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchAdmissionregistrationV1ValidatingAdmissionPolicy',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/cbor-seq': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/json;stream=watch': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['admissionregistration_v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          allowWatchBookmarks: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          continue: Type.Optional(Type.String()),
          fieldSelector: Type.Optional(Type.String()),
          labelSelector: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pretty: Type.Optional(Type.String()),
          resourceVersion: Type.Optional(Type.String()),
          resourceVersionMatch: Type.Optional(Type.String()),
          sendInitialEvents: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          shardSelector: Type.Optional(Type.String()),
          timeoutSeconds: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          watch: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/admissionregistration.k8s.io/v1/watch/validatingadmissionpolicybindings',
    describeRoute({
      description:
        "watch individual changes to a list of ValidatingAdmissionPolicyBinding. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchAdmissionregistrationV1ValidatingAdmissionPolicyBindingList',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/cbor-seq': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/json;stream=watch': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['admissionregistration_v1'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          allowWatchBookmarks: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          continue: Type.Optional(Type.String()),
          fieldSelector: Type.Optional(Type.String()),
          labelSelector: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pretty: Type.Optional(Type.String()),
          resourceVersion: Type.Optional(Type.String()),
          resourceVersionMatch: Type.Optional(Type.String()),
          sendInitialEvents: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          shardSelector: Type.Optional(Type.String()),
          timeoutSeconds: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          watch: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/admissionregistration.k8s.io/v1/watch/validatingadmissionpolicybindings/:name',
    describeRoute({
      description:
        "watch changes to an object of kind ValidatingAdmissionPolicyBinding. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchAdmissionregistrationV1ValidatingAdmissionPolicyBinding',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/cbor-seq': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/json;stream=watch': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['admissionregistration_v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          allowWatchBookmarks: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          continue: Type.Optional(Type.String()),
          fieldSelector: Type.Optional(Type.String()),
          labelSelector: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pretty: Type.Optional(Type.String()),
          resourceVersion: Type.Optional(Type.String()),
          resourceVersionMatch: Type.Optional(Type.String()),
          sendInitialEvents: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          shardSelector: Type.Optional(Type.String()),
          timeoutSeconds: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          watch: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/admissionregistration.k8s.io/v1/watch/validatingwebhookconfigurations',
    describeRoute({
      description:
        "watch individual changes to a list of ValidatingWebhookConfiguration. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchAdmissionregistrationV1ValidatingWebhookConfigurationList',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/cbor-seq': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/json;stream=watch': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['admissionregistration_v1'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          allowWatchBookmarks: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          continue: Type.Optional(Type.String()),
          fieldSelector: Type.Optional(Type.String()),
          labelSelector: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pretty: Type.Optional(Type.String()),
          resourceVersion: Type.Optional(Type.String()),
          resourceVersionMatch: Type.Optional(Type.String()),
          sendInitialEvents: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          shardSelector: Type.Optional(Type.String()),
          timeoutSeconds: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          watch: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/admissionregistration.k8s.io/v1/watch/validatingwebhookconfigurations/:name',
    describeRoute({
      description:
        "watch changes to an object of kind ValidatingWebhookConfiguration. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchAdmissionregistrationV1ValidatingWebhookConfiguration',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/cbor-seq': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/json;stream=watch': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['admissionregistration_v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          allowWatchBookmarks: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          continue: Type.Optional(Type.String()),
          fieldSelector: Type.Optional(Type.String()),
          labelSelector: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pretty: Type.Optional(Type.String()),
          resourceVersion: Type.Optional(Type.String()),
          resourceVersionMatch: Type.Optional(Type.String()),
          sendInitialEvents: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          shardSelector: Type.Optional(Type.String()),
          timeoutSeconds: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          watch: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
