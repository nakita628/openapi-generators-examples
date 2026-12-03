import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AWSAccountIdSchema = type('string').and(/[0-9]{12}/)

export type AWSAccountId = typeof AWSAccountIdSchema.infer

export const AssociateMemberAccountRequestSchema = type({
  memberAccountId: type(AWSAccountIdSchema).and(
    type('unknown').describe(
      '(Discontinued) The ID of the Amazon Web Services account that you want to associate with Amazon Macie Classic as a member account.',
    ),
  ),
})

export type AssociateMemberAccountRequest = typeof AssociateMemberAccountRequestSchema.infer

export const InvalidInputExceptionSchema = type('unknown')

export type InvalidInputException = typeof InvalidInputExceptionSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const InternalExceptionSchema = type('unknown')

export type InternalException = typeof InternalExceptionSchema.infer

export const BucketNameSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
)

export type BucketName = typeof BucketNameSchema.infer

export const PrefixSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
)

export type Prefix = typeof PrefixSchema.infer

export const S3ResourceSchema = type({
  bucketName: type(BucketNameSchema).and(
    type('unknown').describe('(Discontinued) The name of the S3 bucket.'),
  ),
  'prefix?': type(PrefixSchema).and(
    type('unknown').describe('(Discontinued) The prefix of the S3 bucket.'),
  ),
}).describe(
  '(Discontinued) Contains information about the S3 resource. This data type is used as a request parameter in the <code>DisassociateS3Resources</code> action and can be used as a response parameter in the <code>AssociateS3Resources</code> and <code>UpdateS3Resources</code> actions. ',
)

export type S3Resource = typeof S3ResourceSchema.infer

export const ErrorCodeSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
  .describe('Error code for the exception')

export type ErrorCode = typeof ErrorCodeSchema.infer

export const ExceptionMessageSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
)

export type ExceptionMessage = typeof ExceptionMessageSchema.infer

export const FailedS3ResourceSchema = type({
  'failedItem?': type(S3ResourceSchema).and(
    type('unknown').describe('(Discontinued) The failed S3 resources.'),
  ),
  'errorCode?': type(ErrorCodeSchema).and(
    type('unknown').describe('(Discontinued) The status code of a failed item.'),
  ),
  'errorMessage?': type(ExceptionMessageSchema).and(
    type('unknown').describe('(Discontinued) The error message of a failed item.'),
  ),
}).describe('(Discontinued) Includes details about the failed S3 resources.')

export type FailedS3Resource = typeof FailedS3ResourceSchema.infer

export const FailedS3ResourcesSchema = type(FailedS3ResourceSchema).array()

export type FailedS3Resources = typeof FailedS3ResourcesSchema.infer

export const AssociateS3ResourcesResultSchema = type({
  'failedS3Resources?': type(FailedS3ResourcesSchema).and(
    type('unknown').describe(
      "(Discontinued) S3 resources that couldn't be associated with Amazon Macie Classic. An error code and an error message are provided for each failed item.",
    ),
  ),
})

export type AssociateS3ResourcesResult = typeof AssociateS3ResourcesResultSchema.infer

export const S3OneTimeClassificationTypeSchema = type("'FULL' | 'NONE'")

export type S3OneTimeClassificationType = typeof S3OneTimeClassificationTypeSchema.infer

export const S3ContinuousClassificationTypeSchema = type("'FULL'")

export type S3ContinuousClassificationType = typeof S3ContinuousClassificationTypeSchema.infer

export const ClassificationTypeSchema = type({
  oneTime: type(S3OneTimeClassificationTypeSchema).and(
    type('unknown').describe(
      '(Discontinued) A one-time classification of all of the existing objects in a specified S3 bucket. ',
    ),
  ),
  continuous: type(S3ContinuousClassificationTypeSchema).and(
    type('unknown').describe(
      '(Discontinued) A continuous classification of the objects that are added to a specified S3 bucket. Amazon Macie Classic begins performing continuous classification after a bucket is successfully associated with Macie Classic.',
    ),
  ),
}).describe(
  '(Discontinued) The classification type that Amazon Macie Classic applies to the associated S3 resources.',
)

export type ClassificationType = typeof ClassificationTypeSchema.infer

export const S3ResourceClassificationSchema = type({
  bucketName: type(BucketNameSchema).and(
    type('unknown').describe(
      '(Discontinued) The name of the S3 bucket that you want to associate with Amazon Macie Classic.',
    ),
  ),
  'prefix?': type(PrefixSchema).and(
    type('unknown').describe(
      '(Discontinued) The prefix of the S3 bucket that you want to associate with Amazon Macie Classic.',
    ),
  ),
  classificationType: type(ClassificationTypeSchema).and(
    type('unknown').describe(
      '(Discontinued) The classification type that you want to specify for the resource associated with Amazon Macie Classic. ',
    ),
  ),
}).describe(
  '(Discontinued) The S3 resources that you want to associate with Amazon Macie Classic for monitoring and data classification. This data type is used as a request parameter in the <code>AssociateS3Resources</code> action and a response parameter in the <code>ListS3Resources</code> action. ',
)

export type S3ResourceClassification = typeof S3ResourceClassificationSchema.infer

export const S3ResourcesClassificationSchema = type(S3ResourceClassificationSchema).array()

export type S3ResourcesClassification = typeof S3ResourcesClassificationSchema.infer

export const AssociateS3ResourcesRequestSchema = type({
  'memberAccountId?': type(AWSAccountIdSchema).and(
    type('unknown').describe(
      '(Discontinued) The ID of the Amazon Macie Classic member account whose resources you want to associate with Macie Classic.',
    ),
  ),
  s3Resources: type(S3ResourcesClassificationSchema).and(
    type('unknown').describe(
      '(Discontinued) The S3 resources that you want to associate with Amazon Macie Classic for monitoring and data classification.',
    ),
  ),
})

export type AssociateS3ResourcesRequest = typeof AssociateS3ResourcesRequestSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const DisassociateMemberAccountRequestSchema = type({
  memberAccountId: type(AWSAccountIdSchema).and(
    type('unknown').describe(
      '(Discontinued) The ID of the member account that you want to remove from Amazon Macie Classic.',
    ),
  ),
})

export type DisassociateMemberAccountRequest = typeof DisassociateMemberAccountRequestSchema.infer

export const DisassociateS3ResourcesResultSchema = type({
  'failedS3Resources?': type(FailedS3ResourcesSchema).and(
    type('unknown').describe(
      "(Discontinued) S3 resources that couldn't be removed from being monitored and classified by Amazon Macie Classic. An error code and an error message are provided for each failed item. ",
    ),
  ),
})

export type DisassociateS3ResourcesResult = typeof DisassociateS3ResourcesResultSchema.infer

export const S3ResourcesSchema = type(S3ResourceSchema).array()

export type S3Resources = typeof S3ResourcesSchema.infer

export const DisassociateS3ResourcesRequestSchema = type({
  'memberAccountId?': type(AWSAccountIdSchema).and(
    type('unknown').describe(
      '(Discontinued) The ID of the Amazon Macie Classic member account whose resources you want to remove from being monitored by Macie Classic.',
    ),
  ),
  associatedS3Resources: type(S3ResourcesSchema).and(
    type('unknown').describe(
      '(Discontinued) The S3 resources (buckets or prefixes) that you want to remove from being monitored and classified by Amazon Macie Classic.',
    ),
  ),
})

export type DisassociateS3ResourcesRequest = typeof DisassociateS3ResourcesRequestSchema.infer

export const MemberAccountSchema = type({
  'accountId?': type(AWSAccountIdSchema).and(
    type('unknown').describe(
      '(Discontinued) The Amazon Web Services account ID of the Amazon Macie Classic member account.',
    ),
  ),
}).describe('(Discontinued) Contains information about the Amazon Macie Classic member account.')

export type MemberAccount = typeof MemberAccountSchema.infer

export const MemberAccountsSchema = type(MemberAccountSchema).array()

export type MemberAccounts = typeof MemberAccountsSchema.infer

export const NextTokenSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
)

export type NextToken = typeof NextTokenSchema.infer

export const ListMemberAccountsResultSchema = type({
  'memberAccounts?': type(MemberAccountsSchema).and(
    type('unknown').describe(
      '(Discontinued) A list of the Amazon Macie Classic member accounts returned by the action. The current Macie Classic administrator account is also included in this list.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      '(Discontinued) When a response is generated, if there is more data to be listed, this parameter is present in the response and contains the value to use for the <code>nextToken</code> parameter in a subsequent pagination request. If there is no more data to be listed, this parameter is set to null. ',
    ),
  ),
})

export type ListMemberAccountsResult = typeof ListMemberAccountsResultSchema.infer

export const MaxResultsSchema = type('number.integer <= 250')

export type MaxResults = typeof MaxResultsSchema.infer

export const ListMemberAccountsRequestSchema = type({
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      '(Discontinued) Use this parameter when paginating results. Set the value of this parameter to null on your first call to the <code>ListMemberAccounts</code> action. Subsequent calls to the action fill <code>nextToken</code> in the request with the value of <code>nextToken</code> from the previous response to continue listing data.',
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      '(Discontinued) Use this parameter to indicate the maximum number of items that you want in the response. The default value is 250.',
    ),
  ),
})

export type ListMemberAccountsRequest = typeof ListMemberAccountsRequestSchema.infer

export const ListS3ResourcesResultSchema = type({
  's3Resources?': type(S3ResourcesClassificationSchema).and(
    type('unknown').describe(
      '(Discontinued) A list of the associated S3 resources returned by the action.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      '(Discontinued) When a response is generated, if there is more data to be listed, this parameter is present in the response and contains the value to use for the <code>nextToken</code> parameter in a subsequent pagination request. If there is no more data to be listed, this parameter is set to null. ',
    ),
  ),
})

export type ListS3ResourcesResult = typeof ListS3ResourcesResultSchema.infer

export const ListS3ResourcesRequestSchema = type({
  'memberAccountId?': type(AWSAccountIdSchema).and(
    type('unknown').describe(
      '(Discontinued) The Amazon Macie Classic member account ID whose associated S3 resources you want to list. ',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      '(Discontinued) Use this parameter when paginating results. Set its value to null on your first call to the <code>ListS3Resources</code> action. Subsequent calls to the action fill <code>nextToken</code> in the request with the value of <code>nextToken</code> from the previous response to continue listing data. ',
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      '(Discontinued) Use this parameter to indicate the maximum number of items that you want in the response. The default value is 250. ',
    ),
  ),
})

export type ListS3ResourcesRequest = typeof ListS3ResourcesRequestSchema.infer

export const UpdateS3ResourcesResultSchema = type({
  'failedS3Resources?': type(FailedS3ResourcesSchema).and(
    type('unknown').describe(
      "(Discontinued) The S3 resources whose classification types can't be updated. An error code and an error message are provided for each failed item.",
    ),
  ),
})

export type UpdateS3ResourcesResult = typeof UpdateS3ResourcesResultSchema.infer

export const ClassificationTypeUpdateSchema = type({
  'oneTime?': type(S3OneTimeClassificationTypeSchema).and(
    type('unknown').describe(
      '(Discontinued) A one-time classification of all of the existing objects in a specified S3 bucket. ',
    ),
  ),
  'continuous?': type(S3ContinuousClassificationTypeSchema).and(
    type('unknown').describe(
      '(Discontinued) A continuous classification of the objects that are added to a specified S3 bucket. Amazon Macie Classic begins performing continuous classification after a bucket is successfully associated with Macie Classic. ',
    ),
  ),
}).describe(
  '(Discontinued) The classification type that Amazon Macie Classic applies to the associated S3 resources. At least one of the classification types (<code>oneTime</code> or <code>continuous</code>) must be specified. ',
)

export type ClassificationTypeUpdate = typeof ClassificationTypeUpdateSchema.infer

export const S3ResourceClassificationUpdateSchema = type({
  bucketName: type(BucketNameSchema).and(
    type('unknown').describe(
      '(Discontinued) The name of the S3 bucket whose classification types you want to update.',
    ),
  ),
  'prefix?': type(PrefixSchema).and(
    type('unknown').describe(
      '(Discontinued) The prefix of the S3 bucket whose classification types you want to update.',
    ),
  ),
  classificationTypeUpdate: type(ClassificationTypeUpdateSchema).and(
    type('unknown').describe(
      '(Discontinued) The classification type that you want to update for the resource associated with Amazon Macie Classic. ',
    ),
  ),
}).describe(
  '(Discontinued) The S3 resources whose classification types you want to update. This data type is used as a request parameter in the <code>UpdateS3Resources</code> action. ',
)

export type S3ResourceClassificationUpdate = typeof S3ResourceClassificationUpdateSchema.infer

export const S3ResourcesClassificationUpdateSchema = type(
  S3ResourceClassificationUpdateSchema,
).array()

export type S3ResourcesClassificationUpdate = typeof S3ResourcesClassificationUpdateSchema.infer

export const UpdateS3ResourcesRequestSchema = type({
  'memberAccountId?': type(AWSAccountIdSchema).and(
    type('unknown').describe(
      "(Discontinued) The Amazon Web Services account ID of the Amazon Macie Classic member account whose S3 resources' classification types you want to update.",
    ),
  ),
  s3ResourcesUpdate: type(S3ResourcesClassificationUpdateSchema).and(
    type('unknown').describe(
      '(Discontinued) The S3 resources whose classification types you want to update.',
    ),
  ),
})

export type UpdateS3ResourcesRequest = typeof UpdateS3ResourcesRequestSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetMacieServiceAssociateMemberAccountHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'MacieService.AssociateMemberAccount'",
    })['~standard'],
  },
  json: { '~standard': AssociateMemberAccountRequestSchema['~standard'] },
})

export const postXAmzTargetMacieServiceAssociateS3ResourcesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'MacieService.AssociateS3Resources'",
    })['~standard'],
  },
  json: { '~standard': AssociateS3ResourcesRequestSchema['~standard'] },
  response: { '~standard': AssociateS3ResourcesResultSchema['~standard'] },
})

export const postXAmzTargetMacieServiceDisassociateMemberAccountHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'MacieService.DisassociateMemberAccount'",
    })['~standard'],
  },
  json: { '~standard': DisassociateMemberAccountRequestSchema['~standard'] },
})

export const postXAmzTargetMacieServiceDisassociateS3ResourcesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'MacieService.DisassociateS3Resources'",
    })['~standard'],
  },
  json: { '~standard': DisassociateS3ResourcesRequestSchema['~standard'] },
  response: { '~standard': DisassociateS3ResourcesResultSchema['~standard'] },
})

export const postXAmzTargetMacieServiceListMemberAccountsHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'MacieService.ListMemberAccounts'",
    })['~standard'],
  },
  json: { '~standard': ListMemberAccountsRequestSchema['~standard'] },
  response: { '~standard': ListMemberAccountsResultSchema['~standard'] },
})

export const postXAmzTargetMacieServiceListS3ResourcesHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'MacieService.ListS3Resources'",
    })['~standard'],
  },
  json: { '~standard': ListS3ResourcesRequestSchema['~standard'] },
  response: { '~standard': ListS3ResourcesResultSchema['~standard'] },
})

export const postXAmzTargetMacieServiceUpdateS3ResourcesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'MacieService.UpdateS3Resources'",
    })['~standard'],
  },
  json: { '~standard': UpdateS3ResourcesRequestSchema['~standard'] },
  response: { '~standard': UpdateS3ResourcesResultSchema['~standard'] },
})
