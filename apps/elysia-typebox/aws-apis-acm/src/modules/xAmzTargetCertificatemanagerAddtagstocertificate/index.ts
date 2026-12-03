import { Elysia, t } from 'elysia'
import {
  AddTagsToCertificateRequestSchema,
  ArnSchema,
  InvalidArnExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidTagExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagPolicyExceptionSchema,
  TagValueSchema,
  ThrottlingExceptionSchema,
  TooManyTagsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCertificatemanagerAddtagstocertificateModel } from './model'

export const xAmzTargetCertificatemanagerAddtagstocertificate = new Elysia()
  .model({
    AddTagsToCertificateRequest: AddTagsToCertificateRequestSchema,
    Arn: ArnSchema,
    InvalidArnException: InvalidArnExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidTagException: InvalidTagExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagPolicyException: TagPolicyExceptionSchema,
    TagValue: TagValueSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    TooManyTagsException: TooManyTagsExceptionSchema,
  })
  .post('/#X-Amz-Target=CertificateManager.AddTagsToCertificate', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCertificatemanagerAddtagstocertificateModel.AddTagsToCertificateHeaders,
    body: 'AddTagsToCertificateRequest',
    response: {
      200: t.Void(),
      480: 'ResourceNotFoundException',
      481: 'InvalidArnException',
      482: 'InvalidTagException',
      483: 'TooManyTagsException',
      484: 'TagPolicyException',
      485: 'InvalidParameterException',
      486: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        '<p>Adds one or more tags to an ACM certificate. Tags are labels that you can use to identify and organize your Amazon Web Services resources. Each tag consists of a <code>key</code> and an optional <code>value</code>. You specify the certificate on input by its Amazon Resource Name (ARN). You specify the tag by using a key-value pair. </p> <p>You can apply a tag to just one certificate if you want to identify a specific characteristic of that certificate, or you can apply the same tag to multiple certificates if you want to filter for a common relationship among those certificates. Similarly, you can apply the same tag to multiple resources if you want to specify a relationship among those resources. For example, you can add the same tag to an ACM certificate and an Elastic Load Balancing load balancer to indicate that they are both used by the same website. For more information, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/tags.html">Tagging ACM certificates</a>. </p> <p>To remove one or more tags, use the <a>RemoveTagsFromCertificate</a> action. To view all of the tags that have been applied to the certificate, use the <a>ListTagsForCertificate</a> action. </p>',
      operationId: 'AddTagsToCertificate',
    },
  })
