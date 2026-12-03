import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const FailedItemErrorCodeSchema = v.picklist([
  'INVALID_ARN',
  'DUPLICATE_ARN',
  'ITEM_DOES_NOT_EXIST',
  'ACCESS_DENIED',
  'LIMIT_EXCEEDED',
  'INTERNAL_ERROR',
])

export type FailedItemErrorCode = v.InferOutput<typeof FailedItemErrorCodeSchema>

export const BoolSchema = v.boolean()

export type Bool = v.InferOutput<typeof BoolSchema>

export const FailedItemDetailsSchema = v.pipe(
  v.object({
    failureCode: v.intersect([
      FailedItemErrorCodeSchema,
      v.pipe(v.any(), v.description('The status code of a failed item.')),
    ]),
    retryable: v.intersect([
      BoolSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates whether you can immediately retry a request for this item for a specified resource.',
        ),
      ),
    ]),
  }),
  v.description('Includes details about the failed items.'),
)

export type FailedItemDetails = v.InferOutput<typeof FailedItemDetailsSchema>

export const FailedItemsSchema = v.record(v.string(), FailedItemDetailsSchema)

export type FailedItems = v.InferOutput<typeof FailedItemsSchema>

export const AddAttributesToFindingsResponseSchema = v.pipe(
  v.object({
    failedItems: v.intersect([
      FailedItemsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Attribute details that cannot be described. An error code is provided for each failed item.',
        ),
      ),
    ]),
  }),
  v.metadata({ examples: [{ failedItems: {} }] }),
)

export type AddAttributesToFindingsResponse = v.InferOutput<
  typeof AddAttributesToFindingsResponseSchema
>

export const ArnSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300))

export type Arn = v.InferOutput<typeof ArnSchema>

export const AddRemoveAttributesFindingArnListSchema = v.pipe(
  v.array(ArnSchema),
  v.minLength(1),
  v.maxLength(10),
)

export type AddRemoveAttributesFindingArnList = v.InferOutput<
  typeof AddRemoveAttributesFindingArnListSchema
>

export const AttributeKeySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type AttributeKey = v.InferOutput<typeof AttributeKeySchema>

export const AttributeValueSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type AttributeValue = v.InferOutput<typeof AttributeValueSchema>

export const AttributeSchema = v.pipe(
  v.object({
    key: v.intersect([AttributeKeySchema, v.pipe(v.any(), v.description('The attribute key.'))]),
    value: v.optional(
      v.intersect([
        AttributeValueSchema,
        v.pipe(v.any(), v.description('The value assigned to the attribute key.')),
      ]),
    ),
  }),
  v.description(
    'This data type is used as a request parameter in the <a>AddAttributesToFindings</a> and <a>CreateAssessmentTemplate</a> actions.',
  ),
)

export type Attribute = v.InferOutput<typeof AttributeSchema>

export const UserAttributeListSchema = v.pipe(
  v.array(AttributeSchema),
  v.minLength(0),
  v.maxLength(10),
)

export type UserAttributeList = v.InferOutput<typeof UserAttributeListSchema>

export const AddAttributesToFindingsRequestSchema = v.object({
  findingArns: v.intersect([
    AddRemoveAttributesFindingArnListSchema,
    v.pipe(
      v.any(),
      v.description('The ARNs that specify the findings that you want to assign attributes to.'),
    ),
  ]),
  attributes: v.intersect([
    UserAttributeListSchema,
    v.pipe(
      v.any(),
      v.description('The array of attributes that you want to assign to specified findings.'),
    ),
  ]),
})

export type AddAttributesToFindingsRequest = v.InferOutput<
  typeof AddAttributesToFindingsRequestSchema
>

export const InternalExceptionSchema = v.any()

export type InternalException = v.InferOutput<typeof InternalExceptionSchema>

export const InvalidInputExceptionSchema = v.any()

export type InvalidInputException = v.InferOutput<typeof InvalidInputExceptionSchema>

export const AccessDeniedExceptionSchema = v.any()

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const NoSuchEntityExceptionSchema = v.any()

export type NoSuchEntityException = v.InferOutput<typeof NoSuchEntityExceptionSchema>

export const ServiceTemporarilyUnavailableExceptionSchema = v.any()

export type ServiceTemporarilyUnavailableException = v.InferOutput<
  typeof ServiceTemporarilyUnavailableExceptionSchema
>

export const CreateAssessmentTargetResponseSchema = v.pipe(
  v.object({
    assessmentTargetArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The ARN that specifies the assessment target that is created.'),
      ),
    ]),
  }),
  v.metadata({
    examples: [
      { assessmentTargetArn: 'arn:aws:inspector:us-west-2:123456789012:target/0-nvgVhaxX' },
    ],
  }),
)

export type CreateAssessmentTargetResponse = v.InferOutput<
  typeof CreateAssessmentTargetResponseSchema
>

export const AssessmentTargetNameSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(140),
)

export type AssessmentTargetName = v.InferOutput<typeof AssessmentTargetNameSchema>

export const CreateAssessmentTargetRequestSchema = v.object({
  assessmentTargetName: v.intersect([
    AssessmentTargetNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The user-defined name that identifies the assessment target that you want to create. The name must be unique within the AWS account.',
      ),
    ),
  ]),
  resourceGroupArn: v.optional(
    v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN that specifies the resource group that is used to create the assessment target. If resourceGroupArn is not specified, all EC2 instances in the current AWS account and region are included in the assessment target.',
        ),
      ),
    ]),
  ),
})

export type CreateAssessmentTargetRequest = v.InferOutput<
  typeof CreateAssessmentTargetRequestSchema
>

export const LimitExceededExceptionSchema = v.any()

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const InvalidCrossAccountRoleExceptionSchema = v.any()

export type InvalidCrossAccountRoleException = v.InferOutput<
  typeof InvalidCrossAccountRoleExceptionSchema
>

export const CreateAssessmentTemplateResponseSchema = v.pipe(
  v.object({
    assessmentTemplateArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The ARN that specifies the assessment template that is created.'),
      ),
    ]),
  }),
  v.metadata({
    examples: [
      {
        assessmentTemplateArn:
          'arn:aws:inspector:us-west-2:123456789012:target/0-nvgVhaxX/template/0-it5r2S4T',
      },
    ],
  }),
)

export type CreateAssessmentTemplateResponse = v.InferOutput<
  typeof CreateAssessmentTemplateResponseSchema
>

export const AssessmentTemplateNameSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(140),
)

export type AssessmentTemplateName = v.InferOutput<typeof AssessmentTemplateNameSchema>

export const AssessmentRunDurationSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(180),
  v.maxValue(86400),
)

export type AssessmentRunDuration = v.InferOutput<typeof AssessmentRunDurationSchema>

export const AssessmentTemplateRulesPackageArnListSchema = v.pipe(
  v.array(ArnSchema),
  v.minLength(0),
  v.maxLength(50),
)

export type AssessmentTemplateRulesPackageArnList = v.InferOutput<
  typeof AssessmentTemplateRulesPackageArnListSchema
>

export const CreateAssessmentTemplateRequestSchema = v.object({
  assessmentTargetArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN that specifies the assessment target for which you want to create the assessment template.',
      ),
    ),
  ]),
  assessmentTemplateName: v.intersect([
    AssessmentTemplateNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The user-defined name that identifies the assessment template that you want to create. You can create several assessment templates for an assessment target. The names of the assessment templates that correspond to a particular assessment target must be unique.',
      ),
    ),
  ]),
  durationInSeconds: v.intersect([
    AssessmentRunDurationSchema,
    v.pipe(v.any(), v.description('The duration of the assessment run in seconds.')),
  ]),
  rulesPackageArns: v.intersect([
    AssessmentTemplateRulesPackageArnListSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARNs that specify the rules packages that you want to attach to the assessment template.',
      ),
    ),
  ]),
  userAttributesForFindings: v.optional(
    v.intersect([
      UserAttributeListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The user-defined attributes that are assigned to every finding that is generated by the assessment run that uses this assessment template. An attribute is a key and value pair (an <a>Attribute</a> object). Within an assessment template, each key must be unique.',
        ),
      ),
    ]),
  ),
})

export type CreateAssessmentTemplateRequest = v.InferOutput<
  typeof CreateAssessmentTemplateRequestSchema
>

export const UUIDSchema = v.pipe(
  v.string(),
  v.regex(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/),
)

export type UUID = v.InferOutput<typeof UUIDSchema>

export const CreateExclusionsPreviewResponseSchema = v.object({
  previewToken: v.intersect([
    UUIDSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifies the unique identifier of the requested exclusions preview. You can use the unique identifier to retrieve the exclusions preview when running the GetExclusionsPreview API.',
      ),
    ),
  ]),
})

export type CreateExclusionsPreviewResponse = v.InferOutput<
  typeof CreateExclusionsPreviewResponseSchema
>

export const CreateExclusionsPreviewRequestSchema = v.object({
  assessmentTemplateArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN that specifies the assessment template for which you want to create an exclusions preview.',
      ),
    ),
  ]),
})

export type CreateExclusionsPreviewRequest = v.InferOutput<
  typeof CreateExclusionsPreviewRequestSchema
>

export const PreviewGenerationInProgressExceptionSchema = v.any()

export type PreviewGenerationInProgressException = v.InferOutput<
  typeof PreviewGenerationInProgressExceptionSchema
>

export const CreateResourceGroupResponseSchema = v.pipe(
  v.object({
    resourceGroupArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN that specifies the resource group that is created.')),
    ]),
  }),
  v.metadata({
    examples: [
      { resourceGroupArn: 'arn:aws:inspector:us-west-2:123456789012:resourcegroup/0-AB6DMKnv' },
    ],
  }),
)

export type CreateResourceGroupResponse = v.InferOutput<typeof CreateResourceGroupResponseSchema>

export const TagKeySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const ResourceGroupTagSchema = v.pipe(
  v.object({
    key: v.intersect([TagKeySchema, v.pipe(v.any(), v.description('A tag key.'))]),
    value: v.optional(
      v.intersect([
        TagValueSchema,
        v.pipe(v.any(), v.description('The value assigned to a tag key.')),
      ]),
    ),
  }),
  v.description(
    'This data type is used as one of the elements of the <a>ResourceGroup</a> data type.',
  ),
)

export type ResourceGroupTag = v.InferOutput<typeof ResourceGroupTagSchema>

export const ResourceGroupTagsSchema = v.pipe(
  v.array(ResourceGroupTagSchema),
  v.minLength(1),
  v.maxLength(10),
)

export type ResourceGroupTags = v.InferOutput<typeof ResourceGroupTagsSchema>

export const CreateResourceGroupRequestSchema = v.object({
  resourceGroupTags: v.intersect([
    ResourceGroupTagsSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>A collection of keys and an array of possible values, \'[{"key":"key1","values":["Value1","Value2"]},{"key":"Key2","values":["Value3"]}]\'.</p> <p>For example,\'[{"key":"Name","values":["TestEC2Instance"]}]\'.</p>',
      ),
    ),
  ]),
})

export type CreateResourceGroupRequest = v.InferOutput<typeof CreateResourceGroupRequestSchema>

export const DeleteAssessmentRunRequestSchema = v.object({
  assessmentRunArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description('The ARN that specifies the assessment run that you want to delete.'),
    ),
  ]),
})

export type DeleteAssessmentRunRequest = v.InferOutput<typeof DeleteAssessmentRunRequestSchema>

export const AssessmentRunInProgressExceptionSchema = v.any()

export type AssessmentRunInProgressException = v.InferOutput<
  typeof AssessmentRunInProgressExceptionSchema
>

export const DeleteAssessmentTargetRequestSchema = v.object({
  assessmentTargetArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description('The ARN that specifies the assessment target that you want to delete.'),
    ),
  ]),
})

export type DeleteAssessmentTargetRequest = v.InferOutput<
  typeof DeleteAssessmentTargetRequestSchema
>

export const DeleteAssessmentTemplateRequestSchema = v.object({
  assessmentTemplateArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description('The ARN that specifies the assessment template that you want to delete.'),
    ),
  ]),
})

export type DeleteAssessmentTemplateRequest = v.InferOutput<
  typeof DeleteAssessmentTemplateRequestSchema
>

export const AssessmentRunNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140))

export type AssessmentRunName = v.InferOutput<typeof AssessmentRunNameSchema>

export const AssessmentRunStateSchema = v.picklist([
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

export type AssessmentRunState = v.InferOutput<typeof AssessmentRunStateSchema>

export const AssessmentRulesPackageArnListSchema = v.pipe(
  v.array(ArnSchema),
  v.minLength(1),
  v.maxLength(50),
)

export type AssessmentRulesPackageArnList = v.InferOutput<
  typeof AssessmentRulesPackageArnListSchema
>

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const AssessmentRunStateChangeSchema = v.pipe(
  v.object({
    stateChangedAt: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The last time the assessment run state changed.')),
    ]),
    state: v.intersect([
      AssessmentRunStateSchema,
      v.pipe(v.any(), v.description('The assessment run state.')),
    ]),
  }),
  v.description('Used as one of the elements of the <a>AssessmentRun</a> data type.'),
)

export type AssessmentRunStateChange = v.InferOutput<typeof AssessmentRunStateChangeSchema>

export const AssessmentRunStateChangeListSchema = v.pipe(
  v.array(AssessmentRunStateChangeSchema),
  v.minLength(0),
  v.maxLength(50),
)

export type AssessmentRunStateChangeList = v.InferOutput<typeof AssessmentRunStateChangeListSchema>

export const InspectorEventSchema = v.picklist([
  'ASSESSMENT_RUN_STARTED',
  'ASSESSMENT_RUN_COMPLETED',
  'ASSESSMENT_RUN_STATE_CHANGED',
  'FINDING_REPORTED',
  'OTHER',
])

export type InspectorEvent = v.InferOutput<typeof InspectorEventSchema>

export const MessageSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000))

export type Message = v.InferOutput<typeof MessageSchema>

export const AssessmentRunNotificationSnsStatusCodeSchema = v.picklist([
  'SUCCESS',
  'TOPIC_DOES_NOT_EXIST',
  'ACCESS_DENIED',
  'INTERNAL_ERROR',
])

export type AssessmentRunNotificationSnsStatusCode = v.InferOutput<
  typeof AssessmentRunNotificationSnsStatusCodeSchema
>

export const AssessmentRunNotificationSchema = v.pipe(
  v.object({
    date: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The date of the notification.')),
    ]),
    event: v.intersect([
      InspectorEventSchema,
      v.pipe(v.any(), v.description('The event for which a notification is sent.')),
    ]),
    message: v.optional(
      v.intersect([
        MessageSchema,
        v.pipe(v.any(), v.description('The message included in the notification.')),
      ]),
    ),
    error: v.intersect([
      BoolSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Boolean value that specifies whether the notification represents an error.',
        ),
      ),
    ]),
    snsTopicArn: v.optional(
      v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The SNS topic to which the SNS notification is sent.')),
      ]),
    ),
    snsPublishStatusCode: v.optional(
      v.intersect([
        AssessmentRunNotificationSnsStatusCodeSchema,
        v.pipe(v.any(), v.description('The status code of the SNS notification.')),
      ]),
    ),
  }),
  v.description('Used as one of the elements of the <a>AssessmentRun</a> data type.'),
)

export type AssessmentRunNotification = v.InferOutput<typeof AssessmentRunNotificationSchema>

export const AssessmentRunNotificationListSchema = v.pipe(
  v.array(AssessmentRunNotificationSchema),
  v.minLength(0),
  v.maxLength(50),
)

export type AssessmentRunNotificationList = v.InferOutput<
  typeof AssessmentRunNotificationListSchema
>

export const FindingCountSchema = v.pipe(v.number(), v.integer())

export type FindingCount = v.InferOutput<typeof FindingCountSchema>

export const AssessmentRunFindingCountsSchema = v.record(v.string(), FindingCountSchema)

export type AssessmentRunFindingCounts = v.InferOutput<typeof AssessmentRunFindingCountsSchema>

export const AssessmentRunSchema = v.pipe(
  v.object({
    arn: v.intersect([ArnSchema, v.pipe(v.any(), v.description('The ARN of the assessment run.'))]),
    name: v.intersect([
      AssessmentRunNameSchema,
      v.pipe(v.any(), v.description('The auto-generated name for the assessment run.')),
    ]),
    assessmentTemplateArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the assessment template that is associated with the assessment run.',
        ),
      ),
    ]),
    state: v.intersect([
      AssessmentRunStateSchema,
      v.pipe(v.any(), v.description('The state of the assessment run.')),
    ]),
    durationInSeconds: v.intersect([
      AssessmentRunDurationSchema,
      v.pipe(v.any(), v.description('The duration of the assessment run.')),
    ]),
    rulesPackageArns: v.intersect([
      AssessmentRulesPackageArnListSchema,
      v.pipe(v.any(), v.description('The rules packages selected for the assessment run.')),
    ]),
    userAttributesForFindings: v.intersect([
      UserAttributeListSchema,
      v.pipe(
        v.any(),
        v.description('The user-defined attributes that are assigned to every generated finding.'),
      ),
    ]),
    createdAt: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The time when <a>StartAssessmentRun</a> was called.')),
    ]),
    startedAt: v.optional(
      v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time when <a>StartAssessmentRun</a> was called.')),
      ]),
    ),
    completedAt: v.optional(
      v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The assessment run completion time that corresponds to the rules packages evaluation completion time or failure.',
          ),
        ),
      ]),
    ),
    stateChangedAt: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description("The last time when the assessment run's state changed.")),
    ]),
    dataCollected: v.intersect([
      BoolSchema,
      v.pipe(
        v.any(),
        v.description(
          'A Boolean value (true or false) that specifies whether the process of collecting data from the agents is completed.',
        ),
      ),
    ]),
    stateChanges: v.intersect([
      AssessmentRunStateChangeListSchema,
      v.pipe(v.any(), v.description('A list of the assessment run state changes.')),
    ]),
    notifications: v.intersect([
      AssessmentRunNotificationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of notifications for the event subscriptions. A notification about a particular generated finding is added to this list only once.',
        ),
      ),
    ]),
    findingCounts: v.intersect([
      AssessmentRunFindingCountsSchema,
      v.pipe(v.any(), v.description('Provides a total count of generated findings per severity.')),
    ]),
  }),
  v.description(
    '<p>A snapshot of an Amazon Inspector assessment run that contains the findings of the assessment run .</p> <p>Used as the response element in the <a>DescribeAssessmentRuns</a> action.</p>',
  ),
)

export type AssessmentRun = v.InferOutput<typeof AssessmentRunSchema>

export const AssessmentRunListSchema = v.pipe(
  v.array(AssessmentRunSchema),
  v.minLength(0),
  v.maxLength(10),
)

export type AssessmentRunList = v.InferOutput<typeof AssessmentRunListSchema>

export const DescribeAssessmentRunsResponseSchema = v.pipe(
  v.object({
    assessmentRuns: v.intersect([
      AssessmentRunListSchema,
      v.pipe(v.any(), v.description('Information about the assessment run.')),
    ]),
    failedItems: v.intersect([
      FailedItemsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Assessment run details that cannot be described. An error code is provided for each failed item.',
        ),
      ),
    ]),
  }),
  v.metadata({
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
  }),
)

export type DescribeAssessmentRunsResponse = v.InferOutput<
  typeof DescribeAssessmentRunsResponseSchema
>

export const BatchDescribeArnListSchema = v.pipe(
  v.array(ArnSchema),
  v.minLength(1),
  v.maxLength(10),
)

export type BatchDescribeArnList = v.InferOutput<typeof BatchDescribeArnListSchema>

export const DescribeAssessmentRunsRequestSchema = v.object({
  assessmentRunArns: v.intersect([
    BatchDescribeArnListSchema,
    v.pipe(
      v.any(),
      v.description('The ARN that specifies the assessment run that you want to describe.'),
    ),
  ]),
})

export type DescribeAssessmentRunsRequest = v.InferOutput<
  typeof DescribeAssessmentRunsRequestSchema
>

export const AssessmentTargetSchema = v.pipe(
  v.object({
    arn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The ARN that specifies the Amazon Inspector assessment target.'),
      ),
    ]),
    name: v.intersect([
      AssessmentTargetNameSchema,
      v.pipe(v.any(), v.description('The name of the Amazon Inspector assessment target.')),
    ]),
    resourceGroupArn: v.optional(
      v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN that specifies the resource group that is associated with the assessment target.',
          ),
        ),
      ]),
    ),
    createdAt: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The time at which the assessment target is created.')),
    ]),
    updatedAt: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The time at which <a>UpdateAssessmentTarget</a> is called.')),
    ]),
  }),
  v.description(
    'Contains information about an Amazon Inspector application. This data type is used as the response element in the <a>DescribeAssessmentTargets</a> action.',
  ),
)

export type AssessmentTarget = v.InferOutput<typeof AssessmentTargetSchema>

export const AssessmentTargetListSchema = v.pipe(
  v.array(AssessmentTargetSchema),
  v.minLength(0),
  v.maxLength(10),
)

export type AssessmentTargetList = v.InferOutput<typeof AssessmentTargetListSchema>

export const DescribeAssessmentTargetsResponseSchema = v.pipe(
  v.object({
    assessmentTargets: v.intersect([
      AssessmentTargetListSchema,
      v.pipe(v.any(), v.description('Information about the assessment targets.')),
    ]),
    failedItems: v.intersect([
      FailedItemsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Assessment target details that cannot be described. An error code is provided for each failed item.',
        ),
      ),
    ]),
  }),
  v.metadata({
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
  }),
)

export type DescribeAssessmentTargetsResponse = v.InferOutput<
  typeof DescribeAssessmentTargetsResponseSchema
>

export const DescribeAssessmentTargetsRequestSchema = v.object({
  assessmentTargetArns: v.intersect([
    BatchDescribeArnListSchema,
    v.pipe(
      v.any(),
      v.description('The ARNs that specifies the assessment targets that you want to describe.'),
    ),
  ]),
})

export type DescribeAssessmentTargetsRequest = v.InferOutput<
  typeof DescribeAssessmentTargetsRequestSchema
>

export const ArnCountSchema = v.pipe(v.number(), v.integer())

export type ArnCount = v.InferOutput<typeof ArnCountSchema>

export const AssessmentTemplateSchema = v.pipe(
  v.object({
    arn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the assessment template.')),
    ]),
    name: v.intersect([
      AssessmentTemplateNameSchema,
      v.pipe(v.any(), v.description('The name of the assessment template.')),
    ]),
    assessmentTargetArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the assessment target that corresponds to this assessment template.',
        ),
      ),
    ]),
    durationInSeconds: v.intersect([
      AssessmentRunDurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The duration in seconds specified for this assessment template. The default value is 3600 seconds (one hour). The maximum value is 86400 seconds (one day).',
        ),
      ),
    ]),
    rulesPackageArns: v.intersect([
      AssessmentTemplateRulesPackageArnListSchema,
      v.pipe(
        v.any(),
        v.description('The rules packages that are specified for this assessment template.'),
      ),
    ]),
    userAttributesForFindings: v.intersect([
      UserAttributeListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The user-defined attributes that are assigned to every generated finding from the assessment run that uses this assessment template.',
        ),
      ),
    ]),
    lastAssessmentRunArn: v.optional(
      v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the most recent assessment run associated with this assessment template. This value exists only when the value of assessmentRunCount is greaterpa than zero.',
          ),
        ),
      ]),
    ),
    assessmentRunCount: v.intersect([
      ArnCountSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of existing assessment runs associated with this assessment template. This value can be zero or a positive integer.',
        ),
      ),
    ]),
    createdAt: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The time at which the assessment template is created.')),
    ]),
  }),
  v.description(
    'Contains information about an Amazon Inspector assessment template. This data type is used as the response element in the <a>DescribeAssessmentTemplates</a> action.',
  ),
)

export type AssessmentTemplate = v.InferOutput<typeof AssessmentTemplateSchema>

export const AssessmentTemplateListSchema = v.pipe(
  v.array(AssessmentTemplateSchema),
  v.minLength(0),
  v.maxLength(10),
)

export type AssessmentTemplateList = v.InferOutput<typeof AssessmentTemplateListSchema>

export const DescribeAssessmentTemplatesResponseSchema = v.pipe(
  v.object({
    assessmentTemplates: v.intersect([
      AssessmentTemplateListSchema,
      v.pipe(v.any(), v.description('Information about the assessment templates.')),
    ]),
    failedItems: v.intersect([
      FailedItemsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Assessment template details that cannot be described. An error code is provided for each failed item.',
        ),
      ),
    ]),
  }),
  v.metadata({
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
  }),
)

export type DescribeAssessmentTemplatesResponse = v.InferOutput<
  typeof DescribeAssessmentTemplatesResponseSchema
>

export const DescribeAssessmentTemplatesRequestSchema = v.object({
  assessmentTemplateArns: BatchDescribeArnListSchema,
})

export type DescribeAssessmentTemplatesRequest = v.InferOutput<
  typeof DescribeAssessmentTemplatesRequestSchema
>

export const DescribeCrossAccountAccessRoleResponseSchema = v.pipe(
  v.object({
    roleArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN that specifies the IAM role that Amazon Inspector uses to access your AWS account.',
        ),
      ),
    ]),
    valid: v.intersect([
      BoolSchema,
      v.pipe(
        v.any(),
        v.description(
          'A Boolean value that specifies whether the IAM role has the necessary policies attached to enable Amazon Inspector to access your AWS account.',
        ),
      ),
    ]),
    registeredAt: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The date when the cross-account access role was registered.')),
    ]),
  }),
  v.metadata({
    examples: [
      {
        registeredAt: '1458069182.826',
        roleArn: 'arn:aws:iam::123456789012:role/inspector',
        valid: true,
      },
    ],
  }),
)

export type DescribeCrossAccountAccessRoleResponse = v.InferOutput<
  typeof DescribeCrossAccountAccessRoleResponseSchema
>

export const TextSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(20000))

export type Text = v.InferOutput<typeof TextSchema>

export const ScopeTypeSchema = v.picklist(['INSTANCE_ID', 'RULES_PACKAGE_ARN'])

export type ScopeType = v.InferOutput<typeof ScopeTypeSchema>

export const ScopeValueSchema = v.string()

export type ScopeValue = v.InferOutput<typeof ScopeValueSchema>

export const ScopeSchema = v.pipe(
  v.partial(
    v.object({
      key: v.intersect([ScopeTypeSchema, v.pipe(v.any(), v.description('The type of the scope.'))]),
      value: v.intersect([
        ScopeValueSchema,
        v.pipe(v.any(), v.description('The resource identifier for the specified scope type.')),
      ]),
    }),
  ),
  v.description('This data type contains key-value pairs that identify various Amazon resources.'),
)

export type Scope = v.InferOutput<typeof ScopeSchema>

export const ScopeListSchema = v.pipe(v.array(ScopeSchema), v.minLength(1))

export type ScopeList = v.InferOutput<typeof ScopeListSchema>

export const AttributeListSchema = v.pipe(v.array(AttributeSchema), v.minLength(0), v.maxLength(50))

export type AttributeList = v.InferOutput<typeof AttributeListSchema>

export const ExclusionSchema = v.pipe(
  v.object({
    arn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN that specifies the exclusion.')),
    ]),
    title: v.intersect([TextSchema, v.pipe(v.any(), v.description('The name of the exclusion.'))]),
    description: v.intersect([
      TextSchema,
      v.pipe(v.any(), v.description('The description of the exclusion.')),
    ]),
    recommendation: v.intersect([
      TextSchema,
      v.pipe(v.any(), v.description('The recommendation for the exclusion.')),
    ]),
    scopes: v.intersect([
      ScopeListSchema,
      v.pipe(v.any(), v.description('The AWS resources for which the exclusion pertains.')),
    ]),
    attributes: v.optional(
      v.intersect([
        AttributeListSchema,
        v.pipe(v.any(), v.description('The system-defined attributes for the exclusion.')),
      ]),
    ),
  }),
  v.description('Contains information about what was excluded from an assessment run.'),
)

export type Exclusion = v.InferOutput<typeof ExclusionSchema>

export const ExclusionMapSchema = v.record(v.string(), ExclusionSchema)

export type ExclusionMap = v.InferOutput<typeof ExclusionMapSchema>

export const DescribeExclusionsResponseSchema = v.object({
  exclusions: v.intersect([
    ExclusionMapSchema,
    v.pipe(v.any(), v.description('Information about the exclusions.')),
  ]),
  failedItems: v.intersect([
    FailedItemsSchema,
    v.pipe(
      v.any(),
      v.description(
        'Exclusion details that cannot be described. An error code is provided for each failed item.',
      ),
    ),
  ]),
})

export type DescribeExclusionsResponse = v.InferOutput<typeof DescribeExclusionsResponseSchema>

export const BatchDescribeExclusionsArnListSchema = v.pipe(
  v.array(ArnSchema),
  v.minLength(1),
  v.maxLength(100),
)

export type BatchDescribeExclusionsArnList = v.InferOutput<
  typeof BatchDescribeExclusionsArnListSchema
>

export const LocaleSchema = v.literal('EN_US')

export type Locale = v.InferOutput<typeof LocaleSchema>

export const DescribeExclusionsRequestSchema = v.object({
  exclusionArns: v.intersect([
    BatchDescribeExclusionsArnListSchema,
    v.pipe(
      v.any(),
      v.description('The list of ARNs that specify the exclusions that you want to describe.'),
    ),
  ]),
  locale: v.optional(
    v.intersect([
      LocaleSchema,
      v.pipe(
        v.any(),
        v.description(
          "The locale into which you want to translate the exclusion's title, description, and recommendation.",
        ),
      ),
    ]),
  ),
})

export type DescribeExclusionsRequest = v.InferOutput<typeof DescribeExclusionsRequestSchema>

export const NumericVersionSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type NumericVersion = v.InferOutput<typeof NumericVersionSchema>

export const ServiceNameSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(128))

export type ServiceName = v.InferOutput<typeof ServiceNameSchema>

export const InspectorServiceAttributesSchema = v.pipe(
  v.object({
    schemaVersion: v.intersect([
      NumericVersionSchema,
      v.pipe(v.any(), v.description('The schema version of this data type.')),
    ]),
    assessmentRunArn: v.optional(
      v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the assessment run during which the finding is generated.'),
        ),
      ]),
    ),
    rulesPackageArn: v.optional(
      v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the rules package that is used to generate the finding.'),
        ),
      ]),
    ),
  }),
  v.description('This data type is used in the <a>Finding</a> data type.'),
)

export type InspectorServiceAttributes = v.InferOutput<typeof InspectorServiceAttributesSchema>

export const AssetTypeSchema = v.literal('ec2-instance')

export type AssetType = v.InferOutput<typeof AssetTypeSchema>

export const AgentIdSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type AgentId = v.InferOutput<typeof AgentIdSchema>

export const AutoScalingGroupSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type AutoScalingGroup = v.InferOutput<typeof AutoScalingGroupSchema>

export const AmiIdSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256))

export type AmiId = v.InferOutput<typeof AmiIdSchema>

export const HostnameSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256))

export type Hostname = v.InferOutput<typeof HostnameSchema>

export const Ipv4AddressSchema = v.pipe(v.string(), v.minCodePoints(7), v.maxCodePoints(15))

export type Ipv4Address = v.InferOutput<typeof Ipv4AddressSchema>

export const Ipv4AddressListSchema = v.pipe(
  v.array(Ipv4AddressSchema),
  v.minLength(0),
  v.maxLength(50),
)

export type Ipv4AddressList = v.InferOutput<typeof Ipv4AddressListSchema>

export const TagSchema = v.pipe(
  v.object({
    key: v.intersect([TagKeySchema, v.pipe(v.any(), v.description('A tag key.'))]),
    value: v.optional(
      v.intersect([
        TagValueSchema,
        v.pipe(v.any(), v.description('A value assigned to a tag key.')),
      ]),
    ),
  }),
  v.description(
    'A key and value pair. This data type is used as a request parameter in the <a>SetTagsForResource</a> action and a response element in the <a>ListTagsForResource</a> action.',
  ),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagsSchema = v.array(TagSchema)

export type Tags = v.InferOutput<typeof TagsSchema>

export const PrivateIpSchema = v.pipe(
  v.partial(
    v.object({
      privateDnsName: v.intersect([
        TextSchema,
        v.pipe(v.any(), v.description('The DNS name of the private IP address.')),
      ]),
      privateIpAddress: v.intersect([
        TextSchema,
        v.pipe(v.any(), v.description('The full IP address of the network inteface.')),
      ]),
    }),
  ),
  v.description(
    'Contains information about a private IP address associated with a network interface. This data type is used as a response element in the <a>DescribeFindings</a> action.',
  ),
)

export type PrivateIp = v.InferOutput<typeof PrivateIpSchema>

export const PrivateIpAddressesSchema = v.array(PrivateIpSchema)

export type PrivateIpAddresses = v.InferOutput<typeof PrivateIpAddressesSchema>

export const Ipv6AddressesSchema = v.array(TextSchema)

export type Ipv6Addresses = v.InferOutput<typeof Ipv6AddressesSchema>

export const SecurityGroupSchema = v.pipe(
  v.partial(
    v.object({
      groupName: v.intersect([
        TextSchema,
        v.pipe(v.any(), v.description('The name of the security group.')),
      ]),
      groupId: v.intersect([
        TextSchema,
        v.pipe(v.any(), v.description('The ID of the security group.')),
      ]),
    }),
  ),
  v.description(
    'Contains information about a security group associated with a network interface. This data type is used as one of the elements of the <a>NetworkInterface</a> data type.',
  ),
)

export type SecurityGroup = v.InferOutput<typeof SecurityGroupSchema>

export const SecurityGroupsSchema = v.array(SecurityGroupSchema)

export type SecurityGroups = v.InferOutput<typeof SecurityGroupsSchema>

export const NetworkInterfaceSchema = v.pipe(
  v.partial(
    v.object({
      networkInterfaceId: v.intersect([
        TextSchema,
        v.pipe(v.any(), v.description('The ID of the network interface.')),
      ]),
      subnetId: v.intersect([
        TextSchema,
        v.pipe(v.any(), v.description('The ID of a subnet associated with the network interface.')),
      ]),
      vpcId: v.intersect([
        TextSchema,
        v.pipe(v.any(), v.description('The ID of a VPC associated with the network interface.')),
      ]),
      privateDnsName: v.intersect([
        TextSchema,
        v.pipe(
          v.any(),
          v.description('The name of a private DNS associated with the network interface.'),
        ),
      ]),
      privateIpAddress: v.intersect([
        TextSchema,
        v.pipe(
          v.any(),
          v.description('The private IP address associated with the network interface.'),
        ),
      ]),
      privateIpAddresses: v.intersect([
        PrivateIpAddressesSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of the private IP addresses associated with the network interface. Includes the privateDnsName and privateIpAddress.',
          ),
        ),
      ]),
      publicDnsName: v.intersect([
        TextSchema,
        v.pipe(
          v.any(),
          v.description('The name of a public DNS associated with the network interface.'),
        ),
      ]),
      publicIp: v.intersect([
        TextSchema,
        v.pipe(
          v.any(),
          v.description('The public IP address from which the network interface is reachable.'),
        ),
      ]),
      ipv6Addresses: v.intersect([
        Ipv6AddressesSchema,
        v.pipe(v.any(), v.description('The IP addresses associated with the network interface.')),
      ]),
      securityGroups: v.intersect([
        SecurityGroupsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of the security groups associated with the network interface. Includes the groupId and groupName.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains information about the network interfaces interacting with an EC2 instance. This data type is used as one of the elements of the <a>AssetAttributes</a> data type.',
  ),
)

export type NetworkInterface = v.InferOutput<typeof NetworkInterfaceSchema>

export const NetworkInterfacesSchema = v.array(NetworkInterfaceSchema)

export type NetworkInterfaces = v.InferOutput<typeof NetworkInterfacesSchema>

export const AssetAttributesSchema = v.pipe(
  v.object({
    schemaVersion: v.intersect([
      NumericVersionSchema,
      v.pipe(v.any(), v.description('The schema version of this data type.')),
    ]),
    agentId: v.optional(
      v.intersect([
        AgentIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the agent that is installed on the EC2 instance where the finding is generated.',
          ),
        ),
      ]),
    ),
    autoScalingGroup: v.optional(
      v.intersect([
        AutoScalingGroupSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Auto Scaling group of the EC2 instance where the finding is generated.',
          ),
        ),
      ]),
    ),
    amiId: v.optional(
      v.intersect([
        AmiIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the Amazon Machine Image (AMI) that is installed on the EC2 instance where the finding is generated.',
          ),
        ),
      ]),
    ),
    hostname: v.optional(
      v.intersect([
        HostnameSchema,
        v.pipe(
          v.any(),
          v.description('The hostname of the EC2 instance where the finding is generated.'),
        ),
      ]),
    ),
    ipv4Addresses: v.optional(
      v.intersect([
        Ipv4AddressListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of IP v4 addresses of the EC2 instance where the finding is generated.',
          ),
        ),
      ]),
    ),
    tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description('The tags related to the EC2 instance where the finding is generated.'),
        ),
      ]),
    ),
    networkInterfaces: v.optional(
      v.intersect([
        NetworkInterfacesSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of the network interfaces interacting with the EC2 instance where the finding is generated.',
          ),
        ),
      ]),
    ),
  }),
  v.description('A collection of attributes of the host from which the finding is generated.'),
)

export type AssetAttributes = v.InferOutput<typeof AssetAttributesSchema>

export const FindingIdSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(128))

export type FindingId = v.InferOutput<typeof FindingIdSchema>

export const SeveritySchema = v.picklist(['Low', 'Medium', 'High', 'Informational', 'Undefined'])

export type Severity = v.InferOutput<typeof SeveritySchema>

export const NumericSeveritySchema = v.pipe(v.number(), v.minValue(0), v.maxValue(10))

export type NumericSeverity = v.InferOutput<typeof NumericSeveritySchema>

export const IocConfidenceSchema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10))

export type IocConfidence = v.InferOutput<typeof IocConfidenceSchema>

export const FindingSchema = v.pipe(
  v.object({
    arn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN that specifies the finding.')),
    ]),
    schemaVersion: v.optional(
      v.intersect([
        NumericVersionSchema,
        v.pipe(v.any(), v.description('The schema version of this data type.')),
      ]),
    ),
    service: v.optional(
      v.intersect([
        ServiceNameSchema,
        v.pipe(v.any(), v.description('The data element is set to "Inspector".')),
      ]),
    ),
    serviceAttributes: v.optional(
      v.intersect([
        InspectorServiceAttributesSchema,
        v.pipe(v.any(), v.description('This data type is used in the <a>Finding</a> data type.')),
      ]),
    ),
    assetType: v.optional(
      v.intersect([
        AssetTypeSchema,
        v.pipe(v.any(), v.description('The type of the host from which the finding is generated.')),
      ]),
    ),
    assetAttributes: v.optional(
      v.intersect([
        AssetAttributesSchema,
        v.pipe(
          v.any(),
          v.description(
            'A collection of attributes of the host from which the finding is generated.',
          ),
        ),
      ]),
    ),
    id: v.optional(
      v.intersect([FindingIdSchema, v.pipe(v.any(), v.description('The ID of the finding.'))]),
    ),
    title: v.optional(
      v.intersect([TextSchema, v.pipe(v.any(), v.description('The name of the finding.'))]),
    ),
    description: v.optional(
      v.intersect([TextSchema, v.pipe(v.any(), v.description('The description of the finding.'))]),
    ),
    recommendation: v.optional(
      v.intersect([
        TextSchema,
        v.pipe(v.any(), v.description('The recommendation for the finding.')),
      ]),
    ),
    severity: v.optional(
      v.intersect([
        SeveritySchema,
        v.pipe(
          v.any(),
          v.description(
            'The finding severity. Values can be set to High, Medium, Low, and Informational.',
          ),
        ),
      ]),
    ),
    numericSeverity: v.optional(
      v.intersect([
        NumericSeveritySchema,
        v.pipe(v.any(), v.description('The numeric value of the finding severity.')),
      ]),
    ),
    confidence: v.optional(
      v.intersect([
        IocConfidenceSchema,
        v.pipe(v.any(), v.description('This data element is currently not used.')),
      ]),
    ),
    indicatorOfCompromise: v.optional(
      v.intersect([
        BoolSchema,
        v.pipe(v.any(), v.description('This data element is currently not used.')),
      ]),
    ),
    attributes: v.intersect([
      AttributeListSchema,
      v.pipe(v.any(), v.description('The system-defined attributes for the finding.')),
    ]),
    userAttributes: v.intersect([
      UserAttributeListSchema,
      v.pipe(
        v.any(),
        v.description('The user-defined attributes that are assigned to the finding.'),
      ),
    ]),
    createdAt: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The time when the finding was generated.')),
    ]),
    updatedAt: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The time when <a>AddAttributesToFindings</a> is called.')),
    ]),
  }),
  v.description(
    'Contains information about an Amazon Inspector finding. This data type is used as the response element in the <a>DescribeFindings</a> action.',
  ),
)

export type Finding = v.InferOutput<typeof FindingSchema>

export const FindingListSchema = v.pipe(v.array(FindingSchema), v.minLength(0), v.maxLength(100))

export type FindingList = v.InferOutput<typeof FindingListSchema>

export const DescribeFindingsResponseSchema = v.pipe(
  v.object({
    findings: v.intersect([
      FindingListSchema,
      v.pipe(v.any(), v.description('Information about the finding.')),
    ]),
    failedItems: v.intersect([
      FailedItemsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Finding details that cannot be described. An error code is provided for each failed item.',
        ),
      ),
    ]),
  }),
  v.metadata({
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
  }),
)

export type DescribeFindingsResponse = v.InferOutput<typeof DescribeFindingsResponseSchema>

export const DescribeFindingsRequestSchema = v.object({
  findingArns: v.intersect([
    BatchDescribeArnListSchema,
    v.pipe(v.any(), v.description('The ARN that specifies the finding that you want to describe.')),
  ]),
  locale: v.optional(
    v.intersect([
      LocaleSchema,
      v.pipe(
        v.any(),
        v.description(
          'The locale into which you want to translate a finding description, recommendation, and the short description that identifies the finding.',
        ),
      ),
    ]),
  ),
})

export type DescribeFindingsRequest = v.InferOutput<typeof DescribeFindingsRequestSchema>

export const ResourceGroupSchema = v.pipe(
  v.object({
    arn: v.intersect([ArnSchema, v.pipe(v.any(), v.description('The ARN of the resource group.'))]),
    tags: v.intersect([
      ResourceGroupTagsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The tags (key and value pairs) of the resource group. This data type property is used in the <a>CreateResourceGroup</a> action.',
        ),
      ),
    ]),
    createdAt: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The time at which resource group is created.')),
    ]),
  }),
  v.description(
    'Contains information about a resource group. The resource group defines a set of tags that, when queried, identify the AWS resources that make up the assessment target. This data type is used as the response element in the <a>DescribeResourceGroups</a> action.',
  ),
)

export type ResourceGroup = v.InferOutput<typeof ResourceGroupSchema>

export const ResourceGroupListSchema = v.pipe(
  v.array(ResourceGroupSchema),
  v.minLength(0),
  v.maxLength(10),
)

export type ResourceGroupList = v.InferOutput<typeof ResourceGroupListSchema>

export const DescribeResourceGroupsResponseSchema = v.pipe(
  v.object({
    resourceGroups: v.intersect([
      ResourceGroupListSchema,
      v.pipe(v.any(), v.description('Information about a resource group.')),
    ]),
    failedItems: v.intersect([
      FailedItemsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Resource group details that cannot be described. An error code is provided for each failed item.',
        ),
      ),
    ]),
  }),
  v.metadata({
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
  }),
)

export type DescribeResourceGroupsResponse = v.InferOutput<
  typeof DescribeResourceGroupsResponseSchema
>

export const DescribeResourceGroupsRequestSchema = v.object({
  resourceGroupArns: v.intersect([
    BatchDescribeArnListSchema,
    v.pipe(
      v.any(),
      v.description('The ARN that specifies the resource group that you want to describe.'),
    ),
  ]),
})

export type DescribeResourceGroupsRequest = v.InferOutput<
  typeof DescribeResourceGroupsRequestSchema
>

export const RulesPackageNameSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000))

export type RulesPackageName = v.InferOutput<typeof RulesPackageNameSchema>

export const VersionSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000))

export type Version = v.InferOutput<typeof VersionSchema>

export const ProviderNameSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000))

export type ProviderName = v.InferOutput<typeof ProviderNameSchema>

export const RulesPackageSchema = v.pipe(
  v.object({
    arn: v.intersect([ArnSchema, v.pipe(v.any(), v.description('The ARN of the rules package.'))]),
    name: v.intersect([
      RulesPackageNameSchema,
      v.pipe(v.any(), v.description('The name of the rules package.')),
    ]),
    version: v.intersect([
      VersionSchema,
      v.pipe(v.any(), v.description('The version ID of the rules package.')),
    ]),
    provider: v.intersect([
      ProviderNameSchema,
      v.pipe(v.any(), v.description('The provider of the rules package.')),
    ]),
    description: v.optional(
      v.intersect([
        TextSchema,
        v.pipe(v.any(), v.description('The description of the rules package.')),
      ]),
    ),
  }),
  v.description(
    'Contains information about an Amazon Inspector rules package. This data type is used as the response element in the <a>DescribeRulesPackages</a> action.',
  ),
)

export type RulesPackage = v.InferOutput<typeof RulesPackageSchema>

export const RulesPackageListSchema = v.pipe(
  v.array(RulesPackageSchema),
  v.minLength(0),
  v.maxLength(10),
)

export type RulesPackageList = v.InferOutput<typeof RulesPackageListSchema>

export const DescribeRulesPackagesResponseSchema = v.pipe(
  v.object({
    rulesPackages: v.intersect([
      RulesPackageListSchema,
      v.pipe(v.any(), v.description('Information about the rules package.')),
    ]),
    failedItems: v.intersect([
      FailedItemsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Rules package details that cannot be described. An error code is provided for each failed item.',
        ),
      ),
    ]),
  }),
  v.metadata({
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
  }),
)

export type DescribeRulesPackagesResponse = v.InferOutput<
  typeof DescribeRulesPackagesResponseSchema
>

export const DescribeRulesPackagesRequestSchema = v.object({
  rulesPackageArns: v.intersect([
    BatchDescribeArnListSchema,
    v.pipe(
      v.any(),
      v.description('The ARN that specifies the rules package that you want to describe.'),
    ),
  ]),
  locale: v.optional(
    v.intersect([
      LocaleSchema,
      v.pipe(
        v.any(),
        v.description('The locale that you want to translate a rules package description into.'),
      ),
    ]),
  ),
})

export type DescribeRulesPackagesRequest = v.InferOutput<typeof DescribeRulesPackagesRequestSchema>

export const ReportStatusSchema = v.picklist(['WORK_IN_PROGRESS', 'FAILED', 'COMPLETED'])

export type ReportStatus = v.InferOutput<typeof ReportStatusSchema>

export const UrlSchema = v.pipe(v.string(), v.maxCodePoints(2048))

export type Url = v.InferOutput<typeof UrlSchema>

export const GetAssessmentReportResponseSchema = v.object({
  status: v.intersect([
    ReportStatusSchema,
    v.pipe(
      v.any(),
      v.description('Specifies the status of the request to generate an assessment report. '),
    ),
  ]),
  url: v.optional(
    v.intersect([
      UrlSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the URL where you can find the generated assessment report. This parameter is only returned if the report is successfully generated.',
        ),
      ),
    ]),
  ),
})

export type GetAssessmentReportResponse = v.InferOutput<typeof GetAssessmentReportResponseSchema>

export const ReportFileFormatSchema = v.picklist(['HTML', 'PDF'])

export type ReportFileFormat = v.InferOutput<typeof ReportFileFormatSchema>

export const ReportTypeSchema = v.picklist(['FINDING', 'FULL'])

export type ReportType = v.InferOutput<typeof ReportTypeSchema>

export const GetAssessmentReportRequestSchema = v.object({
  assessmentRunArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN that specifies the assessment run for which you want to generate a report.',
      ),
    ),
  ]),
  reportFileFormat: v.intersect([
    ReportFileFormatSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifies the file format (html or pdf) of the assessment report that you want to generate.',
      ),
    ),
  ]),
  reportType: v.intersect([
    ReportTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifies the type of the assessment report that you want to generate. There are two types of assessment reports: a finding report and a full report. For more information, see <a href="https://docs.aws.amazon.com/inspector/latest/userguide/inspector_reports.html">Assessment Reports</a>. ',
      ),
    ),
  ]),
})

export type GetAssessmentReportRequest = v.InferOutput<typeof GetAssessmentReportRequestSchema>

export const UnsupportedFeatureExceptionSchema = v.any()

export type UnsupportedFeatureException = v.InferOutput<typeof UnsupportedFeatureExceptionSchema>

export const PreviewStatusSchema = v.picklist(['WORK_IN_PROGRESS', 'COMPLETED'])

export type PreviewStatus = v.InferOutput<typeof PreviewStatusSchema>

export const ExclusionPreviewSchema = v.pipe(
  v.object({
    title: v.intersect([
      TextSchema,
      v.pipe(v.any(), v.description('The name of the exclusion preview.')),
    ]),
    description: v.intersect([
      TextSchema,
      v.pipe(v.any(), v.description('The description of the exclusion preview.')),
    ]),
    recommendation: v.intersect([
      TextSchema,
      v.pipe(v.any(), v.description('The recommendation for the exclusion preview.')),
    ]),
    scopes: v.intersect([
      ScopeListSchema,
      v.pipe(v.any(), v.description('The AWS resources for which the exclusion preview pertains.')),
    ]),
    attributes: v.optional(
      v.intersect([
        AttributeListSchema,
        v.pipe(v.any(), v.description('The system-defined attributes for the exclusion preview.')),
      ]),
    ),
  }),
  v.description(
    'Contains information about what is excluded from an assessment run given the current state of the assessment template.',
  ),
)

export type ExclusionPreview = v.InferOutput<typeof ExclusionPreviewSchema>

export const ExclusionPreviewListSchema = v.pipe(
  v.array(ExclusionPreviewSchema),
  v.minLength(0),
  v.maxLength(100),
)

export type ExclusionPreviewList = v.InferOutput<typeof ExclusionPreviewListSchema>

export const PaginationTokenSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300))

export type PaginationToken = v.InferOutput<typeof PaginationTokenSchema>

export const GetExclusionsPreviewResponseSchema = v.object({
  previewStatus: v.intersect([
    PreviewStatusSchema,
    v.pipe(
      v.any(),
      v.description('Specifies the status of the request to generate an exclusions preview.'),
    ),
  ]),
  exclusionPreviews: v.optional(
    v.intersect([
      ExclusionPreviewListSchema,
      v.pipe(v.any(), v.description('Information about the exclusions included in the preview.')),
    ]),
  ),
  nextToken: v.optional(
    v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'When a response is generated, if there is more data to be listed, this parameters is present in the response and contains the value to use for the nextToken parameter in a subsequent pagination request. If there is no more data to be listed, this parameter is set to null.',
        ),
      ),
    ]),
  ),
})

export type GetExclusionsPreviewResponse = v.InferOutput<typeof GetExclusionsPreviewResponseSchema>

export const ListMaxResultsSchema = v.pipe(v.number(), v.integer())

export type ListMaxResults = v.InferOutput<typeof ListMaxResultsSchema>

export const GetExclusionsPreviewRequestSchema = v.object({
  assessmentTemplateArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN that specifies the assessment template for which the exclusions preview was requested.',
      ),
    ),
  ]),
  previewToken: v.intersect([
    UUIDSchema,
    v.pipe(v.any(), v.description('The unique identifier associated of the exclusions preview.')),
  ]),
  nextToken: v.optional(
    v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the GetExclusionsPreviewRequest action. Subsequent calls to the action fill nextToken in the request with the value of nextToken from the previous response to continue listing data.',
        ),
      ),
    ]),
  ),
  maxResults: v.optional(
    v.intersect([
      ListMaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'You can use this parameter to indicate the maximum number of items you want in the response. The default value is 100. The maximum value is 500.',
        ),
      ),
    ]),
  ),
  locale: v.optional(
    v.intersect([
      LocaleSchema,
      v.pipe(
        v.any(),
        v.description(
          "The locale into which you want to translate the exclusion's title, description, and recommendation.",
        ),
      ),
    ]),
  ),
})

export type GetExclusionsPreviewRequest = v.InferOutput<typeof GetExclusionsPreviewRequestSchema>

export const MessageTypeSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300))

export type MessageType = v.InferOutput<typeof MessageTypeSchema>

export const LongSchema = v.pipe(v.number(), v.integer())

export type Long = v.InferOutput<typeof LongSchema>

export const TelemetryMetadataSchema = v.pipe(
  v.object({
    messageType: v.intersect([
      MessageTypeSchema,
      v.pipe(
        v.any(),
        v.description('A specific type of behavioral data that is collected by the agent.'),
      ),
    ]),
    count: v.intersect([
      LongSchema,
      v.pipe(
        v.any(),
        v.description(
          'The count of messages that the agent sends to the Amazon Inspector service.',
        ),
      ),
    ]),
    dataSize: v.optional(
      v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The data size of messages that the agent sends to the Amazon Inspector service.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'The metadata about the Amazon Inspector application data metrics collected by the agent. This data type is used as the response element in the <a>GetTelemetryMetadata</a> action.',
  ),
)

export type TelemetryMetadata = v.InferOutput<typeof TelemetryMetadataSchema>

export const TelemetryMetadataListSchema = v.pipe(
  v.array(TelemetryMetadataSchema),
  v.minLength(0),
  v.maxLength(5000),
)

export type TelemetryMetadataList = v.InferOutput<typeof TelemetryMetadataListSchema>

export const GetTelemetryMetadataResponseSchema = v.pipe(
  v.object({
    telemetryMetadata: v.intersect([
      TelemetryMetadataListSchema,
      v.pipe(v.any(), v.description('Telemetry details.')),
    ]),
  }),
  v.metadata({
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
  }),
)

export type GetTelemetryMetadataResponse = v.InferOutput<typeof GetTelemetryMetadataResponseSchema>

export const GetTelemetryMetadataRequestSchema = v.object({
  assessmentRunArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN that specifies the assessment run that has the telemetry data that you want to obtain.',
      ),
    ),
  ]),
})

export type GetTelemetryMetadataRequest = v.InferOutput<typeof GetTelemetryMetadataRequestSchema>

export const AgentHealthSchema = v.picklist(['HEALTHY', 'UNHEALTHY', 'UNKNOWN'])

export type AgentHealth = v.InferOutput<typeof AgentHealthSchema>

export const AgentHealthCodeSchema = v.picklist([
  'IDLE',
  'RUNNING',
  'SHUTDOWN',
  'UNHEALTHY',
  'THROTTLED',
  'UNKNOWN',
])

export type AgentHealthCode = v.InferOutput<typeof AgentHealthCodeSchema>

export const AssessmentRunAgentSchema = v.pipe(
  v.object({
    agentId: v.intersect([
      AgentIdSchema,
      v.pipe(
        v.any(),
        v.description('The AWS account of the EC2 instance where the agent is installed.'),
      ),
    ]),
    assessmentRunArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the assessment run that is associated with the agent.'),
      ),
    ]),
    agentHealth: v.intersect([
      AgentHealthSchema,
      v.pipe(v.any(), v.description('The current health state of the agent.')),
    ]),
    agentHealthCode: v.intersect([
      AgentHealthCodeSchema,
      v.pipe(v.any(), v.description('The detailed health state of the agent.')),
    ]),
    agentHealthDetails: v.optional(
      v.intersect([
        MessageSchema,
        v.pipe(v.any(), v.description('The description for the agent health code.')),
      ]),
    ),
    autoScalingGroup: v.optional(
      v.intersect([
        AutoScalingGroupSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Auto Scaling group of the EC2 instance that is specified by the agent ID.',
          ),
        ),
      ]),
    ),
    telemetryMetadata: v.intersect([
      TelemetryMetadataListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Inspector application data metrics that are collected by the agent.',
        ),
      ),
    ]),
  }),
  v.description(
    'Contains information about an Amazon Inspector agent. This data type is used as a response element in the <a>ListAssessmentRunAgents</a> action.',
  ),
)

export type AssessmentRunAgent = v.InferOutput<typeof AssessmentRunAgentSchema>

export const AssessmentRunAgentListSchema = v.pipe(
  v.array(AssessmentRunAgentSchema),
  v.minLength(0),
  v.maxLength(500),
)

export type AssessmentRunAgentList = v.InferOutput<typeof AssessmentRunAgentListSchema>

export const ListAssessmentRunAgentsResponseSchema = v.pipe(
  v.object({
    assessmentRunAgents: v.intersect([
      AssessmentRunAgentListSchema,
      v.pipe(
        v.any(),
        v.description('A list of ARNs that specifies the agents returned by the action.'),
      ),
    ]),
    nextToken: v.optional(
      v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            ' When a response is generated, if there is more data to be listed, this parameter is present in the response and contains the value to use for the <b>nextToken</b> parameter in a subsequent pagination request. If there is no more data to be listed, this parameter is set to null.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({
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
  }),
)

export type ListAssessmentRunAgentsResponse = v.InferOutput<
  typeof ListAssessmentRunAgentsResponseSchema
>

export const AgentHealthListSchema = v.pipe(
  v.array(AgentHealthSchema),
  v.minLength(0),
  v.maxLength(10),
)

export type AgentHealthList = v.InferOutput<typeof AgentHealthListSchema>

export const AgentHealthCodeListSchema = v.pipe(
  v.array(AgentHealthCodeSchema),
  v.minLength(0),
  v.maxLength(10),
)

export type AgentHealthCodeList = v.InferOutput<typeof AgentHealthCodeListSchema>

export const AgentFilterSchema = v.pipe(
  v.object({
    agentHealths: v.intersect([
      AgentHealthListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The current health state of the agent. Values can be set to <b>HEALTHY</b> or <b>UNHEALTHY</b>.',
        ),
      ),
    ]),
    agentHealthCodes: v.intersect([
      AgentHealthCodeListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The detailed health state of the agent. Values can be set to <b>IDLE</b>, <b>RUNNING</b>, <b>SHUTDOWN</b>, <b>UNHEALTHY</b>, <b>THROTTLED</b>, and <b>UNKNOWN</b>. ',
        ),
      ),
    ]),
  }),
  v.description(
    'Contains information about an Amazon Inspector agent. This data type is used as a request parameter in the <a>ListAssessmentRunAgents</a> action.',
  ),
)

export type AgentFilter = v.InferOutput<typeof AgentFilterSchema>

export const ListAssessmentRunAgentsRequestSchema = v.object({
  assessmentRunArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description('The ARN that specifies the assessment run whose agents you want to list.'),
    ),
  ]),
  filter: v.optional(
    v.intersect([
      AgentFilterSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>You can use this parameter to specify a subset of data to be included in the action's response.</p> <p>For a record to match a filter, all specified filter attributes must match. When multiple values are specified for a filter attribute, any of the values can match.</p>",
        ),
      ),
    ]),
  ),
  nextToken: v.optional(
    v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the <b>ListAssessmentRunAgents</b> action. Subsequent calls to the action fill <b>nextToken</b> in the request with the value of <b>NextToken</b> from the previous response to continue listing data.',
        ),
      ),
    ]),
  ),
  maxResults: v.optional(
    v.intersect([
      ListMaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'You can use this parameter to indicate the maximum number of items that you want in the response. The default value is 10. The maximum value is 500.',
        ),
      ),
    ]),
  ),
})

export type ListAssessmentRunAgentsRequest = v.InferOutput<
  typeof ListAssessmentRunAgentsRequestSchema
>

export const ListReturnedArnListSchema = v.pipe(
  v.array(ArnSchema),
  v.minLength(0),
  v.maxLength(100),
)

export type ListReturnedArnList = v.InferOutput<typeof ListReturnedArnListSchema>

export const ListAssessmentRunsResponseSchema = v.pipe(
  v.object({
    assessmentRunArns: v.intersect([
      ListReturnedArnListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of ARNs that specifies the assessment runs that are returned by the action.',
        ),
      ),
    ]),
    nextToken: v.optional(
      v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            ' When a response is generated, if there is more data to be listed, this parameter is present in the response and contains the value to use for the <b>nextToken</b> parameter in a subsequent pagination request. If there is no more data to be listed, this parameter is set to null.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({
    examples: [
      {
        assessmentRunArns: [
          'arn:aws:inspector:us-west-2:123456789012:target/0-0kFIPusq/template/0-4r1V2mAw/run/0-MKkpXXPE',
          'arn:aws:inspector:us-west-2:123456789012:target/0-0kFIPusq/template/0-4r1V2mAw/run/0-v5D6fI3v',
        ],
        nextToken: '1',
      },
    ],
  }),
)

export type ListAssessmentRunsResponse = v.InferOutput<typeof ListAssessmentRunsResponseSchema>

export const ListParentArnListSchema = v.pipe(v.array(ArnSchema), v.minLength(0), v.maxLength(50))

export type ListParentArnList = v.InferOutput<typeof ListParentArnListSchema>

export const NamePatternSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140))

export type NamePattern = v.InferOutput<typeof NamePatternSchema>

export const AssessmentRunStateListSchema = v.pipe(
  v.array(AssessmentRunStateSchema),
  v.minLength(0),
  v.maxLength(50),
)

export type AssessmentRunStateList = v.InferOutput<typeof AssessmentRunStateListSchema>

export const DurationRangeSchema = v.pipe(
  v.partial(
    v.object({
      minSeconds: v.intersect([
        AssessmentRunDurationSchema,
        v.pipe(
          v.any(),
          v.description('The minimum value of the duration range. Must be greater than zero.'),
        ),
      ]),
      maxSeconds: v.intersect([
        AssessmentRunDurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum value of the duration range. Must be less than or equal to 604800 seconds (1 week).',
          ),
        ),
      ]),
    }),
  ),
  v.description('This data type is used in the <a>AssessmentTemplateFilter</a> data type.'),
)

export type DurationRange = v.InferOutput<typeof DurationRangeSchema>

export const FilterRulesPackageArnListSchema = v.pipe(
  v.array(ArnSchema),
  v.minLength(0),
  v.maxLength(50),
)

export type FilterRulesPackageArnList = v.InferOutput<typeof FilterRulesPackageArnListSchema>

export const TimestampRangeSchema = v.pipe(
  v.partial(
    v.object({
      beginDate: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The minimum value of the timestamp range.')),
      ]),
      endDate: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The maximum value of the timestamp range.')),
      ]),
    }),
  ),
  v.description('This data type is used in the <a>AssessmentRunFilter</a> data type.'),
)

export type TimestampRange = v.InferOutput<typeof TimestampRangeSchema>

export const AssessmentRunFilterSchema = v.pipe(
  v.partial(
    v.object({
      namePattern: v.intersect([
        NamePatternSchema,
        v.pipe(
          v.any(),
          v.description(
            'For a record to match a filter, an explicit value or a string containing a wildcard that is specified for this data type property must match the value of the <b>assessmentRunName</b> property of the <a>AssessmentRun</a> data type.',
          ),
        ),
      ]),
      states: v.intersect([
        AssessmentRunStateListSchema,
        v.pipe(
          v.any(),
          v.description(
            'For a record to match a filter, one of the values specified for this data type property must be the exact match of the value of the <b>assessmentRunState</b> property of the <a>AssessmentRun</a> data type.',
          ),
        ),
      ]),
      durationRange: v.intersect([
        DurationRangeSchema,
        v.pipe(
          v.any(),
          v.description(
            'For a record to match a filter, the value that is specified for this data type property must inclusively match any value between the specified minimum and maximum values of the <b>durationInSeconds</b> property of the <a>AssessmentRun</a> data type.',
          ),
        ),
      ]),
      rulesPackageArns: v.intersect([
        FilterRulesPackageArnListSchema,
        v.pipe(
          v.any(),
          v.description(
            'For a record to match a filter, the value that is specified for this data type property must be contained in the list of values of the <b>rulesPackages</b> property of the <a>AssessmentRun</a> data type.',
          ),
        ),
      ]),
      startTimeRange: v.intersect([
        TimestampRangeSchema,
        v.pipe(
          v.any(),
          v.description(
            'For a record to match a filter, the value that is specified for this data type property must inclusively match any value between the specified minimum and maximum values of the <b>startTime</b> property of the <a>AssessmentRun</a> data type.',
          ),
        ),
      ]),
      completionTimeRange: v.intersect([
        TimestampRangeSchema,
        v.pipe(
          v.any(),
          v.description(
            'For a record to match a filter, the value that is specified for this data type property must inclusively match any value between the specified minimum and maximum values of the <b>completedAt</b> property of the <a>AssessmentRun</a> data type.',
          ),
        ),
      ]),
      stateChangeTimeRange: v.intersect([
        TimestampRangeSchema,
        v.pipe(
          v.any(),
          v.description(
            'For a record to match a filter, the value that is specified for this data type property must match the <b>stateChangedAt</b> property of the <a>AssessmentRun</a> data type.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Used as the request parameter in the <a>ListAssessmentRuns</a> action.'),
)

export type AssessmentRunFilter = v.InferOutput<typeof AssessmentRunFilterSchema>

export const ListAssessmentRunsRequestSchema = v.partial(
  v.object({
    assessmentTemplateArns: v.intersect([
      ListParentArnListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARNs that specify the assessment templates whose assessment runs you want to list.',
        ),
      ),
    ]),
    filter: v.intersect([
      AssessmentRunFilterSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>You can use this parameter to specify a subset of data to be included in the action's response.</p> <p>For a record to match a filter, all specified filter attributes must match. When multiple values are specified for a filter attribute, any of the values can match.</p>",
        ),
      ),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the <b>ListAssessmentRuns</b> action. Subsequent calls to the action fill <b>nextToken</b> in the request with the value of <b>NextToken</b> from the previous response to continue listing data.',
        ),
      ),
    ]),
    maxResults: v.intersect([
      ListMaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'You can use this parameter to indicate the maximum number of items that you want in the response. The default value is 10. The maximum value is 500.',
        ),
      ),
    ]),
  }),
)

export type ListAssessmentRunsRequest = v.InferOutput<typeof ListAssessmentRunsRequestSchema>

export const ListAssessmentTargetsResponseSchema = v.pipe(
  v.object({
    assessmentTargetArns: v.intersect([
      ListReturnedArnListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of ARNs that specifies the assessment targets that are returned by the action.',
        ),
      ),
    ]),
    nextToken: v.optional(
      v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            ' When a response is generated, if there is more data to be listed, this parameter is present in the response and contains the value to use for the <b>nextToken</b> parameter in a subsequent pagination request. If there is no more data to be listed, this parameter is set to null.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({
    examples: [
      {
        assessmentTargetArns: ['arn:aws:inspector:us-west-2:123456789012:target/0-0kFIPusq'],
        nextToken: '1',
      },
    ],
  }),
)

export type ListAssessmentTargetsResponse = v.InferOutput<
  typeof ListAssessmentTargetsResponseSchema
>

export const AssessmentTargetFilterSchema = v.pipe(
  v.partial(
    v.object({
      assessmentTargetNamePattern: v.intersect([
        NamePatternSchema,
        v.pipe(
          v.any(),
          v.description(
            'For a record to match a filter, an explicit value or a string that contains a wildcard that is specified for this data type property must match the value of the <b>assessmentTargetName</b> property of the <a>AssessmentTarget</a> data type.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Used as the request parameter in the <a>ListAssessmentTargets</a> action.'),
)

export type AssessmentTargetFilter = v.InferOutput<typeof AssessmentTargetFilterSchema>

export const ListAssessmentTargetsRequestSchema = v.partial(
  v.object({
    filter: v.intersect([
      AssessmentTargetFilterSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>You can use this parameter to specify a subset of data to be included in the action's response.</p> <p>For a record to match a filter, all specified filter attributes must match. When multiple values are specified for a filter attribute, any of the values can match.</p>",
        ),
      ),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the <b>ListAssessmentTargets</b> action. Subsequent calls to the action fill <b>nextToken</b> in the request with the value of <b>NextToken</b> from the previous response to continue listing data.',
        ),
      ),
    ]),
    maxResults: v.intersect([
      ListMaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'You can use this parameter to indicate the maximum number of items you want in the response. The default value is 10. The maximum value is 500.',
        ),
      ),
    ]),
  }),
)

export type ListAssessmentTargetsRequest = v.InferOutput<typeof ListAssessmentTargetsRequestSchema>

export const ListAssessmentTemplatesResponseSchema = v.pipe(
  v.object({
    assessmentTemplateArns: v.intersect([
      ListReturnedArnListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of ARNs that specifies the assessment templates returned by the action.',
        ),
      ),
    ]),
    nextToken: v.optional(
      v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            ' When a response is generated, if there is more data to be listed, this parameter is present in the response and contains the value to use for the <b>nextToken</b> parameter in a subsequent pagination request. If there is no more data to be listed, this parameter is set to null.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({
    examples: [
      {
        assessmentTemplateArns: [
          'arn:aws:inspector:us-west-2:123456789012:target/0-0kFIPusq/template/0-4r1V2mAw',
          'arn:aws:inspector:us-west-2:123456789012:target/0-0kFIPusq/template/0-Uza6ihLh',
        ],
        nextToken: '1',
      },
    ],
  }),
)

export type ListAssessmentTemplatesResponse = v.InferOutput<
  typeof ListAssessmentTemplatesResponseSchema
>

export const AssessmentTemplateFilterSchema = v.pipe(
  v.partial(
    v.object({
      namePattern: v.intersect([
        NamePatternSchema,
        v.pipe(
          v.any(),
          v.description(
            'For a record to match a filter, an explicit value or a string that contains a wildcard that is specified for this data type property must match the value of the <b>assessmentTemplateName</b> property of the <a>AssessmentTemplate</a> data type.',
          ),
        ),
      ]),
      durationRange: v.intersect([
        DurationRangeSchema,
        v.pipe(
          v.any(),
          v.description(
            'For a record to match a filter, the value specified for this data type property must inclusively match any value between the specified minimum and maximum values of the <b>durationInSeconds</b> property of the <a>AssessmentTemplate</a> data type.',
          ),
        ),
      ]),
      rulesPackageArns: v.intersect([
        FilterRulesPackageArnListSchema,
        v.pipe(
          v.any(),
          v.description(
            'For a record to match a filter, the values that are specified for this data type property must be contained in the list of values of the <b>rulesPackageArns</b> property of the <a>AssessmentTemplate</a> data type.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Used as the request parameter in the <a>ListAssessmentTemplates</a> action.'),
)

export type AssessmentTemplateFilter = v.InferOutput<typeof AssessmentTemplateFilterSchema>

export const ListAssessmentTemplatesRequestSchema = v.partial(
  v.object({
    assessmentTargetArns: v.intersect([
      ListParentArnListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of ARNs that specifies the assessment targets whose assessment templates you want to list.',
        ),
      ),
    ]),
    filter: v.intersect([
      AssessmentTemplateFilterSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>You can use this parameter to specify a subset of data to be included in the action's response.</p> <p>For a record to match a filter, all specified filter attributes must match. When multiple values are specified for a filter attribute, any of the values can match.</p>",
        ),
      ),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the <b>ListAssessmentTemplates</b> action. Subsequent calls to the action fill <b>nextToken</b> in the request with the value of <b>NextToken</b> from the previous response to continue listing data.',
        ),
      ),
    ]),
    maxResults: v.intersect([
      ListMaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'You can use this parameter to indicate the maximum number of items you want in the response. The default value is 10. The maximum value is 500.',
        ),
      ),
    ]),
  }),
)

export type ListAssessmentTemplatesRequest = v.InferOutput<
  typeof ListAssessmentTemplatesRequestSchema
>

export const EventSubscriptionSchema = v.pipe(
  v.object({
    event: v.intersect([
      InspectorEventSchema,
      v.pipe(
        v.any(),
        v.description(
          'The event for which Amazon Simple Notification Service (SNS) notifications are sent.',
        ),
      ),
    ]),
    subscribedAt: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The time at which <a>SubscribeToEvent</a> is called.')),
    ]),
  }),
  v.description('This data type is used in the <a>Subscription</a> data type.'),
)

export type EventSubscription = v.InferOutput<typeof EventSubscriptionSchema>

export const EventSubscriptionListSchema = v.pipe(
  v.array(EventSubscriptionSchema),
  v.minLength(1),
  v.maxLength(50),
)

export type EventSubscriptionList = v.InferOutput<typeof EventSubscriptionListSchema>

export const SubscriptionSchema = v.pipe(
  v.object({
    resourceArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the assessment template that is used during the event for which the SNS notification is sent.',
        ),
      ),
    ]),
    topicArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the Amazon Simple Notification Service (SNS) topic to which the SNS notifications are sent.',
        ),
      ),
    ]),
    eventSubscriptions: v.intersect([
      EventSubscriptionListSchema,
      v.pipe(v.any(), v.description('The list of existing event subscriptions.')),
    ]),
  }),
  v.description(
    'This data type is used as a response element in the <a>ListEventSubscriptions</a> action.',
  ),
)

export type Subscription = v.InferOutput<typeof SubscriptionSchema>

export const SubscriptionListSchema = v.pipe(
  v.array(SubscriptionSchema),
  v.minLength(0),
  v.maxLength(50),
)

export type SubscriptionList = v.InferOutput<typeof SubscriptionListSchema>

export const ListEventSubscriptionsResponseSchema = v.pipe(
  v.object({
    subscriptions: v.intersect([
      SubscriptionListSchema,
      v.pipe(v.any(), v.description('Details of the returned event subscriptions.')),
    ]),
    nextToken: v.optional(
      v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            ' When a response is generated, if there is more data to be listed, this parameter is present in the response and contains the value to use for the <b>nextToken</b> parameter in a subsequent pagination request. If there is no more data to be listed, this parameter is set to null.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({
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
  }),
)

export type ListEventSubscriptionsResponse = v.InferOutput<
  typeof ListEventSubscriptionsResponseSchema
>

export const ListEventSubscriptionsMaxResultsSchema = v.pipe(v.number(), v.integer())

export type ListEventSubscriptionsMaxResults = v.InferOutput<
  typeof ListEventSubscriptionsMaxResultsSchema
>

export const ListEventSubscriptionsRequestSchema = v.partial(
  v.object({
    resourceArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the assessment template for which you want to list the existing event subscriptions.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the <b>ListEventSubscriptions</b> action. Subsequent calls to the action fill <b>nextToken</b> in the request with the value of <b>NextToken</b> from the previous response to continue listing data.',
        ),
      ),
    ]),
    maxResults: v.intersect([
      ListEventSubscriptionsMaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'You can use this parameter to indicate the maximum number of items you want in the response. The default value is 10. The maximum value is 500.',
        ),
      ),
    ]),
  }),
)

export type ListEventSubscriptionsRequest = v.InferOutput<
  typeof ListEventSubscriptionsRequestSchema
>

export const ListExclusionsResponseSchema = v.object({
  exclusionArns: v.intersect([
    ListReturnedArnListSchema,
    v.pipe(v.any(), v.description("A list of exclusions' ARNs returned by the action.")),
  ]),
  nextToken: v.optional(
    v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'When a response is generated, if there is more data to be listed, this parameters is present in the response and contains the value to use for the nextToken parameter in a subsequent pagination request. If there is no more data to be listed, this parameter is set to null.',
        ),
      ),
    ]),
  ),
})

export type ListExclusionsResponse = v.InferOutput<typeof ListExclusionsResponseSchema>

export const ListExclusionsRequestSchema = v.object({
  assessmentRunArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN of the assessment run that generated the exclusions that you want to list.',
      ),
    ),
  ]),
  nextToken: v.optional(
    v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the ListExclusionsRequest action. Subsequent calls to the action fill nextToken in the request with the value of nextToken from the previous response to continue listing data.',
        ),
      ),
    ]),
  ),
  maxResults: v.optional(
    v.intersect([
      ListMaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'You can use this parameter to indicate the maximum number of items you want in the response. The default value is 100. The maximum value is 500.',
        ),
      ),
    ]),
  ),
})

export type ListExclusionsRequest = v.InferOutput<typeof ListExclusionsRequestSchema>

export const ListFindingsResponseSchema = v.pipe(
  v.object({
    findingArns: v.intersect([
      ListReturnedArnListSchema,
      v.pipe(
        v.any(),
        v.description('A list of ARNs that specifies the findings returned by the action.'),
      ),
    ]),
    nextToken: v.optional(
      v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            ' When a response is generated, if there is more data to be listed, this parameter is present in the response and contains the value to use for the <b>nextToken</b> parameter in a subsequent pagination request. If there is no more data to be listed, this parameter is set to null.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({
    examples: [
      {
        findingArns: [
          'arn:aws:inspector:us-west-2:123456789012:target/0-0kFIPusq/template/0-4r1V2mAw/run/0-MKkpXXPE/finding/0-HwPnsDm4',
          'arn:aws:inspector:us-west-2:123456789012:target/0-0kFIPusq/template/0-4r1V2mAw/run/0-v5D6fI3v/finding/0-tyvmqBLy',
        ],
        nextToken: '1',
      },
    ],
  }),
)

export type ListFindingsResponse = v.InferOutput<typeof ListFindingsResponseSchema>

export const AgentIdListSchema = v.pipe(v.array(AgentIdSchema), v.minLength(0), v.maxLength(99))

export type AgentIdList = v.InferOutput<typeof AgentIdListSchema>

export const AutoScalingGroupListSchema = v.pipe(
  v.array(AutoScalingGroupSchema),
  v.minLength(0),
  v.maxLength(20),
)

export type AutoScalingGroupList = v.InferOutput<typeof AutoScalingGroupListSchema>

export const RuleNameSchema = v.pipe(v.string(), v.maxCodePoints(1000))

export type RuleName = v.InferOutput<typeof RuleNameSchema>

export const RuleNameListSchema = v.pipe(v.array(RuleNameSchema), v.minLength(0), v.maxLength(50))

export type RuleNameList = v.InferOutput<typeof RuleNameListSchema>

export const SeverityListSchema = v.pipe(v.array(SeveritySchema), v.minLength(0), v.maxLength(50))

export type SeverityList = v.InferOutput<typeof SeverityListSchema>

export const FindingFilterSchema = v.pipe(
  v.partial(
    v.object({
      agentIds: v.intersect([
        AgentIdListSchema,
        v.pipe(
          v.any(),
          v.description(
            'For a record to match a filter, one of the values that is specified for this data type property must be the exact match of the value of the <b>agentId</b> property of the <a>Finding</a> data type.',
          ),
        ),
      ]),
      autoScalingGroups: v.intersect([
        AutoScalingGroupListSchema,
        v.pipe(
          v.any(),
          v.description(
            'For a record to match a filter, one of the values that is specified for this data type property must be the exact match of the value of the <b>autoScalingGroup</b> property of the <a>Finding</a> data type.',
          ),
        ),
      ]),
      ruleNames: v.intersect([
        RuleNameListSchema,
        v.pipe(
          v.any(),
          v.description(
            'For a record to match a filter, one of the values that is specified for this data type property must be the exact match of the value of the <b>ruleName</b> property of the <a>Finding</a> data type.',
          ),
        ),
      ]),
      severities: v.intersect([
        SeverityListSchema,
        v.pipe(
          v.any(),
          v.description(
            'For a record to match a filter, one of the values that is specified for this data type property must be the exact match of the value of the <b>severity</b> property of the <a>Finding</a> data type.',
          ),
        ),
      ]),
      rulesPackageArns: v.intersect([
        FilterRulesPackageArnListSchema,
        v.pipe(
          v.any(),
          v.description(
            'For a record to match a filter, one of the values that is specified for this data type property must be the exact match of the value of the <b>rulesPackageArn</b> property of the <a>Finding</a> data type.',
          ),
        ),
      ]),
      attributes: v.intersect([
        AttributeListSchema,
        v.pipe(
          v.any(),
          v.description(
            'For a record to match a filter, the list of values that are specified for this data type property must be contained in the list of values of the <b>attributes</b> property of the <a>Finding</a> data type.',
          ),
        ),
      ]),
      userAttributes: v.intersect([
        AttributeListSchema,
        v.pipe(
          v.any(),
          v.description(
            'For a record to match a filter, the value that is specified for this data type property must be contained in the list of values of the <b>userAttributes</b> property of the <a>Finding</a> data type.',
          ),
        ),
      ]),
      creationTimeRange: v.intersect([
        TimestampRangeSchema,
        v.pipe(v.any(), v.description('The time range during which the finding is generated.')),
      ]),
    }),
  ),
  v.description('This data type is used as a request parameter in the <a>ListFindings</a> action.'),
)

export type FindingFilter = v.InferOutput<typeof FindingFilterSchema>

export const ListFindingsRequestSchema = v.partial(
  v.object({
    assessmentRunArns: v.intersect([
      ListParentArnListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARNs of the assessment runs that generate the findings that you want to list.',
        ),
      ),
    ]),
    filter: v.intersect([
      FindingFilterSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>You can use this parameter to specify a subset of data to be included in the action's response.</p> <p>For a record to match a filter, all specified filter attributes must match. When multiple values are specified for a filter attribute, any of the values can match.</p>",
        ),
      ),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the <b>ListFindings</b> action. Subsequent calls to the action fill <b>nextToken</b> in the request with the value of <b>NextToken</b> from the previous response to continue listing data.',
        ),
      ),
    ]),
    maxResults: v.intersect([
      ListMaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'You can use this parameter to indicate the maximum number of items you want in the response. The default value is 10. The maximum value is 500.',
        ),
      ),
    ]),
  }),
)

export type ListFindingsRequest = v.InferOutput<typeof ListFindingsRequestSchema>

export const ListRulesPackagesResponseSchema = v.pipe(
  v.object({
    rulesPackageArns: v.intersect([
      ListReturnedArnListSchema,
      v.pipe(
        v.any(),
        v.description('The list of ARNs that specifies the rules packages returned by the action.'),
      ),
    ]),
    nextToken: v.optional(
      v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            ' When a response is generated, if there is more data to be listed, this parameter is present in the response and contains the value to use for the <b>nextToken</b> parameter in a subsequent pagination request. If there is no more data to be listed, this parameter is set to null.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({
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
  }),
)

export type ListRulesPackagesResponse = v.InferOutput<typeof ListRulesPackagesResponseSchema>

export const ListRulesPackagesRequestSchema = v.partial(
  v.object({
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the <b>ListRulesPackages</b> action. Subsequent calls to the action fill <b>nextToken</b> in the request with the value of <b>NextToken</b> from the previous response to continue listing data.',
        ),
      ),
    ]),
    maxResults: v.intersect([
      ListMaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'You can use this parameter to indicate the maximum number of items you want in the response. The default value is 10. The maximum value is 500.',
        ),
      ),
    ]),
  }),
)

export type ListRulesPackagesRequest = v.InferOutput<typeof ListRulesPackagesRequestSchema>

export const TagListSchema = v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(10))

export type TagList = v.InferOutput<typeof TagListSchema>

export const ListTagsForResourceResponseSchema = v.pipe(
  v.object({
    tags: v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('A collection of key and value pairs.')),
    ]),
  }),
  v.metadata({ examples: [{ tags: [{ key: 'Name', value: 'Example' }] }] }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const ListTagsForResourceRequestSchema = v.object({
  resourceArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description('The ARN that specifies the assessment template whose tags you want to list.'),
    ),
  ]),
})

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const AgentVersionSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type AgentVersion = v.InferOutput<typeof AgentVersionSchema>

export const OperatingSystemSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type OperatingSystem = v.InferOutput<typeof OperatingSystemSchema>

export const KernelVersionSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type KernelVersion = v.InferOutput<typeof KernelVersionSchema>

export const AgentPreviewSchema = v.pipe(
  v.object({
    hostname: v.optional(
      v.intersect([
        HostnameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The hostname of the EC2 instance on which the Amazon Inspector Agent is installed.',
          ),
        ),
      ]),
    ),
    agentId: v.intersect([
      AgentIdSchema,
      v.pipe(v.any(), v.description('The ID of the EC2 instance where the agent is installed.')),
    ]),
    autoScalingGroup: v.optional(
      v.intersect([
        AutoScalingGroupSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Auto Scaling group for the EC2 instance where the agent is installed.',
          ),
        ),
      ]),
    ),
    agentHealth: v.optional(
      v.intersect([
        AgentHealthSchema,
        v.pipe(v.any(), v.description('The health status of the Amazon Inspector Agent.')),
      ]),
    ),
    agentVersion: v.optional(
      v.intersect([
        AgentVersionSchema,
        v.pipe(v.any(), v.description('The version of the Amazon Inspector Agent.')),
      ]),
    ),
    operatingSystem: v.optional(
      v.intersect([
        OperatingSystemSchema,
        v.pipe(
          v.any(),
          v.description(
            'The operating system running on the EC2 instance on which the Amazon Inspector Agent is installed.',
          ),
        ),
      ]),
    ),
    kernelVersion: v.optional(
      v.intersect([
        KernelVersionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The kernel version of the operating system running on the EC2 instance on which the Amazon Inspector Agent is installed.',
          ),
        ),
      ]),
    ),
    ipv4Address: v.optional(
      v.intersect([
        Ipv4AddressSchema,
        v.pipe(
          v.any(),
          v.description(
            'The IP address of the EC2 instance on which the Amazon Inspector Agent is installed.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Used as a response element in the <a>PreviewAgents</a> action.'),
)

export type AgentPreview = v.InferOutput<typeof AgentPreviewSchema>

export const AgentPreviewListSchema = v.pipe(
  v.array(AgentPreviewSchema),
  v.minLength(0),
  v.maxLength(100),
)

export type AgentPreviewList = v.InferOutput<typeof AgentPreviewListSchema>

export const PreviewAgentsResponseSchema = v.pipe(
  v.object({
    agentPreviews: v.intersect([
      AgentPreviewListSchema,
      v.pipe(v.any(), v.description('The resulting list of agents.')),
    ]),
    nextToken: v.optional(
      v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            ' When a response is generated, if there is more data to be listed, this parameter is present in the response and contains the value to use for the <b>nextToken</b> parameter in a subsequent pagination request. If there is no more data to be listed, this parameter is set to null.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ examples: [{ agentPreviews: [{ agentId: 'i-49113b93' }], nextToken: '1' }] }),
)

export type PreviewAgentsResponse = v.InferOutput<typeof PreviewAgentsResponseSchema>

export const PreviewAgentsMaxResultsSchema = v.pipe(v.number(), v.integer())

export type PreviewAgentsMaxResults = v.InferOutput<typeof PreviewAgentsMaxResultsSchema>

export const PreviewAgentsRequestSchema = v.object({
  previewAgentsArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description('The ARN of the assessment target whose agents you want to preview.'),
    ),
  ]),
  nextToken: v.optional(
    v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the <b>PreviewAgents</b> action. Subsequent calls to the action fill <b>nextToken</b> in the request with the value of <b>NextToken</b> from the previous response to continue listing data.',
        ),
      ),
    ]),
  ),
  maxResults: v.optional(
    v.intersect([
      PreviewAgentsMaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'You can use this parameter to indicate the maximum number of items you want in the response. The default value is 10. The maximum value is 500.',
        ),
      ),
    ]),
  ),
})

export type PreviewAgentsRequest = v.InferOutput<typeof PreviewAgentsRequestSchema>

export const RegisterCrossAccountAccessRoleRequestSchema = v.object({
  roleArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN of the IAM role that grants Amazon Inspector access to AWS Services needed to perform security assessments. ',
      ),
    ),
  ]),
})

export type RegisterCrossAccountAccessRoleRequest = v.InferOutput<
  typeof RegisterCrossAccountAccessRoleRequestSchema
>

export const RemoveAttributesFromFindingsResponseSchema = v.pipe(
  v.object({
    failedItems: v.intersect([
      FailedItemsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Attributes details that cannot be described. An error code is provided for each failed item.',
        ),
      ),
    ]),
  }),
  v.metadata({ examples: [{ failedItems: {} }] }),
)

export type RemoveAttributesFromFindingsResponse = v.InferOutput<
  typeof RemoveAttributesFromFindingsResponseSchema
>

export const UserAttributeKeyListSchema = v.pipe(
  v.array(AttributeKeySchema),
  v.minLength(0),
  v.maxLength(10),
)

export type UserAttributeKeyList = v.InferOutput<typeof UserAttributeKeyListSchema>

export const RemoveAttributesFromFindingsRequestSchema = v.object({
  findingArns: v.intersect([
    AddRemoveAttributesFindingArnListSchema,
    v.pipe(
      v.any(),
      v.description('The ARNs that specify the findings that you want to remove attributes from.'),
    ),
  ]),
  attributeKeys: v.intersect([
    UserAttributeKeyListSchema,
    v.pipe(
      v.any(),
      v.description('The array of attribute keys that you want to remove from specified findings.'),
    ),
  ]),
})

export type RemoveAttributesFromFindingsRequest = v.InferOutput<
  typeof RemoveAttributesFromFindingsRequestSchema
>

export const SetTagsForResourceRequestSchema = v.object({
  resourceArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description('The ARN of the assessment template that you want to set tags to.'),
    ),
  ]),
  tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A collection of key and value pairs that you want to set to the assessment template.',
        ),
      ),
    ]),
  ),
})

export type SetTagsForResourceRequest = v.InferOutput<typeof SetTagsForResourceRequestSchema>

export const StartAssessmentRunResponseSchema = v.pipe(
  v.object({
    assessmentRunArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the assessment run that has been started.')),
    ]),
  }),
  v.metadata({
    examples: [
      {
        assessmentRunArn:
          'arn:aws:inspector:us-west-2:123456789012:target/0-nvgVhaxX/template/0-it5r2S4T/run/0-jOoroxyY',
      },
    ],
  }),
)

export type StartAssessmentRunResponse = v.InferOutput<typeof StartAssessmentRunResponseSchema>

export const StartAssessmentRunRequestSchema = v.object({
  assessmentTemplateArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN of the assessment template of the assessment run that you want to start.',
      ),
    ),
  ]),
  assessmentRunName: v.optional(
    v.intersect([
      AssessmentRunNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'You can specify the name for the assessment run. The name must be unique for the assessment template whose ARN is used to start the assessment run.',
        ),
      ),
    ]),
  ),
})

export type StartAssessmentRunRequest = v.InferOutput<typeof StartAssessmentRunRequestSchema>

export const AgentsAlreadyRunningAssessmentExceptionSchema = v.any()

export type AgentsAlreadyRunningAssessmentException = v.InferOutput<
  typeof AgentsAlreadyRunningAssessmentExceptionSchema
>

export const StopActionSchema = v.picklist(['START_EVALUATION', 'SKIP_EVALUATION'])

export type StopAction = v.InferOutput<typeof StopActionSchema>

export const StopAssessmentRunRequestSchema = v.object({
  assessmentRunArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The ARN of the assessment run that you want to stop.')),
  ]),
  stopAction: v.optional(
    v.intersect([
      StopActionSchema,
      v.pipe(
        v.any(),
        v.description(
          'An input option that can be set to either START_EVALUATION or SKIP_EVALUATION. START_EVALUATION (the default value), stops the AWS agent from collecting data and begins the results evaluation and the findings generation process. SKIP_EVALUATION cancels the assessment run immediately, after which no findings are generated.',
        ),
      ),
    ]),
  ),
})

export type StopAssessmentRunRequest = v.InferOutput<typeof StopAssessmentRunRequestSchema>

export const SubscribeToEventRequestSchema = v.object({
  resourceArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN of the assessment template that is used during the event for which you want to receive SNS notifications.',
      ),
    ),
  ]),
  event: v.intersect([
    InspectorEventSchema,
    v.pipe(v.any(), v.description('The event for which you want to receive SNS notifications.')),
  ]),
  topicArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description('The ARN of the SNS topic to which the SNS notifications are sent.'),
    ),
  ]),
})

export type SubscribeToEventRequest = v.InferOutput<typeof SubscribeToEventRequestSchema>

export const UnsubscribeFromEventRequestSchema = v.object({
  resourceArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN of the assessment template that is used during the event for which you want to stop receiving SNS notifications.',
      ),
    ),
  ]),
  event: v.intersect([
    InspectorEventSchema,
    v.pipe(
      v.any(),
      v.description('The event for which you want to stop receiving SNS notifications.'),
    ),
  ]),
  topicArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The ARN of the SNS topic to which SNS notifications are sent.')),
  ]),
})

export type UnsubscribeFromEventRequest = v.InferOutput<typeof UnsubscribeFromEventRequestSchema>

export const UpdateAssessmentTargetRequestSchema = v.object({
  assessmentTargetArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The ARN of the assessment target that you want to update.')),
  ]),
  assessmentTargetName: v.intersect([
    AssessmentTargetNameSchema,
    v.pipe(v.any(), v.description('The name of the assessment target that you want to update.')),
  ]),
  resourceGroupArn: v.optional(
    v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the resource group that is used to specify the new resource group to associate with the assessment target.',
        ),
      ),
    ]),
  ),
})

export type UpdateAssessmentTargetRequest = v.InferOutput<
  typeof UpdateAssessmentTargetRequestSchema
>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetInspectorServiceAddAttributesToFindingsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('InspectorService.AddAttributesToFindings'),
  }),
  json: AddAttributesToFindingsRequestSchema,
  response: AddAttributesToFindingsResponseSchema,
})

export const postXAmzTargetInspectorServiceCreateAssessmentTargetHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('InspectorService.CreateAssessmentTarget'),
  }),
  json: CreateAssessmentTargetRequestSchema,
  response: CreateAssessmentTargetResponseSchema,
})

export const postXAmzTargetInspectorServiceCreateAssessmentTemplateHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('InspectorService.CreateAssessmentTemplate'),
  }),
  json: CreateAssessmentTemplateRequestSchema,
  response: CreateAssessmentTemplateResponseSchema,
})

export const postXAmzTargetInspectorServiceCreateExclusionsPreviewHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('InspectorService.CreateExclusionsPreview'),
  }),
  json: CreateExclusionsPreviewRequestSchema,
  response: CreateExclusionsPreviewResponseSchema,
})

export const postXAmzTargetInspectorServiceCreateResourceGroupHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('InspectorService.CreateResourceGroup'),
  }),
  json: CreateResourceGroupRequestSchema,
  response: CreateResourceGroupResponseSchema,
})

export const postXAmzTargetInspectorServiceDeleteAssessmentRunHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('InspectorService.DeleteAssessmentRun'),
  }),
  json: DeleteAssessmentRunRequestSchema,
})

export const postXAmzTargetInspectorServiceDeleteAssessmentTargetHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('InspectorService.DeleteAssessmentTarget'),
  }),
  json: DeleteAssessmentTargetRequestSchema,
})

export const postXAmzTargetInspectorServiceDeleteAssessmentTemplateHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('InspectorService.DeleteAssessmentTemplate'),
  }),
  json: DeleteAssessmentTemplateRequestSchema,
})

export const postXAmzTargetInspectorServiceDescribeAssessmentRunsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('InspectorService.DescribeAssessmentRuns'),
  }),
  json: DescribeAssessmentRunsRequestSchema,
  response: DescribeAssessmentRunsResponseSchema,
})

export const postXAmzTargetInspectorServiceDescribeAssessmentTargetsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('InspectorService.DescribeAssessmentTargets'),
  }),
  json: DescribeAssessmentTargetsRequestSchema,
  response: DescribeAssessmentTargetsResponseSchema,
})

export const postXAmzTargetInspectorServiceDescribeAssessmentTemplatesHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('InspectorService.DescribeAssessmentTemplates'),
  }),
  json: DescribeAssessmentTemplatesRequestSchema,
  response: DescribeAssessmentTemplatesResponseSchema,
})

export const postXAmzTargetInspectorServiceDescribeCrossAccountAccessRoleHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('InspectorService.DescribeCrossAccountAccessRole'),
  }),
  response: DescribeCrossAccountAccessRoleResponseSchema,
})

export const postXAmzTargetInspectorServiceDescribeExclusionsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('InspectorService.DescribeExclusions'),
  }),
  json: DescribeExclusionsRequestSchema,
  response: DescribeExclusionsResponseSchema,
})

export const postXAmzTargetInspectorServiceDescribeFindingsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('InspectorService.DescribeFindings'),
  }),
  json: DescribeFindingsRequestSchema,
  response: DescribeFindingsResponseSchema,
})

export const postXAmzTargetInspectorServiceDescribeResourceGroupsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('InspectorService.DescribeResourceGroups'),
  }),
  json: DescribeResourceGroupsRequestSchema,
  response: DescribeResourceGroupsResponseSchema,
})

export const postXAmzTargetInspectorServiceDescribeRulesPackagesHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('InspectorService.DescribeRulesPackages'),
  }),
  json: DescribeRulesPackagesRequestSchema,
  response: DescribeRulesPackagesResponseSchema,
})

export const postXAmzTargetInspectorServiceGetAssessmentReportHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('InspectorService.GetAssessmentReport'),
  }),
  json: GetAssessmentReportRequestSchema,
  response: GetAssessmentReportResponseSchema,
})

export const postXAmzTargetInspectorServiceGetExclusionsPreviewHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('InspectorService.GetExclusionsPreview'),
  }),
  json: GetExclusionsPreviewRequestSchema,
  response: GetExclusionsPreviewResponseSchema,
})

export const postXAmzTargetInspectorServiceGetTelemetryMetadataHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('InspectorService.GetTelemetryMetadata'),
  }),
  json: GetTelemetryMetadataRequestSchema,
  response: GetTelemetryMetadataResponseSchema,
})

export const postXAmzTargetInspectorServiceListAssessmentRunAgentsHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('InspectorService.ListAssessmentRunAgents'),
  }),
  json: ListAssessmentRunAgentsRequestSchema,
  response: ListAssessmentRunAgentsResponseSchema,
})

export const postXAmzTargetInspectorServiceListAssessmentRunsHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('InspectorService.ListAssessmentRuns'),
  }),
  json: ListAssessmentRunsRequestSchema,
  response: ListAssessmentRunsResponseSchema,
})

export const postXAmzTargetInspectorServiceListAssessmentTargetsHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('InspectorService.ListAssessmentTargets'),
  }),
  json: ListAssessmentTargetsRequestSchema,
  response: ListAssessmentTargetsResponseSchema,
})

export const postXAmzTargetInspectorServiceListAssessmentTemplatesHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('InspectorService.ListAssessmentTemplates'),
  }),
  json: ListAssessmentTemplatesRequestSchema,
  response: ListAssessmentTemplatesResponseSchema,
})

export const postXAmzTargetInspectorServiceListEventSubscriptionsHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('InspectorService.ListEventSubscriptions'),
  }),
  json: ListEventSubscriptionsRequestSchema,
  response: ListEventSubscriptionsResponseSchema,
})

export const postXAmzTargetInspectorServiceListExclusionsHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('InspectorService.ListExclusions'),
  }),
  json: ListExclusionsRequestSchema,
  response: ListExclusionsResponseSchema,
})

export const postXAmzTargetInspectorServiceListFindingsHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('InspectorService.ListFindings'),
  }),
  json: ListFindingsRequestSchema,
  response: ListFindingsResponseSchema,
})

export const postXAmzTargetInspectorServiceListRulesPackagesHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('InspectorService.ListRulesPackages'),
  }),
  json: ListRulesPackagesRequestSchema,
  response: ListRulesPackagesResponseSchema,
})

export const postXAmzTargetInspectorServiceListTagsForResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('InspectorService.ListTagsForResource'),
  }),
  json: ListTagsForResourceRequestSchema,
  response: ListTagsForResourceResponseSchema,
})

export const postXAmzTargetInspectorServicePreviewAgentsHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('InspectorService.PreviewAgents'),
  }),
  json: PreviewAgentsRequestSchema,
  response: PreviewAgentsResponseSchema,
})

export const postXAmzTargetInspectorServiceRegisterCrossAccountAccessRoleHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('InspectorService.RegisterCrossAccountAccessRole'),
  }),
  json: RegisterCrossAccountAccessRoleRequestSchema,
})

export const postXAmzTargetInspectorServiceRemoveAttributesFromFindingsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('InspectorService.RemoveAttributesFromFindings'),
  }),
  json: RemoveAttributesFromFindingsRequestSchema,
  response: RemoveAttributesFromFindingsResponseSchema,
})

export const postXAmzTargetInspectorServiceSetTagsForResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('InspectorService.SetTagsForResource'),
  }),
  json: SetTagsForResourceRequestSchema,
})

export const postXAmzTargetInspectorServiceStartAssessmentRunHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('InspectorService.StartAssessmentRun'),
  }),
  json: StartAssessmentRunRequestSchema,
  response: StartAssessmentRunResponseSchema,
})

export const postXAmzTargetInspectorServiceStopAssessmentRunHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('InspectorService.StopAssessmentRun'),
  }),
  json: StopAssessmentRunRequestSchema,
})

export const postXAmzTargetInspectorServiceSubscribeToEventHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('InspectorService.SubscribeToEvent'),
  }),
  json: SubscribeToEventRequestSchema,
})

export const postXAmzTargetInspectorServiceUnsubscribeFromEventHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('InspectorService.UnsubscribeFromEvent'),
  }),
  json: UnsubscribeFromEventRequestSchema,
})

export const postXAmzTargetInspectorServiceUpdateAssessmentTargetHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('InspectorService.UpdateAssessmentTarget'),
  }),
  json: UpdateAssessmentTargetRequestSchema,
})
