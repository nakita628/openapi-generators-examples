import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  DeleteEnvironmentTemplateVersionInputSchema,
  DeleteEnvironmentTemplateVersionOutputSchema,
  DescriptionSchema,
  EnvironmentTemplateVersionSchema,
  EnvironmentTemplateVersionArnSchema,
  InternalServerExceptionSchema,
  ResourceNameSchema,
  ResourceNotFoundExceptionSchema,
  StatusMessageSchema,
  TemplateSchemaSchema,
  TemplateVersionPartSchema,
  TemplateVersionStatusSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsproton20200720DeleteenvironmenttemplateversionModel } from './model'

export const xAmzTargetAwsproton20200720Deleteenvironmenttemplateversion = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    DeleteEnvironmentTemplateVersionInput: DeleteEnvironmentTemplateVersionInputSchema,
    DeleteEnvironmentTemplateVersionOutput: DeleteEnvironmentTemplateVersionOutputSchema,
    Description: DescriptionSchema,
    EnvironmentTemplateVersion: EnvironmentTemplateVersionSchema,
    EnvironmentTemplateVersionArn: EnvironmentTemplateVersionArnSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceName: ResourceNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StatusMessage: StatusMessageSchema,
    TemplateSchema: TemplateSchemaSchema,
    TemplateVersionPart: TemplateVersionPartSchema,
    TemplateVersionStatus: TemplateVersionStatusSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AwsProton20200720.DeleteEnvironmentTemplateVersion',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsproton20200720DeleteenvironmenttemplateversionModel.DeleteEnvironmentTemplateVersionHeaders,
      body: 'DeleteEnvironmentTemplateVersionInput',
      response: {
        200: 'DeleteEnvironmentTemplateVersionOutput',
        480: 'ValidationException',
        481: 'AccessDeniedException',
        482: 'ThrottlingException',
        483: 'ConflictException',
        484: 'ResourceNotFoundException',
        485: 'InternalServerException',
      },
      detail: {
        tags: [],
        description:
          "<p>If no other minor versions of an environment template exist, delete a major version of the environment template if it's not the <code>Recommended</code> version. Delete the <code>Recommended</code> version of the environment template if no other major versions or minor versions of the environment template exist. A major version of an environment template is a version that's not backward compatible.</p> <p>Delete a minor version of an environment template if it <i>isn't</i> the <code>Recommended</code> version. Delete a <code>Recommended</code> minor version of the environment template if no other minor versions of the environment template exist. A minor version of an environment template is a version that's backward compatible.</p>",
        operationId: 'DeleteEnvironmentTemplateVersion',
      },
    },
  )
