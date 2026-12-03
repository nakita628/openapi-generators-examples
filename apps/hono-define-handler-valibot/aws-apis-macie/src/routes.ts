import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AWSAccountIdSchema = v.pipe(v.string(), v.regex(/[0-9]{12}/))

export type AWSAccountId = v.InferOutput<typeof AWSAccountIdSchema>

export const AssociateMemberAccountRequestSchema = v.object({
  memberAccountId: v.intersect([
    AWSAccountIdSchema,
    v.pipe(
      v.any(),
      v.description(
        '(Discontinued) The ID of the Amazon Web Services account that you want to associate with Amazon Macie Classic as a member account.',
      ),
    ),
  ]),
})

export type AssociateMemberAccountRequest = v.InferOutput<
  typeof AssociateMemberAccountRequestSchema
>

export const InvalidInputExceptionSchema = v.any()

export type InvalidInputException = v.InferOutput<typeof InvalidInputExceptionSchema>

export const LimitExceededExceptionSchema = v.any()

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const InternalExceptionSchema = v.any()

export type InternalException = v.InferOutput<typeof InternalExceptionSchema>

export const BucketNameSchema = v.pipe(v.string(), v.maxCodePoints(500))

export type BucketName = v.InferOutput<typeof BucketNameSchema>

export const PrefixSchema = v.pipe(v.string(), v.maxCodePoints(10000))

export type Prefix = v.InferOutput<typeof PrefixSchema>

export const S3ResourceSchema = v.pipe(
  v.object({
    bucketName: v.intersect([
      BucketNameSchema,
      v.pipe(v.any(), v.description('(Discontinued) The name of the S3 bucket.')),
    ]),
    prefix: v.optional(
      v.intersect([
        PrefixSchema,
        v.pipe(v.any(), v.description('(Discontinued) The prefix of the S3 bucket.')),
      ]),
    ),
  }),
  v.description(
    '(Discontinued) Contains information about the S3 resource. This data type is used as a request parameter in the <code>DisassociateS3Resources</code> action and can be used as a response parameter in the <code>AssociateS3Resources</code> and <code>UpdateS3Resources</code> actions. ',
  ),
)

export type S3Resource = v.InferOutput<typeof S3ResourceSchema>

export const ErrorCodeSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(10)),
  v.description('Error code for the exception'),
)

export type ErrorCode = v.InferOutput<typeof ErrorCodeSchema>

export const ExceptionMessageSchema = v.pipe(v.string(), v.maxCodePoints(10000))

export type ExceptionMessage = v.InferOutput<typeof ExceptionMessageSchema>

export const FailedS3ResourceSchema = v.pipe(
  v.partial(
    v.object({
      failedItem: v.intersect([
        S3ResourceSchema,
        v.pipe(v.any(), v.description('(Discontinued) The failed S3 resources.')),
      ]),
      errorCode: v.intersect([
        ErrorCodeSchema,
        v.pipe(v.any(), v.description('(Discontinued) The status code of a failed item.')),
      ]),
      errorMessage: v.intersect([
        ExceptionMessageSchema,
        v.pipe(v.any(), v.description('(Discontinued) The error message of a failed item.')),
      ]),
    }),
  ),
  v.description('(Discontinued) Includes details about the failed S3 resources.'),
)

export type FailedS3Resource = v.InferOutput<typeof FailedS3ResourceSchema>

export const FailedS3ResourcesSchema = v.array(FailedS3ResourceSchema)

export type FailedS3Resources = v.InferOutput<typeof FailedS3ResourcesSchema>

export const AssociateS3ResourcesResultSchema = v.partial(
  v.object({
    failedS3Resources: v.intersect([
      FailedS3ResourcesSchema,
      v.pipe(
        v.any(),
        v.description(
          "(Discontinued) S3 resources that couldn't be associated with Amazon Macie Classic. An error code and an error message are provided for each failed item.",
        ),
      ),
    ]),
  }),
)

export type AssociateS3ResourcesResult = v.InferOutput<typeof AssociateS3ResourcesResultSchema>

export const S3OneTimeClassificationTypeSchema = v.picklist(['FULL', 'NONE'])

export type S3OneTimeClassificationType = v.InferOutput<typeof S3OneTimeClassificationTypeSchema>

export const S3ContinuousClassificationTypeSchema = v.literal('FULL')

export type S3ContinuousClassificationType = v.InferOutput<
  typeof S3ContinuousClassificationTypeSchema
>

export const ClassificationTypeSchema = v.pipe(
  v.object({
    oneTime: v.intersect([
      S3OneTimeClassificationTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '(Discontinued) A one-time classification of all of the existing objects in a specified S3 bucket. ',
        ),
      ),
    ]),
    continuous: v.intersect([
      S3ContinuousClassificationTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '(Discontinued) A continuous classification of the objects that are added to a specified S3 bucket. Amazon Macie Classic begins performing continuous classification after a bucket is successfully associated with Macie Classic.',
        ),
      ),
    ]),
  }),
  v.description(
    '(Discontinued) The classification type that Amazon Macie Classic applies to the associated S3 resources.',
  ),
)

export type ClassificationType = v.InferOutput<typeof ClassificationTypeSchema>

export const S3ResourceClassificationSchema = v.pipe(
  v.object({
    bucketName: v.intersect([
      BucketNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '(Discontinued) The name of the S3 bucket that you want to associate with Amazon Macie Classic.',
        ),
      ),
    ]),
    prefix: v.optional(
      v.intersect([
        PrefixSchema,
        v.pipe(
          v.any(),
          v.description(
            '(Discontinued) The prefix of the S3 bucket that you want to associate with Amazon Macie Classic.',
          ),
        ),
      ]),
    ),
    classificationType: v.intersect([
      ClassificationTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '(Discontinued) The classification type that you want to specify for the resource associated with Amazon Macie Classic. ',
        ),
      ),
    ]),
  }),
  v.description(
    '(Discontinued) The S3 resources that you want to associate with Amazon Macie Classic for monitoring and data classification. This data type is used as a request parameter in the <code>AssociateS3Resources</code> action and a response parameter in the <code>ListS3Resources</code> action. ',
  ),
)

export type S3ResourceClassification = v.InferOutput<typeof S3ResourceClassificationSchema>

export const S3ResourcesClassificationSchema = v.array(S3ResourceClassificationSchema)

export type S3ResourcesClassification = v.InferOutput<typeof S3ResourcesClassificationSchema>

export const AssociateS3ResourcesRequestSchema = v.object({
  memberAccountId: v.optional(
    v.intersect([
      AWSAccountIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '(Discontinued) The ID of the Amazon Macie Classic member account whose resources you want to associate with Macie Classic.',
        ),
      ),
    ]),
  ),
  s3Resources: v.intersect([
    S3ResourcesClassificationSchema,
    v.pipe(
      v.any(),
      v.description(
        '(Discontinued) The S3 resources that you want to associate with Amazon Macie Classic for monitoring and data classification.',
      ),
    ),
  ]),
})

export type AssociateS3ResourcesRequest = v.InferOutput<typeof AssociateS3ResourcesRequestSchema>

export const AccessDeniedExceptionSchema = v.any()

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const DisassociateMemberAccountRequestSchema = v.object({
  memberAccountId: v.intersect([
    AWSAccountIdSchema,
    v.pipe(
      v.any(),
      v.description(
        '(Discontinued) The ID of the member account that you want to remove from Amazon Macie Classic.',
      ),
    ),
  ]),
})

export type DisassociateMemberAccountRequest = v.InferOutput<
  typeof DisassociateMemberAccountRequestSchema
>

export const DisassociateS3ResourcesResultSchema = v.partial(
  v.object({
    failedS3Resources: v.intersect([
      FailedS3ResourcesSchema,
      v.pipe(
        v.any(),
        v.description(
          "(Discontinued) S3 resources that couldn't be removed from being monitored and classified by Amazon Macie Classic. An error code and an error message are provided for each failed item. ",
        ),
      ),
    ]),
  }),
)

export type DisassociateS3ResourcesResult = v.InferOutput<
  typeof DisassociateS3ResourcesResultSchema
>

export const S3ResourcesSchema = v.array(S3ResourceSchema)

export type S3Resources = v.InferOutput<typeof S3ResourcesSchema>

export const DisassociateS3ResourcesRequestSchema = v.object({
  memberAccountId: v.optional(
    v.intersect([
      AWSAccountIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '(Discontinued) The ID of the Amazon Macie Classic member account whose resources you want to remove from being monitored by Macie Classic.',
        ),
      ),
    ]),
  ),
  associatedS3Resources: v.intersect([
    S3ResourcesSchema,
    v.pipe(
      v.any(),
      v.description(
        '(Discontinued) The S3 resources (buckets or prefixes) that you want to remove from being monitored and classified by Amazon Macie Classic.',
      ),
    ),
  ]),
})

export type DisassociateS3ResourcesRequest = v.InferOutput<
  typeof DisassociateS3ResourcesRequestSchema
>

export const MemberAccountSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.intersect([
        AWSAccountIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '(Discontinued) The Amazon Web Services account ID of the Amazon Macie Classic member account.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '(Discontinued) Contains information about the Amazon Macie Classic member account.',
  ),
)

export type MemberAccount = v.InferOutput<typeof MemberAccountSchema>

export const MemberAccountsSchema = v.array(MemberAccountSchema)

export type MemberAccounts = v.InferOutput<typeof MemberAccountsSchema>

export const NextTokenSchema = v.pipe(v.string(), v.maxCodePoints(500))

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const ListMemberAccountsResultSchema = v.partial(
  v.object({
    memberAccounts: v.intersect([
      MemberAccountsSchema,
      v.pipe(
        v.any(),
        v.description(
          '(Discontinued) A list of the Amazon Macie Classic member accounts returned by the action. The current Macie Classic administrator account is also included in this list.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '(Discontinued) When a response is generated, if there is more data to be listed, this parameter is present in the response and contains the value to use for the <code>nextToken</code> parameter in a subsequent pagination request. If there is no more data to be listed, this parameter is set to null. ',
        ),
      ),
    ]),
  }),
)

export type ListMemberAccountsResult = v.InferOutput<typeof ListMemberAccountsResultSchema>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.maxValue(250))

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListMemberAccountsRequestSchema = v.partial(
  v.object({
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '(Discontinued) Use this parameter when paginating results. Set the value of this parameter to null on your first call to the <code>ListMemberAccounts</code> action. Subsequent calls to the action fill <code>nextToken</code> in the request with the value of <code>nextToken</code> from the previous response to continue listing data.',
        ),
      ),
    ]),
    maxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          '(Discontinued) Use this parameter to indicate the maximum number of items that you want in the response. The default value is 250.',
        ),
      ),
    ]),
  }),
)

export type ListMemberAccountsRequest = v.InferOutput<typeof ListMemberAccountsRequestSchema>

export const ListS3ResourcesResultSchema = v.partial(
  v.object({
    s3Resources: v.intersect([
      S3ResourcesClassificationSchema,
      v.pipe(
        v.any(),
        v.description(
          '(Discontinued) A list of the associated S3 resources returned by the action.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '(Discontinued) When a response is generated, if there is more data to be listed, this parameter is present in the response and contains the value to use for the <code>nextToken</code> parameter in a subsequent pagination request. If there is no more data to be listed, this parameter is set to null. ',
        ),
      ),
    ]),
  }),
)

export type ListS3ResourcesResult = v.InferOutput<typeof ListS3ResourcesResultSchema>

export const ListS3ResourcesRequestSchema = v.partial(
  v.object({
    memberAccountId: v.intersect([
      AWSAccountIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '(Discontinued) The Amazon Macie Classic member account ID whose associated S3 resources you want to list. ',
        ),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '(Discontinued) Use this parameter when paginating results. Set its value to null on your first call to the <code>ListS3Resources</code> action. Subsequent calls to the action fill <code>nextToken</code> in the request with the value of <code>nextToken</code> from the previous response to continue listing data. ',
        ),
      ),
    ]),
    maxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          '(Discontinued) Use this parameter to indicate the maximum number of items that you want in the response. The default value is 250. ',
        ),
      ),
    ]),
  }),
)

export type ListS3ResourcesRequest = v.InferOutput<typeof ListS3ResourcesRequestSchema>

export const UpdateS3ResourcesResultSchema = v.partial(
  v.object({
    failedS3Resources: v.intersect([
      FailedS3ResourcesSchema,
      v.pipe(
        v.any(),
        v.description(
          "(Discontinued) The S3 resources whose classification types can't be updated. An error code and an error message are provided for each failed item.",
        ),
      ),
    ]),
  }),
)

export type UpdateS3ResourcesResult = v.InferOutput<typeof UpdateS3ResourcesResultSchema>

export const ClassificationTypeUpdateSchema = v.pipe(
  v.partial(
    v.object({
      oneTime: v.intersect([
        S3OneTimeClassificationTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '(Discontinued) A one-time classification of all of the existing objects in a specified S3 bucket. ',
          ),
        ),
      ]),
      continuous: v.intersect([
        S3ContinuousClassificationTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '(Discontinued) A continuous classification of the objects that are added to a specified S3 bucket. Amazon Macie Classic begins performing continuous classification after a bucket is successfully associated with Macie Classic. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '(Discontinued) The classification type that Amazon Macie Classic applies to the associated S3 resources. At least one of the classification types (<code>oneTime</code> or <code>continuous</code>) must be specified. ',
  ),
)

export type ClassificationTypeUpdate = v.InferOutput<typeof ClassificationTypeUpdateSchema>

export const S3ResourceClassificationUpdateSchema = v.pipe(
  v.object({
    bucketName: v.intersect([
      BucketNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '(Discontinued) The name of the S3 bucket whose classification types you want to update.',
        ),
      ),
    ]),
    prefix: v.optional(
      v.intersect([
        PrefixSchema,
        v.pipe(
          v.any(),
          v.description(
            '(Discontinued) The prefix of the S3 bucket whose classification types you want to update.',
          ),
        ),
      ]),
    ),
    classificationTypeUpdate: v.intersect([
      ClassificationTypeUpdateSchema,
      v.pipe(
        v.any(),
        v.description(
          '(Discontinued) The classification type that you want to update for the resource associated with Amazon Macie Classic. ',
        ),
      ),
    ]),
  }),
  v.description(
    '(Discontinued) The S3 resources whose classification types you want to update. This data type is used as a request parameter in the <code>UpdateS3Resources</code> action. ',
  ),
)

export type S3ResourceClassificationUpdate = v.InferOutput<
  typeof S3ResourceClassificationUpdateSchema
>

export const S3ResourcesClassificationUpdateSchema = v.array(S3ResourceClassificationUpdateSchema)

export type S3ResourcesClassificationUpdate = v.InferOutput<
  typeof S3ResourcesClassificationUpdateSchema
>

export const UpdateS3ResourcesRequestSchema = v.object({
  memberAccountId: v.optional(
    v.intersect([
      AWSAccountIdSchema,
      v.pipe(
        v.any(),
        v.description(
          "(Discontinued) The Amazon Web Services account ID of the Amazon Macie Classic member account whose S3 resources' classification types you want to update.",
        ),
      ),
    ]),
  ),
  s3ResourcesUpdate: v.intersect([
    S3ResourcesClassificationUpdateSchema,
    v.pipe(
      v.any(),
      v.description(
        '(Discontinued) The S3 resources whose classification types you want to update.',
      ),
    ),
  ]),
})

export type UpdateS3ResourcesRequest = v.InferOutput<typeof UpdateS3ResourcesRequestSchema>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetMacieServiceAssociateMemberAccountHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('MacieService.AssociateMemberAccount'),
  }),
  json: AssociateMemberAccountRequestSchema,
})

export const postXAmzTargetMacieServiceAssociateS3ResourcesHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('MacieService.AssociateS3Resources'),
  }),
  json: AssociateS3ResourcesRequestSchema,
  response: AssociateS3ResourcesResultSchema,
})

export const postXAmzTargetMacieServiceDisassociateMemberAccountHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('MacieService.DisassociateMemberAccount'),
  }),
  json: DisassociateMemberAccountRequestSchema,
})

export const postXAmzTargetMacieServiceDisassociateS3ResourcesHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('MacieService.DisassociateS3Resources'),
  }),
  json: DisassociateS3ResourcesRequestSchema,
  response: DisassociateS3ResourcesResultSchema,
})

export const postXAmzTargetMacieServiceListMemberAccountsHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('MacieService.ListMemberAccounts'),
  }),
  json: ListMemberAccountsRequestSchema,
  response: ListMemberAccountsResultSchema,
})

export const postXAmzTargetMacieServiceListS3ResourcesHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('MacieService.ListS3Resources'),
  }),
  json: ListS3ResourcesRequestSchema,
  response: ListS3ResourcesResultSchema,
})

export const postXAmzTargetMacieServiceUpdateS3ResourcesHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('MacieService.UpdateS3Resources'),
  }),
  json: UpdateS3ResourcesRequestSchema,
  response: UpdateS3ResourcesResultSchema,
})
