import { t } from 'elysia'

export const AWSAccountIdSchema = t.String({ pattern: '[0-9]{12}' })

export const AssociateMemberAccountRequestSchema = t.Object(
  { memberAccountId: t.Intersect([AWSAccountIdSchema, t.Unknown()]) },
  { title: 'AssociateMemberAccountRequest' },
)

export const InvalidInputExceptionSchema = t.Unknown()

export const LimitExceededExceptionSchema = t.Unknown()

export const InternalExceptionSchema = t.Unknown()

export const BucketNameSchema = t.String({ maxLength: 500 })

export const PrefixSchema = t.String({ maxLength: 10000 })

export const S3ResourceSchema = t.Object(
  {
    bucketName: t.Intersect([BucketNameSchema, t.Unknown()]),
    prefix: t.Optional(t.Intersect([PrefixSchema, t.Unknown()])),
  },
  {
    description:
      '(Discontinued) Contains information about the S3 resource. This data type is used as a request parameter in the <code>DisassociateS3Resources</code> action and can be used as a response parameter in the <code>AssociateS3Resources</code> and <code>UpdateS3Resources</code> actions. ',
  },
)

export const ErrorCodeSchema = t.String({
  maxLength: 10,
  description: 'Error code for the exception',
})

export const ExceptionMessageSchema = t.String({ maxLength: 10000 })

export const FailedS3ResourceSchema = t.Object(
  {
    failedItem: t.Optional(t.Intersect([S3ResourceSchema, t.Unknown()])),
    errorCode: t.Optional(t.Intersect([ErrorCodeSchema, t.Unknown()])),
    errorMessage: t.Optional(t.Intersect([ExceptionMessageSchema, t.Unknown()])),
  },
  { description: '(Discontinued) Includes details about the failed S3 resources.' },
)

export const FailedS3ResourcesSchema = t.Array(FailedS3ResourceSchema)

export const AssociateS3ResourcesResultSchema = t.Object({
  failedS3Resources: t.Optional(t.Intersect([FailedS3ResourcesSchema, t.Unknown()])),
})

export const S3OneTimeClassificationTypeSchema = t.UnionEnum(['FULL', 'NONE'], {
  default: undefined,
})

export const S3ContinuousClassificationTypeSchema = t.Literal('FULL')

export const ClassificationTypeSchema = t.Object(
  {
    oneTime: t.Intersect([S3OneTimeClassificationTypeSchema, t.Unknown()]),
    continuous: t.Intersect([S3ContinuousClassificationTypeSchema, t.Unknown()]),
  },
  {
    description:
      '(Discontinued) The classification type that Amazon Macie Classic applies to the associated S3 resources.',
  },
)

export const S3ResourceClassificationSchema = t.Object(
  {
    bucketName: t.Intersect([BucketNameSchema, t.Unknown()]),
    prefix: t.Optional(t.Intersect([PrefixSchema, t.Unknown()])),
    classificationType: t.Intersect([ClassificationTypeSchema, t.Unknown()]),
  },
  {
    description:
      '(Discontinued) The S3 resources that you want to associate with Amazon Macie Classic for monitoring and data classification. This data type is used as a request parameter in the <code>AssociateS3Resources</code> action and a response parameter in the <code>ListS3Resources</code> action. ',
  },
)

export const S3ResourcesClassificationSchema = t.Array(S3ResourceClassificationSchema)

export const AssociateS3ResourcesRequestSchema = t.Object(
  {
    memberAccountId: t.Optional(t.Intersect([AWSAccountIdSchema, t.Unknown()])),
    s3Resources: t.Intersect([S3ResourcesClassificationSchema, t.Unknown()]),
  },
  { title: 'AssociateS3ResourcesRequest' },
)

export const AccessDeniedExceptionSchema = t.Unknown()

export const DisassociateMemberAccountRequestSchema = t.Object(
  { memberAccountId: t.Intersect([AWSAccountIdSchema, t.Unknown()]) },
  { title: 'DisassociateMemberAccountRequest' },
)

export const DisassociateS3ResourcesResultSchema = t.Object({
  failedS3Resources: t.Optional(t.Intersect([FailedS3ResourcesSchema, t.Unknown()])),
})

export const S3ResourcesSchema = t.Array(S3ResourceSchema)

export const DisassociateS3ResourcesRequestSchema = t.Object(
  {
    memberAccountId: t.Optional(t.Intersect([AWSAccountIdSchema, t.Unknown()])),
    associatedS3Resources: t.Intersect([S3ResourcesSchema, t.Unknown()]),
  },
  { title: 'DisassociateS3ResourcesRequest' },
)

export const MemberAccountSchema = t.Object(
  { accountId: t.Optional(t.Intersect([AWSAccountIdSchema, t.Unknown()])) },
  {
    description:
      '(Discontinued) Contains information about the Amazon Macie Classic member account.',
  },
)

export const MemberAccountsSchema = t.Array(MemberAccountSchema)

export const NextTokenSchema = t.String({ maxLength: 500 })

export const ListMemberAccountsResultSchema = t.Object({
  memberAccounts: t.Optional(t.Intersect([MemberAccountsSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const MaxResultsSchema = t.Integer({ maximum: 250 })

export const ListMemberAccountsRequestSchema = t.Object(
  {
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListMemberAccountsRequest' },
)

export const ListS3ResourcesResultSchema = t.Object({
  s3Resources: t.Optional(t.Intersect([S3ResourcesClassificationSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListS3ResourcesRequestSchema = t.Object(
  {
    memberAccountId: t.Optional(t.Intersect([AWSAccountIdSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListS3ResourcesRequest' },
)

export const UpdateS3ResourcesResultSchema = t.Object({
  failedS3Resources: t.Optional(t.Intersect([FailedS3ResourcesSchema, t.Unknown()])),
})

export const ClassificationTypeUpdateSchema = t.Object(
  {
    oneTime: t.Optional(t.Intersect([S3OneTimeClassificationTypeSchema, t.Unknown()])),
    continuous: t.Optional(t.Intersect([S3ContinuousClassificationTypeSchema, t.Unknown()])),
  },
  {
    description:
      '(Discontinued) The classification type that Amazon Macie Classic applies to the associated S3 resources. At least one of the classification types (<code>oneTime</code> or <code>continuous</code>) must be specified. ',
  },
)

export const S3ResourceClassificationUpdateSchema = t.Object(
  {
    bucketName: t.Intersect([BucketNameSchema, t.Unknown()]),
    prefix: t.Optional(t.Intersect([PrefixSchema, t.Unknown()])),
    classificationTypeUpdate: t.Intersect([ClassificationTypeUpdateSchema, t.Unknown()]),
  },
  {
    description:
      '(Discontinued) The S3 resources whose classification types you want to update. This data type is used as a request parameter in the <code>UpdateS3Resources</code> action. ',
  },
)

export const S3ResourcesClassificationUpdateSchema = t.Array(S3ResourceClassificationUpdateSchema)

export const UpdateS3ResourcesRequestSchema = t.Object(
  {
    memberAccountId: t.Optional(t.Intersect([AWSAccountIdSchema, t.Unknown()])),
    s3ResourcesUpdate: t.Intersect([S3ResourcesClassificationUpdateSchema, t.Unknown()]),
  },
  { title: 'UpdateS3ResourcesRequest' },
)
