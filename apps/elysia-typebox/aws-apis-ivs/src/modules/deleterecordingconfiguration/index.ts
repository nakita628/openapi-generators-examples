import { Elysia, t } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { DeleterecordingconfigurationModel } from './model'

export const deleterecordingconfiguration = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/DeleteRecordingConfiguration', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DeleterecordingconfigurationModel.DeleteRecordingConfigurationHeaders,
    body: DeleterecordingconfigurationModel.DeleteRecordingConfigurationBody,
    response: {
      200: t.Void(),
      480: 'ResourceNotFoundException',
      481: 'InternalServerException',
      482: 'AccessDeniedException',
      483: 'ValidationException',
      484: 'ConflictException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes the recording configuration for the specified ARN.</p> <p>If you try to delete a recording configuration that is associated with a channel, you will get an error (409 ConflictException). To avoid this, for all channels that reference the recording configuration, first use <a>UpdateChannel</a> to set the <code>recordingConfigurationArn</code> field to an empty string, then use DeleteRecordingConfiguration.</p>',
      operationId: 'DeleteRecordingConfiguration',
    },
  })
