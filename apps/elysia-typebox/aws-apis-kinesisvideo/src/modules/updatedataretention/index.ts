import { Elysia } from 'elysia'
import {
  ClientLimitExceededExceptionSchema,
  InvalidArgumentExceptionSchema,
  NotAuthorizedExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  UpdateDataRetentionOutputSchema,
  VersionMismatchExceptionSchema,
} from '../../components/schemas'
import { UpdatedataretentionModel } from './model'

export const updatedataretention = new Elysia()
  .model({
    ClientLimitExceededException: ClientLimitExceededExceptionSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    UpdateDataRetentionOutput: UpdateDataRetentionOutputSchema,
    VersionMismatchException: VersionMismatchExceptionSchema,
  })
  .post('/updateDataRetention', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UpdatedataretentionModel.UpdateDataRetentionHeaders,
    body: UpdatedataretentionModel.UpdateDataRetentionBody,
    response: {
      200: 'UpdateDataRetentionOutput',
      480: 'ClientLimitExceededException',
      481: 'InvalidArgumentException',
      482: 'ResourceNotFoundException',
      483: 'ResourceInUseException',
      484: 'NotAuthorizedException',
      485: 'VersionMismatchException',
    },
    detail: {
      tags: [],
      description:
        "<p> Increases or decreases the stream's data retention period by the value that you specify. To indicate whether you want to increase or decrease the data retention period, specify the <code>Operation</code> parameter in the request body. In the request, you must specify either the <code>StreamName</code> or the <code>StreamARN</code>. </p> <note> <p>The retention period that you specify replaces the current value.</p> </note> <p>This operation requires permission for the <code>KinesisVideo:UpdateDataRetention</code> action.</p> <p>Changing the data retention period affects the data in the stream as follows:</p> <ul> <li> <p>If the data retention period is increased, existing data is retained for the new retention period. For example, if the data retention period is increased from one hour to seven hours, all existing data is retained for seven hours.</p> </li> <li> <p>If the data retention period is decreased, existing data is retained for the new retention period. For example, if the data retention period is decreased from seven hours to one hour, all existing data is retained for one hour, and any data older than one hour is deleted immediately.</p> </li> </ul>",
      operationId: 'UpdateDataRetention',
    },
  })
