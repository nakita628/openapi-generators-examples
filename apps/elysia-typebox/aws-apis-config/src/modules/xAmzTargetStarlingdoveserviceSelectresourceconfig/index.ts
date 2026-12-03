import { Elysia } from 'elysia'
import {
  ExpressionSchema,
  FieldInfoSchema,
  FieldInfoListSchema,
  FieldNameSchema,
  InvalidExpressionExceptionSchema,
  InvalidLimitExceptionSchema,
  InvalidNextTokenExceptionSchema,
  LimitSchema,
  NextTokenSchema,
  QueryInfoSchema,
  ResultsSchema,
  SelectResourceConfigRequestSchema,
  SelectResourceConfigResponseSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveserviceSelectresourceconfigModel } from './model'

export const xAmzTargetStarlingdoveserviceSelectresourceconfig = new Elysia()
  .model({
    Expression: ExpressionSchema,
    FieldInfo: FieldInfoSchema,
    FieldInfoList: FieldInfoListSchema,
    FieldName: FieldNameSchema,
    InvalidExpressionException: InvalidExpressionExceptionSchema,
    InvalidLimitException: InvalidLimitExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    Limit: LimitSchema,
    NextToken: NextTokenSchema,
    QueryInfo: QueryInfoSchema,
    Results: ResultsSchema,
    SelectResourceConfigRequest: SelectResourceConfigRequestSchema,
    SelectResourceConfigResponse: SelectResourceConfigResponseSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=StarlingDoveService.SelectResourceConfig',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetStarlingdoveserviceSelectresourceconfigModel.SelectResourceConfigQuery,
      headers: XAmzTargetStarlingdoveserviceSelectresourceconfigModel.SelectResourceConfigHeaders,
      body: 'SelectResourceConfigRequest',
      response: {
        200: 'SelectResourceConfigResponse',
        480: 'InvalidExpressionException',
        481: 'InvalidLimitException',
        482: 'InvalidNextTokenException',
      },
      detail: {
        tags: [],
        description:
          '<p>Accepts a structured query language (SQL) <code>SELECT</code> command, performs the corresponding search, and returns resource configurations matching the properties.</p> <p>For more information about query components, see the <a href="https://docs.aws.amazon.com/config/latest/developerguide/query-components.html"> <b>Query Components</b> </a> section in the <i>Config Developer Guide</i>.</p>',
        operationId: 'SelectResourceConfig',
      },
    },
  )
