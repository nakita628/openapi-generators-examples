import { Elysia } from 'elysia'
import {
  BooleanSchema,
  DeleteReportGroupInputSchema,
  DeleteReportGroupOutputSchema,
  InvalidInputExceptionSchema,
  NonEmptyStringSchema,
} from '../../components/schemas'
import { XAmzTargetCodebuild20161006DeletereportgroupModel } from './model'

export const xAmzTargetCodebuild20161006Deletereportgroup = new Elysia()
  .model({
    Boolean: BooleanSchema,
    DeleteReportGroupInput: DeleteReportGroupInputSchema,
    DeleteReportGroupOutput: DeleteReportGroupOutputSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NonEmptyString: NonEmptyStringSchema,
  })
  .post('/#X-Amz-Target=CodeBuild_20161006.DeleteReportGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodebuild20161006DeletereportgroupModel.DeleteReportGroupHeaders,
    body: 'DeleteReportGroupInput',
    response: { 200: 'DeleteReportGroupOutput', 480: 'InvalidInputException' },
    detail: {
      tags: [],
      description:
        'Deletes a report group. Before you delete a report group, you must delete its reports. ',
      operationId: 'DeleteReportGroup',
    },
  })
