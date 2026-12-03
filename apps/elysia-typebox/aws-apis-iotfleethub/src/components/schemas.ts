import { t } from 'elysia'

export const IdSchema = t.String({
  pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
  minLength: 36,
  maxLength: 36,
})

export const ArnSchema = t.String({ pattern: '^arn:[!-~]+$', minLength: 1, maxLength: 1600 })

export const CreateApplicationResponseSchema = t.Object({
  applicationId: t.Intersect([IdSchema, t.Unknown()]),
  applicationArn: t.Intersect([ArnSchema, t.Unknown()]),
})

export const TagValueSchema = t.String({ minLength: 1, maxLength: 256 })

export const InvalidRequestExceptionSchema = t.Unknown()

export const InternalFailureExceptionSchema = t.Unknown()

export const ThrottlingExceptionSchema = t.Unknown()

export const LimitExceededExceptionSchema = t.Unknown()

export const DeleteApplicationResponseSchema = t.Object({})

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const NameSchema = t.String({ pattern: '^[ -~]*$', minLength: 1, maxLength: 100 })

export const DescriptionSchema = t.String({ pattern: '^[ -~]*$', minLength: 1, maxLength: 2048 })

export const UrlSchema = t.String({ pattern: '^https\\://\\S+$', minLength: 1, maxLength: 256 })

export const ApplicationStateSchema = t.UnionEnum(
  ['CREATING', 'DELETING', 'ACTIVE', 'CREATE_FAILED', 'DELETE_FAILED'],
  { default: undefined },
)

export const TimestampSchema = t.Integer({ maximum: 9007199254740991 })

export const SsoClientIdSchema = t.String()

export const ErrorMessageSchema = t.String()

export const TagMapSchema = t.Record(t.String(), TagValueSchema, {
  minProperties: 1,
  maxProperties: 50,
})

export const DescribeApplicationResponseSchema = t.Object({
  applicationId: t.Intersect([IdSchema, t.Unknown()]),
  applicationArn: t.Intersect([ArnSchema, t.Unknown()]),
  applicationName: t.Intersect([NameSchema, t.Unknown()]),
  applicationDescription: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  applicationUrl: t.Intersect([UrlSchema, t.Unknown()]),
  applicationState: t.Intersect([ApplicationStateSchema, t.Unknown()]),
  applicationCreationDate: t.Intersect([TimestampSchema, t.Unknown()]),
  applicationLastUpdateDate: t.Intersect([TimestampSchema, t.Unknown()]),
  roleArn: t.Intersect([ArnSchema, t.Unknown()]),
  ssoClientId: t.Optional(t.Intersect([SsoClientIdSchema, t.Unknown()])),
  errorMessage: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
  tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
})

export const ApplicationSummarySchema = t.Object(
  {
    applicationId: t.Intersect([IdSchema, t.Unknown()]),
    applicationName: t.Intersect([NameSchema, t.Unknown()]),
    applicationDescription: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    applicationUrl: t.Intersect([UrlSchema, t.Unknown()]),
    applicationCreationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    applicationLastUpdateDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    applicationState: t.Optional(t.Intersect([ApplicationStateSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A summary of information about a AWS IoT Device Management web application.</p> <note> <p>Fleet Hub for AWS IoT Device Management is in public preview and is subject to change.</p> </note>',
  },
)

export const ApplicationSummariesSchema = t.Array(ApplicationSummarySchema)

export const NextTokenSchema = t.String({
  pattern: '^[A-Za-z0-9+/=]+$',
  minLength: 1,
  maxLength: 2048,
})

export const ListApplicationsResponseSchema = t.Object({
  applicationSummaries: t.Optional(t.Intersect([ApplicationSummariesSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListTagsForResourceResponseSchema = t.Object({
  tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
})

export const TagResourceResponseSchema = t.Object({})

export const UntagResourceResponseSchema = t.Object({})

export const TagKeySchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export const UpdateApplicationResponseSchema = t.Object({})

export const ConflictExceptionSchema = t.Unknown()

export const ClientRequestTokenSchema = t.String({
  pattern: '^[a-zA-Z0-9-_]+$',
  minLength: 1,
  maxLength: 64,
})

export const CreateApplicationRequestSchema = t.Object(
  {
    applicationName: t.Intersect([NameSchema, t.Unknown()]),
    applicationDescription: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    clientToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
    roleArn: t.Intersect([ArnSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'CreateApplicationRequest' },
)

export const DeleteApplicationRequestSchema = t.Object({}, { title: 'DeleteApplicationRequest' })

export const DescribeApplicationRequestSchema = t.Object(
  {},
  { title: 'DescribeApplicationRequest' },
)

export const ListApplicationsRequestSchema = t.Object({}, { title: 'ListApplicationsRequest' })

export const ResourceArnSchema = t.String()

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  { title: 'ListTagsForResourceRequest' },
)

export const TagKeyListSchema = t.Array(TagKeySchema)

export const TagResourceRequestSchema = t.Object(
  { tags: t.Intersect([TagMapSchema, t.Unknown()]) },
  { title: 'TagResourceRequest' },
)

export const UntagResourceRequestSchema = t.Object({}, { title: 'UntagResourceRequest' })

export const UpdateApplicationRequestSchema = t.Object(
  {
    applicationName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    applicationDescription: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    clientToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
  },
  { title: 'UpdateApplicationRequest' },
)
