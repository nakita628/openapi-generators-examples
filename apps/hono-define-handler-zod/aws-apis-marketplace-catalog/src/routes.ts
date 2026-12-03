import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ResourceIdSchema = z
  .string()
  .regex(/^[\w\-]+$/)
  .min(1)
  .max(255)

export type ResourceId = z.infer<typeof ResourceIdSchema>

export const ARNSchema = z
  .string()
  .regex(/^[a-zA-Z0-9:*\/-]+$/)
  .min(1)
  .max(2048)

export type ARN = z.infer<typeof ARNSchema>

export const CancelChangeSetResponseSchema = z.object({
  ChangeSetId: z
    .intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description: 'The unique identifier for the change set referenced in this request.',
        }),
    )
    .exactOptional(),
  ChangeSetArn: z
    .intersection(
      ARNSchema,
      z
        .any()
        .meta({
          description: 'The ARN associated with the change set referenced in this request.',
        }),
    )
    .exactOptional(),
})

export type CancelChangeSetResponse = z.infer<typeof CancelChangeSetResponseSchema>

export const InternalServiceExceptionSchema = z.any()

export type InternalServiceException = z.infer<typeof InternalServiceExceptionSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const ValidationExceptionSchema = z.any()

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const ResourceInUseExceptionSchema = z.any()

export type ResourceInUseException = z.infer<typeof ResourceInUseExceptionSchema>

export const ThrottlingExceptionSchema = z.any()

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const DeleteResourcePolicyResponseSchema = z.object({})

export type DeleteResourcePolicyResponse = z.infer<typeof DeleteResourcePolicyResponseSchema>

export const ChangeSetNameSchema = z
  .string()
  .regex(/^[\w\s+=.:@-]+$/)
  .min(1)
  .max(100)

export type ChangeSetName = z.infer<typeof ChangeSetNameSchema>

export const DateTimeISO8601Schema = z
  .string()
  .regex(
    /^([\d]{4})\-(1[0-2]|0[1-9])\-(3[01]|0[1-9]|[12][\d])T(2[0-3]|[01][\d]):([0-5][\d]):([0-5][\d])Z$/,
  )
  .length(20)

export type DateTimeISO8601 = z.infer<typeof DateTimeISO8601Schema>

export const ChangeStatusSchema = z.enum([
  'PREPARING',
  'APPLYING',
  'SUCCEEDED',
  'CANCELLED',
  'FAILED',
])

export type ChangeStatus = z.infer<typeof ChangeStatusSchema>

export const FailureCodeSchema = z.enum(['CLIENT_ERROR', 'SERVER_FAULT'])

export type FailureCode = z.infer<typeof FailureCodeSchema>

export const ExceptionMessageContentSchema = z
  .string()
  .regex(/^(.)+$/)
  .min(1)
  .max(2048)

export type ExceptionMessageContent = z.infer<typeof ExceptionMessageContentSchema>

export const ChangeTypeSchema = z
  .string()
  .regex(/^[A-Z][\w]*$/)
  .min(1)
  .max(255)

export type ChangeType = z.infer<typeof ChangeTypeSchema>

export const EntityTypeSchema = z
  .string()
  .regex(/^[a-zA-Z]+$/)
  .min(1)
  .max(255)

export type EntityType = z.infer<typeof EntityTypeSchema>

export const IdentifierSchema = z
  .string()
  .regex(/^[\w\-@]+$/)
  .min(1)
  .max(255)

export type Identifier = z.infer<typeof IdentifierSchema>

export const EntitySchema = z
  .object({
    Type: z.intersection(EntityTypeSchema, z.any().meta({ description: 'The type of entity.' })),
    Identifier: z
      .intersection(
        IdentifierSchema,
        z.any().meta({ description: 'The identifier for the entity.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An entity contains data that describes your product, its supported features, and how it can be used or launched by your customer. ',
  })

export type Entity = z.infer<typeof EntitySchema>

export const JsonSchema = z
  .string()
  .regex(/^[\s]*\{[\s\S]*\}[\s]*$/)
  .min(2)
  .max(16384)

export type Json = z.infer<typeof JsonSchema>

export const ErrorCodeStringSchema = z
  .string()
  .regex(/^[a-zA-Z_]+$/)
  .min(1)
  .max(72)

export type ErrorCodeString = z.infer<typeof ErrorCodeStringSchema>

export const ErrorDetailSchema = z
  .object({
    ErrorCode: z
      .intersection(
        ErrorCodeStringSchema,
        z.any().meta({ description: 'The error code that identifies the type of error.' }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(
        ExceptionMessageContentSchema,
        z.any().meta({ description: 'The message for the error.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details about the error.' })

export type ErrorDetail = z.infer<typeof ErrorDetailSchema>

export const ErrorDetailListSchema = z.array(ErrorDetailSchema)

export type ErrorDetailList = z.infer<typeof ErrorDetailListSchema>

export const ChangeNameSchema = z
  .string()
  .regex(/^[a-zA-Z]$/)
  .min(1)
  .max(72)

export type ChangeName = z.infer<typeof ChangeNameSchema>

export const ChangeSummarySchema = z
  .object({
    ChangeType: z
      .intersection(ChangeTypeSchema, z.any().meta({ description: 'The type of the change.' }))
      .exactOptional(),
    Entity: z
      .intersection(EntitySchema, z.any().meta({ description: 'The entity to be changed.' }))
      .exactOptional(),
    Details: z
      .intersection(
        JsonSchema,
        z
          .any()
          .meta({
            description:
              'This object contains details specific to the change type of the requested change.',
          }),
      )
      .exactOptional(),
    ErrorDetailList: z
      .intersection(
        ErrorDetailListSchema,
        z
          .any()
          .meta({
            description: 'An array of <code>ErrorDetail</code> objects associated with the change.',
          }),
      )
      .exactOptional(),
    ChangeName: z
      .intersection(
        ChangeNameSchema,
        z.any().meta({ description: 'Optional name for the change.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "This object is a container for common summary information about the change. The summary doesn't contain the whole change structure.",
  })

export type ChangeSummary = z.infer<typeof ChangeSummarySchema>

export const ChangeSetDescriptionSchema = z.array(ChangeSummarySchema)

export type ChangeSetDescription = z.infer<typeof ChangeSetDescriptionSchema>

export const DescribeChangeSetResponseSchema = z.object({
  ChangeSetId: z
    .intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'Required. The unique identifier for the change set referenced in this request.',
        }),
    )
    .exactOptional(),
  ChangeSetArn: z
    .intersection(
      ARNSchema,
      z
        .any()
        .meta({
          description:
            'The ARN associated with the unique identifier for the change set referenced in this request.',
        }),
    )
    .exactOptional(),
  ChangeSetName: z
    .intersection(
      ChangeSetNameSchema,
      z
        .any()
        .meta({
          description:
            'The optional name provided in the <code>StartChangeSet</code> request. If you do not provide a name, one is set by default.',
        }),
    )
    .exactOptional(),
  StartTime: z
    .intersection(
      DateTimeISO8601Schema,
      z
        .any()
        .meta({
          description:
            'The date and time, in ISO 8601 format (2018-02-27T13:45:22Z), the request started. ',
        }),
    )
    .exactOptional(),
  EndTime: z
    .intersection(
      DateTimeISO8601Schema,
      z
        .any()
        .meta({
          description:
            'The date and time, in ISO 8601 format (2018-02-27T13:45:22Z), the request transitioned to a terminal state. The change cannot transition to a different state. Null if the request is not in a terminal state. ',
        }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      ChangeStatusSchema,
      z.any().meta({ description: 'The status of the change request.' }),
    )
    .exactOptional(),
  FailureCode: z
    .intersection(
      FailureCodeSchema,
      z
        .any()
        .meta({
          description:
            'Returned if the change set is in <code>FAILED</code> status. Can be either <code>CLIENT_ERROR</code>, which means that there are issues with the request (see the <code>ErrorDetailList</code>), or <code>SERVER_FAULT</code>, which means that there is a problem in the system, and you should retry your request.',
        }),
    )
    .exactOptional(),
  FailureDescription: z
    .intersection(
      ExceptionMessageContentSchema,
      z
        .any()
        .meta({
          description:
            'Returned if there is a failure on the change set, but that failure is not related to any of the changes in the request.',
        }),
    )
    .exactOptional(),
  ChangeSet: z
    .intersection(
      ChangeSetDescriptionSchema,
      z.any().meta({ description: 'An array of <code>ChangeSummary</code> objects.' }),
    )
    .exactOptional(),
})

export type DescribeChangeSetResponse = z.infer<typeof DescribeChangeSetResponseSchema>

export const DescribeEntityResponseSchema = z.object({
  EntityType: z
    .intersection(
      EntityTypeSchema,
      z
        .any()
        .meta({
          description:
            'The named type of the entity, in the format of <code>EntityType@Version</code>.',
        }),
    )
    .exactOptional(),
  EntityIdentifier: z
    .intersection(
      IdentifierSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the entity, in the format of <code>EntityId@RevisionId</code>.',
        }),
    )
    .exactOptional(),
  EntityArn: z
    .intersection(
      ARNSchema,
      z
        .any()
        .meta({
          description:
            'The ARN associated to the unique identifier for the entity referenced in this request.',
        }),
    )
    .exactOptional(),
  LastModifiedDate: z
    .intersection(
      DateTimeISO8601Schema,
      z
        .any()
        .meta({
          description:
            'The last modified date of the entity, in ISO 8601 format (2018-02-27T13:45:22Z).',
        }),
    )
    .exactOptional(),
  Details: z
    .intersection(
      JsonSchema,
      z
        .any()
        .meta({ description: 'This stringified JSON object includes the details of the entity.' }),
    )
    .exactOptional(),
})

export type DescribeEntityResponse = z.infer<typeof DescribeEntityResponseSchema>

export const ResourceNotSupportedExceptionSchema = z.any()

export type ResourceNotSupportedException = z.infer<typeof ResourceNotSupportedExceptionSchema>

export const ResourcePolicyJsonSchema = z
  .string()
  .regex(/^[\u0009\u000A\u000D\u0020-\u00FF]+$/)
  .min(1)
  .max(10240)

export type ResourcePolicyJson = z.infer<typeof ResourcePolicyJsonSchema>

export const GetResourcePolicyResponseSchema = z.object({
  Policy: z
    .intersection(
      ResourcePolicyJsonSchema,
      z.any().meta({ description: 'The policy document to set; formatted in JSON.' }),
    )
    .exactOptional(),
})

export type GetResourcePolicyResponse = z.infer<typeof GetResourcePolicyResponseSchema>

export const ResourceIdListSchema = z.array(ResourceIdSchema)

export type ResourceIdList = z.infer<typeof ResourceIdListSchema>

export const ChangeSetSummaryListItemSchema = z
  .object({
    ChangeSetId: z
      .intersection(
        ResourceIdSchema,
        z.any().meta({ description: 'The unique identifier for a change set.' }),
      )
      .exactOptional(),
    ChangeSetArn: z
      .intersection(
        ARNSchema,
        z
          .any()
          .meta({
            description:
              'The ARN associated with the unique identifier for the change set referenced in this request.',
          }),
      )
      .exactOptional(),
    ChangeSetName: z
      .intersection(
        ChangeSetNameSchema,
        z.any().meta({ description: 'The non-unique name for the change set.' }),
      )
      .exactOptional(),
    StartTime: z
      .intersection(
        DateTimeISO8601Schema,
        z
          .any()
          .meta({
            description:
              'The time, in ISO 8601 format (2018-02-27T13:45:22Z), when the change set was started.',
          }),
      )
      .exactOptional(),
    EndTime: z
      .intersection(
        DateTimeISO8601Schema,
        z
          .any()
          .meta({
            description:
              'The time, in ISO 8601 format (2018-02-27T13:45:22Z), when the change set was finished.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        ChangeStatusSchema,
        z.any().meta({ description: 'The current status of the change set.' }),
      )
      .exactOptional(),
    EntityIdList: z
      .intersection(
        ResourceIdListSchema,
        z
          .any()
          .meta({
            description:
              'This object is a list of entity IDs (string) that are a part of a change set. The entity ID list is a maximum of 20 entities. It must contain at least one entity.',
          }),
      )
      .exactOptional(),
    FailureCode: z
      .intersection(
        FailureCodeSchema,
        z
          .any()
          .meta({
            description:
              'Returned if the change set is in <code>FAILED</code> status. Can be either <code>CLIENT_ERROR</code>, which means that there are issues with the request (see the <code>ErrorDetailList</code> of <code>DescribeChangeSet</code>), or <code>SERVER_FAULT</code>, which means that there is a problem in the system, and you should retry your request.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A summary of a change set returned in a list of change sets when the <code>ListChangeSets</code> action is called.',
  })

export type ChangeSetSummaryListItem = z.infer<typeof ChangeSetSummaryListItemSchema>

export const ChangeSetSummaryListSchema = z.array(ChangeSetSummaryListItemSchema)

export type ChangeSetSummaryList = z.infer<typeof ChangeSetSummaryListSchema>

export const NextTokenSchema = z
  .string()
  .regex(/^[\w+=.:@\-\/]$/)
  .min(1)
  .max(2048)

export type NextToken = z.infer<typeof NextTokenSchema>

export const ListChangeSetsResponseSchema = z.object({
  ChangeSetSummaryList: z
    .intersection(
      ChangeSetSummaryListSchema,
      z.any().meta({ description: ' Array of <code>ChangeSetSummaryListItem</code> objects.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The value of the next token, if it exists. Null if there are no more results.',
        }),
    )
    .exactOptional(),
})

export type ListChangeSetsResponse = z.infer<typeof ListChangeSetsResponseSchema>

export const FilterNameSchema = z
  .string()
  .regex(/^[a-zA-Z]+$/)
  .min(1)
  .max(255)

export type FilterName = z.infer<typeof FilterNameSchema>

export const FilterValueContentSchema = z
  .string()
  .regex(/^(.)+$/)
  .min(1)
  .max(255)

export type FilterValueContent = z.infer<typeof FilterValueContentSchema>

export const ValueListSchema = z.array(FilterValueContentSchema).min(1).max(10)

export type ValueList = z.infer<typeof ValueListSchema>

export const FilterSchema = z
  .object({
    Name: z
      .intersection(
        FilterNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>For <code>ListEntities</code>, the supported value for this is an <code>EntityId</code>.</p> <p>For <code>ListChangeSets</code>, the supported values are as follows:</p>',
          }),
      )
      .exactOptional(),
    ValueList: z
      .intersection(
        ValueListSchema,
        z
          .any()
          .meta({
            description:
              '<p> <code>ListEntities</code> - This is a list of unique <code>EntityId</code>s.</p> <p> <code>ListChangeSets</code> - The supported filter names and associated <code>ValueList</code>s is as follows:</p> <ul> <li> <p> <code>ChangeSetName</code> - The supported <code>ValueList</code> is a list of non-unique <code>ChangeSetName</code>s. These are defined when you call the <code>StartChangeSet</code> action.</p> </li> <li> <p> <code>Status</code> - The supported <code>ValueList</code> is a list of statuses for all change set requests.</p> </li> <li> <p> <code>EntityId</code> - The supported <code>ValueList</code> is a list of unique <code>EntityId</code>s.</p> </li> <li> <p> <code>BeforeStartTime</code> - The supported <code>ValueList</code> is a list of all change sets that started before the filter value.</p> </li> <li> <p> <code>AfterStartTime</code> - The supported <code>ValueList</code> is a list of all change sets that started after the filter value.</p> </li> <li> <p> <code>BeforeEndTime</code> - The supported <code>ValueList</code> is a list of all change sets that ended before the filter value.</p> </li> <li> <p> <code>AfterEndTime</code> - The supported <code>ValueList</code> is a list of all change sets that ended after the filter value.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A filter object, used to optionally filter results from calls to the <code>ListEntities</code> and <code>ListChangeSets</code> actions.',
  })

export type Filter = z.infer<typeof FilterSchema>

export const SortBySchema = z
  .string()
  .regex(/^[a-zA-Z]+$/)
  .min(1)
  .max(255)

export type SortBy = z.infer<typeof SortBySchema>

export const SortOrderSchema = z.enum(['ASCENDING', 'DESCENDING'])

export type SortOrder = z.infer<typeof SortOrderSchema>

export const EntityNameStringSchema = z
  .string()
  .regex(/^\\S+[\\S\\s]*/)
  .min(1)
  .max(255)

export type EntityNameString = z.infer<typeof EntityNameStringSchema>

export const VisibilityValueSchema = z
  .string()
  .regex(/^[a-zA-Z]+$/)
  .min(1)
  .max(64)

export type VisibilityValue = z.infer<typeof VisibilityValueSchema>

export const EntitySummarySchema = z
  .object({
    Name: z
      .intersection(
        EntityNameStringSchema,
        z
          .any()
          .meta({
            description:
              'The name for the entity. This value is not unique. It is defined by the seller.',
          }),
      )
      .exactOptional(),
    EntityType: z
      .intersection(EntityTypeSchema, z.any().meta({ description: 'The type of the entity.' }))
      .exactOptional(),
    EntityId: z
      .intersection(
        ResourceIdSchema,
        z.any().meta({ description: 'The unique identifier for the entity.' }),
      )
      .exactOptional(),
    EntityArn: z
      .intersection(
        ARNSchema,
        z
          .any()
          .meta({ description: 'The ARN associated with the unique identifier for the entity.' }),
      )
      .exactOptional(),
    LastModifiedDate: z
      .intersection(
        DateTimeISO8601Schema,
        z
          .any()
          .meta({
            description:
              'The last time the entity was published, using ISO 8601 format (2018-02-27T13:45:22Z).',
          }),
      )
      .exactOptional(),
    Visibility: z
      .intersection(
        VisibilityValueSchema,
        z
          .any()
          .meta({
            description:
              'The visibility status of the entity to buyers. This value can be <code>Public</code> (everyone can view the entity), <code>Limited</code> (the entity is visible to limited accounts only), or <code>Restricted</code> (the entity was published and then unpublished and only existing buyers can view it). ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "This object is a container for common summary information about the entity. The summary doesn't contain the whole entity structure, but it does contain information common across all entities.",
  })

export type EntitySummary = z.infer<typeof EntitySummarySchema>

export const EntitySummaryListSchema = z.array(EntitySummarySchema)

export type EntitySummaryList = z.infer<typeof EntitySummaryListSchema>

export const ListEntitiesResponseSchema = z.object({
  EntitySummaryList: z
    .intersection(
      EntitySummaryListSchema,
      z.any().meta({ description: ' Array of <code>EntitySummary</code> object.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description: 'The value of the next token if it exists. Null if there is no more result.',
        }),
    )
    .exactOptional(),
})

export type ListEntitiesResponse = z.infer<typeof ListEntitiesResponseSchema>

export const ResourceARNSchema = z
  .string()
  .regex(/^arn:[\w+=\/,.@-]+:aws-marketplace:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=,.@-]+)*$/)
  .min(1)
  .max(255)

export type ResourceARN = z.infer<typeof ResourceARNSchema>

export const TagKeySchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(1)
  .max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(0)
  .max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(
      TagKeySchema,
      z.any().meta({ description: 'The key associated with the tag.' }),
    ),
    Value: z.intersection(
      TagValueSchema,
      z.any().meta({ description: 'The value associated with the tag.' }),
    ),
  })
  .meta({ description: 'A list of objects specifying each key name and value.' })

export type Tag = z.infer<typeof TagSchema>

export const TagListSchema = z.array(TagSchema).min(1).max(200)

export type TagList = z.infer<typeof TagListSchema>

export const ListTagsForResourceResponseSchema = z.object({
  ResourceArn: z
    .intersection(
      ResourceARNSchema,
      z
        .any()
        .meta({
          description: 'Required. The ARN associated with the resource you want to list tags on.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'Required. A list of objects specifying each key name and value. Number of objects allowed: 1-50.',
        }),
    )
    .exactOptional(),
})

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const PutResourcePolicyResponseSchema = z.object({})

export type PutResourcePolicyResponse = z.infer<typeof PutResourcePolicyResponseSchema>

export const StartChangeSetResponseSchema = z.object({
  ChangeSetId: z
    .intersection(
      ResourceIdSchema,
      z.any().meta({ description: 'Unique identifier generated for the request.' }),
    )
    .exactOptional(),
  ChangeSetArn: z
    .intersection(
      ARNSchema,
      z
        .any()
        .meta({
          description: 'The ARN associated to the unique identifier generated for the request.',
        }),
    )
    .exactOptional(),
})

export type StartChangeSetResponse = z.infer<typeof StartChangeSetResponseSchema>

export const ChangeSchema = z
  .object({
    ChangeType: z.intersection(
      ChangeTypeSchema,
      z
        .any()
        .meta({
          description:
            'Change types are single string values that describe your intention for the change. Each change type is unique for each <code>EntityType</code> provided in the change\'s scope. For more information on change types available for single-AMI products, see <a href="https://docs.aws.amazon.com/marketplace-catalog/latest/api-reference/ami-products.html#working-with-single-AMI-products">Working with single-AMI products</a>. Also, for more information on change types available for container-based products, see <a href="https://docs.aws.amazon.com/marketplace-catalog/latest/api-reference/container-products.html#working-with-container-products">Working with container products</a>.',
        }),
    ),
    Entity: z.intersection(
      EntitySchema,
      z.any().meta({ description: 'The entity to be changed.' }),
    ),
    EntityTags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'The tags associated with the change.' }),
      )
      .exactOptional(),
    Details: z.intersection(
      JsonSchema,
      z
        .any()
        .meta({
          description:
            'This object contains details specific to the change type of the requested change. For more information on change types available for single-AMI products, see <a href="https://docs.aws.amazon.com/marketplace-catalog/latest/api-reference/ami-products.html#working-with-single-AMI-products">Working with single-AMI products</a>. Also, for more information on change types available for container-based products, see <a href="https://docs.aws.amazon.com/marketplace-catalog/latest/api-reference/container-products.html#working-with-container-products">Working with container products</a>.',
        }),
    ),
    ChangeName: z
      .intersection(
        ChangeNameSchema,
        z.any().meta({ description: 'Optional name for the change.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that contains the <code>ChangeType</code>, <code>Details</code>, and <code>Entity</code>.',
  })

export type Change = z.infer<typeof ChangeSchema>

export const ServiceQuotaExceededExceptionSchema = z.any()

export type ServiceQuotaExceededException = z.infer<typeof ServiceQuotaExceededExceptionSchema>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const CatalogSchema = z
  .string()
  .regex(/^[a-zA-Z]+$/)
  .min(1)
  .max(64)

export type Catalog = z.infer<typeof CatalogSchema>

export const CancelChangeSetRequestSchema = z.object({})

export type CancelChangeSetRequest = z.infer<typeof CancelChangeSetRequestSchema>

export const ClientRequestTokenSchema = z
  .string()
  .regex(/^[!-~]+$/)
  .min(1)
  .max(64)

export type ClientRequestToken = z.infer<typeof ClientRequestTokenSchema>

export const DeleteResourcePolicyRequestSchema = z.object({})

export type DeleteResourcePolicyRequest = z.infer<typeof DeleteResourcePolicyRequestSchema>

export const DescribeChangeSetRequestSchema = z.object({})

export type DescribeChangeSetRequest = z.infer<typeof DescribeChangeSetRequestSchema>

export const DescribeEntityRequestSchema = z.object({})

export type DescribeEntityRequest = z.infer<typeof DescribeEntityRequestSchema>

export const FilterListSchema = z.array(FilterSchema).min(1).max(8)

export type FilterList = z.infer<typeof FilterListSchema>

export const GetResourcePolicyRequestSchema = z.object({})

export type GetResourcePolicyRequest = z.infer<typeof GetResourcePolicyRequestSchema>

export const ListChangeSetsMaxResultIntegerSchema = z.int().min(1).max(20)

export type ListChangeSetsMaxResultInteger = z.infer<typeof ListChangeSetsMaxResultIntegerSchema>

export const SortSchema = z
  .object({
    SortBy: z
      .intersection(
        SortBySchema,
        z
          .any()
          .meta({
            description:
              '<p>For <code>ListEntities</code>, supported attributes include <code>LastModifiedDate</code> (default), <code>Visibility</code>, <code>EntityId</code>, and <code>Name</code>.</p> <p>For <code>ListChangeSets</code>, supported attributes include <code>StartTime</code> and <code>EndTime</code>.</p>',
          }),
      )
      .exactOptional(),
    SortOrder: z
      .intersection(
        SortOrderSchema,
        z
          .any()
          .meta({
            description:
              'The sorting order. Can be <code>ASCENDING</code> or <code>DESCENDING</code>. The default value is <code>DESCENDING</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that contains two attributes, <code>SortBy</code> and <code>SortOrder</code>.',
  })

export type Sort = z.infer<typeof SortSchema>

export const ListChangeSetsRequestSchema = z.object({
  Catalog: z.intersection(
    CatalogSchema,
    z
      .any()
      .meta({
        description:
          'The catalog related to the request. Fixed value: <code>AWSMarketplace</code> ',
      }),
  ),
  FilterList: z
    .intersection(FilterListSchema, z.any().meta({ description: 'An array of filter objects.' }))
    .exactOptional(),
  Sort: z
    .intersection(
      SortSchema,
      z
        .any()
        .meta({
          description:
            'An object that contains two attributes, <code>SortBy</code> and <code>SortOrder</code>.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      ListChangeSetsMaxResultIntegerSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results returned by a single call. This value must be provided in the next call to retrieve the next set of results. By default, this value is 20.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token value retrieved from a previous call to access the next page of results.',
        }),
    )
    .exactOptional(),
})

export type ListChangeSetsRequest = z.infer<typeof ListChangeSetsRequestSchema>

export const ListEntitiesMaxResultIntegerSchema = z.int().min(1).max(50)

export type ListEntitiesMaxResultInteger = z.infer<typeof ListEntitiesMaxResultIntegerSchema>

export const OwnershipTypeSchema = z.enum(['SELF', 'SHARED'])

export type OwnershipType = z.infer<typeof OwnershipTypeSchema>

export const ListEntitiesRequestSchema = z.object({
  Catalog: z.intersection(
    CatalogSchema,
    z
      .any()
      .meta({
        description:
          'The catalog related to the request. Fixed value: <code>AWSMarketplace</code> ',
      }),
  ),
  EntityType: z.intersection(
    EntityTypeSchema,
    z.any().meta({ description: 'The type of entities to retrieve.' }),
  ),
  FilterList: z
    .intersection(
      FilterListSchema,
      z
        .any()
        .meta({
          description:
            'An array of filter objects. Each filter object contains two attributes, <code>filterName</code> and <code>filterValues</code>.',
        }),
    )
    .exactOptional(),
  Sort: z
    .intersection(
      SortSchema,
      z
        .any()
        .meta({
          description:
            'An object that contains two attributes, <code>SortBy</code> and <code>SortOrder</code>.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The value of the next token, if it exists. Null if there are no more results.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      ListEntitiesMaxResultIntegerSchema,
      z
        .any()
        .meta({
          description:
            "Specifies the upper limit of the elements on a single page. If a value isn't provided, the default value is 20.",
        }),
    )
    .exactOptional(),
  OwnershipType: OwnershipTypeSchema.exactOptional(),
})

export type ListEntitiesRequest = z.infer<typeof ListEntitiesRequestSchema>

export const ListTagsForResourceRequestSchema = z.object({
  ResourceArn: z.intersection(
    ResourceARNSchema,
    z
      .any()
      .meta({
        description:
          'Required. The Amazon Resource Name (ARN) associated with the resource you want to list tags on.',
      }),
  ),
})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const PutResourcePolicyRequestSchema = z.object({
  ResourceArn: z.intersection(
    ResourceARNSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the Entity resource you want to associate with a resource policy. ',
      }),
  ),
  Policy: z.intersection(
    ResourcePolicyJsonSchema,
    z.any().meta({ description: 'The policy document to set; formatted in JSON.' }),
  ),
})

export type PutResourcePolicyRequest = z.infer<typeof PutResourcePolicyRequestSchema>

export const RequestedChangeListSchema = z.array(ChangeSchema).min(1).max(20)

export type RequestedChangeList = z.infer<typeof RequestedChangeListSchema>

export const StartChangeSetRequestSchema = z.object({
  Catalog: z.intersection(
    CatalogSchema,
    z
      .any()
      .meta({
        description:
          'The catalog related to the request. Fixed value: <code>AWSMarketplace</code> ',
      }),
  ),
  ChangeSet: z.intersection(
    RequestedChangeListSchema,
    z.any().meta({ description: 'Array of <code>change</code> object.' }),
  ),
  ChangeSetName: z
    .intersection(
      ChangeSetNameSchema,
      z
        .any()
        .meta({
          description:
            'Optional case sensitive string of up to 100 ASCII characters. The change set name can be used to filter the list of change sets. ',
        }),
    )
    .exactOptional(),
  ClientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({ description: 'A unique token to identify the request to ensure idempotency.' }),
    )
    .exactOptional(),
  ChangeSetTags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'A list of objects specifying each key name and value for the <code>ChangeSetTags</code> property.',
        }),
    )
    .exactOptional(),
})

export type StartChangeSetRequest = z.infer<typeof StartChangeSetRequestSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(1).max(200)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const TagResourceRequestSchema = z.object({
  ResourceArn: z.intersection(
    ResourceARNSchema,
    z
      .any()
      .meta({
        description:
          'Required. The Amazon Resource Name (ARN) associated with the resource you want to tag.',
      }),
  ),
  Tags: z.intersection(
    TagListSchema,
    z
      .any()
      .meta({
        description:
          'Required. A list of objects specifying each key name and value. Number of objects allowed: 1-50.',
      }),
  ),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = z.object({
  ResourceArn: z.intersection(
    ResourceARNSchema,
    z
      .any()
      .meta({
        description:
          'Required. The Amazon Resource Name (ARN) associated with the resource you want to remove the tag from.',
      }),
  ),
  TagKeys: z.intersection(
    TagKeyListSchema,
    z
      .any()
      .meta({
        description:
          'Required. A list of key names of tags to be removed. Number of strings allowed: 0-256.',
      }),
  ),
})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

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

export const patchCancelChangeSetCatalogChangeSetIdHandler = defineHandler({
  query: z.object({
    catalog: z
      .string()
      .regex(/^[a-zA-Z]+$/)
      .min(1)
      .max(64),
    changeSetId: z
      .string()
      .regex(/^[\w\-]+$/)
      .min(1)
      .max(255),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: CancelChangeSetResponseSchema,
})

export const deleteDeleteResourcePolicyResourceArnHandler = defineHandler({
  query: z.object({
    resourceArn: z
      .string()
      .regex(/^arn:[\w+=\/,.@-]+:aws-marketplace:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=,.@-]+)*$/)
      .min(1)
      .max(255),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteResourcePolicyResponseSchema,
})

export const getDescribeChangeSetCatalogChangeSetIdHandler = defineHandler({
  query: z.object({
    catalog: z
      .string()
      .regex(/^[a-zA-Z]+$/)
      .min(1)
      .max(64),
    changeSetId: z
      .string()
      .regex(/^[\w\-]+$/)
      .min(1)
      .max(255),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeChangeSetResponseSchema,
})

export const getDescribeEntityCatalogEntityIdHandler = defineHandler({
  query: z.object({
    catalog: z
      .string()
      .regex(/^[a-zA-Z]+$/)
      .min(1)
      .max(64),
    entityId: z
      .string()
      .regex(/^[\w\-]+$/)
      .min(1)
      .max(255),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeEntityResponseSchema,
})

export const getGetResourcePolicyResourceArnHandler = defineHandler({
  query: z.object({
    resourceArn: z
      .string()
      .regex(/^arn:[\w+=\/,.@-]+:aws-marketplace:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=,.@-]+)*$/)
      .min(1)
      .max(255),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetResourcePolicyResponseSchema,
})

export const postListChangeSetsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Catalog: z
      .string()
      .regex(/^[a-zA-Z]+$/)
      .min(1)
      .max(64)
      .meta({
        description:
          'The catalog related to the request. Fixed value: <code>AWSMarketplace</code> ',
      }),
    FilterList: z
      .array(FilterSchema)
      .min(1)
      .max(8)
      .meta({ description: 'An array of filter objects.' })
      .exactOptional(),
    Sort: z
      .object({
        SortBy: z
          .intersection(
            SortBySchema,
            z
              .any()
              .meta({
                description:
                  '<p>For <code>ListEntities</code>, supported attributes include <code>LastModifiedDate</code> (default), <code>Visibility</code>, <code>EntityId</code>, and <code>Name</code>.</p> <p>For <code>ListChangeSets</code>, supported attributes include <code>StartTime</code> and <code>EndTime</code>.</p>',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({
                description:
                  'The sorting order. Can be <code>ASCENDING</code> or <code>DESCENDING</code>. The default value is <code>DESCENDING</code>.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'An object that contains two attributes, <code>SortBy</code> and <code>SortOrder</code>.',
      })
      .exactOptional(),
    MaxResults: z
      .int()
      .min(1)
      .max(20)
      .meta({
        description:
          'The maximum number of results returned by a single call. This value must be provided in the next call to retrieve the next set of results. By default, this value is 20.',
      })
      .exactOptional(),
    NextToken: z
      .string()
      .regex(/^[\w+=.:@\-\/]$/)
      .min(1)
      .max(2048)
      .meta({
        description:
          'The token value retrieved from a previous call to access the next page of results.',
      })
      .exactOptional(),
  }),
  response: ListChangeSetsResponseSchema,
})

export const postListEntitiesHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Catalog: z
      .string()
      .regex(/^[a-zA-Z]+$/)
      .min(1)
      .max(64)
      .meta({
        description:
          'The catalog related to the request. Fixed value: <code>AWSMarketplace</code> ',
      }),
    EntityType: z
      .string()
      .regex(/^[a-zA-Z]+$/)
      .min(1)
      .max(255)
      .meta({ description: 'The type of entities to retrieve.' }),
    FilterList: z
      .array(FilterSchema)
      .min(1)
      .max(8)
      .meta({
        description:
          'An array of filter objects. Each filter object contains two attributes, <code>filterName</code> and <code>filterValues</code>.',
      })
      .exactOptional(),
    Sort: z
      .object({
        SortBy: z
          .intersection(
            SortBySchema,
            z
              .any()
              .meta({
                description:
                  '<p>For <code>ListEntities</code>, supported attributes include <code>LastModifiedDate</code> (default), <code>Visibility</code>, <code>EntityId</code>, and <code>Name</code>.</p> <p>For <code>ListChangeSets</code>, supported attributes include <code>StartTime</code> and <code>EndTime</code>.</p>',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({
                description:
                  'The sorting order. Can be <code>ASCENDING</code> or <code>DESCENDING</code>. The default value is <code>DESCENDING</code>.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'An object that contains two attributes, <code>SortBy</code> and <code>SortOrder</code>.',
      })
      .exactOptional(),
    NextToken: z
      .string()
      .regex(/^[\w+=.:@\-\/]$/)
      .min(1)
      .max(2048)
      .meta({
        description:
          'The value of the next token, if it exists. Null if there are no more results.',
      })
      .exactOptional(),
    MaxResults: z
      .int()
      .min(1)
      .max(50)
      .meta({
        description:
          "Specifies the upper limit of the elements on a single page. If a value isn't provided, the default value is 20.",
      })
      .exactOptional(),
    OwnershipType: z.enum(['SELF', 'SHARED']).meta({ description: '' }).exactOptional(),
  }),
  response: ListEntitiesResponseSchema,
})

export const postListTagsForResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    ResourceArn: z
      .string()
      .regex(/^arn:[\w+=\/,.@-]+:aws-marketplace:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=,.@-]+)*$/)
      .min(1)
      .max(255)
      .meta({
        description:
          'Required. The Amazon Resource Name (ARN) associated with the resource you want to list tags on.',
      }),
  }),
  response: ListTagsForResourceResponseSchema,
})

export const postPutResourcePolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    ResourceArn: z
      .string()
      .regex(/^arn:[\w+=\/,.@-]+:aws-marketplace:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=,.@-]+)*$/)
      .min(1)
      .max(255)
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the Entity resource you want to associate with a resource policy. ',
      }),
    Policy: z
      .string()
      .regex(/^[\u0009\u000A\u000D\u0020-\u00FF]+$/)
      .min(1)
      .max(10240)
      .meta({ description: 'The policy document to set; formatted in JSON.' }),
  }),
  response: PutResourcePolicyResponseSchema,
})

export const postStartChangeSetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Catalog: z
      .string()
      .regex(/^[a-zA-Z]+$/)
      .min(1)
      .max(64)
      .meta({
        description:
          'The catalog related to the request. Fixed value: <code>AWSMarketplace</code> ',
      }),
    ChangeSet: z
      .array(ChangeSchema)
      .min(1)
      .max(20)
      .meta({ description: 'Array of <code>change</code> object.' }),
    ChangeSetName: z
      .string()
      .regex(/^[\w\s+=.:@-]+$/)
      .min(1)
      .max(100)
      .meta({
        description:
          'Optional case sensitive string of up to 100 ASCII characters. The change set name can be used to filter the list of change sets. ',
      })
      .exactOptional(),
    ClientRequestToken: z
      .string()
      .regex(/^[!-~]+$/)
      .min(1)
      .max(64)
      .meta({ description: 'A unique token to identify the request to ensure idempotency.' })
      .exactOptional(),
    ChangeSetTags: z
      .array(TagSchema)
      .min(1)
      .max(200)
      .meta({
        description:
          'A list of objects specifying each key name and value for the <code>ChangeSetTags</code> property.',
      })
      .exactOptional(),
  }),
  response: StartChangeSetResponseSchema,
})

export const postTagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    ResourceArn: z
      .string()
      .regex(/^arn:[\w+=\/,.@-]+:aws-marketplace:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=,.@-]+)*$/)
      .min(1)
      .max(255)
      .meta({
        description:
          'Required. The Amazon Resource Name (ARN) associated with the resource you want to tag.',
      }),
    Tags: z
      .array(TagSchema)
      .min(1)
      .max(200)
      .meta({
        description:
          'Required. A list of objects specifying each key name and value. Number of objects allowed: 1-50.',
      }),
  }),
  response: TagResourceResponseSchema,
})

export const postUntagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    ResourceArn: z
      .string()
      .regex(/^arn:[\w+=\/,.@-]+:aws-marketplace:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=,.@-]+)*$/)
      .min(1)
      .max(255)
      .meta({
        description:
          'Required. The Amazon Resource Name (ARN) associated with the resource you want to remove the tag from.',
      }),
    TagKeys: z
      .array(TagKeySchema)
      .min(1)
      .max(200)
      .meta({
        description:
          'Required. A list of key names of tags to be removed. Number of strings allowed: 0-256.',
      }),
  }),
  response: UntagResourceResponseSchema,
})
