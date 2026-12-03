import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DeviceArnSchema,
  InternalServiceExceptionSchema,
  LongSchema,
  QuantumTaskArnSchema,
  QuantumTaskStatusSchema,
  QuantumTaskSummarySchema,
  QuantumTaskSummaryListSchema,
  SearchQuantumTasksFilterSchema,
  SearchQuantumTasksFilterOperatorSchema,
  SearchQuantumTasksFilterValuesListSchema,
  SearchQuantumTasksResponseSchema,
  StringSchema,
  String256Schema,
  String64Schema,
  SyntheticTimestampDateTimeSchema,
  TagsMapSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { QuantumTasksModel } from './model'

export const quantumTasks = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DeviceArn: DeviceArnSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    Long: LongSchema,
    QuantumTaskArn: QuantumTaskArnSchema,
    QuantumTaskStatus: QuantumTaskStatusSchema,
    QuantumTaskSummary: QuantumTaskSummarySchema,
    QuantumTaskSummaryList: QuantumTaskSummaryListSchema,
    SearchQuantumTasksFilter: SearchQuantumTasksFilterSchema,
    SearchQuantumTasksFilterOperator: SearchQuantumTasksFilterOperatorSchema,
    SearchQuantumTasksFilterValuesList: SearchQuantumTasksFilterValuesListSchema,
    SearchQuantumTasksResponse: SearchQuantumTasksResponseSchema,
    String: StringSchema,
    String256: String256Schema,
    String64: String64Schema,
    SyntheticTimestampDateTime: SyntheticTimestampDateTimeSchema,
    TagsMap: TagsMapSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/quantum-tasks', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: QuantumTasksModel.SearchQuantumTasksQuery,
    headers: QuantumTasksModel.SearchQuantumTasksHeaders,
    body: QuantumTasksModel.SearchQuantumTasksBody,
    response: {
      200: 'SearchQuantumTasksResponse',
      480: 'AccessDeniedException',
      481: 'ThrottlingException',
      482: 'InternalServiceException',
      483: 'ValidationException',
    },
    detail: {
      tags: [],
      description: 'Searches for tasks that match the specified filter values.',
      operationId: 'SearchQuantumTasks',
    },
  })
