import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const ResourceIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[\w\-]+$/), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'ResourceId' }),
)

export type ResourceId = v.InferOutput<typeof ResourceIdSchema>

export const ARNSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9:*\/-]+$/), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'ARN' }),
)

export type ARN = v.InferOutput<typeof ARNSchema>

export const CancelChangeSetResponseSchema = v.pipe(
  v.partial(
    v.object({
      ChangeSetId: v.intersect([
        ResourceIdSchema,
        v.pipe(
          v.any(),
          v.description('The unique identifier for the change set referenced in this request.'),
        ),
      ]),
      ChangeSetArn: v.intersect([
        ARNSchema,
        v.pipe(
          v.any(),
          v.description('The ARN associated with the change set referenced in this request.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CancelChangeSetResponse' }),
)

export type CancelChangeSetResponse = v.InferOutput<typeof CancelChangeSetResponseSchema>

export const InternalServiceExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InternalServiceException' }),
)

export type InternalServiceException = v.InferOutput<typeof InternalServiceExceptionSchema>

export const AccessDeniedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AccessDeniedException' }),
)

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const ValidationExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ValidationException' }))

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotFoundException' }),
)

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const ResourceInUseExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceInUseException' }),
)

export type ResourceInUseException = v.InferOutput<typeof ResourceInUseExceptionSchema>

export const ThrottlingExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ThrottlingException' }))

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const DeleteResourcePolicyResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteResourcePolicyResponse' }),
)

export type DeleteResourcePolicyResponse = v.InferOutput<typeof DeleteResourcePolicyResponseSchema>

export const ChangeSetNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[\w\s+=.:@-]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'ChangeSetName' }),
)

export type ChangeSetName = v.InferOutput<typeof ChangeSetNameSchema>

export const DateTimeISO8601Schema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^([\d]{4})\-(1[0-2]|0[1-9])\-(3[01]|0[1-9]|[12][\d])T(2[0-3]|[01][\d]):([0-5][\d]):([0-5][\d])Z$/,
    ),
    v.codePoints(20),
  ),
  v.metadata({ ref: 'DateTimeISO8601' }),
)

export type DateTimeISO8601 = v.InferOutput<typeof DateTimeISO8601Schema>

export const ChangeStatusSchema = v.pipe(
  v.picklist(['PREPARING', 'APPLYING', 'SUCCEEDED', 'CANCELLED', 'FAILED']),
  v.metadata({ ref: 'ChangeStatus' }),
)

export type ChangeStatus = v.InferOutput<typeof ChangeStatusSchema>

export const FailureCodeSchema = v.pipe(
  v.picklist(['CLIENT_ERROR', 'SERVER_FAULT']),
  v.metadata({ ref: 'FailureCode' }),
)

export type FailureCode = v.InferOutput<typeof FailureCodeSchema>

export const ExceptionMessageContentSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^(.)+$/), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'ExceptionMessageContent' }),
)

export type ExceptionMessageContent = v.InferOutput<typeof ExceptionMessageContentSchema>

export const ChangeTypeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[A-Z][\w]*$/), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'ChangeType' }),
)

export type ChangeType = v.InferOutput<typeof ChangeTypeSchema>

export const EntityTypeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z]+$/), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'EntityType' }),
)

export type EntityType = v.InferOutput<typeof EntityTypeSchema>

export const IdentifierSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[\w\-@]+$/), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'Identifier' }),
)

export type Identifier = v.InferOutput<typeof IdentifierSchema>

export const EntitySchema = v.pipe(
  v.pipe(
    v.object({
      Type: v.intersect([EntityTypeSchema, v.pipe(v.any(), v.description('The type of entity.'))]),
      Identifier: v.optional(
        v.intersect([
          IdentifierSchema,
          v.pipe(v.any(), v.description('The identifier for the entity.')),
        ]),
      ),
    }),
    v.description(
      'An entity contains data that describes your product, its supported features, and how it can be used or launched by your customer. ',
    ),
  ),
  v.metadata({ ref: 'Entity' }),
)

export type Entity = v.InferOutput<typeof EntitySchema>

export const JsonSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[\s]*\{[\s\S]*\}[\s]*$/),
    v.minCodePoints(2),
    v.maxCodePoints(16384),
  ),
  v.metadata({ ref: 'Json' }),
)

export type Json = v.InferOutput<typeof JsonSchema>

export const ErrorCodeStringSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z_]+$/), v.minCodePoints(1), v.maxCodePoints(72)),
  v.metadata({ ref: 'ErrorCodeString' }),
)

export type ErrorCodeString = v.InferOutput<typeof ErrorCodeStringSchema>

export const ErrorDetailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ErrorCode: v.intersect([
          ErrorCodeStringSchema,
          v.pipe(v.any(), v.description('The error code that identifies the type of error.')),
        ]),
        ErrorMessage: v.intersect([
          ExceptionMessageContentSchema,
          v.pipe(v.any(), v.description('The message for the error.')),
        ]),
      }),
    ),
    v.description('Details about the error.'),
  ),
  v.metadata({ ref: 'ErrorDetail' }),
)

export type ErrorDetail = v.InferOutput<typeof ErrorDetailSchema>

export const ErrorDetailListSchema = v.pipe(
  v.array(ErrorDetailSchema),
  v.metadata({ ref: 'ErrorDetailList' }),
)

export type ErrorDetailList = v.InferOutput<typeof ErrorDetailListSchema>

export const ChangeNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z]$/), v.minCodePoints(1), v.maxCodePoints(72)),
  v.metadata({ ref: 'ChangeName' }),
)

export type ChangeName = v.InferOutput<typeof ChangeNameSchema>

export const ChangeSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ChangeType: v.intersect([
          ChangeTypeSchema,
          v.pipe(v.any(), v.description('The type of the change.')),
        ]),
        Entity: v.intersect([
          EntitySchema,
          v.pipe(v.any(), v.description('The entity to be changed.')),
        ]),
        Details: v.intersect([
          JsonSchema,
          v.pipe(
            v.any(),
            v.description(
              'This object contains details specific to the change type of the requested change.',
            ),
          ),
        ]),
        ErrorDetailList: v.intersect([
          ErrorDetailListSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array of <code>ErrorDetail</code> objects associated with the change.',
            ),
          ),
        ]),
        ChangeName: v.intersect([
          ChangeNameSchema,
          v.pipe(v.any(), v.description('Optional name for the change.')),
        ]),
      }),
    ),
    v.description(
      "This object is a container for common summary information about the change. The summary doesn't contain the whole change structure.",
    ),
  ),
  v.metadata({ ref: 'ChangeSummary' }),
)

export type ChangeSummary = v.InferOutput<typeof ChangeSummarySchema>

export const ChangeSetDescriptionSchema = v.pipe(
  v.array(ChangeSummarySchema),
  v.metadata({ ref: 'ChangeSetDescription' }),
)

export type ChangeSetDescription = v.InferOutput<typeof ChangeSetDescriptionSchema>

export const DescribeChangeSetResponseSchema = v.pipe(
  v.partial(
    v.object({
      ChangeSetId: v.intersect([
        ResourceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'Required. The unique identifier for the change set referenced in this request.',
          ),
        ),
      ]),
      ChangeSetArn: v.intersect([
        ARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN associated with the unique identifier for the change set referenced in this request.',
          ),
        ),
      ]),
      ChangeSetName: v.intersect([
        ChangeSetNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The optional name provided in the <code>StartChangeSet</code> request. If you do not provide a name, one is set by default.',
          ),
        ),
      ]),
      StartTime: v.intersect([
        DateTimeISO8601Schema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time, in ISO 8601 format (2018-02-27T13:45:22Z), the request started. ',
          ),
        ),
      ]),
      EndTime: v.intersect([
        DateTimeISO8601Schema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time, in ISO 8601 format (2018-02-27T13:45:22Z), the request transitioned to a terminal state. The change cannot transition to a different state. Null if the request is not in a terminal state. ',
          ),
        ),
      ]),
      Status: v.intersect([
        ChangeStatusSchema,
        v.pipe(v.any(), v.description('The status of the change request.')),
      ]),
      FailureCode: v.intersect([
        FailureCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Returned if the change set is in <code>FAILED</code> status. Can be either <code>CLIENT_ERROR</code>, which means that there are issues with the request (see the <code>ErrorDetailList</code>), or <code>SERVER_FAULT</code>, which means that there is a problem in the system, and you should retry your request.',
          ),
        ),
      ]),
      FailureDescription: v.intersect([
        ExceptionMessageContentSchema,
        v.pipe(
          v.any(),
          v.description(
            'Returned if there is a failure on the change set, but that failure is not related to any of the changes in the request.',
          ),
        ),
      ]),
      ChangeSet: v.intersect([
        ChangeSetDescriptionSchema,
        v.pipe(v.any(), v.description('An array of <code>ChangeSummary</code> objects.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeChangeSetResponse' }),
)

export type DescribeChangeSetResponse = v.InferOutput<typeof DescribeChangeSetResponseSchema>

export const DescribeEntityResponseSchema = v.pipe(
  v.partial(
    v.object({
      EntityType: v.intersect([
        EntityTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The named type of the entity, in the format of <code>EntityType@Version</code>.',
          ),
        ),
      ]),
      EntityIdentifier: v.intersect([
        IdentifierSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the entity, in the format of <code>EntityId@RevisionId</code>.',
          ),
        ),
      ]),
      EntityArn: v.intersect([
        ARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN associated to the unique identifier for the entity referenced in this request.',
          ),
        ),
      ]),
      LastModifiedDate: v.intersect([
        DateTimeISO8601Schema,
        v.pipe(
          v.any(),
          v.description(
            'The last modified date of the entity, in ISO 8601 format (2018-02-27T13:45:22Z).',
          ),
        ),
      ]),
      Details: v.intersect([
        JsonSchema,
        v.pipe(
          v.any(),
          v.description('This stringified JSON object includes the details of the entity.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeEntityResponse' }),
)

export type DescribeEntityResponse = v.InferOutput<typeof DescribeEntityResponseSchema>

export const ResourceNotSupportedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotSupportedException' }),
)

export type ResourceNotSupportedException = v.InferOutput<
  typeof ResourceNotSupportedExceptionSchema
>

export const ResourcePolicyJsonSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[\u0009\u000A\u000D\u0020-\u00FF]+$/),
    v.minCodePoints(1),
    v.maxCodePoints(10240),
  ),
  v.metadata({ ref: 'ResourcePolicyJson' }),
)

export type ResourcePolicyJson = v.InferOutput<typeof ResourcePolicyJsonSchema>

export const GetResourcePolicyResponseSchema = v.pipe(
  v.partial(
    v.object({
      Policy: v.intersect([
        ResourcePolicyJsonSchema,
        v.pipe(v.any(), v.description('The policy document to set; formatted in JSON.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetResourcePolicyResponse' }),
)

export type GetResourcePolicyResponse = v.InferOutput<typeof GetResourcePolicyResponseSchema>

export const ResourceIdListSchema = v.pipe(
  v.array(ResourceIdSchema),
  v.metadata({ ref: 'ResourceIdList' }),
)

export type ResourceIdList = v.InferOutput<typeof ResourceIdListSchema>

export const ChangeSetSummaryListItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ChangeSetId: v.intersect([
          ResourceIdSchema,
          v.pipe(v.any(), v.description('The unique identifier for a change set.')),
        ]),
        ChangeSetArn: v.intersect([
          ARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ARN associated with the unique identifier for the change set referenced in this request.',
            ),
          ),
        ]),
        ChangeSetName: v.intersect([
          ChangeSetNameSchema,
          v.pipe(v.any(), v.description('The non-unique name for the change set.')),
        ]),
        StartTime: v.intersect([
          DateTimeISO8601Schema,
          v.pipe(
            v.any(),
            v.description(
              'The time, in ISO 8601 format (2018-02-27T13:45:22Z), when the change set was started.',
            ),
          ),
        ]),
        EndTime: v.intersect([
          DateTimeISO8601Schema,
          v.pipe(
            v.any(),
            v.description(
              'The time, in ISO 8601 format (2018-02-27T13:45:22Z), when the change set was finished.',
            ),
          ),
        ]),
        Status: v.intersect([
          ChangeStatusSchema,
          v.pipe(v.any(), v.description('The current status of the change set.')),
        ]),
        EntityIdList: v.intersect([
          ResourceIdListSchema,
          v.pipe(
            v.any(),
            v.description(
              'This object is a list of entity IDs (string) that are a part of a change set. The entity ID list is a maximum of 20 entities. It must contain at least one entity.',
            ),
          ),
        ]),
        FailureCode: v.intersect([
          FailureCodeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Returned if the change set is in <code>FAILED</code> status. Can be either <code>CLIENT_ERROR</code>, which means that there are issues with the request (see the <code>ErrorDetailList</code> of <code>DescribeChangeSet</code>), or <code>SERVER_FAULT</code>, which means that there is a problem in the system, and you should retry your request.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'A summary of a change set returned in a list of change sets when the <code>ListChangeSets</code> action is called.',
    ),
  ),
  v.metadata({ ref: 'ChangeSetSummaryListItem' }),
)

export type ChangeSetSummaryListItem = v.InferOutput<typeof ChangeSetSummaryListItemSchema>

export const ChangeSetSummaryListSchema = v.pipe(
  v.array(ChangeSetSummaryListItemSchema),
  v.metadata({ ref: 'ChangeSetSummaryList' }),
)

export type ChangeSetSummaryList = v.InferOutput<typeof ChangeSetSummaryListSchema>

export const NextTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[\w+=.:@\-\/]$/), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'NextToken' }),
)

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const ListChangeSetsResponseSchema = v.pipe(
  v.partial(
    v.object({
      ChangeSetSummaryList: v.intersect([
        ChangeSetSummaryListSchema,
        v.pipe(v.any(), v.description(' Array of <code>ChangeSetSummaryListItem</code> objects.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value of the next token, if it exists. Null if there are no more results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListChangeSetsResponse' }),
)

export type ListChangeSetsResponse = v.InferOutput<typeof ListChangeSetsResponseSchema>

export const FilterNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z]+$/), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'FilterName' }),
)

export type FilterName = v.InferOutput<typeof FilterNameSchema>

export const FilterValueContentSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^(.)+$/), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'FilterValueContent' }),
)

export type FilterValueContent = v.InferOutput<typeof FilterValueContentSchema>

export const ValueListSchema = v.pipe(
  v.pipe(v.array(FilterValueContentSchema), v.minLength(1), v.maxLength(10)),
  v.metadata({ ref: 'ValueList' }),
)

export type ValueList = v.InferOutput<typeof ValueListSchema>

export const FilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          FilterNameSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>For <code>ListEntities</code>, the supported value for this is an <code>EntityId</code>.</p> <p>For <code>ListChangeSets</code>, the supported values are as follows:</p>',
            ),
          ),
        ]),
        ValueList: v.intersect([
          ValueListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p> <code>ListEntities</code> - This is a list of unique <code>EntityId</code>s.</p> <p> <code>ListChangeSets</code> - The supported filter names and associated <code>ValueList</code>s is as follows:</p> <ul> <li> <p> <code>ChangeSetName</code> - The supported <code>ValueList</code> is a list of non-unique <code>ChangeSetName</code>s. These are defined when you call the <code>StartChangeSet</code> action.</p> </li> <li> <p> <code>Status</code> - The supported <code>ValueList</code> is a list of statuses for all change set requests.</p> </li> <li> <p> <code>EntityId</code> - The supported <code>ValueList</code> is a list of unique <code>EntityId</code>s.</p> </li> <li> <p> <code>BeforeStartTime</code> - The supported <code>ValueList</code> is a list of all change sets that started before the filter value.</p> </li> <li> <p> <code>AfterStartTime</code> - The supported <code>ValueList</code> is a list of all change sets that started after the filter value.</p> </li> <li> <p> <code>BeforeEndTime</code> - The supported <code>ValueList</code> is a list of all change sets that ended before the filter value.</p> </li> <li> <p> <code>AfterEndTime</code> - The supported <code>ValueList</code> is a list of all change sets that ended after the filter value.</p> </li> </ul>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'A filter object, used to optionally filter results from calls to the <code>ListEntities</code> and <code>ListChangeSets</code> actions.',
    ),
  ),
  v.metadata({ ref: 'Filter' }),
)

export type Filter = v.InferOutput<typeof FilterSchema>

export const SortBySchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z]+$/), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'SortBy' }),
)

export type SortBy = v.InferOutput<typeof SortBySchema>

export const SortOrderSchema = v.pipe(
  v.picklist(['ASCENDING', 'DESCENDING']),
  v.metadata({ ref: 'SortOrder' }),
)

export type SortOrder = v.InferOutput<typeof SortOrderSchema>

export const EntityNameStringSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\\S+[\\S\\s]*/), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'EntityNameString' }),
)

export type EntityNameString = v.InferOutput<typeof EntityNameStringSchema>

export const VisibilityValueSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'VisibilityValue' }),
)

export type VisibilityValue = v.InferOutput<typeof VisibilityValueSchema>

export const EntitySummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          EntityNameStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name for the entity. This value is not unique. It is defined by the seller.',
            ),
          ),
        ]),
        EntityType: v.intersect([
          EntityTypeSchema,
          v.pipe(v.any(), v.description('The type of the entity.')),
        ]),
        EntityId: v.intersect([
          ResourceIdSchema,
          v.pipe(v.any(), v.description('The unique identifier for the entity.')),
        ]),
        EntityArn: v.intersect([
          ARNSchema,
          v.pipe(
            v.any(),
            v.description('The ARN associated with the unique identifier for the entity.'),
          ),
        ]),
        LastModifiedDate: v.intersect([
          DateTimeISO8601Schema,
          v.pipe(
            v.any(),
            v.description(
              'The last time the entity was published, using ISO 8601 format (2018-02-27T13:45:22Z).',
            ),
          ),
        ]),
        Visibility: v.intersect([
          VisibilityValueSchema,
          v.pipe(
            v.any(),
            v.description(
              'The visibility status of the entity to buyers. This value can be <code>Public</code> (everyone can view the entity), <code>Limited</code> (the entity is visible to limited accounts only), or <code>Restricted</code> (the entity was published and then unpublished and only existing buyers can view it). ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      "This object is a container for common summary information about the entity. The summary doesn't contain the whole entity structure, but it does contain information common across all entities.",
    ),
  ),
  v.metadata({ ref: 'EntitySummary' }),
)

export type EntitySummary = v.InferOutput<typeof EntitySummarySchema>

export const EntitySummaryListSchema = v.pipe(
  v.array(EntitySummarySchema),
  v.metadata({ ref: 'EntitySummaryList' }),
)

export type EntitySummaryList = v.InferOutput<typeof EntitySummaryListSchema>

export const ListEntitiesResponseSchema = v.pipe(
  v.partial(
    v.object({
      EntitySummaryList: v.intersect([
        EntitySummaryListSchema,
        v.pipe(v.any(), v.description(' Array of <code>EntitySummary</code> object.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value of the next token if it exists. Null if there is no more result.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListEntitiesResponse' }),
)

export type ListEntitiesResponse = v.InferOutput<typeof ListEntitiesResponseSchema>

export const ResourceARNSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^arn:[\w+=\/,.@-]+:aws-marketplace:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=,.@-]+)*$/),
    v.minCodePoints(1),
    v.maxCodePoints(255),
  ),
  v.metadata({ ref: 'ResourceARN' }),
)

export type ResourceARN = v.InferOutput<typeof ResourceARNSchema>

export const TagKeySchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
    v.minCodePoints(1),
    v.maxCodePoints(128),
  ),
  v.metadata({ ref: 'TagKey' }),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
    v.minCodePoints(0),
    v.maxCodePoints(256),
  ),
  v.metadata({ ref: 'TagValue' }),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.pipe(
    v.object({
      Key: v.intersect([
        TagKeySchema,
        v.pipe(v.any(), v.description('The key associated with the tag.')),
      ]),
      Value: v.intersect([
        TagValueSchema,
        v.pipe(v.any(), v.description('The value associated with the tag.')),
      ]),
    }),
    v.description('A list of objects specifying each key name and value.'),
  ),
  v.metadata({ ref: 'Tag' }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.pipe(
  v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(200)),
  v.metadata({ ref: 'TagList' }),
)

export type TagList = v.InferOutput<typeof TagListSchema>

export const ListTagsForResourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      ResourceArn: v.intersect([
        ResourceARNSchema,
        v.pipe(
          v.any(),
          v.description('Required. The ARN associated with the resource you want to list tags on.'),
        ),
      ]),
      Tags: v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Required. A list of objects specifying each key name and value. Number of objects allowed: 1-50.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTagsForResourceResponse' }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const PutResourcePolicyResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'PutResourcePolicyResponse' }),
)

export type PutResourcePolicyResponse = v.InferOutput<typeof PutResourcePolicyResponseSchema>

export const StartChangeSetResponseSchema = v.pipe(
  v.partial(
    v.object({
      ChangeSetId: v.intersect([
        ResourceIdSchema,
        v.pipe(v.any(), v.description('Unique identifier generated for the request.')),
      ]),
      ChangeSetArn: v.intersect([
        ARNSchema,
        v.pipe(
          v.any(),
          v.description('The ARN associated to the unique identifier generated for the request.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'StartChangeSetResponse' }),
)

export type StartChangeSetResponse = v.InferOutput<typeof StartChangeSetResponseSchema>

export const ChangeSchema = v.pipe(
  v.pipe(
    v.object({
      ChangeType: v.intersect([
        ChangeTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Change types are single string values that describe your intention for the change. Each change type is unique for each <code>EntityType</code> provided in the change\'s scope. For more information on change types available for single-AMI products, see <a href="https://docs.aws.amazon.com/marketplace-catalog/latest/api-reference/ami-products.html#working-with-single-AMI-products">Working with single-AMI products</a>. Also, for more information on change types available for container-based products, see <a href="https://docs.aws.amazon.com/marketplace-catalog/latest/api-reference/container-products.html#working-with-container-products">Working with container products</a>.',
          ),
        ),
      ]),
      Entity: v.intersect([
        EntitySchema,
        v.pipe(v.any(), v.description('The entity to be changed.')),
      ]),
      EntityTags: v.optional(
        v.intersect([
          TagListSchema,
          v.pipe(v.any(), v.description('The tags associated with the change.')),
        ]),
      ),
      Details: v.intersect([
        JsonSchema,
        v.pipe(
          v.any(),
          v.description(
            'This object contains details specific to the change type of the requested change. For more information on change types available for single-AMI products, see <a href="https://docs.aws.amazon.com/marketplace-catalog/latest/api-reference/ami-products.html#working-with-single-AMI-products">Working with single-AMI products</a>. Also, for more information on change types available for container-based products, see <a href="https://docs.aws.amazon.com/marketplace-catalog/latest/api-reference/container-products.html#working-with-container-products">Working with container products</a>.',
          ),
        ),
      ]),
      ChangeName: v.optional(
        v.intersect([
          ChangeNameSchema,
          v.pipe(v.any(), v.description('Optional name for the change.')),
        ]),
      ),
    }),
    v.description(
      'An object that contains the <code>ChangeType</code>, <code>Details</code>, and <code>Entity</code>.',
    ),
  ),
  v.metadata({ ref: 'Change' }),
)

export type Change = v.InferOutput<typeof ChangeSchema>

export const ServiceQuotaExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ServiceQuotaExceededException' }),
)

export type ServiceQuotaExceededException = v.InferOutput<
  typeof ServiceQuotaExceededExceptionSchema
>

export const TagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'TagResourceResponse' }),
)

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceResponse' }),
)

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const CatalogSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'Catalog' }),
)

export type Catalog = v.InferOutput<typeof CatalogSchema>

export const CancelChangeSetRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'CancelChangeSetRequest' }),
)

export type CancelChangeSetRequest = v.InferOutput<typeof CancelChangeSetRequestSchema>

export const ClientRequestTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[!-~]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'ClientRequestToken' }),
)

export type ClientRequestToken = v.InferOutput<typeof ClientRequestTokenSchema>

export const DeleteResourcePolicyRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteResourcePolicyRequest' }),
)

export type DeleteResourcePolicyRequest = v.InferOutput<typeof DeleteResourcePolicyRequestSchema>

export const DescribeChangeSetRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeChangeSetRequest' }),
)

export type DescribeChangeSetRequest = v.InferOutput<typeof DescribeChangeSetRequestSchema>

export const DescribeEntityRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeEntityRequest' }),
)

export type DescribeEntityRequest = v.InferOutput<typeof DescribeEntityRequestSchema>

export const FilterListSchema = v.pipe(
  v.pipe(v.array(FilterSchema), v.minLength(1), v.maxLength(8)),
  v.metadata({ ref: 'FilterList' }),
)

export type FilterList = v.InferOutput<typeof FilterListSchema>

export const GetResourcePolicyRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetResourcePolicyRequest' }),
)

export type GetResourcePolicyRequest = v.InferOutput<typeof GetResourcePolicyRequestSchema>

export const ListChangeSetsMaxResultIntegerSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(20)),
  v.metadata({ ref: 'ListChangeSetsMaxResultInteger' }),
)

export type ListChangeSetsMaxResultInteger = v.InferOutput<
  typeof ListChangeSetsMaxResultIntegerSchema
>

export const SortSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SortBy: v.intersect([
          SortBySchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>For <code>ListEntities</code>, supported attributes include <code>LastModifiedDate</code> (default), <code>Visibility</code>, <code>EntityId</code>, and <code>Name</code>.</p> <p>For <code>ListChangeSets</code>, supported attributes include <code>StartTime</code> and <code>EndTime</code>.</p>',
            ),
          ),
        ]),
        SortOrder: v.intersect([
          SortOrderSchema,
          v.pipe(
            v.any(),
            v.description(
              'The sorting order. Can be <code>ASCENDING</code> or <code>DESCENDING</code>. The default value is <code>DESCENDING</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'An object that contains two attributes, <code>SortBy</code> and <code>SortOrder</code>.',
    ),
  ),
  v.metadata({ ref: 'Sort' }),
)

export type Sort = v.InferOutput<typeof SortSchema>

export const ListChangeSetsRequestSchema = v.pipe(
  v.object({
    Catalog: v.intersect([
      CatalogSchema,
      v.pipe(
        v.any(),
        v.description(
          'The catalog related to the request. Fixed value: <code>AWSMarketplace</code> ',
        ),
      ),
    ]),
    FilterList: v.optional(
      v.intersect([
        FilterListSchema,
        v.pipe(v.any(), v.description('An array of filter objects.')),
      ]),
    ),
    Sort: v.optional(
      v.intersect([
        SortSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that contains two attributes, <code>SortBy</code> and <code>SortOrder</code>.',
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        ListChangeSetsMaxResultIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of results returned by a single call. This value must be provided in the next call to retrieve the next set of results. By default, this value is 20.',
          ),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token value retrieved from a previous call to access the next page of results.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListChangeSetsRequest' }),
)

export type ListChangeSetsRequest = v.InferOutput<typeof ListChangeSetsRequestSchema>

export const ListEntitiesMaxResultIntegerSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
  v.metadata({ ref: 'ListEntitiesMaxResultInteger' }),
)

export type ListEntitiesMaxResultInteger = v.InferOutput<typeof ListEntitiesMaxResultIntegerSchema>

export const OwnershipTypeSchema = v.pipe(
  v.picklist(['SELF', 'SHARED']),
  v.metadata({ ref: 'OwnershipType' }),
)

export type OwnershipType = v.InferOutput<typeof OwnershipTypeSchema>

export const ListEntitiesRequestSchema = v.pipe(
  v.object({
    Catalog: v.intersect([
      CatalogSchema,
      v.pipe(
        v.any(),
        v.description(
          'The catalog related to the request. Fixed value: <code>AWSMarketplace</code> ',
        ),
      ),
    ]),
    EntityType: v.intersect([
      EntityTypeSchema,
      v.pipe(v.any(), v.description('The type of entities to retrieve.')),
    ]),
    FilterList: v.optional(
      v.intersect([
        FilterListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of filter objects. Each filter object contains two attributes, <code>filterName</code> and <code>filterValues</code>.',
          ),
        ),
      ]),
    ),
    Sort: v.optional(
      v.intersect([
        SortSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that contains two attributes, <code>SortBy</code> and <code>SortOrder</code>.',
          ),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value of the next token, if it exists. Null if there are no more results.',
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        ListEntitiesMaxResultIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies the upper limit of the elements on a single page. If a value isn't provided, the default value is 20.",
          ),
        ),
      ]),
    ),
    OwnershipType: v.optional(OwnershipTypeSchema),
  }),
  v.metadata({ ref: 'ListEntitiesRequest' }),
)

export type ListEntitiesRequest = v.InferOutput<typeof ListEntitiesRequestSchema>

export const ListTagsForResourceRequestSchema = v.pipe(
  v.object({
    ResourceArn: v.intersect([
      ResourceARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'Required. The Amazon Resource Name (ARN) associated with the resource you want to list tags on.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'ListTagsForResourceRequest' }),
)

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const PutResourcePolicyRequestSchema = v.pipe(
  v.object({
    ResourceArn: v.intersect([
      ResourceARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the Entity resource you want to associate with a resource policy. ',
        ),
      ),
    ]),
    Policy: v.intersect([
      ResourcePolicyJsonSchema,
      v.pipe(v.any(), v.description('The policy document to set; formatted in JSON.')),
    ]),
  }),
  v.metadata({ ref: 'PutResourcePolicyRequest' }),
)

export type PutResourcePolicyRequest = v.InferOutput<typeof PutResourcePolicyRequestSchema>

export const RequestedChangeListSchema = v.pipe(
  v.pipe(v.array(ChangeSchema), v.minLength(1), v.maxLength(20)),
  v.metadata({ ref: 'RequestedChangeList' }),
)

export type RequestedChangeList = v.InferOutput<typeof RequestedChangeListSchema>

export const StartChangeSetRequestSchema = v.pipe(
  v.object({
    Catalog: v.intersect([
      CatalogSchema,
      v.pipe(
        v.any(),
        v.description(
          'The catalog related to the request. Fixed value: <code>AWSMarketplace</code> ',
        ),
      ),
    ]),
    ChangeSet: v.intersect([
      RequestedChangeListSchema,
      v.pipe(v.any(), v.description('Array of <code>change</code> object.')),
    ]),
    ChangeSetName: v.optional(
      v.intersect([
        ChangeSetNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'Optional case sensitive string of up to 100 ASCII characters. The change set name can be used to filter the list of change sets. ',
          ),
        ),
      ]),
    ),
    ClientRequestToken: v.optional(
      v.intersect([
        ClientRequestTokenSchema,
        v.pipe(
          v.any(),
          v.description('A unique token to identify the request to ensure idempotency.'),
        ),
      ]),
    ),
    ChangeSetTags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of objects specifying each key name and value for the <code>ChangeSetTags</code> property.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'StartChangeSetRequest' }),
)

export type StartChangeSetRequest = v.InferOutput<typeof StartChangeSetRequestSchema>

export const TagKeyListSchema = v.pipe(
  v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(200)),
  v.metadata({ ref: 'TagKeyList' }),
)

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const TagResourceRequestSchema = v.pipe(
  v.object({
    ResourceArn: v.intersect([
      ResourceARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'Required. The Amazon Resource Name (ARN) associated with the resource you want to tag.',
        ),
      ),
    ]),
    Tags: v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Required. A list of objects specifying each key name and value. Number of objects allowed: 1-50.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'TagResourceRequest' }),
)

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.pipe(
  v.object({
    ResourceArn: v.intersect([
      ResourceARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'Required. The Amazon Resource Name (ARN) associated with the resource you want to remove the tag from.',
        ),
      ),
    ]),
    TagKeys: v.intersect([
      TagKeyListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Required. A list of key names of tags to be removed. Number of strings allowed: 0-256.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'UntagResourceRequest' }),
)

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
