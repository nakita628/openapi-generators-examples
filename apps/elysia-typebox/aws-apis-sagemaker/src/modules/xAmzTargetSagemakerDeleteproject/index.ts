import { Elysia, t } from 'elysia'
import {
  ConflictExceptionSchema,
  DeleteProjectInputSchema,
  ProjectEntityNameSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerDeleteprojectModel } from './model'

export const xAmzTargetSagemakerDeleteproject = new Elysia()
  .model({
    ConflictException: ConflictExceptionSchema,
    DeleteProjectInput: DeleteProjectInputSchema,
    ProjectEntityName: ProjectEntityNameSchema,
  })
  .post('/#X-Amz-Target=SageMaker.DeleteProject', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerDeleteprojectModel.DeleteProjectHeaders,
    body: 'DeleteProjectInput',
    response: { 200: t.Void(), 480: 'ConflictException' },
    detail: {
      tags: [],
      description: 'Delete the specified project.',
      operationId: 'DeleteProject',
    },
  })
