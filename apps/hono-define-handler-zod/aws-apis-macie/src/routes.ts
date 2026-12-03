import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AWSAccountIdSchema = z.string().regex(/[0-9]{12}/)

export type AWSAccountId = z.infer<typeof AWSAccountIdSchema>

export const AssociateMemberAccountRequestSchema = z.object({
  memberAccountId: z.intersection(
    AWSAccountIdSchema,
    z
      .any()
      .meta({
        description:
          '(Discontinued) The ID of the Amazon Web Services account that you want to associate with Amazon Macie Classic as a member account.',
      }),
  ),
})

export type AssociateMemberAccountRequest = z.infer<typeof AssociateMemberAccountRequestSchema>

export const InvalidInputExceptionSchema = z.any()

export type InvalidInputException = z.infer<typeof InvalidInputExceptionSchema>

export const LimitExceededExceptionSchema = z.any()

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const InternalExceptionSchema = z.any()

export type InternalException = z.infer<typeof InternalExceptionSchema>

export const BucketNameSchema = z.string().max(500)

export type BucketName = z.infer<typeof BucketNameSchema>

export const PrefixSchema = z.string().max(10000)

export type Prefix = z.infer<typeof PrefixSchema>

export const S3ResourceSchema = z
  .object({
    bucketName: z.intersection(
      BucketNameSchema,
      z.any().meta({ description: '(Discontinued) The name of the S3 bucket.' }),
    ),
    prefix: z
      .intersection(
        PrefixSchema,
        z.any().meta({ description: '(Discontinued) The prefix of the S3 bucket.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '(Discontinued) Contains information about the S3 resource. This data type is used as a request parameter in the <code>DisassociateS3Resources</code> action and can be used as a response parameter in the <code>AssociateS3Resources</code> and <code>UpdateS3Resources</code> actions. ',
  })

export type S3Resource = z.infer<typeof S3ResourceSchema>

export const ErrorCodeSchema = z
  .string()
  .max(10)
  .meta({ description: 'Error code for the exception' })

export type ErrorCode = z.infer<typeof ErrorCodeSchema>

export const ExceptionMessageSchema = z.string().max(10000)

export type ExceptionMessage = z.infer<typeof ExceptionMessageSchema>

export const FailedS3ResourceSchema = z
  .object({
    failedItem: z
      .intersection(
        S3ResourceSchema,
        z.any().meta({ description: '(Discontinued) The failed S3 resources.' }),
      )
      .exactOptional(),
    errorCode: z
      .intersection(
        ErrorCodeSchema,
        z.any().meta({ description: '(Discontinued) The status code of a failed item.' }),
      )
      .exactOptional(),
    errorMessage: z
      .intersection(
        ExceptionMessageSchema,
        z.any().meta({ description: '(Discontinued) The error message of a failed item.' }),
      )
      .exactOptional(),
  })
  .meta({ description: '(Discontinued) Includes details about the failed S3 resources.' })

export type FailedS3Resource = z.infer<typeof FailedS3ResourceSchema>

export const FailedS3ResourcesSchema = z.array(FailedS3ResourceSchema)

export type FailedS3Resources = z.infer<typeof FailedS3ResourcesSchema>

export const AssociateS3ResourcesResultSchema = z.object({
  failedS3Resources: z
    .intersection(
      FailedS3ResourcesSchema,
      z
        .any()
        .meta({
          description:
            "(Discontinued) S3 resources that couldn't be associated with Amazon Macie Classic. An error code and an error message are provided for each failed item.",
        }),
    )
    .exactOptional(),
})

export type AssociateS3ResourcesResult = z.infer<typeof AssociateS3ResourcesResultSchema>

export const S3OneTimeClassificationTypeSchema = z.enum(['FULL', 'NONE'])

export type S3OneTimeClassificationType = z.infer<typeof S3OneTimeClassificationTypeSchema>

export const S3ContinuousClassificationTypeSchema = z.literal('FULL')

export type S3ContinuousClassificationType = z.infer<typeof S3ContinuousClassificationTypeSchema>

export const ClassificationTypeSchema = z
  .object({
    oneTime: z.intersection(
      S3OneTimeClassificationTypeSchema,
      z
        .any()
        .meta({
          description:
            '(Discontinued) A one-time classification of all of the existing objects in a specified S3 bucket. ',
        }),
    ),
    continuous: z.intersection(
      S3ContinuousClassificationTypeSchema,
      z
        .any()
        .meta({
          description:
            '(Discontinued) A continuous classification of the objects that are added to a specified S3 bucket. Amazon Macie Classic begins performing continuous classification after a bucket is successfully associated with Macie Classic.',
        }),
    ),
  })
  .meta({
    description:
      '(Discontinued) The classification type that Amazon Macie Classic applies to the associated S3 resources.',
  })

export type ClassificationType = z.infer<typeof ClassificationTypeSchema>

export const S3ResourceClassificationSchema = z
  .object({
    bucketName: z.intersection(
      BucketNameSchema,
      z
        .any()
        .meta({
          description:
            '(Discontinued) The name of the S3 bucket that you want to associate with Amazon Macie Classic.',
        }),
    ),
    prefix: z
      .intersection(
        PrefixSchema,
        z
          .any()
          .meta({
            description:
              '(Discontinued) The prefix of the S3 bucket that you want to associate with Amazon Macie Classic.',
          }),
      )
      .exactOptional(),
    classificationType: z.intersection(
      ClassificationTypeSchema,
      z
        .any()
        .meta({
          description:
            '(Discontinued) The classification type that you want to specify for the resource associated with Amazon Macie Classic. ',
        }),
    ),
  })
  .meta({
    description:
      '(Discontinued) The S3 resources that you want to associate with Amazon Macie Classic for monitoring and data classification. This data type is used as a request parameter in the <code>AssociateS3Resources</code> action and a response parameter in the <code>ListS3Resources</code> action. ',
  })

export type S3ResourceClassification = z.infer<typeof S3ResourceClassificationSchema>

export const S3ResourcesClassificationSchema = z.array(S3ResourceClassificationSchema)

export type S3ResourcesClassification = z.infer<typeof S3ResourcesClassificationSchema>

export const AssociateS3ResourcesRequestSchema = z.object({
  memberAccountId: z
    .intersection(
      AWSAccountIdSchema,
      z
        .any()
        .meta({
          description:
            '(Discontinued) The ID of the Amazon Macie Classic member account whose resources you want to associate with Macie Classic.',
        }),
    )
    .exactOptional(),
  s3Resources: z.intersection(
    S3ResourcesClassificationSchema,
    z
      .any()
      .meta({
        description:
          '(Discontinued) The S3 resources that you want to associate with Amazon Macie Classic for monitoring and data classification.',
      }),
  ),
})

export type AssociateS3ResourcesRequest = z.infer<typeof AssociateS3ResourcesRequestSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const DisassociateMemberAccountRequestSchema = z.object({
  memberAccountId: z.intersection(
    AWSAccountIdSchema,
    z
      .any()
      .meta({
        description:
          '(Discontinued) The ID of the member account that you want to remove from Amazon Macie Classic.',
      }),
  ),
})

export type DisassociateMemberAccountRequest = z.infer<
  typeof DisassociateMemberAccountRequestSchema
>

export const DisassociateS3ResourcesResultSchema = z.object({
  failedS3Resources: z
    .intersection(
      FailedS3ResourcesSchema,
      z
        .any()
        .meta({
          description:
            "(Discontinued) S3 resources that couldn't be removed from being monitored and classified by Amazon Macie Classic. An error code and an error message are provided for each failed item. ",
        }),
    )
    .exactOptional(),
})

export type DisassociateS3ResourcesResult = z.infer<typeof DisassociateS3ResourcesResultSchema>

export const S3ResourcesSchema = z.array(S3ResourceSchema)

export type S3Resources = z.infer<typeof S3ResourcesSchema>

export const DisassociateS3ResourcesRequestSchema = z.object({
  memberAccountId: z
    .intersection(
      AWSAccountIdSchema,
      z
        .any()
        .meta({
          description:
            '(Discontinued) The ID of the Amazon Macie Classic member account whose resources you want to remove from being monitored by Macie Classic.',
        }),
    )
    .exactOptional(),
  associatedS3Resources: z.intersection(
    S3ResourcesSchema,
    z
      .any()
      .meta({
        description:
          '(Discontinued) The S3 resources (buckets or prefixes) that you want to remove from being monitored and classified by Amazon Macie Classic.',
      }),
  ),
})

export type DisassociateS3ResourcesRequest = z.infer<typeof DisassociateS3ResourcesRequestSchema>

export const MemberAccountSchema = z
  .object({
    accountId: z
      .intersection(
        AWSAccountIdSchema,
        z
          .any()
          .meta({
            description:
              '(Discontinued) The Amazon Web Services account ID of the Amazon Macie Classic member account.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '(Discontinued) Contains information about the Amazon Macie Classic member account.',
  })

export type MemberAccount = z.infer<typeof MemberAccountSchema>

export const MemberAccountsSchema = z.array(MemberAccountSchema)

export type MemberAccounts = z.infer<typeof MemberAccountsSchema>

export const NextTokenSchema = z.string().max(500)

export type NextToken = z.infer<typeof NextTokenSchema>

export const ListMemberAccountsResultSchema = z.object({
  memberAccounts: z
    .intersection(
      MemberAccountsSchema,
      z
        .any()
        .meta({
          description:
            '(Discontinued) A list of the Amazon Macie Classic member accounts returned by the action. The current Macie Classic administrator account is also included in this list.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            '(Discontinued) When a response is generated, if there is more data to be listed, this parameter is present in the response and contains the value to use for the <code>nextToken</code> parameter in a subsequent pagination request. If there is no more data to be listed, this parameter is set to null. ',
        }),
    )
    .exactOptional(),
})

export type ListMemberAccountsResult = z.infer<typeof ListMemberAccountsResultSchema>

export const MaxResultsSchema = z.int().max(250)

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const ListMemberAccountsRequestSchema = z.object({
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            '(Discontinued) Use this parameter when paginating results. Set the value of this parameter to null on your first call to the <code>ListMemberAccounts</code> action. Subsequent calls to the action fill <code>nextToken</code> in the request with the value of <code>nextToken</code> from the previous response to continue listing data.',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            '(Discontinued) Use this parameter to indicate the maximum number of items that you want in the response. The default value is 250.',
        }),
    )
    .exactOptional(),
})

export type ListMemberAccountsRequest = z.infer<typeof ListMemberAccountsRequestSchema>

export const ListS3ResourcesResultSchema = z.object({
  s3Resources: z
    .intersection(
      S3ResourcesClassificationSchema,
      z
        .any()
        .meta({
          description:
            '(Discontinued) A list of the associated S3 resources returned by the action.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            '(Discontinued) When a response is generated, if there is more data to be listed, this parameter is present in the response and contains the value to use for the <code>nextToken</code> parameter in a subsequent pagination request. If there is no more data to be listed, this parameter is set to null. ',
        }),
    )
    .exactOptional(),
})

export type ListS3ResourcesResult = z.infer<typeof ListS3ResourcesResultSchema>

export const ListS3ResourcesRequestSchema = z.object({
  memberAccountId: z
    .intersection(
      AWSAccountIdSchema,
      z
        .any()
        .meta({
          description:
            '(Discontinued) The Amazon Macie Classic member account ID whose associated S3 resources you want to list. ',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            '(Discontinued) Use this parameter when paginating results. Set its value to null on your first call to the <code>ListS3Resources</code> action. Subsequent calls to the action fill <code>nextToken</code> in the request with the value of <code>nextToken</code> from the previous response to continue listing data. ',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            '(Discontinued) Use this parameter to indicate the maximum number of items that you want in the response. The default value is 250. ',
        }),
    )
    .exactOptional(),
})

export type ListS3ResourcesRequest = z.infer<typeof ListS3ResourcesRequestSchema>

export const UpdateS3ResourcesResultSchema = z.object({
  failedS3Resources: z
    .intersection(
      FailedS3ResourcesSchema,
      z
        .any()
        .meta({
          description:
            "(Discontinued) The S3 resources whose classification types can't be updated. An error code and an error message are provided for each failed item.",
        }),
    )
    .exactOptional(),
})

export type UpdateS3ResourcesResult = z.infer<typeof UpdateS3ResourcesResultSchema>

export const ClassificationTypeUpdateSchema = z
  .object({
    oneTime: z
      .intersection(
        S3OneTimeClassificationTypeSchema,
        z
          .any()
          .meta({
            description:
              '(Discontinued) A one-time classification of all of the existing objects in a specified S3 bucket. ',
          }),
      )
      .exactOptional(),
    continuous: z
      .intersection(
        S3ContinuousClassificationTypeSchema,
        z
          .any()
          .meta({
            description:
              '(Discontinued) A continuous classification of the objects that are added to a specified S3 bucket. Amazon Macie Classic begins performing continuous classification after a bucket is successfully associated with Macie Classic. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '(Discontinued) The classification type that Amazon Macie Classic applies to the associated S3 resources. At least one of the classification types (<code>oneTime</code> or <code>continuous</code>) must be specified. ',
  })

export type ClassificationTypeUpdate = z.infer<typeof ClassificationTypeUpdateSchema>

export const S3ResourceClassificationUpdateSchema = z
  .object({
    bucketName: z.intersection(
      BucketNameSchema,
      z
        .any()
        .meta({
          description:
            '(Discontinued) The name of the S3 bucket whose classification types you want to update.',
        }),
    ),
    prefix: z
      .intersection(
        PrefixSchema,
        z
          .any()
          .meta({
            description:
              '(Discontinued) The prefix of the S3 bucket whose classification types you want to update.',
          }),
      )
      .exactOptional(),
    classificationTypeUpdate: z.intersection(
      ClassificationTypeUpdateSchema,
      z
        .any()
        .meta({
          description:
            '(Discontinued) The classification type that you want to update for the resource associated with Amazon Macie Classic. ',
        }),
    ),
  })
  .meta({
    description:
      '(Discontinued) The S3 resources whose classification types you want to update. This data type is used as a request parameter in the <code>UpdateS3Resources</code> action. ',
  })

export type S3ResourceClassificationUpdate = z.infer<typeof S3ResourceClassificationUpdateSchema>

export const S3ResourcesClassificationUpdateSchema = z.array(S3ResourceClassificationUpdateSchema)

export type S3ResourcesClassificationUpdate = z.infer<typeof S3ResourcesClassificationUpdateSchema>

export const UpdateS3ResourcesRequestSchema = z.object({
  memberAccountId: z
    .intersection(
      AWSAccountIdSchema,
      z
        .any()
        .meta({
          description:
            "(Discontinued) The Amazon Web Services account ID of the Amazon Macie Classic member account whose S3 resources' classification types you want to update.",
        }),
    )
    .exactOptional(),
  s3ResourcesUpdate: z.intersection(
    S3ResourcesClassificationUpdateSchema,
    z
      .any()
      .meta({
        description:
          '(Discontinued) The S3 resources whose classification types you want to update.',
      }),
  ),
})

export type UpdateS3ResourcesRequest = z.infer<typeof UpdateS3ResourcesRequestSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetMacieServiceAssociateMemberAccountHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('MacieService.AssociateMemberAccount'),
  }),
  json: AssociateMemberAccountRequestSchema,
})

export const postXAmzTargetMacieServiceAssociateS3ResourcesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('MacieService.AssociateS3Resources'),
  }),
  json: AssociateS3ResourcesRequestSchema,
  response: AssociateS3ResourcesResultSchema,
})

export const postXAmzTargetMacieServiceDisassociateMemberAccountHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('MacieService.DisassociateMemberAccount'),
  }),
  json: DisassociateMemberAccountRequestSchema,
})

export const postXAmzTargetMacieServiceDisassociateS3ResourcesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('MacieService.DisassociateS3Resources'),
  }),
  json: DisassociateS3ResourcesRequestSchema,
  response: DisassociateS3ResourcesResultSchema,
})

export const postXAmzTargetMacieServiceListMemberAccountsHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('MacieService.ListMemberAccounts'),
  }),
  json: ListMemberAccountsRequestSchema,
  response: ListMemberAccountsResultSchema,
})

export const postXAmzTargetMacieServiceListS3ResourcesHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('MacieService.ListS3Resources'),
  }),
  json: ListS3ResourcesRequestSchema,
  response: ListS3ResourcesResultSchema,
})

export const postXAmzTargetMacieServiceUpdateS3ResourcesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('MacieService.UpdateS3Resources'),
  }),
  json: UpdateS3ResourcesRequestSchema,
  response: UpdateS3ResourcesResultSchema,
})
