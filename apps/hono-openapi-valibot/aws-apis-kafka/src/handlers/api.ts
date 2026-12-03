import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          clusterNameFilter: v.string(),
          clusterTypeFilter: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          nextToken: v.string(),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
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
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        clusterName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('\n            <p>The name of the cluster.</p>\n         '),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description(
              '\n            <p>A map of tags that you want the cluster to have.</p>\n         ',
            ),
          ),
        ),
        provisioned: v.optional(
          v.pipe(
            v.partial(
              v.object({
                BrokerNodeGroupInfo: v.intersect([
                  BrokerNodeGroupInfoSchema,
                  v.pipe(
                    v.any(),
                    v.description('\n            <p>Information about the brokers.</p>\n         '),
                  ),
                ]),
                ClientAuthentication: v.intersect([
                  ClientAuthenticationSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '\n            <p>Includes all client authentication information.</p>\n         ',
                    ),
                  ),
                ]),
                ConfigurationInfo: v.intersect([
                  ConfigurationInfoSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '\n            <p>Represents the configuration that you want Amazon MSK to use for the brokers in a cluster.</p>\n         ',
                    ),
                  ),
                ]),
                EncryptionInfo: v.intersect([
                  EncryptionInfoSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '\n            <p>Includes all encryption-related information.</p>\n         ',
                    ),
                  ),
                ]),
                EnhancedMonitoring: v.intersect([
                  EnhancedMonitoringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '\n            <p>Specifies the level of monitoring for the MSK cluster. The possible values are DEFAULT, PER_BROKER, PER_TOPIC_PER_BROKER, and PER_TOPIC_PER_PARTITION.</p>\n         ',
                    ),
                  ),
                ]),
                OpenMonitoring: v.intersect([
                  OpenMonitoringInfoSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '\n            <p>The settings for open monitoring.</p>\n         ',
                    ),
                  ),
                ]),
                KafkaVersion: v.intersect([
                  StringMin1Max128Schema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '\n            <p>The Apache Kafka version that you want for the cluster.</p>\n         ',
                    ),
                  ),
                ]),
                LoggingInfo: v.intersect([
                  LoggingInfoSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '\n            <p>Log delivery information for the cluster.</p>\n         ',
                    ),
                  ),
                ]),
                NumberOfBrokerNodes: v.intersect([
                  IntegerMin1Max15Schema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '\n            <p>The number of broker nodes in the cluster.</p>\n         ',
                    ),
                  ),
                ]),
                StorageMode: v.intersect([
                  StorageModeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '\n            <p>This controls storage mode for supported storage tiers.</p>\n         ',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('\n            <p>Provisioned cluster request.</p>\n         '),
          ),
        ),
        serverless: v.optional(
          v.pipe(
            v.partial(
              v.object({
                VpcConfigs: v.intersect([
                  ListOfVpcConfigSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '\n            <p>The configuration of the Amazon VPCs for the cluster.</p>\n         ',
                    ),
                  ),
                ]),
                ClientAuthentication: v.intersect([
                  ServerlessClientAuthenticationSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '\n            <p>Includes all client authentication information.</p>\n         ',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('\n            <p>Serverless cluster request.</p>\n         '),
          ),
        ),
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
    validator('param', v.object({ clusterArn: v.string() })),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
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
    validator('param', v.object({ clusterOperationArn: v.string() })),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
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
    validator('param', v.object({ clusterArn: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          nextToken: v.string(),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
