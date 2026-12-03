import { Elysia, t } from 'elysia'
import {
  ArnSchema,
  InvalidArnExceptionSchema,
  InvalidStateExceptionSchema,
  InvalidTagExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  UntagCertificateAuthorityRequestSchema,
} from '../../components/schemas'
import { XAmzTargetAcmprivatecaUntagcertificateauthorityModel } from './model'

export const xAmzTargetAcmprivatecaUntagcertificateauthority = new Elysia()
  .model({
    Arn: ArnSchema,
    InvalidArnException: InvalidArnExceptionSchema,
    InvalidStateException: InvalidStateExceptionSchema,
    InvalidTagException: InvalidTagExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    UntagCertificateAuthorityRequest: UntagCertificateAuthorityRequestSchema,
  })
  .post('/#X-Amz-Target=ACMPrivateCA.UntagCertificateAuthority', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAcmprivatecaUntagcertificateauthorityModel.UntagCertificateAuthorityHeaders,
    body: 'UntagCertificateAuthorityRequest',
    response: {
      200: t.Void(),
      480: 'ResourceNotFoundException',
      481: 'InvalidArnException',
      482: 'InvalidStateException',
      483: 'InvalidTagException',
    },
    detail: {
      tags: [],
      description:
        'Remove one or more tags from your private CA. A tag consists of a key-value pair. If you do not specify the value portion of the tag when calling this action, the tag will be removed regardless of value. If you specify a value, the tag is removed only if it is associated with the specified value. To add tags to a private CA, use the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_TagCertificateAuthority.html">TagCertificateAuthority</a>. Call the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_ListTags.html">ListTags</a> action to see what tags are associated with your CA. ',
      operationId: 'UntagCertificateAuthority',
    },
  })
