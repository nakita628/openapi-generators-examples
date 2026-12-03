import { Elysia } from 'elysia'
import {
  ConformancePackArnSchema,
  ConformancePackInputParameterSchema,
  ConformancePackInputParametersSchema,
  ConformancePackNameSchema,
  ConformancePackTemplateValidationExceptionSchema,
  DeliveryS3BucketSchema,
  DeliveryS3KeyPrefixSchema,
  InsufficientPermissionsExceptionSchema,
  InvalidParameterValueExceptionSchema,
  MaxNumberOfConformancePacksExceededExceptionSchema,
  ParameterNameSchema,
  ParameterValueSchema,
  PutConformancePackRequestSchema,
  PutConformancePackResponseSchema,
  ResourceInUseExceptionSchema,
  SSMDocumentNameSchema,
  SSMDocumentVersionSchema,
  TemplateBodySchema,
  TemplateS3UriSchema,
  TemplateSSMDocumentDetailsSchema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveservicePutconformancepackModel } from './model'

export const xAmzTargetStarlingdoveservicePutconformancepack = new Elysia()
  .model({
    ConformancePackArn: ConformancePackArnSchema,
    ConformancePackInputParameter: ConformancePackInputParameterSchema,
    ConformancePackInputParameters: ConformancePackInputParametersSchema,
    ConformancePackName: ConformancePackNameSchema,
    ConformancePackTemplateValidationException: ConformancePackTemplateValidationExceptionSchema,
    DeliveryS3Bucket: DeliveryS3BucketSchema,
    DeliveryS3KeyPrefix: DeliveryS3KeyPrefixSchema,
    InsufficientPermissionsException: InsufficientPermissionsExceptionSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    MaxNumberOfConformancePacksExceededException:
      MaxNumberOfConformancePacksExceededExceptionSchema,
    ParameterName: ParameterNameSchema,
    ParameterValue: ParameterValueSchema,
    PutConformancePackRequest: PutConformancePackRequestSchema,
    PutConformancePackResponse: PutConformancePackResponseSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    SSMDocumentName: SSMDocumentNameSchema,
    SSMDocumentVersion: SSMDocumentVersionSchema,
    TemplateBody: TemplateBodySchema,
    TemplateS3Uri: TemplateS3UriSchema,
    TemplateSSMDocumentDetails: TemplateSSMDocumentDetailsSchema,
  })
  .post('/#X-Amz-Target=StarlingDoveService.PutConformancePack', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetStarlingdoveservicePutconformancepackModel.PutConformancePackHeaders,
    body: 'PutConformancePackRequest',
    response: {
      200: 'PutConformancePackResponse',
      480: 'InsufficientPermissionsException',
      481: 'ConformancePackTemplateValidationException',
      482: 'ResourceInUseException',
      483: 'InvalidParameterValueException',
      484: 'MaxNumberOfConformancePacksExceededException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates or updates a conformance pack. A conformance pack is a collection of Config rules that can be easily deployed in an account and a region and across an organization. For information on how many conformance packs you can have per account, see <a href="https://docs.aws.amazon.com/config/latest/developerguide/configlimits.html"> <b>Service Limits</b> </a> in the Config Developer Guide.</p> <p>This API creates a service-linked role <code>AWSServiceRoleForConfigConforms</code> in your account. The service-linked role is created only when the role does not exist in your account. </p> <note> <p>You must specify only one of the follow parameters: <code>TemplateS3Uri</code>, <code>TemplateBody</code> or <code>TemplateSSMDocumentDetails</code>.</p> </note>',
      operationId: 'PutConformancePack',
    },
  })
