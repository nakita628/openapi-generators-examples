import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ResourceIdSchema = type('string')
  .and(/^[\w\-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'ResourceId' })

export type ResourceId = typeof ResourceIdSchema.infer

export const ARNSchema = type('string')
  .and(/^[a-zA-Z0-9:*\/-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'ARN' })

export type ARN = typeof ARNSchema.infer

export const CancelChangeSetResponseSchema = type({
  'ChangeSetId?': type(ResourceIdSchema).and(
    type('unknown').describe(
      'The unique identifier for the change set referenced in this request.',
    ),
  ),
  'ChangeSetArn?': type(ARNSchema).and(
    type('unknown').describe('The ARN associated with the change set referenced in this request.'),
  ),
}).configure({ ref: 'CancelChangeSetResponse' })

export type CancelChangeSetResponse = typeof CancelChangeSetResponseSchema.infer

export const InternalServiceExceptionSchema = type('unknown').configure({
  ref: 'InternalServiceException',
})

export type InternalServiceException = typeof InternalServiceExceptionSchema.infer

export const AccessDeniedExceptionSchema = type('unknown').configure({
  ref: 'AccessDeniedException',
})

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const ValidationExceptionSchema = type('unknown').configure({ ref: 'ValidationException' })

export type ValidationException = typeof ValidationExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown').configure({
  ref: 'ResourceNotFoundException',
})

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const ResourceInUseExceptionSchema = type('unknown').configure({
  ref: 'ResourceInUseException',
})

export type ResourceInUseException = typeof ResourceInUseExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown').configure({ ref: 'ThrottlingException' })

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const DeleteResourcePolicyResponseSchema = type({}).configure({
  ref: 'DeleteResourcePolicyResponse',
})

export type DeleteResourcePolicyResponse = typeof DeleteResourcePolicyResponseSchema.infer

export const ChangeSetNameSchema = type('string')
  .and(/^[\w\s+=.:@-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
  .configure({ ref: 'ChangeSetName' })

export type ChangeSetName = typeof ChangeSetNameSchema.infer

export const DateTimeISO8601Schema = type('string')
  .and(
    /^([\d]{4})\-(1[0-2]|0[1-9])\-(3[01]|0[1-9]|[12][\d])T(2[0-3]|[01][\d]):([0-5][\d]):([0-5][\d])Z$/,
  )
  .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters'))
  .configure({ ref: 'DateTimeISO8601' })

export type DateTimeISO8601 = typeof DateTimeISO8601Schema.infer

export const ChangeStatusSchema = type(
  "'PREPARING' | 'APPLYING' | 'SUCCEEDED' | 'CANCELLED' | 'FAILED'",
).configure({ ref: 'ChangeStatus' })

export type ChangeStatus = typeof ChangeStatusSchema.infer

export const FailureCodeSchema = type("'CLIENT_ERROR' | 'SERVER_FAULT'").configure({
  ref: 'FailureCode',
})

export type FailureCode = typeof FailureCodeSchema.infer

export const ExceptionMessageContentSchema = type('string')
  .and(/^(.)+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'ExceptionMessageContent' })

export type ExceptionMessageContent = typeof ExceptionMessageContentSchema.infer

export const ChangeTypeSchema = type('string')
  .and(/^[A-Z][\w]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'ChangeType' })

export type ChangeType = typeof ChangeTypeSchema.infer

export const EntityTypeSchema = type('string')
  .and(/^[a-zA-Z]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'EntityType' })

export type EntityType = typeof EntityTypeSchema.infer

export const IdentifierSchema = type('string')
  .and(/^[\w\-@]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'Identifier' })

export type Identifier = typeof IdentifierSchema.infer

export const EntitySchema = type({
  Type: type(EntityTypeSchema).and(type('unknown').describe('The type of entity.')),
  'Identifier?': type(IdentifierSchema).and(
    type('unknown').describe('The identifier for the entity.'),
  ),
})
  .describe(
    'An entity contains data that describes your product, its supported features, and how it can be used or launched by your customer. ',
  )
  .configure({ ref: 'Entity' })

export type Entity = typeof EntitySchema.infer

export const JsonSchema = type('string')
  .and(/^[\s]*\{[\s\S]*\}[\s]*$/)
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'))
  .configure({ ref: 'Json' })

export type Json = typeof JsonSchema.infer

export const ErrorCodeStringSchema = type('string')
  .and(/^[a-zA-Z_]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 72 || ctx.mustBe('at most 72 characters'))
  .configure({ ref: 'ErrorCodeString' })

export type ErrorCodeString = typeof ErrorCodeStringSchema.infer

export const ErrorDetailSchema = type({
  'ErrorCode?': type(ErrorCodeStringSchema).and(
    type('unknown').describe('The error code that identifies the type of error.'),
  ),
  'ErrorMessage?': type(ExceptionMessageContentSchema).and(
    type('unknown').describe('The message for the error.'),
  ),
})
  .describe('Details about the error.')
  .configure({ ref: 'ErrorDetail' })

export type ErrorDetail = typeof ErrorDetailSchema.infer

export const ErrorDetailListSchema = type(ErrorDetailSchema)
  .array()
  .configure({ ref: 'ErrorDetailList' })

export type ErrorDetailList = typeof ErrorDetailListSchema.infer

export const ChangeNameSchema = type('string')
  .and(/^[a-zA-Z]$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 72 || ctx.mustBe('at most 72 characters'))
  .configure({ ref: 'ChangeName' })

export type ChangeName = typeof ChangeNameSchema.infer

export const ChangeSummarySchema = type({
  'ChangeType?': type(ChangeTypeSchema).and(type('unknown').describe('The type of the change.')),
  'Entity?': type(EntitySchema).and(type('unknown').describe('The entity to be changed.')),
  'Details?': type(JsonSchema).and(
    type('unknown').describe(
      'This object contains details specific to the change type of the requested change.',
    ),
  ),
  'ErrorDetailList?': type(ErrorDetailListSchema).and(
    type('unknown').describe(
      'An array of <code>ErrorDetail</code> objects associated with the change.',
    ),
  ),
  'ChangeName?': type(ChangeNameSchema).and(
    type('unknown').describe('Optional name for the change.'),
  ),
})
  .describe(
    "This object is a container for common summary information about the change. The summary doesn't contain the whole change structure.",
  )
  .configure({ ref: 'ChangeSummary' })

export type ChangeSummary = typeof ChangeSummarySchema.infer

export const ChangeSetDescriptionSchema = type(ChangeSummarySchema)
  .array()
  .configure({ ref: 'ChangeSetDescription' })

export type ChangeSetDescription = typeof ChangeSetDescriptionSchema.infer

export const DescribeChangeSetResponseSchema = type({
  'ChangeSetId?': type(ResourceIdSchema).and(
    type('unknown').describe(
      'Required. The unique identifier for the change set referenced in this request.',
    ),
  ),
  'ChangeSetArn?': type(ARNSchema).and(
    type('unknown').describe(
      'The ARN associated with the unique identifier for the change set referenced in this request.',
    ),
  ),
  'ChangeSetName?': type(ChangeSetNameSchema).and(
    type('unknown').describe(
      'The optional name provided in the <code>StartChangeSet</code> request. If you do not provide a name, one is set by default.',
    ),
  ),
  'StartTime?': type(DateTimeISO8601Schema).and(
    type('unknown').describe(
      'The date and time, in ISO 8601 format (2018-02-27T13:45:22Z), the request started. ',
    ),
  ),
  'EndTime?': type(DateTimeISO8601Schema).and(
    type('unknown').describe(
      'The date and time, in ISO 8601 format (2018-02-27T13:45:22Z), the request transitioned to a terminal state. The change cannot transition to a different state. Null if the request is not in a terminal state. ',
    ),
  ),
  'Status?': type(ChangeStatusSchema).and(
    type('unknown').describe('The status of the change request.'),
  ),
  'FailureCode?': type(FailureCodeSchema).and(
    type('unknown').describe(
      'Returned if the change set is in <code>FAILED</code> status. Can be either <code>CLIENT_ERROR</code>, which means that there are issues with the request (see the <code>ErrorDetailList</code>), or <code>SERVER_FAULT</code>, which means that there is a problem in the system, and you should retry your request.',
    ),
  ),
  'FailureDescription?': type(ExceptionMessageContentSchema).and(
    type('unknown').describe(
      'Returned if there is a failure on the change set, but that failure is not related to any of the changes in the request.',
    ),
  ),
  'ChangeSet?': type(ChangeSetDescriptionSchema).and(
    type('unknown').describe('An array of <code>ChangeSummary</code> objects.'),
  ),
}).configure({ ref: 'DescribeChangeSetResponse' })

export type DescribeChangeSetResponse = typeof DescribeChangeSetResponseSchema.infer

export const DescribeEntityResponseSchema = type({
  'EntityType?': type(EntityTypeSchema).and(
    type('unknown').describe(
      'The named type of the entity, in the format of <code>EntityType@Version</code>.',
    ),
  ),
  'EntityIdentifier?': type(IdentifierSchema).and(
    type('unknown').describe(
      'The identifier of the entity, in the format of <code>EntityId@RevisionId</code>.',
    ),
  ),
  'EntityArn?': type(ARNSchema).and(
    type('unknown').describe(
      'The ARN associated to the unique identifier for the entity referenced in this request.',
    ),
  ),
  'LastModifiedDate?': type(DateTimeISO8601Schema).and(
    type('unknown').describe(
      'The last modified date of the entity, in ISO 8601 format (2018-02-27T13:45:22Z).',
    ),
  ),
  'Details?': type(JsonSchema).and(
    type('unknown').describe('This stringified JSON object includes the details of the entity.'),
  ),
}).configure({ ref: 'DescribeEntityResponse' })

export type DescribeEntityResponse = typeof DescribeEntityResponseSchema.infer

export const ResourceNotSupportedExceptionSchema = type('unknown').configure({
  ref: 'ResourceNotSupportedException',
})

export type ResourceNotSupportedException = typeof ResourceNotSupportedExceptionSchema.infer

export const ResourcePolicyJsonSchema = type('string')
  .and(/^[\u0009\u000A\u000D\u0020-\u00FF]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 10240 || ctx.mustBe('at most 10240 characters'))
  .configure({ ref: 'ResourcePolicyJson' })

export type ResourcePolicyJson = typeof ResourcePolicyJsonSchema.infer

export const GetResourcePolicyResponseSchema = type({
  'Policy?': type(ResourcePolicyJsonSchema).and(
    type('unknown').describe('The policy document to set; formatted in JSON.'),
  ),
}).configure({ ref: 'GetResourcePolicyResponse' })

export type GetResourcePolicyResponse = typeof GetResourcePolicyResponseSchema.infer

export const ResourceIdListSchema = type(ResourceIdSchema)
  .array()
  .configure({ ref: 'ResourceIdList' })

export type ResourceIdList = typeof ResourceIdListSchema.infer

export const ChangeSetSummaryListItemSchema = type({
  'ChangeSetId?': type(ResourceIdSchema).and(
    type('unknown').describe('The unique identifier for a change set.'),
  ),
  'ChangeSetArn?': type(ARNSchema).and(
    type('unknown').describe(
      'The ARN associated with the unique identifier for the change set referenced in this request.',
    ),
  ),
  'ChangeSetName?': type(ChangeSetNameSchema).and(
    type('unknown').describe('The non-unique name for the change set.'),
  ),
  'StartTime?': type(DateTimeISO8601Schema).and(
    type('unknown').describe(
      'The time, in ISO 8601 format (2018-02-27T13:45:22Z), when the change set was started.',
    ),
  ),
  'EndTime?': type(DateTimeISO8601Schema).and(
    type('unknown').describe(
      'The time, in ISO 8601 format (2018-02-27T13:45:22Z), when the change set was finished.',
    ),
  ),
  'Status?': type(ChangeStatusSchema).and(
    type('unknown').describe('The current status of the change set.'),
  ),
  'EntityIdList?': type(ResourceIdListSchema).and(
    type('unknown').describe(
      'This object is a list of entity IDs (string) that are a part of a change set. The entity ID list is a maximum of 20 entities. It must contain at least one entity.',
    ),
  ),
  'FailureCode?': type(FailureCodeSchema).and(
    type('unknown').describe(
      'Returned if the change set is in <code>FAILED</code> status. Can be either <code>CLIENT_ERROR</code>, which means that there are issues with the request (see the <code>ErrorDetailList</code> of <code>DescribeChangeSet</code>), or <code>SERVER_FAULT</code>, which means that there is a problem in the system, and you should retry your request.',
    ),
  ),
})
  .describe(
    'A summary of a change set returned in a list of change sets when the <code>ListChangeSets</code> action is called.',
  )
  .configure({ ref: 'ChangeSetSummaryListItem' })

export type ChangeSetSummaryListItem = typeof ChangeSetSummaryListItemSchema.infer

export const ChangeSetSummaryListSchema = type(ChangeSetSummaryListItemSchema)
  .array()
  .configure({ ref: 'ChangeSetSummaryList' })

export type ChangeSetSummaryList = typeof ChangeSetSummaryListSchema.infer

export const NextTokenSchema = type('string')
  .and(/^[\w+=.:@\-\/]$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'NextToken' })

export type NextToken = typeof NextTokenSchema.infer

export const ListChangeSetsResponseSchema = type({
  'ChangeSetSummaryList?': type(ChangeSetSummaryListSchema).and(
    type('unknown').describe(' Array of <code>ChangeSetSummaryListItem</code> objects.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The value of the next token, if it exists. Null if there are no more results.',
    ),
  ),
}).configure({ ref: 'ListChangeSetsResponse' })

export type ListChangeSetsResponse = typeof ListChangeSetsResponseSchema.infer

export const FilterNameSchema = type('string')
  .and(/^[a-zA-Z]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'FilterName' })

export type FilterName = typeof FilterNameSchema.infer

export const FilterValueContentSchema = type('string')
  .and(/^(.)+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'FilterValueContent' })

export type FilterValueContent = typeof FilterValueContentSchema.infer

export const ValueListSchema = type(type(FilterValueContentSchema).array())
  .and(type('1 <= unknown[] <= 10'))
  .configure({ ref: 'ValueList' })

export type ValueList = typeof ValueListSchema.infer

export const FilterSchema = type({
  'Name?': type(FilterNameSchema).and(
    type('unknown').describe(
      '<p>For <code>ListEntities</code>, the supported value for this is an <code>EntityId</code>.</p> <p>For <code>ListChangeSets</code>, the supported values are as follows:</p>',
    ),
  ),
  'ValueList?': type(ValueListSchema).and(
    type('unknown').describe(
      '<p> <code>ListEntities</code> - This is a list of unique <code>EntityId</code>s.</p> <p> <code>ListChangeSets</code> - The supported filter names and associated <code>ValueList</code>s is as follows:</p> <ul> <li> <p> <code>ChangeSetName</code> - The supported <code>ValueList</code> is a list of non-unique <code>ChangeSetName</code>s. These are defined when you call the <code>StartChangeSet</code> action.</p> </li> <li> <p> <code>Status</code> - The supported <code>ValueList</code> is a list of statuses for all change set requests.</p> </li> <li> <p> <code>EntityId</code> - The supported <code>ValueList</code> is a list of unique <code>EntityId</code>s.</p> </li> <li> <p> <code>BeforeStartTime</code> - The supported <code>ValueList</code> is a list of all change sets that started before the filter value.</p> </li> <li> <p> <code>AfterStartTime</code> - The supported <code>ValueList</code> is a list of all change sets that started after the filter value.</p> </li> <li> <p> <code>BeforeEndTime</code> - The supported <code>ValueList</code> is a list of all change sets that ended before the filter value.</p> </li> <li> <p> <code>AfterEndTime</code> - The supported <code>ValueList</code> is a list of all change sets that ended after the filter value.</p> </li> </ul>',
    ),
  ),
})
  .describe(
    'A filter object, used to optionally filter results from calls to the <code>ListEntities</code> and <code>ListChangeSets</code> actions.',
  )
  .configure({ ref: 'Filter' })

export type Filter = typeof FilterSchema.infer

export const SortBySchema = type('string')
  .and(/^[a-zA-Z]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'SortBy' })

export type SortBy = typeof SortBySchema.infer

export const SortOrderSchema = type("'ASCENDING' | 'DESCENDING'").configure({ ref: 'SortOrder' })

export type SortOrder = typeof SortOrderSchema.infer

export const EntityNameStringSchema = type('string')
  .and(/^\\S+[\\S\\s]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'EntityNameString' })

export type EntityNameString = typeof EntityNameStringSchema.infer

export const VisibilityValueSchema = type('string')
  .and(/^[a-zA-Z]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'VisibilityValue' })

export type VisibilityValue = typeof VisibilityValueSchema.infer

export const EntitySummarySchema = type({
  'Name?': type(EntityNameStringSchema).and(
    type('unknown').describe(
      'The name for the entity. This value is not unique. It is defined by the seller.',
    ),
  ),
  'EntityType?': type(EntityTypeSchema).and(type('unknown').describe('The type of the entity.')),
  'EntityId?': type(ResourceIdSchema).and(
    type('unknown').describe('The unique identifier for the entity.'),
  ),
  'EntityArn?': type(ARNSchema).and(
    type('unknown').describe('The ARN associated with the unique identifier for the entity.'),
  ),
  'LastModifiedDate?': type(DateTimeISO8601Schema).and(
    type('unknown').describe(
      'The last time the entity was published, using ISO 8601 format (2018-02-27T13:45:22Z).',
    ),
  ),
  'Visibility?': type(VisibilityValueSchema).and(
    type('unknown').describe(
      'The visibility status of the entity to buyers. This value can be <code>Public</code> (everyone can view the entity), <code>Limited</code> (the entity is visible to limited accounts only), or <code>Restricted</code> (the entity was published and then unpublished and only existing buyers can view it). ',
    ),
  ),
})
  .describe(
    "This object is a container for common summary information about the entity. The summary doesn't contain the whole entity structure, but it does contain information common across all entities.",
  )
  .configure({ ref: 'EntitySummary' })

export type EntitySummary = typeof EntitySummarySchema.infer

export const EntitySummaryListSchema = type(EntitySummarySchema)
  .array()
  .configure({ ref: 'EntitySummaryList' })

export type EntitySummaryList = typeof EntitySummaryListSchema.infer

export const ListEntitiesResponseSchema = type({
  'EntitySummaryList?': type(EntitySummaryListSchema).and(
    type('unknown').describe(' Array of <code>EntitySummary</code> object.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The value of the next token if it exists. Null if there is no more result.',
    ),
  ),
}).configure({ ref: 'ListEntitiesResponse' })

export type ListEntitiesResponse = typeof ListEntitiesResponseSchema.infer

export const ResourceARNSchema = type('string')
  .and(/^arn:[\w+=\/,.@-]+:aws-marketplace:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=,.@-]+)*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'ResourceARN' })

export type ResourceARN = typeof ResourceARNSchema.infer

export const TagKeySchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'TagKey' })

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'TagValue' })

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  Key: type(TagKeySchema).and(type('unknown').describe('The key associated with the tag.')),
  Value: type(TagValueSchema).and(type('unknown').describe('The value associated with the tag.')),
})
  .describe('A list of objects specifying each key name and value.')
  .configure({ ref: 'Tag' })

export type Tag = typeof TagSchema.infer

export const TagListSchema = type(type(TagSchema).array())
  .and(type('1 <= unknown[] <= 200'))
  .configure({ ref: 'TagList' })

export type TagList = typeof TagListSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'ResourceArn?': type(ResourceARNSchema).and(
    type('unknown').describe(
      'Required. The ARN associated with the resource you want to list tags on.',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'Required. A list of objects specifying each key name and value. Number of objects allowed: 1-50.',
    ),
  ),
}).configure({ ref: 'ListTagsForResourceResponse' })

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const PutResourcePolicyResponseSchema = type({}).configure({
  ref: 'PutResourcePolicyResponse',
})

export type PutResourcePolicyResponse = typeof PutResourcePolicyResponseSchema.infer

export const StartChangeSetResponseSchema = type({
  'ChangeSetId?': type(ResourceIdSchema).and(
    type('unknown').describe('Unique identifier generated for the request.'),
  ),
  'ChangeSetArn?': type(ARNSchema).and(
    type('unknown').describe(
      'The ARN associated to the unique identifier generated for the request.',
    ),
  ),
}).configure({ ref: 'StartChangeSetResponse' })

export type StartChangeSetResponse = typeof StartChangeSetResponseSchema.infer

export const ChangeSchema = type({
  ChangeType: type(ChangeTypeSchema).and(
    type('unknown').describe(
      'Change types are single string values that describe your intention for the change. Each change type is unique for each <code>EntityType</code> provided in the change\'s scope. For more information on change types available for single-AMI products, see <a href="https://docs.aws.amazon.com/marketplace-catalog/latest/api-reference/ami-products.html#working-with-single-AMI-products">Working with single-AMI products</a>. Also, for more information on change types available for container-based products, see <a href="https://docs.aws.amazon.com/marketplace-catalog/latest/api-reference/container-products.html#working-with-container-products">Working with container products</a>.',
    ),
  ),
  Entity: type(EntitySchema).and(type('unknown').describe('The entity to be changed.')),
  'EntityTags?': type(TagListSchema).and(
    type('unknown').describe('The tags associated with the change.'),
  ),
  Details: type(JsonSchema).and(
    type('unknown').describe(
      'This object contains details specific to the change type of the requested change. For more information on change types available for single-AMI products, see <a href="https://docs.aws.amazon.com/marketplace-catalog/latest/api-reference/ami-products.html#working-with-single-AMI-products">Working with single-AMI products</a>. Also, for more information on change types available for container-based products, see <a href="https://docs.aws.amazon.com/marketplace-catalog/latest/api-reference/container-products.html#working-with-container-products">Working with container products</a>.',
    ),
  ),
  'ChangeName?': type(ChangeNameSchema).and(
    type('unknown').describe('Optional name for the change.'),
  ),
})
  .describe(
    'An object that contains the <code>ChangeType</code>, <code>Details</code>, and <code>Entity</code>.',
  )
  .configure({ ref: 'Change' })

export type Change = typeof ChangeSchema.infer

export const ServiceQuotaExceededExceptionSchema = type('unknown').configure({
  ref: 'ServiceQuotaExceededException',
})

export type ServiceQuotaExceededException = typeof ServiceQuotaExceededExceptionSchema.infer

export const TagResourceResponseSchema = type({}).configure({ ref: 'TagResourceResponse' })

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const UntagResourceResponseSchema = type({}).configure({ ref: 'UntagResourceResponse' })

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const CatalogSchema = type('string')
  .and(/^[a-zA-Z]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'Catalog' })

export type Catalog = typeof CatalogSchema.infer

export const CancelChangeSetRequestSchema = type({}).configure({ ref: 'CancelChangeSetRequest' })

export type CancelChangeSetRequest = typeof CancelChangeSetRequestSchema.infer

export const ClientRequestTokenSchema = type('string')
  .and(/^[!-~]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'ClientRequestToken' })

export type ClientRequestToken = typeof ClientRequestTokenSchema.infer

export const DeleteResourcePolicyRequestSchema = type({}).configure({
  ref: 'DeleteResourcePolicyRequest',
})

export type DeleteResourcePolicyRequest = typeof DeleteResourcePolicyRequestSchema.infer

export const DescribeChangeSetRequestSchema = type({}).configure({
  ref: 'DescribeChangeSetRequest',
})

export type DescribeChangeSetRequest = typeof DescribeChangeSetRequestSchema.infer

export const DescribeEntityRequestSchema = type({}).configure({ ref: 'DescribeEntityRequest' })

export type DescribeEntityRequest = typeof DescribeEntityRequestSchema.infer

export const FilterListSchema = type(type(FilterSchema).array())
  .and(type('1 <= unknown[] <= 8'))
  .configure({ ref: 'FilterList' })

export type FilterList = typeof FilterListSchema.infer

export const GetResourcePolicyRequestSchema = type({}).configure({
  ref: 'GetResourcePolicyRequest',
})

export type GetResourcePolicyRequest = typeof GetResourcePolicyRequestSchema.infer

export const ListChangeSetsMaxResultIntegerSchema = type(
  'number.integer >= 1 & number.integer <= 20',
).configure({ ref: 'ListChangeSetsMaxResultInteger' })

export type ListChangeSetsMaxResultInteger = typeof ListChangeSetsMaxResultIntegerSchema.infer

export const SortSchema = type({
  'SortBy?': type(SortBySchema).and(
    type('unknown').describe(
      '<p>For <code>ListEntities</code>, supported attributes include <code>LastModifiedDate</code> (default), <code>Visibility</code>, <code>EntityId</code>, and <code>Name</code>.</p> <p>For <code>ListChangeSets</code>, supported attributes include <code>StartTime</code> and <code>EndTime</code>.</p>',
    ),
  ),
  'SortOrder?': type(SortOrderSchema).and(
    type('unknown').describe(
      'The sorting order. Can be <code>ASCENDING</code> or <code>DESCENDING</code>. The default value is <code>DESCENDING</code>.',
    ),
  ),
})
  .describe(
    'An object that contains two attributes, <code>SortBy</code> and <code>SortOrder</code>.',
  )
  .configure({ ref: 'Sort' })

export type Sort = typeof SortSchema.infer

export const ListChangeSetsRequestSchema = type({
  Catalog: type(CatalogSchema).and(
    type('unknown').describe(
      'The catalog related to the request. Fixed value: <code>AWSMarketplace</code> ',
    ),
  ),
  'FilterList?': type(FilterListSchema).and(
    type('unknown').describe('An array of filter objects.'),
  ),
  'Sort?': type(SortSchema).and(
    type('unknown').describe(
      'An object that contains two attributes, <code>SortBy</code> and <code>SortOrder</code>.',
    ),
  ),
  'MaxResults?': type(ListChangeSetsMaxResultIntegerSchema).and(
    type('unknown').describe(
      'The maximum number of results returned by a single call. This value must be provided in the next call to retrieve the next set of results. By default, this value is 20.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token value retrieved from a previous call to access the next page of results.',
    ),
  ),
}).configure({ ref: 'ListChangeSetsRequest' })

export type ListChangeSetsRequest = typeof ListChangeSetsRequestSchema.infer

export const ListEntitiesMaxResultIntegerSchema = type(
  'number.integer >= 1 & number.integer <= 50',
).configure({ ref: 'ListEntitiesMaxResultInteger' })

export type ListEntitiesMaxResultInteger = typeof ListEntitiesMaxResultIntegerSchema.infer

export const OwnershipTypeSchema = type("'SELF' | 'SHARED'").configure({ ref: 'OwnershipType' })

export type OwnershipType = typeof OwnershipTypeSchema.infer

export const ListEntitiesRequestSchema = type({
  Catalog: type(CatalogSchema).and(
    type('unknown').describe(
      'The catalog related to the request. Fixed value: <code>AWSMarketplace</code> ',
    ),
  ),
  EntityType: type(EntityTypeSchema).and(
    type('unknown').describe('The type of entities to retrieve.'),
  ),
  'FilterList?': type(FilterListSchema).and(
    type('unknown').describe(
      'An array of filter objects. Each filter object contains two attributes, <code>filterName</code> and <code>filterValues</code>.',
    ),
  ),
  'Sort?': type(SortSchema).and(
    type('unknown').describe(
      'An object that contains two attributes, <code>SortBy</code> and <code>SortOrder</code>.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The value of the next token, if it exists. Null if there are no more results.',
    ),
  ),
  'MaxResults?': type(ListEntitiesMaxResultIntegerSchema).and(
    type('unknown').describe(
      "Specifies the upper limit of the elements on a single page. If a value isn't provided, the default value is 20.",
    ),
  ),
  'OwnershipType?': OwnershipTypeSchema,
}).configure({ ref: 'ListEntitiesRequest' })

export type ListEntitiesRequest = typeof ListEntitiesRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({
  ResourceArn: type(ResourceARNSchema).and(
    type('unknown').describe(
      'Required. The Amazon Resource Name (ARN) associated with the resource you want to list tags on.',
    ),
  ),
}).configure({ ref: 'ListTagsForResourceRequest' })

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const PutResourcePolicyRequestSchema = type({
  ResourceArn: type(ResourceARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Entity resource you want to associate with a resource policy. ',
    ),
  ),
  Policy: type(ResourcePolicyJsonSchema).and(
    type('unknown').describe('The policy document to set; formatted in JSON.'),
  ),
}).configure({ ref: 'PutResourcePolicyRequest' })

export type PutResourcePolicyRequest = typeof PutResourcePolicyRequestSchema.infer

export const RequestedChangeListSchema = type(type(ChangeSchema).array())
  .and(type('1 <= unknown[] <= 20'))
  .configure({ ref: 'RequestedChangeList' })

export type RequestedChangeList = typeof RequestedChangeListSchema.infer

export const StartChangeSetRequestSchema = type({
  Catalog: type(CatalogSchema).and(
    type('unknown').describe(
      'The catalog related to the request. Fixed value: <code>AWSMarketplace</code> ',
    ),
  ),
  ChangeSet: type(RequestedChangeListSchema).and(
    type('unknown').describe('Array of <code>change</code> object.'),
  ),
  'ChangeSetName?': type(ChangeSetNameSchema).and(
    type('unknown').describe(
      'Optional case sensitive string of up to 100 ASCII characters. The change set name can be used to filter the list of change sets. ',
    ),
  ),
  'ClientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe('A unique token to identify the request to ensure idempotency.'),
  ),
  'ChangeSetTags?': type(TagListSchema).and(
    type('unknown').describe(
      'A list of objects specifying each key name and value for the <code>ChangeSetTags</code> property.',
    ),
  ),
}).configure({ ref: 'StartChangeSetRequest' })

export type StartChangeSetRequest = typeof StartChangeSetRequestSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array())
  .and(type('1 <= unknown[] <= 200'))
  .configure({ ref: 'TagKeyList' })

export type TagKeyList = typeof TagKeyListSchema.infer

export const TagResourceRequestSchema = type({
  ResourceArn: type(ResourceARNSchema).and(
    type('unknown').describe(
      'Required. The Amazon Resource Name (ARN) associated with the resource you want to tag.',
    ),
  ),
  Tags: type(TagListSchema).and(
    type('unknown').describe(
      'Required. A list of objects specifying each key name and value. Number of objects allowed: 1-50.',
    ),
  ),
}).configure({ ref: 'TagResourceRequest' })

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceRequestSchema = type({
  ResourceArn: type(ResourceARNSchema).and(
    type('unknown').describe(
      'Required. The Amazon Resource Name (ARN) associated with the resource you want to remove the tag from.',
    ),
  ),
  TagKeys: type(TagKeyListSchema).and(
    type('unknown').describe(
      'Required. A list of key names of tags to be removed. Number of strings allowed: 0-256.',
    ),
  ),
}).configure({ ref: 'UntagResourceRequest' })

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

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
