import { Elysia, t } from 'elysia'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  StringSchema,
  SubnetIdListSchema,
  UpdateStudioInputSchema,
  XmlStringSchema,
  XmlStringMaxLen256Schema,
} from '../../components/schemas'
import { XAmzTargetElasticmapreduceUpdatestudioModel } from './model'

export const xAmzTargetElasticmapreduceUpdatestudio = new Elysia()
  .model({
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    String: StringSchema,
    SubnetIdList: SubnetIdListSchema,
    UpdateStudioInput: UpdateStudioInputSchema,
    XmlString: XmlStringSchema,
    XmlStringMaxLen256: XmlStringMaxLen256Schema,
  })
  .post('/#X-Amz-Target=ElasticMapReduce.UpdateStudio', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetElasticmapreduceUpdatestudioModel.UpdateStudioHeaders,
    body: 'UpdateStudioInput',
    response: { 200: t.Void(), 480: 'InternalServerException', 481: 'InvalidRequestException' },
    detail: {
      tags: [],
      description:
        'Updates an Amazon EMR Studio configuration, including attributes such as name, description, and subnets.',
      operationId: 'UpdateStudio',
    },
  })
