import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  IoK8sApiAuthenticationV1SelfSubjectReviewSchema,
  IoK8sApiAuthenticationV1TokenReviewSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
} from '../components'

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
                Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema),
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
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAuthenticationV1SelfSubjectReviewSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAuthenticationV1SelfSubjectReviewSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAuthenticationV1SelfSubjectReviewSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAuthenticationV1SelfSubjectReviewSchema),
              ),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAuthenticationV1SelfSubjectReviewSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAuthenticationV1SelfSubjectReviewSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAuthenticationV1SelfSubjectReviewSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAuthenticationV1SelfSubjectReviewSchema),
              ),
            },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAuthenticationV1SelfSubjectReviewSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAuthenticationV1SelfSubjectReviewSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAuthenticationV1SelfSubjectReviewSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAuthenticationV1SelfSubjectReviewSchema),
              ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dryRun: Schema.optionalKey(Schema.String),
          fieldManager: Schema.optionalKey(Schema.String),
          fieldValidation: Schema.optionalKey(Schema.String),
          pretty: Schema.optionalKey(Schema.String),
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
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAuthenticationV1TokenReviewSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAuthenticationV1TokenReviewSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAuthenticationV1TokenReviewSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAuthenticationV1TokenReviewSchema),
              ),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAuthenticationV1TokenReviewSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAuthenticationV1TokenReviewSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAuthenticationV1TokenReviewSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAuthenticationV1TokenReviewSchema),
              ),
            },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAuthenticationV1TokenReviewSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAuthenticationV1TokenReviewSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAuthenticationV1TokenReviewSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAuthenticationV1TokenReviewSchema),
              ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dryRun: Schema.optionalKey(Schema.String),
          fieldManager: Schema.optionalKey(Schema.String),
          fieldValidation: Schema.optionalKey(Schema.String),
          pretty: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
