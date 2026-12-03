import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AWSAccountIdSchema = Type.String({ ref: 'AWSAccountId', pattern: '[0-9]{12}' })

export type AWSAccountId = Static<typeof AWSAccountIdSchema>

export const AssociateMemberAccountRequestSchema = Type.Object(
  {
    memberAccountId: Type.Intersect([
      AWSAccountIdSchema,
      Type.Any({
        description:
          '(Discontinued) The ID of the Amazon Web Services account that you want to associate with Amazon Macie Classic as a member account.',
      }),
    ]),
  },
  { ref: 'AssociateMemberAccountRequest' },
)

export type AssociateMemberAccountRequest = Static<typeof AssociateMemberAccountRequestSchema>

export const InvalidInputExceptionSchema = Type.Any({ ref: 'InvalidInputException' })

export type InvalidInputException = Static<typeof InvalidInputExceptionSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const InternalExceptionSchema = Type.Any({ ref: 'InternalException' })

export type InternalException = Static<typeof InternalExceptionSchema>

export const BucketNameSchema = Type.String({ ref: 'BucketName', maxLength: 500 })

export type BucketName = Static<typeof BucketNameSchema>

export const PrefixSchema = Type.String({ ref: 'Prefix', maxLength: 10000 })

export type Prefix = Static<typeof PrefixSchema>

export const S3ResourceSchema = Type.Object(
  {
    bucketName: Type.Intersect([
      BucketNameSchema,
      Type.Any({ description: '(Discontinued) The name of the S3 bucket.' }),
    ]),
    prefix: Type.Optional(
      Type.Intersect([
        PrefixSchema,
        Type.Any({ description: '(Discontinued) The prefix of the S3 bucket.' }),
      ]),
    ),
  },
  {
    ref: 'S3Resource',
    description:
      '(Discontinued) Contains information about the S3 resource. This data type is used as a request parameter in the <code>DisassociateS3Resources</code> action and can be used as a response parameter in the <code>AssociateS3Resources</code> and <code>UpdateS3Resources</code> actions. ',
  },
)

export type S3Resource = Static<typeof S3ResourceSchema>

export const ErrorCodeSchema = Type.String({
  ref: 'ErrorCode',
  maxLength: 10,
  description: 'Error code for the exception',
})

export type ErrorCode = Static<typeof ErrorCodeSchema>

export const ExceptionMessageSchema = Type.String({ ref: 'ExceptionMessage', maxLength: 10000 })

export type ExceptionMessage = Static<typeof ExceptionMessageSchema>

export const FailedS3ResourceSchema = Type.Object(
  {
    failedItem: Type.Optional(
      Type.Intersect([
        S3ResourceSchema,
        Type.Any({ description: '(Discontinued) The failed S3 resources.' }),
      ]),
    ),
    errorCode: Type.Optional(
      Type.Intersect([
        ErrorCodeSchema,
        Type.Any({ description: '(Discontinued) The status code of a failed item.' }),
      ]),
    ),
    errorMessage: Type.Optional(
      Type.Intersect([
        ExceptionMessageSchema,
        Type.Any({ description: '(Discontinued) The error message of a failed item.' }),
      ]),
    ),
  },
  {
    ref: 'FailedS3Resource',
    description: '(Discontinued) Includes details about the failed S3 resources.',
  },
)

export type FailedS3Resource = Static<typeof FailedS3ResourceSchema>

export const FailedS3ResourcesSchema = Type.Array(FailedS3ResourceSchema, {
  ref: 'FailedS3Resources',
})

export type FailedS3Resources = Static<typeof FailedS3ResourcesSchema>

export const AssociateS3ResourcesResultSchema = Type.Object(
  {
    failedS3Resources: Type.Optional(
      Type.Intersect([
        FailedS3ResourcesSchema,
        Type.Any({
          description:
            "(Discontinued) S3 resources that couldn't be associated with Amazon Macie Classic. An error code and an error message are provided for each failed item.",
        }),
      ]),
    ),
  },
  { ref: 'AssociateS3ResourcesResult' },
)

export type AssociateS3ResourcesResult = Static<typeof AssociateS3ResourcesResultSchema>

export const S3OneTimeClassificationTypeSchema = Type.Union(
  [Type.Literal('FULL'), Type.Literal('NONE')],
  { ref: 'S3OneTimeClassificationType' },
)

export type S3OneTimeClassificationType = Static<typeof S3OneTimeClassificationTypeSchema>

export const S3ContinuousClassificationTypeSchema = Type.Literal('FULL', {
  ref: 'S3ContinuousClassificationType',
})

export type S3ContinuousClassificationType = Static<typeof S3ContinuousClassificationTypeSchema>

export const ClassificationTypeSchema = Type.Object(
  {
    oneTime: Type.Intersect([
      S3OneTimeClassificationTypeSchema,
      Type.Any({
        description:
          '(Discontinued) A one-time classification of all of the existing objects in a specified S3 bucket. ',
      }),
    ]),
    continuous: Type.Intersect([
      S3ContinuousClassificationTypeSchema,
      Type.Any({
        description:
          '(Discontinued) A continuous classification of the objects that are added to a specified S3 bucket. Amazon Macie Classic begins performing continuous classification after a bucket is successfully associated with Macie Classic.',
      }),
    ]),
  },
  {
    ref: 'ClassificationType',
    description:
      '(Discontinued) The classification type that Amazon Macie Classic applies to the associated S3 resources.',
  },
)

export type ClassificationType = Static<typeof ClassificationTypeSchema>

export const S3ResourceClassificationSchema = Type.Object(
  {
    bucketName: Type.Intersect([
      BucketNameSchema,
      Type.Any({
        description:
          '(Discontinued) The name of the S3 bucket that you want to associate with Amazon Macie Classic.',
      }),
    ]),
    prefix: Type.Optional(
      Type.Intersect([
        PrefixSchema,
        Type.Any({
          description:
            '(Discontinued) The prefix of the S3 bucket that you want to associate with Amazon Macie Classic.',
        }),
      ]),
    ),
    classificationType: Type.Intersect([
      ClassificationTypeSchema,
      Type.Any({
        description:
          '(Discontinued) The classification type that you want to specify for the resource associated with Amazon Macie Classic. ',
      }),
    ]),
  },
  {
    ref: 'S3ResourceClassification',
    description:
      '(Discontinued) The S3 resources that you want to associate with Amazon Macie Classic for monitoring and data classification. This data type is used as a request parameter in the <code>AssociateS3Resources</code> action and a response parameter in the <code>ListS3Resources</code> action. ',
  },
)

export type S3ResourceClassification = Static<typeof S3ResourceClassificationSchema>

export const S3ResourcesClassificationSchema = Type.Array(S3ResourceClassificationSchema, {
  ref: 'S3ResourcesClassification',
})

export type S3ResourcesClassification = Static<typeof S3ResourcesClassificationSchema>

export const AssociateS3ResourcesRequestSchema = Type.Object(
  {
    memberAccountId: Type.Optional(
      Type.Intersect([
        AWSAccountIdSchema,
        Type.Any({
          description:
            '(Discontinued) The ID of the Amazon Macie Classic member account whose resources you want to associate with Macie Classic.',
        }),
      ]),
    ),
    s3Resources: Type.Intersect([
      S3ResourcesClassificationSchema,
      Type.Any({
        description:
          '(Discontinued) The S3 resources that you want to associate with Amazon Macie Classic for monitoring and data classification.',
      }),
    ]),
  },
  { ref: 'AssociateS3ResourcesRequest' },
)

export type AssociateS3ResourcesRequest = Static<typeof AssociateS3ResourcesRequestSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const DisassociateMemberAccountRequestSchema = Type.Object(
  {
    memberAccountId: Type.Intersect([
      AWSAccountIdSchema,
      Type.Any({
        description:
          '(Discontinued) The ID of the member account that you want to remove from Amazon Macie Classic.',
      }),
    ]),
  },
  { ref: 'DisassociateMemberAccountRequest' },
)

export type DisassociateMemberAccountRequest = Static<typeof DisassociateMemberAccountRequestSchema>

export const DisassociateS3ResourcesResultSchema = Type.Object(
  {
    failedS3Resources: Type.Optional(
      Type.Intersect([
        FailedS3ResourcesSchema,
        Type.Any({
          description:
            "(Discontinued) S3 resources that couldn't be removed from being monitored and classified by Amazon Macie Classic. An error code and an error message are provided for each failed item. ",
        }),
      ]),
    ),
  },
  { ref: 'DisassociateS3ResourcesResult' },
)

export type DisassociateS3ResourcesResult = Static<typeof DisassociateS3ResourcesResultSchema>

export const S3ResourcesSchema = Type.Array(S3ResourceSchema, { ref: 'S3Resources' })

export type S3Resources = Static<typeof S3ResourcesSchema>

export const DisassociateS3ResourcesRequestSchema = Type.Object(
  {
    memberAccountId: Type.Optional(
      Type.Intersect([
        AWSAccountIdSchema,
        Type.Any({
          description:
            '(Discontinued) The ID of the Amazon Macie Classic member account whose resources you want to remove from being monitored by Macie Classic.',
        }),
      ]),
    ),
    associatedS3Resources: Type.Intersect([
      S3ResourcesSchema,
      Type.Any({
        description:
          '(Discontinued) The S3 resources (buckets or prefixes) that you want to remove from being monitored and classified by Amazon Macie Classic.',
      }),
    ]),
  },
  { ref: 'DisassociateS3ResourcesRequest' },
)

export type DisassociateS3ResourcesRequest = Static<typeof DisassociateS3ResourcesRequestSchema>

export const MemberAccountSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.Intersect([
        AWSAccountIdSchema,
        Type.Any({
          description:
            '(Discontinued) The Amazon Web Services account ID of the Amazon Macie Classic member account.',
        }),
      ]),
    ),
  },
  {
    ref: 'MemberAccount',
    description:
      '(Discontinued) Contains information about the Amazon Macie Classic member account.',
  },
)

export type MemberAccount = Static<typeof MemberAccountSchema>

export const MemberAccountsSchema = Type.Array(MemberAccountSchema, { ref: 'MemberAccounts' })

export type MemberAccounts = Static<typeof MemberAccountsSchema>

export const NextTokenSchema = Type.String({ ref: 'NextToken', maxLength: 500 })

export type NextToken = Static<typeof NextTokenSchema>

export const ListMemberAccountsResultSchema = Type.Object(
  {
    memberAccounts: Type.Optional(
      Type.Intersect([
        MemberAccountsSchema,
        Type.Any({
          description:
            '(Discontinued) A list of the Amazon Macie Classic member accounts returned by the action. The current Macie Classic administrator account is also included in this list.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            '(Discontinued) When a response is generated, if there is more data to be listed, this parameter is present in the response and contains the value to use for the <code>nextToken</code> parameter in a subsequent pagination request. If there is no more data to be listed, this parameter is set to null. ',
        }),
      ]),
    ),
  },
  { ref: 'ListMemberAccountsResult' },
)

export type ListMemberAccountsResult = Static<typeof ListMemberAccountsResultSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', maximum: 250 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const ListMemberAccountsRequestSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            '(Discontinued) Use this parameter when paginating results. Set the value of this parameter to null on your first call to the <code>ListMemberAccounts</code> action. Subsequent calls to the action fill <code>nextToken</code> in the request with the value of <code>nextToken</code> from the previous response to continue listing data.',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            '(Discontinued) Use this parameter to indicate the maximum number of items that you want in the response. The default value is 250.',
        }),
      ]),
    ),
  },
  { ref: 'ListMemberAccountsRequest' },
)

export type ListMemberAccountsRequest = Static<typeof ListMemberAccountsRequestSchema>

export const ListS3ResourcesResultSchema = Type.Object(
  {
    s3Resources: Type.Optional(
      Type.Intersect([
        S3ResourcesClassificationSchema,
        Type.Any({
          description:
            '(Discontinued) A list of the associated S3 resources returned by the action.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            '(Discontinued) When a response is generated, if there is more data to be listed, this parameter is present in the response and contains the value to use for the <code>nextToken</code> parameter in a subsequent pagination request. If there is no more data to be listed, this parameter is set to null. ',
        }),
      ]),
    ),
  },
  { ref: 'ListS3ResourcesResult' },
)

export type ListS3ResourcesResult = Static<typeof ListS3ResourcesResultSchema>

export const ListS3ResourcesRequestSchema = Type.Object(
  {
    memberAccountId: Type.Optional(
      Type.Intersect([
        AWSAccountIdSchema,
        Type.Any({
          description:
            '(Discontinued) The Amazon Macie Classic member account ID whose associated S3 resources you want to list. ',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            '(Discontinued) Use this parameter when paginating results. Set its value to null on your first call to the <code>ListS3Resources</code> action. Subsequent calls to the action fill <code>nextToken</code> in the request with the value of <code>nextToken</code> from the previous response to continue listing data. ',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            '(Discontinued) Use this parameter to indicate the maximum number of items that you want in the response. The default value is 250. ',
        }),
      ]),
    ),
  },
  { ref: 'ListS3ResourcesRequest' },
)

export type ListS3ResourcesRequest = Static<typeof ListS3ResourcesRequestSchema>

export const UpdateS3ResourcesResultSchema = Type.Object(
  {
    failedS3Resources: Type.Optional(
      Type.Intersect([
        FailedS3ResourcesSchema,
        Type.Any({
          description:
            "(Discontinued) The S3 resources whose classification types can't be updated. An error code and an error message are provided for each failed item.",
        }),
      ]),
    ),
  },
  { ref: 'UpdateS3ResourcesResult' },
)

export type UpdateS3ResourcesResult = Static<typeof UpdateS3ResourcesResultSchema>

export const ClassificationTypeUpdateSchema = Type.Object(
  {
    oneTime: Type.Optional(
      Type.Intersect([
        S3OneTimeClassificationTypeSchema,
        Type.Any({
          description:
            '(Discontinued) A one-time classification of all of the existing objects in a specified S3 bucket. ',
        }),
      ]),
    ),
    continuous: Type.Optional(
      Type.Intersect([
        S3ContinuousClassificationTypeSchema,
        Type.Any({
          description:
            '(Discontinued) A continuous classification of the objects that are added to a specified S3 bucket. Amazon Macie Classic begins performing continuous classification after a bucket is successfully associated with Macie Classic. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ClassificationTypeUpdate',
    description:
      '(Discontinued) The classification type that Amazon Macie Classic applies to the associated S3 resources. At least one of the classification types (<code>oneTime</code> or <code>continuous</code>) must be specified. ',
  },
)

export type ClassificationTypeUpdate = Static<typeof ClassificationTypeUpdateSchema>

export const S3ResourceClassificationUpdateSchema = Type.Object(
  {
    bucketName: Type.Intersect([
      BucketNameSchema,
      Type.Any({
        description:
          '(Discontinued) The name of the S3 bucket whose classification types you want to update.',
      }),
    ]),
    prefix: Type.Optional(
      Type.Intersect([
        PrefixSchema,
        Type.Any({
          description:
            '(Discontinued) The prefix of the S3 bucket whose classification types you want to update.',
        }),
      ]),
    ),
    classificationTypeUpdate: Type.Intersect([
      ClassificationTypeUpdateSchema,
      Type.Any({
        description:
          '(Discontinued) The classification type that you want to update for the resource associated with Amazon Macie Classic. ',
      }),
    ]),
  },
  {
    ref: 'S3ResourceClassificationUpdate',
    description:
      '(Discontinued) The S3 resources whose classification types you want to update. This data type is used as a request parameter in the <code>UpdateS3Resources</code> action. ',
  },
)

export type S3ResourceClassificationUpdate = Static<typeof S3ResourceClassificationUpdateSchema>

export const S3ResourcesClassificationUpdateSchema = Type.Array(
  S3ResourceClassificationUpdateSchema,
  { ref: 'S3ResourcesClassificationUpdate' },
)

export type S3ResourcesClassificationUpdate = Static<typeof S3ResourcesClassificationUpdateSchema>

export const UpdateS3ResourcesRequestSchema = Type.Object(
  {
    memberAccountId: Type.Optional(
      Type.Intersect([
        AWSAccountIdSchema,
        Type.Any({
          description:
            "(Discontinued) The Amazon Web Services account ID of the Amazon Macie Classic member account whose S3 resources' classification types you want to update.",
        }),
      ]),
    ),
    s3ResourcesUpdate: Type.Intersect([
      S3ResourcesClassificationUpdateSchema,
      Type.Any({
        description:
          '(Discontinued) The S3 resources whose classification types you want to update.',
      }),
    ]),
  },
  { ref: 'UpdateS3ResourcesRequest' },
)

export type UpdateS3ResourcesRequest = Static<typeof UpdateS3ResourcesRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
