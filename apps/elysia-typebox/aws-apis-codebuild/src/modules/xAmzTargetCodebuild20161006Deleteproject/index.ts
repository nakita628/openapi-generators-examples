import { Elysia } from 'elysia'
import {
  DeleteProjectInputSchema,
  DeleteProjectOutputSchema,
  InvalidInputExceptionSchema,
  NonEmptyStringSchema,
} from '../../components/schemas'
import { XAmzTargetCodebuild20161006DeleteprojectModel } from './model'

export const xAmzTargetCodebuild20161006Deleteproject = new Elysia()
  .model({
    DeleteProjectInput: DeleteProjectInputSchema,
    DeleteProjectOutput: DeleteProjectOutputSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NonEmptyString: NonEmptyStringSchema,
  })
  .post('/#X-Amz-Target=CodeBuild_20161006.DeleteProject', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodebuild20161006DeleteprojectModel.DeleteProjectHeaders,
    body: 'DeleteProjectInput',
    response: { 200: 'DeleteProjectOutput', 480: 'InvalidInputException' },
    detail: {
      tags: [],
      description:
        ' Deletes a build project. When you delete a project, its builds are not deleted. ',
      operationId: 'DeleteProject',
    },
  })
