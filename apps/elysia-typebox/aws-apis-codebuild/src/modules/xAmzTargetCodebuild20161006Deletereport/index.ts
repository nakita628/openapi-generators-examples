import { Elysia } from 'elysia'
import {
  DeleteReportInputSchema,
  DeleteReportOutputSchema,
  InvalidInputExceptionSchema,
  NonEmptyStringSchema,
} from '../../components/schemas'
import { XAmzTargetCodebuild20161006DeletereportModel } from './model'

export const xAmzTargetCodebuild20161006Deletereport = new Elysia()
  .model({
    DeleteReportInput: DeleteReportInputSchema,
    DeleteReportOutput: DeleteReportOutputSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NonEmptyString: NonEmptyStringSchema,
  })
  .post('/#X-Amz-Target=CodeBuild_20161006.DeleteReport', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodebuild20161006DeletereportModel.DeleteReportHeaders,
    body: 'DeleteReportInput',
    response: { 200: 'DeleteReportOutput', 480: 'InvalidInputException' },
    detail: { tags: [], description: ' Deletes a report. ', operationId: 'DeleteReport' },
  })
