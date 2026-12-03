import { type } from 'arktype'

export const FailedItemErrorCodeSchema = type(
  "'INVALID_ARN' | 'DUPLICATE_ARN' | 'ITEM_DOES_NOT_EXIST' | 'ACCESS_DENIED' | 'LIMIT_EXCEEDED' | 'INTERNAL_ERROR'",
)

export type FailedItemErrorCodeSchema = typeof FailedItemErrorCodeSchema.infer

export const BoolSchema = type('boolean')

export type BoolSchema = typeof BoolSchema.infer

export const FailedItemDetailsSchema = type({
  failureCode: type(FailedItemErrorCodeSchema).and(
    type('unknown').describe('The status code of a failed item.'),
  ),
  retryable: type(BoolSchema).and(
    type('unknown').describe(
      'Indicates whether you can immediately retry a request for this item for a specified resource.',
    ),
  ),
}).describe('Includes details about the failed items.')

export type FailedItemDetailsSchema = typeof FailedItemDetailsSchema.infer

export const FailedItemsSchema = type({ '[string]': FailedItemDetailsSchema })

export type FailedItemsSchema = typeof FailedItemsSchema.infer

export const AddAttributesToFindingsResponseSchema = type({
  failedItems: type(FailedItemsSchema).and(
    type('unknown').describe(
      'Attribute details that cannot be described. An error code is provided for each failed item.',
    ),
  ),
})

export type AddAttributesToFindingsResponseSchema =
  typeof AddAttributesToFindingsResponseSchema.infer

export const ArnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))

export type ArnSchema = typeof ArnSchema.infer

export const AddRemoveAttributesFindingArnListSchema = type(type(ArnSchema).array()).and(
  type('1 <= unknown[] <= 10'),
)

export type AddRemoveAttributesFindingArnListSchema =
  typeof AddRemoveAttributesFindingArnListSchema.infer

export const AttributeKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type AttributeKeySchema = typeof AttributeKeySchema.infer

export const AttributeValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type AttributeValueSchema = typeof AttributeValueSchema.infer

export const AttributeSchema = type({
  key: type(AttributeKeySchema).and(type('unknown').describe('The attribute key.')),
  'value?': type(AttributeValueSchema).and(
    type('unknown').describe('The value assigned to the attribute key.'),
  ),
}).describe(
  'This data type is used as a request parameter in the <a>AddAttributesToFindings</a> and <a>CreateAssessmentTemplate</a> actions.',
)

export type AttributeSchema = typeof AttributeSchema.infer

export const UserAttributeListSchema = type(type(AttributeSchema).array()).and(
  type('0 <= unknown[] <= 10'),
)

export type UserAttributeListSchema = typeof UserAttributeListSchema.infer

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
})

export type AddAttributesToFindingsRequestSchema = typeof AddAttributesToFindingsRequestSchema.infer

export const InternalExceptionSchema = type('unknown')

export type InternalExceptionSchema = typeof InternalExceptionSchema.infer

export const InvalidInputExceptionSchema = type('unknown')

export type InvalidInputExceptionSchema = typeof InvalidInputExceptionSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedExceptionSchema = typeof AccessDeniedExceptionSchema.infer

export const NoSuchEntityExceptionSchema = type('unknown')

export type NoSuchEntityExceptionSchema = typeof NoSuchEntityExceptionSchema.infer

export const ServiceTemporarilyUnavailableExceptionSchema = type('unknown')

export type ServiceTemporarilyUnavailableExceptionSchema =
  typeof ServiceTemporarilyUnavailableExceptionSchema.infer

export const CreateAssessmentTargetResponseSchema = type({
  assessmentTargetArn: type(ArnSchema).and(
    type('unknown').describe('The ARN that specifies the assessment target that is created.'),
  ),
})

export type CreateAssessmentTargetResponseSchema = typeof CreateAssessmentTargetResponseSchema.infer

export const AssessmentTargetNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))

export type AssessmentTargetNameSchema = typeof AssessmentTargetNameSchema.infer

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
})

export type CreateAssessmentTargetRequestSchema = typeof CreateAssessmentTargetRequestSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededExceptionSchema = typeof LimitExceededExceptionSchema.infer

export const InvalidCrossAccountRoleExceptionSchema = type('unknown')

export type InvalidCrossAccountRoleExceptionSchema =
  typeof InvalidCrossAccountRoleExceptionSchema.infer

export const CreateAssessmentTemplateResponseSchema = type({
  assessmentTemplateArn: type(ArnSchema).and(
    type('unknown').describe('The ARN that specifies the assessment template that is created.'),
  ),
})

export type CreateAssessmentTemplateResponseSchema =
  typeof CreateAssessmentTemplateResponseSchema.infer

export const AssessmentTemplateNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))

export type AssessmentTemplateNameSchema = typeof AssessmentTemplateNameSchema.infer

export const AssessmentRunDurationSchema = type('number.integer >= 180 & number.integer <= 86400')

export type AssessmentRunDurationSchema = typeof AssessmentRunDurationSchema.infer

export const AssessmentTemplateRulesPackageArnListSchema = type(type(ArnSchema).array()).and(
  type('0 <= unknown[] <= 50'),
)

export type AssessmentTemplateRulesPackageArnListSchema =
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
})

export type CreateAssessmentTemplateRequestSchema =
  typeof CreateAssessmentTemplateRequestSchema.infer

export const UUIDSchema = type('string').and(
  /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/,
)

export type UUIDSchema = typeof UUIDSchema.infer

export const CreateExclusionsPreviewResponseSchema = type({
  previewToken: type(UUIDSchema).and(
    type('unknown').describe(
      'Specifies the unique identifier of the requested exclusions preview. You can use the unique identifier to retrieve the exclusions preview when running the GetExclusionsPreview API.',
    ),
  ),
})

export type CreateExclusionsPreviewResponseSchema =
  typeof CreateExclusionsPreviewResponseSchema.infer

export const CreateExclusionsPreviewRequestSchema = type({
  assessmentTemplateArn: type(ArnSchema).and(
    type('unknown').describe(
      'The ARN that specifies the assessment template for which you want to create an exclusions preview.',
    ),
  ),
})

export type CreateExclusionsPreviewRequestSchema = typeof CreateExclusionsPreviewRequestSchema.infer

export const PreviewGenerationInProgressExceptionSchema = type('unknown')

export type PreviewGenerationInProgressExceptionSchema =
  typeof PreviewGenerationInProgressExceptionSchema.infer

export const CreateResourceGroupResponseSchema = type({
  resourceGroupArn: type(ArnSchema).and(
    type('unknown').describe('The ARN that specifies the resource group that is created.'),
  ),
})

export type CreateResourceGroupResponseSchema = typeof CreateResourceGroupResponseSchema.infer

export const TagKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKeySchema = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValueSchema = typeof TagValueSchema.infer

export const ResourceGroupTagSchema = type({
  key: type(TagKeySchema).and(type('unknown').describe('A tag key.')),
  'value?': type(TagValueSchema).and(type('unknown').describe('The value assigned to a tag key.')),
}).describe('This data type is used as one of the elements of the <a>ResourceGroup</a> data type.')

export type ResourceGroupTagSchema = typeof ResourceGroupTagSchema.infer

export const ResourceGroupTagsSchema = type(type(ResourceGroupTagSchema).array()).and(
  type('1 <= unknown[] <= 10'),
)

export type ResourceGroupTagsSchema = typeof ResourceGroupTagsSchema.infer

export const CreateResourceGroupRequestSchema = type({
  resourceGroupTags: type(ResourceGroupTagsSchema).and(
    type('unknown').describe(
      '<p>A collection of keys and an array of possible values, \'[{"key":"key1","values":["Value1","Value2"]},{"key":"Key2","values":["Value3"]}]\'.</p> <p>For example,\'[{"key":"Name","values":["TestEC2Instance"]}]\'.</p>',
    ),
  ),
})

export type CreateResourceGroupRequestSchema = typeof CreateResourceGroupRequestSchema.infer

export const DeleteAssessmentRunRequestSchema = type({
  assessmentRunArn: type(ArnSchema).and(
    type('unknown').describe('The ARN that specifies the assessment run that you want to delete.'),
  ),
})

export type DeleteAssessmentRunRequestSchema = typeof DeleteAssessmentRunRequestSchema.infer

export const AssessmentRunInProgressExceptionSchema = type('unknown')

export type AssessmentRunInProgressExceptionSchema =
  typeof AssessmentRunInProgressExceptionSchema.infer

export const DeleteAssessmentTargetRequestSchema = type({
  assessmentTargetArn: type(ArnSchema).and(
    type('unknown').describe(
      'The ARN that specifies the assessment target that you want to delete.',
    ),
  ),
})

export type DeleteAssessmentTargetRequestSchema = typeof DeleteAssessmentTargetRequestSchema.infer

export const DeleteAssessmentTemplateRequestSchema = type({
  assessmentTemplateArn: type(ArnSchema).and(
    type('unknown').describe(
      'The ARN that specifies the assessment template that you want to delete.',
    ),
  ),
})

export type DeleteAssessmentTemplateRequestSchema =
  typeof DeleteAssessmentTemplateRequestSchema.infer

export const AssessmentRunNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))

export type AssessmentRunNameSchema = typeof AssessmentRunNameSchema.infer

export const AssessmentRunStateSchema = type(
  "'CREATED' | 'START_DATA_COLLECTION_PENDING' | 'START_DATA_COLLECTION_IN_PROGRESS' | 'COLLECTING_DATA' | 'STOP_DATA_COLLECTION_PENDING' | 'DATA_COLLECTED' | 'START_EVALUATING_RULES_PENDING' | 'EVALUATING_RULES' | 'FAILED' | 'ERROR' | 'COMPLETED' | 'COMPLETED_WITH_ERRORS' | 'CANCELED'",
)

export type AssessmentRunStateSchema = typeof AssessmentRunStateSchema.infer

export const AssessmentRulesPackageArnListSchema = type(type(ArnSchema).array()).and(
  type('1 <= unknown[] <= 50'),
)

export type AssessmentRulesPackageArnListSchema = typeof AssessmentRulesPackageArnListSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type TimestampSchema = typeof TimestampSchema.infer

export const AssessmentRunStateChangeSchema = type({
  stateChangedAt: type(TimestampSchema).and(
    type('unknown').describe('The last time the assessment run state changed.'),
  ),
  state: type(AssessmentRunStateSchema).and(type('unknown').describe('The assessment run state.')),
}).describe('Used as one of the elements of the <a>AssessmentRun</a> data type.')

export type AssessmentRunStateChangeSchema = typeof AssessmentRunStateChangeSchema.infer

export const AssessmentRunStateChangeListSchema = type(
  type(AssessmentRunStateChangeSchema).array(),
).and(type('0 <= unknown[] <= 50'))

export type AssessmentRunStateChangeListSchema = typeof AssessmentRunStateChangeListSchema.infer

export const InspectorEventSchema = type(
  "'ASSESSMENT_RUN_STARTED' | 'ASSESSMENT_RUN_COMPLETED' | 'ASSESSMENT_RUN_STATE_CHANGED' | 'FINDING_REPORTED' | 'OTHER'",
)

export type InspectorEventSchema = typeof InspectorEventSchema.infer

export const MessageSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type MessageSchema = typeof MessageSchema.infer

export const AssessmentRunNotificationSnsStatusCodeSchema = type(
  "'SUCCESS' | 'TOPIC_DOES_NOT_EXIST' | 'ACCESS_DENIED' | 'INTERNAL_ERROR'",
)

export type AssessmentRunNotificationSnsStatusCodeSchema =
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
}).describe('Used as one of the elements of the <a>AssessmentRun</a> data type.')

export type AssessmentRunNotificationSchema = typeof AssessmentRunNotificationSchema.infer

export const AssessmentRunNotificationListSchema = type(
  type(AssessmentRunNotificationSchema).array(),
).and(type('0 <= unknown[] <= 50'))

export type AssessmentRunNotificationListSchema = typeof AssessmentRunNotificationListSchema.infer

export const FindingCountSchema = type('number.integer')

export type FindingCountSchema = typeof FindingCountSchema.infer

export const AssessmentRunFindingCountsSchema = type({ '[string]': FindingCountSchema })

export type AssessmentRunFindingCountsSchema = typeof AssessmentRunFindingCountsSchema.infer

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
}).describe(
  '<p>A snapshot of an Amazon Inspector assessment run that contains the findings of the assessment run .</p> <p>Used as the response element in the <a>DescribeAssessmentRuns</a> action.</p>',
)

export type AssessmentRunSchema = typeof AssessmentRunSchema.infer

export const AssessmentRunListSchema = type(type(AssessmentRunSchema).array()).and(
  type('0 <= unknown[] <= 10'),
)

export type AssessmentRunListSchema = typeof AssessmentRunListSchema.infer

export const DescribeAssessmentRunsResponseSchema = type({
  assessmentRuns: type(AssessmentRunListSchema).and(
    type('unknown').describe('Information about the assessment run.'),
  ),
  failedItems: type(FailedItemsSchema).and(
    type('unknown').describe(
      'Assessment run details that cannot be described. An error code is provided for each failed item.',
    ),
  ),
})

export type DescribeAssessmentRunsResponseSchema = typeof DescribeAssessmentRunsResponseSchema.infer

export const BatchDescribeArnListSchema = type(type(ArnSchema).array()).and(
  type('1 <= unknown[] <= 10'),
)

export type BatchDescribeArnListSchema = typeof BatchDescribeArnListSchema.infer

export const DescribeAssessmentRunsRequestSchema = type({
  assessmentRunArns: type(BatchDescribeArnListSchema).and(
    type('unknown').describe(
      'The ARN that specifies the assessment run that you want to describe.',
    ),
  ),
})

export type DescribeAssessmentRunsRequestSchema = typeof DescribeAssessmentRunsRequestSchema.infer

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
}).describe(
  'Contains information about an Amazon Inspector application. This data type is used as the response element in the <a>DescribeAssessmentTargets</a> action.',
)

export type AssessmentTargetSchema = typeof AssessmentTargetSchema.infer

export const AssessmentTargetListSchema = type(type(AssessmentTargetSchema).array()).and(
  type('0 <= unknown[] <= 10'),
)

export type AssessmentTargetListSchema = typeof AssessmentTargetListSchema.infer

export const DescribeAssessmentTargetsResponseSchema = type({
  assessmentTargets: type(AssessmentTargetListSchema).and(
    type('unknown').describe('Information about the assessment targets.'),
  ),
  failedItems: type(FailedItemsSchema).and(
    type('unknown').describe(
      'Assessment target details that cannot be described. An error code is provided for each failed item.',
    ),
  ),
})

export type DescribeAssessmentTargetsResponseSchema =
  typeof DescribeAssessmentTargetsResponseSchema.infer

export const DescribeAssessmentTargetsRequestSchema = type({
  assessmentTargetArns: type(BatchDescribeArnListSchema).and(
    type('unknown').describe(
      'The ARNs that specifies the assessment targets that you want to describe.',
    ),
  ),
})

export type DescribeAssessmentTargetsRequestSchema =
  typeof DescribeAssessmentTargetsRequestSchema.infer

export const ArnCountSchema = type('number.integer')

export type ArnCountSchema = typeof ArnCountSchema.infer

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
}).describe(
  'Contains information about an Amazon Inspector assessment template. This data type is used as the response element in the <a>DescribeAssessmentTemplates</a> action.',
)

export type AssessmentTemplateSchema = typeof AssessmentTemplateSchema.infer

export const AssessmentTemplateListSchema = type(type(AssessmentTemplateSchema).array()).and(
  type('0 <= unknown[] <= 10'),
)

export type AssessmentTemplateListSchema = typeof AssessmentTemplateListSchema.infer

export const DescribeAssessmentTemplatesResponseSchema = type({
  assessmentTemplates: type(AssessmentTemplateListSchema).and(
    type('unknown').describe('Information about the assessment templates.'),
  ),
  failedItems: type(FailedItemsSchema).and(
    type('unknown').describe(
      'Assessment template details that cannot be described. An error code is provided for each failed item.',
    ),
  ),
})

export type DescribeAssessmentTemplatesResponseSchema =
  typeof DescribeAssessmentTemplatesResponseSchema.infer

export const DescribeAssessmentTemplatesRequestSchema = type({
  assessmentTemplateArns: BatchDescribeArnListSchema,
})

export type DescribeAssessmentTemplatesRequestSchema =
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
})

export type DescribeCrossAccountAccessRoleResponseSchema =
  typeof DescribeCrossAccountAccessRoleResponseSchema.infer

export const TextSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 20000 || ctx.mustBe('at most 20000 characters'))

export type TextSchema = typeof TextSchema.infer

export const ScopeTypeSchema = type("'INSTANCE_ID' | 'RULES_PACKAGE_ARN'")

export type ScopeTypeSchema = typeof ScopeTypeSchema.infer

export const ScopeValueSchema = type('string')

export type ScopeValueSchema = typeof ScopeValueSchema.infer

export const ScopeSchema = type({
  'key?': type(ScopeTypeSchema).and(type('unknown').describe('The type of the scope.')),
  'value?': type(ScopeValueSchema).and(
    type('unknown').describe('The resource identifier for the specified scope type.'),
  ),
}).describe('This data type contains key-value pairs that identify various Amazon resources.')

export type ScopeSchema = typeof ScopeSchema.infer

export const ScopeListSchema = type(type(ScopeSchema).array()).and(type('unknown[] >= 1'))

export type ScopeListSchema = typeof ScopeListSchema.infer

export const AttributeListSchema = type(type(AttributeSchema).array()).and(
  type('0 <= unknown[] <= 50'),
)

export type AttributeListSchema = typeof AttributeListSchema.infer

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
}).describe('Contains information about what was excluded from an assessment run.')

export type ExclusionSchema = typeof ExclusionSchema.infer

export const ExclusionMapSchema = type({ '[string]': ExclusionSchema })

export type ExclusionMapSchema = typeof ExclusionMapSchema.infer

export const DescribeExclusionsResponseSchema = type({
  exclusions: type(ExclusionMapSchema).and(
    type('unknown').describe('Information about the exclusions.'),
  ),
  failedItems: type(FailedItemsSchema).and(
    type('unknown').describe(
      'Exclusion details that cannot be described. An error code is provided for each failed item.',
    ),
  ),
})

export type DescribeExclusionsResponseSchema = typeof DescribeExclusionsResponseSchema.infer

export const BatchDescribeExclusionsArnListSchema = type(type(ArnSchema).array()).and(
  type('1 <= unknown[] <= 100'),
)

export type BatchDescribeExclusionsArnListSchema = typeof BatchDescribeExclusionsArnListSchema.infer

export const LocaleSchema = type("'EN_US'")

export type LocaleSchema = typeof LocaleSchema.infer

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
})

export type DescribeExclusionsRequestSchema = typeof DescribeExclusionsRequestSchema.infer

export const NumericVersionSchema = type('number.integer >= 0')

export type NumericVersionSchema = typeof NumericVersionSchema.infer

export const ServiceNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ServiceNameSchema = typeof ServiceNameSchema.infer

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
}).describe('This data type is used in the <a>Finding</a> data type.')

export type InspectorServiceAttributesSchema = typeof InspectorServiceAttributesSchema.infer

export const AssetTypeSchema = type("'ec2-instance'")

export type AssetTypeSchema = typeof AssetTypeSchema.infer

export const AgentIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type AgentIdSchema = typeof AgentIdSchema.infer

export const AutoScalingGroupSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type AutoScalingGroupSchema = typeof AutoScalingGroupSchema.infer

export const AmiIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type AmiIdSchema = typeof AmiIdSchema.infer

export const HostnameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type HostnameSchema = typeof HostnameSchema.infer

export const Ipv4AddressSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 7 || ctx.mustBe('at least 7 characters'))
  .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))

export type Ipv4AddressSchema = typeof Ipv4AddressSchema.infer

export const Ipv4AddressListSchema = type(type(Ipv4AddressSchema).array()).and(
  type('0 <= unknown[] <= 50'),
)

export type Ipv4AddressListSchema = typeof Ipv4AddressListSchema.infer

export const TagSchema = type({
  key: type(TagKeySchema).and(type('unknown').describe('A tag key.')),
  'value?': type(TagValueSchema).and(type('unknown').describe('A value assigned to a tag key.')),
}).describe(
  'A key and value pair. This data type is used as a request parameter in the <a>SetTagsForResource</a> action and a response element in the <a>ListTagsForResource</a> action.',
)

export type TagSchema = typeof TagSchema.infer

export const TagsSchema = type(TagSchema).array()

export type TagsSchema = typeof TagsSchema.infer

export const PrivateIpSchema = type({
  'privateDnsName?': type(TextSchema).and(
    type('unknown').describe('The DNS name of the private IP address.'),
  ),
  'privateIpAddress?': type(TextSchema).and(
    type('unknown').describe('The full IP address of the network inteface.'),
  ),
}).describe(
  'Contains information about a private IP address associated with a network interface. This data type is used as a response element in the <a>DescribeFindings</a> action.',
)

export type PrivateIpSchema = typeof PrivateIpSchema.infer

export const PrivateIpAddressesSchema = type(PrivateIpSchema).array()

export type PrivateIpAddressesSchema = typeof PrivateIpAddressesSchema.infer

export const Ipv6AddressesSchema = type(TextSchema).array()

export type Ipv6AddressesSchema = typeof Ipv6AddressesSchema.infer

export const SecurityGroupSchema = type({
  'groupName?': type(TextSchema).and(type('unknown').describe('The name of the security group.')),
  'groupId?': type(TextSchema).and(type('unknown').describe('The ID of the security group.')),
}).describe(
  'Contains information about a security group associated with a network interface. This data type is used as one of the elements of the <a>NetworkInterface</a> data type.',
)

export type SecurityGroupSchema = typeof SecurityGroupSchema.infer

export const SecurityGroupsSchema = type(SecurityGroupSchema).array()

export type SecurityGroupsSchema = typeof SecurityGroupsSchema.infer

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
}).describe(
  'Contains information about the network interfaces interacting with an EC2 instance. This data type is used as one of the elements of the <a>AssetAttributes</a> data type.',
)

export type NetworkInterfaceSchema = typeof NetworkInterfaceSchema.infer

export const NetworkInterfacesSchema = type(NetworkInterfaceSchema).array()

export type NetworkInterfacesSchema = typeof NetworkInterfacesSchema.infer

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
}).describe('A collection of attributes of the host from which the finding is generated.')

export type AssetAttributesSchema = typeof AssetAttributesSchema.infer

export const FindingIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type FindingIdSchema = typeof FindingIdSchema.infer

export const SeveritySchema = type("'Low' | 'Medium' | 'High' | 'Informational' | 'Undefined'")

export type SeveritySchema = typeof SeveritySchema.infer

export const NumericSeveritySchema = type('number >= 0 & number <= 10')

export type NumericSeveritySchema = typeof NumericSeveritySchema.infer

export const IocConfidenceSchema = type('number.integer >= 0 & number.integer <= 10')

export type IocConfidenceSchema = typeof IocConfidenceSchema.infer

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
}).describe(
  'Contains information about an Amazon Inspector finding. This data type is used as the response element in the <a>DescribeFindings</a> action.',
)

export type FindingSchema = typeof FindingSchema.infer

export const FindingListSchema = type(type(FindingSchema).array()).and(
  type('0 <= unknown[] <= 100'),
)

export type FindingListSchema = typeof FindingListSchema.infer

export const DescribeFindingsResponseSchema = type({
  findings: type(FindingListSchema).and(type('unknown').describe('Information about the finding.')),
  failedItems: type(FailedItemsSchema).and(
    type('unknown').describe(
      'Finding details that cannot be described. An error code is provided for each failed item.',
    ),
  ),
})

export type DescribeFindingsResponseSchema = typeof DescribeFindingsResponseSchema.infer

export const DescribeFindingsRequestSchema = type({
  findingArns: type(BatchDescribeArnListSchema).and(
    type('unknown').describe('The ARN that specifies the finding that you want to describe.'),
  ),
  'locale?': type(LocaleSchema).and(
    type('unknown').describe(
      'The locale into which you want to translate a finding description, recommendation, and the short description that identifies the finding.',
    ),
  ),
})

export type DescribeFindingsRequestSchema = typeof DescribeFindingsRequestSchema.infer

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
}).describe(
  'Contains information about a resource group. The resource group defines a set of tags that, when queried, identify the AWS resources that make up the assessment target. This data type is used as the response element in the <a>DescribeResourceGroups</a> action.',
)

export type ResourceGroupSchema = typeof ResourceGroupSchema.infer

export const ResourceGroupListSchema = type(type(ResourceGroupSchema).array()).and(
  type('0 <= unknown[] <= 10'),
)

export type ResourceGroupListSchema = typeof ResourceGroupListSchema.infer

export const DescribeResourceGroupsResponseSchema = type({
  resourceGroups: type(ResourceGroupListSchema).and(
    type('unknown').describe('Information about a resource group.'),
  ),
  failedItems: type(FailedItemsSchema).and(
    type('unknown').describe(
      'Resource group details that cannot be described. An error code is provided for each failed item.',
    ),
  ),
})

export type DescribeResourceGroupsResponseSchema = typeof DescribeResourceGroupsResponseSchema.infer

export const DescribeResourceGroupsRequestSchema = type({
  resourceGroupArns: type(BatchDescribeArnListSchema).and(
    type('unknown').describe(
      'The ARN that specifies the resource group that you want to describe.',
    ),
  ),
})

export type DescribeResourceGroupsRequestSchema = typeof DescribeResourceGroupsRequestSchema.infer

export const RulesPackageNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type RulesPackageNameSchema = typeof RulesPackageNameSchema.infer

export const VersionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type VersionSchema = typeof VersionSchema.infer

export const ProviderNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type ProviderNameSchema = typeof ProviderNameSchema.infer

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
}).describe(
  'Contains information about an Amazon Inspector rules package. This data type is used as the response element in the <a>DescribeRulesPackages</a> action.',
)

export type RulesPackageSchema = typeof RulesPackageSchema.infer

export const RulesPackageListSchema = type(type(RulesPackageSchema).array()).and(
  type('0 <= unknown[] <= 10'),
)

export type RulesPackageListSchema = typeof RulesPackageListSchema.infer

export const DescribeRulesPackagesResponseSchema = type({
  rulesPackages: type(RulesPackageListSchema).and(
    type('unknown').describe('Information about the rules package.'),
  ),
  failedItems: type(FailedItemsSchema).and(
    type('unknown').describe(
      'Rules package details that cannot be described. An error code is provided for each failed item.',
    ),
  ),
})

export type DescribeRulesPackagesResponseSchema = typeof DescribeRulesPackagesResponseSchema.infer

export const DescribeRulesPackagesRequestSchema = type({
  rulesPackageArns: type(BatchDescribeArnListSchema).and(
    type('unknown').describe('The ARN that specifies the rules package that you want to describe.'),
  ),
  'locale?': type(LocaleSchema).and(
    type('unknown').describe(
      'The locale that you want to translate a rules package description into.',
    ),
  ),
})

export type DescribeRulesPackagesRequestSchema = typeof DescribeRulesPackagesRequestSchema.infer

export const ReportStatusSchema = type("'WORK_IN_PROGRESS' | 'FAILED' | 'COMPLETED'")

export type ReportStatusSchema = typeof ReportStatusSchema.infer

export const UrlSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
)

export type UrlSchema = typeof UrlSchema.infer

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
})

export type GetAssessmentReportResponseSchema = typeof GetAssessmentReportResponseSchema.infer

export const ReportFileFormatSchema = type("'HTML' | 'PDF'")

export type ReportFileFormatSchema = typeof ReportFileFormatSchema.infer

export const ReportTypeSchema = type("'FINDING' | 'FULL'")

export type ReportTypeSchema = typeof ReportTypeSchema.infer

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
})

export type GetAssessmentReportRequestSchema = typeof GetAssessmentReportRequestSchema.infer

export const UnsupportedFeatureExceptionSchema = type('unknown')

export type UnsupportedFeatureExceptionSchema = typeof UnsupportedFeatureExceptionSchema.infer

export const PreviewStatusSchema = type("'WORK_IN_PROGRESS' | 'COMPLETED'")

export type PreviewStatusSchema = typeof PreviewStatusSchema.infer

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
}).describe(
  'Contains information about what is excluded from an assessment run given the current state of the assessment template.',
)

export type ExclusionPreviewSchema = typeof ExclusionPreviewSchema.infer

export const ExclusionPreviewListSchema = type(type(ExclusionPreviewSchema).array()).and(
  type('0 <= unknown[] <= 100'),
)

export type ExclusionPreviewListSchema = typeof ExclusionPreviewListSchema.infer

export const PaginationTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))

export type PaginationTokenSchema = typeof PaginationTokenSchema.infer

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
})

export type GetExclusionsPreviewResponseSchema = typeof GetExclusionsPreviewResponseSchema.infer

export const ListMaxResultsSchema = type('number.integer')

export type ListMaxResultsSchema = typeof ListMaxResultsSchema.infer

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
})

export type GetExclusionsPreviewRequestSchema = typeof GetExclusionsPreviewRequestSchema.infer

export const MessageTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))

export type MessageTypeSchema = typeof MessageTypeSchema.infer

export const LongSchema = type('number.integer')

export type LongSchema = typeof LongSchema.infer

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
}).describe(
  'The metadata about the Amazon Inspector application data metrics collected by the agent. This data type is used as the response element in the <a>GetTelemetryMetadata</a> action.',
)

export type TelemetryMetadataSchema = typeof TelemetryMetadataSchema.infer

export const TelemetryMetadataListSchema = type(type(TelemetryMetadataSchema).array()).and(
  type('0 <= unknown[] <= 5000'),
)

export type TelemetryMetadataListSchema = typeof TelemetryMetadataListSchema.infer

export const GetTelemetryMetadataResponseSchema = type({
  telemetryMetadata: type(TelemetryMetadataListSchema).and(
    type('unknown').describe('Telemetry details.'),
  ),
})

export type GetTelemetryMetadataResponseSchema = typeof GetTelemetryMetadataResponseSchema.infer

export const GetTelemetryMetadataRequestSchema = type({
  assessmentRunArn: type(ArnSchema).and(
    type('unknown').describe(
      'The ARN that specifies the assessment run that has the telemetry data that you want to obtain.',
    ),
  ),
})

export type GetTelemetryMetadataRequestSchema = typeof GetTelemetryMetadataRequestSchema.infer

export const AgentHealthSchema = type("'HEALTHY' | 'UNHEALTHY' | 'UNKNOWN'")

export type AgentHealthSchema = typeof AgentHealthSchema.infer

export const AgentHealthCodeSchema = type(
  "'IDLE' | 'RUNNING' | 'SHUTDOWN' | 'UNHEALTHY' | 'THROTTLED' | 'UNKNOWN'",
)

export type AgentHealthCodeSchema = typeof AgentHealthCodeSchema.infer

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
}).describe(
  'Contains information about an Amazon Inspector agent. This data type is used as a response element in the <a>ListAssessmentRunAgents</a> action.',
)

export type AssessmentRunAgentSchema = typeof AssessmentRunAgentSchema.infer

export const AssessmentRunAgentListSchema = type(type(AssessmentRunAgentSchema).array()).and(
  type('0 <= unknown[] <= 500'),
)

export type AssessmentRunAgentListSchema = typeof AssessmentRunAgentListSchema.infer

export const ListAssessmentRunAgentsResponseSchema = type({
  assessmentRunAgents: type(AssessmentRunAgentListSchema).and(
    type('unknown').describe('A list of ARNs that specifies the agents returned by the action.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      ' When a response is generated, if there is more data to be listed, this parameter is present in the response and contains the value to use for the <b>nextToken</b> parameter in a subsequent pagination request. If there is no more data to be listed, this parameter is set to null.',
    ),
  ),
})

export type ListAssessmentRunAgentsResponseSchema =
  typeof ListAssessmentRunAgentsResponseSchema.infer

export const AgentHealthListSchema = type(type(AgentHealthSchema).array()).and(
  type('0 <= unknown[] <= 10'),
)

export type AgentHealthListSchema = typeof AgentHealthListSchema.infer

export const AgentHealthCodeListSchema = type(type(AgentHealthCodeSchema).array()).and(
  type('0 <= unknown[] <= 10'),
)

export type AgentHealthCodeListSchema = typeof AgentHealthCodeListSchema.infer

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
}).describe(
  'Contains information about an Amazon Inspector agent. This data type is used as a request parameter in the <a>ListAssessmentRunAgents</a> action.',
)

export type AgentFilterSchema = typeof AgentFilterSchema.infer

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
})

export type ListAssessmentRunAgentsRequestSchema = typeof ListAssessmentRunAgentsRequestSchema.infer

export const ListReturnedArnListSchema = type(type(ArnSchema).array()).and(
  type('0 <= unknown[] <= 100'),
)

export type ListReturnedArnListSchema = typeof ListReturnedArnListSchema.infer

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
})

export type ListAssessmentRunsResponseSchema = typeof ListAssessmentRunsResponseSchema.infer

export const ListParentArnListSchema = type(type(ArnSchema).array()).and(
  type('0 <= unknown[] <= 50'),
)

export type ListParentArnListSchema = typeof ListParentArnListSchema.infer

export const NamePatternSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))

export type NamePatternSchema = typeof NamePatternSchema.infer

export const AssessmentRunStateListSchema = type(type(AssessmentRunStateSchema).array()).and(
  type('0 <= unknown[] <= 50'),
)

export type AssessmentRunStateListSchema = typeof AssessmentRunStateListSchema.infer

export const DurationRangeSchema = type({
  'minSeconds?': type(AssessmentRunDurationSchema).and(
    type('unknown').describe('The minimum value of the duration range. Must be greater than zero.'),
  ),
  'maxSeconds?': type(AssessmentRunDurationSchema).and(
    type('unknown').describe(
      'The maximum value of the duration range. Must be less than or equal to 604800 seconds (1 week).',
    ),
  ),
}).describe('This data type is used in the <a>AssessmentTemplateFilter</a> data type.')

export type DurationRangeSchema = typeof DurationRangeSchema.infer

export const FilterRulesPackageArnListSchema = type(type(ArnSchema).array()).and(
  type('0 <= unknown[] <= 50'),
)

export type FilterRulesPackageArnListSchema = typeof FilterRulesPackageArnListSchema.infer

export const TimestampRangeSchema = type({
  'beginDate?': type(TimestampSchema).and(
    type('unknown').describe('The minimum value of the timestamp range.'),
  ),
  'endDate?': type(TimestampSchema).and(
    type('unknown').describe('The maximum value of the timestamp range.'),
  ),
}).describe('This data type is used in the <a>AssessmentRunFilter</a> data type.')

export type TimestampRangeSchema = typeof TimestampRangeSchema.infer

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
}).describe('Used as the request parameter in the <a>ListAssessmentRuns</a> action.')

export type AssessmentRunFilterSchema = typeof AssessmentRunFilterSchema.infer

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
})

export type ListAssessmentRunsRequestSchema = typeof ListAssessmentRunsRequestSchema.infer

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
})

export type ListAssessmentTargetsResponseSchema = typeof ListAssessmentTargetsResponseSchema.infer

export const AssessmentTargetFilterSchema = type({
  'assessmentTargetNamePattern?': type(NamePatternSchema).and(
    type('unknown').describe(
      'For a record to match a filter, an explicit value or a string that contains a wildcard that is specified for this data type property must match the value of the <b>assessmentTargetName</b> property of the <a>AssessmentTarget</a> data type.',
    ),
  ),
}).describe('Used as the request parameter in the <a>ListAssessmentTargets</a> action.')

export type AssessmentTargetFilterSchema = typeof AssessmentTargetFilterSchema.infer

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
})

export type ListAssessmentTargetsRequestSchema = typeof ListAssessmentTargetsRequestSchema.infer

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
})

export type ListAssessmentTemplatesResponseSchema =
  typeof ListAssessmentTemplatesResponseSchema.infer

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
}).describe('Used as the request parameter in the <a>ListAssessmentTemplates</a> action.')

export type AssessmentTemplateFilterSchema = typeof AssessmentTemplateFilterSchema.infer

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
})

export type ListAssessmentTemplatesRequestSchema = typeof ListAssessmentTemplatesRequestSchema.infer

export const EventSubscriptionSchema = type({
  event: type(InspectorEventSchema).and(
    type('unknown').describe(
      'The event for which Amazon Simple Notification Service (SNS) notifications are sent.',
    ),
  ),
  subscribedAt: type(TimestampSchema).and(
    type('unknown').describe('The time at which <a>SubscribeToEvent</a> is called.'),
  ),
}).describe('This data type is used in the <a>Subscription</a> data type.')

export type EventSubscriptionSchema = typeof EventSubscriptionSchema.infer

export const EventSubscriptionListSchema = type(type(EventSubscriptionSchema).array()).and(
  type('1 <= unknown[] <= 50'),
)

export type EventSubscriptionListSchema = typeof EventSubscriptionListSchema.infer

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
}).describe(
  'This data type is used as a response element in the <a>ListEventSubscriptions</a> action.',
)

export type SubscriptionSchema = typeof SubscriptionSchema.infer

export const SubscriptionListSchema = type(type(SubscriptionSchema).array()).and(
  type('0 <= unknown[] <= 50'),
)

export type SubscriptionListSchema = typeof SubscriptionListSchema.infer

export const ListEventSubscriptionsResponseSchema = type({
  subscriptions: type(SubscriptionListSchema).and(
    type('unknown').describe('Details of the returned event subscriptions.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      ' When a response is generated, if there is more data to be listed, this parameter is present in the response and contains the value to use for the <b>nextToken</b> parameter in a subsequent pagination request. If there is no more data to be listed, this parameter is set to null.',
    ),
  ),
})

export type ListEventSubscriptionsResponseSchema = typeof ListEventSubscriptionsResponseSchema.infer

export const ListEventSubscriptionsMaxResultsSchema = type('number.integer')

export type ListEventSubscriptionsMaxResultsSchema =
  typeof ListEventSubscriptionsMaxResultsSchema.infer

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
})

export type ListEventSubscriptionsRequestSchema = typeof ListEventSubscriptionsRequestSchema.infer

export const ListExclusionsResponseSchema = type({
  exclusionArns: type(ListReturnedArnListSchema).and(
    type('unknown').describe("A list of exclusions' ARNs returned by the action."),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'When a response is generated, if there is more data to be listed, this parameters is present in the response and contains the value to use for the nextToken parameter in a subsequent pagination request. If there is no more data to be listed, this parameter is set to null.',
    ),
  ),
})

export type ListExclusionsResponseSchema = typeof ListExclusionsResponseSchema.infer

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
})

export type ListExclusionsRequestSchema = typeof ListExclusionsRequestSchema.infer

export const ListFindingsResponseSchema = type({
  findingArns: type(ListReturnedArnListSchema).and(
    type('unknown').describe('A list of ARNs that specifies the findings returned by the action.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      ' When a response is generated, if there is more data to be listed, this parameter is present in the response and contains the value to use for the <b>nextToken</b> parameter in a subsequent pagination request. If there is no more data to be listed, this parameter is set to null.',
    ),
  ),
})

export type ListFindingsResponseSchema = typeof ListFindingsResponseSchema.infer

export const AgentIdListSchema = type(type(AgentIdSchema).array()).and(type('0 <= unknown[] <= 99'))

export type AgentIdListSchema = typeof AgentIdListSchema.infer

export const AutoScalingGroupListSchema = type(type(AutoScalingGroupSchema).array()).and(
  type('0 <= unknown[] <= 20'),
)

export type AutoScalingGroupListSchema = typeof AutoScalingGroupListSchema.infer

export const RuleNameSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
)

export type RuleNameSchema = typeof RuleNameSchema.infer

export const RuleNameListSchema = type(type(RuleNameSchema).array()).and(
  type('0 <= unknown[] <= 50'),
)

export type RuleNameListSchema = typeof RuleNameListSchema.infer

export const SeverityListSchema = type(type(SeveritySchema).array()).and(
  type('0 <= unknown[] <= 50'),
)

export type SeverityListSchema = typeof SeverityListSchema.infer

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
}).describe('This data type is used as a request parameter in the <a>ListFindings</a> action.')

export type FindingFilterSchema = typeof FindingFilterSchema.infer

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
})

export type ListFindingsRequestSchema = typeof ListFindingsRequestSchema.infer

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
})

export type ListRulesPackagesResponseSchema = typeof ListRulesPackagesResponseSchema.infer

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
})

export type ListRulesPackagesRequestSchema = typeof ListRulesPackagesRequestSchema.infer

export const TagListSchema = type(type(TagSchema).array()).and(type('0 <= unknown[] <= 10'))

export type TagListSchema = typeof TagListSchema.infer

export const ListTagsForResourceResponseSchema = type({
  tags: type(TagListSchema).and(type('unknown').describe('A collection of key and value pairs.')),
})

export type ListTagsForResourceResponseSchema = typeof ListTagsForResourceResponseSchema.infer

export const ListTagsForResourceRequestSchema = type({
  resourceArn: type(ArnSchema).and(
    type('unknown').describe(
      'The ARN that specifies the assessment template whose tags you want to list.',
    ),
  ),
})

export type ListTagsForResourceRequestSchema = typeof ListTagsForResourceRequestSchema.infer

export const AgentVersionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type AgentVersionSchema = typeof AgentVersionSchema.infer

export const OperatingSystemSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type OperatingSystemSchema = typeof OperatingSystemSchema.infer

export const KernelVersionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type KernelVersionSchema = typeof KernelVersionSchema.infer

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
}).describe('Used as a response element in the <a>PreviewAgents</a> action.')

export type AgentPreviewSchema = typeof AgentPreviewSchema.infer

export const AgentPreviewListSchema = type(type(AgentPreviewSchema).array()).and(
  type('0 <= unknown[] <= 100'),
)

export type AgentPreviewListSchema = typeof AgentPreviewListSchema.infer

export const PreviewAgentsResponseSchema = type({
  agentPreviews: type(AgentPreviewListSchema).and(
    type('unknown').describe('The resulting list of agents.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      ' When a response is generated, if there is more data to be listed, this parameter is present in the response and contains the value to use for the <b>nextToken</b> parameter in a subsequent pagination request. If there is no more data to be listed, this parameter is set to null.',
    ),
  ),
})

export type PreviewAgentsResponseSchema = typeof PreviewAgentsResponseSchema.infer

export const PreviewAgentsMaxResultsSchema = type('number.integer')

export type PreviewAgentsMaxResultsSchema = typeof PreviewAgentsMaxResultsSchema.infer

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
})

export type PreviewAgentsRequestSchema = typeof PreviewAgentsRequestSchema.infer

export const RegisterCrossAccountAccessRoleRequestSchema = type({
  roleArn: type(ArnSchema).and(
    type('unknown').describe(
      'The ARN of the IAM role that grants Amazon Inspector access to AWS Services needed to perform security assessments. ',
    ),
  ),
})

export type RegisterCrossAccountAccessRoleRequestSchema =
  typeof RegisterCrossAccountAccessRoleRequestSchema.infer

export const RemoveAttributesFromFindingsResponseSchema = type({
  failedItems: type(FailedItemsSchema).and(
    type('unknown').describe(
      'Attributes details that cannot be described. An error code is provided for each failed item.',
    ),
  ),
})

export type RemoveAttributesFromFindingsResponseSchema =
  typeof RemoveAttributesFromFindingsResponseSchema.infer

export const UserAttributeKeyListSchema = type(type(AttributeKeySchema).array()).and(
  type('0 <= unknown[] <= 10'),
)

export type UserAttributeKeyListSchema = typeof UserAttributeKeyListSchema.infer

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
})

export type RemoveAttributesFromFindingsRequestSchema =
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
})

export type SetTagsForResourceRequestSchema = typeof SetTagsForResourceRequestSchema.infer

export const StartAssessmentRunResponseSchema = type({
  assessmentRunArn: type(ArnSchema).and(
    type('unknown').describe('The ARN of the assessment run that has been started.'),
  ),
})

export type StartAssessmentRunResponseSchema = typeof StartAssessmentRunResponseSchema.infer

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
})

export type StartAssessmentRunRequestSchema = typeof StartAssessmentRunRequestSchema.infer

export const AgentsAlreadyRunningAssessmentExceptionSchema = type('unknown')

export type AgentsAlreadyRunningAssessmentExceptionSchema =
  typeof AgentsAlreadyRunningAssessmentExceptionSchema.infer

export const StopActionSchema = type("'START_EVALUATION' | 'SKIP_EVALUATION'")

export type StopActionSchema = typeof StopActionSchema.infer

export const StopAssessmentRunRequestSchema = type({
  assessmentRunArn: type(ArnSchema).and(
    type('unknown').describe('The ARN of the assessment run that you want to stop.'),
  ),
  'stopAction?': type(StopActionSchema).and(
    type('unknown').describe(
      'An input option that can be set to either START_EVALUATION or SKIP_EVALUATION. START_EVALUATION (the default value), stops the AWS agent from collecting data and begins the results evaluation and the findings generation process. SKIP_EVALUATION cancels the assessment run immediately, after which no findings are generated.',
    ),
  ),
})

export type StopAssessmentRunRequestSchema = typeof StopAssessmentRunRequestSchema.infer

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
})

export type SubscribeToEventRequestSchema = typeof SubscribeToEventRequestSchema.infer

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
})

export type UnsubscribeFromEventRequestSchema = typeof UnsubscribeFromEventRequestSchema.infer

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
})

export type UpdateAssessmentTargetRequestSchema = typeof UpdateAssessmentTargetRequestSchema.infer
