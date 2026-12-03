import { Elysia } from 'elysia'
import {
  AWSAccountIdSchema,
  AccessDeniedExceptionSchema,
  BucketNameSchema,
  DisassociateS3ResourcesRequestSchema,
  DisassociateS3ResourcesResultSchema,
  ErrorCodeSchema,
  ExceptionMessageSchema,
  FailedS3ResourceSchema,
  FailedS3ResourcesSchema,
  InternalExceptionSchema,
  InvalidInputExceptionSchema,
  PrefixSchema,
  S3ResourceSchema,
  S3ResourcesSchema,
} from '../../components/schemas'
import { XAmzTargetMacieserviceDisassociates3resourcesModel } from './model'

export const xAmzTargetMacieserviceDisassociates3resources = new Elysia()
  .model({
    AWSAccountId: AWSAccountIdSchema,
    AccessDeniedException: AccessDeniedExceptionSchema,
    BucketName: BucketNameSchema,
    DisassociateS3ResourcesRequest: DisassociateS3ResourcesRequestSchema,
    DisassociateS3ResourcesResult: DisassociateS3ResourcesResultSchema,
    ErrorCode: ErrorCodeSchema,
    ExceptionMessage: ExceptionMessageSchema,
    FailedS3Resource: FailedS3ResourceSchema,
    FailedS3Resources: FailedS3ResourcesSchema,
    InternalException: InternalExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    Prefix: PrefixSchema,
    S3Resource: S3ResourceSchema,
    S3Resources: S3ResourcesSchema,
  })
  .post('/#X-Amz-Target=MacieService.DisassociateS3Resources', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetMacieserviceDisassociates3resourcesModel.DisassociateS3ResourcesHeaders,
    body: 'DisassociateS3ResourcesRequest',
    response: {
      200: 'DisassociateS3ResourcesResult',
      480: 'InvalidInputException',
      481: 'AccessDeniedException',
      482: 'InternalException',
    },
    detail: {
      tags: [],
      description:
        "(Discontinued) Removes specified S3 resources from being monitored by Amazon Macie Classic. If <code>memberAccountId</code> isn't specified, the action removes specified S3 resources from Macie Classic for the current Macie Classic administrator account. If <code>memberAccountId</code> is specified, the action removes specified S3 resources from Macie Classic for the specified member account.",
      operationId: 'DisassociateS3Resources',
    },
  })
