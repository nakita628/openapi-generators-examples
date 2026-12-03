import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  StringSchema,
  BadRequestExceptionSchema,
  UnauthorizedExceptionSchema,
  InternalServerErrorExceptionSchema,
  ForbiddenExceptionSchema,
  NotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
  TooManyRequestsExceptionSchema,
  ConflictExceptionSchema,
  CreateClusterV2ResponseSchema,
  BrokerNodeGroupInfoSchema,
  ClientAuthenticationSchema,
  ConfigurationInfoSchema,
  EncryptionInfoSchema,
  EnhancedMonitoringSchema,
  OpenMonitoringInfoSchema,
  StringMin1Max128Schema,
  LoggingInfoSchema,
  IntegerMin1Max15Schema,
  StorageModeSchema,
  ListOfVpcConfigSchema,
  ServerlessClientAuthenticationSchema,
  DescribeClusterV2ResponseSchema,
  DescribeClusterOperationV2ResponseSchema,
  ListClusterOperationsV2ResponseSchema,
  ListClustersV2ResponseSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/v2/clusters',
    describeRoute({
      operationId: 'ListClustersV2',
      description:
        '\n            <p>Returns a list of all the MSK clusters in the current Region.</p>\n         ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListClustersV2ResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '482': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        clusterNameFilter: z.string().exactOptional(),
        clusterTypeFilter: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/clusters',
    describeRoute({
      operationId: 'CreateClusterV2',
      description: '\n            <p>Creates a new MSK cluster.</p>\n         ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateClusterV2ResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '482': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '485': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '486': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        clusterName: z
          .string()
          .min(1)
          .max(64)
          .meta({ description: '\n            <p>The name of the cluster.</p>\n         ' }),
        tags: z
          .record(z.string(), StringSchema)
          .meta({
            description:
              '\n            <p>A map of tags that you want the cluster to have.</p>\n         ',
          })
          .exactOptional(),
        provisioned: z
          .object({
            BrokerNodeGroupInfo: z
              .intersection(
                BrokerNodeGroupInfoSchema,
                z
                  .any()
                  .meta({
                    description: '\n            <p>Information about the brokers.</p>\n         ',
                  }),
              )
              .exactOptional(),
            ClientAuthentication: z
              .intersection(
                ClientAuthenticationSchema,
                z
                  .any()
                  .meta({
                    description:
                      '\n            <p>Includes all client authentication information.</p>\n         ',
                  }),
              )
              .exactOptional(),
            ConfigurationInfo: z
              .intersection(
                ConfigurationInfoSchema,
                z
                  .any()
                  .meta({
                    description:
                      '\n            <p>Represents the configuration that you want Amazon MSK to use for the brokers in a cluster.</p>\n         ',
                  }),
              )
              .exactOptional(),
            EncryptionInfo: z
              .intersection(
                EncryptionInfoSchema,
                z
                  .any()
                  .meta({
                    description:
                      '\n            <p>Includes all encryption-related information.</p>\n         ',
                  }),
              )
              .exactOptional(),
            EnhancedMonitoring: z
              .intersection(
                EnhancedMonitoringSchema,
                z
                  .any()
                  .meta({
                    description:
                      '\n            <p>Specifies the level of monitoring for the MSK cluster. The possible values are DEFAULT, PER_BROKER, PER_TOPIC_PER_BROKER, and PER_TOPIC_PER_PARTITION.</p>\n         ',
                  }),
              )
              .exactOptional(),
            OpenMonitoring: z
              .intersection(
                OpenMonitoringInfoSchema,
                z
                  .any()
                  .meta({
                    description:
                      '\n            <p>The settings for open monitoring.</p>\n         ',
                  }),
              )
              .exactOptional(),
            KafkaVersion: z
              .intersection(
                StringMin1Max128Schema,
                z
                  .any()
                  .meta({
                    description:
                      '\n            <p>The Apache Kafka version that you want for the cluster.</p>\n         ',
                  }),
              )
              .exactOptional(),
            LoggingInfo: z
              .intersection(
                LoggingInfoSchema,
                z
                  .any()
                  .meta({
                    description:
                      '\n            <p>Log delivery information for the cluster.</p>\n         ',
                  }),
              )
              .exactOptional(),
            NumberOfBrokerNodes: z
              .intersection(
                IntegerMin1Max15Schema,
                z
                  .any()
                  .meta({
                    description:
                      '\n            <p>The number of broker nodes in the cluster.</p>\n         ',
                  }),
              )
              .exactOptional(),
            StorageMode: z
              .intersection(
                StorageModeSchema,
                z
                  .any()
                  .meta({
                    description:
                      '\n            <p>This controls storage mode for supported storage tiers.</p>\n         ',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: '\n            <p>Provisioned cluster request.</p>\n         ' })
          .exactOptional(),
        serverless: z
          .object({
            VpcConfigs: z
              .intersection(
                ListOfVpcConfigSchema,
                z
                  .any()
                  .meta({
                    description:
                      '\n            <p>The configuration of the Amazon VPCs for the cluster.</p>\n         ',
                  }),
              )
              .exactOptional(),
            ClientAuthentication: z
              .intersection(
                ServerlessClientAuthenticationSchema,
                z
                  .any()
                  .meta({
                    description:
                      '\n            <p>Includes all client authentication information.</p>\n         ',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: '\n            <p>Serverless cluster request.</p>\n         ' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/clusters/:clusterArn',
    describeRoute({
      operationId: 'DescribeClusterV2',
      description:
        '\n            <p>Returns a description of the MSK cluster whose Amazon Resource Name (ARN) is specified in the request.</p>\n         ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DescribeClusterV2ResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '482': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '483': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '484': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ clusterArn: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/operations/:clusterOperationArn',
    describeRoute({
      operationId: 'DescribeClusterOperationV2',
      description:
        '\n            <p>Returns a description of the cluster operation specified by the ARN.</p>\n',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DescribeClusterOperationV2ResponseSchema) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '482': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ clusterOperationArn: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/clusters/:clusterArn/operations',
    describeRoute({
      operationId: 'ListClusterOperationsV2',
      description:
        '\n            <p>Returns a list of all the operations that have been performed on the specified MSK cluster.</p>\n         ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(ListClusterOperationsV2ResponseSchema) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '482': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ clusterArn: z.string() })),
    validator(
      'query',
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
