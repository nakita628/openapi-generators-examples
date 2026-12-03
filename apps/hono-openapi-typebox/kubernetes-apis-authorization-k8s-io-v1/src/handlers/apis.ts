import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  IoK8sApiAuthorizationV1LocalSubjectAccessReviewSchema,
  IoK8sApiAuthorizationV1SelfSubjectAccessReviewSchema,
  IoK8sApiAuthorizationV1SelfSubjectRulesReviewSchema,
  IoK8sApiAuthorizationV1SubjectAccessReviewSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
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
    '/apis/authorization.k8s.io/v1/',
    describeRoute({
      description: 'get available resources',
      operationId: 'getAuthorizationV1APIResources',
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
      tags: ['authorization_v1'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apis/authorization.k8s.io/v1/namespaces/:namespace/localsubjectaccessreviews',
    describeRoute({
      description: 'create a LocalSubjectAccessReview',
      operationId: 'createAuthorizationV1NamespacedLocalSubjectAccessReview',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAuthorizationV1LocalSubjectAccessReviewSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAuthorizationV1LocalSubjectAccessReviewSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAuthorizationV1LocalSubjectAccessReviewSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAuthorizationV1LocalSubjectAccessReviewSchema),
              ),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAuthorizationV1LocalSubjectAccessReviewSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAuthorizationV1LocalSubjectAccessReviewSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAuthorizationV1LocalSubjectAccessReviewSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAuthorizationV1LocalSubjectAccessReviewSchema),
              ),
            },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAuthorizationV1LocalSubjectAccessReviewSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAuthorizationV1LocalSubjectAccessReviewSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAuthorizationV1LocalSubjectAccessReviewSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAuthorizationV1LocalSubjectAccessReviewSchema),
              ),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['authorization_v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ namespace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          dryRun: Type.Optional(Type.String()),
          fieldManager: Type.Optional(Type.String()),
          fieldValidation: Type.Optional(Type.String()),
          pretty: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apis/authorization.k8s.io/v1/selfsubjectaccessreviews',
    describeRoute({
      description: 'create a SelfSubjectAccessReview',
      operationId: 'createAuthorizationV1SelfSubjectAccessReview',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAuthorizationV1SelfSubjectAccessReviewSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAuthorizationV1SelfSubjectAccessReviewSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAuthorizationV1SelfSubjectAccessReviewSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAuthorizationV1SelfSubjectAccessReviewSchema),
              ),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAuthorizationV1SelfSubjectAccessReviewSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAuthorizationV1SelfSubjectAccessReviewSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAuthorizationV1SelfSubjectAccessReviewSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAuthorizationV1SelfSubjectAccessReviewSchema),
              ),
            },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAuthorizationV1SelfSubjectAccessReviewSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAuthorizationV1SelfSubjectAccessReviewSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAuthorizationV1SelfSubjectAccessReviewSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAuthorizationV1SelfSubjectAccessReviewSchema),
              ),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['authorization_v1'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          dryRun: Type.Optional(Type.String()),
          fieldManager: Type.Optional(Type.String()),
          fieldValidation: Type.Optional(Type.String()),
          pretty: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apis/authorization.k8s.io/v1/selfsubjectrulesreviews',
    describeRoute({
      description: 'create a SelfSubjectRulesReview',
      operationId: 'createAuthorizationV1SelfSubjectRulesReview',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAuthorizationV1SelfSubjectRulesReviewSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAuthorizationV1SelfSubjectRulesReviewSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAuthorizationV1SelfSubjectRulesReviewSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAuthorizationV1SelfSubjectRulesReviewSchema),
              ),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAuthorizationV1SelfSubjectRulesReviewSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAuthorizationV1SelfSubjectRulesReviewSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAuthorizationV1SelfSubjectRulesReviewSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAuthorizationV1SelfSubjectRulesReviewSchema),
              ),
            },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAuthorizationV1SelfSubjectRulesReviewSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAuthorizationV1SelfSubjectRulesReviewSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAuthorizationV1SelfSubjectRulesReviewSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAuthorizationV1SelfSubjectRulesReviewSchema),
              ),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['authorization_v1'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          dryRun: Type.Optional(Type.String()),
          fieldManager: Type.Optional(Type.String()),
          fieldValidation: Type.Optional(Type.String()),
          pretty: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apis/authorization.k8s.io/v1/subjectaccessreviews',
    describeRoute({
      description: 'create a SubjectAccessReview',
      operationId: 'createAuthorizationV1SubjectAccessReview',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAuthorizationV1SubjectAccessReviewSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAuthorizationV1SubjectAccessReviewSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAuthorizationV1SubjectAccessReviewSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAuthorizationV1SubjectAccessReviewSchema),
              ),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAuthorizationV1SubjectAccessReviewSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAuthorizationV1SubjectAccessReviewSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAuthorizationV1SubjectAccessReviewSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAuthorizationV1SubjectAccessReviewSchema),
              ),
            },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAuthorizationV1SubjectAccessReviewSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAuthorizationV1SubjectAccessReviewSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAuthorizationV1SubjectAccessReviewSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiAuthorizationV1SubjectAccessReviewSchema),
              ),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['authorization_v1'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          dryRun: Type.Optional(Type.String()),
          fieldManager: Type.Optional(Type.String()),
          fieldValidation: Type.Optional(Type.String()),
          pretty: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
