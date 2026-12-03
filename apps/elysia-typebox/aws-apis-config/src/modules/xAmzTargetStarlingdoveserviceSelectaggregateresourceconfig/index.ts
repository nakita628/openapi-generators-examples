import { Elysia } from 'elysia'
import {
  ConfigurationAggregatorNameSchema,
  ExpressionSchema,
  FieldInfoSchema,
  FieldInfoListSchema,
  FieldNameSchema,
  InvalidExpressionExceptionSchema,
  InvalidLimitExceptionSchema,
  InvalidNextTokenExceptionSchema,
  LimitSchema,
  NextTokenSchema,
  NoSuchConfigurationAggregatorExceptionSchema,
  QueryInfoSchema,
  ResultsSchema,
  SelectAggregateResourceConfigRequestSchema,
  SelectAggregateResourceConfigResponseSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveserviceSelectaggregateresourceconfigModel } from './model'

export const xAmzTargetStarlingdoveserviceSelectaggregateresourceconfig = new Elysia()
  .model({
    ConfigurationAggregatorName: ConfigurationAggregatorNameSchema,
    Expression: ExpressionSchema,
    FieldInfo: FieldInfoSchema,
    FieldInfoList: FieldInfoListSchema,
    FieldName: FieldNameSchema,
    InvalidExpressionException: InvalidExpressionExceptionSchema,
    InvalidLimitException: InvalidLimitExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    Limit: LimitSchema,
    NextToken: NextTokenSchema,
    NoSuchConfigurationAggregatorException: NoSuchConfigurationAggregatorExceptionSchema,
    QueryInfo: QueryInfoSchema,
    Results: ResultsSchema,
    SelectAggregateResourceConfigRequest: SelectAggregateResourceConfigRequestSchema,
    SelectAggregateResourceConfigResponse: SelectAggregateResourceConfigResponseSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=StarlingDoveService.SelectAggregateResourceConfig',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetStarlingdoveserviceSelectaggregateresourceconfigModel.SelectAggregateResourceConfigQuery,
      headers:
        XAmzTargetStarlingdoveserviceSelectaggregateresourceconfigModel.SelectAggregateResourceConfigHeaders,
      body: 'SelectAggregateResourceConfigRequest',
      response: {
        200: 'SelectAggregateResourceConfigResponse',
        480: 'InvalidExpressionException',
        481: 'NoSuchConfigurationAggregatorException',
        482: 'InvalidLimitException',
        483: 'InvalidNextTokenException',
      },
      detail: {
        tags: [],
        description:
          "<p>Accepts a structured query language (SQL) SELECT command and an aggregator to query configuration state of Amazon Web Services resources across multiple accounts and regions, performs the corresponding search, and returns resource configurations matching the properties.</p> <p>For more information about query components, see the <a href=\"https://docs.aws.amazon.com/config/latest/developerguide/query-components.html\"> <b>Query Components</b> </a> section in the Config Developer Guide.</p> <note> <p>If you run an aggregation query (i.e., using <code>GROUP BY</code> or using aggregate functions such as <code>COUNT</code>; e.g., <code>SELECT resourceId, COUNT(*) WHERE resourceType = 'AWS::IAM::Role' GROUP BY resourceId</code>) and do not specify the <code>MaxResults</code> or the <code>Limit</code> query parameters, the default page size is set to 500.</p> <p>If you run a non-aggregation query (i.e., not using <code>GROUP BY</code> or aggregate function; e.g., <code>SELECT * WHERE resourceType = 'AWS::IAM::Role'</code>) and do not specify the <code>MaxResults</code> or the <code>Limit</code> query parameters, the default page size is set to 25.</p> </note>",
        operationId: 'SelectAggregateResourceConfig',
      },
    },
  )
