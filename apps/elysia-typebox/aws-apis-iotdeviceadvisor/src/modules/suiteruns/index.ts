import { Elysia } from 'elysia'
import {
  InternalServerExceptionSchema,
  ListSuiteRunsResponseSchema,
  SuiteDefinitionNameSchema,
  SuiteDefinitionVersionSchema,
  SuiteRunInformationSchema,
  SuiteRunResultCountSchema,
  SuiteRunStatusSchema,
  SuiteRunsListSchema,
  TimestampSchema,
  TokenSchema,
  UUIDSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { SuiterunsModel } from './model'

export const suiteruns = new Elysia()
  .model({
    InternalServerException: InternalServerExceptionSchema,
    ListSuiteRunsResponse: ListSuiteRunsResponseSchema,
    SuiteDefinitionName: SuiteDefinitionNameSchema,
    SuiteDefinitionVersion: SuiteDefinitionVersionSchema,
    SuiteRunInformation: SuiteRunInformationSchema,
    SuiteRunResultCount: SuiteRunResultCountSchema,
    SuiteRunStatus: SuiteRunStatusSchema,
    SuiteRunsList: SuiteRunsListSchema,
    Timestamp: TimestampSchema,
    Token: TokenSchema,
    UUID: UUIDSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .get('/suiteRuns', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SuiterunsModel.ListSuiteRunsQuery,
    headers: SuiterunsModel.ListSuiteRunsHeaders,
    response: {
      200: 'ListSuiteRunsResponse',
      480: 'ValidationException',
      481: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        '<p>Lists runs of the specified Device Advisor test suite. You can list all runs of the test suite, or the runs of a specific version of the test suite.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListSuiteRuns</a> action.</p>',
      operationId: 'ListSuiteRuns',
    },
  })
