import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DeleteIncidentRecordOutputSchema,
  InternalServerExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { DeleteincidentrecordModel } from './model'

export const deleteincidentrecord = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DeleteIncidentRecordOutput: DeleteIncidentRecordOutputSchema,
    InternalServerException: InternalServerExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/deleteIncidentRecord', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DeleteincidentrecordModel.DeleteIncidentRecordHeaders,
    body: DeleteincidentrecordModel.DeleteIncidentRecordBody,
    response: {
      204: 'DeleteIncidentRecordOutput',
      480: 'ThrottlingException',
      481: 'AccessDeniedException',
      482: 'ValidationException',
      483: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Delete an incident record from Incident Manager. ',
      operationId: 'DeleteIncidentRecord',
    },
  })
