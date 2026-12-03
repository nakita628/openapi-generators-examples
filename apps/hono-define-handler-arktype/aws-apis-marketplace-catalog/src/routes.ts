import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ResourceIdSchema = type('string')
  .and(/^[\w\-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type ResourceId = typeof ResourceIdSchema.infer

export const ARNSchema = type('string')
  .and(/^[a-zA-Z0-9:*\/-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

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
})

export type CancelChangeSetResponse = typeof CancelChangeSetResponseSchema.infer

export const InternalServiceExceptionSchema = type('unknown')

export type InternalServiceException = typeof InternalServiceExceptionSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationException = typeof ValidationExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const ResourceInUseExceptionSchema = type('unknown')

export type ResourceInUseException = typeof ResourceInUseExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown')

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const DeleteResourcePolicyResponseSchema = type({})

export type DeleteResourcePolicyResponse = typeof DeleteResourcePolicyResponseSchema.infer

export const ChangeSetNameSchema = type('string')
  .and(/^[\w\s+=.:@-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type ChangeSetName = typeof ChangeSetNameSchema.infer

export const DateTimeISO8601Schema = type('string')
  .and(
    /^([\d]{4})\-(1[0-2]|0[1-9])\-(3[01]|0[1-9]|[12][\d])T(2[0-3]|[01][\d]):([0-5][\d]):([0-5][\d])Z$/,
  )
  .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters'))

export type DateTimeISO8601 = typeof DateTimeISO8601Schema.infer

export const ChangeStatusSchema = type(
  "'PREPARING' | 'APPLYING' | 'SUCCEEDED' | 'CANCELLED' | 'FAILED'",
)

export type ChangeStatus = typeof ChangeStatusSchema.infer

export const FailureCodeSchema = type("'CLIENT_ERROR' | 'SERVER_FAULT'")

export type FailureCode = typeof FailureCodeSchema.infer

export const ExceptionMessageContentSchema = type('string')
  .and(/^(.)+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type ExceptionMessageContent = typeof ExceptionMessageContentSchema.infer

export const ChangeTypeSchema = type('string')
  .and(/^[A-Z][\w]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type ChangeType = typeof ChangeTypeSchema.infer

export const EntityTypeSchema = type('string')
  .and(/^[a-zA-Z]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type EntityType = typeof EntityTypeSchema.infer

export const IdentifierSchema = type('string')
  .and(/^[\w\-@]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type Identifier = typeof IdentifierSchema.infer

export const EntitySchema = type({
  Type: type(EntityTypeSchema).and(type('unknown').describe('The type of entity.')),
  'Identifier?': type(IdentifierSchema).and(
    type('unknown').describe('The identifier for the entity.'),
  ),
}).describe(
  'An entity contains data that describes your product, its supported features, and how it can be used or launched by your customer. ',
)

export type Entity = typeof EntitySchema.infer

export const JsonSchema = type('string')
  .and(/^[\s]*\{[\s\S]*\}[\s]*$/)
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'))

export type Json = typeof JsonSchema.infer

export const ErrorCodeStringSchema = type('string')
  .and(/^[a-zA-Z_]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 72 || ctx.mustBe('at most 72 characters'))

export type ErrorCodeString = typeof ErrorCodeStringSchema.infer

export const ErrorDetailSchema = type({
  'ErrorCode?': type(ErrorCodeStringSchema).and(
    type('unknown').describe('The error code that identifies the type of error.'),
  ),
  'ErrorMessage?': type(ExceptionMessageContentSchema).and(
    type('unknown').describe('The message for the error.'),
  ),
}).describe('Details about the error.')

export type ErrorDetail = typeof ErrorDetailSchema.infer

export const ErrorDetailListSchema = type(ErrorDetailSchema).array()

export type ErrorDetailList = typeof ErrorDetailListSchema.infer

export const ChangeNameSchema = type('string')
  .and(/^[a-zA-Z]$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 72 || ctx.mustBe('at most 72 characters'))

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
}).describe(
  "This object is a container for common summary information about the change. The summary doesn't contain the whole change structure.",
)

export type ChangeSummary = typeof ChangeSummarySchema.infer

export const ChangeSetDescriptionSchema = type(ChangeSummarySchema).array()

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
})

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
})

export type DescribeEntityResponse = typeof DescribeEntityResponseSchema.infer

export const ResourceNotSupportedExceptionSchema = type('unknown')

export type ResourceNotSupportedException = typeof ResourceNotSupportedExceptionSchema.infer

export const ResourcePolicyJsonSchema = type('string')
  .and(/^[\u0009\u000A\u000D\u0020-\u00FF]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 10240 || ctx.mustBe('at most 10240 characters'))

export type ResourcePolicyJson = typeof ResourcePolicyJsonSchema.infer

export const GetResourcePolicyResponseSchema = type({
  'Policy?': type(ResourcePolicyJsonSchema).and(
    type('unknown').describe('The policy document to set; formatted in JSON.'),
  ),
})

export type GetResourcePolicyResponse = typeof GetResourcePolicyResponseSchema.infer

export const ResourceIdListSchema = type(ResourceIdSchema).array()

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
}).describe(
  'A summary of a change set returned in a list of change sets when the <code>ListChangeSets</code> action is called.',
)

export type ChangeSetSummaryListItem = typeof ChangeSetSummaryListItemSchema.infer

export const ChangeSetSummaryListSchema = type(ChangeSetSummaryListItemSchema).array()

export type ChangeSetSummaryList = typeof ChangeSetSummaryListSchema.infer

export const NextTokenSchema = type('string')
  .and(/^[\w+=.:@\-\/]$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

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
})

export type ListChangeSetsResponse = typeof ListChangeSetsResponseSchema.infer

export const FilterNameSchema = type('string')
  .and(/^[a-zA-Z]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type FilterName = typeof FilterNameSchema.infer

export const FilterValueContentSchema = type('string')
  .and(/^(.)+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type FilterValueContent = typeof FilterValueContentSchema.infer

export const ValueListSchema = type(type(FilterValueContentSchema).array()).and(
  type('1 <= unknown[] <= 10'),
)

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
}).describe(
  'A filter object, used to optionally filter results from calls to the <code>ListEntities</code> and <code>ListChangeSets</code> actions.',
)

export type Filter = typeof FilterSchema.infer

export const SortBySchema = type('string')
  .and(/^[a-zA-Z]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type SortBy = typeof SortBySchema.infer

export const SortOrderSchema = type("'ASCENDING' | 'DESCENDING'")

export type SortOrder = typeof SortOrderSchema.infer

export const EntityNameStringSchema = type('string')
  .and(/^\\S+[\\S\\s]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type EntityNameString = typeof EntityNameStringSchema.infer

export const VisibilityValueSchema = type('string')
  .and(/^[a-zA-Z]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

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
}).describe(
  "This object is a container for common summary information about the entity. The summary doesn't contain the whole entity structure, but it does contain information common across all entities.",
)

export type EntitySummary = typeof EntitySummarySchema.infer

export const EntitySummaryListSchema = type(EntitySummarySchema).array()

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
})

export type ListEntitiesResponse = typeof ListEntitiesResponseSchema.infer

export const ResourceARNSchema = type('string')
  .and(/^arn:[\w+=\/,.@-]+:aws-marketplace:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=,.@-]+)*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type ResourceARN = typeof ResourceARNSchema.infer

export const TagKeySchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  Key: type(TagKeySchema).and(type('unknown').describe('The key associated with the tag.')),
  Value: type(TagValueSchema).and(type('unknown').describe('The value associated with the tag.')),
}).describe('A list of objects specifying each key name and value.')

export type Tag = typeof TagSchema.infer

export const TagListSchema = type(type(TagSchema).array()).and(type('1 <= unknown[] <= 200'))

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
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const PutResourcePolicyResponseSchema = type({})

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
})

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
}).describe(
  'An object that contains the <code>ChangeType</code>, <code>Details</code>, and <code>Entity</code>.',
)

export type Change = typeof ChangeSchema.infer

export const ServiceQuotaExceededExceptionSchema = type('unknown')

export type ServiceQuotaExceededException = typeof ServiceQuotaExceededExceptionSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const CatalogSchema = type('string')
  .and(/^[a-zA-Z]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type Catalog = typeof CatalogSchema.infer

export const CancelChangeSetRequestSchema = type({})

export type CancelChangeSetRequest = typeof CancelChangeSetRequestSchema.infer

export const ClientRequestTokenSchema = type('string')
  .and(/^[!-~]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ClientRequestToken = typeof ClientRequestTokenSchema.infer

export const DeleteResourcePolicyRequestSchema = type({})

export type DeleteResourcePolicyRequest = typeof DeleteResourcePolicyRequestSchema.infer

export const DescribeChangeSetRequestSchema = type({})

export type DescribeChangeSetRequest = typeof DescribeChangeSetRequestSchema.infer

export const DescribeEntityRequestSchema = type({})

export type DescribeEntityRequest = typeof DescribeEntityRequestSchema.infer

export const FilterListSchema = type(type(FilterSchema).array()).and(type('1 <= unknown[] <= 8'))

export type FilterList = typeof FilterListSchema.infer

export const GetResourcePolicyRequestSchema = type({})

export type GetResourcePolicyRequest = typeof GetResourcePolicyRequestSchema.infer

export const ListChangeSetsMaxResultIntegerSchema = type(
  'number.integer >= 1 & number.integer <= 20',
)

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
}).describe(
  'An object that contains two attributes, <code>SortBy</code> and <code>SortOrder</code>.',
)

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
})

export type ListChangeSetsRequest = typeof ListChangeSetsRequestSchema.infer

export const ListEntitiesMaxResultIntegerSchema = type('number.integer >= 1 & number.integer <= 50')

export type ListEntitiesMaxResultInteger = typeof ListEntitiesMaxResultIntegerSchema.infer

export const OwnershipTypeSchema = type("'SELF' | 'SHARED'")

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
})

export type ListEntitiesRequest = typeof ListEntitiesRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({
  ResourceArn: type(ResourceARNSchema).and(
    type('unknown').describe(
      'Required. The Amazon Resource Name (ARN) associated with the resource you want to list tags on.',
    ),
  ),
})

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
})

export type PutResourcePolicyRequest = typeof PutResourcePolicyRequestSchema.infer

export const RequestedChangeListSchema = type(type(ChangeSchema).array()).and(
  type('1 <= unknown[] <= 20'),
)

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
})

export type StartChangeSetRequest = typeof StartChangeSetRequestSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('1 <= unknown[] <= 200'))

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
})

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
})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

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

export const patchCancelChangeSetCatalogChangeSetIdHandler = defineHandler({
  query: {
    '~standard': type({
      catalog: type('string')
        .and(/^[a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      changeSetId: type('string')
        .and(/^[\w\-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': CancelChangeSetResponseSchema['~standard'] },
})

export const deleteDeleteResourcePolicyResourceArnHandler = defineHandler({
  query: {
    '~standard': type({
      resourceArn: type('string')
        .and(/^arn:[\w+=\/,.@-]+:aws-marketplace:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=,.@-]+)*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteResourcePolicyResponseSchema['~standard'] },
})

export const getDescribeChangeSetCatalogChangeSetIdHandler = defineHandler({
  query: {
    '~standard': type({
      catalog: type('string')
        .and(/^[a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      changeSetId: type('string')
        .and(/^[\w\-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeChangeSetResponseSchema['~standard'] },
})

export const getDescribeEntityCatalogEntityIdHandler = defineHandler({
  query: {
    '~standard': type({
      catalog: type('string')
        .and(/^[a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      entityId: type('string')
        .and(/^[\w\-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeEntityResponseSchema['~standard'] },
})

export const getGetResourcePolicyResourceArnHandler = defineHandler({
  query: {
    '~standard': type({
      resourceArn: type('string')
        .and(/^arn:[\w+=\/,.@-]+:aws-marketplace:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=,.@-]+)*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetResourcePolicyResponseSchema['~standard'] },
})

export const postListChangeSetsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      Catalog: type('string')
        .and(/^[a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('The catalog related to the request. Fixed value: <code>AWSMarketplace</code> '),
      'FilterList?': type(type(FilterSchema).array())
        .and(type('1 <= unknown[] <= 8'))
        .describe('An array of filter objects.'),
      'Sort?': type({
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
      }).describe(
        'An object that contains two attributes, <code>SortBy</code> and <code>SortOrder</code>.',
      ),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 20').describe(
        'The maximum number of results returned by a single call. This value must be provided in the next call to retrieve the next set of results. By default, this value is 20.',
      ),
      'NextToken?': type('string')
        .and(/^[\w+=.:@\-\/]$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          'The token value retrieved from a previous call to access the next page of results.',
        ),
    })['~standard'],
  },
  response: { '~standard': ListChangeSetsResponseSchema['~standard'] },
})

export const postListEntitiesHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      Catalog: type('string')
        .and(/^[a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('The catalog related to the request. Fixed value: <code>AWSMarketplace</code> '),
      EntityType: type('string')
        .and(/^[a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The type of entities to retrieve.'),
      'FilterList?': type(type(FilterSchema).array())
        .and(type('1 <= unknown[] <= 8'))
        .describe(
          'An array of filter objects. Each filter object contains two attributes, <code>filterName</code> and <code>filterValues</code>.',
        ),
      'Sort?': type({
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
      }).describe(
        'An object that contains two attributes, <code>SortBy</code> and <code>SortOrder</code>.',
      ),
      'NextToken?': type('string')
        .and(/^[\w+=.:@\-\/]$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The value of the next token, if it exists. Null if there are no more results.'),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 50').describe(
        "Specifies the upper limit of the elements on a single page. If a value isn't provided, the default value is 20.",
      ),
      'OwnershipType?': type("'SELF' | 'SHARED'").describe(''),
    })['~standard'],
  },
  response: { '~standard': ListEntitiesResponseSchema['~standard'] },
})

export const postListTagsForResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      ResourceArn: type('string')
        .and(/^arn:[\w+=\/,.@-]+:aws-marketplace:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=,.@-]+)*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'Required. The Amazon Resource Name (ARN) associated with the resource you want to list tags on.',
        ),
    })['~standard'],
  },
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postPutResourcePolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      ResourceArn: type('string')
        .and(/^arn:[\w+=\/,.@-]+:aws-marketplace:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=,.@-]+)*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'The Amazon Resource Name (ARN) of the Entity resource you want to associate with a resource policy. ',
        ),
      Policy: type('string')
        .and(/^[\u0009\u000A\u000D\u0020-\u00FF]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 10240 || ctx.mustBe('at most 10240 characters'))
        .describe('The policy document to set; formatted in JSON.'),
    })['~standard'],
  },
  response: { '~standard': PutResourcePolicyResponseSchema['~standard'] },
})

export const postStartChangeSetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      Catalog: type('string')
        .and(/^[a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('The catalog related to the request. Fixed value: <code>AWSMarketplace</code> '),
      ChangeSet: type(type(ChangeSchema).array())
        .and(type('1 <= unknown[] <= 20'))
        .describe('Array of <code>change</code> object.'),
      'ChangeSetName?': type('string')
        .and(/^[\w\s+=.:@-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe(
          'Optional case sensitive string of up to 100 ASCII characters. The change set name can be used to filter the list of change sets. ',
        ),
      'ClientRequestToken?': type('string')
        .and(/^[!-~]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('A unique token to identify the request to ensure idempotency.'),
      'ChangeSetTags?': type(type(TagSchema).array())
        .and(type('1 <= unknown[] <= 200'))
        .describe(
          'A list of objects specifying each key name and value for the <code>ChangeSetTags</code> property.',
        ),
    })['~standard'],
  },
  response: { '~standard': StartChangeSetResponseSchema['~standard'] },
})

export const postTagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      ResourceArn: type('string')
        .and(/^arn:[\w+=\/,.@-]+:aws-marketplace:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=,.@-]+)*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'Required. The Amazon Resource Name (ARN) associated with the resource you want to tag.',
        ),
      Tags: type(type(TagSchema).array())
        .and(type('1 <= unknown[] <= 200'))
        .describe(
          'Required. A list of objects specifying each key name and value. Number of objects allowed: 1-50.',
        ),
    })['~standard'],
  },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const postUntagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      ResourceArn: type('string')
        .and(/^arn:[\w+=\/,.@-]+:aws-marketplace:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=,.@-]+)*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'Required. The Amazon Resource Name (ARN) associated with the resource you want to remove the tag from.',
        ),
      TagKeys: type(type(TagKeySchema).array())
        .and(type('1 <= unknown[] <= 200'))
        .describe(
          'Required. A list of key names of tags to be removed. Number of strings allowed: 0-256.',
        ),
    })['~standard'],
  },
  response: { '~standard': UntagResourceResponseSchema['~standard'] },
})
