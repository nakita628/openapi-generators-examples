import { Elysia } from 'elysia'
import {
  GroupSchema,
  InsightsConfigurationSchema,
  InvalidRequestExceptionSchema,
  NullableBooleanSchema,
  StringSchema,
  ThrottledExceptionSchema,
  UpdateGroupResultSchema,
} from '../../components/schemas'
import { UpdategroupModel } from './model'

export const updategroup = new Elysia()
  .model({
    Group: GroupSchema,
    InsightsConfiguration: InsightsConfigurationSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NullableBoolean: NullableBooleanSchema,
    String: StringSchema,
    ThrottledException: ThrottledExceptionSchema,
    UpdateGroupResult: UpdateGroupResultSchema,
  })
  .post('/UpdateGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UpdategroupModel.UpdateGroupHeaders,
    body: UpdategroupModel.UpdateGroupBody,
    response: {
      200: 'UpdateGroupResult',
      480: 'InvalidRequestException',
      481: 'ThrottledException',
    },
    detail: { tags: [], description: 'Updates a group resource.', operationId: 'UpdateGroup' },
  })
