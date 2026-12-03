import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  IoK8sApiAuthenticationV1SelfSubjectReviewSchema,
  IoK8sApiAuthenticationV1TokenReviewSchema,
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
    '/apis/authentication.k8s.io/v1/',
    describeRoute({
      description: 'get available resources',
      operationId: 'getAuthenticationV1APIResources',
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
      tags: ['authentication_v1'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apis/authentication.k8s.io/v1/selfsubjectreviews',
    describeRoute({
      description: 'create a SelfSubjectReview',
      operationId: 'createAuthenticationV1SelfSubjectReview',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiAuthenticationV1SelfSubjectReviewSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiAuthenticationV1SelfSubjectReviewSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiAuthenticationV1SelfSubjectReviewSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiAuthenticationV1SelfSubjectReviewSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiAuthenticationV1SelfSubjectReviewSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiAuthenticationV1SelfSubjectReviewSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiAuthenticationV1SelfSubjectReviewSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiAuthenticationV1SelfSubjectReviewSchema)),
            },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiAuthenticationV1SelfSubjectReviewSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiAuthenticationV1SelfSubjectReviewSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiAuthenticationV1SelfSubjectReviewSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiAuthenticationV1SelfSubjectReviewSchema)),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['authentication_v1'],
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
    '/apis/authentication.k8s.io/v1/tokenreviews',
    describeRoute({
      description: 'create a TokenReview',
      operationId: 'createAuthenticationV1TokenReview',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiAuthenticationV1TokenReviewSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiAuthenticationV1TokenReviewSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiAuthenticationV1TokenReviewSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiAuthenticationV1TokenReviewSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiAuthenticationV1TokenReviewSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiAuthenticationV1TokenReviewSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiAuthenticationV1TokenReviewSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiAuthenticationV1TokenReviewSchema)),
            },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiAuthenticationV1TokenReviewSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiAuthenticationV1TokenReviewSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiAuthenticationV1TokenReviewSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiAuthenticationV1TokenReviewSchema)),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['authentication_v1'],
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
