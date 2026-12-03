import { Elysia } from 'elysia'
import {
  AwsArnSchema,
  ConflictingResourceUpdateExceptionSchema,
  CreateTopicRuleDestinationResponseSchema,
  CreatedAtDateSchema,
  DeleteTopicRuleDestinationResponseSchema,
  GetTopicRuleDestinationResponseSchema,
  HttpUrlDestinationConfigurationSchema,
  HttpUrlDestinationPropertiesSchema,
  HttpUrlDestinationSummarySchema,
  InternalExceptionSchema,
  InvalidRequestExceptionSchema,
  LastUpdatedAtDateSchema,
  ListTopicRuleDestinationsResponseSchema,
  NextTokenSchema,
  ResourceAlreadyExistsExceptionSchema,
  SecurityGroupIdSchema,
  SecurityGroupListSchema,
  ServiceUnavailableExceptionSchema,
  StringSchema,
  SubnetIdSchema,
  SubnetIdListSchema,
  TopicRuleDestinationSchema,
  TopicRuleDestinationStatusSchema,
  TopicRuleDestinationSummariesSchema,
  TopicRuleDestinationSummarySchema,
  UnauthorizedExceptionSchema,
  UpdateTopicRuleDestinationResponseSchema,
  UrlSchema,
  VpcDestinationConfigurationSchema,
  VpcDestinationPropertiesSchema,
  VpcDestinationSummarySchema,
  VpcIdSchema,
} from '../../components/schemas'
import { DestinationsModel } from './model'

export const destinations = new Elysia()
  .model({
    AwsArn: AwsArnSchema,
    ConflictingResourceUpdateException: ConflictingResourceUpdateExceptionSchema,
    CreateTopicRuleDestinationResponse: CreateTopicRuleDestinationResponseSchema,
    CreatedAtDate: CreatedAtDateSchema,
    DeleteTopicRuleDestinationResponse: DeleteTopicRuleDestinationResponseSchema,
    GetTopicRuleDestinationResponse: GetTopicRuleDestinationResponseSchema,
    HttpUrlDestinationConfiguration: HttpUrlDestinationConfigurationSchema,
    HttpUrlDestinationProperties: HttpUrlDestinationPropertiesSchema,
    HttpUrlDestinationSummary: HttpUrlDestinationSummarySchema,
    InternalException: InternalExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LastUpdatedAtDate: LastUpdatedAtDateSchema,
    ListTopicRuleDestinationsResponse: ListTopicRuleDestinationsResponseSchema,
    NextToken: NextTokenSchema,
    ResourceAlreadyExistsException: ResourceAlreadyExistsExceptionSchema,
    SecurityGroupId: SecurityGroupIdSchema,
    SecurityGroupList: SecurityGroupListSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    String: StringSchema,
    SubnetId: SubnetIdSchema,
    SubnetIdList: SubnetIdListSchema,
    TopicRuleDestination: TopicRuleDestinationSchema,
    TopicRuleDestinationStatus: TopicRuleDestinationStatusSchema,
    TopicRuleDestinationSummaries: TopicRuleDestinationSummariesSchema,
    TopicRuleDestinationSummary: TopicRuleDestinationSummarySchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
    UpdateTopicRuleDestinationResponse: UpdateTopicRuleDestinationResponseSchema,
    Url: UrlSchema,
    VpcDestinationConfiguration: VpcDestinationConfigurationSchema,
    VpcDestinationProperties: VpcDestinationPropertiesSchema,
    VpcDestinationSummary: VpcDestinationSummarySchema,
    VpcId: VpcIdSchema,
  })
  .get('/destinations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: DestinationsModel.ListTopicRuleDestinationsQuery,
    headers: DestinationsModel.ListTopicRuleDestinationsHeaders,
    response: {
      200: 'ListTopicRuleDestinationsResponse',
      480: 'InternalException',
      481: 'InvalidRequestException',
      482: 'ServiceUnavailableException',
      483: 'UnauthorizedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Lists all the topic rule destinations in your Amazon Web Services account.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListTopicRuleDestinations</a> action.</p>',
      operationId: 'ListTopicRuleDestinations',
    },
  })
  .post('/destinations', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DestinationsModel.CreateTopicRuleDestinationHeaders,
    body: DestinationsModel.CreateTopicRuleDestinationBody,
    response: {
      200: 'CreateTopicRuleDestinationResponse',
      480: 'InternalException',
      481: 'InvalidRequestException',
      482: 'ResourceAlreadyExistsException',
      483: 'ServiceUnavailableException',
      484: 'ConflictingResourceUpdateException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a topic rule destination. The destination must be confirmed prior to use.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateTopicRuleDestination</a> action.</p>',
      operationId: 'CreateTopicRuleDestination',
    },
  })
  .patch('/destinations', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DestinationsModel.UpdateTopicRuleDestinationHeaders,
    body: DestinationsModel.UpdateTopicRuleDestinationBody,
    response: {
      200: 'UpdateTopicRuleDestinationResponse',
      480: 'InternalException',
      481: 'InvalidRequestException',
      482: 'ServiceUnavailableException',
      483: 'UnauthorizedException',
      484: 'ConflictingResourceUpdateException',
    },
    detail: {
      tags: [],
      description:
        '<p>Updates a topic rule destination. You use this to change the status, endpoint URL, or confirmation URL of the destination.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UpdateTopicRuleDestination</a> action.</p>',
      operationId: 'UpdateTopicRuleDestination',
    },
  })
  .get('/destinations/:arn', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: DestinationsModel.GetTopicRuleDestinationParams,
    headers: DestinationsModel.GetTopicRuleDestinationHeaders,
    response: {
      200: 'GetTopicRuleDestinationResponse',
      480: 'InternalException',
      481: 'InvalidRequestException',
      482: 'ServiceUnavailableException',
      483: 'UnauthorizedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Gets information about a topic rule destination.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">GetTopicRuleDestination</a> action.</p>',
      operationId: 'GetTopicRuleDestination',
    },
  })
  .delete('/destinations/:arn', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: DestinationsModel.DeleteTopicRuleDestinationParams,
    headers: DestinationsModel.DeleteTopicRuleDestinationHeaders,
    response: {
      200: 'DeleteTopicRuleDestinationResponse',
      480: 'InternalException',
      481: 'InvalidRequestException',
      482: 'ServiceUnavailableException',
      483: 'UnauthorizedException',
      484: 'ConflictingResourceUpdateException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes a topic rule destination.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteTopicRuleDestination</a> action.</p>',
      operationId: 'DeleteTopicRuleDestination',
    },
  })
