import { Elysia } from 'elysia'
import {
  CreateGroupResultSchema,
  GroupSchema,
  InsightsConfigurationSchema,
  InvalidRequestExceptionSchema,
  NullableBooleanSchema,
  StringSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
  ThrottledExceptionSchema,
} from '../../components/schemas'
import { CreategroupModel } from './model'

export const creategroup = new Elysia()
  .model({
    CreateGroupResult: CreateGroupResultSchema,
    Group: GroupSchema,
    InsightsConfiguration: InsightsConfigurationSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NullableBoolean: NullableBooleanSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    ThrottledException: ThrottledExceptionSchema,
  })
  .post('/CreateGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CreategroupModel.CreateGroupHeaders,
    body: CreategroupModel.CreateGroupBody,
    response: {
      200: 'CreateGroupResult',
      480: 'InvalidRequestException',
      481: 'ThrottledException',
    },
    detail: {
      tags: [],
      description: 'Creates a group resource with a name and a filter expression. ',
      operationId: 'CreateGroup',
    },
  })
