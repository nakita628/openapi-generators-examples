import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  InternalServerExceptionSchema,
  ThrottlingExceptionSchema,
  UpdateDetectorVersionMetadataRequestSchema,
  UpdateDetectorVersionMetadataResultSchema,
  ValidationExceptionSchema,
  DescriptionSchema,
  IdentifierSchema,
  WholeNumberVersionStringSchema,
} from '../../components/schemas'
import { XAmzTargetAwshawksnestservicefacadeUpdatedetectorversionmetadataModel } from './model'

export const xAmzTargetAwshawksnestservicefacadeUpdatedetectorversionmetadata = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    InternalServerException: InternalServerExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateDetectorVersionMetadataRequest: UpdateDetectorVersionMetadataRequestSchema,
    UpdateDetectorVersionMetadataResult: UpdateDetectorVersionMetadataResultSchema,
    ValidationException: ValidationExceptionSchema,
    Description: DescriptionSchema,
    Identifier: IdentifierSchema,
    WholeNumberVersionString: WholeNumberVersionStringSchema,
  })
  .post(
    '/#X-Amz-Target=AWSHawksNestServiceFacade.UpdateDetectorVersionMetadata',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwshawksnestservicefacadeUpdatedetectorversionmetadataModel.UpdateDetectorVersionMetadataHeaders,
      body: 'UpdateDetectorVersionMetadataRequest',
      response: {
        200: 'UpdateDetectorVersionMetadataResult',
        480: 'ValidationException',
        481: 'InternalServerException',
        482: 'ThrottlingException',
        483: 'AccessDeniedException',
        484: 'ConflictException',
      },
      detail: {
        tags: [],
        description:
          "Updates the detector version's description. You can update the metadata for any detector version (<code>DRAFT, ACTIVE,</code> or <code>INACTIVE</code>). ",
        operationId: 'UpdateDetectorVersionMetadata',
      },
    },
  )
