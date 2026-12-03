import { Elysia } from 'elysia'
import {
  GetGroupResultSchema,
  GroupSchema,
  InsightsConfigurationSchema,
  InvalidRequestExceptionSchema,
  NullableBooleanSchema,
  StringSchema,
  ThrottledExceptionSchema,
} from '../../components/schemas'
import { GetgroupModel } from './model'

export const getgroup = new Elysia()
  .model({
    GetGroupResult: GetGroupResultSchema,
    Group: GroupSchema,
    InsightsConfiguration: InsightsConfigurationSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NullableBoolean: NullableBooleanSchema,
    String: StringSchema,
    ThrottledException: ThrottledExceptionSchema,
  })
  .post('/GetGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: GetgroupModel.GetGroupHeaders,
    body: GetgroupModel.GetGroupBody,
    response: { 200: 'GetGroupResult', 480: 'InvalidRequestException', 481: 'ThrottledException' },
    detail: { tags: [], description: 'Retrieves group resource details.', operationId: 'GetGroup' },
  })
