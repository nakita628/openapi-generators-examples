import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const FailedItemErrorCodeSchema = z.enum([
  'INVALID_ARN',
  'DUPLICATE_ARN',
  'ITEM_DOES_NOT_EXIST',
  'ACCESS_DENIED',
  'LIMIT_EXCEEDED',
  'INTERNAL_ERROR',
])

export type FailedItemErrorCode = z.infer<typeof FailedItemErrorCodeSchema>

export const BoolSchema = z.boolean()

export type Bool = z.infer<typeof BoolSchema>

export const FailedItemDetailsSchema = z
  .object({
    failureCode: z.intersection(
      FailedItemErrorCodeSchema,
      z.any().meta({ description: 'The status code of a failed item.' }),
    ),
    retryable: z.intersection(
      BoolSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether you can immediately retry a request for this item for a specified resource.',
        }),
    ),
  })
  .meta({ description: 'Includes details about the failed items.' })

export type FailedItemDetails = z.infer<typeof FailedItemDetailsSchema>

export const FailedItemsSchema = z.record(z.string(), FailedItemDetailsSchema)

export type FailedItems = z.infer<typeof FailedItemsSchema>

export const AddAttributesToFindingsResponseSchema = z
  .object({
    failedItems: z.intersection(
      FailedItemsSchema,
      z
        .any()
        .meta({
          description:
            'Attribute details that cannot be described. An error code is provided for each failed item.',
        }),
    ),
  })
  .meta({ examples: [{ failedItems: {} }] })

export type AddAttributesToFindingsResponse = z.infer<typeof AddAttributesToFindingsResponseSchema>

export const ArnSchema = z.string().min(1).max(300)

export type Arn = z.infer<typeof ArnSchema>

export const AddRemoveAttributesFindingArnListSchema = z.array(ArnSchema).min(1).max(10)

export type AddRemoveAttributesFindingArnList = z.infer<
  typeof AddRemoveAttributesFindingArnListSchema
>

export const AttributeKeySchema = z.string().min(1).max(128)

export type AttributeKey = z.infer<typeof AttributeKeySchema>

export const AttributeValueSchema = z.string().min(1).max(256)

export type AttributeValue = z.infer<typeof AttributeValueSchema>

export const AttributeSchema = z
  .object({
    key: z.intersection(AttributeKeySchema, z.any().meta({ description: 'The attribute key.' })),
    value: z
      .intersection(
        AttributeValueSchema,
        z.any().meta({ description: 'The value assigned to the attribute key.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'This data type is used as a request parameter in the <a>AddAttributesToFindings</a> and <a>CreateAssessmentTemplate</a> actions.',
  })

export type Attribute = z.infer<typeof AttributeSchema>

export const UserAttributeListSchema = z.array(AttributeSchema).min(0).max(10)

export type UserAttributeList = z.infer<typeof UserAttributeListSchema>

export const AddAttributesToFindingsRequestSchema = z.object({
  findingArns: z.intersection(
    AddRemoveAttributesFindingArnListSchema,
    z
      .any()
      .meta({
        description: 'The ARNs that specify the findings that you want to assign attributes to.',
      }),
  ),
  attributes: z.intersection(
    UserAttributeListSchema,
    z
      .any()
      .meta({
        description: 'The array of attributes that you want to assign to specified findings.',
      }),
  ),
})

export type AddAttributesToFindingsRequest = z.infer<typeof AddAttributesToFindingsRequestSchema>

export const InternalExceptionSchema = z.any()

export type InternalException = z.infer<typeof InternalExceptionSchema>

export const InvalidInputExceptionSchema = z.any()

export type InvalidInputException = z.infer<typeof InvalidInputExceptionSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const NoSuchEntityExceptionSchema = z.any()

export type NoSuchEntityException = z.infer<typeof NoSuchEntityExceptionSchema>

export const ServiceTemporarilyUnavailableExceptionSchema = z.any()

export type ServiceTemporarilyUnavailableException = z.infer<
  typeof ServiceTemporarilyUnavailableExceptionSchema
>

export const CreateAssessmentTargetResponseSchema = z
  .object({
    assessmentTargetArn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({ description: 'The ARN that specifies the assessment target that is created.' }),
    ),
  })
  .meta({
    examples: [
      { assessmentTargetArn: 'arn:aws:inspector:us-west-2:123456789012:target/0-nvgVhaxX' },
    ],
  })

export type CreateAssessmentTargetResponse = z.infer<typeof CreateAssessmentTargetResponseSchema>

export const AssessmentTargetNameSchema = z.string().min(1).max(140)

export type AssessmentTargetName = z.infer<typeof AssessmentTargetNameSchema>

export const CreateAssessmentTargetRequestSchema = z.object({
  assessmentTargetName: z.intersection(
    AssessmentTargetNameSchema,
    z
      .any()
      .meta({
        description:
          'The user-defined name that identifies the assessment target that you want to create. The name must be unique within the AWS account.',
      }),
  ),
  resourceGroupArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN that specifies the resource group that is used to create the assessment target. If resourceGroupArn is not specified, all EC2 instances in the current AWS account and region are included in the assessment target.',
        }),
    )
    .exactOptional(),
})

export type CreateAssessmentTargetRequest = z.infer<typeof CreateAssessmentTargetRequestSchema>

export const LimitExceededExceptionSchema = z.any()

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const InvalidCrossAccountRoleExceptionSchema = z.any()

export type InvalidCrossAccountRoleException = z.infer<
  typeof InvalidCrossAccountRoleExceptionSchema
>

export const CreateAssessmentTemplateResponseSchema = z
  .object({
    assessmentTemplateArn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({ description: 'The ARN that specifies the assessment template that is created.' }),
    ),
  })
  .meta({
    examples: [
      {
        assessmentTemplateArn:
          'arn:aws:inspector:us-west-2:123456789012:target/0-nvgVhaxX/template/0-it5r2S4T',
      },
    ],
  })

export type CreateAssessmentTemplateResponse = z.infer<
  typeof CreateAssessmentTemplateResponseSchema
>

export const AssessmentTemplateNameSchema = z.string().min(1).max(140)

export type AssessmentTemplateName = z.infer<typeof AssessmentTemplateNameSchema>

export const AssessmentRunDurationSchema = z.int().min(180).max(86400)

export type AssessmentRunDuration = z.infer<typeof AssessmentRunDurationSchema>

export const AssessmentTemplateRulesPackageArnListSchema = z.array(ArnSchema).min(0).max(50)

export type AssessmentTemplateRulesPackageArnList = z.infer<
  typeof AssessmentTemplateRulesPackageArnListSchema
>

export const CreateAssessmentTemplateRequestSchema = z.object({
  assessmentTargetArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN that specifies the assessment target for which you want to create the assessment template.',
      }),
  ),
  assessmentTemplateName: z.intersection(
    AssessmentTemplateNameSchema,
    z
      .any()
      .meta({
        description:
          'The user-defined name that identifies the assessment template that you want to create. You can create several assessment templates for an assessment target. The names of the assessment templates that correspond to a particular assessment target must be unique.',
      }),
  ),
  durationInSeconds: z.intersection(
    AssessmentRunDurationSchema,
    z.any().meta({ description: 'The duration of the assessment run in seconds.' }),
  ),
  rulesPackageArns: z.intersection(
    AssessmentTemplateRulesPackageArnListSchema,
    z
      .any()
      .meta({
        description:
          'The ARNs that specify the rules packages that you want to attach to the assessment template.',
      }),
  ),
  userAttributesForFindings: z
    .intersection(
      UserAttributeListSchema,
      z
        .any()
        .meta({
          description:
            'The user-defined attributes that are assigned to every finding that is generated by the assessment run that uses this assessment template. An attribute is a key and value pair (an <a>Attribute</a> object). Within an assessment template, each key must be unique.',
        }),
    )
    .exactOptional(),
})

export type CreateAssessmentTemplateRequest = z.infer<typeof CreateAssessmentTemplateRequestSchema>

export const UUIDSchema = z
  .string()
  .regex(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/)

export type UUID = z.infer<typeof UUIDSchema>

export const CreateExclusionsPreviewResponseSchema = z.object({
  previewToken: z.intersection(
    UUIDSchema,
    z
      .any()
      .meta({
        description:
          'Specifies the unique identifier of the requested exclusions preview. You can use the unique identifier to retrieve the exclusions preview when running the GetExclusionsPreview API.',
      }),
  ),
})

export type CreateExclusionsPreviewResponse = z.infer<typeof CreateExclusionsPreviewResponseSchema>

export const CreateExclusionsPreviewRequestSchema = z.object({
  assessmentTemplateArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN that specifies the assessment template for which you want to create an exclusions preview.',
      }),
  ),
})

export type CreateExclusionsPreviewRequest = z.infer<typeof CreateExclusionsPreviewRequestSchema>

export const PreviewGenerationInProgressExceptionSchema = z.any()

export type PreviewGenerationInProgressException = z.infer<
  typeof PreviewGenerationInProgressExceptionSchema
>

export const CreateResourceGroupResponseSchema = z
  .object({
    resourceGroupArn: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'The ARN that specifies the resource group that is created.' }),
    ),
  })
  .meta({
    examples: [
      { resourceGroupArn: 'arn:aws:inspector:us-west-2:123456789012:resourcegroup/0-AB6DMKnv' },
    ],
  })

export type CreateResourceGroupResponse = z.infer<typeof CreateResourceGroupResponseSchema>

export const TagKeySchema = z.string().min(1).max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z.string().min(1).max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const ResourceGroupTagSchema = z
  .object({
    key: z.intersection(TagKeySchema, z.any().meta({ description: 'A tag key.' })),
    value: z
      .intersection(
        TagValueSchema,
        z.any().meta({ description: 'The value assigned to a tag key.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'This data type is used as one of the elements of the <a>ResourceGroup</a> data type.',
  })

export type ResourceGroupTag = z.infer<typeof ResourceGroupTagSchema>

export const ResourceGroupTagsSchema = z.array(ResourceGroupTagSchema).min(1).max(10)

export type ResourceGroupTags = z.infer<typeof ResourceGroupTagsSchema>

export const CreateResourceGroupRequestSchema = z.object({
  resourceGroupTags: z.intersection(
    ResourceGroupTagsSchema,
    z
      .any()
      .meta({
        description:
          '<p>A collection of keys and an array of possible values, \'[{"key":"key1","values":["Value1","Value2"]},{"key":"Key2","values":["Value3"]}]\'.</p> <p>For example,\'[{"key":"Name","values":["TestEC2Instance"]}]\'.</p>',
      }),
  ),
})

export type CreateResourceGroupRequest = z.infer<typeof CreateResourceGroupRequestSchema>

export const DeleteAssessmentRunRequestSchema = z.object({
  assessmentRunArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({ description: 'The ARN that specifies the assessment run that you want to delete.' }),
  ),
})

export type DeleteAssessmentRunRequest = z.infer<typeof DeleteAssessmentRunRequestSchema>

export const AssessmentRunInProgressExceptionSchema = z.any()

export type AssessmentRunInProgressException = z.infer<
  typeof AssessmentRunInProgressExceptionSchema
>

export const DeleteAssessmentTargetRequestSchema = z.object({
  assessmentTargetArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description: 'The ARN that specifies the assessment target that you want to delete.',
      }),
  ),
})

export type DeleteAssessmentTargetRequest = z.infer<typeof DeleteAssessmentTargetRequestSchema>

export const DeleteAssessmentTemplateRequestSchema = z.object({
  assessmentTemplateArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description: 'The ARN that specifies the assessment template that you want to delete.',
      }),
  ),
})

export type DeleteAssessmentTemplateRequest = z.infer<typeof DeleteAssessmentTemplateRequestSchema>

export const AssessmentRunNameSchema = z.string().min(1).max(140)

export type AssessmentRunName = z.infer<typeof AssessmentRunNameSchema>

export const AssessmentRunStateSchema = z.enum([
  'CREATED',
  'START_DATA_COLLECTION_PENDING',
  'START_DATA_COLLECTION_IN_PROGRESS',
  'COLLECTING_DATA',
  'STOP_DATA_COLLECTION_PENDING',
  'DATA_COLLECTED',
  'START_EVALUATING_RULES_PENDING',
  'EVALUATING_RULES',
  'FAILED',
  'ERROR',
  'COMPLETED',
  'COMPLETED_WITH_ERRORS',
  'CANCELED',
])

export type AssessmentRunState = z.infer<typeof AssessmentRunStateSchema>

export const AssessmentRulesPackageArnListSchema = z.array(ArnSchema).min(1).max(50)

export type AssessmentRulesPackageArnList = z.infer<typeof AssessmentRulesPackageArnListSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type Timestamp = z.infer<typeof TimestampSchema>

export const AssessmentRunStateChangeSchema = z
  .object({
    stateChangedAt: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The last time the assessment run state changed.' }),
    ),
    state: z.intersection(
      AssessmentRunStateSchema,
      z.any().meta({ description: 'The assessment run state.' }),
    ),
  })
  .meta({ description: 'Used as one of the elements of the <a>AssessmentRun</a> data type.' })

export type AssessmentRunStateChange = z.infer<typeof AssessmentRunStateChangeSchema>

export const AssessmentRunStateChangeListSchema = z
  .array(AssessmentRunStateChangeSchema)
  .min(0)
  .max(50)

export type AssessmentRunStateChangeList = z.infer<typeof AssessmentRunStateChangeListSchema>

export const InspectorEventSchema = z.enum([
  'ASSESSMENT_RUN_STARTED',
  'ASSESSMENT_RUN_COMPLETED',
  'ASSESSMENT_RUN_STATE_CHANGED',
  'FINDING_REPORTED',
  'OTHER',
])

export type InspectorEvent = z.infer<typeof InspectorEventSchema>

export const MessageSchema = z.string().min(0).max(1000)

export type Message = z.infer<typeof MessageSchema>

export const AssessmentRunNotificationSnsStatusCodeSchema = z.enum([
  'SUCCESS',
  'TOPIC_DOES_NOT_EXIST',
  'ACCESS_DENIED',
  'INTERNAL_ERROR',
])

export type AssessmentRunNotificationSnsStatusCode = z.infer<
  typeof AssessmentRunNotificationSnsStatusCodeSchema
>

export const AssessmentRunNotificationSchema = z
  .object({
    date: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date of the notification.' }),
    ),
    event: z.intersection(
      InspectorEventSchema,
      z.any().meta({ description: 'The event for which a notification is sent.' }),
    ),
    message: z
      .intersection(
        MessageSchema,
        z.any().meta({ description: 'The message included in the notification.' }),
      )
      .exactOptional(),
    error: z.intersection(
      BoolSchema,
      z
        .any()
        .meta({
          description:
            'The Boolean value that specifies whether the notification represents an error.',
        }),
    ),
    snsTopicArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The SNS topic to which the SNS notification is sent.' }),
      )
      .exactOptional(),
    snsPublishStatusCode: z
      .intersection(
        AssessmentRunNotificationSnsStatusCodeSchema,
        z.any().meta({ description: 'The status code of the SNS notification.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Used as one of the elements of the <a>AssessmentRun</a> data type.' })

export type AssessmentRunNotification = z.infer<typeof AssessmentRunNotificationSchema>

export const AssessmentRunNotificationListSchema = z
  .array(AssessmentRunNotificationSchema)
  .min(0)
  .max(50)

export type AssessmentRunNotificationList = z.infer<typeof AssessmentRunNotificationListSchema>

export const FindingCountSchema = z.int()

export type FindingCount = z.infer<typeof FindingCountSchema>

export const AssessmentRunFindingCountsSchema = z.record(z.string(), FindingCountSchema)

export type AssessmentRunFindingCounts = z.infer<typeof AssessmentRunFindingCountsSchema>

export const AssessmentRunSchema = z
  .object({
    arn: z.intersection(ArnSchema, z.any().meta({ description: 'The ARN of the assessment run.' })),
    name: z.intersection(
      AssessmentRunNameSchema,
      z.any().meta({ description: 'The auto-generated name for the assessment run.' }),
    ),
    assessmentTemplateArn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the assessment template that is associated with the assessment run.',
        }),
    ),
    state: z.intersection(
      AssessmentRunStateSchema,
      z.any().meta({ description: 'The state of the assessment run.' }),
    ),
    durationInSeconds: z.intersection(
      AssessmentRunDurationSchema,
      z.any().meta({ description: 'The duration of the assessment run.' }),
    ),
    rulesPackageArns: z.intersection(
      AssessmentRulesPackageArnListSchema,
      z.any().meta({ description: 'The rules packages selected for the assessment run.' }),
    ),
    userAttributesForFindings: z.intersection(
      UserAttributeListSchema,
      z
        .any()
        .meta({
          description: 'The user-defined attributes that are assigned to every generated finding.',
        }),
    ),
    createdAt: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time when <a>StartAssessmentRun</a> was called.' }),
    ),
    startedAt: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time when <a>StartAssessmentRun</a> was called.' }),
      )
      .exactOptional(),
    completedAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The assessment run completion time that corresponds to the rules packages evaluation completion time or failure.',
          }),
      )
      .exactOptional(),
    stateChangedAt: z.intersection(
      TimestampSchema,
      z.any().meta({ description: "The last time when the assessment run's state changed." }),
    ),
    dataCollected: z.intersection(
      BoolSchema,
      z
        .any()
        .meta({
          description:
            'A Boolean value (true or false) that specifies whether the process of collecting data from the agents is completed.',
        }),
    ),
    stateChanges: z.intersection(
      AssessmentRunStateChangeListSchema,
      z.any().meta({ description: 'A list of the assessment run state changes.' }),
    ),
    notifications: z.intersection(
      AssessmentRunNotificationListSchema,
      z
        .any()
        .meta({
          description:
            'A list of notifications for the event subscriptions. A notification about a particular generated finding is added to this list only once.',
        }),
    ),
    findingCounts: z.intersection(
      AssessmentRunFindingCountsSchema,
      z.any().meta({ description: 'Provides a total count of generated findings per severity.' }),
    ),
  })
  .meta({
    description:
      '<p>A snapshot of an Amazon Inspector assessment run that contains the findings of the assessment run .</p> <p>Used as the response element in the <a>DescribeAssessmentRuns</a> action.</p>',
  })

export type AssessmentRun = z.infer<typeof AssessmentRunSchema>

export const AssessmentRunListSchema = z.array(AssessmentRunSchema).min(0).max(10)

export type AssessmentRunList = z.infer<typeof AssessmentRunListSchema>

export const DescribeAssessmentRunsResponseSchema = z
  .object({
    assessmentRuns: z.intersection(
      AssessmentRunListSchema,
      z.any().meta({ description: 'Information about the assessment run.' }),
    ),
    failedItems: z.intersection(
      FailedItemsSchema,
      z
        .any()
        .meta({
          description:
            'Assessment run details that cannot be described. An error code is provided for each failed item.',
        }),
    ),
  })
  .meta({
    examples: [
      {
        assessmentRuns: [
          {
            name: 'Run 1 for ExampleAssessmentTemplate',
            arn: 'arn:aws:inspector:us-west-2:123456789012:target/0-0kFIPusq/template/0-4r1V2mAw/run/0-MKkpXXPE',
            assessmentTemplateArn:
              'arn:aws:inspector:us-west-2:123456789012:target/0-0kFIPusq/template/0-4r1V2mAw',
            completedAt: '1458680301.4',
            createdAt: '1458680170.035',
            dataCollected: true,
            durationInSeconds: 3600,
            findingCounts: { High: 14, Informational: 0, Low: 0, Medium: 2, Undefined: 0 },
            notifications: [],
            rulesPackageArns: ['arn:aws:inspector:us-west-2:758058086616:rulespackage/0-X1KXtawP'],
            startedAt: '1458680170.161',
            state: 'COMPLETED',
            stateChangedAt: '1458680301.4',
            stateChanges: [
              { state: 'CREATED', stateChangedAt: '1458680170.035' },
              { state: 'START_DATA_COLLECTION_PENDING', stateChangedAt: '1458680170.065' },
              { state: 'START_DATA_COLLECTION_IN_PROGRESS', stateChangedAt: '1458680170.096' },
              { state: 'COLLECTING_DATA', stateChangedAt: '1458680170.161' },
              { state: 'STOP_DATA_COLLECTION_PENDING', stateChangedAt: '1458680239.883' },
              { state: 'DATA_COLLECTED', stateChangedAt: '1458680299.847' },
              { state: 'EVALUATING_RULES', stateChangedAt: '1458680300.099' },
              { state: 'COMPLETED', stateChangedAt: '1458680301.4' },
            ],
            userAttributesForFindings: [],
          },
        ],
        failedItems: {},
      },
    ],
  })

export type DescribeAssessmentRunsResponse = z.infer<typeof DescribeAssessmentRunsResponseSchema>

export const BatchDescribeArnListSchema = z.array(ArnSchema).min(1).max(10)

export type BatchDescribeArnList = z.infer<typeof BatchDescribeArnListSchema>

export const DescribeAssessmentRunsRequestSchema = z.object({
  assessmentRunArns: z.intersection(
    BatchDescribeArnListSchema,
    z
      .any()
      .meta({
        description: 'The ARN that specifies the assessment run that you want to describe.',
      }),
  ),
})

export type DescribeAssessmentRunsRequest = z.infer<typeof DescribeAssessmentRunsRequestSchema>

export const AssessmentTargetSchema = z
  .object({
    arn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({ description: 'The ARN that specifies the Amazon Inspector assessment target.' }),
    ),
    name: z.intersection(
      AssessmentTargetNameSchema,
      z.any().meta({ description: 'The name of the Amazon Inspector assessment target.' }),
    ),
    resourceGroupArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The ARN that specifies the resource group that is associated with the assessment target.',
          }),
      )
      .exactOptional(),
    createdAt: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time at which the assessment target is created.' }),
    ),
    updatedAt: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time at which <a>UpdateAssessmentTarget</a> is called.' }),
    ),
  })
  .meta({
    description:
      'Contains information about an Amazon Inspector application. This data type is used as the response element in the <a>DescribeAssessmentTargets</a> action.',
  })

export type AssessmentTarget = z.infer<typeof AssessmentTargetSchema>

export const AssessmentTargetListSchema = z.array(AssessmentTargetSchema).min(0).max(10)

export type AssessmentTargetList = z.infer<typeof AssessmentTargetListSchema>

export const DescribeAssessmentTargetsResponseSchema = z
  .object({
    assessmentTargets: z.intersection(
      AssessmentTargetListSchema,
      z.any().meta({ description: 'Information about the assessment targets.' }),
    ),
    failedItems: z.intersection(
      FailedItemsSchema,
      z
        .any()
        .meta({
          description:
            'Assessment target details that cannot be described. An error code is provided for each failed item.',
        }),
    ),
  })
  .meta({
    examples: [
      {
        assessmentTargets: [
          {
            name: 'ExampleAssessmentTarget',
            arn: 'arn:aws:inspector:us-west-2:123456789012:target/0-0kFIPusq',
            createdAt: '1458074191.459',
            resourceGroupArn: 'arn:aws:inspector:us-west-2:123456789012:resourcegroup/0-PyGXopAI',
            updatedAt: '1458074191.459',
          },
        ],
        failedItems: {},
      },
    ],
  })

export type DescribeAssessmentTargetsResponse = z.infer<
  typeof DescribeAssessmentTargetsResponseSchema
>

export const DescribeAssessmentTargetsRequestSchema = z.object({
  assessmentTargetArns: z.intersection(
    BatchDescribeArnListSchema,
    z
      .any()
      .meta({
        description: 'The ARNs that specifies the assessment targets that you want to describe.',
      }),
  ),
})

export type DescribeAssessmentTargetsRequest = z.infer<
  typeof DescribeAssessmentTargetsRequestSchema
>

export const ArnCountSchema = z.int()

export type ArnCount = z.infer<typeof ArnCountSchema>

export const AssessmentTemplateSchema = z
  .object({
    arn: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'The ARN of the assessment template.' }),
    ),
    name: z.intersection(
      AssessmentTemplateNameSchema,
      z.any().meta({ description: 'The name of the assessment template.' }),
    ),
    assessmentTargetArn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the assessment target that corresponds to this assessment template.',
        }),
    ),
    durationInSeconds: z.intersection(
      AssessmentRunDurationSchema,
      z
        .any()
        .meta({
          description:
            'The duration in seconds specified for this assessment template. The default value is 3600 seconds (one hour). The maximum value is 86400 seconds (one day).',
        }),
    ),
    rulesPackageArns: z.intersection(
      AssessmentTemplateRulesPackageArnListSchema,
      z
        .any()
        .meta({
          description: 'The rules packages that are specified for this assessment template.',
        }),
    ),
    userAttributesForFindings: z.intersection(
      UserAttributeListSchema,
      z
        .any()
        .meta({
          description:
            'The user-defined attributes that are assigned to every generated finding from the assessment run that uses this assessment template.',
        }),
    ),
    lastAssessmentRunArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the most recent assessment run associated with this assessment template. This value exists only when the value of assessmentRunCount is greaterpa than zero.',
          }),
      )
      .exactOptional(),
    assessmentRunCount: z.intersection(
      ArnCountSchema,
      z
        .any()
        .meta({
          description:
            'The number of existing assessment runs associated with this assessment template. This value can be zero or a positive integer.',
        }),
    ),
    createdAt: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time at which the assessment template is created.' }),
    ),
  })
  .meta({
    description:
      'Contains information about an Amazon Inspector assessment template. This data type is used as the response element in the <a>DescribeAssessmentTemplates</a> action.',
  })

export type AssessmentTemplate = z.infer<typeof AssessmentTemplateSchema>

export const AssessmentTemplateListSchema = z.array(AssessmentTemplateSchema).min(0).max(10)

export type AssessmentTemplateList = z.infer<typeof AssessmentTemplateListSchema>

export const DescribeAssessmentTemplatesResponseSchema = z
  .object({
    assessmentTemplates: z.intersection(
      AssessmentTemplateListSchema,
      z.any().meta({ description: 'Information about the assessment templates.' }),
    ),
    failedItems: z.intersection(
      FailedItemsSchema,
      z
        .any()
        .meta({
          description:
            'Assessment template details that cannot be described. An error code is provided for each failed item.',
        }),
    ),
  })
  .meta({
    examples: [
      {
        assessmentTemplates: [
          {
            name: 'ExampleAssessmentTemplate',
            arn: 'arn:aws:inspector:us-west-2:123456789012:target/0-0kFIPusq/template/0-4r1V2mAw',
            assessmentRunCount: 0,
            assessmentTargetArn: 'arn:aws:inspector:us-west-2:123456789012:target/0-0kFIPusq',
            createdAt: '1458074191.844',
            durationInSeconds: 3600,
            rulesPackageArns: ['arn:aws:inspector:us-west-2:758058086616:rulespackage/0-X1KXtawP'],
            userAttributesForFindings: [],
          },
        ],
        failedItems: {},
      },
    ],
  })

export type DescribeAssessmentTemplatesResponse = z.infer<
  typeof DescribeAssessmentTemplatesResponseSchema
>

export const DescribeAssessmentTemplatesRequestSchema = z.object({
  assessmentTemplateArns: BatchDescribeArnListSchema,
})

export type DescribeAssessmentTemplatesRequest = z.infer<
  typeof DescribeAssessmentTemplatesRequestSchema
>

export const DescribeCrossAccountAccessRoleResponseSchema = z
  .object({
    roleArn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN that specifies the IAM role that Amazon Inspector uses to access your AWS account.',
        }),
    ),
    valid: z.intersection(
      BoolSchema,
      z
        .any()
        .meta({
          description:
            'A Boolean value that specifies whether the IAM role has the necessary policies attached to enable Amazon Inspector to access your AWS account.',
        }),
    ),
    registeredAt: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date when the cross-account access role was registered.' }),
    ),
  })
  .meta({
    examples: [
      {
        registeredAt: '1458069182.826',
        roleArn: 'arn:aws:iam::123456789012:role/inspector',
        valid: true,
      },
    ],
  })

export type DescribeCrossAccountAccessRoleResponse = z.infer<
  typeof DescribeCrossAccountAccessRoleResponseSchema
>

export const TextSchema = z.string().min(0).max(20000)

export type Text = z.infer<typeof TextSchema>

export const ScopeTypeSchema = z.enum(['INSTANCE_ID', 'RULES_PACKAGE_ARN'])

export type ScopeType = z.infer<typeof ScopeTypeSchema>

export const ScopeValueSchema = z.string()

export type ScopeValue = z.infer<typeof ScopeValueSchema>

export const ScopeSchema = z
  .object({
    key: z
      .intersection(ScopeTypeSchema, z.any().meta({ description: 'The type of the scope.' }))
      .exactOptional(),
    value: z
      .intersection(
        ScopeValueSchema,
        z.any().meta({ description: 'The resource identifier for the specified scope type.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'This data type contains key-value pairs that identify various Amazon resources.',
  })

export type Scope = z.infer<typeof ScopeSchema>

export const ScopeListSchema = z.array(ScopeSchema).min(1)

export type ScopeList = z.infer<typeof ScopeListSchema>

export const AttributeListSchema = z.array(AttributeSchema).min(0).max(50)

export type AttributeList = z.infer<typeof AttributeListSchema>

export const ExclusionSchema = z
  .object({
    arn: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'The ARN that specifies the exclusion.' }),
    ),
    title: z.intersection(TextSchema, z.any().meta({ description: 'The name of the exclusion.' })),
    description: z.intersection(
      TextSchema,
      z.any().meta({ description: 'The description of the exclusion.' }),
    ),
    recommendation: z.intersection(
      TextSchema,
      z.any().meta({ description: 'The recommendation for the exclusion.' }),
    ),
    scopes: z.intersection(
      ScopeListSchema,
      z.any().meta({ description: 'The AWS resources for which the exclusion pertains.' }),
    ),
    attributes: z
      .intersection(
        AttributeListSchema,
        z.any().meta({ description: 'The system-defined attributes for the exclusion.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about what was excluded from an assessment run.' })

export type Exclusion = z.infer<typeof ExclusionSchema>

export const ExclusionMapSchema = z.record(z.string(), ExclusionSchema)

export type ExclusionMap = z.infer<typeof ExclusionMapSchema>

export const DescribeExclusionsResponseSchema = z.object({
  exclusions: z.intersection(
    ExclusionMapSchema,
    z.any().meta({ description: 'Information about the exclusions.' }),
  ),
  failedItems: z.intersection(
    FailedItemsSchema,
    z
      .any()
      .meta({
        description:
          'Exclusion details that cannot be described. An error code is provided for each failed item.',
      }),
  ),
})

export type DescribeExclusionsResponse = z.infer<typeof DescribeExclusionsResponseSchema>

export const BatchDescribeExclusionsArnListSchema = z.array(ArnSchema).min(1).max(100)

export type BatchDescribeExclusionsArnList = z.infer<typeof BatchDescribeExclusionsArnListSchema>

export const LocaleSchema = z.literal('EN_US')

export type Locale = z.infer<typeof LocaleSchema>

export const DescribeExclusionsRequestSchema = z.object({
  exclusionArns: z.intersection(
    BatchDescribeExclusionsArnListSchema,
    z
      .any()
      .meta({
        description: 'The list of ARNs that specify the exclusions that you want to describe.',
      }),
  ),
  locale: z
    .intersection(
      LocaleSchema,
      z
        .any()
        .meta({
          description:
            "The locale into which you want to translate the exclusion's title, description, and recommendation.",
        }),
    )
    .exactOptional(),
})

export type DescribeExclusionsRequest = z.infer<typeof DescribeExclusionsRequestSchema>

export const NumericVersionSchema = z.int().min(0)

export type NumericVersion = z.infer<typeof NumericVersionSchema>

export const ServiceNameSchema = z.string().min(0).max(128)

export type ServiceName = z.infer<typeof ServiceNameSchema>

export const InspectorServiceAttributesSchema = z
  .object({
    schemaVersion: z.intersection(
      NumericVersionSchema,
      z.any().meta({ description: 'The schema version of this data type.' }),
    ),
    assessmentRunArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description: 'The ARN of the assessment run during which the finding is generated.',
          }),
      )
      .exactOptional(),
    rulesPackageArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description: 'The ARN of the rules package that is used to generate the finding.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'This data type is used in the <a>Finding</a> data type.' })

export type InspectorServiceAttributes = z.infer<typeof InspectorServiceAttributesSchema>

export const AssetTypeSchema = z.literal('ec2-instance')

export type AssetType = z.infer<typeof AssetTypeSchema>

export const AgentIdSchema = z.string().min(1).max(128)

export type AgentId = z.infer<typeof AgentIdSchema>

export const AutoScalingGroupSchema = z.string().min(1).max(256)

export type AutoScalingGroup = z.infer<typeof AutoScalingGroupSchema>

export const AmiIdSchema = z.string().min(0).max(256)

export type AmiId = z.infer<typeof AmiIdSchema>

export const HostnameSchema = z.string().min(0).max(256)

export type Hostname = z.infer<typeof HostnameSchema>

export const Ipv4AddressSchema = z.string().min(7).max(15)

export type Ipv4Address = z.infer<typeof Ipv4AddressSchema>

export const Ipv4AddressListSchema = z.array(Ipv4AddressSchema).min(0).max(50)

export type Ipv4AddressList = z.infer<typeof Ipv4AddressListSchema>

export const TagSchema = z
  .object({
    key: z.intersection(TagKeySchema, z.any().meta({ description: 'A tag key.' })),
    value: z
      .intersection(TagValueSchema, z.any().meta({ description: 'A value assigned to a tag key.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'A key and value pair. This data type is used as a request parameter in the <a>SetTagsForResource</a> action and a response element in the <a>ListTagsForResource</a> action.',
  })

export type Tag = z.infer<typeof TagSchema>

export const TagsSchema = z.array(TagSchema)

export type Tags = z.infer<typeof TagsSchema>

export const PrivateIpSchema = z
  .object({
    privateDnsName: z
      .intersection(
        TextSchema,
        z.any().meta({ description: 'The DNS name of the private IP address.' }),
      )
      .exactOptional(),
    privateIpAddress: z
      .intersection(
        TextSchema,
        z.any().meta({ description: 'The full IP address of the network inteface.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about a private IP address associated with a network interface. This data type is used as a response element in the <a>DescribeFindings</a> action.',
  })

export type PrivateIp = z.infer<typeof PrivateIpSchema>

export const PrivateIpAddressesSchema = z.array(PrivateIpSchema)

export type PrivateIpAddresses = z.infer<typeof PrivateIpAddressesSchema>

export const Ipv6AddressesSchema = z.array(TextSchema)

export type Ipv6Addresses = z.infer<typeof Ipv6AddressesSchema>

export const SecurityGroupSchema = z
  .object({
    groupName: z
      .intersection(TextSchema, z.any().meta({ description: 'The name of the security group.' }))
      .exactOptional(),
    groupId: z
      .intersection(TextSchema, z.any().meta({ description: 'The ID of the security group.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about a security group associated with a network interface. This data type is used as one of the elements of the <a>NetworkInterface</a> data type.',
  })

export type SecurityGroup = z.infer<typeof SecurityGroupSchema>

export const SecurityGroupsSchema = z.array(SecurityGroupSchema)

export type SecurityGroups = z.infer<typeof SecurityGroupsSchema>

export const NetworkInterfaceSchema = z
  .object({
    networkInterfaceId: z
      .intersection(TextSchema, z.any().meta({ description: 'The ID of the network interface.' }))
      .exactOptional(),
    subnetId: z
      .intersection(
        TextSchema,
        z.any().meta({ description: 'The ID of a subnet associated with the network interface.' }),
      )
      .exactOptional(),
    vpcId: z
      .intersection(
        TextSchema,
        z.any().meta({ description: 'The ID of a VPC associated with the network interface.' }),
      )
      .exactOptional(),
    privateDnsName: z
      .intersection(
        TextSchema,
        z
          .any()
          .meta({
            description: 'The name of a private DNS associated with the network interface.',
          }),
      )
      .exactOptional(),
    privateIpAddress: z
      .intersection(
        TextSchema,
        z
          .any()
          .meta({ description: 'The private IP address associated with the network interface.' }),
      )
      .exactOptional(),
    privateIpAddresses: z
      .intersection(
        PrivateIpAddressesSchema,
        z
          .any()
          .meta({
            description:
              'A list of the private IP addresses associated with the network interface. Includes the privateDnsName and privateIpAddress.',
          }),
      )
      .exactOptional(),
    publicDnsName: z
      .intersection(
        TextSchema,
        z
          .any()
          .meta({ description: 'The name of a public DNS associated with the network interface.' }),
      )
      .exactOptional(),
    publicIp: z
      .intersection(
        TextSchema,
        z
          .any()
          .meta({
            description: 'The public IP address from which the network interface is reachable.',
          }),
      )
      .exactOptional(),
    ipv6Addresses: z
      .intersection(
        Ipv6AddressesSchema,
        z.any().meta({ description: 'The IP addresses associated with the network interface.' }),
      )
      .exactOptional(),
    securityGroups: z
      .intersection(
        SecurityGroupsSchema,
        z
          .any()
          .meta({
            description:
              'A list of the security groups associated with the network interface. Includes the groupId and groupName.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about the network interfaces interacting with an EC2 instance. This data type is used as one of the elements of the <a>AssetAttributes</a> data type.',
  })

export type NetworkInterface = z.infer<typeof NetworkInterfaceSchema>

export const NetworkInterfacesSchema = z.array(NetworkInterfaceSchema)

export type NetworkInterfaces = z.infer<typeof NetworkInterfacesSchema>

export const AssetAttributesSchema = z
  .object({
    schemaVersion: z.intersection(
      NumericVersionSchema,
      z.any().meta({ description: 'The schema version of this data type.' }),
    ),
    agentId: z
      .intersection(
        AgentIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the agent that is installed on the EC2 instance where the finding is generated.',
          }),
      )
      .exactOptional(),
    autoScalingGroup: z
      .intersection(
        AutoScalingGroupSchema,
        z
          .any()
          .meta({
            description:
              'The Auto Scaling group of the EC2 instance where the finding is generated.',
          }),
      )
      .exactOptional(),
    amiId: z
      .intersection(
        AmiIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the Amazon Machine Image (AMI) that is installed on the EC2 instance where the finding is generated.',
          }),
      )
      .exactOptional(),
    hostname: z
      .intersection(
        HostnameSchema,
        z
          .any()
          .meta({
            description: 'The hostname of the EC2 instance where the finding is generated.',
          }),
      )
      .exactOptional(),
    ipv4Addresses: z
      .intersection(
        Ipv4AddressListSchema,
        z
          .any()
          .meta({
            description:
              'The list of IP v4 addresses of the EC2 instance where the finding is generated.',
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagsSchema,
        z
          .any()
          .meta({
            description: 'The tags related to the EC2 instance where the finding is generated.',
          }),
      )
      .exactOptional(),
    networkInterfaces: z
      .intersection(
        NetworkInterfacesSchema,
        z
          .any()
          .meta({
            description:
              'An array of the network interfaces interacting with the EC2 instance where the finding is generated.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'A collection of attributes of the host from which the finding is generated.',
  })

export type AssetAttributes = z.infer<typeof AssetAttributesSchema>

export const FindingIdSchema = z.string().min(0).max(128)

export type FindingId = z.infer<typeof FindingIdSchema>

export const SeveritySchema = z.enum(['Low', 'Medium', 'High', 'Informational', 'Undefined'])

export type Severity = z.infer<typeof SeveritySchema>

export const NumericSeveritySchema = z.number().min(0).max(10)

export type NumericSeverity = z.infer<typeof NumericSeveritySchema>

export const IocConfidenceSchema = z.int().min(0).max(10)

export type IocConfidence = z.infer<typeof IocConfidenceSchema>

export const FindingSchema = z
  .object({
    arn: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'The ARN that specifies the finding.' }),
    ),
    schemaVersion: z
      .intersection(
        NumericVersionSchema,
        z.any().meta({ description: 'The schema version of this data type.' }),
      )
      .exactOptional(),
    service: z
      .intersection(
        ServiceNameSchema,
        z.any().meta({ description: 'The data element is set to "Inspector".' }),
      )
      .exactOptional(),
    serviceAttributes: z
      .intersection(
        InspectorServiceAttributesSchema,
        z.any().meta({ description: 'This data type is used in the <a>Finding</a> data type.' }),
      )
      .exactOptional(),
    assetType: z
      .intersection(
        AssetTypeSchema,
        z.any().meta({ description: 'The type of the host from which the finding is generated.' }),
      )
      .exactOptional(),
    assetAttributes: z
      .intersection(
        AssetAttributesSchema,
        z
          .any()
          .meta({
            description:
              'A collection of attributes of the host from which the finding is generated.',
          }),
      )
      .exactOptional(),
    id: z
      .intersection(FindingIdSchema, z.any().meta({ description: 'The ID of the finding.' }))
      .exactOptional(),
    title: z
      .intersection(TextSchema, z.any().meta({ description: 'The name of the finding.' }))
      .exactOptional(),
    description: z
      .intersection(TextSchema, z.any().meta({ description: 'The description of the finding.' }))
      .exactOptional(),
    recommendation: z
      .intersection(
        TextSchema,
        z.any().meta({ description: 'The recommendation for the finding.' }),
      )
      .exactOptional(),
    severity: z
      .intersection(
        SeveritySchema,
        z
          .any()
          .meta({
            description:
              'The finding severity. Values can be set to High, Medium, Low, and Informational.',
          }),
      )
      .exactOptional(),
    numericSeverity: z
      .intersection(
        NumericSeveritySchema,
        z.any().meta({ description: 'The numeric value of the finding severity.' }),
      )
      .exactOptional(),
    confidence: z
      .intersection(
        IocConfidenceSchema,
        z.any().meta({ description: 'This data element is currently not used.' }),
      )
      .exactOptional(),
    indicatorOfCompromise: z
      .intersection(
        BoolSchema,
        z.any().meta({ description: 'This data element is currently not used.' }),
      )
      .exactOptional(),
    attributes: z.intersection(
      AttributeListSchema,
      z.any().meta({ description: 'The system-defined attributes for the finding.' }),
    ),
    userAttributes: z.intersection(
      UserAttributeListSchema,
      z
        .any()
        .meta({ description: 'The user-defined attributes that are assigned to the finding.' }),
    ),
    createdAt: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time when the finding was generated.' }),
    ),
    updatedAt: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time when <a>AddAttributesToFindings</a> is called.' }),
    ),
  })
  .meta({
    description:
      'Contains information about an Amazon Inspector finding. This data type is used as the response element in the <a>DescribeFindings</a> action.',
  })

export type Finding = z.infer<typeof FindingSchema>

export const FindingListSchema = z.array(FindingSchema).min(0).max(100)

export type FindingList = z.infer<typeof FindingListSchema>

export const DescribeFindingsResponseSchema = z
  .object({
    findings: z.intersection(
      FindingListSchema,
      z.any().meta({ description: 'Information about the finding.' }),
    ),
    failedItems: z.intersection(
      FailedItemsSchema,
      z
        .any()
        .meta({
          description:
            'Finding details that cannot be described. An error code is provided for each failed item.',
        }),
    ),
  })
  .meta({
    examples: [
      {
        failedItems: {},
        findings: [
          {
            arn: 'arn:aws:inspector:us-west-2:123456789012:target/0-0kFIPusq/template/0-4r1V2mAw/run/0-MKkpXXPE/finding/0-HwPnsDm4',
            assetAttributes: { ipv4Addresses: [], schemaVersion: 1 },
            assetType: 'ec2-instance',
            attributes: [],
            confidence: 10,
            createdAt: '1458680301.37',
            description:
              'Amazon Inspector did not find any potential security issues during this assessment.',
            indicatorOfCompromise: false,
            numericSeverity: 0,
            recommendation: 'No remediation needed.',
            schemaVersion: 1,
            service: 'Inspector',
            serviceAttributes: {
              assessmentRunArn:
                'arn:aws:inspector:us-west-2:123456789012:target/0-0kFIPusq/template/0-4r1V2mAw/run/0-MKkpXXPE',
              rulesPackageArn: 'arn:aws:inspector:us-west-2:758058086616:rulespackage/0-X1KXtawP',
              schemaVersion: 1,
            },
            severity: 'Informational',
            title: 'No potential security issues found',
            updatedAt: '1458680301.37',
            userAttributes: [],
          },
        ],
      },
    ],
  })

export type DescribeFindingsResponse = z.infer<typeof DescribeFindingsResponseSchema>

export const DescribeFindingsRequestSchema = z.object({
  findingArns: z.intersection(
    BatchDescribeArnListSchema,
    z.any().meta({ description: 'The ARN that specifies the finding that you want to describe.' }),
  ),
  locale: z
    .intersection(
      LocaleSchema,
      z
        .any()
        .meta({
          description:
            'The locale into which you want to translate a finding description, recommendation, and the short description that identifies the finding.',
        }),
    )
    .exactOptional(),
})

export type DescribeFindingsRequest = z.infer<typeof DescribeFindingsRequestSchema>

export const ResourceGroupSchema = z
  .object({
    arn: z.intersection(ArnSchema, z.any().meta({ description: 'The ARN of the resource group.' })),
    tags: z.intersection(
      ResourceGroupTagsSchema,
      z
        .any()
        .meta({
          description:
            'The tags (key and value pairs) of the resource group. This data type property is used in the <a>CreateResourceGroup</a> action.',
        }),
    ),
    createdAt: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time at which resource group is created.' }),
    ),
  })
  .meta({
    description:
      'Contains information about a resource group. The resource group defines a set of tags that, when queried, identify the AWS resources that make up the assessment target. This data type is used as the response element in the <a>DescribeResourceGroups</a> action.',
  })

export type ResourceGroup = z.infer<typeof ResourceGroupSchema>

export const ResourceGroupListSchema = z.array(ResourceGroupSchema).min(0).max(10)

export type ResourceGroupList = z.infer<typeof ResourceGroupListSchema>

export const DescribeResourceGroupsResponseSchema = z
  .object({
    resourceGroups: z.intersection(
      ResourceGroupListSchema,
      z.any().meta({ description: 'Information about a resource group.' }),
    ),
    failedItems: z.intersection(
      FailedItemsSchema,
      z
        .any()
        .meta({
          description:
            'Resource group details that cannot be described. An error code is provided for each failed item.',
        }),
    ),
  })
  .meta({
    examples: [
      {
        failedItems: {},
        resourceGroups: [
          {
            arn: 'arn:aws:inspector:us-west-2:123456789012:resourcegroup/0-PyGXopAI',
            createdAt: '1458074191.098',
            tags: [{ key: 'Name', value: 'example' }],
          },
        ],
      },
    ],
  })

export type DescribeResourceGroupsResponse = z.infer<typeof DescribeResourceGroupsResponseSchema>

export const DescribeResourceGroupsRequestSchema = z.object({
  resourceGroupArns: z.intersection(
    BatchDescribeArnListSchema,
    z
      .any()
      .meta({
        description: 'The ARN that specifies the resource group that you want to describe.',
      }),
  ),
})

export type DescribeResourceGroupsRequest = z.infer<typeof DescribeResourceGroupsRequestSchema>

export const RulesPackageNameSchema = z.string().min(0).max(1000)

export type RulesPackageName = z.infer<typeof RulesPackageNameSchema>

export const VersionSchema = z.string().min(0).max(1000)

export type Version = z.infer<typeof VersionSchema>

export const ProviderNameSchema = z.string().min(0).max(1000)

export type ProviderName = z.infer<typeof ProviderNameSchema>

export const RulesPackageSchema = z
  .object({
    arn: z.intersection(ArnSchema, z.any().meta({ description: 'The ARN of the rules package.' })),
    name: z.intersection(
      RulesPackageNameSchema,
      z.any().meta({ description: 'The name of the rules package.' }),
    ),
    version: z.intersection(
      VersionSchema,
      z.any().meta({ description: 'The version ID of the rules package.' }),
    ),
    provider: z.intersection(
      ProviderNameSchema,
      z.any().meta({ description: 'The provider of the rules package.' }),
    ),
    description: z
      .intersection(
        TextSchema,
        z.any().meta({ description: 'The description of the rules package.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about an Amazon Inspector rules package. This data type is used as the response element in the <a>DescribeRulesPackages</a> action.',
  })

export type RulesPackage = z.infer<typeof RulesPackageSchema>

export const RulesPackageListSchema = z.array(RulesPackageSchema).min(0).max(10)

export type RulesPackageList = z.infer<typeof RulesPackageListSchema>

export const DescribeRulesPackagesResponseSchema = z
  .object({
    rulesPackages: z.intersection(
      RulesPackageListSchema,
      z.any().meta({ description: 'Information about the rules package.' }),
    ),
    failedItems: z.intersection(
      FailedItemsSchema,
      z
        .any()
        .meta({
          description:
            'Rules package details that cannot be described. An error code is provided for each failed item.',
        }),
    ),
  })
  .meta({
    examples: [
      {
        failedItems: {},
        rulesPackages: [
          {
            version: '1.1',
            name: 'Security Best Practices',
            arn: 'arn:aws:inspector:us-west-2:758058086616:rulespackage/0-JJOtZiqQ',
            description:
              'The rules in this package help determine whether your systems are configured securely.',
            provider: 'Amazon Web Services, Inc.',
          },
        ],
      },
    ],
  })

export type DescribeRulesPackagesResponse = z.infer<typeof DescribeRulesPackagesResponseSchema>

export const DescribeRulesPackagesRequestSchema = z.object({
  rulesPackageArns: z.intersection(
    BatchDescribeArnListSchema,
    z
      .any()
      .meta({ description: 'The ARN that specifies the rules package that you want to describe.' }),
  ),
  locale: z
    .intersection(
      LocaleSchema,
      z
        .any()
        .meta({
          description: 'The locale that you want to translate a rules package description into.',
        }),
    )
    .exactOptional(),
})

export type DescribeRulesPackagesRequest = z.infer<typeof DescribeRulesPackagesRequestSchema>

export const ReportStatusSchema = z.enum(['WORK_IN_PROGRESS', 'FAILED', 'COMPLETED'])

export type ReportStatus = z.infer<typeof ReportStatusSchema>

export const UrlSchema = z.string().max(2048)

export type Url = z.infer<typeof UrlSchema>

export const GetAssessmentReportResponseSchema = z.object({
  status: z.intersection(
    ReportStatusSchema,
    z
      .any()
      .meta({
        description: 'Specifies the status of the request to generate an assessment report. ',
      }),
  ),
  url: z
    .intersection(
      UrlSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the URL where you can find the generated assessment report. This parameter is only returned if the report is successfully generated.',
        }),
    )
    .exactOptional(),
})

export type GetAssessmentReportResponse = z.infer<typeof GetAssessmentReportResponseSchema>

export const ReportFileFormatSchema = z.enum(['HTML', 'PDF'])

export type ReportFileFormat = z.infer<typeof ReportFileFormatSchema>

export const ReportTypeSchema = z.enum(['FINDING', 'FULL'])

export type ReportType = z.infer<typeof ReportTypeSchema>

export const GetAssessmentReportRequestSchema = z.object({
  assessmentRunArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN that specifies the assessment run for which you want to generate a report.',
      }),
  ),
  reportFileFormat: z.intersection(
    ReportFileFormatSchema,
    z
      .any()
      .meta({
        description:
          'Specifies the file format (html or pdf) of the assessment report that you want to generate.',
      }),
  ),
  reportType: z.intersection(
    ReportTypeSchema,
    z
      .any()
      .meta({
        description:
          'Specifies the type of the assessment report that you want to generate. There are two types of assessment reports: a finding report and a full report. For more information, see <a href="https://docs.aws.amazon.com/inspector/latest/userguide/inspector_reports.html">Assessment Reports</a>. ',
      }),
  ),
})

export type GetAssessmentReportRequest = z.infer<typeof GetAssessmentReportRequestSchema>

export const UnsupportedFeatureExceptionSchema = z.any()

export type UnsupportedFeatureException = z.infer<typeof UnsupportedFeatureExceptionSchema>

export const PreviewStatusSchema = z.enum(['WORK_IN_PROGRESS', 'COMPLETED'])

export type PreviewStatus = z.infer<typeof PreviewStatusSchema>

export const ExclusionPreviewSchema = z
  .object({
    title: z.intersection(
      TextSchema,
      z.any().meta({ description: 'The name of the exclusion preview.' }),
    ),
    description: z.intersection(
      TextSchema,
      z.any().meta({ description: 'The description of the exclusion preview.' }),
    ),
    recommendation: z.intersection(
      TextSchema,
      z.any().meta({ description: 'The recommendation for the exclusion preview.' }),
    ),
    scopes: z.intersection(
      ScopeListSchema,
      z.any().meta({ description: 'The AWS resources for which the exclusion preview pertains.' }),
    ),
    attributes: z
      .intersection(
        AttributeListSchema,
        z.any().meta({ description: 'The system-defined attributes for the exclusion preview.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about what is excluded from an assessment run given the current state of the assessment template.',
  })

export type ExclusionPreview = z.infer<typeof ExclusionPreviewSchema>

export const ExclusionPreviewListSchema = z.array(ExclusionPreviewSchema).min(0).max(100)

export type ExclusionPreviewList = z.infer<typeof ExclusionPreviewListSchema>

export const PaginationTokenSchema = z.string().min(1).max(300)

export type PaginationToken = z.infer<typeof PaginationTokenSchema>

export const GetExclusionsPreviewResponseSchema = z.object({
  previewStatus: z.intersection(
    PreviewStatusSchema,
    z
      .any()
      .meta({
        description: 'Specifies the status of the request to generate an exclusions preview.',
      }),
  ),
  exclusionPreviews: z
    .intersection(
      ExclusionPreviewListSchema,
      z.any().meta({ description: 'Information about the exclusions included in the preview.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'When a response is generated, if there is more data to be listed, this parameters is present in the response and contains the value to use for the nextToken parameter in a subsequent pagination request. If there is no more data to be listed, this parameter is set to null.',
        }),
    )
    .exactOptional(),
})

export type GetExclusionsPreviewResponse = z.infer<typeof GetExclusionsPreviewResponseSchema>

export const ListMaxResultsSchema = z.int()

export type ListMaxResults = z.infer<typeof ListMaxResultsSchema>

export const GetExclusionsPreviewRequestSchema = z.object({
  assessmentTemplateArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN that specifies the assessment template for which the exclusions preview was requested.',
      }),
  ),
  previewToken: z.intersection(
    UUIDSchema,
    z.any().meta({ description: 'The unique identifier associated of the exclusions preview.' }),
  ),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the GetExclusionsPreviewRequest action. Subsequent calls to the action fill nextToken in the request with the value of nextToken from the previous response to continue listing data.',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      ListMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'You can use this parameter to indicate the maximum number of items you want in the response. The default value is 100. The maximum value is 500.',
        }),
    )
    .exactOptional(),
  locale: z
    .intersection(
      LocaleSchema,
      z
        .any()
        .meta({
          description:
            "The locale into which you want to translate the exclusion's title, description, and recommendation.",
        }),
    )
    .exactOptional(),
})

export type GetExclusionsPreviewRequest = z.infer<typeof GetExclusionsPreviewRequestSchema>

export const MessageTypeSchema = z.string().min(1).max(300)

export type MessageType = z.infer<typeof MessageTypeSchema>

export const LongSchema = z.int()

export type Long = z.infer<typeof LongSchema>

export const TelemetryMetadataSchema = z
  .object({
    messageType: z.intersection(
      MessageTypeSchema,
      z
        .any()
        .meta({
          description: 'A specific type of behavioral data that is collected by the agent.',
        }),
    ),
    count: z.intersection(
      LongSchema,
      z
        .any()
        .meta({
          description:
            'The count of messages that the agent sends to the Amazon Inspector service.',
        }),
    ),
    dataSize: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The data size of messages that the agent sends to the Amazon Inspector service.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The metadata about the Amazon Inspector application data metrics collected by the agent. This data type is used as the response element in the <a>GetTelemetryMetadata</a> action.',
  })

export type TelemetryMetadata = z.infer<typeof TelemetryMetadataSchema>

export const TelemetryMetadataListSchema = z.array(TelemetryMetadataSchema).min(0).max(5000)

export type TelemetryMetadataList = z.infer<typeof TelemetryMetadataListSchema>

export const GetTelemetryMetadataResponseSchema = z
  .object({
    telemetryMetadata: z.intersection(
      TelemetryMetadataListSchema,
      z.any().meta({ description: 'Telemetry details.' }),
    ),
  })
  .meta({
    examples: [
      {
        telemetryMetadata: [
          { count: 2, dataSize: 345, messageType: 'InspectorDuplicateProcess' },
          { count: 3, dataSize: 255, messageType: 'InspectorTimeEventMsg' },
          { count: 4, dataSize: 1082, messageType: 'InspectorNetworkInterface' },
          { count: 2, dataSize: 349, messageType: 'InspectorDnsEntry' },
          { count: 11, dataSize: 2514, messageType: 'InspectorDirectoryInfoMsg' },
          { count: 1, dataSize: 179, messageType: 'InspectorTcpV6ListeningPort' },
          { count: 101, dataSize: 10949, messageType: 'InspectorTerminal' },
          { count: 26, dataSize: 5916, messageType: 'InspectorUser' },
          { count: 282, dataSize: 32148, messageType: 'InspectorDynamicallyLoadedCodeModule' },
          { count: 18, dataSize: 10172, messageType: 'InspectorCreateProcess' },
          { count: 3, dataSize: 8001, messageType: 'InspectorProcessPerformance' },
          { count: 1, dataSize: 360, messageType: 'InspectorOperatingSystem' },
          { count: 6, dataSize: 546, messageType: 'InspectorStopProcess' },
          { count: 1, dataSize: 1553, messageType: 'InspectorInstanceMetaData' },
          { count: 2, dataSize: 434, messageType: 'InspectorTcpV4Connection' },
          { count: 474, dataSize: 2960322, messageType: 'InspectorPackageInfo' },
          { count: 3, dataSize: 2235, messageType: 'InspectorSystemPerformance' },
          { count: 105, dataSize: 46048, messageType: 'InspectorCodeModule' },
          { count: 1, dataSize: 182, messageType: 'InspectorUdpV6ListeningPort' },
          { count: 2, dataSize: 371, messageType: 'InspectorUdpV4ListeningPort' },
          { count: 18, dataSize: 8362, messageType: 'InspectorKernelModule' },
          { count: 29, dataSize: 48788, messageType: 'InspectorConfigurationInfo' },
          { count: 1, dataSize: 79, messageType: 'InspectorMonitoringStart' },
          { count: 5, dataSize: 0, messageType: 'InspectorSplitMsgBegin' },
          { count: 51, dataSize: 4593, messageType: 'InspectorGroup' },
          { count: 1, dataSize: 184, messageType: 'InspectorTcpV4ListeningPort' },
          { count: 1159, dataSize: 3146579, messageType: 'Total' },
          { count: 5, dataSize: 0, messageType: 'InspectorSplitMsgEnd' },
          { count: 1, dataSize: 612, messageType: 'InspectorLoadImageInProcess' },
        ],
      },
    ],
  })

export type GetTelemetryMetadataResponse = z.infer<typeof GetTelemetryMetadataResponseSchema>

export const GetTelemetryMetadataRequestSchema = z.object({
  assessmentRunArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN that specifies the assessment run that has the telemetry data that you want to obtain.',
      }),
  ),
})

export type GetTelemetryMetadataRequest = z.infer<typeof GetTelemetryMetadataRequestSchema>

export const AgentHealthSchema = z.enum(['HEALTHY', 'UNHEALTHY', 'UNKNOWN'])

export type AgentHealth = z.infer<typeof AgentHealthSchema>

export const AgentHealthCodeSchema = z.enum([
  'IDLE',
  'RUNNING',
  'SHUTDOWN',
  'UNHEALTHY',
  'THROTTLED',
  'UNKNOWN',
])

export type AgentHealthCode = z.infer<typeof AgentHealthCodeSchema>

export const AssessmentRunAgentSchema = z
  .object({
    agentId: z.intersection(
      AgentIdSchema,
      z
        .any()
        .meta({ description: 'The AWS account of the EC2 instance where the agent is installed.' }),
    ),
    assessmentRunArn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({ description: 'The ARN of the assessment run that is associated with the agent.' }),
    ),
    agentHealth: z.intersection(
      AgentHealthSchema,
      z.any().meta({ description: 'The current health state of the agent.' }),
    ),
    agentHealthCode: z.intersection(
      AgentHealthCodeSchema,
      z.any().meta({ description: 'The detailed health state of the agent.' }),
    ),
    agentHealthDetails: z
      .intersection(
        MessageSchema,
        z.any().meta({ description: 'The description for the agent health code.' }),
      )
      .exactOptional(),
    autoScalingGroup: z
      .intersection(
        AutoScalingGroupSchema,
        z
          .any()
          .meta({
            description:
              'The Auto Scaling group of the EC2 instance that is specified by the agent ID.',
          }),
      )
      .exactOptional(),
    telemetryMetadata: z.intersection(
      TelemetryMetadataListSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Inspector application data metrics that are collected by the agent.',
        }),
    ),
  })
  .meta({
    description:
      'Contains information about an Amazon Inspector agent. This data type is used as a response element in the <a>ListAssessmentRunAgents</a> action.',
  })

export type AssessmentRunAgent = z.infer<typeof AssessmentRunAgentSchema>

export const AssessmentRunAgentListSchema = z.array(AssessmentRunAgentSchema).min(0).max(500)

export type AssessmentRunAgentList = z.infer<typeof AssessmentRunAgentListSchema>

export const ListAssessmentRunAgentsResponseSchema = z
  .object({
    assessmentRunAgents: z.intersection(
      AssessmentRunAgentListSchema,
      z
        .any()
        .meta({ description: 'A list of ARNs that specifies the agents returned by the action.' }),
    ),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              ' When a response is generated, if there is more data to be listed, this parameter is present in the response and contains the value to use for the <b>nextToken</b> parameter in a subsequent pagination request. If there is no more data to be listed, this parameter is set to null.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        assessmentRunAgents: [
          {
            agentHealth: 'HEALTHY',
            agentHealthCode: 'RUNNING',
            agentId: 'i-49113b93',
            assessmentRunArn:
              'arn:aws:inspector:us-west-2:123456789012:target/0-0kFIPusq/template/0-4r1V2mAw/run/0-MKkpXXPE',
            telemetryMetadata: [
              { count: 2, dataSize: 345, messageType: 'InspectorDuplicateProcess' },
              { count: 3, dataSize: 255, messageType: 'InspectorTimeEventMsg' },
              { count: 4, dataSize: 1082, messageType: 'InspectorNetworkInterface' },
              { count: 2, dataSize: 349, messageType: 'InspectorDnsEntry' },
              { count: 11, dataSize: 2514, messageType: 'InspectorDirectoryInfoMsg' },
              { count: 1, dataSize: 179, messageType: 'InspectorTcpV6ListeningPort' },
              { count: 101, dataSize: 10949, messageType: 'InspectorTerminal' },
              { count: 26, dataSize: 5916, messageType: 'InspectorUser' },
              { count: 282, dataSize: 32148, messageType: 'InspectorDynamicallyLoadedCodeModule' },
              { count: 18, dataSize: 10172, messageType: 'InspectorCreateProcess' },
              { count: 3, dataSize: 8001, messageType: 'InspectorProcessPerformance' },
              { count: 1, dataSize: 360, messageType: 'InspectorOperatingSystem' },
              { count: 6, dataSize: 546, messageType: 'InspectorStopProcess' },
              { count: 1, dataSize: 1553, messageType: 'InspectorInstanceMetaData' },
              { count: 2, dataSize: 434, messageType: 'InspectorTcpV4Connection' },
              { count: 474, dataSize: 2960322, messageType: 'InspectorPackageInfo' },
              { count: 3, dataSize: 2235, messageType: 'InspectorSystemPerformance' },
              { count: 105, dataSize: 46048, messageType: 'InspectorCodeModule' },
              { count: 1, dataSize: 182, messageType: 'InspectorUdpV6ListeningPort' },
              { count: 2, dataSize: 371, messageType: 'InspectorUdpV4ListeningPort' },
              { count: 18, dataSize: 8362, messageType: 'InspectorKernelModule' },
              { count: 29, dataSize: 48788, messageType: 'InspectorConfigurationInfo' },
              { count: 1, dataSize: 79, messageType: 'InspectorMonitoringStart' },
              { count: 5, dataSize: 0, messageType: 'InspectorSplitMsgBegin' },
              { count: 51, dataSize: 4593, messageType: 'InspectorGroup' },
              { count: 1, dataSize: 184, messageType: 'InspectorTcpV4ListeningPort' },
              { count: 1159, dataSize: 3146579, messageType: 'Total' },
              { count: 5, dataSize: 0, messageType: 'InspectorSplitMsgEnd' },
              { count: 1, dataSize: 612, messageType: 'InspectorLoadImageInProcess' },
            ],
          },
        ],
        nextToken: '1',
      },
    ],
  })

export type ListAssessmentRunAgentsResponse = z.infer<typeof ListAssessmentRunAgentsResponseSchema>

export const AgentHealthListSchema = z.array(AgentHealthSchema).min(0).max(10)

export type AgentHealthList = z.infer<typeof AgentHealthListSchema>

export const AgentHealthCodeListSchema = z.array(AgentHealthCodeSchema).min(0).max(10)

export type AgentHealthCodeList = z.infer<typeof AgentHealthCodeListSchema>

export const AgentFilterSchema = z
  .object({
    agentHealths: z.intersection(
      AgentHealthListSchema,
      z
        .any()
        .meta({
          description:
            'The current health state of the agent. Values can be set to <b>HEALTHY</b> or <b>UNHEALTHY</b>.',
        }),
    ),
    agentHealthCodes: z.intersection(
      AgentHealthCodeListSchema,
      z
        .any()
        .meta({
          description:
            'The detailed health state of the agent. Values can be set to <b>IDLE</b>, <b>RUNNING</b>, <b>SHUTDOWN</b>, <b>UNHEALTHY</b>, <b>THROTTLED</b>, and <b>UNKNOWN</b>. ',
        }),
    ),
  })
  .meta({
    description:
      'Contains information about an Amazon Inspector agent. This data type is used as a request parameter in the <a>ListAssessmentRunAgents</a> action.',
  })

export type AgentFilter = z.infer<typeof AgentFilterSchema>

export const ListAssessmentRunAgentsRequestSchema = z.object({
  assessmentRunArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description: 'The ARN that specifies the assessment run whose agents you want to list.',
      }),
  ),
  filter: z
    .intersection(
      AgentFilterSchema,
      z
        .any()
        .meta({
          description:
            "<p>You can use this parameter to specify a subset of data to be included in the action's response.</p> <p>For a record to match a filter, all specified filter attributes must match. When multiple values are specified for a filter attribute, any of the values can match.</p>",
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the <b>ListAssessmentRunAgents</b> action. Subsequent calls to the action fill <b>nextToken</b> in the request with the value of <b>NextToken</b> from the previous response to continue listing data.',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      ListMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'You can use this parameter to indicate the maximum number of items that you want in the response. The default value is 10. The maximum value is 500.',
        }),
    )
    .exactOptional(),
})

export type ListAssessmentRunAgentsRequest = z.infer<typeof ListAssessmentRunAgentsRequestSchema>

export const ListReturnedArnListSchema = z.array(ArnSchema).min(0).max(100)

export type ListReturnedArnList = z.infer<typeof ListReturnedArnListSchema>

export const ListAssessmentRunsResponseSchema = z
  .object({
    assessmentRunArns: z.intersection(
      ListReturnedArnListSchema,
      z
        .any()
        .meta({
          description:
            'A list of ARNs that specifies the assessment runs that are returned by the action.',
        }),
    ),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              ' When a response is generated, if there is more data to be listed, this parameter is present in the response and contains the value to use for the <b>nextToken</b> parameter in a subsequent pagination request. If there is no more data to be listed, this parameter is set to null.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        assessmentRunArns: [
          'arn:aws:inspector:us-west-2:123456789012:target/0-0kFIPusq/template/0-4r1V2mAw/run/0-MKkpXXPE',
          'arn:aws:inspector:us-west-2:123456789012:target/0-0kFIPusq/template/0-4r1V2mAw/run/0-v5D6fI3v',
        ],
        nextToken: '1',
      },
    ],
  })

export type ListAssessmentRunsResponse = z.infer<typeof ListAssessmentRunsResponseSchema>

export const ListParentArnListSchema = z.array(ArnSchema).min(0).max(50)

export type ListParentArnList = z.infer<typeof ListParentArnListSchema>

export const NamePatternSchema = z.string().min(1).max(140)

export type NamePattern = z.infer<typeof NamePatternSchema>

export const AssessmentRunStateListSchema = z.array(AssessmentRunStateSchema).min(0).max(50)

export type AssessmentRunStateList = z.infer<typeof AssessmentRunStateListSchema>

export const DurationRangeSchema = z
  .object({
    minSeconds: z
      .intersection(
        AssessmentRunDurationSchema,
        z
          .any()
          .meta({
            description: 'The minimum value of the duration range. Must be greater than zero.',
          }),
      )
      .exactOptional(),
    maxSeconds: z
      .intersection(
        AssessmentRunDurationSchema,
        z
          .any()
          .meta({
            description:
              'The maximum value of the duration range. Must be less than or equal to 604800 seconds (1 week).',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'This data type is used in the <a>AssessmentTemplateFilter</a> data type.' })

export type DurationRange = z.infer<typeof DurationRangeSchema>

export const FilterRulesPackageArnListSchema = z.array(ArnSchema).min(0).max(50)

export type FilterRulesPackageArnList = z.infer<typeof FilterRulesPackageArnListSchema>

export const TimestampRangeSchema = z
  .object({
    beginDate: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The minimum value of the timestamp range.' }),
      )
      .exactOptional(),
    endDate: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The maximum value of the timestamp range.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'This data type is used in the <a>AssessmentRunFilter</a> data type.' })

export type TimestampRange = z.infer<typeof TimestampRangeSchema>

export const AssessmentRunFilterSchema = z
  .object({
    namePattern: z
      .intersection(
        NamePatternSchema,
        z
          .any()
          .meta({
            description:
              'For a record to match a filter, an explicit value or a string containing a wildcard that is specified for this data type property must match the value of the <b>assessmentRunName</b> property of the <a>AssessmentRun</a> data type.',
          }),
      )
      .exactOptional(),
    states: z
      .intersection(
        AssessmentRunStateListSchema,
        z
          .any()
          .meta({
            description:
              'For a record to match a filter, one of the values specified for this data type property must be the exact match of the value of the <b>assessmentRunState</b> property of the <a>AssessmentRun</a> data type.',
          }),
      )
      .exactOptional(),
    durationRange: z
      .intersection(
        DurationRangeSchema,
        z
          .any()
          .meta({
            description:
              'For a record to match a filter, the value that is specified for this data type property must inclusively match any value between the specified minimum and maximum values of the <b>durationInSeconds</b> property of the <a>AssessmentRun</a> data type.',
          }),
      )
      .exactOptional(),
    rulesPackageArns: z
      .intersection(
        FilterRulesPackageArnListSchema,
        z
          .any()
          .meta({
            description:
              'For a record to match a filter, the value that is specified for this data type property must be contained in the list of values of the <b>rulesPackages</b> property of the <a>AssessmentRun</a> data type.',
          }),
      )
      .exactOptional(),
    startTimeRange: z
      .intersection(
        TimestampRangeSchema,
        z
          .any()
          .meta({
            description:
              'For a record to match a filter, the value that is specified for this data type property must inclusively match any value between the specified minimum and maximum values of the <b>startTime</b> property of the <a>AssessmentRun</a> data type.',
          }),
      )
      .exactOptional(),
    completionTimeRange: z
      .intersection(
        TimestampRangeSchema,
        z
          .any()
          .meta({
            description:
              'For a record to match a filter, the value that is specified for this data type property must inclusively match any value between the specified minimum and maximum values of the <b>completedAt</b> property of the <a>AssessmentRun</a> data type.',
          }),
      )
      .exactOptional(),
    stateChangeTimeRange: z
      .intersection(
        TimestampRangeSchema,
        z
          .any()
          .meta({
            description:
              'For a record to match a filter, the value that is specified for this data type property must match the <b>stateChangedAt</b> property of the <a>AssessmentRun</a> data type.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Used as the request parameter in the <a>ListAssessmentRuns</a> action.' })

export type AssessmentRunFilter = z.infer<typeof AssessmentRunFilterSchema>

export const ListAssessmentRunsRequestSchema = z.object({
  assessmentTemplateArns: z
    .intersection(
      ListParentArnListSchema,
      z
        .any()
        .meta({
          description:
            'The ARNs that specify the assessment templates whose assessment runs you want to list.',
        }),
    )
    .exactOptional(),
  filter: z
    .intersection(
      AssessmentRunFilterSchema,
      z
        .any()
        .meta({
          description:
            "<p>You can use this parameter to specify a subset of data to be included in the action's response.</p> <p>For a record to match a filter, all specified filter attributes must match. When multiple values are specified for a filter attribute, any of the values can match.</p>",
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the <b>ListAssessmentRuns</b> action. Subsequent calls to the action fill <b>nextToken</b> in the request with the value of <b>NextToken</b> from the previous response to continue listing data.',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      ListMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'You can use this parameter to indicate the maximum number of items that you want in the response. The default value is 10. The maximum value is 500.',
        }),
    )
    .exactOptional(),
})

export type ListAssessmentRunsRequest = z.infer<typeof ListAssessmentRunsRequestSchema>

export const ListAssessmentTargetsResponseSchema = z
  .object({
    assessmentTargetArns: z.intersection(
      ListReturnedArnListSchema,
      z
        .any()
        .meta({
          description:
            'A list of ARNs that specifies the assessment targets that are returned by the action.',
        }),
    ),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              ' When a response is generated, if there is more data to be listed, this parameter is present in the response and contains the value to use for the <b>nextToken</b> parameter in a subsequent pagination request. If there is no more data to be listed, this parameter is set to null.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        assessmentTargetArns: ['arn:aws:inspector:us-west-2:123456789012:target/0-0kFIPusq'],
        nextToken: '1',
      },
    ],
  })

export type ListAssessmentTargetsResponse = z.infer<typeof ListAssessmentTargetsResponseSchema>

export const AssessmentTargetFilterSchema = z
  .object({
    assessmentTargetNamePattern: z
      .intersection(
        NamePatternSchema,
        z
          .any()
          .meta({
            description:
              'For a record to match a filter, an explicit value or a string that contains a wildcard that is specified for this data type property must match the value of the <b>assessmentTargetName</b> property of the <a>AssessmentTarget</a> data type.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Used as the request parameter in the <a>ListAssessmentTargets</a> action.',
  })

export type AssessmentTargetFilter = z.infer<typeof AssessmentTargetFilterSchema>

export const ListAssessmentTargetsRequestSchema = z.object({
  filter: z
    .intersection(
      AssessmentTargetFilterSchema,
      z
        .any()
        .meta({
          description:
            "<p>You can use this parameter to specify a subset of data to be included in the action's response.</p> <p>For a record to match a filter, all specified filter attributes must match. When multiple values are specified for a filter attribute, any of the values can match.</p>",
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the <b>ListAssessmentTargets</b> action. Subsequent calls to the action fill <b>nextToken</b> in the request with the value of <b>NextToken</b> from the previous response to continue listing data.',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      ListMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'You can use this parameter to indicate the maximum number of items you want in the response. The default value is 10. The maximum value is 500.',
        }),
    )
    .exactOptional(),
})

export type ListAssessmentTargetsRequest = z.infer<typeof ListAssessmentTargetsRequestSchema>

export const ListAssessmentTemplatesResponseSchema = z
  .object({
    assessmentTemplateArns: z.intersection(
      ListReturnedArnListSchema,
      z
        .any()
        .meta({
          description:
            'A list of ARNs that specifies the assessment templates returned by the action.',
        }),
    ),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              ' When a response is generated, if there is more data to be listed, this parameter is present in the response and contains the value to use for the <b>nextToken</b> parameter in a subsequent pagination request. If there is no more data to be listed, this parameter is set to null.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        assessmentTemplateArns: [
          'arn:aws:inspector:us-west-2:123456789012:target/0-0kFIPusq/template/0-4r1V2mAw',
          'arn:aws:inspector:us-west-2:123456789012:target/0-0kFIPusq/template/0-Uza6ihLh',
        ],
        nextToken: '1',
      },
    ],
  })

export type ListAssessmentTemplatesResponse = z.infer<typeof ListAssessmentTemplatesResponseSchema>

export const AssessmentTemplateFilterSchema = z
  .object({
    namePattern: z
      .intersection(
        NamePatternSchema,
        z
          .any()
          .meta({
            description:
              'For a record to match a filter, an explicit value or a string that contains a wildcard that is specified for this data type property must match the value of the <b>assessmentTemplateName</b> property of the <a>AssessmentTemplate</a> data type.',
          }),
      )
      .exactOptional(),
    durationRange: z
      .intersection(
        DurationRangeSchema,
        z
          .any()
          .meta({
            description:
              'For a record to match a filter, the value specified for this data type property must inclusively match any value between the specified minimum and maximum values of the <b>durationInSeconds</b> property of the <a>AssessmentTemplate</a> data type.',
          }),
      )
      .exactOptional(),
    rulesPackageArns: z
      .intersection(
        FilterRulesPackageArnListSchema,
        z
          .any()
          .meta({
            description:
              'For a record to match a filter, the values that are specified for this data type property must be contained in the list of values of the <b>rulesPackageArns</b> property of the <a>AssessmentTemplate</a> data type.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Used as the request parameter in the <a>ListAssessmentTemplates</a> action.',
  })

export type AssessmentTemplateFilter = z.infer<typeof AssessmentTemplateFilterSchema>

export const ListAssessmentTemplatesRequestSchema = z.object({
  assessmentTargetArns: z
    .intersection(
      ListParentArnListSchema,
      z
        .any()
        .meta({
          description:
            'A list of ARNs that specifies the assessment targets whose assessment templates you want to list.',
        }),
    )
    .exactOptional(),
  filter: z
    .intersection(
      AssessmentTemplateFilterSchema,
      z
        .any()
        .meta({
          description:
            "<p>You can use this parameter to specify a subset of data to be included in the action's response.</p> <p>For a record to match a filter, all specified filter attributes must match. When multiple values are specified for a filter attribute, any of the values can match.</p>",
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the <b>ListAssessmentTemplates</b> action. Subsequent calls to the action fill <b>nextToken</b> in the request with the value of <b>NextToken</b> from the previous response to continue listing data.',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      ListMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'You can use this parameter to indicate the maximum number of items you want in the response. The default value is 10. The maximum value is 500.',
        }),
    )
    .exactOptional(),
})

export type ListAssessmentTemplatesRequest = z.infer<typeof ListAssessmentTemplatesRequestSchema>

export const EventSubscriptionSchema = z
  .object({
    event: z.intersection(
      InspectorEventSchema,
      z
        .any()
        .meta({
          description:
            'The event for which Amazon Simple Notification Service (SNS) notifications are sent.',
        }),
    ),
    subscribedAt: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time at which <a>SubscribeToEvent</a> is called.' }),
    ),
  })
  .meta({ description: 'This data type is used in the <a>Subscription</a> data type.' })

export type EventSubscription = z.infer<typeof EventSubscriptionSchema>

export const EventSubscriptionListSchema = z.array(EventSubscriptionSchema).min(1).max(50)

export type EventSubscriptionList = z.infer<typeof EventSubscriptionListSchema>

export const SubscriptionSchema = z
  .object({
    resourceArn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the assessment template that is used during the event for which the SNS notification is sent.',
        }),
    ),
    topicArn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the Amazon Simple Notification Service (SNS) topic to which the SNS notifications are sent.',
        }),
    ),
    eventSubscriptions: z.intersection(
      EventSubscriptionListSchema,
      z.any().meta({ description: 'The list of existing event subscriptions.' }),
    ),
  })
  .meta({
    description:
      'This data type is used as a response element in the <a>ListEventSubscriptions</a> action.',
  })

export type Subscription = z.infer<typeof SubscriptionSchema>

export const SubscriptionListSchema = z.array(SubscriptionSchema).min(0).max(50)

export type SubscriptionList = z.infer<typeof SubscriptionListSchema>

export const ListEventSubscriptionsResponseSchema = z
  .object({
    subscriptions: z.intersection(
      SubscriptionListSchema,
      z.any().meta({ description: 'Details of the returned event subscriptions.' }),
    ),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              ' When a response is generated, if there is more data to be listed, this parameter is present in the response and contains the value to use for the <b>nextToken</b> parameter in a subsequent pagination request. If there is no more data to be listed, this parameter is set to null.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        nextToken: '1',
        subscriptions: [
          {
            eventSubscriptions: [
              { event: 'ASSESSMENT_RUN_COMPLETED', subscribedAt: '1459455440.867' },
            ],
            resourceArn:
              'arn:aws:inspector:us-west-2:123456789012:target/0-nvgVhaxX/template/0-7sbz2Kz0',
            topicArn: 'arn:aws:sns:us-west-2:123456789012:exampletopic',
          },
        ],
      },
    ],
  })

export type ListEventSubscriptionsResponse = z.infer<typeof ListEventSubscriptionsResponseSchema>

export const ListEventSubscriptionsMaxResultsSchema = z.int()

export type ListEventSubscriptionsMaxResults = z.infer<
  typeof ListEventSubscriptionsMaxResultsSchema
>

export const ListEventSubscriptionsRequestSchema = z.object({
  resourceArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the assessment template for which you want to list the existing event subscriptions.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the <b>ListEventSubscriptions</b> action. Subsequent calls to the action fill <b>nextToken</b> in the request with the value of <b>NextToken</b> from the previous response to continue listing data.',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      ListEventSubscriptionsMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'You can use this parameter to indicate the maximum number of items you want in the response. The default value is 10. The maximum value is 500.',
        }),
    )
    .exactOptional(),
})

export type ListEventSubscriptionsRequest = z.infer<typeof ListEventSubscriptionsRequestSchema>

export const ListExclusionsResponseSchema = z.object({
  exclusionArns: z.intersection(
    ListReturnedArnListSchema,
    z.any().meta({ description: "A list of exclusions' ARNs returned by the action." }),
  ),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'When a response is generated, if there is more data to be listed, this parameters is present in the response and contains the value to use for the nextToken parameter in a subsequent pagination request. If there is no more data to be listed, this parameter is set to null.',
        }),
    )
    .exactOptional(),
})

export type ListExclusionsResponse = z.infer<typeof ListExclusionsResponseSchema>

export const ListExclusionsRequestSchema = z.object({
  assessmentRunArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of the assessment run that generated the exclusions that you want to list.',
      }),
  ),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the ListExclusionsRequest action. Subsequent calls to the action fill nextToken in the request with the value of nextToken from the previous response to continue listing data.',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      ListMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'You can use this parameter to indicate the maximum number of items you want in the response. The default value is 100. The maximum value is 500.',
        }),
    )
    .exactOptional(),
})

export type ListExclusionsRequest = z.infer<typeof ListExclusionsRequestSchema>

export const ListFindingsResponseSchema = z
  .object({
    findingArns: z.intersection(
      ListReturnedArnListSchema,
      z
        .any()
        .meta({
          description: 'A list of ARNs that specifies the findings returned by the action.',
        }),
    ),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              ' When a response is generated, if there is more data to be listed, this parameter is present in the response and contains the value to use for the <b>nextToken</b> parameter in a subsequent pagination request. If there is no more data to be listed, this parameter is set to null.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        findingArns: [
          'arn:aws:inspector:us-west-2:123456789012:target/0-0kFIPusq/template/0-4r1V2mAw/run/0-MKkpXXPE/finding/0-HwPnsDm4',
          'arn:aws:inspector:us-west-2:123456789012:target/0-0kFIPusq/template/0-4r1V2mAw/run/0-v5D6fI3v/finding/0-tyvmqBLy',
        ],
        nextToken: '1',
      },
    ],
  })

export type ListFindingsResponse = z.infer<typeof ListFindingsResponseSchema>

export const AgentIdListSchema = z.array(AgentIdSchema).min(0).max(99)

export type AgentIdList = z.infer<typeof AgentIdListSchema>

export const AutoScalingGroupListSchema = z.array(AutoScalingGroupSchema).min(0).max(20)

export type AutoScalingGroupList = z.infer<typeof AutoScalingGroupListSchema>

export const RuleNameSchema = z.string().max(1000)

export type RuleName = z.infer<typeof RuleNameSchema>

export const RuleNameListSchema = z.array(RuleNameSchema).min(0).max(50)

export type RuleNameList = z.infer<typeof RuleNameListSchema>

export const SeverityListSchema = z.array(SeveritySchema).min(0).max(50)

export type SeverityList = z.infer<typeof SeverityListSchema>

export const FindingFilterSchema = z
  .object({
    agentIds: z
      .intersection(
        AgentIdListSchema,
        z
          .any()
          .meta({
            description:
              'For a record to match a filter, one of the values that is specified for this data type property must be the exact match of the value of the <b>agentId</b> property of the <a>Finding</a> data type.',
          }),
      )
      .exactOptional(),
    autoScalingGroups: z
      .intersection(
        AutoScalingGroupListSchema,
        z
          .any()
          .meta({
            description:
              'For a record to match a filter, one of the values that is specified for this data type property must be the exact match of the value of the <b>autoScalingGroup</b> property of the <a>Finding</a> data type.',
          }),
      )
      .exactOptional(),
    ruleNames: z
      .intersection(
        RuleNameListSchema,
        z
          .any()
          .meta({
            description:
              'For a record to match a filter, one of the values that is specified for this data type property must be the exact match of the value of the <b>ruleName</b> property of the <a>Finding</a> data type.',
          }),
      )
      .exactOptional(),
    severities: z
      .intersection(
        SeverityListSchema,
        z
          .any()
          .meta({
            description:
              'For a record to match a filter, one of the values that is specified for this data type property must be the exact match of the value of the <b>severity</b> property of the <a>Finding</a> data type.',
          }),
      )
      .exactOptional(),
    rulesPackageArns: z
      .intersection(
        FilterRulesPackageArnListSchema,
        z
          .any()
          .meta({
            description:
              'For a record to match a filter, one of the values that is specified for this data type property must be the exact match of the value of the <b>rulesPackageArn</b> property of the <a>Finding</a> data type.',
          }),
      )
      .exactOptional(),
    attributes: z
      .intersection(
        AttributeListSchema,
        z
          .any()
          .meta({
            description:
              'For a record to match a filter, the list of values that are specified for this data type property must be contained in the list of values of the <b>attributes</b> property of the <a>Finding</a> data type.',
          }),
      )
      .exactOptional(),
    userAttributes: z
      .intersection(
        AttributeListSchema,
        z
          .any()
          .meta({
            description:
              'For a record to match a filter, the value that is specified for this data type property must be contained in the list of values of the <b>userAttributes</b> property of the <a>Finding</a> data type.',
          }),
      )
      .exactOptional(),
    creationTimeRange: z
      .intersection(
        TimestampRangeSchema,
        z.any().meta({ description: 'The time range during which the finding is generated.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'This data type is used as a request parameter in the <a>ListFindings</a> action.',
  })

export type FindingFilter = z.infer<typeof FindingFilterSchema>

export const ListFindingsRequestSchema = z.object({
  assessmentRunArns: z
    .intersection(
      ListParentArnListSchema,
      z
        .any()
        .meta({
          description:
            'The ARNs of the assessment runs that generate the findings that you want to list.',
        }),
    )
    .exactOptional(),
  filter: z
    .intersection(
      FindingFilterSchema,
      z
        .any()
        .meta({
          description:
            "<p>You can use this parameter to specify a subset of data to be included in the action's response.</p> <p>For a record to match a filter, all specified filter attributes must match. When multiple values are specified for a filter attribute, any of the values can match.</p>",
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the <b>ListFindings</b> action. Subsequent calls to the action fill <b>nextToken</b> in the request with the value of <b>NextToken</b> from the previous response to continue listing data.',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      ListMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'You can use this parameter to indicate the maximum number of items you want in the response. The default value is 10. The maximum value is 500.',
        }),
    )
    .exactOptional(),
})

export type ListFindingsRequest = z.infer<typeof ListFindingsRequestSchema>

export const ListRulesPackagesResponseSchema = z
  .object({
    rulesPackageArns: z.intersection(
      ListReturnedArnListSchema,
      z
        .any()
        .meta({
          description: 'The list of ARNs that specifies the rules packages returned by the action.',
        }),
    ),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              ' When a response is generated, if there is more data to be listed, this parameter is present in the response and contains the value to use for the <b>nextToken</b> parameter in a subsequent pagination request. If there is no more data to be listed, this parameter is set to null.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        nextToken: '1',
        rulesPackageArns: [
          'arn:aws:inspector:us-west-2:758058086616:rulespackage/0-9hgA516p',
          'arn:aws:inspector:us-west-2:758058086616:rulespackage/0-H5hpSawc',
          'arn:aws:inspector:us-west-2:758058086616:rulespackage/0-JJOtZiqQ',
          'arn:aws:inspector:us-west-2:758058086616:rulespackage/0-vg5GGHSD',
        ],
      },
    ],
  })

export type ListRulesPackagesResponse = z.infer<typeof ListRulesPackagesResponseSchema>

export const ListRulesPackagesRequestSchema = z.object({
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the <b>ListRulesPackages</b> action. Subsequent calls to the action fill <b>nextToken</b> in the request with the value of <b>NextToken</b> from the previous response to continue listing data.',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      ListMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'You can use this parameter to indicate the maximum number of items you want in the response. The default value is 10. The maximum value is 500.',
        }),
    )
    .exactOptional(),
})

export type ListRulesPackagesRequest = z.infer<typeof ListRulesPackagesRequestSchema>

export const TagListSchema = z.array(TagSchema).min(0).max(10)

export type TagList = z.infer<typeof TagListSchema>

export const ListTagsForResourceResponseSchema = z
  .object({
    tags: z.intersection(
      TagListSchema,
      z.any().meta({ description: 'A collection of key and value pairs.' }),
    ),
  })
  .meta({ examples: [{ tags: [{ key: 'Name', value: 'Example' }] }] })

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const ListTagsForResourceRequestSchema = z.object({
  resourceArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description: 'The ARN that specifies the assessment template whose tags you want to list.',
      }),
  ),
})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const AgentVersionSchema = z.string().min(1).max(128)

export type AgentVersion = z.infer<typeof AgentVersionSchema>

export const OperatingSystemSchema = z.string().min(1).max(256)

export type OperatingSystem = z.infer<typeof OperatingSystemSchema>

export const KernelVersionSchema = z.string().min(1).max(128)

export type KernelVersion = z.infer<typeof KernelVersionSchema>

export const AgentPreviewSchema = z
  .object({
    hostname: z
      .intersection(
        HostnameSchema,
        z
          .any()
          .meta({
            description:
              'The hostname of the EC2 instance on which the Amazon Inspector Agent is installed.',
          }),
      )
      .exactOptional(),
    agentId: z.intersection(
      AgentIdSchema,
      z.any().meta({ description: 'The ID of the EC2 instance where the agent is installed.' }),
    ),
    autoScalingGroup: z
      .intersection(
        AutoScalingGroupSchema,
        z
          .any()
          .meta({
            description:
              'The Auto Scaling group for the EC2 instance where the agent is installed.',
          }),
      )
      .exactOptional(),
    agentHealth: z
      .intersection(
        AgentHealthSchema,
        z.any().meta({ description: 'The health status of the Amazon Inspector Agent.' }),
      )
      .exactOptional(),
    agentVersion: z
      .intersection(
        AgentVersionSchema,
        z.any().meta({ description: 'The version of the Amazon Inspector Agent.' }),
      )
      .exactOptional(),
    operatingSystem: z
      .intersection(
        OperatingSystemSchema,
        z
          .any()
          .meta({
            description:
              'The operating system running on the EC2 instance on which the Amazon Inspector Agent is installed.',
          }),
      )
      .exactOptional(),
    kernelVersion: z
      .intersection(
        KernelVersionSchema,
        z
          .any()
          .meta({
            description:
              'The kernel version of the operating system running on the EC2 instance on which the Amazon Inspector Agent is installed.',
          }),
      )
      .exactOptional(),
    ipv4Address: z
      .intersection(
        Ipv4AddressSchema,
        z
          .any()
          .meta({
            description:
              'The IP address of the EC2 instance on which the Amazon Inspector Agent is installed.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Used as a response element in the <a>PreviewAgents</a> action.' })

export type AgentPreview = z.infer<typeof AgentPreviewSchema>

export const AgentPreviewListSchema = z.array(AgentPreviewSchema).min(0).max(100)

export type AgentPreviewList = z.infer<typeof AgentPreviewListSchema>

export const PreviewAgentsResponseSchema = z
  .object({
    agentPreviews: z.intersection(
      AgentPreviewListSchema,
      z.any().meta({ description: 'The resulting list of agents.' }),
    ),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              ' When a response is generated, if there is more data to be listed, this parameter is present in the response and contains the value to use for the <b>nextToken</b> parameter in a subsequent pagination request. If there is no more data to be listed, this parameter is set to null.',
          }),
      )
      .exactOptional(),
  })
  .meta({ examples: [{ agentPreviews: [{ agentId: 'i-49113b93' }], nextToken: '1' }] })

export type PreviewAgentsResponse = z.infer<typeof PreviewAgentsResponseSchema>

export const PreviewAgentsMaxResultsSchema = z.int()

export type PreviewAgentsMaxResults = z.infer<typeof PreviewAgentsMaxResultsSchema>

export const PreviewAgentsRequestSchema = z.object({
  previewAgentsArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({ description: 'The ARN of the assessment target whose agents you want to preview.' }),
  ),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the <b>PreviewAgents</b> action. Subsequent calls to the action fill <b>nextToken</b> in the request with the value of <b>NextToken</b> from the previous response to continue listing data.',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      PreviewAgentsMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'You can use this parameter to indicate the maximum number of items you want in the response. The default value is 10. The maximum value is 500.',
        }),
    )
    .exactOptional(),
})

export type PreviewAgentsRequest = z.infer<typeof PreviewAgentsRequestSchema>

export const RegisterCrossAccountAccessRoleRequestSchema = z.object({
  roleArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of the IAM role that grants Amazon Inspector access to AWS Services needed to perform security assessments. ',
      }),
  ),
})

export type RegisterCrossAccountAccessRoleRequest = z.infer<
  typeof RegisterCrossAccountAccessRoleRequestSchema
>

export const RemoveAttributesFromFindingsResponseSchema = z
  .object({
    failedItems: z.intersection(
      FailedItemsSchema,
      z
        .any()
        .meta({
          description:
            'Attributes details that cannot be described. An error code is provided for each failed item.',
        }),
    ),
  })
  .meta({ examples: [{ failedItems: {} }] })

export type RemoveAttributesFromFindingsResponse = z.infer<
  typeof RemoveAttributesFromFindingsResponseSchema
>

export const UserAttributeKeyListSchema = z.array(AttributeKeySchema).min(0).max(10)

export type UserAttributeKeyList = z.infer<typeof UserAttributeKeyListSchema>

export const RemoveAttributesFromFindingsRequestSchema = z.object({
  findingArns: z.intersection(
    AddRemoveAttributesFindingArnListSchema,
    z
      .any()
      .meta({
        description: 'The ARNs that specify the findings that you want to remove attributes from.',
      }),
  ),
  attributeKeys: z.intersection(
    UserAttributeKeyListSchema,
    z
      .any()
      .meta({
        description: 'The array of attribute keys that you want to remove from specified findings.',
      }),
  ),
})

export type RemoveAttributesFromFindingsRequest = z.infer<
  typeof RemoveAttributesFromFindingsRequestSchema
>

export const SetTagsForResourceRequestSchema = z.object({
  resourceArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({ description: 'The ARN of the assessment template that you want to set tags to.' }),
  ),
  tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'A collection of key and value pairs that you want to set to the assessment template.',
        }),
    )
    .exactOptional(),
})

export type SetTagsForResourceRequest = z.infer<typeof SetTagsForResourceRequestSchema>

export const StartAssessmentRunResponseSchema = z
  .object({
    assessmentRunArn: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'The ARN of the assessment run that has been started.' }),
    ),
  })
  .meta({
    examples: [
      {
        assessmentRunArn:
          'arn:aws:inspector:us-west-2:123456789012:target/0-nvgVhaxX/template/0-it5r2S4T/run/0-jOoroxyY',
      },
    ],
  })

export type StartAssessmentRunResponse = z.infer<typeof StartAssessmentRunResponseSchema>

export const StartAssessmentRunRequestSchema = z.object({
  assessmentTemplateArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of the assessment template of the assessment run that you want to start.',
      }),
  ),
  assessmentRunName: z
    .intersection(
      AssessmentRunNameSchema,
      z
        .any()
        .meta({
          description:
            'You can specify the name for the assessment run. The name must be unique for the assessment template whose ARN is used to start the assessment run.',
        }),
    )
    .exactOptional(),
})

export type StartAssessmentRunRequest = z.infer<typeof StartAssessmentRunRequestSchema>

export const AgentsAlreadyRunningAssessmentExceptionSchema = z.any()

export type AgentsAlreadyRunningAssessmentException = z.infer<
  typeof AgentsAlreadyRunningAssessmentExceptionSchema
>

export const StopActionSchema = z.enum(['START_EVALUATION', 'SKIP_EVALUATION'])

export type StopAction = z.infer<typeof StopActionSchema>

export const StopAssessmentRunRequestSchema = z.object({
  assessmentRunArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The ARN of the assessment run that you want to stop.' }),
  ),
  stopAction: z
    .intersection(
      StopActionSchema,
      z
        .any()
        .meta({
          description:
            'An input option that can be set to either START_EVALUATION or SKIP_EVALUATION. START_EVALUATION (the default value), stops the AWS agent from collecting data and begins the results evaluation and the findings generation process. SKIP_EVALUATION cancels the assessment run immediately, after which no findings are generated.',
        }),
    )
    .exactOptional(),
})

export type StopAssessmentRunRequest = z.infer<typeof StopAssessmentRunRequestSchema>

export const SubscribeToEventRequestSchema = z.object({
  resourceArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of the assessment template that is used during the event for which you want to receive SNS notifications.',
      }),
  ),
  event: z.intersection(
    InspectorEventSchema,
    z.any().meta({ description: 'The event for which you want to receive SNS notifications.' }),
  ),
  topicArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({ description: 'The ARN of the SNS topic to which the SNS notifications are sent.' }),
  ),
})

export type SubscribeToEventRequest = z.infer<typeof SubscribeToEventRequestSchema>

export const UnsubscribeFromEventRequestSchema = z.object({
  resourceArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of the assessment template that is used during the event for which you want to stop receiving SNS notifications.',
      }),
  ),
  event: z.intersection(
    InspectorEventSchema,
    z
      .any()
      .meta({ description: 'The event for which you want to stop receiving SNS notifications.' }),
  ),
  topicArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The ARN of the SNS topic to which SNS notifications are sent.' }),
  ),
})

export type UnsubscribeFromEventRequest = z.infer<typeof UnsubscribeFromEventRequestSchema>

export const UpdateAssessmentTargetRequestSchema = z.object({
  assessmentTargetArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The ARN of the assessment target that you want to update.' }),
  ),
  assessmentTargetName: z.intersection(
    AssessmentTargetNameSchema,
    z.any().meta({ description: 'The name of the assessment target that you want to update.' }),
  ),
  resourceGroupArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the resource group that is used to specify the new resource group to associate with the assessment target.',
        }),
    )
    .exactOptional(),
})

export type UpdateAssessmentTargetRequest = z.infer<typeof UpdateAssessmentTargetRequestSchema>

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

export const postXAmzTargetInspectorServiceAddAttributesToFindingsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('InspectorService.AddAttributesToFindings'),
  }),
  json: AddAttributesToFindingsRequestSchema,
  response: AddAttributesToFindingsResponseSchema,
})

export const postXAmzTargetInspectorServiceCreateAssessmentTargetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('InspectorService.CreateAssessmentTarget'),
  }),
  json: CreateAssessmentTargetRequestSchema,
  response: CreateAssessmentTargetResponseSchema,
})

export const postXAmzTargetInspectorServiceCreateAssessmentTemplateHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('InspectorService.CreateAssessmentTemplate'),
  }),
  json: CreateAssessmentTemplateRequestSchema,
  response: CreateAssessmentTemplateResponseSchema,
})

export const postXAmzTargetInspectorServiceCreateExclusionsPreviewHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('InspectorService.CreateExclusionsPreview'),
  }),
  json: CreateExclusionsPreviewRequestSchema,
  response: CreateExclusionsPreviewResponseSchema,
})

export const postXAmzTargetInspectorServiceCreateResourceGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('InspectorService.CreateResourceGroup'),
  }),
  json: CreateResourceGroupRequestSchema,
  response: CreateResourceGroupResponseSchema,
})

export const postXAmzTargetInspectorServiceDeleteAssessmentRunHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('InspectorService.DeleteAssessmentRun'),
  }),
  json: DeleteAssessmentRunRequestSchema,
})

export const postXAmzTargetInspectorServiceDeleteAssessmentTargetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('InspectorService.DeleteAssessmentTarget'),
  }),
  json: DeleteAssessmentTargetRequestSchema,
})

export const postXAmzTargetInspectorServiceDeleteAssessmentTemplateHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('InspectorService.DeleteAssessmentTemplate'),
  }),
  json: DeleteAssessmentTemplateRequestSchema,
})

export const postXAmzTargetInspectorServiceDescribeAssessmentRunsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('InspectorService.DescribeAssessmentRuns'),
  }),
  json: DescribeAssessmentRunsRequestSchema,
  response: DescribeAssessmentRunsResponseSchema,
})

export const postXAmzTargetInspectorServiceDescribeAssessmentTargetsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('InspectorService.DescribeAssessmentTargets'),
  }),
  json: DescribeAssessmentTargetsRequestSchema,
  response: DescribeAssessmentTargetsResponseSchema,
})

export const postXAmzTargetInspectorServiceDescribeAssessmentTemplatesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('InspectorService.DescribeAssessmentTemplates'),
  }),
  json: DescribeAssessmentTemplatesRequestSchema,
  response: DescribeAssessmentTemplatesResponseSchema,
})

export const postXAmzTargetInspectorServiceDescribeCrossAccountAccessRoleHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('InspectorService.DescribeCrossAccountAccessRole'),
  }),
  response: DescribeCrossAccountAccessRoleResponseSchema,
})

export const postXAmzTargetInspectorServiceDescribeExclusionsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('InspectorService.DescribeExclusions'),
  }),
  json: DescribeExclusionsRequestSchema,
  response: DescribeExclusionsResponseSchema,
})

export const postXAmzTargetInspectorServiceDescribeFindingsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('InspectorService.DescribeFindings'),
  }),
  json: DescribeFindingsRequestSchema,
  response: DescribeFindingsResponseSchema,
})

export const postXAmzTargetInspectorServiceDescribeResourceGroupsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('InspectorService.DescribeResourceGroups'),
  }),
  json: DescribeResourceGroupsRequestSchema,
  response: DescribeResourceGroupsResponseSchema,
})

export const postXAmzTargetInspectorServiceDescribeRulesPackagesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('InspectorService.DescribeRulesPackages'),
  }),
  json: DescribeRulesPackagesRequestSchema,
  response: DescribeRulesPackagesResponseSchema,
})

export const postXAmzTargetInspectorServiceGetAssessmentReportHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('InspectorService.GetAssessmentReport'),
  }),
  json: GetAssessmentReportRequestSchema,
  response: GetAssessmentReportResponseSchema,
})

export const postXAmzTargetInspectorServiceGetExclusionsPreviewHandler = defineHandler({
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
    'x-amz-target': z.literal('InspectorService.GetExclusionsPreview'),
  }),
  json: GetExclusionsPreviewRequestSchema,
  response: GetExclusionsPreviewResponseSchema,
})

export const postXAmzTargetInspectorServiceGetTelemetryMetadataHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('InspectorService.GetTelemetryMetadata'),
  }),
  json: GetTelemetryMetadataRequestSchema,
  response: GetTelemetryMetadataResponseSchema,
})

export const postXAmzTargetInspectorServiceListAssessmentRunAgentsHandler = defineHandler({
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
    'x-amz-target': z.literal('InspectorService.ListAssessmentRunAgents'),
  }),
  json: ListAssessmentRunAgentsRequestSchema,
  response: ListAssessmentRunAgentsResponseSchema,
})

export const postXAmzTargetInspectorServiceListAssessmentRunsHandler = defineHandler({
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
    'x-amz-target': z.literal('InspectorService.ListAssessmentRuns'),
  }),
  json: ListAssessmentRunsRequestSchema,
  response: ListAssessmentRunsResponseSchema,
})

export const postXAmzTargetInspectorServiceListAssessmentTargetsHandler = defineHandler({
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
    'x-amz-target': z.literal('InspectorService.ListAssessmentTargets'),
  }),
  json: ListAssessmentTargetsRequestSchema,
  response: ListAssessmentTargetsResponseSchema,
})

export const postXAmzTargetInspectorServiceListAssessmentTemplatesHandler = defineHandler({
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
    'x-amz-target': z.literal('InspectorService.ListAssessmentTemplates'),
  }),
  json: ListAssessmentTemplatesRequestSchema,
  response: ListAssessmentTemplatesResponseSchema,
})

export const postXAmzTargetInspectorServiceListEventSubscriptionsHandler = defineHandler({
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
    'x-amz-target': z.literal('InspectorService.ListEventSubscriptions'),
  }),
  json: ListEventSubscriptionsRequestSchema,
  response: ListEventSubscriptionsResponseSchema,
})

export const postXAmzTargetInspectorServiceListExclusionsHandler = defineHandler({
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
    'x-amz-target': z.literal('InspectorService.ListExclusions'),
  }),
  json: ListExclusionsRequestSchema,
  response: ListExclusionsResponseSchema,
})

export const postXAmzTargetInspectorServiceListFindingsHandler = defineHandler({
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
    'x-amz-target': z.literal('InspectorService.ListFindings'),
  }),
  json: ListFindingsRequestSchema,
  response: ListFindingsResponseSchema,
})

export const postXAmzTargetInspectorServiceListRulesPackagesHandler = defineHandler({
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
    'x-amz-target': z.literal('InspectorService.ListRulesPackages'),
  }),
  json: ListRulesPackagesRequestSchema,
  response: ListRulesPackagesResponseSchema,
})

export const postXAmzTargetInspectorServiceListTagsForResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('InspectorService.ListTagsForResource'),
  }),
  json: ListTagsForResourceRequestSchema,
  response: ListTagsForResourceResponseSchema,
})

export const postXAmzTargetInspectorServicePreviewAgentsHandler = defineHandler({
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
    'x-amz-target': z.literal('InspectorService.PreviewAgents'),
  }),
  json: PreviewAgentsRequestSchema,
  response: PreviewAgentsResponseSchema,
})

export const postXAmzTargetInspectorServiceRegisterCrossAccountAccessRoleHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('InspectorService.RegisterCrossAccountAccessRole'),
  }),
  json: RegisterCrossAccountAccessRoleRequestSchema,
})

export const postXAmzTargetInspectorServiceRemoveAttributesFromFindingsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('InspectorService.RemoveAttributesFromFindings'),
  }),
  json: RemoveAttributesFromFindingsRequestSchema,
  response: RemoveAttributesFromFindingsResponseSchema,
})

export const postXAmzTargetInspectorServiceSetTagsForResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('InspectorService.SetTagsForResource'),
  }),
  json: SetTagsForResourceRequestSchema,
})

export const postXAmzTargetInspectorServiceStartAssessmentRunHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('InspectorService.StartAssessmentRun'),
  }),
  json: StartAssessmentRunRequestSchema,
  response: StartAssessmentRunResponseSchema,
})

export const postXAmzTargetInspectorServiceStopAssessmentRunHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('InspectorService.StopAssessmentRun'),
  }),
  json: StopAssessmentRunRequestSchema,
})

export const postXAmzTargetInspectorServiceSubscribeToEventHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('InspectorService.SubscribeToEvent'),
  }),
  json: SubscribeToEventRequestSchema,
})

export const postXAmzTargetInspectorServiceUnsubscribeFromEventHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('InspectorService.UnsubscribeFromEvent'),
  }),
  json: UnsubscribeFromEventRequestSchema,
})

export const postXAmzTargetInspectorServiceUpdateAssessmentTargetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('InspectorService.UpdateAssessmentTarget'),
  }),
  json: UpdateAssessmentTargetRequestSchema,
})
