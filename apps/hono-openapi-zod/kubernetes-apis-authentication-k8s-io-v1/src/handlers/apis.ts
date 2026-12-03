import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              schema: resolver(IoK8sApiAuthenticationV1SelfSubjectReviewSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiAuthenticationV1SelfSubjectReviewSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiAuthenticationV1SelfSubjectReviewSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiAuthenticationV1SelfSubjectReviewSchema),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiAuthenticationV1SelfSubjectReviewSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiAuthenticationV1SelfSubjectReviewSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiAuthenticationV1SelfSubjectReviewSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiAuthenticationV1SelfSubjectReviewSchema),
            },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiAuthenticationV1SelfSubjectReviewSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiAuthenticationV1SelfSubjectReviewSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiAuthenticationV1SelfSubjectReviewSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiAuthenticationV1SelfSubjectReviewSchema),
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
      z.object({
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
        pretty: z.string().exactOptional(),
      }),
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
            'application/cbor': { schema: resolver(IoK8sApiAuthenticationV1TokenReviewSchema) },
            'application/json': { schema: resolver(IoK8sApiAuthenticationV1TokenReviewSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiAuthenticationV1TokenReviewSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiAuthenticationV1TokenReviewSchema) },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiAuthenticationV1TokenReviewSchema) },
            'application/json': { schema: resolver(IoK8sApiAuthenticationV1TokenReviewSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiAuthenticationV1TokenReviewSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiAuthenticationV1TokenReviewSchema) },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiAuthenticationV1TokenReviewSchema) },
            'application/json': { schema: resolver(IoK8sApiAuthenticationV1TokenReviewSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiAuthenticationV1TokenReviewSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiAuthenticationV1TokenReviewSchema) },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['authentication_v1'],
    }),
    validator(
      'query',
      z.object({
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
        pretty: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
