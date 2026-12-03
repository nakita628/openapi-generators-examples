import { Elysia, t } from 'elysia'
import {
  DeleteStudioInputSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  XmlStringMaxLen256Schema,
} from '../../components/schemas'
import { XAmzTargetElasticmapreduceDeletestudioModel } from './model'

export const xAmzTargetElasticmapreduceDeletestudio = new Elysia()
  .model({
    DeleteStudioInput: DeleteStudioInputSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    XmlStringMaxLen256: XmlStringMaxLen256Schema,
  })
  .post('/#X-Amz-Target=ElasticMapReduce.DeleteStudio', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetElasticmapreduceDeletestudioModel.DeleteStudioHeaders,
    body: 'DeleteStudioInput',
    response: { 200: t.Void(), 480: 'InternalServerException', 481: 'InvalidRequestException' },
    detail: {
      tags: [],
      description: 'Removes an Amazon EMR Studio from the Studio metadata store.',
      operationId: 'DeleteStudio',
    },
  })
