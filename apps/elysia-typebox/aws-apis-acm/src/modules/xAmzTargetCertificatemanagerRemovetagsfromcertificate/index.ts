import { Elysia, t } from 'elysia'
import {
  ArnSchema,
  InvalidArnExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidTagExceptionSchema,
  RemoveTagsFromCertificateRequestSchema,
  ResourceNotFoundExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagPolicyExceptionSchema,
  TagValueSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCertificatemanagerRemovetagsfromcertificateModel } from './model'

export const xAmzTargetCertificatemanagerRemovetagsfromcertificate = new Elysia()
  .model({
    Arn: ArnSchema,
    InvalidArnException: InvalidArnExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidTagException: InvalidTagExceptionSchema,
    RemoveTagsFromCertificateRequest: RemoveTagsFromCertificateRequestSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagPolicyException: TagPolicyExceptionSchema,
    TagValue: TagValueSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post('/#X-Amz-Target=CertificateManager.RemoveTagsFromCertificate', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetCertificatemanagerRemovetagsfromcertificateModel.RemoveTagsFromCertificateHeaders,
    body: 'RemoveTagsFromCertificateRequest',
    response: {
      200: t.Void(),
      480: 'ResourceNotFoundException',
      481: 'InvalidArnException',
      482: 'InvalidTagException',
      483: 'TagPolicyException',
      484: 'InvalidParameterException',
      485: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        '<p>Remove one or more tags from an ACM certificate. A tag consists of a key-value pair. If you do not specify the value portion of the tag when calling this function, the tag will be removed regardless of value. If you specify a value, the tag is removed only if it is associated with the specified value. </p> <p>To add tags to a certificate, use the <a>AddTagsToCertificate</a> action. To view all of the tags that have been applied to a specific ACM certificate, use the <a>ListTagsForCertificate</a> action. </p>',
      operationId: 'RemoveTagsFromCertificate',
    },
  })
