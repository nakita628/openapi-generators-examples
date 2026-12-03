import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const FailedItemErrorCodeSchema = type(
  "'INVALID_ARN' | 'DUPLICATE_ARN' | 'ITEM_DOES_NOT_EXIST' | 'ACCESS_DENIED' | 'LIMIT_EXCEEDED' | 'INTERNAL_ERROR'",
).configure({ ref: 'FailedItemErrorCode' })

export type FailedItemErrorCode = typeof FailedItemErrorCodeSchema.infer

export const BoolSchema = type('boolean').configure({ ref: 'Bool' })

export type Bool = typeof BoolSchema.infer

export const FailedItemDetailsSchema = type({
  failureCode: type(FailedItemErrorCodeSchema).and(
    type('unknown').describe('The status code of a failed item.'),
  ),
  retryable: type(BoolSchema).and(
    type('unknown').describe(
      'Indicates whether you can immediately retry a request for this item for a specified resource.',
    ),
  ),
})
  .describe('Includes details about the failed items.')
  .configure({ ref: 'FailedItemDetails' })

export type FailedItemDetails = typeof FailedItemDetailsSchema.infer

export const FailedItemsSchema = type({ '[string]': FailedItemDetailsSchema }).configure({
  ref: 'FailedItems',
})

export type FailedItems = typeof FailedItemsSchema.infer

export const AddAttributesToFindingsResponseSchema = type({
  failedItems: type(FailedItemsSchema).and(
    type('unknown').describe(
      'Attribute details that cannot be described. An error code is provided for each failed item.',
    ),
  ),
}).configure({ ref: 'AddAttributesToFindingsResponse' })

export type AddAttributesToFindingsResponse = typeof AddAttributesToFindingsResponseSchema.infer

export const ArnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
  .configure({ ref: 'Arn' })

export type Arn = typeof ArnSchema.infer

export const AddRemoveAttributesFindingArnListSchema = type(type(ArnSchema).array())
  .and(type('1 <= unknown[] <= 10'))
  .configure({ ref: 'AddRemoveAttributesFindingArnList' })

export type AddRemoveAttributesFindingArnList = typeof AddRemoveAttributesFindingArnListSchema.infer

export const AttributeKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'AttributeKey' })

export type AttributeKey = typeof AttributeKeySchema.infer

export const AttributeValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'AttributeValue' })

export type AttributeValue = typeof AttributeValueSchema.infer

export const AttributeSchema = type({
  key: type(AttributeKeySchema).and(type('unknown').describe('The attribute key.')),
  'value?': type(AttributeValueSchema).and(
    type('unknown').describe('The value assigned to the attribute key.'),
  ),
})
  .describe(
    'This data type is used as a request parameter in the <a>AddAttributesToFindings</a> and <a>CreateAssessmentTemplate</a> actions.',
  )
  .configure({ ref: 'Attribute' })

export type Attribute = typeof AttributeSchema.infer

export const UserAttributeListSchema = type(type(AttributeSchema).array())
  .and(type('0 <= unknown[] <= 10'))
  .configure({ ref: 'UserAttributeList' })

export type UserAttributeList = typeof UserAttributeListSchema.infer

export const AddAttributesToFindingsRequestSchema = type({
  findingArns: type(AddRemoveAttributesFindingArnListSchema).and(
    type('unknown').describe(
      'The ARNs that specify the findings that you want to assign attributes to.',
    ),
  ),
  attributes: type(UserAttributeListSchema).and(
    type('unknown').describe(
      'The array of attributes that you want to assign to specified findings.',
    ),
  ),
}).configure({ ref: 'AddAttributesToFindingsRequest' })

export type AddAttributesToFindingsRequest = typeof AddAttributesToFindingsRequestSchema.infer

export const InternalExceptionSchema = type('unknown').configure({ ref: 'InternalException' })

export type InternalException = typeof InternalExceptionSchema.infer

export const InvalidInputExceptionSchema = type('unknown').configure({
  ref: 'InvalidInputException',
})

export type InvalidInputException = typeof InvalidInputExceptionSchema.infer

export const AccessDeniedExceptionSchema = type('unknown').configure({
  ref: 'AccessDeniedException',
})

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const NoSuchEntityExceptionSchema = type('unknown').configure({
  ref: 'NoSuchEntityException',
})

export type NoSuchEntityException = typeof NoSuchEntityExceptionSchema.infer

export const ServiceTemporarilyUnavailableExceptionSchema = type('unknown').configure({
  ref: 'ServiceTemporarilyUnavailableException',
})

export type ServiceTemporarilyUnavailableException =
  typeof ServiceTemporarilyUnavailableExceptionSchema.infer

export const CreateAssessmentTargetResponseSchema = type({
  assessmentTargetArn: type(ArnSchema).and(
    type('unknown').describe('The ARN that specifies the assessment target that is created.'),
  ),
}).configure({ ref: 'CreateAssessmentTargetResponse' })

export type CreateAssessmentTargetResponse = typeof CreateAssessmentTargetResponseSchema.infer

export const AssessmentTargetNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
  .configure({ ref: 'AssessmentTargetName' })

export type AssessmentTargetName = typeof AssessmentTargetNameSchema.infer

export const CreateAssessmentTargetRequestSchema = type({
  assessmentTargetName: type(AssessmentTargetNameSchema).and(
    type('unknown').describe(
      'The user-defined name that identifies the assessment target that you want to create. The name must be unique within the AWS account.',
    ),
  ),
  'resourceGroupArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The ARN that specifies the resource group that is used to create the assessment target. If resourceGroupArn is not specified, all EC2 instances in the current AWS account and region are included in the assessment target.',
    ),
  ),
}).configure({ ref: 'CreateAssessmentTargetRequest' })

export type CreateAssessmentTargetRequest = typeof CreateAssessmentTargetRequestSchema.infer

export const LimitExceededExceptionSchema = type('unknown').configure({
  ref: 'LimitExceededException',
})

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const InvalidCrossAccountRoleExceptionSchema = type('unknown').configure({
  ref: 'InvalidCrossAccountRoleException',
})

export type InvalidCrossAccountRoleException = typeof InvalidCrossAccountRoleExceptionSchema.infer

export const CreateAssessmentTemplateResponseSchema = type({
  assessmentTemplateArn: type(ArnSchema).and(
    type('unknown').describe('The ARN that specifies the assessment template that is created.'),
  ),
}).configure({ ref: 'CreateAssessmentTemplateResponse' })

export type CreateAssessmentTemplateResponse = typeof CreateAssessmentTemplateResponseSchema.infer

export const AssessmentTemplateNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
  .configure({ ref: 'AssessmentTemplateName' })

export type AssessmentTemplateName = typeof AssessmentTemplateNameSchema.infer

export const AssessmentRunDurationSchema = type(
  'number.integer >= 180 & number.integer <= 86400',
).configure({ ref: 'AssessmentRunDuration' })

export type AssessmentRunDuration = typeof AssessmentRunDurationSchema.infer

export const AssessmentTemplateRulesPackageArnListSchema = type(type(ArnSchema).array())
  .and(type('0 <= unknown[] <= 50'))
  .configure({ ref: 'AssessmentTemplateRulesPackageArnList' })

export type AssessmentTemplateRulesPackageArnList =
  typeof AssessmentTemplateRulesPackageArnListSchema.infer

export const CreateAssessmentTemplateRequestSchema = type({
  assessmentTargetArn: type(ArnSchema).and(
    type('unknown').describe(
      'The ARN that specifies the assessment target for which you want to create the assessment template.',
    ),
  ),
  assessmentTemplateName: type(AssessmentTemplateNameSchema).and(
    type('unknown').describe(
      'The user-defined name that identifies the assessment template that you want to create. You can create several assessment templates for an assessment target. The names of the assessment templates that correspond to a particular assessment target must be unique.',
    ),
  ),
  durationInSeconds: type(AssessmentRunDurationSchema).and(
    type('unknown').describe('The duration of the assessment run in seconds.'),
  ),
  rulesPackageArns: type(AssessmentTemplateRulesPackageArnListSchema).and(
    type('unknown').describe(
      'The ARNs that specify the rules packages that you want to attach to the assessment template.',
    ),
  ),
  'userAttributesForFindings?': type(UserAttributeListSchema).and(
    type('unknown').describe(
      'The user-defined attributes that are assigned to every finding that is generated by the assessment run that uses this assessment template. An attribute is a key and value pair (an <a>Attribute</a> object). Within an assessment template, each key must be unique.',
    ),
  ),
}).configure({ ref: 'CreateAssessmentTemplateRequest' })

export type CreateAssessmentTemplateRequest = typeof CreateAssessmentTemplateRequestSchema.infer

export const UUIDSchema = type('string')
  .and(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/)
  .configure({ ref: 'UUID' })

export type UUID = typeof UUIDSchema.infer

export const CreateExclusionsPreviewResponseSchema = type({
  previewToken: type(UUIDSchema).and(
    type('unknown').describe(
      'Specifies the unique identifier of the requested exclusions preview. You can use the unique identifier to retrieve the exclusions preview when running the GetExclusionsPreview API.',
    ),
  ),
}).configure({ ref: 'CreateExclusionsPreviewResponse' })

export type CreateExclusionsPreviewResponse = typeof CreateExclusionsPreviewResponseSchema.infer

export const CreateExclusionsPreviewRequestSchema = type({
  assessmentTemplateArn: type(ArnSchema).and(
    type('unknown').describe(
      'The ARN that specifies the assessment template for which you want to create an exclusions preview.',
    ),
  ),
}).configure({ ref: 'CreateExclusionsPreviewRequest' })

export type CreateExclusionsPreviewRequest = typeof CreateExclusionsPreviewRequestSchema.infer

export const PreviewGenerationInProgressExceptionSchema = type('unknown').configure({
  ref: 'PreviewGenerationInProgressException',
})

export type PreviewGenerationInProgressException =
  typeof PreviewGenerationInProgressExceptionSchema.infer

export const CreateResourceGroupResponseSchema = type({
  resourceGroupArn: type(ArnSchema).and(
    type('unknown').describe('The ARN that specifies the resource group that is created.'),
  ),
}).configure({ ref: 'CreateResourceGroupResponse' })

export type CreateResourceGroupResponse = typeof CreateResourceGroupResponseSchema.infer

export const TagKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'TagKey' })

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'TagValue' })

export type TagValue = typeof TagValueSchema.infer

export const ResourceGroupTagSchema = type({
  key: type(TagKeySchema).and(type('unknown').describe('A tag key.')),
  'value?': type(TagValueSchema).and(type('unknown').describe('The value assigned to a tag key.')),
})
  .describe('This data type is used as one of the elements of the <a>ResourceGroup</a> data type.')
  .configure({ ref: 'ResourceGroupTag' })

export type ResourceGroupTag = typeof ResourceGroupTagSchema.infer

export const ResourceGroupTagsSchema = type(type(ResourceGroupTagSchema).array())
  .and(type('1 <= unknown[] <= 10'))
  .configure({ ref: 'ResourceGroupTags' })

export type ResourceGroupTags = typeof ResourceGroupTagsSchema.infer

export const CreateResourceGroupRequestSchema = type({
  resourceGroupTags: type(ResourceGroupTagsSchema).and(
    type('unknown').describe(
      '<p>A collection of keys and an array of possible values, \'[{"key":"key1","values":["Value1","Value2"]},{"key":"Key2","values":["Value3"]}]\'.</p> <p>For example,\'[{"key":"Name","values":["TestEC2Instance"]}]\'.</p>',
    ),
  ),
}).configure({ ref: 'CreateResourceGroupRequest' })

export type CreateResourceGroupRequest = typeof CreateResourceGroupRequestSchema.infer

export const DeleteAssessmentRunRequestSchema = type({
  assessmentRunArn: type(ArnSchema).and(
    type('unknown').describe('The ARN that specifies the assessment run that you want to delete.'),
  ),
}).configure({ ref: 'DeleteAssessmentRunRequest' })

export type DeleteAssessmentRunRequest = typeof DeleteAssessmentRunRequestSchema.infer

export const AssessmentRunInProgressExceptionSchema = type('unknown').configure({
  ref: 'AssessmentRunInProgressException',
})

export type AssessmentRunInProgressException = typeof AssessmentRunInProgressExceptionSchema.infer

export const DeleteAssessmentTargetRequestSchema = type({
  assessmentTargetArn: type(ArnSchema).and(
    type('unknown').describe(
      'The ARN that specifies the assessment target that you want to delete.',
    ),
  ),
}).configure({ ref: 'DeleteAssessmentTargetRequest' })

export type DeleteAssessmentTargetRequest = typeof DeleteAssessmentTargetRequestSchema.infer

export const DeleteAssessmentTemplateRequestSchema = type({
  assessmentTemplateArn: type(ArnSchema).and(
    type('unknown').describe(
      'The ARN that specifies the assessment template that you want to delete.',
    ),
  ),
}).configure({ ref: 'DeleteAssessmentTemplateRequest' })

export type DeleteAssessmentTemplateRequest = typeof DeleteAssessmentTemplateRequestSchema.infer

export const AssessmentRunNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
  .configure({ ref: 'AssessmentRunName' })

export type AssessmentRunName = typeof AssessmentRunNameSchema.infer

export const AssessmentRunStateSchema = type(
  "'CREATED' | 'START_DATA_COLLECTION_PENDING' | 'START_DATA_COLLECTION_IN_PROGRESS' | 'COLLECTING_DATA' | 'STOP_DATA_COLLECTION_PENDING' | 'DATA_COLLECTED' | 'START_EVALUATING_RULES_PENDING' | 'EVALUATING_RULES' | 'FAILED' | 'ERROR' | 'COMPLETED' | 'COMPLETED_WITH_ERRORS' | 'CANCELED'",
).configure({ ref: 'AssessmentRunState' })

export type AssessmentRunState = typeof AssessmentRunStateSchema.infer

export const AssessmentRulesPackageArnListSchema = type(type(ArnSchema).array())
  .and(type('1 <= unknown[] <= 50'))
  .configure({ ref: 'AssessmentRulesPackageArnList' })

export type AssessmentRulesPackageArnList = typeof AssessmentRulesPackageArnListSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'Timestamp' })

export type Timestamp = typeof TimestampSchema.infer

export const AssessmentRunStateChangeSchema = type({
  stateChangedAt: type(TimestampSchema).and(
    type('unknown').describe('The last time the assessment run state changed.'),
  ),
  state: type(AssessmentRunStateSchema).and(type('unknown').describe('The assessment run state.')),
})
  .describe('Used as one of the elements of the <a>AssessmentRun</a> data type.')
  .configure({ ref: 'AssessmentRunStateChange' })

export type AssessmentRunStateChange = typeof AssessmentRunStateChangeSchema.infer

export const AssessmentRunStateChangeListSchema = type(type(AssessmentRunStateChangeSchema).array())
  .and(type('0 <= unknown[] <= 50'))
  .configure({ ref: 'AssessmentRunStateChangeList' })

export type AssessmentRunStateChangeList = typeof AssessmentRunStateChangeListSchema.infer

export const InspectorEventSchema = type(
  "'ASSESSMENT_RUN_STARTED' | 'ASSESSMENT_RUN_COMPLETED' | 'ASSESSMENT_RUN_STATE_CHANGED' | 'FINDING_REPORTED' | 'OTHER'",
).configure({ ref: 'InspectorEvent' })

export type InspectorEvent = typeof InspectorEventSchema.infer

export const MessageSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
  .configure({ ref: 'Message' })

export type Message = typeof MessageSchema.infer

export const AssessmentRunNotificationSnsStatusCodeSchema = type(
  "'SUCCESS' | 'TOPIC_DOES_NOT_EXIST' | 'ACCESS_DENIED' | 'INTERNAL_ERROR'",
).configure({ ref: 'AssessmentRunNotificationSnsStatusCode' })

export type AssessmentRunNotificationSnsStatusCode =
  typeof AssessmentRunNotificationSnsStatusCodeSchema.infer

export const AssessmentRunNotificationSchema = type({
  date: type(TimestampSchema).and(type('unknown').describe('The date of the notification.')),
  event: type(InspectorEventSchema).and(
    type('unknown').describe('The event for which a notification is sent.'),
  ),
  'message?': type(MessageSchema).and(
    type('unknown').describe('The message included in the notification.'),
  ),
  error: type(BoolSchema).and(
    type('unknown').describe(
      'The Boolean value that specifies whether the notification represents an error.',
    ),
  ),
  'snsTopicArn?': type(ArnSchema).and(
    type('unknown').describe('The SNS topic to which the SNS notification is sent.'),
  ),
  'snsPublishStatusCode?': type(AssessmentRunNotificationSnsStatusCodeSchema).and(
    type('unknown').describe('The status code of the SNS notification.'),
  ),
})
  .describe('Used as one of the elements of the <a>AssessmentRun</a> data type.')
  .configure({ ref: 'AssessmentRunNotification' })

export type AssessmentRunNotification = typeof AssessmentRunNotificationSchema.infer

export const AssessmentRunNotificationListSchema = type(
  type(AssessmentRunNotificationSchema).array(),
)
  .and(type('0 <= unknown[] <= 50'))
  .configure({ ref: 'AssessmentRunNotificationList' })

export type AssessmentRunNotificationList = typeof AssessmentRunNotificationListSchema.infer

export const FindingCountSchema = type('number.integer').configure({ ref: 'FindingCount' })

export type FindingCount = typeof FindingCountSchema.infer

export const AssessmentRunFindingCountsSchema = type({ '[string]': FindingCountSchema }).configure({
  ref: 'AssessmentRunFindingCounts',
})

export type AssessmentRunFindingCounts = typeof AssessmentRunFindingCountsSchema.infer

export const AssessmentRunSchema = type({
  arn: type(ArnSchema).and(type('unknown').describe('The ARN of the assessment run.')),
  name: type(AssessmentRunNameSchema).and(
    type('unknown').describe('The auto-generated name for the assessment run.'),
  ),
  assessmentTemplateArn: type(ArnSchema).and(
    type('unknown').describe(
      'The ARN of the assessment template that is associated with the assessment run.',
    ),
  ),
  state: type(AssessmentRunStateSchema).and(
    type('unknown').describe('The state of the assessment run.'),
  ),
  durationInSeconds: type(AssessmentRunDurationSchema).and(
    type('unknown').describe('The duration of the assessment run.'),
  ),
  rulesPackageArns: type(AssessmentRulesPackageArnListSchema).and(
    type('unknown').describe('The rules packages selected for the assessment run.'),
  ),
  userAttributesForFindings: type(UserAttributeListSchema).and(
    type('unknown').describe(
      'The user-defined attributes that are assigned to every generated finding.',
    ),
  ),
  createdAt: type(TimestampSchema).and(
    type('unknown').describe('The time when <a>StartAssessmentRun</a> was called.'),
  ),
  'startedAt?': type(TimestampSchema).and(
    type('unknown').describe('The time when <a>StartAssessmentRun</a> was called.'),
  ),
  'completedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The assessment run completion time that corresponds to the rules packages evaluation completion time or failure.',
    ),
  ),
  stateChangedAt: type(TimestampSchema).and(
    type('unknown').describe("The last time when the assessment run's state changed."),
  ),
  dataCollected: type(BoolSchema).and(
    type('unknown').describe(
      'A Boolean value (true or false) that specifies whether the process of collecting data from the agents is completed.',
    ),
  ),
  stateChanges: type(AssessmentRunStateChangeListSchema).and(
    type('unknown').describe('A list of the assessment run state changes.'),
  ),
  notifications: type(AssessmentRunNotificationListSchema).and(
    type('unknown').describe(
      'A list of notifications for the event subscriptions. A notification about a particular generated finding is added to this list only once.',
    ),
  ),
  findingCounts: type(AssessmentRunFindingCountsSchema).and(
    type('unknown').describe('Provides a total count of generated findings per severity.'),
  ),
})
  .describe(
    '<p>A snapshot of an Amazon Inspector assessment run that contains the findings of the assessment run .</p> <p>Used as the response element in the <a>DescribeAssessmentRuns</a> action.</p>',
  )
  .configure({ ref: 'AssessmentRun' })

export type AssessmentRun = typeof AssessmentRunSchema.infer

export const AssessmentRunListSchema = type(type(AssessmentRunSchema).array())
  .and(type('0 <= unknown[] <= 10'))
  .configure({ ref: 'AssessmentRunList' })

export type AssessmentRunList = typeof AssessmentRunListSchema.infer

export const DescribeAssessmentRunsResponseSchema = type({
  assessmentRuns: type(AssessmentRunListSchema).and(
    type('unknown').describe('Information about the assessment run.'),
  ),
  failedItems: type(FailedItemsSchema).and(
    type('unknown').describe(
      'Assessment run details that cannot be described. An error code is provided for each failed item.',
    ),
  ),
}).configure({ ref: 'DescribeAssessmentRunsResponse' })

export type DescribeAssessmentRunsResponse = typeof DescribeAssessmentRunsResponseSchema.infer

export const BatchDescribeArnListSchema = type(type(ArnSchema).array())
  .and(type('1 <= unknown[] <= 10'))
  .configure({ ref: 'BatchDescribeArnList' })

export type BatchDescribeArnList = typeof BatchDescribeArnListSchema.infer

export const DescribeAssessmentRunsRequestSchema = type({
  assessmentRunArns: type(BatchDescribeArnListSchema).and(
    type('unknown').describe(
      'The ARN that specifies the assessment run that you want to describe.',
    ),
  ),
}).configure({ ref: 'DescribeAssessmentRunsRequest' })

export type DescribeAssessmentRunsRequest = typeof DescribeAssessmentRunsRequestSchema.infer

export const AssessmentTargetSchema = type({
  arn: type(ArnSchema).and(
    type('unknown').describe('The ARN that specifies the Amazon Inspector assessment target.'),
  ),
  name: type(AssessmentTargetNameSchema).and(
    type('unknown').describe('The name of the Amazon Inspector assessment target.'),
  ),
  'resourceGroupArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The ARN that specifies the resource group that is associated with the assessment target.',
    ),
  ),
  createdAt: type(TimestampSchema).and(
    type('unknown').describe('The time at which the assessment target is created.'),
  ),
  updatedAt: type(TimestampSchema).and(
    type('unknown').describe('The time at which <a>UpdateAssessmentTarget</a> is called.'),
  ),
})
  .describe(
    'Contains information about an Amazon Inspector application. This data type is used as the response element in the <a>DescribeAssessmentTargets</a> action.',
  )
  .configure({ ref: 'AssessmentTarget' })

export type AssessmentTarget = typeof AssessmentTargetSchema.infer

export const AssessmentTargetListSchema = type(type(AssessmentTargetSchema).array())
  .and(type('0 <= unknown[] <= 10'))
  .configure({ ref: 'AssessmentTargetList' })

export type AssessmentTargetList = typeof AssessmentTargetListSchema.infer

export const DescribeAssessmentTargetsResponseSchema = type({
  assessmentTargets: type(AssessmentTargetListSchema).and(
    type('unknown').describe('Information about the assessment targets.'),
  ),
  failedItems: type(FailedItemsSchema).and(
    type('unknown').describe(
      'Assessment target details that cannot be described. An error code is provided for each failed item.',
    ),
  ),
}).configure({ ref: 'DescribeAssessmentTargetsResponse' })

export type DescribeAssessmentTargetsResponse = typeof DescribeAssessmentTargetsResponseSchema.infer

export const DescribeAssessmentTargetsRequestSchema = type({
  assessmentTargetArns: type(BatchDescribeArnListSchema).and(
    type('unknown').describe(
      'The ARNs that specifies the assessment targets that you want to describe.',
    ),
  ),
}).configure({ ref: 'DescribeAssessmentTargetsRequest' })

export type DescribeAssessmentTargetsRequest = typeof DescribeAssessmentTargetsRequestSchema.infer

export const ArnCountSchema = type('number.integer').configure({ ref: 'ArnCount' })

export type ArnCount = typeof ArnCountSchema.infer

export const AssessmentTemplateSchema = type({
  arn: type(ArnSchema).and(type('unknown').describe('The ARN of the assessment template.')),
  name: type(AssessmentTemplateNameSchema).and(
    type('unknown').describe('The name of the assessment template.'),
  ),
  assessmentTargetArn: type(ArnSchema).and(
    type('unknown').describe(
      'The ARN of the assessment target that corresponds to this assessment template.',
    ),
  ),
  durationInSeconds: type(AssessmentRunDurationSchema).and(
    type('unknown').describe(
      'The duration in seconds specified for this assessment template. The default value is 3600 seconds (one hour). The maximum value is 86400 seconds (one day).',
    ),
  ),
  rulesPackageArns: type(AssessmentTemplateRulesPackageArnListSchema).and(
    type('unknown').describe('The rules packages that are specified for this assessment template.'),
  ),
  userAttributesForFindings: type(UserAttributeListSchema).and(
    type('unknown').describe(
      'The user-defined attributes that are assigned to every generated finding from the assessment run that uses this assessment template.',
    ),
  ),
  'lastAssessmentRunArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the most recent assessment run associated with this assessment template. This value exists only when the value of assessmentRunCount is greaterpa than zero.',
    ),
  ),
  assessmentRunCount: type(ArnCountSchema).and(
    type('unknown').describe(
      'The number of existing assessment runs associated with this assessment template. This value can be zero or a positive integer.',
    ),
  ),
  createdAt: type(TimestampSchema).and(
    type('unknown').describe('The time at which the assessment template is created.'),
  ),
})
  .describe(
    'Contains information about an Amazon Inspector assessment template. This data type is used as the response element in the <a>DescribeAssessmentTemplates</a> action.',
  )
  .configure({ ref: 'AssessmentTemplate' })

export type AssessmentTemplate = typeof AssessmentTemplateSchema.infer

export const AssessmentTemplateListSchema = type(type(AssessmentTemplateSchema).array())
  .and(type('0 <= unknown[] <= 10'))
  .configure({ ref: 'AssessmentTemplateList' })

export type AssessmentTemplateList = typeof AssessmentTemplateListSchema.infer

export const DescribeAssessmentTemplatesResponseSchema = type({
  assessmentTemplates: type(AssessmentTemplateListSchema).and(
    type('unknown').describe('Information about the assessment templates.'),
  ),
  failedItems: type(FailedItemsSchema).and(
    type('unknown').describe(
      'Assessment template details that cannot be described. An error code is provided for each failed item.',
    ),
  ),
}).configure({ ref: 'DescribeAssessmentTemplatesResponse' })

export type DescribeAssessmentTemplatesResponse =
  typeof DescribeAssessmentTemplatesResponseSchema.infer

export const DescribeAssessmentTemplatesRequestSchema = type({
  assessmentTemplateArns: BatchDescribeArnListSchema,
}).configure({ ref: 'DescribeAssessmentTemplatesRequest' })

export type DescribeAssessmentTemplatesRequest =
  typeof DescribeAssessmentTemplatesRequestSchema.infer

export const DescribeCrossAccountAccessRoleResponseSchema = type({
  roleArn: type(ArnSchema).and(
    type('unknown').describe(
      'The ARN that specifies the IAM role that Amazon Inspector uses to access your AWS account.',
    ),
  ),
  valid: type(BoolSchema).and(
    type('unknown').describe(
      'A Boolean value that specifies whether the IAM role has the necessary policies attached to enable Amazon Inspector to access your AWS account.',
    ),
  ),
  registeredAt: type(TimestampSchema).and(
    type('unknown').describe('The date when the cross-account access role was registered.'),
  ),
}).configure({ ref: 'DescribeCrossAccountAccessRoleResponse' })

export type DescribeCrossAccountAccessRoleResponse =
  typeof DescribeCrossAccountAccessRoleResponseSchema.infer

export const TextSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 20000 || ctx.mustBe('at most 20000 characters'))
  .configure({ ref: 'Text' })

export type Text = typeof TextSchema.infer

export const ScopeTypeSchema = type("'INSTANCE_ID' | 'RULES_PACKAGE_ARN'").configure({
  ref: 'ScopeType',
})

export type ScopeType = typeof ScopeTypeSchema.infer

export const ScopeValueSchema = type('string').configure({ ref: 'ScopeValue' })

export type ScopeValue = typeof ScopeValueSchema.infer

export const ScopeSchema = type({
  'key?': type(ScopeTypeSchema).and(type('unknown').describe('The type of the scope.')),
  'value?': type(ScopeValueSchema).and(
    type('unknown').describe('The resource identifier for the specified scope type.'),
  ),
})
  .describe('This data type contains key-value pairs that identify various Amazon resources.')
  .configure({ ref: 'Scope' })

export type Scope = typeof ScopeSchema.infer

export const ScopeListSchema = type(type(ScopeSchema).array())
  .and(type('unknown[] >= 1'))
  .configure({ ref: 'ScopeList' })

export type ScopeList = typeof ScopeListSchema.infer

export const AttributeListSchema = type(type(AttributeSchema).array())
  .and(type('0 <= unknown[] <= 50'))
  .configure({ ref: 'AttributeList' })

export type AttributeList = typeof AttributeListSchema.infer

export const ExclusionSchema = type({
  arn: type(ArnSchema).and(type('unknown').describe('The ARN that specifies the exclusion.')),
  title: type(TextSchema).and(type('unknown').describe('The name of the exclusion.')),
  description: type(TextSchema).and(type('unknown').describe('The description of the exclusion.')),
  recommendation: type(TextSchema).and(
    type('unknown').describe('The recommendation for the exclusion.'),
  ),
  scopes: type(ScopeListSchema).and(
    type('unknown').describe('The AWS resources for which the exclusion pertains.'),
  ),
  'attributes?': type(AttributeListSchema).and(
    type('unknown').describe('The system-defined attributes for the exclusion.'),
  ),
})
  .describe('Contains information about what was excluded from an assessment run.')
  .configure({ ref: 'Exclusion' })

export type Exclusion = typeof ExclusionSchema.infer

export const ExclusionMapSchema = type({ '[string]': ExclusionSchema }).configure({
  ref: 'ExclusionMap',
})

export type ExclusionMap = typeof ExclusionMapSchema.infer

export const DescribeExclusionsResponseSchema = type({
  exclusions: type(ExclusionMapSchema).and(
    type('unknown').describe('Information about the exclusions.'),
  ),
  failedItems: type(FailedItemsSchema).and(
    type('unknown').describe(
      'Exclusion details that cannot be described. An error code is provided for each failed item.',
    ),
  ),
}).configure({ ref: 'DescribeExclusionsResponse' })

export type DescribeExclusionsResponse = typeof DescribeExclusionsResponseSchema.infer

export const BatchDescribeExclusionsArnListSchema = type(type(ArnSchema).array())
  .and(type('1 <= unknown[] <= 100'))
  .configure({ ref: 'BatchDescribeExclusionsArnList' })

export type BatchDescribeExclusionsArnList = typeof BatchDescribeExclusionsArnListSchema.infer

export const LocaleSchema = type("'EN_US'").configure({ ref: 'Locale' })

export type Locale = typeof LocaleSchema.infer

export const DescribeExclusionsRequestSchema = type({
  exclusionArns: type(BatchDescribeExclusionsArnListSchema).and(
    type('unknown').describe(
      'The list of ARNs that specify the exclusions that you want to describe.',
    ),
  ),
  'locale?': type(LocaleSchema).and(
    type('unknown').describe(
      "The locale into which you want to translate the exclusion's title, description, and recommendation.",
    ),
  ),
}).configure({ ref: 'DescribeExclusionsRequest' })

export type DescribeExclusionsRequest = typeof DescribeExclusionsRequestSchema.infer

export const NumericVersionSchema = type('number.integer >= 0').configure({ ref: 'NumericVersion' })

export type NumericVersion = typeof NumericVersionSchema.infer

export const ServiceNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'ServiceName' })

export type ServiceName = typeof ServiceNameSchema.infer

export const InspectorServiceAttributesSchema = type({
  schemaVersion: type(NumericVersionSchema).and(
    type('unknown').describe('The schema version of this data type.'),
  ),
  'assessmentRunArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The ARN of the assessment run during which the finding is generated.',
    ),
  ),
  'rulesPackageArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the rules package that is used to generate the finding.'),
  ),
})
  .describe('This data type is used in the <a>Finding</a> data type.')
  .configure({ ref: 'InspectorServiceAttributes' })

export type InspectorServiceAttributes = typeof InspectorServiceAttributesSchema.infer

export const AssetTypeSchema = type("'ec2-instance'").configure({ ref: 'AssetType' })

export type AssetType = typeof AssetTypeSchema.infer

export const AgentIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'AgentId' })

export type AgentId = typeof AgentIdSchema.infer

export const AutoScalingGroupSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'AutoScalingGroup' })

export type AutoScalingGroup = typeof AutoScalingGroupSchema.infer

export const AmiIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'AmiId' })

export type AmiId = typeof AmiIdSchema.infer

export const HostnameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'Hostname' })

export type Hostname = typeof HostnameSchema.infer

export const Ipv4AddressSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 7 || ctx.mustBe('at least 7 characters'))
  .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))
  .configure({ ref: 'Ipv4Address' })

export type Ipv4Address = typeof Ipv4AddressSchema.infer

export const Ipv4AddressListSchema = type(type(Ipv4AddressSchema).array())
  .and(type('0 <= unknown[] <= 50'))
  .configure({ ref: 'Ipv4AddressList' })

export type Ipv4AddressList = typeof Ipv4AddressListSchema.infer

export const TagSchema = type({
  key: type(TagKeySchema).and(type('unknown').describe('A tag key.')),
  'value?': type(TagValueSchema).and(type('unknown').describe('A value assigned to a tag key.')),
})
  .describe(
    'A key and value pair. This data type is used as a request parameter in the <a>SetTagsForResource</a> action and a response element in the <a>ListTagsForResource</a> action.',
  )
  .configure({ ref: 'Tag' })

export type Tag = typeof TagSchema.infer

export const TagsSchema = type(TagSchema).array().configure({ ref: 'Tags' })

export type Tags = typeof TagsSchema.infer

export const PrivateIpSchema = type({
  'privateDnsName?': type(TextSchema).and(
    type('unknown').describe('The DNS name of the private IP address.'),
  ),
  'privateIpAddress?': type(TextSchema).and(
    type('unknown').describe('The full IP address of the network inteface.'),
  ),
})
  .describe(
    'Contains information about a private IP address associated with a network interface. This data type is used as a response element in the <a>DescribeFindings</a> action.',
  )
  .configure({ ref: 'PrivateIp' })

export type PrivateIp = typeof PrivateIpSchema.infer

export const PrivateIpAddressesSchema = type(PrivateIpSchema)
  .array()
  .configure({ ref: 'PrivateIpAddresses' })

export type PrivateIpAddresses = typeof PrivateIpAddressesSchema.infer

export const Ipv6AddressesSchema = type(TextSchema).array().configure({ ref: 'Ipv6Addresses' })

export type Ipv6Addresses = typeof Ipv6AddressesSchema.infer

export const SecurityGroupSchema = type({
  'groupName?': type(TextSchema).and(type('unknown').describe('The name of the security group.')),
  'groupId?': type(TextSchema).and(type('unknown').describe('The ID of the security group.')),
})
  .describe(
    'Contains information about a security group associated with a network interface. This data type is used as one of the elements of the <a>NetworkInterface</a> data type.',
  )
  .configure({ ref: 'SecurityGroup' })

export type SecurityGroup = typeof SecurityGroupSchema.infer

export const SecurityGroupsSchema = type(SecurityGroupSchema)
  .array()
  .configure({ ref: 'SecurityGroups' })

export type SecurityGroups = typeof SecurityGroupsSchema.infer

export const NetworkInterfaceSchema = type({
  'networkInterfaceId?': type(TextSchema).and(
    type('unknown').describe('The ID of the network interface.'),
  ),
  'subnetId?': type(TextSchema).and(
    type('unknown').describe('The ID of a subnet associated with the network interface.'),
  ),
  'vpcId?': type(TextSchema).and(
    type('unknown').describe('The ID of a VPC associated with the network interface.'),
  ),
  'privateDnsName?': type(TextSchema).and(
    type('unknown').describe('The name of a private DNS associated with the network interface.'),
  ),
  'privateIpAddress?': type(TextSchema).and(
    type('unknown').describe('The private IP address associated with the network interface.'),
  ),
  'privateIpAddresses?': type(PrivateIpAddressesSchema).and(
    type('unknown').describe(
      'A list of the private IP addresses associated with the network interface. Includes the privateDnsName and privateIpAddress.',
    ),
  ),
  'publicDnsName?': type(TextSchema).and(
    type('unknown').describe('The name of a public DNS associated with the network interface.'),
  ),
  'publicIp?': type(TextSchema).and(
    type('unknown').describe(
      'The public IP address from which the network interface is reachable.',
    ),
  ),
  'ipv6Addresses?': type(Ipv6AddressesSchema).and(
    type('unknown').describe('The IP addresses associated with the network interface.'),
  ),
  'securityGroups?': type(SecurityGroupsSchema).and(
    type('unknown').describe(
      'A list of the security groups associated with the network interface. Includes the groupId and groupName.',
    ),
  ),
})
  .describe(
    'Contains information about the network interfaces interacting with an EC2 instance. This data type is used as one of the elements of the <a>AssetAttributes</a> data type.',
  )
  .configure({ ref: 'NetworkInterface' })

export type NetworkInterface = typeof NetworkInterfaceSchema.infer

export const NetworkInterfacesSchema = type(NetworkInterfaceSchema)
  .array()
  .configure({ ref: 'NetworkInterfaces' })

export type NetworkInterfaces = typeof NetworkInterfacesSchema.infer

export const AssetAttributesSchema = type({
  schemaVersion: type(NumericVersionSchema).and(
    type('unknown').describe('The schema version of this data type.'),
  ),
  'agentId?': type(AgentIdSchema).and(
    type('unknown').describe(
      'The ID of the agent that is installed on the EC2 instance where the finding is generated.',
    ),
  ),
  'autoScalingGroup?': type(AutoScalingGroupSchema).and(
    type('unknown').describe(
      'The Auto Scaling group of the EC2 instance where the finding is generated.',
    ),
  ),
  'amiId?': type(AmiIdSchema).and(
    type('unknown').describe(
      'The ID of the Amazon Machine Image (AMI) that is installed on the EC2 instance where the finding is generated.',
    ),
  ),
  'hostname?': type(HostnameSchema).and(
    type('unknown').describe('The hostname of the EC2 instance where the finding is generated.'),
  ),
  'ipv4Addresses?': type(Ipv4AddressListSchema).and(
    type('unknown').describe(
      'The list of IP v4 addresses of the EC2 instance where the finding is generated.',
    ),
  ),
  'tags?': type(TagsSchema).and(
    type('unknown').describe(
      'The tags related to the EC2 instance where the finding is generated.',
    ),
  ),
  'networkInterfaces?': type(NetworkInterfacesSchema).and(
    type('unknown').describe(
      'An array of the network interfaces interacting with the EC2 instance where the finding is generated.',
    ),
  ),
})
  .describe('A collection of attributes of the host from which the finding is generated.')
  .configure({ ref: 'AssetAttributes' })

export type AssetAttributes = typeof AssetAttributesSchema.infer

export const FindingIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'FindingId' })

export type FindingId = typeof FindingIdSchema.infer

export const SeveritySchema = type(
  "'Low' | 'Medium' | 'High' | 'Informational' | 'Undefined'",
).configure({ ref: 'Severity' })

export type Severity = typeof SeveritySchema.infer

export const NumericSeveritySchema = type('number >= 0 & number <= 10').configure({
  ref: 'NumericSeverity',
})

export type NumericSeverity = typeof NumericSeveritySchema.infer

export const IocConfidenceSchema = type('number.integer >= 0 & number.integer <= 10').configure({
  ref: 'IocConfidence',
})

export type IocConfidence = typeof IocConfidenceSchema.infer

export const FindingSchema = type({
  arn: type(ArnSchema).and(type('unknown').describe('The ARN that specifies the finding.')),
  'schemaVersion?': type(NumericVersionSchema).and(
    type('unknown').describe('The schema version of this data type.'),
  ),
  'service?': type(ServiceNameSchema).and(
    type('unknown').describe('The data element is set to "Inspector".'),
  ),
  'serviceAttributes?': type(InspectorServiceAttributesSchema).and(
    type('unknown').describe('This data type is used in the <a>Finding</a> data type.'),
  ),
  'assetType?': type(AssetTypeSchema).and(
    type('unknown').describe('The type of the host from which the finding is generated.'),
  ),
  'assetAttributes?': type(AssetAttributesSchema).and(
    type('unknown').describe(
      'A collection of attributes of the host from which the finding is generated.',
    ),
  ),
  'id?': type(FindingIdSchema).and(type('unknown').describe('The ID of the finding.')),
  'title?': type(TextSchema).and(type('unknown').describe('The name of the finding.')),
  'description?': type(TextSchema).and(type('unknown').describe('The description of the finding.')),
  'recommendation?': type(TextSchema).and(
    type('unknown').describe('The recommendation for the finding.'),
  ),
  'severity?': type(SeveritySchema).and(
    type('unknown').describe(
      'The finding severity. Values can be set to High, Medium, Low, and Informational.',
    ),
  ),
  'numericSeverity?': type(NumericSeveritySchema).and(
    type('unknown').describe('The numeric value of the finding severity.'),
  ),
  'confidence?': type(IocConfidenceSchema).and(
    type('unknown').describe('This data element is currently not used.'),
  ),
  'indicatorOfCompromise?': type(BoolSchema).and(
    type('unknown').describe('This data element is currently not used.'),
  ),
  attributes: type(AttributeListSchema).and(
    type('unknown').describe('The system-defined attributes for the finding.'),
  ),
  userAttributes: type(UserAttributeListSchema).and(
    type('unknown').describe('The user-defined attributes that are assigned to the finding.'),
  ),
  createdAt: type(TimestampSchema).and(
    type('unknown').describe('The time when the finding was generated.'),
  ),
  updatedAt: type(TimestampSchema).and(
    type('unknown').describe('The time when <a>AddAttributesToFindings</a> is called.'),
  ),
})
  .describe(
    'Contains information about an Amazon Inspector finding. This data type is used as the response element in the <a>DescribeFindings</a> action.',
  )
  .configure({ ref: 'Finding' })

export type Finding = typeof FindingSchema.infer

export const FindingListSchema = type(type(FindingSchema).array())
  .and(type('0 <= unknown[] <= 100'))
  .configure({ ref: 'FindingList' })

export type FindingList = typeof FindingListSchema.infer

export const DescribeFindingsResponseSchema = type({
  findings: type(FindingListSchema).and(type('unknown').describe('Information about the finding.')),
  failedItems: type(FailedItemsSchema).and(
    type('unknown').describe(
      'Finding details that cannot be described. An error code is provided for each failed item.',
    ),
  ),
}).configure({ ref: 'DescribeFindingsResponse' })

export type DescribeFindingsResponse = typeof DescribeFindingsResponseSchema.infer

export const DescribeFindingsRequestSchema = type({
  findingArns: type(BatchDescribeArnListSchema).and(
    type('unknown').describe('The ARN that specifies the finding that you want to describe.'),
  ),
  'locale?': type(LocaleSchema).and(
    type('unknown').describe(
      'The locale into which you want to translate a finding description, recommendation, and the short description that identifies the finding.',
    ),
  ),
}).configure({ ref: 'DescribeFindingsRequest' })

export type DescribeFindingsRequest = typeof DescribeFindingsRequestSchema.infer

export const ResourceGroupSchema = type({
  arn: type(ArnSchema).and(type('unknown').describe('The ARN of the resource group.')),
  tags: type(ResourceGroupTagsSchema).and(
    type('unknown').describe(
      'The tags (key and value pairs) of the resource group. This data type property is used in the <a>CreateResourceGroup</a> action.',
    ),
  ),
  createdAt: type(TimestampSchema).and(
    type('unknown').describe('The time at which resource group is created.'),
  ),
})
  .describe(
    'Contains information about a resource group. The resource group defines a set of tags that, when queried, identify the AWS resources that make up the assessment target. This data type is used as the response element in the <a>DescribeResourceGroups</a> action.',
  )
  .configure({ ref: 'ResourceGroup' })

export type ResourceGroup = typeof ResourceGroupSchema.infer

export const ResourceGroupListSchema = type(type(ResourceGroupSchema).array())
  .and(type('0 <= unknown[] <= 10'))
  .configure({ ref: 'ResourceGroupList' })

export type ResourceGroupList = typeof ResourceGroupListSchema.infer

export const DescribeResourceGroupsResponseSchema = type({
  resourceGroups: type(ResourceGroupListSchema).and(
    type('unknown').describe('Information about a resource group.'),
  ),
  failedItems: type(FailedItemsSchema).and(
    type('unknown').describe(
      'Resource group details that cannot be described. An error code is provided for each failed item.',
    ),
  ),
}).configure({ ref: 'DescribeResourceGroupsResponse' })

export type DescribeResourceGroupsResponse = typeof DescribeResourceGroupsResponseSchema.infer

export const DescribeResourceGroupsRequestSchema = type({
  resourceGroupArns: type(BatchDescribeArnListSchema).and(
    type('unknown').describe(
      'The ARN that specifies the resource group that you want to describe.',
    ),
  ),
}).configure({ ref: 'DescribeResourceGroupsRequest' })

export type DescribeResourceGroupsRequest = typeof DescribeResourceGroupsRequestSchema.infer

export const RulesPackageNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
  .configure({ ref: 'RulesPackageName' })

export type RulesPackageName = typeof RulesPackageNameSchema.infer

export const VersionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
  .configure({ ref: 'Version' })

export type Version = typeof VersionSchema.infer

export const ProviderNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
  .configure({ ref: 'ProviderName' })

export type ProviderName = typeof ProviderNameSchema.infer

export const RulesPackageSchema = type({
  arn: type(ArnSchema).and(type('unknown').describe('The ARN of the rules package.')),
  name: type(RulesPackageNameSchema).and(
    type('unknown').describe('The name of the rules package.'),
  ),
  version: type(VersionSchema).and(
    type('unknown').describe('The version ID of the rules package.'),
  ),
  provider: type(ProviderNameSchema).and(
    type('unknown').describe('The provider of the rules package.'),
  ),
  'description?': type(TextSchema).and(
    type('unknown').describe('The description of the rules package.'),
  ),
})
  .describe(
    'Contains information about an Amazon Inspector rules package. This data type is used as the response element in the <a>DescribeRulesPackages</a> action.',
  )
  .configure({ ref: 'RulesPackage' })

export type RulesPackage = typeof RulesPackageSchema.infer

export const RulesPackageListSchema = type(type(RulesPackageSchema).array())
  .and(type('0 <= unknown[] <= 10'))
  .configure({ ref: 'RulesPackageList' })

export type RulesPackageList = typeof RulesPackageListSchema.infer

export const DescribeRulesPackagesResponseSchema = type({
  rulesPackages: type(RulesPackageListSchema).and(
    type('unknown').describe('Information about the rules package.'),
  ),
  failedItems: type(FailedItemsSchema).and(
    type('unknown').describe(
      'Rules package details that cannot be described. An error code is provided for each failed item.',
    ),
  ),
}).configure({ ref: 'DescribeRulesPackagesResponse' })

export type DescribeRulesPackagesResponse = typeof DescribeRulesPackagesResponseSchema.infer

export const DescribeRulesPackagesRequestSchema = type({
  rulesPackageArns: type(BatchDescribeArnListSchema).and(
    type('unknown').describe('The ARN that specifies the rules package that you want to describe.'),
  ),
  'locale?': type(LocaleSchema).and(
    type('unknown').describe(
      'The locale that you want to translate a rules package description into.',
    ),
  ),
}).configure({ ref: 'DescribeRulesPackagesRequest' })

export type DescribeRulesPackagesRequest = typeof DescribeRulesPackagesRequestSchema.infer

export const ReportStatusSchema = type("'WORK_IN_PROGRESS' | 'FAILED' | 'COMPLETED'").configure({
  ref: 'ReportStatus',
})

export type ReportStatus = typeof ReportStatusSchema.infer

export const UrlSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'Url' })

export type Url = typeof UrlSchema.infer

export const GetAssessmentReportResponseSchema = type({
  status: type(ReportStatusSchema).and(
    type('unknown').describe(
      'Specifies the status of the request to generate an assessment report. ',
    ),
  ),
  'url?': type(UrlSchema).and(
    type('unknown').describe(
      'Specifies the URL where you can find the generated assessment report. This parameter is only returned if the report is successfully generated.',
    ),
  ),
}).configure({ ref: 'GetAssessmentReportResponse' })

export type GetAssessmentReportResponse = typeof GetAssessmentReportResponseSchema.infer

export const ReportFileFormatSchema = type("'HTML' | 'PDF'").configure({ ref: 'ReportFileFormat' })

export type ReportFileFormat = typeof ReportFileFormatSchema.infer

export const ReportTypeSchema = type("'FINDING' | 'FULL'").configure({ ref: 'ReportType' })

export type ReportType = typeof ReportTypeSchema.infer

export const GetAssessmentReportRequestSchema = type({
  assessmentRunArn: type(ArnSchema).and(
    type('unknown').describe(
      'The ARN that specifies the assessment run for which you want to generate a report.',
    ),
  ),
  reportFileFormat: type(ReportFileFormatSchema).and(
    type('unknown').describe(
      'Specifies the file format (html or pdf) of the assessment report that you want to generate.',
    ),
  ),
  reportType: type(ReportTypeSchema).and(
    type('unknown').describe(
      'Specifies the type of the assessment report that you want to generate. There are two types of assessment reports: a finding report and a full report. For more information, see <a href="https://docs.aws.amazon.com/inspector/latest/userguide/inspector_reports.html">Assessment Reports</a>. ',
    ),
  ),
}).configure({ ref: 'GetAssessmentReportRequest' })

export type GetAssessmentReportRequest = typeof GetAssessmentReportRequestSchema.infer

export const UnsupportedFeatureExceptionSchema = type('unknown').configure({
  ref: 'UnsupportedFeatureException',
})

export type UnsupportedFeatureException = typeof UnsupportedFeatureExceptionSchema.infer

export const PreviewStatusSchema = type("'WORK_IN_PROGRESS' | 'COMPLETED'").configure({
  ref: 'PreviewStatus',
})

export type PreviewStatus = typeof PreviewStatusSchema.infer

export const ExclusionPreviewSchema = type({
  title: type(TextSchema).and(type('unknown').describe('The name of the exclusion preview.')),
  description: type(TextSchema).and(
    type('unknown').describe('The description of the exclusion preview.'),
  ),
  recommendation: type(TextSchema).and(
    type('unknown').describe('The recommendation for the exclusion preview.'),
  ),
  scopes: type(ScopeListSchema).and(
    type('unknown').describe('The AWS resources for which the exclusion preview pertains.'),
  ),
  'attributes?': type(AttributeListSchema).and(
    type('unknown').describe('The system-defined attributes for the exclusion preview.'),
  ),
})
  .describe(
    'Contains information about what is excluded from an assessment run given the current state of the assessment template.',
  )
  .configure({ ref: 'ExclusionPreview' })

export type ExclusionPreview = typeof ExclusionPreviewSchema.infer

export const ExclusionPreviewListSchema = type(type(ExclusionPreviewSchema).array())
  .and(type('0 <= unknown[] <= 100'))
  .configure({ ref: 'ExclusionPreviewList' })

export type ExclusionPreviewList = typeof ExclusionPreviewListSchema.infer

export const PaginationTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
  .configure({ ref: 'PaginationToken' })

export type PaginationToken = typeof PaginationTokenSchema.infer

export const GetExclusionsPreviewResponseSchema = type({
  previewStatus: type(PreviewStatusSchema).and(
    type('unknown').describe(
      'Specifies the status of the request to generate an exclusions preview.',
    ),
  ),
  'exclusionPreviews?': type(ExclusionPreviewListSchema).and(
    type('unknown').describe('Information about the exclusions included in the preview.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'When a response is generated, if there is more data to be listed, this parameters is present in the response and contains the value to use for the nextToken parameter in a subsequent pagination request. If there is no more data to be listed, this parameter is set to null.',
    ),
  ),
}).configure({ ref: 'GetExclusionsPreviewResponse' })

export type GetExclusionsPreviewResponse = typeof GetExclusionsPreviewResponseSchema.infer

export const ListMaxResultsSchema = type('number.integer').configure({ ref: 'ListMaxResults' })

export type ListMaxResults = typeof ListMaxResultsSchema.infer

export const GetExclusionsPreviewRequestSchema = type({
  assessmentTemplateArn: type(ArnSchema).and(
    type('unknown').describe(
      'The ARN that specifies the assessment template for which the exclusions preview was requested.',
    ),
  ),
  previewToken: type(UUIDSchema).and(
    type('unknown').describe('The unique identifier associated of the exclusions preview.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the GetExclusionsPreviewRequest action. Subsequent calls to the action fill nextToken in the request with the value of nextToken from the previous response to continue listing data.',
    ),
  ),
  'maxResults?': type(ListMaxResultsSchema).and(
    type('unknown').describe(
      'You can use this parameter to indicate the maximum number of items you want in the response. The default value is 100. The maximum value is 500.',
    ),
  ),
  'locale?': type(LocaleSchema).and(
    type('unknown').describe(
      "The locale into which you want to translate the exclusion's title, description, and recommendation.",
    ),
  ),
}).configure({ ref: 'GetExclusionsPreviewRequest' })

export type GetExclusionsPreviewRequest = typeof GetExclusionsPreviewRequestSchema.infer

export const MessageTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
  .configure({ ref: 'MessageType' })

export type MessageType = typeof MessageTypeSchema.infer

export const LongSchema = type('number.integer').configure({ ref: 'Long' })

export type Long = typeof LongSchema.infer

export const TelemetryMetadataSchema = type({
  messageType: type(MessageTypeSchema).and(
    type('unknown').describe('A specific type of behavioral data that is collected by the agent.'),
  ),
  count: type(LongSchema).and(
    type('unknown').describe(
      'The count of messages that the agent sends to the Amazon Inspector service.',
    ),
  ),
  'dataSize?': type(LongSchema).and(
    type('unknown').describe(
      'The data size of messages that the agent sends to the Amazon Inspector service.',
    ),
  ),
})
  .describe(
    'The metadata about the Amazon Inspector application data metrics collected by the agent. This data type is used as the response element in the <a>GetTelemetryMetadata</a> action.',
  )
  .configure({ ref: 'TelemetryMetadata' })

export type TelemetryMetadata = typeof TelemetryMetadataSchema.infer

export const TelemetryMetadataListSchema = type(type(TelemetryMetadataSchema).array())
  .and(type('0 <= unknown[] <= 5000'))
  .configure({ ref: 'TelemetryMetadataList' })

export type TelemetryMetadataList = typeof TelemetryMetadataListSchema.infer

export const GetTelemetryMetadataResponseSchema = type({
  telemetryMetadata: type(TelemetryMetadataListSchema).and(
    type('unknown').describe('Telemetry details.'),
  ),
}).configure({ ref: 'GetTelemetryMetadataResponse' })

export type GetTelemetryMetadataResponse = typeof GetTelemetryMetadataResponseSchema.infer

export const GetTelemetryMetadataRequestSchema = type({
  assessmentRunArn: type(ArnSchema).and(
    type('unknown').describe(
      'The ARN that specifies the assessment run that has the telemetry data that you want to obtain.',
    ),
  ),
}).configure({ ref: 'GetTelemetryMetadataRequest' })

export type GetTelemetryMetadataRequest = typeof GetTelemetryMetadataRequestSchema.infer

export const AgentHealthSchema = type("'HEALTHY' | 'UNHEALTHY' | 'UNKNOWN'").configure({
  ref: 'AgentHealth',
})

export type AgentHealth = typeof AgentHealthSchema.infer

export const AgentHealthCodeSchema = type(
  "'IDLE' | 'RUNNING' | 'SHUTDOWN' | 'UNHEALTHY' | 'THROTTLED' | 'UNKNOWN'",
).configure({ ref: 'AgentHealthCode' })

export type AgentHealthCode = typeof AgentHealthCodeSchema.infer

export const AssessmentRunAgentSchema = type({
  agentId: type(AgentIdSchema).and(
    type('unknown').describe('The AWS account of the EC2 instance where the agent is installed.'),
  ),
  assessmentRunArn: type(ArnSchema).and(
    type('unknown').describe('The ARN of the assessment run that is associated with the agent.'),
  ),
  agentHealth: type(AgentHealthSchema).and(
    type('unknown').describe('The current health state of the agent.'),
  ),
  agentHealthCode: type(AgentHealthCodeSchema).and(
    type('unknown').describe('The detailed health state of the agent.'),
  ),
  'agentHealthDetails?': type(MessageSchema).and(
    type('unknown').describe('The description for the agent health code.'),
  ),
  'autoScalingGroup?': type(AutoScalingGroupSchema).and(
    type('unknown').describe(
      'The Auto Scaling group of the EC2 instance that is specified by the agent ID.',
    ),
  ),
  telemetryMetadata: type(TelemetryMetadataListSchema).and(
    type('unknown').describe(
      'The Amazon Inspector application data metrics that are collected by the agent.',
    ),
  ),
})
  .describe(
    'Contains information about an Amazon Inspector agent. This data type is used as a response element in the <a>ListAssessmentRunAgents</a> action.',
  )
  .configure({ ref: 'AssessmentRunAgent' })

export type AssessmentRunAgent = typeof AssessmentRunAgentSchema.infer

export const AssessmentRunAgentListSchema = type(type(AssessmentRunAgentSchema).array())
  .and(type('0 <= unknown[] <= 500'))
  .configure({ ref: 'AssessmentRunAgentList' })

export type AssessmentRunAgentList = typeof AssessmentRunAgentListSchema.infer

export const ListAssessmentRunAgentsResponseSchema = type({
  assessmentRunAgents: type(AssessmentRunAgentListSchema).and(
    type('unknown').describe('A list of ARNs that specifies the agents returned by the action.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      ' When a response is generated, if there is more data to be listed, this parameter is present in the response and contains the value to use for the <b>nextToken</b> parameter in a subsequent pagination request. If there is no more data to be listed, this parameter is set to null.',
    ),
  ),
}).configure({ ref: 'ListAssessmentRunAgentsResponse' })

export type ListAssessmentRunAgentsResponse = typeof ListAssessmentRunAgentsResponseSchema.infer

export const AgentHealthListSchema = type(type(AgentHealthSchema).array())
  .and(type('0 <= unknown[] <= 10'))
  .configure({ ref: 'AgentHealthList' })

export type AgentHealthList = typeof AgentHealthListSchema.infer

export const AgentHealthCodeListSchema = type(type(AgentHealthCodeSchema).array())
  .and(type('0 <= unknown[] <= 10'))
  .configure({ ref: 'AgentHealthCodeList' })

export type AgentHealthCodeList = typeof AgentHealthCodeListSchema.infer

export const AgentFilterSchema = type({
  agentHealths: type(AgentHealthListSchema).and(
    type('unknown').describe(
      'The current health state of the agent. Values can be set to <b>HEALTHY</b> or <b>UNHEALTHY</b>.',
    ),
  ),
  agentHealthCodes: type(AgentHealthCodeListSchema).and(
    type('unknown').describe(
      'The detailed health state of the agent. Values can be set to <b>IDLE</b>, <b>RUNNING</b>, <b>SHUTDOWN</b>, <b>UNHEALTHY</b>, <b>THROTTLED</b>, and <b>UNKNOWN</b>. ',
    ),
  ),
})
  .describe(
    'Contains information about an Amazon Inspector agent. This data type is used as a request parameter in the <a>ListAssessmentRunAgents</a> action.',
  )
  .configure({ ref: 'AgentFilter' })

export type AgentFilter = typeof AgentFilterSchema.infer

export const ListAssessmentRunAgentsRequestSchema = type({
  assessmentRunArn: type(ArnSchema).and(
    type('unknown').describe(
      'The ARN that specifies the assessment run whose agents you want to list.',
    ),
  ),
  'filter?': type(AgentFilterSchema).and(
    type('unknown').describe(
      "<p>You can use this parameter to specify a subset of data to be included in the action's response.</p> <p>For a record to match a filter, all specified filter attributes must match. When multiple values are specified for a filter attribute, any of the values can match.</p>",
    ),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the <b>ListAssessmentRunAgents</b> action. Subsequent calls to the action fill <b>nextToken</b> in the request with the value of <b>NextToken</b> from the previous response to continue listing data.',
    ),
  ),
  'maxResults?': type(ListMaxResultsSchema).and(
    type('unknown').describe(
      'You can use this parameter to indicate the maximum number of items that you want in the response. The default value is 10. The maximum value is 500.',
    ),
  ),
}).configure({ ref: 'ListAssessmentRunAgentsRequest' })

export type ListAssessmentRunAgentsRequest = typeof ListAssessmentRunAgentsRequestSchema.infer

export const ListReturnedArnListSchema = type(type(ArnSchema).array())
  .and(type('0 <= unknown[] <= 100'))
  .configure({ ref: 'ListReturnedArnList' })

export type ListReturnedArnList = typeof ListReturnedArnListSchema.infer

export const ListAssessmentRunsResponseSchema = type({
  assessmentRunArns: type(ListReturnedArnListSchema).and(
    type('unknown').describe(
      'A list of ARNs that specifies the assessment runs that are returned by the action.',
    ),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      ' When a response is generated, if there is more data to be listed, this parameter is present in the response and contains the value to use for the <b>nextToken</b> parameter in a subsequent pagination request. If there is no more data to be listed, this parameter is set to null.',
    ),
  ),
}).configure({ ref: 'ListAssessmentRunsResponse' })

export type ListAssessmentRunsResponse = typeof ListAssessmentRunsResponseSchema.infer

export const ListParentArnListSchema = type(type(ArnSchema).array())
  .and(type('0 <= unknown[] <= 50'))
  .configure({ ref: 'ListParentArnList' })

export type ListParentArnList = typeof ListParentArnListSchema.infer

export const NamePatternSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
  .configure({ ref: 'NamePattern' })

export type NamePattern = typeof NamePatternSchema.infer

export const AssessmentRunStateListSchema = type(type(AssessmentRunStateSchema).array())
  .and(type('0 <= unknown[] <= 50'))
  .configure({ ref: 'AssessmentRunStateList' })

export type AssessmentRunStateList = typeof AssessmentRunStateListSchema.infer

export const DurationRangeSchema = type({
  'minSeconds?': type(AssessmentRunDurationSchema).and(
    type('unknown').describe('The minimum value of the duration range. Must be greater than zero.'),
  ),
  'maxSeconds?': type(AssessmentRunDurationSchema).and(
    type('unknown').describe(
      'The maximum value of the duration range. Must be less than or equal to 604800 seconds (1 week).',
    ),
  ),
})
  .describe('This data type is used in the <a>AssessmentTemplateFilter</a> data type.')
  .configure({ ref: 'DurationRange' })

export type DurationRange = typeof DurationRangeSchema.infer

export const FilterRulesPackageArnListSchema = type(type(ArnSchema).array())
  .and(type('0 <= unknown[] <= 50'))
  .configure({ ref: 'FilterRulesPackageArnList' })

export type FilterRulesPackageArnList = typeof FilterRulesPackageArnListSchema.infer

export const TimestampRangeSchema = type({
  'beginDate?': type(TimestampSchema).and(
    type('unknown').describe('The minimum value of the timestamp range.'),
  ),
  'endDate?': type(TimestampSchema).and(
    type('unknown').describe('The maximum value of the timestamp range.'),
  ),
})
  .describe('This data type is used in the <a>AssessmentRunFilter</a> data type.')
  .configure({ ref: 'TimestampRange' })

export type TimestampRange = typeof TimestampRangeSchema.infer

export const AssessmentRunFilterSchema = type({
  'namePattern?': type(NamePatternSchema).and(
    type('unknown').describe(
      'For a record to match a filter, an explicit value or a string containing a wildcard that is specified for this data type property must match the value of the <b>assessmentRunName</b> property of the <a>AssessmentRun</a> data type.',
    ),
  ),
  'states?': type(AssessmentRunStateListSchema).and(
    type('unknown').describe(
      'For a record to match a filter, one of the values specified for this data type property must be the exact match of the value of the <b>assessmentRunState</b> property of the <a>AssessmentRun</a> data type.',
    ),
  ),
  'durationRange?': type(DurationRangeSchema).and(
    type('unknown').describe(
      'For a record to match a filter, the value that is specified for this data type property must inclusively match any value between the specified minimum and maximum values of the <b>durationInSeconds</b> property of the <a>AssessmentRun</a> data type.',
    ),
  ),
  'rulesPackageArns?': type(FilterRulesPackageArnListSchema).and(
    type('unknown').describe(
      'For a record to match a filter, the value that is specified for this data type property must be contained in the list of values of the <b>rulesPackages</b> property of the <a>AssessmentRun</a> data type.',
    ),
  ),
  'startTimeRange?': type(TimestampRangeSchema).and(
    type('unknown').describe(
      'For a record to match a filter, the value that is specified for this data type property must inclusively match any value between the specified minimum and maximum values of the <b>startTime</b> property of the <a>AssessmentRun</a> data type.',
    ),
  ),
  'completionTimeRange?': type(TimestampRangeSchema).and(
    type('unknown').describe(
      'For a record to match a filter, the value that is specified for this data type property must inclusively match any value between the specified minimum and maximum values of the <b>completedAt</b> property of the <a>AssessmentRun</a> data type.',
    ),
  ),
  'stateChangeTimeRange?': type(TimestampRangeSchema).and(
    type('unknown').describe(
      'For a record to match a filter, the value that is specified for this data type property must match the <b>stateChangedAt</b> property of the <a>AssessmentRun</a> data type.',
    ),
  ),
})
  .describe('Used as the request parameter in the <a>ListAssessmentRuns</a> action.')
  .configure({ ref: 'AssessmentRunFilter' })

export type AssessmentRunFilter = typeof AssessmentRunFilterSchema.infer

export const ListAssessmentRunsRequestSchema = type({
  'assessmentTemplateArns?': type(ListParentArnListSchema).and(
    type('unknown').describe(
      'The ARNs that specify the assessment templates whose assessment runs you want to list.',
    ),
  ),
  'filter?': type(AssessmentRunFilterSchema).and(
    type('unknown').describe(
      "<p>You can use this parameter to specify a subset of data to be included in the action's response.</p> <p>For a record to match a filter, all specified filter attributes must match. When multiple values are specified for a filter attribute, any of the values can match.</p>",
    ),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the <b>ListAssessmentRuns</b> action. Subsequent calls to the action fill <b>nextToken</b> in the request with the value of <b>NextToken</b> from the previous response to continue listing data.',
    ),
  ),
  'maxResults?': type(ListMaxResultsSchema).and(
    type('unknown').describe(
      'You can use this parameter to indicate the maximum number of items that you want in the response. The default value is 10. The maximum value is 500.',
    ),
  ),
}).configure({ ref: 'ListAssessmentRunsRequest' })

export type ListAssessmentRunsRequest = typeof ListAssessmentRunsRequestSchema.infer

export const ListAssessmentTargetsResponseSchema = type({
  assessmentTargetArns: type(ListReturnedArnListSchema).and(
    type('unknown').describe(
      'A list of ARNs that specifies the assessment targets that are returned by the action.',
    ),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      ' When a response is generated, if there is more data to be listed, this parameter is present in the response and contains the value to use for the <b>nextToken</b> parameter in a subsequent pagination request. If there is no more data to be listed, this parameter is set to null.',
    ),
  ),
}).configure({ ref: 'ListAssessmentTargetsResponse' })

export type ListAssessmentTargetsResponse = typeof ListAssessmentTargetsResponseSchema.infer

export const AssessmentTargetFilterSchema = type({
  'assessmentTargetNamePattern?': type(NamePatternSchema).and(
    type('unknown').describe(
      'For a record to match a filter, an explicit value or a string that contains a wildcard that is specified for this data type property must match the value of the <b>assessmentTargetName</b> property of the <a>AssessmentTarget</a> data type.',
    ),
  ),
})
  .describe('Used as the request parameter in the <a>ListAssessmentTargets</a> action.')
  .configure({ ref: 'AssessmentTargetFilter' })

export type AssessmentTargetFilter = typeof AssessmentTargetFilterSchema.infer

export const ListAssessmentTargetsRequestSchema = type({
  'filter?': type(AssessmentTargetFilterSchema).and(
    type('unknown').describe(
      "<p>You can use this parameter to specify a subset of data to be included in the action's response.</p> <p>For a record to match a filter, all specified filter attributes must match. When multiple values are specified for a filter attribute, any of the values can match.</p>",
    ),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the <b>ListAssessmentTargets</b> action. Subsequent calls to the action fill <b>nextToken</b> in the request with the value of <b>NextToken</b> from the previous response to continue listing data.',
    ),
  ),
  'maxResults?': type(ListMaxResultsSchema).and(
    type('unknown').describe(
      'You can use this parameter to indicate the maximum number of items you want in the response. The default value is 10. The maximum value is 500.',
    ),
  ),
}).configure({ ref: 'ListAssessmentTargetsRequest' })

export type ListAssessmentTargetsRequest = typeof ListAssessmentTargetsRequestSchema.infer

export const ListAssessmentTemplatesResponseSchema = type({
  assessmentTemplateArns: type(ListReturnedArnListSchema).and(
    type('unknown').describe(
      'A list of ARNs that specifies the assessment templates returned by the action.',
    ),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      ' When a response is generated, if there is more data to be listed, this parameter is present in the response and contains the value to use for the <b>nextToken</b> parameter in a subsequent pagination request. If there is no more data to be listed, this parameter is set to null.',
    ),
  ),
}).configure({ ref: 'ListAssessmentTemplatesResponse' })

export type ListAssessmentTemplatesResponse = typeof ListAssessmentTemplatesResponseSchema.infer

export const AssessmentTemplateFilterSchema = type({
  'namePattern?': type(NamePatternSchema).and(
    type('unknown').describe(
      'For a record to match a filter, an explicit value or a string that contains a wildcard that is specified for this data type property must match the value of the <b>assessmentTemplateName</b> property of the <a>AssessmentTemplate</a> data type.',
    ),
  ),
  'durationRange?': type(DurationRangeSchema).and(
    type('unknown').describe(
      'For a record to match a filter, the value specified for this data type property must inclusively match any value between the specified minimum and maximum values of the <b>durationInSeconds</b> property of the <a>AssessmentTemplate</a> data type.',
    ),
  ),
  'rulesPackageArns?': type(FilterRulesPackageArnListSchema).and(
    type('unknown').describe(
      'For a record to match a filter, the values that are specified for this data type property must be contained in the list of values of the <b>rulesPackageArns</b> property of the <a>AssessmentTemplate</a> data type.',
    ),
  ),
})
  .describe('Used as the request parameter in the <a>ListAssessmentTemplates</a> action.')
  .configure({ ref: 'AssessmentTemplateFilter' })

export type AssessmentTemplateFilter = typeof AssessmentTemplateFilterSchema.infer

export const ListAssessmentTemplatesRequestSchema = type({
  'assessmentTargetArns?': type(ListParentArnListSchema).and(
    type('unknown').describe(
      'A list of ARNs that specifies the assessment targets whose assessment templates you want to list.',
    ),
  ),
  'filter?': type(AssessmentTemplateFilterSchema).and(
    type('unknown').describe(
      "<p>You can use this parameter to specify a subset of data to be included in the action's response.</p> <p>For a record to match a filter, all specified filter attributes must match. When multiple values are specified for a filter attribute, any of the values can match.</p>",
    ),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the <b>ListAssessmentTemplates</b> action. Subsequent calls to the action fill <b>nextToken</b> in the request with the value of <b>NextToken</b> from the previous response to continue listing data.',
    ),
  ),
  'maxResults?': type(ListMaxResultsSchema).and(
    type('unknown').describe(
      'You can use this parameter to indicate the maximum number of items you want in the response. The default value is 10. The maximum value is 500.',
    ),
  ),
}).configure({ ref: 'ListAssessmentTemplatesRequest' })

export type ListAssessmentTemplatesRequest = typeof ListAssessmentTemplatesRequestSchema.infer

export const EventSubscriptionSchema = type({
  event: type(InspectorEventSchema).and(
    type('unknown').describe(
      'The event for which Amazon Simple Notification Service (SNS) notifications are sent.',
    ),
  ),
  subscribedAt: type(TimestampSchema).and(
    type('unknown').describe('The time at which <a>SubscribeToEvent</a> is called.'),
  ),
})
  .describe('This data type is used in the <a>Subscription</a> data type.')
  .configure({ ref: 'EventSubscription' })

export type EventSubscription = typeof EventSubscriptionSchema.infer

export const EventSubscriptionListSchema = type(type(EventSubscriptionSchema).array())
  .and(type('1 <= unknown[] <= 50'))
  .configure({ ref: 'EventSubscriptionList' })

export type EventSubscriptionList = typeof EventSubscriptionListSchema.infer

export const SubscriptionSchema = type({
  resourceArn: type(ArnSchema).and(
    type('unknown').describe(
      'The ARN of the assessment template that is used during the event for which the SNS notification is sent.',
    ),
  ),
  topicArn: type(ArnSchema).and(
    type('unknown').describe(
      'The ARN of the Amazon Simple Notification Service (SNS) topic to which the SNS notifications are sent.',
    ),
  ),
  eventSubscriptions: type(EventSubscriptionListSchema).and(
    type('unknown').describe('The list of existing event subscriptions.'),
  ),
})
  .describe(
    'This data type is used as a response element in the <a>ListEventSubscriptions</a> action.',
  )
  .configure({ ref: 'Subscription' })

export type Subscription = typeof SubscriptionSchema.infer

export const SubscriptionListSchema = type(type(SubscriptionSchema).array())
  .and(type('0 <= unknown[] <= 50'))
  .configure({ ref: 'SubscriptionList' })

export type SubscriptionList = typeof SubscriptionListSchema.infer

export const ListEventSubscriptionsResponseSchema = type({
  subscriptions: type(SubscriptionListSchema).and(
    type('unknown').describe('Details of the returned event subscriptions.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      ' When a response is generated, if there is more data to be listed, this parameter is present in the response and contains the value to use for the <b>nextToken</b> parameter in a subsequent pagination request. If there is no more data to be listed, this parameter is set to null.',
    ),
  ),
}).configure({ ref: 'ListEventSubscriptionsResponse' })

export type ListEventSubscriptionsResponse = typeof ListEventSubscriptionsResponseSchema.infer

export const ListEventSubscriptionsMaxResultsSchema = type('number.integer').configure({
  ref: 'ListEventSubscriptionsMaxResults',
})

export type ListEventSubscriptionsMaxResults = typeof ListEventSubscriptionsMaxResultsSchema.infer

export const ListEventSubscriptionsRequestSchema = type({
  'resourceArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The ARN of the assessment template for which you want to list the existing event subscriptions.',
    ),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the <b>ListEventSubscriptions</b> action. Subsequent calls to the action fill <b>nextToken</b> in the request with the value of <b>NextToken</b> from the previous response to continue listing data.',
    ),
  ),
  'maxResults?': type(ListEventSubscriptionsMaxResultsSchema).and(
    type('unknown').describe(
      'You can use this parameter to indicate the maximum number of items you want in the response. The default value is 10. The maximum value is 500.',
    ),
  ),
}).configure({ ref: 'ListEventSubscriptionsRequest' })

export type ListEventSubscriptionsRequest = typeof ListEventSubscriptionsRequestSchema.infer

export const ListExclusionsResponseSchema = type({
  exclusionArns: type(ListReturnedArnListSchema).and(
    type('unknown').describe("A list of exclusions' ARNs returned by the action."),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'When a response is generated, if there is more data to be listed, this parameters is present in the response and contains the value to use for the nextToken parameter in a subsequent pagination request. If there is no more data to be listed, this parameter is set to null.',
    ),
  ),
}).configure({ ref: 'ListExclusionsResponse' })

export type ListExclusionsResponse = typeof ListExclusionsResponseSchema.infer

export const ListExclusionsRequestSchema = type({
  assessmentRunArn: type(ArnSchema).and(
    type('unknown').describe(
      'The ARN of the assessment run that generated the exclusions that you want to list.',
    ),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the ListExclusionsRequest action. Subsequent calls to the action fill nextToken in the request with the value of nextToken from the previous response to continue listing data.',
    ),
  ),
  'maxResults?': type(ListMaxResultsSchema).and(
    type('unknown').describe(
      'You can use this parameter to indicate the maximum number of items you want in the response. The default value is 100. The maximum value is 500.',
    ),
  ),
}).configure({ ref: 'ListExclusionsRequest' })

export type ListExclusionsRequest = typeof ListExclusionsRequestSchema.infer

export const ListFindingsResponseSchema = type({
  findingArns: type(ListReturnedArnListSchema).and(
    type('unknown').describe('A list of ARNs that specifies the findings returned by the action.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      ' When a response is generated, if there is more data to be listed, this parameter is present in the response and contains the value to use for the <b>nextToken</b> parameter in a subsequent pagination request. If there is no more data to be listed, this parameter is set to null.',
    ),
  ),
}).configure({ ref: 'ListFindingsResponse' })

export type ListFindingsResponse = typeof ListFindingsResponseSchema.infer

export const AgentIdListSchema = type(type(AgentIdSchema).array())
  .and(type('0 <= unknown[] <= 99'))
  .configure({ ref: 'AgentIdList' })

export type AgentIdList = typeof AgentIdListSchema.infer

export const AutoScalingGroupListSchema = type(type(AutoScalingGroupSchema).array())
  .and(type('0 <= unknown[] <= 20'))
  .configure({ ref: 'AutoScalingGroupList' })

export type AutoScalingGroupList = typeof AutoScalingGroupListSchema.infer

export const RuleNameSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
  .configure({ ref: 'RuleName' })

export type RuleName = typeof RuleNameSchema.infer

export const RuleNameListSchema = type(type(RuleNameSchema).array())
  .and(type('0 <= unknown[] <= 50'))
  .configure({ ref: 'RuleNameList' })

export type RuleNameList = typeof RuleNameListSchema.infer

export const SeverityListSchema = type(type(SeveritySchema).array())
  .and(type('0 <= unknown[] <= 50'))
  .configure({ ref: 'SeverityList' })

export type SeverityList = typeof SeverityListSchema.infer

export const FindingFilterSchema = type({
  'agentIds?': type(AgentIdListSchema).and(
    type('unknown').describe(
      'For a record to match a filter, one of the values that is specified for this data type property must be the exact match of the value of the <b>agentId</b> property of the <a>Finding</a> data type.',
    ),
  ),
  'autoScalingGroups?': type(AutoScalingGroupListSchema).and(
    type('unknown').describe(
      'For a record to match a filter, one of the values that is specified for this data type property must be the exact match of the value of the <b>autoScalingGroup</b> property of the <a>Finding</a> data type.',
    ),
  ),
  'ruleNames?': type(RuleNameListSchema).and(
    type('unknown').describe(
      'For a record to match a filter, one of the values that is specified for this data type property must be the exact match of the value of the <b>ruleName</b> property of the <a>Finding</a> data type.',
    ),
  ),
  'severities?': type(SeverityListSchema).and(
    type('unknown').describe(
      'For a record to match a filter, one of the values that is specified for this data type property must be the exact match of the value of the <b>severity</b> property of the <a>Finding</a> data type.',
    ),
  ),
  'rulesPackageArns?': type(FilterRulesPackageArnListSchema).and(
    type('unknown').describe(
      'For a record to match a filter, one of the values that is specified for this data type property must be the exact match of the value of the <b>rulesPackageArn</b> property of the <a>Finding</a> data type.',
    ),
  ),
  'attributes?': type(AttributeListSchema).and(
    type('unknown').describe(
      'For a record to match a filter, the list of values that are specified for this data type property must be contained in the list of values of the <b>attributes</b> property of the <a>Finding</a> data type.',
    ),
  ),
  'userAttributes?': type(AttributeListSchema).and(
    type('unknown').describe(
      'For a record to match a filter, the value that is specified for this data type property must be contained in the list of values of the <b>userAttributes</b> property of the <a>Finding</a> data type.',
    ),
  ),
  'creationTimeRange?': type(TimestampRangeSchema).and(
    type('unknown').describe('The time range during which the finding is generated.'),
  ),
})
  .describe('This data type is used as a request parameter in the <a>ListFindings</a> action.')
  .configure({ ref: 'FindingFilter' })

export type FindingFilter = typeof FindingFilterSchema.infer

export const ListFindingsRequestSchema = type({
  'assessmentRunArns?': type(ListParentArnListSchema).and(
    type('unknown').describe(
      'The ARNs of the assessment runs that generate the findings that you want to list.',
    ),
  ),
  'filter?': type(FindingFilterSchema).and(
    type('unknown').describe(
      "<p>You can use this parameter to specify a subset of data to be included in the action's response.</p> <p>For a record to match a filter, all specified filter attributes must match. When multiple values are specified for a filter attribute, any of the values can match.</p>",
    ),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the <b>ListFindings</b> action. Subsequent calls to the action fill <b>nextToken</b> in the request with the value of <b>NextToken</b> from the previous response to continue listing data.',
    ),
  ),
  'maxResults?': type(ListMaxResultsSchema).and(
    type('unknown').describe(
      'You can use this parameter to indicate the maximum number of items you want in the response. The default value is 10. The maximum value is 500.',
    ),
  ),
}).configure({ ref: 'ListFindingsRequest' })

export type ListFindingsRequest = typeof ListFindingsRequestSchema.infer

export const ListRulesPackagesResponseSchema = type({
  rulesPackageArns: type(ListReturnedArnListSchema).and(
    type('unknown').describe(
      'The list of ARNs that specifies the rules packages returned by the action.',
    ),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      ' When a response is generated, if there is more data to be listed, this parameter is present in the response and contains the value to use for the <b>nextToken</b> parameter in a subsequent pagination request. If there is no more data to be listed, this parameter is set to null.',
    ),
  ),
}).configure({ ref: 'ListRulesPackagesResponse' })

export type ListRulesPackagesResponse = typeof ListRulesPackagesResponseSchema.infer

export const ListRulesPackagesRequestSchema = type({
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the <b>ListRulesPackages</b> action. Subsequent calls to the action fill <b>nextToken</b> in the request with the value of <b>NextToken</b> from the previous response to continue listing data.',
    ),
  ),
  'maxResults?': type(ListMaxResultsSchema).and(
    type('unknown').describe(
      'You can use this parameter to indicate the maximum number of items you want in the response. The default value is 10. The maximum value is 500.',
    ),
  ),
}).configure({ ref: 'ListRulesPackagesRequest' })

export type ListRulesPackagesRequest = typeof ListRulesPackagesRequestSchema.infer

export const TagListSchema = type(type(TagSchema).array())
  .and(type('0 <= unknown[] <= 10'))
  .configure({ ref: 'TagList' })

export type TagList = typeof TagListSchema.infer

export const ListTagsForResourceResponseSchema = type({
  tags: type(TagListSchema).and(type('unknown').describe('A collection of key and value pairs.')),
}).configure({ ref: 'ListTagsForResourceResponse' })

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const ListTagsForResourceRequestSchema = type({
  resourceArn: type(ArnSchema).and(
    type('unknown').describe(
      'The ARN that specifies the assessment template whose tags you want to list.',
    ),
  ),
}).configure({ ref: 'ListTagsForResourceRequest' })

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const AgentVersionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'AgentVersion' })

export type AgentVersion = typeof AgentVersionSchema.infer

export const OperatingSystemSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'OperatingSystem' })

export type OperatingSystem = typeof OperatingSystemSchema.infer

export const KernelVersionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'KernelVersion' })

export type KernelVersion = typeof KernelVersionSchema.infer

export const AgentPreviewSchema = type({
  'hostname?': type(HostnameSchema).and(
    type('unknown').describe(
      'The hostname of the EC2 instance on which the Amazon Inspector Agent is installed.',
    ),
  ),
  agentId: type(AgentIdSchema).and(
    type('unknown').describe('The ID of the EC2 instance where the agent is installed.'),
  ),
  'autoScalingGroup?': type(AutoScalingGroupSchema).and(
    type('unknown').describe(
      'The Auto Scaling group for the EC2 instance where the agent is installed.',
    ),
  ),
  'agentHealth?': type(AgentHealthSchema).and(
    type('unknown').describe('The health status of the Amazon Inspector Agent.'),
  ),
  'agentVersion?': type(AgentVersionSchema).and(
    type('unknown').describe('The version of the Amazon Inspector Agent.'),
  ),
  'operatingSystem?': type(OperatingSystemSchema).and(
    type('unknown').describe(
      'The operating system running on the EC2 instance on which the Amazon Inspector Agent is installed.',
    ),
  ),
  'kernelVersion?': type(KernelVersionSchema).and(
    type('unknown').describe(
      'The kernel version of the operating system running on the EC2 instance on which the Amazon Inspector Agent is installed.',
    ),
  ),
  'ipv4Address?': type(Ipv4AddressSchema).and(
    type('unknown').describe(
      'The IP address of the EC2 instance on which the Amazon Inspector Agent is installed.',
    ),
  ),
})
  .describe('Used as a response element in the <a>PreviewAgents</a> action.')
  .configure({ ref: 'AgentPreview' })

export type AgentPreview = typeof AgentPreviewSchema.infer

export const AgentPreviewListSchema = type(type(AgentPreviewSchema).array())
  .and(type('0 <= unknown[] <= 100'))
  .configure({ ref: 'AgentPreviewList' })

export type AgentPreviewList = typeof AgentPreviewListSchema.infer

export const PreviewAgentsResponseSchema = type({
  agentPreviews: type(AgentPreviewListSchema).and(
    type('unknown').describe('The resulting list of agents.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      ' When a response is generated, if there is more data to be listed, this parameter is present in the response and contains the value to use for the <b>nextToken</b> parameter in a subsequent pagination request. If there is no more data to be listed, this parameter is set to null.',
    ),
  ),
}).configure({ ref: 'PreviewAgentsResponse' })

export type PreviewAgentsResponse = typeof PreviewAgentsResponseSchema.infer

export const PreviewAgentsMaxResultsSchema = type('number.integer').configure({
  ref: 'PreviewAgentsMaxResults',
})

export type PreviewAgentsMaxResults = typeof PreviewAgentsMaxResultsSchema.infer

export const PreviewAgentsRequestSchema = type({
  previewAgentsArn: type(ArnSchema).and(
    type('unknown').describe('The ARN of the assessment target whose agents you want to preview.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the <b>PreviewAgents</b> action. Subsequent calls to the action fill <b>nextToken</b> in the request with the value of <b>NextToken</b> from the previous response to continue listing data.',
    ),
  ),
  'maxResults?': type(PreviewAgentsMaxResultsSchema).and(
    type('unknown').describe(
      'You can use this parameter to indicate the maximum number of items you want in the response. The default value is 10. The maximum value is 500.',
    ),
  ),
}).configure({ ref: 'PreviewAgentsRequest' })

export type PreviewAgentsRequest = typeof PreviewAgentsRequestSchema.infer

export const RegisterCrossAccountAccessRoleRequestSchema = type({
  roleArn: type(ArnSchema).and(
    type('unknown').describe(
      'The ARN of the IAM role that grants Amazon Inspector access to AWS Services needed to perform security assessments. ',
    ),
  ),
}).configure({ ref: 'RegisterCrossAccountAccessRoleRequest' })

export type RegisterCrossAccountAccessRoleRequest =
  typeof RegisterCrossAccountAccessRoleRequestSchema.infer

export const RemoveAttributesFromFindingsResponseSchema = type({
  failedItems: type(FailedItemsSchema).and(
    type('unknown').describe(
      'Attributes details that cannot be described. An error code is provided for each failed item.',
    ),
  ),
}).configure({ ref: 'RemoveAttributesFromFindingsResponse' })

export type RemoveAttributesFromFindingsResponse =
  typeof RemoveAttributesFromFindingsResponseSchema.infer

export const UserAttributeKeyListSchema = type(type(AttributeKeySchema).array())
  .and(type('0 <= unknown[] <= 10'))
  .configure({ ref: 'UserAttributeKeyList' })

export type UserAttributeKeyList = typeof UserAttributeKeyListSchema.infer

export const RemoveAttributesFromFindingsRequestSchema = type({
  findingArns: type(AddRemoveAttributesFindingArnListSchema).and(
    type('unknown').describe(
      'The ARNs that specify the findings that you want to remove attributes from.',
    ),
  ),
  attributeKeys: type(UserAttributeKeyListSchema).and(
    type('unknown').describe(
      'The array of attribute keys that you want to remove from specified findings.',
    ),
  ),
}).configure({ ref: 'RemoveAttributesFromFindingsRequest' })

export type RemoveAttributesFromFindingsRequest =
  typeof RemoveAttributesFromFindingsRequestSchema.infer

export const SetTagsForResourceRequestSchema = type({
  resourceArn: type(ArnSchema).and(
    type('unknown').describe('The ARN of the assessment template that you want to set tags to.'),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      'A collection of key and value pairs that you want to set to the assessment template.',
    ),
  ),
}).configure({ ref: 'SetTagsForResourceRequest' })

export type SetTagsForResourceRequest = typeof SetTagsForResourceRequestSchema.infer

export const StartAssessmentRunResponseSchema = type({
  assessmentRunArn: type(ArnSchema).and(
    type('unknown').describe('The ARN of the assessment run that has been started.'),
  ),
}).configure({ ref: 'StartAssessmentRunResponse' })

export type StartAssessmentRunResponse = typeof StartAssessmentRunResponseSchema.infer

export const StartAssessmentRunRequestSchema = type({
  assessmentTemplateArn: type(ArnSchema).and(
    type('unknown').describe(
      'The ARN of the assessment template of the assessment run that you want to start.',
    ),
  ),
  'assessmentRunName?': type(AssessmentRunNameSchema).and(
    type('unknown').describe(
      'You can specify the name for the assessment run. The name must be unique for the assessment template whose ARN is used to start the assessment run.',
    ),
  ),
}).configure({ ref: 'StartAssessmentRunRequest' })

export type StartAssessmentRunRequest = typeof StartAssessmentRunRequestSchema.infer

export const AgentsAlreadyRunningAssessmentExceptionSchema = type('unknown').configure({
  ref: 'AgentsAlreadyRunningAssessmentException',
})

export type AgentsAlreadyRunningAssessmentException =
  typeof AgentsAlreadyRunningAssessmentExceptionSchema.infer

export const StopActionSchema = type("'START_EVALUATION' | 'SKIP_EVALUATION'").configure({
  ref: 'StopAction',
})

export type StopAction = typeof StopActionSchema.infer

export const StopAssessmentRunRequestSchema = type({
  assessmentRunArn: type(ArnSchema).and(
    type('unknown').describe('The ARN of the assessment run that you want to stop.'),
  ),
  'stopAction?': type(StopActionSchema).and(
    type('unknown').describe(
      'An input option that can be set to either START_EVALUATION or SKIP_EVALUATION. START_EVALUATION (the default value), stops the AWS agent from collecting data and begins the results evaluation and the findings generation process. SKIP_EVALUATION cancels the assessment run immediately, after which no findings are generated.',
    ),
  ),
}).configure({ ref: 'StopAssessmentRunRequest' })

export type StopAssessmentRunRequest = typeof StopAssessmentRunRequestSchema.infer

export const SubscribeToEventRequestSchema = type({
  resourceArn: type(ArnSchema).and(
    type('unknown').describe(
      'The ARN of the assessment template that is used during the event for which you want to receive SNS notifications.',
    ),
  ),
  event: type(InspectorEventSchema).and(
    type('unknown').describe('The event for which you want to receive SNS notifications.'),
  ),
  topicArn: type(ArnSchema).and(
    type('unknown').describe('The ARN of the SNS topic to which the SNS notifications are sent.'),
  ),
}).configure({ ref: 'SubscribeToEventRequest' })

export type SubscribeToEventRequest = typeof SubscribeToEventRequestSchema.infer

export const UnsubscribeFromEventRequestSchema = type({
  resourceArn: type(ArnSchema).and(
    type('unknown').describe(
      'The ARN of the assessment template that is used during the event for which you want to stop receiving SNS notifications.',
    ),
  ),
  event: type(InspectorEventSchema).and(
    type('unknown').describe('The event for which you want to stop receiving SNS notifications.'),
  ),
  topicArn: type(ArnSchema).and(
    type('unknown').describe('The ARN of the SNS topic to which SNS notifications are sent.'),
  ),
}).configure({ ref: 'UnsubscribeFromEventRequest' })

export type UnsubscribeFromEventRequest = typeof UnsubscribeFromEventRequestSchema.infer

export const UpdateAssessmentTargetRequestSchema = type({
  assessmentTargetArn: type(ArnSchema).and(
    type('unknown').describe('The ARN of the assessment target that you want to update.'),
  ),
  assessmentTargetName: type(AssessmentTargetNameSchema).and(
    type('unknown').describe('The name of the assessment target that you want to update.'),
  ),
  'resourceGroupArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The ARN of the resource group that is used to specify the new resource group to associate with the assessment target.',
    ),
  ),
}).configure({ ref: 'UpdateAssessmentTargetRequest' })

export type UpdateAssessmentTargetRequest = typeof UpdateAssessmentTargetRequestSchema.infer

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
