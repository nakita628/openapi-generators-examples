import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  CheckSchemaVersionValidityInputSchema,
  CheckSchemaVersionValidityResponseSchema,
  DataFormatSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  IsVersionValidSchema,
  SchemaDefinitionStringSchema,
  SchemaValidationErrorSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueCheckschemaversionvalidityModel } from './model'

export const xAmzTargetAwsglueCheckschemaversionvalidity = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    CheckSchemaVersionValidityInput: CheckSchemaVersionValidityInputSchema,
    CheckSchemaVersionValidityResponse: CheckSchemaVersionValidityResponseSchema,
    DataFormat: DataFormatSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    IsVersionValid: IsVersionValidSchema,
    SchemaDefinitionString: SchemaDefinitionStringSchema,
    SchemaValidationError: SchemaValidationErrorSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.CheckSchemaVersionValidity', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueCheckschemaversionvalidityModel.CheckSchemaVersionValidityHeaders,
    body: 'CheckSchemaVersionValidityInput',
    response: {
      200: 'CheckSchemaVersionValidityResponse',
      480: 'InvalidInputException',
      481: 'AccessDeniedException',
      482: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        'Validates the supplied schema. This call has no side effects, it simply validates using the supplied schema using <code>DataFormat</code> as the format. Since it does not take a schema set name, no compatibility checks are performed.',
      operationId: 'CheckSchemaVersionValidity',
    },
  })
