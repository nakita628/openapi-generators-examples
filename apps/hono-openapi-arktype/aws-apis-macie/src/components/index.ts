import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AWSAccountIdSchema = type('string')
  .and(/[0-9]{12}/)
  .configure({ ref: 'AWSAccountId' })

export type AWSAccountId = typeof AWSAccountIdSchema.infer

export const AssociateMemberAccountRequestSchema = type({
  memberAccountId: type(AWSAccountIdSchema).and(
    type('unknown').describe(
      '(Discontinued) The ID of the Amazon Web Services account that you want to associate with Amazon Macie Classic as a member account.',
    ),
  ),
}).configure({ ref: 'AssociateMemberAccountRequest' })

export type AssociateMemberAccountRequest = typeof AssociateMemberAccountRequestSchema.infer

export const InvalidInputExceptionSchema = type('unknown').configure({
  ref: 'InvalidInputException',
})

export type InvalidInputException = typeof InvalidInputExceptionSchema.infer

export const LimitExceededExceptionSchema = type('unknown').configure({
  ref: 'LimitExceededException',
})

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const InternalExceptionSchema = type('unknown').configure({ ref: 'InternalException' })

export type InternalException = typeof InternalExceptionSchema.infer

export const BucketNameSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
  .configure({ ref: 'BucketName' })

export type BucketName = typeof BucketNameSchema.infer

export const PrefixSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
  .configure({ ref: 'Prefix' })

export type Prefix = typeof PrefixSchema.infer

export const S3ResourceSchema = type({
  bucketName: type(BucketNameSchema).and(
    type('unknown').describe('(Discontinued) The name of the S3 bucket.'),
  ),
  'prefix?': type(PrefixSchema).and(
    type('unknown').describe('(Discontinued) The prefix of the S3 bucket.'),
  ),
})
  .describe(
    '(Discontinued) Contains information about the S3 resource. This data type is used as a request parameter in the <code>DisassociateS3Resources</code> action and can be used as a response parameter in the <code>AssociateS3Resources</code> and <code>UpdateS3Resources</code> actions. ',
  )
  .configure({ ref: 'S3Resource' })

export type S3Resource = typeof S3ResourceSchema.infer

export const ErrorCodeSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
  .describe('Error code for the exception')
  .configure({ ref: 'ErrorCode' })

export type ErrorCode = typeof ErrorCodeSchema.infer

export const ExceptionMessageSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
  .configure({ ref: 'ExceptionMessage' })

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
})
  .describe('(Discontinued) Includes details about the failed S3 resources.')
  .configure({ ref: 'FailedS3Resource' })

export type FailedS3Resource = typeof FailedS3ResourceSchema.infer

export const FailedS3ResourcesSchema = type(FailedS3ResourceSchema)
  .array()
  .configure({ ref: 'FailedS3Resources' })

export type FailedS3Resources = typeof FailedS3ResourcesSchema.infer

export const AssociateS3ResourcesResultSchema = type({
  'failedS3Resources?': type(FailedS3ResourcesSchema).and(
    type('unknown').describe(
      "(Discontinued) S3 resources that couldn't be associated with Amazon Macie Classic. An error code and an error message are provided for each failed item.",
    ),
  ),
}).configure({ ref: 'AssociateS3ResourcesResult' })

export type AssociateS3ResourcesResult = typeof AssociateS3ResourcesResultSchema.infer

export const S3OneTimeClassificationTypeSchema = type("'FULL' | 'NONE'").configure({
  ref: 'S3OneTimeClassificationType',
})

export type S3OneTimeClassificationType = typeof S3OneTimeClassificationTypeSchema.infer

export const S3ContinuousClassificationTypeSchema = type("'FULL'").configure({
  ref: 'S3ContinuousClassificationType',
})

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
})
  .describe(
    '(Discontinued) The classification type that Amazon Macie Classic applies to the associated S3 resources.',
  )
  .configure({ ref: 'ClassificationType' })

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
})
  .describe(
    '(Discontinued) The S3 resources that you want to associate with Amazon Macie Classic for monitoring and data classification. This data type is used as a request parameter in the <code>AssociateS3Resources</code> action and a response parameter in the <code>ListS3Resources</code> action. ',
  )
  .configure({ ref: 'S3ResourceClassification' })

export type S3ResourceClassification = typeof S3ResourceClassificationSchema.infer

export const S3ResourcesClassificationSchema = type(S3ResourceClassificationSchema)
  .array()
  .configure({ ref: 'S3ResourcesClassification' })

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
}).configure({ ref: 'AssociateS3ResourcesRequest' })

export type AssociateS3ResourcesRequest = typeof AssociateS3ResourcesRequestSchema.infer

export const AccessDeniedExceptionSchema = type('unknown').configure({
  ref: 'AccessDeniedException',
})

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const DisassociateMemberAccountRequestSchema = type({
  memberAccountId: type(AWSAccountIdSchema).and(
    type('unknown').describe(
      '(Discontinued) The ID of the member account that you want to remove from Amazon Macie Classic.',
    ),
  ),
}).configure({ ref: 'DisassociateMemberAccountRequest' })

export type DisassociateMemberAccountRequest = typeof DisassociateMemberAccountRequestSchema.infer

export const DisassociateS3ResourcesResultSchema = type({
  'failedS3Resources?': type(FailedS3ResourcesSchema).and(
    type('unknown').describe(
      "(Discontinued) S3 resources that couldn't be removed from being monitored and classified by Amazon Macie Classic. An error code and an error message are provided for each failed item. ",
    ),
  ),
}).configure({ ref: 'DisassociateS3ResourcesResult' })

export type DisassociateS3ResourcesResult = typeof DisassociateS3ResourcesResultSchema.infer

export const S3ResourcesSchema = type(S3ResourceSchema).array().configure({ ref: 'S3Resources' })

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
}).configure({ ref: 'DisassociateS3ResourcesRequest' })

export type DisassociateS3ResourcesRequest = typeof DisassociateS3ResourcesRequestSchema.infer

export const MemberAccountSchema = type({
  'accountId?': type(AWSAccountIdSchema).and(
    type('unknown').describe(
      '(Discontinued) The Amazon Web Services account ID of the Amazon Macie Classic member account.',
    ),
  ),
})
  .describe('(Discontinued) Contains information about the Amazon Macie Classic member account.')
  .configure({ ref: 'MemberAccount' })

export type MemberAccount = typeof MemberAccountSchema.infer

export const MemberAccountsSchema = type(MemberAccountSchema)
  .array()
  .configure({ ref: 'MemberAccounts' })

export type MemberAccounts = typeof MemberAccountsSchema.infer

export const NextTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
  .configure({ ref: 'NextToken' })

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
}).configure({ ref: 'ListMemberAccountsResult' })

export type ListMemberAccountsResult = typeof ListMemberAccountsResultSchema.infer

export const MaxResultsSchema = type('number.integer <= 250').configure({ ref: 'MaxResults' })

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
}).configure({ ref: 'ListMemberAccountsRequest' })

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
}).configure({ ref: 'ListS3ResourcesResult' })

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
}).configure({ ref: 'ListS3ResourcesRequest' })

export type ListS3ResourcesRequest = typeof ListS3ResourcesRequestSchema.infer

export const UpdateS3ResourcesResultSchema = type({
  'failedS3Resources?': type(FailedS3ResourcesSchema).and(
    type('unknown').describe(
      "(Discontinued) The S3 resources whose classification types can't be updated. An error code and an error message are provided for each failed item.",
    ),
  ),
}).configure({ ref: 'UpdateS3ResourcesResult' })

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
})
  .describe(
    '(Discontinued) The classification type that Amazon Macie Classic applies to the associated S3 resources. At least one of the classification types (<code>oneTime</code> or <code>continuous</code>) must be specified. ',
  )
  .configure({ ref: 'ClassificationTypeUpdate' })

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
})
  .describe(
    '(Discontinued) The S3 resources whose classification types you want to update. This data type is used as a request parameter in the <code>UpdateS3Resources</code> action. ',
  )
  .configure({ ref: 'S3ResourceClassificationUpdate' })

export type S3ResourceClassificationUpdate = typeof S3ResourceClassificationUpdateSchema.infer

export const S3ResourcesClassificationUpdateSchema = type(S3ResourceClassificationUpdateSchema)
  .array()
  .configure({ ref: 'S3ResourcesClassificationUpdate' })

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
}).configure({ ref: 'UpdateS3ResourcesRequest' })

export type UpdateS3ResourcesRequest = typeof UpdateS3ResourcesRequestSchema.infer

export const XAmzContentSha256ParamsSchema = resolver(type('string'))
export const XAmzDateParamsSchema = resolver(type('string'))
export const XAmzAlgorithmParamsSchema = resolver(type('string'))
export const XAmzCredentialParamsSchema = resolver(type('string'))
export const XAmzSecurityTokenParamsSchema = resolver(type('string'))
export const XAmzSignatureParamsSchema = resolver(type('string'))
export const XAmzSignedHeadersParamsSchema = resolver(type('string'))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
