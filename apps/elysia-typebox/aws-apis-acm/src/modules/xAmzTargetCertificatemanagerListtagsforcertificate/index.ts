import { Elysia } from 'elysia'
import {
  ArnSchema,
  InvalidArnExceptionSchema,
  ListTagsForCertificateRequestSchema,
  ListTagsForCertificateResponseSchema,
  ResourceNotFoundExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetCertificatemanagerListtagsforcertificateModel } from './model'

export const xAmzTargetCertificatemanagerListtagsforcertificate = new Elysia()
  .model({
    Arn: ArnSchema,
    InvalidArnException: InvalidArnExceptionSchema,
    ListTagsForCertificateRequest: ListTagsForCertificateRequestSchema,
    ListTagsForCertificateResponse: ListTagsForCertificateResponseSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=CertificateManager.ListTagsForCertificate', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCertificatemanagerListtagsforcertificateModel.ListTagsForCertificateHeaders,
    body: 'ListTagsForCertificateRequest',
    response: {
      200: 'ListTagsForCertificateResponse',
      480: 'ResourceNotFoundException',
      481: 'InvalidArnException',
    },
    detail: {
      tags: [],
      description:
        "Lists the tags that have been applied to the ACM certificate. Use the certificate's Amazon Resource Name (ARN) to specify the certificate. To add a tag to an ACM certificate, use the <a>AddTagsToCertificate</a> action. To delete a tag, use the <a>RemoveTagsFromCertificate</a> action. ",
      operationId: 'ListTagsForCertificate',
    },
  })
