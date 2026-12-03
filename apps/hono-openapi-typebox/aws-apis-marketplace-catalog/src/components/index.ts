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

export const ResourceIdSchema = Type.String({
  ref: 'ResourceId',
  pattern: '^[\\w\\-]+$',
  minLength: 1,
  maxLength: 255,
})

export type ResourceId = Static<typeof ResourceIdSchema>

export const ARNSchema = Type.String({
  ref: 'ARN',
  pattern: '^[a-zA-Z0-9:*/-]+$',
  minLength: 1,
  maxLength: 2048,
})

export type ARN = Static<typeof ARNSchema>

export const CancelChangeSetResponseSchema = Type.Object(
  {
    ChangeSetId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description: 'The unique identifier for the change set referenced in this request.',
        }),
      ]),
    ),
    ChangeSetArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description: 'The ARN associated with the change set referenced in this request.',
        }),
      ]),
    ),
  },
  { ref: 'CancelChangeSetResponse' },
)

export type CancelChangeSetResponse = Static<typeof CancelChangeSetResponseSchema>

export const InternalServiceExceptionSchema = Type.Any({ ref: 'InternalServiceException' })

export type InternalServiceException = Static<typeof InternalServiceExceptionSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const ValidationExceptionSchema = Type.Any({ ref: 'ValidationException' })

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const ResourceInUseExceptionSchema = Type.Any({ ref: 'ResourceInUseException' })

export type ResourceInUseException = Static<typeof ResourceInUseExceptionSchema>

export const ThrottlingExceptionSchema = Type.Any({ ref: 'ThrottlingException' })

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const DeleteResourcePolicyResponseSchema = Type.Object(
  {},
  { ref: 'DeleteResourcePolicyResponse' },
)

export type DeleteResourcePolicyResponse = Static<typeof DeleteResourcePolicyResponseSchema>

export const ChangeSetNameSchema = Type.String({
  ref: 'ChangeSetName',
  pattern: '^[\\w\\s+=.:@-]+$',
  minLength: 1,
  maxLength: 100,
})

export type ChangeSetName = Static<typeof ChangeSetNameSchema>

export const DateTimeISO8601Schema = Type.String({
  ref: 'DateTimeISO8601',
  pattern:
    '^([\\d]{4})\\-(1[0-2]|0[1-9])\\-(3[01]|0[1-9]|[12][\\d])T(2[0-3]|[01][\\d]):([0-5][\\d]):([0-5][\\d])Z$',
  minLength: 20,
  maxLength: 20,
})

export type DateTimeISO8601 = Static<typeof DateTimeISO8601Schema>

export const ChangeStatusSchema = Type.Union(
  [
    Type.Literal('PREPARING'),
    Type.Literal('APPLYING'),
    Type.Literal('SUCCEEDED'),
    Type.Literal('CANCELLED'),
    Type.Literal('FAILED'),
  ],
  { ref: 'ChangeStatus' },
)

export type ChangeStatus = Static<typeof ChangeStatusSchema>

export const FailureCodeSchema = Type.Union(
  [Type.Literal('CLIENT_ERROR'), Type.Literal('SERVER_FAULT')],
  { ref: 'FailureCode' },
)

export type FailureCode = Static<typeof FailureCodeSchema>

export const ExceptionMessageContentSchema = Type.String({
  ref: 'ExceptionMessageContent',
  pattern: '^(.)+$',
  minLength: 1,
  maxLength: 2048,
})

export type ExceptionMessageContent = Static<typeof ExceptionMessageContentSchema>

export const ChangeTypeSchema = Type.String({
  ref: 'ChangeType',
  pattern: '^[A-Z][\\w]*$',
  minLength: 1,
  maxLength: 255,
})

export type ChangeType = Static<typeof ChangeTypeSchema>

export const EntityTypeSchema = Type.String({
  ref: 'EntityType',
  pattern: '^[a-zA-Z]+$',
  minLength: 1,
  maxLength: 255,
})

export type EntityType = Static<typeof EntityTypeSchema>

export const IdentifierSchema = Type.String({
  ref: 'Identifier',
  pattern: '^[\\w\\-@]+$',
  minLength: 1,
  maxLength: 255,
})

export type Identifier = Static<typeof IdentifierSchema>

export const EntitySchema = Type.Object(
  {
    Type: Type.Intersect([EntityTypeSchema, Type.Any({ description: 'The type of entity.' })]),
    Identifier: Type.Optional(
      Type.Intersect([
        IdentifierSchema,
        Type.Any({ description: 'The identifier for the entity.' }),
      ]),
    ),
  },
  {
    ref: 'Entity',
    description:
      'An entity contains data that describes your product, its supported features, and how it can be used or launched by your customer. ',
  },
)

export type Entity = Static<typeof EntitySchema>

export const JsonSchema = Type.String({
  ref: 'Json',
  pattern: '^[\\s]*\\{[\\s\\S]*\\}[\\s]*$',
  minLength: 2,
  maxLength: 16384,
})

export type Json = Static<typeof JsonSchema>

export const ErrorCodeStringSchema = Type.String({
  ref: 'ErrorCodeString',
  pattern: '^[a-zA-Z_]+$',
  minLength: 1,
  maxLength: 72,
})

export type ErrorCodeString = Static<typeof ErrorCodeStringSchema>

export const ErrorDetailSchema = Type.Object(
  {
    ErrorCode: Type.Optional(
      Type.Intersect([
        ErrorCodeStringSchema,
        Type.Any({ description: 'The error code that identifies the type of error.' }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        ExceptionMessageContentSchema,
        Type.Any({ description: 'The message for the error.' }),
      ]),
    ),
  },
  { ref: 'ErrorDetail', description: 'Details about the error.' },
)

export type ErrorDetail = Static<typeof ErrorDetailSchema>

export const ErrorDetailListSchema = Type.Array(ErrorDetailSchema, { ref: 'ErrorDetailList' })

export type ErrorDetailList = Static<typeof ErrorDetailListSchema>

export const ChangeNameSchema = Type.String({
  ref: 'ChangeName',
  pattern: '^[a-zA-Z]$',
  minLength: 1,
  maxLength: 72,
})

export type ChangeName = Static<typeof ChangeNameSchema>

export const ChangeSummarySchema = Type.Object(
  {
    ChangeType: Type.Optional(
      Type.Intersect([ChangeTypeSchema, Type.Any({ description: 'The type of the change.' })]),
    ),
    Entity: Type.Optional(
      Type.Intersect([EntitySchema, Type.Any({ description: 'The entity to be changed.' })]),
    ),
    Details: Type.Optional(
      Type.Intersect([
        JsonSchema,
        Type.Any({
          description:
            'This object contains details specific to the change type of the requested change.',
        }),
      ]),
    ),
    ErrorDetailList: Type.Optional(
      Type.Intersect([
        ErrorDetailListSchema,
        Type.Any({
          description: 'An array of <code>ErrorDetail</code> objects associated with the change.',
        }),
      ]),
    ),
    ChangeName: Type.Optional(
      Type.Intersect([
        ChangeNameSchema,
        Type.Any({ description: 'Optional name for the change.' }),
      ]),
    ),
  },
  {
    ref: 'ChangeSummary',
    description:
      "This object is a container for common summary information about the change. The summary doesn't contain the whole change structure.",
  },
)

export type ChangeSummary = Static<typeof ChangeSummarySchema>

export const ChangeSetDescriptionSchema = Type.Array(ChangeSummarySchema, {
  ref: 'ChangeSetDescription',
})

export type ChangeSetDescription = Static<typeof ChangeSetDescriptionSchema>

export const DescribeChangeSetResponseSchema = Type.Object(
  {
    ChangeSetId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description:
            'Required. The unique identifier for the change set referenced in this request.',
        }),
      ]),
    ),
    ChangeSetArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'The ARN associated with the unique identifier for the change set referenced in this request.',
        }),
      ]),
    ),
    ChangeSetName: Type.Optional(
      Type.Intersect([
        ChangeSetNameSchema,
        Type.Any({
          description:
            'The optional name provided in the <code>StartChangeSet</code> request. If you do not provide a name, one is set by default.',
        }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        DateTimeISO8601Schema,
        Type.Any({
          description:
            'The date and time, in ISO 8601 format (2018-02-27T13:45:22Z), the request started. ',
        }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        DateTimeISO8601Schema,
        Type.Any({
          description:
            'The date and time, in ISO 8601 format (2018-02-27T13:45:22Z), the request transitioned to a terminal state. The change cannot transition to a different state. Null if the request is not in a terminal state. ',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ChangeStatusSchema,
        Type.Any({ description: 'The status of the change request.' }),
      ]),
    ),
    FailureCode: Type.Optional(
      Type.Intersect([
        FailureCodeSchema,
        Type.Any({
          description:
            'Returned if the change set is in <code>FAILED</code> status. Can be either <code>CLIENT_ERROR</code>, which means that there are issues with the request (see the <code>ErrorDetailList</code>), or <code>SERVER_FAULT</code>, which means that there is a problem in the system, and you should retry your request.',
        }),
      ]),
    ),
    FailureDescription: Type.Optional(
      Type.Intersect([
        ExceptionMessageContentSchema,
        Type.Any({
          description:
            'Returned if there is a failure on the change set, but that failure is not related to any of the changes in the request.',
        }),
      ]),
    ),
    ChangeSet: Type.Optional(
      Type.Intersect([
        ChangeSetDescriptionSchema,
        Type.Any({ description: 'An array of <code>ChangeSummary</code> objects.' }),
      ]),
    ),
  },
  { ref: 'DescribeChangeSetResponse' },
)

export type DescribeChangeSetResponse = Static<typeof DescribeChangeSetResponseSchema>

export const DescribeEntityResponseSchema = Type.Object(
  {
    EntityType: Type.Optional(
      Type.Intersect([
        EntityTypeSchema,
        Type.Any({
          description:
            'The named type of the entity, in the format of <code>EntityType@Version</code>.',
        }),
      ]),
    ),
    EntityIdentifier: Type.Optional(
      Type.Intersect([
        IdentifierSchema,
        Type.Any({
          description:
            'The identifier of the entity, in the format of <code>EntityId@RevisionId</code>.',
        }),
      ]),
    ),
    EntityArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'The ARN associated to the unique identifier for the entity referenced in this request.',
        }),
      ]),
    ),
    LastModifiedDate: Type.Optional(
      Type.Intersect([
        DateTimeISO8601Schema,
        Type.Any({
          description:
            'The last modified date of the entity, in ISO 8601 format (2018-02-27T13:45:22Z).',
        }),
      ]),
    ),
    Details: Type.Optional(
      Type.Intersect([
        JsonSchema,
        Type.Any({
          description: 'This stringified JSON object includes the details of the entity.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeEntityResponse' },
)

export type DescribeEntityResponse = Static<typeof DescribeEntityResponseSchema>

export const ResourceNotSupportedExceptionSchema = Type.Any({
  ref: 'ResourceNotSupportedException',
})

export type ResourceNotSupportedException = Static<typeof ResourceNotSupportedExceptionSchema>

export const ResourcePolicyJsonSchema = Type.String({
  ref: 'ResourcePolicyJson',
  pattern: '^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$',
  minLength: 1,
  maxLength: 10240,
})

export type ResourcePolicyJson = Static<typeof ResourcePolicyJsonSchema>

export const GetResourcePolicyResponseSchema = Type.Object(
  {
    Policy: Type.Optional(
      Type.Intersect([
        ResourcePolicyJsonSchema,
        Type.Any({ description: 'The policy document to set; formatted in JSON.' }),
      ]),
    ),
  },
  { ref: 'GetResourcePolicyResponse' },
)

export type GetResourcePolicyResponse = Static<typeof GetResourcePolicyResponseSchema>

export const ResourceIdListSchema = Type.Array(ResourceIdSchema, { ref: 'ResourceIdList' })

export type ResourceIdList = Static<typeof ResourceIdListSchema>

export const ChangeSetSummaryListItemSchema = Type.Object(
  {
    ChangeSetId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({ description: 'The unique identifier for a change set.' }),
      ]),
    ),
    ChangeSetArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'The ARN associated with the unique identifier for the change set referenced in this request.',
        }),
      ]),
    ),
    ChangeSetName: Type.Optional(
      Type.Intersect([
        ChangeSetNameSchema,
        Type.Any({ description: 'The non-unique name for the change set.' }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        DateTimeISO8601Schema,
        Type.Any({
          description:
            'The time, in ISO 8601 format (2018-02-27T13:45:22Z), when the change set was started.',
        }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        DateTimeISO8601Schema,
        Type.Any({
          description:
            'The time, in ISO 8601 format (2018-02-27T13:45:22Z), when the change set was finished.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ChangeStatusSchema,
        Type.Any({ description: 'The current status of the change set.' }),
      ]),
    ),
    EntityIdList: Type.Optional(
      Type.Intersect([
        ResourceIdListSchema,
        Type.Any({
          description:
            'This object is a list of entity IDs (string) that are a part of a change set. The entity ID list is a maximum of 20 entities. It must contain at least one entity.',
        }),
      ]),
    ),
    FailureCode: Type.Optional(
      Type.Intersect([
        FailureCodeSchema,
        Type.Any({
          description:
            'Returned if the change set is in <code>FAILED</code> status. Can be either <code>CLIENT_ERROR</code>, which means that there are issues with the request (see the <code>ErrorDetailList</code> of <code>DescribeChangeSet</code>), or <code>SERVER_FAULT</code>, which means that there is a problem in the system, and you should retry your request.',
        }),
      ]),
    ),
  },
  {
    ref: 'ChangeSetSummaryListItem',
    description:
      'A summary of a change set returned in a list of change sets when the <code>ListChangeSets</code> action is called.',
  },
)

export type ChangeSetSummaryListItem = Static<typeof ChangeSetSummaryListItemSchema>

export const ChangeSetSummaryListSchema = Type.Array(ChangeSetSummaryListItemSchema, {
  ref: 'ChangeSetSummaryList',
})

export type ChangeSetSummaryList = Static<typeof ChangeSetSummaryListSchema>

export const NextTokenSchema = Type.String({
  ref: 'NextToken',
  pattern: '^[\\w+=.:@\\-\\/]$',
  minLength: 1,
  maxLength: 2048,
})

export type NextToken = Static<typeof NextTokenSchema>

export const ListChangeSetsResponseSchema = Type.Object(
  {
    ChangeSetSummaryList: Type.Optional(
      Type.Intersect([
        ChangeSetSummaryListSchema,
        Type.Any({ description: ' Array of <code>ChangeSetSummaryListItem</code> objects.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The value of the next token, if it exists. Null if there are no more results.',
        }),
      ]),
    ),
  },
  { ref: 'ListChangeSetsResponse' },
)

export type ListChangeSetsResponse = Static<typeof ListChangeSetsResponseSchema>

export const FilterNameSchema = Type.String({
  ref: 'FilterName',
  pattern: '^[a-zA-Z]+$',
  minLength: 1,
  maxLength: 255,
})

export type FilterName = Static<typeof FilterNameSchema>

export const FilterValueContentSchema = Type.String({
  ref: 'FilterValueContent',
  pattern: '^(.)+$',
  minLength: 1,
  maxLength: 255,
})

export type FilterValueContent = Static<typeof FilterValueContentSchema>

export const ValueListSchema = Type.Array(FilterValueContentSchema, {
  ref: 'ValueList',
  minItems: 1,
  maxItems: 10,
})

export type ValueList = Static<typeof ValueListSchema>

export const FilterSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        FilterNameSchema,
        Type.Any({
          description:
            '<p>For <code>ListEntities</code>, the supported value for this is an <code>EntityId</code>.</p> <p>For <code>ListChangeSets</code>, the supported values are as follows:</p>',
        }),
      ]),
    ),
    ValueList: Type.Optional(
      Type.Intersect([
        ValueListSchema,
        Type.Any({
          description:
            '<p> <code>ListEntities</code> - This is a list of unique <code>EntityId</code>s.</p> <p> <code>ListChangeSets</code> - The supported filter names and associated <code>ValueList</code>s is as follows:</p> <ul> <li> <p> <code>ChangeSetName</code> - The supported <code>ValueList</code> is a list of non-unique <code>ChangeSetName</code>s. These are defined when you call the <code>StartChangeSet</code> action.</p> </li> <li> <p> <code>Status</code> - The supported <code>ValueList</code> is a list of statuses for all change set requests.</p> </li> <li> <p> <code>EntityId</code> - The supported <code>ValueList</code> is a list of unique <code>EntityId</code>s.</p> </li> <li> <p> <code>BeforeStartTime</code> - The supported <code>ValueList</code> is a list of all change sets that started before the filter value.</p> </li> <li> <p> <code>AfterStartTime</code> - The supported <code>ValueList</code> is a list of all change sets that started after the filter value.</p> </li> <li> <p> <code>BeforeEndTime</code> - The supported <code>ValueList</code> is a list of all change sets that ended before the filter value.</p> </li> <li> <p> <code>AfterEndTime</code> - The supported <code>ValueList</code> is a list of all change sets that ended after the filter value.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'Filter',
    description:
      'A filter object, used to optionally filter results from calls to the <code>ListEntities</code> and <code>ListChangeSets</code> actions.',
  },
)

export type Filter = Static<typeof FilterSchema>

export const SortBySchema = Type.String({
  ref: 'SortBy',
  pattern: '^[a-zA-Z]+$',
  minLength: 1,
  maxLength: 255,
})

export type SortBy = Static<typeof SortBySchema>

export const SortOrderSchema = Type.Union([Type.Literal('ASCENDING'), Type.Literal('DESCENDING')], {
  ref: 'SortOrder',
})

export type SortOrder = Static<typeof SortOrderSchema>

export const EntityNameStringSchema = Type.String({
  ref: 'EntityNameString',
  pattern: '^\\\\S+[\\\\S\\\\s]*',
  minLength: 1,
  maxLength: 255,
})

export type EntityNameString = Static<typeof EntityNameStringSchema>

export const VisibilityValueSchema = Type.String({
  ref: 'VisibilityValue',
  pattern: '^[a-zA-Z]+$',
  minLength: 1,
  maxLength: 64,
})

export type VisibilityValue = Static<typeof VisibilityValueSchema>

export const EntitySummarySchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        EntityNameStringSchema,
        Type.Any({
          description:
            'The name for the entity. This value is not unique. It is defined by the seller.',
        }),
      ]),
    ),
    EntityType: Type.Optional(
      Type.Intersect([EntityTypeSchema, Type.Any({ description: 'The type of the entity.' })]),
    ),
    EntityId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({ description: 'The unique identifier for the entity.' }),
      ]),
    ),
    EntityArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({ description: 'The ARN associated with the unique identifier for the entity.' }),
      ]),
    ),
    LastModifiedDate: Type.Optional(
      Type.Intersect([
        DateTimeISO8601Schema,
        Type.Any({
          description:
            'The last time the entity was published, using ISO 8601 format (2018-02-27T13:45:22Z).',
        }),
      ]),
    ),
    Visibility: Type.Optional(
      Type.Intersect([
        VisibilityValueSchema,
        Type.Any({
          description:
            'The visibility status of the entity to buyers. This value can be <code>Public</code> (everyone can view the entity), <code>Limited</code> (the entity is visible to limited accounts only), or <code>Restricted</code> (the entity was published and then unpublished and only existing buyers can view it). ',
        }),
      ]),
    ),
  },
  {
    ref: 'EntitySummary',
    description:
      "This object is a container for common summary information about the entity. The summary doesn't contain the whole entity structure, but it does contain information common across all entities.",
  },
)

export type EntitySummary = Static<typeof EntitySummarySchema>

export const EntitySummaryListSchema = Type.Array(EntitySummarySchema, { ref: 'EntitySummaryList' })

export type EntitySummaryList = Static<typeof EntitySummaryListSchema>

export const ListEntitiesResponseSchema = Type.Object(
  {
    EntitySummaryList: Type.Optional(
      Type.Intersect([
        EntitySummaryListSchema,
        Type.Any({ description: ' Array of <code>EntitySummary</code> object.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description: 'The value of the next token if it exists. Null if there is no more result.',
        }),
      ]),
    ),
  },
  { ref: 'ListEntitiesResponse' },
)

export type ListEntitiesResponse = Static<typeof ListEntitiesResponseSchema>

export const ResourceARNSchema = Type.String({
  ref: 'ResourceARN',
  pattern: '^arn:[\\w+=/,.@-]+:aws-marketplace:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(/[\\w+=,.@-]+)*$',
  minLength: 1,
  maxLength: 255,
})

export type ResourceARN = Static<typeof ResourceARNSchema>

export const TagKeySchema = Type.String({
  ref: 'TagKey',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({
  ref: 'TagValue',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 0,
  maxLength: 256,
})

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Intersect([
      TagKeySchema,
      Type.Any({ description: 'The key associated with the tag.' }),
    ]),
    Value: Type.Intersect([
      TagValueSchema,
      Type.Any({ description: 'The value associated with the tag.' }),
    ]),
  },
  { ref: 'Tag', description: 'A list of objects specifying each key name and value.' },
)

export type Tag = Static<typeof TagSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'TagList', minItems: 1, maxItems: 200 })

export type TagList = Static<typeof TagListSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    ResourceArn: Type.Optional(
      Type.Intersect([
        ResourceARNSchema,
        Type.Any({
          description: 'Required. The ARN associated with the resource you want to list tags on.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'Required. A list of objects specifying each key name and value. Number of objects allowed: 1-50.',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const PutResourcePolicyResponseSchema = Type.Object({}, { ref: 'PutResourcePolicyResponse' })

export type PutResourcePolicyResponse = Static<typeof PutResourcePolicyResponseSchema>

export const StartChangeSetResponseSchema = Type.Object(
  {
    ChangeSetId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({ description: 'Unique identifier generated for the request.' }),
      ]),
    ),
    ChangeSetArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description: 'The ARN associated to the unique identifier generated for the request.',
        }),
      ]),
    ),
  },
  { ref: 'StartChangeSetResponse' },
)

export type StartChangeSetResponse = Static<typeof StartChangeSetResponseSchema>

export const ChangeSchema = Type.Object(
  {
    ChangeType: Type.Intersect([
      ChangeTypeSchema,
      Type.Any({
        description:
          'Change types are single string values that describe your intention for the change. Each change type is unique for each <code>EntityType</code> provided in the change\'s scope. For more information on change types available for single-AMI products, see <a href="https://docs.aws.amazon.com/marketplace-catalog/latest/api-reference/ami-products.html#working-with-single-AMI-products">Working with single-AMI products</a>. Also, for more information on change types available for container-based products, see <a href="https://docs.aws.amazon.com/marketplace-catalog/latest/api-reference/container-products.html#working-with-container-products">Working with container products</a>.',
      }),
    ]),
    Entity: Type.Intersect([EntitySchema, Type.Any({ description: 'The entity to be changed.' })]),
    EntityTags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags associated with the change.' }),
      ]),
    ),
    Details: Type.Intersect([
      JsonSchema,
      Type.Any({
        description:
          'This object contains details specific to the change type of the requested change. For more information on change types available for single-AMI products, see <a href="https://docs.aws.amazon.com/marketplace-catalog/latest/api-reference/ami-products.html#working-with-single-AMI-products">Working with single-AMI products</a>. Also, for more information on change types available for container-based products, see <a href="https://docs.aws.amazon.com/marketplace-catalog/latest/api-reference/container-products.html#working-with-container-products">Working with container products</a>.',
      }),
    ]),
    ChangeName: Type.Optional(
      Type.Intersect([
        ChangeNameSchema,
        Type.Any({ description: 'Optional name for the change.' }),
      ]),
    ),
  },
  {
    ref: 'Change',
    description:
      'An object that contains the <code>ChangeType</code>, <code>Details</code>, and <code>Entity</code>.',
  },
)

export type Change = Static<typeof ChangeSchema>

export const ServiceQuotaExceededExceptionSchema = Type.Any({
  ref: 'ServiceQuotaExceededException',
})

export type ServiceQuotaExceededException = Static<typeof ServiceQuotaExceededExceptionSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const CatalogSchema = Type.String({
  ref: 'Catalog',
  pattern: '^[a-zA-Z]+$',
  minLength: 1,
  maxLength: 64,
})

export type Catalog = Static<typeof CatalogSchema>

export const CancelChangeSetRequestSchema = Type.Object({}, { ref: 'CancelChangeSetRequest' })

export type CancelChangeSetRequest = Static<typeof CancelChangeSetRequestSchema>

export const ClientRequestTokenSchema = Type.String({
  ref: 'ClientRequestToken',
  pattern: '^[!-~]+$',
  minLength: 1,
  maxLength: 64,
})

export type ClientRequestToken = Static<typeof ClientRequestTokenSchema>

export const DeleteResourcePolicyRequestSchema = Type.Object(
  {},
  { ref: 'DeleteResourcePolicyRequest' },
)

export type DeleteResourcePolicyRequest = Static<typeof DeleteResourcePolicyRequestSchema>

export const DescribeChangeSetRequestSchema = Type.Object({}, { ref: 'DescribeChangeSetRequest' })

export type DescribeChangeSetRequest = Static<typeof DescribeChangeSetRequestSchema>

export const DescribeEntityRequestSchema = Type.Object({}, { ref: 'DescribeEntityRequest' })

export type DescribeEntityRequest = Static<typeof DescribeEntityRequestSchema>

export const FilterListSchema = Type.Array(FilterSchema, {
  ref: 'FilterList',
  minItems: 1,
  maxItems: 8,
})

export type FilterList = Static<typeof FilterListSchema>

export const GetResourcePolicyRequestSchema = Type.Object({}, { ref: 'GetResourcePolicyRequest' })

export type GetResourcePolicyRequest = Static<typeof GetResourcePolicyRequestSchema>

export const ListChangeSetsMaxResultIntegerSchema = Type.Integer({
  ref: 'ListChangeSetsMaxResultInteger',
  minimum: 1,
  maximum: 20,
})

export type ListChangeSetsMaxResultInteger = Static<typeof ListChangeSetsMaxResultIntegerSchema>

export const SortSchema = Type.Object(
  {
    SortBy: Type.Optional(
      Type.Intersect([
        SortBySchema,
        Type.Any({
          description:
            '<p>For <code>ListEntities</code>, supported attributes include <code>LastModifiedDate</code> (default), <code>Visibility</code>, <code>EntityId</code>, and <code>Name</code>.</p> <p>For <code>ListChangeSets</code>, supported attributes include <code>StartTime</code> and <code>EndTime</code>.</p>',
        }),
      ]),
    ),
    SortOrder: Type.Optional(
      Type.Intersect([
        SortOrderSchema,
        Type.Any({
          description:
            'The sorting order. Can be <code>ASCENDING</code> or <code>DESCENDING</code>. The default value is <code>DESCENDING</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'Sort',
    description:
      'An object that contains two attributes, <code>SortBy</code> and <code>SortOrder</code>.',
  },
)

export type Sort = Static<typeof SortSchema>

export const ListChangeSetsRequestSchema = Type.Object(
  {
    Catalog: Type.Intersect([
      CatalogSchema,
      Type.Any({
        description:
          'The catalog related to the request. Fixed value: <code>AWSMarketplace</code> ',
      }),
    ]),
    FilterList: Type.Optional(
      Type.Intersect([FilterListSchema, Type.Any({ description: 'An array of filter objects.' })]),
    ),
    Sort: Type.Optional(
      Type.Intersect([
        SortSchema,
        Type.Any({
          description:
            'An object that contains two attributes, <code>SortBy</code> and <code>SortOrder</code>.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        ListChangeSetsMaxResultIntegerSchema,
        Type.Any({
          description:
            'The maximum number of results returned by a single call. This value must be provided in the next call to retrieve the next set of results. By default, this value is 20.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token value retrieved from a previous call to access the next page of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListChangeSetsRequest' },
)

export type ListChangeSetsRequest = Static<typeof ListChangeSetsRequestSchema>

export const ListEntitiesMaxResultIntegerSchema = Type.Integer({
  ref: 'ListEntitiesMaxResultInteger',
  minimum: 1,
  maximum: 50,
})

export type ListEntitiesMaxResultInteger = Static<typeof ListEntitiesMaxResultIntegerSchema>

export const OwnershipTypeSchema = Type.Union([Type.Literal('SELF'), Type.Literal('SHARED')], {
  ref: 'OwnershipType',
})

export type OwnershipType = Static<typeof OwnershipTypeSchema>

export const ListEntitiesRequestSchema = Type.Object(
  {
    Catalog: Type.Intersect([
      CatalogSchema,
      Type.Any({
        description:
          'The catalog related to the request. Fixed value: <code>AWSMarketplace</code> ',
      }),
    ]),
    EntityType: Type.Intersect([
      EntityTypeSchema,
      Type.Any({ description: 'The type of entities to retrieve.' }),
    ]),
    FilterList: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({
          description:
            'An array of filter objects. Each filter object contains two attributes, <code>filterName</code> and <code>filterValues</code>.',
        }),
      ]),
    ),
    Sort: Type.Optional(
      Type.Intersect([
        SortSchema,
        Type.Any({
          description:
            'An object that contains two attributes, <code>SortBy</code> and <code>SortOrder</code>.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The value of the next token, if it exists. Null if there are no more results.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        ListEntitiesMaxResultIntegerSchema,
        Type.Any({
          description:
            "Specifies the upper limit of the elements on a single page. If a value isn't provided, the default value is 20.",
        }),
      ]),
    ),
    OwnershipType: Type.Optional(OwnershipTypeSchema),
  },
  { ref: 'ListEntitiesRequest' },
)

export type ListEntitiesRequest = Static<typeof ListEntitiesRequestSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ResourceARNSchema,
      Type.Any({
        description:
          'Required. The Amazon Resource Name (ARN) associated with the resource you want to list tags on.',
      }),
    ]),
  },
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const PutResourcePolicyRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ResourceARNSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the Entity resource you want to associate with a resource policy. ',
      }),
    ]),
    Policy: Type.Intersect([
      ResourcePolicyJsonSchema,
      Type.Any({ description: 'The policy document to set; formatted in JSON.' }),
    ]),
  },
  { ref: 'PutResourcePolicyRequest' },
)

export type PutResourcePolicyRequest = Static<typeof PutResourcePolicyRequestSchema>

export const RequestedChangeListSchema = Type.Array(ChangeSchema, {
  ref: 'RequestedChangeList',
  minItems: 1,
  maxItems: 20,
})

export type RequestedChangeList = Static<typeof RequestedChangeListSchema>

export const StartChangeSetRequestSchema = Type.Object(
  {
    Catalog: Type.Intersect([
      CatalogSchema,
      Type.Any({
        description:
          'The catalog related to the request. Fixed value: <code>AWSMarketplace</code> ',
      }),
    ]),
    ChangeSet: Type.Intersect([
      RequestedChangeListSchema,
      Type.Any({ description: 'Array of <code>change</code> object.' }),
    ]),
    ChangeSetName: Type.Optional(
      Type.Intersect([
        ChangeSetNameSchema,
        Type.Any({
          description:
            'Optional case sensitive string of up to 100 ASCII characters. The change set name can be used to filter the list of change sets. ',
        }),
      ]),
    ),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({ description: 'A unique token to identify the request to ensure idempotency.' }),
      ]),
    ),
    ChangeSetTags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'A list of objects specifying each key name and value for the <code>ChangeSetTags</code> property.',
        }),
      ]),
    ),
  },
  { ref: 'StartChangeSetRequest' },
)

export type StartChangeSetRequest = Static<typeof StartChangeSetRequestSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeyList',
  minItems: 1,
  maxItems: 200,
})

export type TagKeyList = Static<typeof TagKeyListSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ResourceARNSchema,
      Type.Any({
        description:
          'Required. The Amazon Resource Name (ARN) associated with the resource you want to tag.',
      }),
    ]),
    Tags: Type.Intersect([
      TagListSchema,
      Type.Any({
        description:
          'Required. A list of objects specifying each key name and value. Number of objects allowed: 1-50.',
      }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ResourceARNSchema,
      Type.Any({
        description:
          'Required. The Amazon Resource Name (ARN) associated with the resource you want to remove the tag from.',
      }),
    ]),
    TagKeys: Type.Intersect([
      TagKeyListSchema,
      Type.Any({
        description:
          'Required. A list of key names of tags to be removed. Number of strings allowed: 0-256.',
      }),
    ]),
  },
  { ref: 'UntagResourceRequest' },
)

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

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
