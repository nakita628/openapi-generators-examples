import { Elysia } from 'elysia'
import {
  AuthModeSchema,
  CreateStudioInputSchema,
  CreateStudioOutputSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  StringSchema,
  SubnetIdListSchema,
  TagSchema,
  TagListSchema,
  XmlStringSchema,
  XmlStringMaxLen256Schema,
} from '../../components/schemas'
import { XAmzTargetElasticmapreduceCreatestudioModel } from './model'

export const xAmzTargetElasticmapreduceCreatestudio = new Elysia()
  .model({
    AuthMode: AuthModeSchema,
    CreateStudioInput: CreateStudioInputSchema,
    CreateStudioOutput: CreateStudioOutputSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    String: StringSchema,
    SubnetIdList: SubnetIdListSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
    XmlString: XmlStringSchema,
    XmlStringMaxLen256: XmlStringMaxLen256Schema,
  })
  .post('/#X-Amz-Target=ElasticMapReduce.CreateStudio', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetElasticmapreduceCreatestudioModel.CreateStudioHeaders,
    body: 'CreateStudioInput',
    response: {
      200: 'CreateStudioOutput',
      480: 'InternalServerException',
      481: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description: 'Creates a new Amazon EMR Studio.',
      operationId: 'CreateStudio',
    },
  })
