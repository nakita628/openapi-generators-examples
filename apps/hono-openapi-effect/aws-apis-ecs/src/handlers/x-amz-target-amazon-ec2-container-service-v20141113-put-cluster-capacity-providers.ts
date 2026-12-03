import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ServerExceptionSchema,
  ClientExceptionSchema,
  InvalidParameterExceptionSchema,
  UpdateInProgressExceptionSchema,
  ClusterNotFoundExceptionSchema,
  PutClusterCapacityProvidersResponseSchema,
  PutClusterCapacityProvidersRequestSchema,
  ResourceInUseExceptionSchema,
} from '../components'

export const xAmzTargetAmazonEc2ContainerServiceV20141113PutClusterCapacityProvidersHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.PutClusterCapacityProviders',
    describeRoute({
      operationId: 'PutClusterCapacityProviders',
      description:
        "<p>Modifies the available capacity providers and the default capacity provider strategy for a cluster.</p> <p>You must specify both the available capacity providers and a default capacity provider strategy for the cluster. If the specified cluster has existing capacity providers associated with it, you must specify all existing capacity providers in addition to any new ones you want to add. Any existing capacity providers that are associated with a cluster that are omitted from a <a>PutClusterCapacityProviders</a> API call will be disassociated with the cluster. You can only disassociate an existing capacity provider from a cluster if it's not being used by any existing tasks.</p> <p>When creating a service or running a task on a cluster, if no capacity provider or launch type is specified, then the cluster's default capacity provider strategy is used. We recommend that you define a default capacity provider strategy for your cluster. However, you must specify an empty array (<code>[]</code>) to bypass defining a default strategy.</p>",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(PutClusterCapacityProvidersResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'ServerException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServerExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ClientExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidParameterException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidParameterExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ClusterNotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ClusterNotFoundExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ResourceInUseException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResourceInUseExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'UpdateInProgressException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateInProgressExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          'x-amz-target': Schema.Literal(
            'AmazonEC2ContainerServiceV20141113.PutClusterCapacityProviders',
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PutClusterCapacityProvidersRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
