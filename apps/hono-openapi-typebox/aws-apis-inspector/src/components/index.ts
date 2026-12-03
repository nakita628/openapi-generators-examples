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

export const FailedItemErrorCodeSchema = Type.Union(
  [
    Type.Literal('INVALID_ARN'),
    Type.Literal('DUPLICATE_ARN'),
    Type.Literal('ITEM_DOES_NOT_EXIST'),
    Type.Literal('ACCESS_DENIED'),
    Type.Literal('LIMIT_EXCEEDED'),
    Type.Literal('INTERNAL_ERROR'),
  ],
  { ref: 'FailedItemErrorCode' },
)

export type FailedItemErrorCode = Static<typeof FailedItemErrorCodeSchema>

export const BoolSchema = Type.Boolean({ ref: 'Bool' })

export type Bool = Static<typeof BoolSchema>

export const FailedItemDetailsSchema = Type.Object(
  {
    failureCode: Type.Intersect([
      FailedItemErrorCodeSchema,
      Type.Any({ description: 'The status code of a failed item.' }),
    ]),
    retryable: Type.Intersect([
      BoolSchema,
      Type.Any({
        description:
          'Indicates whether you can immediately retry a request for this item for a specified resource.',
      }),
    ]),
  },
  { ref: 'FailedItemDetails', description: 'Includes details about the failed items.' },
)

export type FailedItemDetails = Static<typeof FailedItemDetailsSchema>

export const FailedItemsSchema = Type.Record(Type.String(), FailedItemDetailsSchema, {
  ref: 'FailedItems',
})

export type FailedItems = Static<typeof FailedItemsSchema>

export const AddAttributesToFindingsResponseSchema = Type.Object(
  {
    failedItems: Type.Intersect([
      FailedItemsSchema,
      Type.Any({
        description:
          'Attribute details that cannot be described. An error code is provided for each failed item.',
      }),
    ]),
  },
  { ref: 'AddAttributesToFindingsResponse', examples: [{ failedItems: {} }] },
)

export type AddAttributesToFindingsResponse = Static<typeof AddAttributesToFindingsResponseSchema>

export const ArnSchema = Type.String({ ref: 'Arn', minLength: 1, maxLength: 300 })

export type Arn = Static<typeof ArnSchema>

export const AddRemoveAttributesFindingArnListSchema = Type.Array(ArnSchema, {
  ref: 'AddRemoveAttributesFindingArnList',
  minItems: 1,
  maxItems: 10,
})

export type AddRemoveAttributesFindingArnList = Static<
  typeof AddRemoveAttributesFindingArnListSchema
>

export const AttributeKeySchema = Type.String({ ref: 'AttributeKey', minLength: 1, maxLength: 128 })

export type AttributeKey = Static<typeof AttributeKeySchema>

export const AttributeValueSchema = Type.String({
  ref: 'AttributeValue',
  minLength: 1,
  maxLength: 256,
})

export type AttributeValue = Static<typeof AttributeValueSchema>

export const AttributeSchema = Type.Object(
  {
    key: Type.Intersect([AttributeKeySchema, Type.Any({ description: 'The attribute key.' })]),
    value: Type.Optional(
      Type.Intersect([
        AttributeValueSchema,
        Type.Any({ description: 'The value assigned to the attribute key.' }),
      ]),
    ),
  },
  {
    ref: 'Attribute',
    description:
      'This data type is used as a request parameter in the <a>AddAttributesToFindings</a> and <a>CreateAssessmentTemplate</a> actions.',
  },
)

export type Attribute = Static<typeof AttributeSchema>

export const UserAttributeListSchema = Type.Array(AttributeSchema, {
  ref: 'UserAttributeList',
  minItems: 0,
  maxItems: 10,
})

export type UserAttributeList = Static<typeof UserAttributeListSchema>

export const AddAttributesToFindingsRequestSchema = Type.Object(
  {
    findingArns: Type.Intersect([
      AddRemoveAttributesFindingArnListSchema,
      Type.Any({
        description: 'The ARNs that specify the findings that you want to assign attributes to.',
      }),
    ]),
    attributes: Type.Intersect([
      UserAttributeListSchema,
      Type.Any({
        description: 'The array of attributes that you want to assign to specified findings.',
      }),
    ]),
  },
  { ref: 'AddAttributesToFindingsRequest' },
)

export type AddAttributesToFindingsRequest = Static<typeof AddAttributesToFindingsRequestSchema>

export const InternalExceptionSchema = Type.Any({ ref: 'InternalException' })

export type InternalException = Static<typeof InternalExceptionSchema>

export const InvalidInputExceptionSchema = Type.Any({ ref: 'InvalidInputException' })

export type InvalidInputException = Static<typeof InvalidInputExceptionSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const NoSuchEntityExceptionSchema = Type.Any({ ref: 'NoSuchEntityException' })

export type NoSuchEntityException = Static<typeof NoSuchEntityExceptionSchema>

export const ServiceTemporarilyUnavailableExceptionSchema = Type.Any({
  ref: 'ServiceTemporarilyUnavailableException',
})

export type ServiceTemporarilyUnavailableException = Static<
  typeof ServiceTemporarilyUnavailableExceptionSchema
>

export const CreateAssessmentTargetResponseSchema = Type.Object(
  {
    assessmentTargetArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN that specifies the assessment target that is created.' }),
    ]),
  },
  {
    ref: 'CreateAssessmentTargetResponse',
    examples: [
      { assessmentTargetArn: 'arn:aws:inspector:us-west-2:123456789012:target/0-nvgVhaxX' },
    ],
  },
)

export type CreateAssessmentTargetResponse = Static<typeof CreateAssessmentTargetResponseSchema>

export const AssessmentTargetNameSchema = Type.String({
  ref: 'AssessmentTargetName',
  minLength: 1,
  maxLength: 140,
})

export type AssessmentTargetName = Static<typeof AssessmentTargetNameSchema>

export const CreateAssessmentTargetRequestSchema = Type.Object(
  {
    assessmentTargetName: Type.Intersect([
      AssessmentTargetNameSchema,
      Type.Any({
        description:
          'The user-defined name that identifies the assessment target that you want to create. The name must be unique within the AWS account.',
      }),
    ]),
    resourceGroupArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The ARN that specifies the resource group that is used to create the assessment target. If resourceGroupArn is not specified, all EC2 instances in the current AWS account and region are included in the assessment target.',
        }),
      ]),
    ),
  },
  { ref: 'CreateAssessmentTargetRequest' },
)

export type CreateAssessmentTargetRequest = Static<typeof CreateAssessmentTargetRequestSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const InvalidCrossAccountRoleExceptionSchema = Type.Any({
  ref: 'InvalidCrossAccountRoleException',
})

export type InvalidCrossAccountRoleException = Static<typeof InvalidCrossAccountRoleExceptionSchema>

export const CreateAssessmentTemplateResponseSchema = Type.Object(
  {
    assessmentTemplateArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN that specifies the assessment template that is created.' }),
    ]),
  },
  {
    ref: 'CreateAssessmentTemplateResponse',
    examples: [
      {
        assessmentTemplateArn:
          'arn:aws:inspector:us-west-2:123456789012:target/0-nvgVhaxX/template/0-it5r2S4T',
      },
    ],
  },
)

export type CreateAssessmentTemplateResponse = Static<typeof CreateAssessmentTemplateResponseSchema>

export const AssessmentTemplateNameSchema = Type.String({
  ref: 'AssessmentTemplateName',
  minLength: 1,
  maxLength: 140,
})

export type AssessmentTemplateName = Static<typeof AssessmentTemplateNameSchema>

export const AssessmentRunDurationSchema = Type.Integer({
  ref: 'AssessmentRunDuration',
  minimum: 180,
  maximum: 86400,
})

export type AssessmentRunDuration = Static<typeof AssessmentRunDurationSchema>

export const AssessmentTemplateRulesPackageArnListSchema = Type.Array(ArnSchema, {
  ref: 'AssessmentTemplateRulesPackageArnList',
  minItems: 0,
  maxItems: 50,
})

export type AssessmentTemplateRulesPackageArnList = Static<
  typeof AssessmentTemplateRulesPackageArnListSchema
>

export const CreateAssessmentTemplateRequestSchema = Type.Object(
  {
    assessmentTargetArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The ARN that specifies the assessment target for which you want to create the assessment template.',
      }),
    ]),
    assessmentTemplateName: Type.Intersect([
      AssessmentTemplateNameSchema,
      Type.Any({
        description:
          'The user-defined name that identifies the assessment template that you want to create. You can create several assessment templates for an assessment target. The names of the assessment templates that correspond to a particular assessment target must be unique.',
      }),
    ]),
    durationInSeconds: Type.Intersect([
      AssessmentRunDurationSchema,
      Type.Any({ description: 'The duration of the assessment run in seconds.' }),
    ]),
    rulesPackageArns: Type.Intersect([
      AssessmentTemplateRulesPackageArnListSchema,
      Type.Any({
        description:
          'The ARNs that specify the rules packages that you want to attach to the assessment template.',
      }),
    ]),
    userAttributesForFindings: Type.Optional(
      Type.Intersect([
        UserAttributeListSchema,
        Type.Any({
          description:
            'The user-defined attributes that are assigned to every finding that is generated by the assessment run that uses this assessment template. An attribute is a key and value pair (an <a>Attribute</a> object). Within an assessment template, each key must be unique.',
        }),
      ]),
    ),
  },
  { ref: 'CreateAssessmentTemplateRequest' },
)

export type CreateAssessmentTemplateRequest = Static<typeof CreateAssessmentTemplateRequestSchema>

export const UUIDSchema = Type.String({
  ref: 'UUID',
  pattern: '[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}',
})

export type UUID = Static<typeof UUIDSchema>

export const CreateExclusionsPreviewResponseSchema = Type.Object(
  {
    previewToken: Type.Intersect([
      UUIDSchema,
      Type.Any({
        description:
          'Specifies the unique identifier of the requested exclusions preview. You can use the unique identifier to retrieve the exclusions preview when running the GetExclusionsPreview API.',
      }),
    ]),
  },
  { ref: 'CreateExclusionsPreviewResponse' },
)

export type CreateExclusionsPreviewResponse = Static<typeof CreateExclusionsPreviewResponseSchema>

export const CreateExclusionsPreviewRequestSchema = Type.Object(
  {
    assessmentTemplateArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The ARN that specifies the assessment template for which you want to create an exclusions preview.',
      }),
    ]),
  },
  { ref: 'CreateExclusionsPreviewRequest' },
)

export type CreateExclusionsPreviewRequest = Static<typeof CreateExclusionsPreviewRequestSchema>

export const PreviewGenerationInProgressExceptionSchema = Type.Any({
  ref: 'PreviewGenerationInProgressException',
})

export type PreviewGenerationInProgressException = Static<
  typeof PreviewGenerationInProgressExceptionSchema
>

export const CreateResourceGroupResponseSchema = Type.Object(
  {
    resourceGroupArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN that specifies the resource group that is created.' }),
    ]),
  },
  {
    ref: 'CreateResourceGroupResponse',
    examples: [
      { resourceGroupArn: 'arn:aws:inspector:us-west-2:123456789012:resourcegroup/0-AB6DMKnv' },
    ],
  },
)

export type CreateResourceGroupResponse = Static<typeof CreateResourceGroupResponseSchema>

export const TagKeySchema = Type.String({ ref: 'TagKey', minLength: 1, maxLength: 128 })

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({ ref: 'TagValue', minLength: 1, maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const ResourceGroupTagSchema = Type.Object(
  {
    key: Type.Intersect([TagKeySchema, Type.Any({ description: 'A tag key.' })]),
    value: Type.Optional(
      Type.Intersect([
        TagValueSchema,
        Type.Any({ description: 'The value assigned to a tag key.' }),
      ]),
    ),
  },
  {
    ref: 'ResourceGroupTag',
    description:
      'This data type is used as one of the elements of the <a>ResourceGroup</a> data type.',
  },
)

export type ResourceGroupTag = Static<typeof ResourceGroupTagSchema>

export const ResourceGroupTagsSchema = Type.Array(ResourceGroupTagSchema, {
  ref: 'ResourceGroupTags',
  minItems: 1,
  maxItems: 10,
})

export type ResourceGroupTags = Static<typeof ResourceGroupTagsSchema>

export const CreateResourceGroupRequestSchema = Type.Object(
  {
    resourceGroupTags: Type.Intersect([
      ResourceGroupTagsSchema,
      Type.Any({
        description:
          '<p>A collection of keys and an array of possible values, \'[{"key":"key1","values":["Value1","Value2"]},{"key":"Key2","values":["Value3"]}]\'.</p> <p>For example,\'[{"key":"Name","values":["TestEC2Instance"]}]\'.</p>',
      }),
    ]),
  },
  { ref: 'CreateResourceGroupRequest' },
)

export type CreateResourceGroupRequest = Static<typeof CreateResourceGroupRequestSchema>

export const DeleteAssessmentRunRequestSchema = Type.Object(
  {
    assessmentRunArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'The ARN that specifies the assessment run that you want to delete.',
      }),
    ]),
  },
  { ref: 'DeleteAssessmentRunRequest' },
)

export type DeleteAssessmentRunRequest = Static<typeof DeleteAssessmentRunRequestSchema>

export const AssessmentRunInProgressExceptionSchema = Type.Any({
  ref: 'AssessmentRunInProgressException',
})

export type AssessmentRunInProgressException = Static<typeof AssessmentRunInProgressExceptionSchema>

export const DeleteAssessmentTargetRequestSchema = Type.Object(
  {
    assessmentTargetArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'The ARN that specifies the assessment target that you want to delete.',
      }),
    ]),
  },
  { ref: 'DeleteAssessmentTargetRequest' },
)

export type DeleteAssessmentTargetRequest = Static<typeof DeleteAssessmentTargetRequestSchema>

export const DeleteAssessmentTemplateRequestSchema = Type.Object(
  {
    assessmentTemplateArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'The ARN that specifies the assessment template that you want to delete.',
      }),
    ]),
  },
  { ref: 'DeleteAssessmentTemplateRequest' },
)

export type DeleteAssessmentTemplateRequest = Static<typeof DeleteAssessmentTemplateRequestSchema>

export const AssessmentRunNameSchema = Type.String({
  ref: 'AssessmentRunName',
  minLength: 1,
  maxLength: 140,
})

export type AssessmentRunName = Static<typeof AssessmentRunNameSchema>

export const AssessmentRunStateSchema = Type.Union(
  [
    Type.Literal('CREATED'),
    Type.Literal('START_DATA_COLLECTION_PENDING'),
    Type.Literal('START_DATA_COLLECTION_IN_PROGRESS'),
    Type.Literal('COLLECTING_DATA'),
    Type.Literal('STOP_DATA_COLLECTION_PENDING'),
    Type.Literal('DATA_COLLECTED'),
    Type.Literal('START_EVALUATING_RULES_PENDING'),
    Type.Literal('EVALUATING_RULES'),
    Type.Literal('FAILED'),
    Type.Literal('ERROR'),
    Type.Literal('COMPLETED'),
    Type.Literal('COMPLETED_WITH_ERRORS'),
    Type.Literal('CANCELED'),
  ],
  { ref: 'AssessmentRunState' },
)

export type AssessmentRunState = Static<typeof AssessmentRunStateSchema>

export const AssessmentRulesPackageArnListSchema = Type.Array(ArnSchema, {
  ref: 'AssessmentRulesPackageArnList',
  minItems: 1,
  maxItems: 50,
})

export type AssessmentRulesPackageArnList = Static<typeof AssessmentRulesPackageArnListSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const AssessmentRunStateChangeSchema = Type.Object(
  {
    stateChangedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The last time the assessment run state changed.' }),
    ]),
    state: Type.Intersect([
      AssessmentRunStateSchema,
      Type.Any({ description: 'The assessment run state.' }),
    ]),
  },
  {
    ref: 'AssessmentRunStateChange',
    description: 'Used as one of the elements of the <a>AssessmentRun</a> data type.',
  },
)

export type AssessmentRunStateChange = Static<typeof AssessmentRunStateChangeSchema>

export const AssessmentRunStateChangeListSchema = Type.Array(AssessmentRunStateChangeSchema, {
  ref: 'AssessmentRunStateChangeList',
  minItems: 0,
  maxItems: 50,
})

export type AssessmentRunStateChangeList = Static<typeof AssessmentRunStateChangeListSchema>

export const InspectorEventSchema = Type.Union(
  [
    Type.Literal('ASSESSMENT_RUN_STARTED'),
    Type.Literal('ASSESSMENT_RUN_COMPLETED'),
    Type.Literal('ASSESSMENT_RUN_STATE_CHANGED'),
    Type.Literal('FINDING_REPORTED'),
    Type.Literal('OTHER'),
  ],
  { ref: 'InspectorEvent' },
)

export type InspectorEvent = Static<typeof InspectorEventSchema>

export const MessageSchema = Type.String({ ref: 'Message', minLength: 0, maxLength: 1000 })

export type Message = Static<typeof MessageSchema>

export const AssessmentRunNotificationSnsStatusCodeSchema = Type.Union(
  [
    Type.Literal('SUCCESS'),
    Type.Literal('TOPIC_DOES_NOT_EXIST'),
    Type.Literal('ACCESS_DENIED'),
    Type.Literal('INTERNAL_ERROR'),
  ],
  { ref: 'AssessmentRunNotificationSnsStatusCode' },
)

export type AssessmentRunNotificationSnsStatusCode = Static<
  typeof AssessmentRunNotificationSnsStatusCodeSchema
>

export const AssessmentRunNotificationSchema = Type.Object(
  {
    date: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The date of the notification.' }),
    ]),
    event: Type.Intersect([
      InspectorEventSchema,
      Type.Any({ description: 'The event for which a notification is sent.' }),
    ]),
    message: Type.Optional(
      Type.Intersect([
        MessageSchema,
        Type.Any({ description: 'The message included in the notification.' }),
      ]),
    ),
    error: Type.Intersect([
      BoolSchema,
      Type.Any({
        description:
          'The Boolean value that specifies whether the notification represents an error.',
      }),
    ]),
    snsTopicArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The SNS topic to which the SNS notification is sent.' }),
      ]),
    ),
    snsPublishStatusCode: Type.Optional(
      Type.Intersect([
        AssessmentRunNotificationSnsStatusCodeSchema,
        Type.Any({ description: 'The status code of the SNS notification.' }),
      ]),
    ),
  },
  {
    ref: 'AssessmentRunNotification',
    description: 'Used as one of the elements of the <a>AssessmentRun</a> data type.',
  },
)

export type AssessmentRunNotification = Static<typeof AssessmentRunNotificationSchema>

export const AssessmentRunNotificationListSchema = Type.Array(AssessmentRunNotificationSchema, {
  ref: 'AssessmentRunNotificationList',
  minItems: 0,
  maxItems: 50,
})

export type AssessmentRunNotificationList = Static<typeof AssessmentRunNotificationListSchema>

export const FindingCountSchema = Type.Integer({ ref: 'FindingCount' })

export type FindingCount = Static<typeof FindingCountSchema>

export const AssessmentRunFindingCountsSchema = Type.Record(Type.String(), FindingCountSchema, {
  ref: 'AssessmentRunFindingCounts',
})

export type AssessmentRunFindingCounts = Static<typeof AssessmentRunFindingCountsSchema>

export const AssessmentRunSchema = Type.Object(
  {
    arn: Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of the assessment run.' })]),
    name: Type.Intersect([
      AssessmentRunNameSchema,
      Type.Any({ description: 'The auto-generated name for the assessment run.' }),
    ]),
    assessmentTemplateArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The ARN of the assessment template that is associated with the assessment run.',
      }),
    ]),
    state: Type.Intersect([
      AssessmentRunStateSchema,
      Type.Any({ description: 'The state of the assessment run.' }),
    ]),
    durationInSeconds: Type.Intersect([
      AssessmentRunDurationSchema,
      Type.Any({ description: 'The duration of the assessment run.' }),
    ]),
    rulesPackageArns: Type.Intersect([
      AssessmentRulesPackageArnListSchema,
      Type.Any({ description: 'The rules packages selected for the assessment run.' }),
    ]),
    userAttributesForFindings: Type.Intersect([
      UserAttributeListSchema,
      Type.Any({
        description: 'The user-defined attributes that are assigned to every generated finding.',
      }),
    ]),
    createdAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time when <a>StartAssessmentRun</a> was called.' }),
    ]),
    startedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time when <a>StartAssessmentRun</a> was called.' }),
      ]),
    ),
    completedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The assessment run completion time that corresponds to the rules packages evaluation completion time or failure.',
        }),
      ]),
    ),
    stateChangedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: "The last time when the assessment run's state changed." }),
    ]),
    dataCollected: Type.Intersect([
      BoolSchema,
      Type.Any({
        description:
          'A Boolean value (true or false) that specifies whether the process of collecting data from the agents is completed.',
      }),
    ]),
    stateChanges: Type.Intersect([
      AssessmentRunStateChangeListSchema,
      Type.Any({ description: 'A list of the assessment run state changes.' }),
    ]),
    notifications: Type.Intersect([
      AssessmentRunNotificationListSchema,
      Type.Any({
        description:
          'A list of notifications for the event subscriptions. A notification about a particular generated finding is added to this list only once.',
      }),
    ]),
    findingCounts: Type.Intersect([
      AssessmentRunFindingCountsSchema,
      Type.Any({ description: 'Provides a total count of generated findings per severity.' }),
    ]),
  },
  {
    ref: 'AssessmentRun',
    description:
      '<p>A snapshot of an Amazon Inspector assessment run that contains the findings of the assessment run .</p> <p>Used as the response element in the <a>DescribeAssessmentRuns</a> action.</p>',
  },
)

export type AssessmentRun = Static<typeof AssessmentRunSchema>

export const AssessmentRunListSchema = Type.Array(AssessmentRunSchema, {
  ref: 'AssessmentRunList',
  minItems: 0,
  maxItems: 10,
})

export type AssessmentRunList = Static<typeof AssessmentRunListSchema>

export const DescribeAssessmentRunsResponseSchema = Type.Object(
  {
    assessmentRuns: Type.Intersect([
      AssessmentRunListSchema,
      Type.Any({ description: 'Information about the assessment run.' }),
    ]),
    failedItems: Type.Intersect([
      FailedItemsSchema,
      Type.Any({
        description:
          'Assessment run details that cannot be described. An error code is provided for each failed item.',
      }),
    ]),
  },
  {
    ref: 'DescribeAssessmentRunsResponse',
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
  },
)

export type DescribeAssessmentRunsResponse = Static<typeof DescribeAssessmentRunsResponseSchema>

export const BatchDescribeArnListSchema = Type.Array(ArnSchema, {
  ref: 'BatchDescribeArnList',
  minItems: 1,
  maxItems: 10,
})

export type BatchDescribeArnList = Static<typeof BatchDescribeArnListSchema>

export const DescribeAssessmentRunsRequestSchema = Type.Object(
  {
    assessmentRunArns: Type.Intersect([
      BatchDescribeArnListSchema,
      Type.Any({
        description: 'The ARN that specifies the assessment run that you want to describe.',
      }),
    ]),
  },
  { ref: 'DescribeAssessmentRunsRequest' },
)

export type DescribeAssessmentRunsRequest = Static<typeof DescribeAssessmentRunsRequestSchema>

export const AssessmentTargetSchema = Type.Object(
  {
    arn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN that specifies the Amazon Inspector assessment target.' }),
    ]),
    name: Type.Intersect([
      AssessmentTargetNameSchema,
      Type.Any({ description: 'The name of the Amazon Inspector assessment target.' }),
    ]),
    resourceGroupArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The ARN that specifies the resource group that is associated with the assessment target.',
        }),
      ]),
    ),
    createdAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time at which the assessment target is created.' }),
    ]),
    updatedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time at which <a>UpdateAssessmentTarget</a> is called.' }),
    ]),
  },
  {
    ref: 'AssessmentTarget',
    description:
      'Contains information about an Amazon Inspector application. This data type is used as the response element in the <a>DescribeAssessmentTargets</a> action.',
  },
)

export type AssessmentTarget = Static<typeof AssessmentTargetSchema>

export const AssessmentTargetListSchema = Type.Array(AssessmentTargetSchema, {
  ref: 'AssessmentTargetList',
  minItems: 0,
  maxItems: 10,
})

export type AssessmentTargetList = Static<typeof AssessmentTargetListSchema>

export const DescribeAssessmentTargetsResponseSchema = Type.Object(
  {
    assessmentTargets: Type.Intersect([
      AssessmentTargetListSchema,
      Type.Any({ description: 'Information about the assessment targets.' }),
    ]),
    failedItems: Type.Intersect([
      FailedItemsSchema,
      Type.Any({
        description:
          'Assessment target details that cannot be described. An error code is provided for each failed item.',
      }),
    ]),
  },
  {
    ref: 'DescribeAssessmentTargetsResponse',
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
  },
)

export type DescribeAssessmentTargetsResponse = Static<
  typeof DescribeAssessmentTargetsResponseSchema
>

export const DescribeAssessmentTargetsRequestSchema = Type.Object(
  {
    assessmentTargetArns: Type.Intersect([
      BatchDescribeArnListSchema,
      Type.Any({
        description: 'The ARNs that specifies the assessment targets that you want to describe.',
      }),
    ]),
  },
  { ref: 'DescribeAssessmentTargetsRequest' },
)

export type DescribeAssessmentTargetsRequest = Static<typeof DescribeAssessmentTargetsRequestSchema>

export const ArnCountSchema = Type.Integer({ ref: 'ArnCount' })

export type ArnCount = Static<typeof ArnCountSchema>

export const AssessmentTemplateSchema = Type.Object(
  {
    arn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the assessment template.' }),
    ]),
    name: Type.Intersect([
      AssessmentTemplateNameSchema,
      Type.Any({ description: 'The name of the assessment template.' }),
    ]),
    assessmentTargetArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The ARN of the assessment target that corresponds to this assessment template.',
      }),
    ]),
    durationInSeconds: Type.Intersect([
      AssessmentRunDurationSchema,
      Type.Any({
        description:
          'The duration in seconds specified for this assessment template. The default value is 3600 seconds (one hour). The maximum value is 86400 seconds (one day).',
      }),
    ]),
    rulesPackageArns: Type.Intersect([
      AssessmentTemplateRulesPackageArnListSchema,
      Type.Any({
        description: 'The rules packages that are specified for this assessment template.',
      }),
    ]),
    userAttributesForFindings: Type.Intersect([
      UserAttributeListSchema,
      Type.Any({
        description:
          'The user-defined attributes that are assigned to every generated finding from the assessment run that uses this assessment template.',
      }),
    ]),
    lastAssessmentRunArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the most recent assessment run associated with this assessment template. This value exists only when the value of assessmentRunCount is greaterpa than zero.',
        }),
      ]),
    ),
    assessmentRunCount: Type.Intersect([
      ArnCountSchema,
      Type.Any({
        description:
          'The number of existing assessment runs associated with this assessment template. This value can be zero or a positive integer.',
      }),
    ]),
    createdAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time at which the assessment template is created.' }),
    ]),
  },
  {
    ref: 'AssessmentTemplate',
    description:
      'Contains information about an Amazon Inspector assessment template. This data type is used as the response element in the <a>DescribeAssessmentTemplates</a> action.',
  },
)

export type AssessmentTemplate = Static<typeof AssessmentTemplateSchema>

export const AssessmentTemplateListSchema = Type.Array(AssessmentTemplateSchema, {
  ref: 'AssessmentTemplateList',
  minItems: 0,
  maxItems: 10,
})

export type AssessmentTemplateList = Static<typeof AssessmentTemplateListSchema>

export const DescribeAssessmentTemplatesResponseSchema = Type.Object(
  {
    assessmentTemplates: Type.Intersect([
      AssessmentTemplateListSchema,
      Type.Any({ description: 'Information about the assessment templates.' }),
    ]),
    failedItems: Type.Intersect([
      FailedItemsSchema,
      Type.Any({
        description:
          'Assessment template details that cannot be described. An error code is provided for each failed item.',
      }),
    ]),
  },
  {
    ref: 'DescribeAssessmentTemplatesResponse',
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
  },
)

export type DescribeAssessmentTemplatesResponse = Static<
  typeof DescribeAssessmentTemplatesResponseSchema
>

export const DescribeAssessmentTemplatesRequestSchema = Type.Object(
  { assessmentTemplateArns: BatchDescribeArnListSchema },
  { ref: 'DescribeAssessmentTemplatesRequest' },
)

export type DescribeAssessmentTemplatesRequest = Static<
  typeof DescribeAssessmentTemplatesRequestSchema
>

export const DescribeCrossAccountAccessRoleResponseSchema = Type.Object(
  {
    roleArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The ARN that specifies the IAM role that Amazon Inspector uses to access your AWS account.',
      }),
    ]),
    valid: Type.Intersect([
      BoolSchema,
      Type.Any({
        description:
          'A Boolean value that specifies whether the IAM role has the necessary policies attached to enable Amazon Inspector to access your AWS account.',
      }),
    ]),
    registeredAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The date when the cross-account access role was registered.' }),
    ]),
  },
  {
    ref: 'DescribeCrossAccountAccessRoleResponse',
    examples: [
      {
        registeredAt: '1458069182.826',
        roleArn: 'arn:aws:iam::123456789012:role/inspector',
        valid: true,
      },
    ],
  },
)

export type DescribeCrossAccountAccessRoleResponse = Static<
  typeof DescribeCrossAccountAccessRoleResponseSchema
>

export const TextSchema = Type.String({ ref: 'Text', minLength: 0, maxLength: 20000 })

export type Text = Static<typeof TextSchema>

export const ScopeTypeSchema = Type.Union(
  [Type.Literal('INSTANCE_ID'), Type.Literal('RULES_PACKAGE_ARN')],
  { ref: 'ScopeType' },
)

export type ScopeType = Static<typeof ScopeTypeSchema>

export const ScopeValueSchema = Type.String({ ref: 'ScopeValue' })

export type ScopeValue = Static<typeof ScopeValueSchema>

export const ScopeSchema = Type.Object(
  {
    key: Type.Optional(
      Type.Intersect([ScopeTypeSchema, Type.Any({ description: 'The type of the scope.' })]),
    ),
    value: Type.Optional(
      Type.Intersect([
        ScopeValueSchema,
        Type.Any({ description: 'The resource identifier for the specified scope type.' }),
      ]),
    ),
  },
  {
    ref: 'Scope',
    description: 'This data type contains key-value pairs that identify various Amazon resources.',
  },
)

export type Scope = Static<typeof ScopeSchema>

export const ScopeListSchema = Type.Array(ScopeSchema, { ref: 'ScopeList', minItems: 1 })

export type ScopeList = Static<typeof ScopeListSchema>

export const AttributeListSchema = Type.Array(AttributeSchema, {
  ref: 'AttributeList',
  minItems: 0,
  maxItems: 50,
})

export type AttributeList = Static<typeof AttributeListSchema>

export const ExclusionSchema = Type.Object(
  {
    arn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN that specifies the exclusion.' }),
    ]),
    title: Type.Intersect([TextSchema, Type.Any({ description: 'The name of the exclusion.' })]),
    description: Type.Intersect([
      TextSchema,
      Type.Any({ description: 'The description of the exclusion.' }),
    ]),
    recommendation: Type.Intersect([
      TextSchema,
      Type.Any({ description: 'The recommendation for the exclusion.' }),
    ]),
    scopes: Type.Intersect([
      ScopeListSchema,
      Type.Any({ description: 'The AWS resources for which the exclusion pertains.' }),
    ]),
    attributes: Type.Optional(
      Type.Intersect([
        AttributeListSchema,
        Type.Any({ description: 'The system-defined attributes for the exclusion.' }),
      ]),
    ),
  },
  {
    ref: 'Exclusion',
    description: 'Contains information about what was excluded from an assessment run.',
  },
)

export type Exclusion = Static<typeof ExclusionSchema>

export const ExclusionMapSchema = Type.Record(Type.String(), ExclusionSchema, {
  ref: 'ExclusionMap',
  minProperties: 1,
  maxProperties: 100,
})

export type ExclusionMap = Static<typeof ExclusionMapSchema>

export const DescribeExclusionsResponseSchema = Type.Object(
  {
    exclusions: Type.Intersect([
      ExclusionMapSchema,
      Type.Any({ description: 'Information about the exclusions.' }),
    ]),
    failedItems: Type.Intersect([
      FailedItemsSchema,
      Type.Any({
        description:
          'Exclusion details that cannot be described. An error code is provided for each failed item.',
      }),
    ]),
  },
  { ref: 'DescribeExclusionsResponse' },
)

export type DescribeExclusionsResponse = Static<typeof DescribeExclusionsResponseSchema>

export const BatchDescribeExclusionsArnListSchema = Type.Array(ArnSchema, {
  ref: 'BatchDescribeExclusionsArnList',
  minItems: 1,
  maxItems: 100,
})

export type BatchDescribeExclusionsArnList = Static<typeof BatchDescribeExclusionsArnListSchema>

export const LocaleSchema = Type.Literal('EN_US', { ref: 'Locale' })

export type Locale = Static<typeof LocaleSchema>

export const DescribeExclusionsRequestSchema = Type.Object(
  {
    exclusionArns: Type.Intersect([
      BatchDescribeExclusionsArnListSchema,
      Type.Any({
        description: 'The list of ARNs that specify the exclusions that you want to describe.',
      }),
    ]),
    locale: Type.Optional(
      Type.Intersect([
        LocaleSchema,
        Type.Any({
          description:
            "The locale into which you want to translate the exclusion's title, description, and recommendation.",
        }),
      ]),
    ),
  },
  { ref: 'DescribeExclusionsRequest' },
)

export type DescribeExclusionsRequest = Static<typeof DescribeExclusionsRequestSchema>

export const NumericVersionSchema = Type.Integer({ ref: 'NumericVersion', minimum: 0 })

export type NumericVersion = Static<typeof NumericVersionSchema>

export const ServiceNameSchema = Type.String({ ref: 'ServiceName', minLength: 0, maxLength: 128 })

export type ServiceName = Static<typeof ServiceNameSchema>

export const InspectorServiceAttributesSchema = Type.Object(
  {
    schemaVersion: Type.Intersect([
      NumericVersionSchema,
      Type.Any({ description: 'The schema version of this data type.' }),
    ]),
    assessmentRunArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description: 'The ARN of the assessment run during which the finding is generated.',
        }),
      ]),
    ),
    rulesPackageArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description: 'The ARN of the rules package that is used to generate the finding.',
        }),
      ]),
    ),
  },
  {
    ref: 'InspectorServiceAttributes',
    description: 'This data type is used in the <a>Finding</a> data type.',
  },
)

export type InspectorServiceAttributes = Static<typeof InspectorServiceAttributesSchema>

export const AssetTypeSchema = Type.Literal('ec2-instance', { ref: 'AssetType' })

export type AssetType = Static<typeof AssetTypeSchema>

export const AgentIdSchema = Type.String({ ref: 'AgentId', minLength: 1, maxLength: 128 })

export type AgentId = Static<typeof AgentIdSchema>

export const AutoScalingGroupSchema = Type.String({
  ref: 'AutoScalingGroup',
  minLength: 1,
  maxLength: 256,
})

export type AutoScalingGroup = Static<typeof AutoScalingGroupSchema>

export const AmiIdSchema = Type.String({ ref: 'AmiId', minLength: 0, maxLength: 256 })

export type AmiId = Static<typeof AmiIdSchema>

export const HostnameSchema = Type.String({ ref: 'Hostname', minLength: 0, maxLength: 256 })

export type Hostname = Static<typeof HostnameSchema>

export const Ipv4AddressSchema = Type.String({ ref: 'Ipv4Address', minLength: 7, maxLength: 15 })

export type Ipv4Address = Static<typeof Ipv4AddressSchema>

export const Ipv4AddressListSchema = Type.Array(Ipv4AddressSchema, {
  ref: 'Ipv4AddressList',
  minItems: 0,
  maxItems: 50,
})

export type Ipv4AddressList = Static<typeof Ipv4AddressListSchema>

export const TagSchema = Type.Object(
  {
    key: Type.Intersect([TagKeySchema, Type.Any({ description: 'A tag key.' })]),
    value: Type.Optional(
      Type.Intersect([TagValueSchema, Type.Any({ description: 'A value assigned to a tag key.' })]),
    ),
  },
  {
    ref: 'Tag',
    description:
      'A key and value pair. This data type is used as a request parameter in the <a>SetTagsForResource</a> action and a response element in the <a>ListTagsForResource</a> action.',
  },
)

export type Tag = Static<typeof TagSchema>

export const TagsSchema = Type.Array(TagSchema, { ref: 'Tags' })

export type Tags = Static<typeof TagsSchema>

export const PrivateIpSchema = Type.Object(
  {
    privateDnsName: Type.Optional(
      Type.Intersect([
        TextSchema,
        Type.Any({ description: 'The DNS name of the private IP address.' }),
      ]),
    ),
    privateIpAddress: Type.Optional(
      Type.Intersect([
        TextSchema,
        Type.Any({ description: 'The full IP address of the network inteface.' }),
      ]),
    ),
  },
  {
    ref: 'PrivateIp',
    description:
      'Contains information about a private IP address associated with a network interface. This data type is used as a response element in the <a>DescribeFindings</a> action.',
  },
)

export type PrivateIp = Static<typeof PrivateIpSchema>

export const PrivateIpAddressesSchema = Type.Array(PrivateIpSchema, { ref: 'PrivateIpAddresses' })

export type PrivateIpAddresses = Static<typeof PrivateIpAddressesSchema>

export const Ipv6AddressesSchema = Type.Array(TextSchema, { ref: 'Ipv6Addresses' })

export type Ipv6Addresses = Static<typeof Ipv6AddressesSchema>

export const SecurityGroupSchema = Type.Object(
  {
    groupName: Type.Optional(
      Type.Intersect([TextSchema, Type.Any({ description: 'The name of the security group.' })]),
    ),
    groupId: Type.Optional(
      Type.Intersect([TextSchema, Type.Any({ description: 'The ID of the security group.' })]),
    ),
  },
  {
    ref: 'SecurityGroup',
    description:
      'Contains information about a security group associated with a network interface. This data type is used as one of the elements of the <a>NetworkInterface</a> data type.',
  },
)

export type SecurityGroup = Static<typeof SecurityGroupSchema>

export const SecurityGroupsSchema = Type.Array(SecurityGroupSchema, { ref: 'SecurityGroups' })

export type SecurityGroups = Static<typeof SecurityGroupsSchema>

export const NetworkInterfaceSchema = Type.Object(
  {
    networkInterfaceId: Type.Optional(
      Type.Intersect([TextSchema, Type.Any({ description: 'The ID of the network interface.' })]),
    ),
    subnetId: Type.Optional(
      Type.Intersect([
        TextSchema,
        Type.Any({ description: 'The ID of a subnet associated with the network interface.' }),
      ]),
    ),
    vpcId: Type.Optional(
      Type.Intersect([
        TextSchema,
        Type.Any({ description: 'The ID of a VPC associated with the network interface.' }),
      ]),
    ),
    privateDnsName: Type.Optional(
      Type.Intersect([
        TextSchema,
        Type.Any({
          description: 'The name of a private DNS associated with the network interface.',
        }),
      ]),
    ),
    privateIpAddress: Type.Optional(
      Type.Intersect([
        TextSchema,
        Type.Any({ description: 'The private IP address associated with the network interface.' }),
      ]),
    ),
    privateIpAddresses: Type.Optional(
      Type.Intersect([
        PrivateIpAddressesSchema,
        Type.Any({
          description:
            'A list of the private IP addresses associated with the network interface. Includes the privateDnsName and privateIpAddress.',
        }),
      ]),
    ),
    publicDnsName: Type.Optional(
      Type.Intersect([
        TextSchema,
        Type.Any({
          description: 'The name of a public DNS associated with the network interface.',
        }),
      ]),
    ),
    publicIp: Type.Optional(
      Type.Intersect([
        TextSchema,
        Type.Any({
          description: 'The public IP address from which the network interface is reachable.',
        }),
      ]),
    ),
    ipv6Addresses: Type.Optional(
      Type.Intersect([
        Ipv6AddressesSchema,
        Type.Any({ description: 'The IP addresses associated with the network interface.' }),
      ]),
    ),
    securityGroups: Type.Optional(
      Type.Intersect([
        SecurityGroupsSchema,
        Type.Any({
          description:
            'A list of the security groups associated with the network interface. Includes the groupId and groupName.',
        }),
      ]),
    ),
  },
  {
    ref: 'NetworkInterface',
    description:
      'Contains information about the network interfaces interacting with an EC2 instance. This data type is used as one of the elements of the <a>AssetAttributes</a> data type.',
  },
)

export type NetworkInterface = Static<typeof NetworkInterfaceSchema>

export const NetworkInterfacesSchema = Type.Array(NetworkInterfaceSchema, {
  ref: 'NetworkInterfaces',
})

export type NetworkInterfaces = Static<typeof NetworkInterfacesSchema>

export const AssetAttributesSchema = Type.Object(
  {
    schemaVersion: Type.Intersect([
      NumericVersionSchema,
      Type.Any({ description: 'The schema version of this data type.' }),
    ]),
    agentId: Type.Optional(
      Type.Intersect([
        AgentIdSchema,
        Type.Any({
          description:
            'The ID of the agent that is installed on the EC2 instance where the finding is generated.',
        }),
      ]),
    ),
    autoScalingGroup: Type.Optional(
      Type.Intersect([
        AutoScalingGroupSchema,
        Type.Any({
          description: 'The Auto Scaling group of the EC2 instance where the finding is generated.',
        }),
      ]),
    ),
    amiId: Type.Optional(
      Type.Intersect([
        AmiIdSchema,
        Type.Any({
          description:
            'The ID of the Amazon Machine Image (AMI) that is installed on the EC2 instance where the finding is generated.',
        }),
      ]),
    ),
    hostname: Type.Optional(
      Type.Intersect([
        HostnameSchema,
        Type.Any({
          description: 'The hostname of the EC2 instance where the finding is generated.',
        }),
      ]),
    ),
    ipv4Addresses: Type.Optional(
      Type.Intersect([
        Ipv4AddressListSchema,
        Type.Any({
          description:
            'The list of IP v4 addresses of the EC2 instance where the finding is generated.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description: 'The tags related to the EC2 instance where the finding is generated.',
        }),
      ]),
    ),
    networkInterfaces: Type.Optional(
      Type.Intersect([
        NetworkInterfacesSchema,
        Type.Any({
          description:
            'An array of the network interfaces interacting with the EC2 instance where the finding is generated.',
        }),
      ]),
    ),
  },
  {
    ref: 'AssetAttributes',
    description: 'A collection of attributes of the host from which the finding is generated.',
  },
)

export type AssetAttributes = Static<typeof AssetAttributesSchema>

export const FindingIdSchema = Type.String({ ref: 'FindingId', minLength: 0, maxLength: 128 })

export type FindingId = Static<typeof FindingIdSchema>

export const SeveritySchema = Type.Union(
  [
    Type.Literal('Low'),
    Type.Literal('Medium'),
    Type.Literal('High'),
    Type.Literal('Informational'),
    Type.Literal('Undefined'),
  ],
  { ref: 'Severity' },
)

export type Severity = Static<typeof SeveritySchema>

export const NumericSeveritySchema = Type.Number({
  ref: 'NumericSeverity',
  minimum: 0,
  maximum: 10,
})

export type NumericSeverity = Static<typeof NumericSeveritySchema>

export const IocConfidenceSchema = Type.Integer({ ref: 'IocConfidence', minimum: 0, maximum: 10 })

export type IocConfidence = Static<typeof IocConfidenceSchema>

export const FindingSchema = Type.Object(
  {
    arn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN that specifies the finding.' }),
    ]),
    schemaVersion: Type.Optional(
      Type.Intersect([
        NumericVersionSchema,
        Type.Any({ description: 'The schema version of this data type.' }),
      ]),
    ),
    service: Type.Optional(
      Type.Intersect([
        ServiceNameSchema,
        Type.Any({ description: 'The data element is set to "Inspector".' }),
      ]),
    ),
    serviceAttributes: Type.Optional(
      Type.Intersect([
        InspectorServiceAttributesSchema,
        Type.Any({ description: 'This data type is used in the <a>Finding</a> data type.' }),
      ]),
    ),
    assetType: Type.Optional(
      Type.Intersect([
        AssetTypeSchema,
        Type.Any({ description: 'The type of the host from which the finding is generated.' }),
      ]),
    ),
    assetAttributes: Type.Optional(
      Type.Intersect([
        AssetAttributesSchema,
        Type.Any({
          description:
            'A collection of attributes of the host from which the finding is generated.',
        }),
      ]),
    ),
    id: Type.Optional(
      Type.Intersect([FindingIdSchema, Type.Any({ description: 'The ID of the finding.' })]),
    ),
    title: Type.Optional(
      Type.Intersect([TextSchema, Type.Any({ description: 'The name of the finding.' })]),
    ),
    description: Type.Optional(
      Type.Intersect([TextSchema, Type.Any({ description: 'The description of the finding.' })]),
    ),
    recommendation: Type.Optional(
      Type.Intersect([
        TextSchema,
        Type.Any({ description: 'The recommendation for the finding.' }),
      ]),
    ),
    severity: Type.Optional(
      Type.Intersect([
        SeveritySchema,
        Type.Any({
          description:
            'The finding severity. Values can be set to High, Medium, Low, and Informational.',
        }),
      ]),
    ),
    numericSeverity: Type.Optional(
      Type.Intersect([
        NumericSeveritySchema,
        Type.Any({ description: 'The numeric value of the finding severity.' }),
      ]),
    ),
    confidence: Type.Optional(
      Type.Intersect([
        IocConfidenceSchema,
        Type.Any({ description: 'This data element is currently not used.' }),
      ]),
    ),
    indicatorOfCompromise: Type.Optional(
      Type.Intersect([
        BoolSchema,
        Type.Any({ description: 'This data element is currently not used.' }),
      ]),
    ),
    attributes: Type.Intersect([
      AttributeListSchema,
      Type.Any({ description: 'The system-defined attributes for the finding.' }),
    ]),
    userAttributes: Type.Intersect([
      UserAttributeListSchema,
      Type.Any({ description: 'The user-defined attributes that are assigned to the finding.' }),
    ]),
    createdAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time when the finding was generated.' }),
    ]),
    updatedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time when <a>AddAttributesToFindings</a> is called.' }),
    ]),
  },
  {
    ref: 'Finding',
    description:
      'Contains information about an Amazon Inspector finding. This data type is used as the response element in the <a>DescribeFindings</a> action.',
  },
)

export type Finding = Static<typeof FindingSchema>

export const FindingListSchema = Type.Array(FindingSchema, {
  ref: 'FindingList',
  minItems: 0,
  maxItems: 100,
})

export type FindingList = Static<typeof FindingListSchema>

export const DescribeFindingsResponseSchema = Type.Object(
  {
    findings: Type.Intersect([
      FindingListSchema,
      Type.Any({ description: 'Information about the finding.' }),
    ]),
    failedItems: Type.Intersect([
      FailedItemsSchema,
      Type.Any({
        description:
          'Finding details that cannot be described. An error code is provided for each failed item.',
      }),
    ]),
  },
  {
    ref: 'DescribeFindingsResponse',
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
  },
)

export type DescribeFindingsResponse = Static<typeof DescribeFindingsResponseSchema>

export const DescribeFindingsRequestSchema = Type.Object(
  {
    findingArns: Type.Intersect([
      BatchDescribeArnListSchema,
      Type.Any({ description: 'The ARN that specifies the finding that you want to describe.' }),
    ]),
    locale: Type.Optional(
      Type.Intersect([
        LocaleSchema,
        Type.Any({
          description:
            'The locale into which you want to translate a finding description, recommendation, and the short description that identifies the finding.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeFindingsRequest' },
)

export type DescribeFindingsRequest = Static<typeof DescribeFindingsRequestSchema>

export const ResourceGroupSchema = Type.Object(
  {
    arn: Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of the resource group.' })]),
    tags: Type.Intersect([
      ResourceGroupTagsSchema,
      Type.Any({
        description:
          'The tags (key and value pairs) of the resource group. This data type property is used in the <a>CreateResourceGroup</a> action.',
      }),
    ]),
    createdAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time at which resource group is created.' }),
    ]),
  },
  {
    ref: 'ResourceGroup',
    description:
      'Contains information about a resource group. The resource group defines a set of tags that, when queried, identify the AWS resources that make up the assessment target. This data type is used as the response element in the <a>DescribeResourceGroups</a> action.',
  },
)

export type ResourceGroup = Static<typeof ResourceGroupSchema>

export const ResourceGroupListSchema = Type.Array(ResourceGroupSchema, {
  ref: 'ResourceGroupList',
  minItems: 0,
  maxItems: 10,
})

export type ResourceGroupList = Static<typeof ResourceGroupListSchema>

export const DescribeResourceGroupsResponseSchema = Type.Object(
  {
    resourceGroups: Type.Intersect([
      ResourceGroupListSchema,
      Type.Any({ description: 'Information about a resource group.' }),
    ]),
    failedItems: Type.Intersect([
      FailedItemsSchema,
      Type.Any({
        description:
          'Resource group details that cannot be described. An error code is provided for each failed item.',
      }),
    ]),
  },
  {
    ref: 'DescribeResourceGroupsResponse',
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
  },
)

export type DescribeResourceGroupsResponse = Static<typeof DescribeResourceGroupsResponseSchema>

export const DescribeResourceGroupsRequestSchema = Type.Object(
  {
    resourceGroupArns: Type.Intersect([
      BatchDescribeArnListSchema,
      Type.Any({
        description: 'The ARN that specifies the resource group that you want to describe.',
      }),
    ]),
  },
  { ref: 'DescribeResourceGroupsRequest' },
)

export type DescribeResourceGroupsRequest = Static<typeof DescribeResourceGroupsRequestSchema>

export const RulesPackageNameSchema = Type.String({
  ref: 'RulesPackageName',
  minLength: 0,
  maxLength: 1000,
})

export type RulesPackageName = Static<typeof RulesPackageNameSchema>

export const VersionSchema = Type.String({ ref: 'Version', minLength: 0, maxLength: 1000 })

export type Version = Static<typeof VersionSchema>

export const ProviderNameSchema = Type.String({
  ref: 'ProviderName',
  minLength: 0,
  maxLength: 1000,
})

export type ProviderName = Static<typeof ProviderNameSchema>

export const RulesPackageSchema = Type.Object(
  {
    arn: Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of the rules package.' })]),
    name: Type.Intersect([
      RulesPackageNameSchema,
      Type.Any({ description: 'The name of the rules package.' }),
    ]),
    version: Type.Intersect([
      VersionSchema,
      Type.Any({ description: 'The version ID of the rules package.' }),
    ]),
    provider: Type.Intersect([
      ProviderNameSchema,
      Type.Any({ description: 'The provider of the rules package.' }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        TextSchema,
        Type.Any({ description: 'The description of the rules package.' }),
      ]),
    ),
  },
  {
    ref: 'RulesPackage',
    description:
      'Contains information about an Amazon Inspector rules package. This data type is used as the response element in the <a>DescribeRulesPackages</a> action.',
  },
)

export type RulesPackage = Static<typeof RulesPackageSchema>

export const RulesPackageListSchema = Type.Array(RulesPackageSchema, {
  ref: 'RulesPackageList',
  minItems: 0,
  maxItems: 10,
})

export type RulesPackageList = Static<typeof RulesPackageListSchema>

export const DescribeRulesPackagesResponseSchema = Type.Object(
  {
    rulesPackages: Type.Intersect([
      RulesPackageListSchema,
      Type.Any({ description: 'Information about the rules package.' }),
    ]),
    failedItems: Type.Intersect([
      FailedItemsSchema,
      Type.Any({
        description:
          'Rules package details that cannot be described. An error code is provided for each failed item.',
      }),
    ]),
  },
  {
    ref: 'DescribeRulesPackagesResponse',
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
  },
)

export type DescribeRulesPackagesResponse = Static<typeof DescribeRulesPackagesResponseSchema>

export const DescribeRulesPackagesRequestSchema = Type.Object(
  {
    rulesPackageArns: Type.Intersect([
      BatchDescribeArnListSchema,
      Type.Any({
        description: 'The ARN that specifies the rules package that you want to describe.',
      }),
    ]),
    locale: Type.Optional(
      Type.Intersect([
        LocaleSchema,
        Type.Any({
          description: 'The locale that you want to translate a rules package description into.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeRulesPackagesRequest' },
)

export type DescribeRulesPackagesRequest = Static<typeof DescribeRulesPackagesRequestSchema>

export const ReportStatusSchema = Type.Union(
  [Type.Literal('WORK_IN_PROGRESS'), Type.Literal('FAILED'), Type.Literal('COMPLETED')],
  { ref: 'ReportStatus' },
)

export type ReportStatus = Static<typeof ReportStatusSchema>

export const UrlSchema = Type.String({ ref: 'Url', maxLength: 2048 })

export type Url = Static<typeof UrlSchema>

export const GetAssessmentReportResponseSchema = Type.Object(
  {
    status: Type.Intersect([
      ReportStatusSchema,
      Type.Any({
        description: 'Specifies the status of the request to generate an assessment report. ',
      }),
    ]),
    url: Type.Optional(
      Type.Intersect([
        UrlSchema,
        Type.Any({
          description:
            'Specifies the URL where you can find the generated assessment report. This parameter is only returned if the report is successfully generated.',
        }),
      ]),
    ),
  },
  { ref: 'GetAssessmentReportResponse' },
)

export type GetAssessmentReportResponse = Static<typeof GetAssessmentReportResponseSchema>

export const ReportFileFormatSchema = Type.Union([Type.Literal('HTML'), Type.Literal('PDF')], {
  ref: 'ReportFileFormat',
})

export type ReportFileFormat = Static<typeof ReportFileFormatSchema>

export const ReportTypeSchema = Type.Union([Type.Literal('FINDING'), Type.Literal('FULL')], {
  ref: 'ReportType',
})

export type ReportType = Static<typeof ReportTypeSchema>

export const GetAssessmentReportRequestSchema = Type.Object(
  {
    assessmentRunArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The ARN that specifies the assessment run for which you want to generate a report.',
      }),
    ]),
    reportFileFormat: Type.Intersect([
      ReportFileFormatSchema,
      Type.Any({
        description:
          'Specifies the file format (html or pdf) of the assessment report that you want to generate.',
      }),
    ]),
    reportType: Type.Intersect([
      ReportTypeSchema,
      Type.Any({
        description:
          'Specifies the type of the assessment report that you want to generate. There are two types of assessment reports: a finding report and a full report. For more information, see <a href="https://docs.aws.amazon.com/inspector/latest/userguide/inspector_reports.html">Assessment Reports</a>. ',
      }),
    ]),
  },
  { ref: 'GetAssessmentReportRequest' },
)

export type GetAssessmentReportRequest = Static<typeof GetAssessmentReportRequestSchema>

export const UnsupportedFeatureExceptionSchema = Type.Any({ ref: 'UnsupportedFeatureException' })

export type UnsupportedFeatureException = Static<typeof UnsupportedFeatureExceptionSchema>

export const PreviewStatusSchema = Type.Union(
  [Type.Literal('WORK_IN_PROGRESS'), Type.Literal('COMPLETED')],
  { ref: 'PreviewStatus' },
)

export type PreviewStatus = Static<typeof PreviewStatusSchema>

export const ExclusionPreviewSchema = Type.Object(
  {
    title: Type.Intersect([
      TextSchema,
      Type.Any({ description: 'The name of the exclusion preview.' }),
    ]),
    description: Type.Intersect([
      TextSchema,
      Type.Any({ description: 'The description of the exclusion preview.' }),
    ]),
    recommendation: Type.Intersect([
      TextSchema,
      Type.Any({ description: 'The recommendation for the exclusion preview.' }),
    ]),
    scopes: Type.Intersect([
      ScopeListSchema,
      Type.Any({ description: 'The AWS resources for which the exclusion preview pertains.' }),
    ]),
    attributes: Type.Optional(
      Type.Intersect([
        AttributeListSchema,
        Type.Any({ description: 'The system-defined attributes for the exclusion preview.' }),
      ]),
    ),
  },
  {
    ref: 'ExclusionPreview',
    description:
      'Contains information about what is excluded from an assessment run given the current state of the assessment template.',
  },
)

export type ExclusionPreview = Static<typeof ExclusionPreviewSchema>

export const ExclusionPreviewListSchema = Type.Array(ExclusionPreviewSchema, {
  ref: 'ExclusionPreviewList',
  minItems: 0,
  maxItems: 100,
})

export type ExclusionPreviewList = Static<typeof ExclusionPreviewListSchema>

export const PaginationTokenSchema = Type.String({
  ref: 'PaginationToken',
  minLength: 1,
  maxLength: 300,
})

export type PaginationToken = Static<typeof PaginationTokenSchema>

export const GetExclusionsPreviewResponseSchema = Type.Object(
  {
    previewStatus: Type.Intersect([
      PreviewStatusSchema,
      Type.Any({
        description: 'Specifies the status of the request to generate an exclusions preview.',
      }),
    ]),
    exclusionPreviews: Type.Optional(
      Type.Intersect([
        ExclusionPreviewListSchema,
        Type.Any({ description: 'Information about the exclusions included in the preview.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'When a response is generated, if there is more data to be listed, this parameters is present in the response and contains the value to use for the nextToken parameter in a subsequent pagination request. If there is no more data to be listed, this parameter is set to null.',
        }),
      ]),
    ),
  },
  { ref: 'GetExclusionsPreviewResponse' },
)

export type GetExclusionsPreviewResponse = Static<typeof GetExclusionsPreviewResponseSchema>

export const ListMaxResultsSchema = Type.Integer({ ref: 'ListMaxResults' })

export type ListMaxResults = Static<typeof ListMaxResultsSchema>

export const GetExclusionsPreviewRequestSchema = Type.Object(
  {
    assessmentTemplateArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The ARN that specifies the assessment template for which the exclusions preview was requested.',
      }),
    ]),
    previewToken: Type.Intersect([
      UUIDSchema,
      Type.Any({ description: 'The unique identifier associated of the exclusions preview.' }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the GetExclusionsPreviewRequest action. Subsequent calls to the action fill nextToken in the request with the value of nextToken from the previous response to continue listing data.',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        ListMaxResultsSchema,
        Type.Any({
          description:
            'You can use this parameter to indicate the maximum number of items you want in the response. The default value is 100. The maximum value is 500.',
        }),
      ]),
    ),
    locale: Type.Optional(
      Type.Intersect([
        LocaleSchema,
        Type.Any({
          description:
            "The locale into which you want to translate the exclusion's title, description, and recommendation.",
        }),
      ]),
    ),
  },
  { ref: 'GetExclusionsPreviewRequest' },
)

export type GetExclusionsPreviewRequest = Static<typeof GetExclusionsPreviewRequestSchema>

export const MessageTypeSchema = Type.String({ ref: 'MessageType', minLength: 1, maxLength: 300 })

export type MessageType = Static<typeof MessageTypeSchema>

export const LongSchema = Type.Integer({ ref: 'Long' })

export type Long = Static<typeof LongSchema>

export const TelemetryMetadataSchema = Type.Object(
  {
    messageType: Type.Intersect([
      MessageTypeSchema,
      Type.Any({
        description: 'A specific type of behavioral data that is collected by the agent.',
      }),
    ]),
    count: Type.Intersect([
      LongSchema,
      Type.Any({
        description: 'The count of messages that the agent sends to the Amazon Inspector service.',
      }),
    ]),
    dataSize: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The data size of messages that the agent sends to the Amazon Inspector service.',
        }),
      ]),
    ),
  },
  {
    ref: 'TelemetryMetadata',
    description:
      'The metadata about the Amazon Inspector application data metrics collected by the agent. This data type is used as the response element in the <a>GetTelemetryMetadata</a> action.',
  },
)

export type TelemetryMetadata = Static<typeof TelemetryMetadataSchema>

export const TelemetryMetadataListSchema = Type.Array(TelemetryMetadataSchema, {
  ref: 'TelemetryMetadataList',
  minItems: 0,
  maxItems: 5000,
})

export type TelemetryMetadataList = Static<typeof TelemetryMetadataListSchema>

export const GetTelemetryMetadataResponseSchema = Type.Object(
  {
    telemetryMetadata: Type.Intersect([
      TelemetryMetadataListSchema,
      Type.Any({ description: 'Telemetry details.' }),
    ]),
  },
  {
    ref: 'GetTelemetryMetadataResponse',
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
  },
)

export type GetTelemetryMetadataResponse = Static<typeof GetTelemetryMetadataResponseSchema>

export const GetTelemetryMetadataRequestSchema = Type.Object(
  {
    assessmentRunArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The ARN that specifies the assessment run that has the telemetry data that you want to obtain.',
      }),
    ]),
  },
  { ref: 'GetTelemetryMetadataRequest' },
)

export type GetTelemetryMetadataRequest = Static<typeof GetTelemetryMetadataRequestSchema>

export const AgentHealthSchema = Type.Union(
  [Type.Literal('HEALTHY'), Type.Literal('UNHEALTHY'), Type.Literal('UNKNOWN')],
  { ref: 'AgentHealth' },
)

export type AgentHealth = Static<typeof AgentHealthSchema>

export const AgentHealthCodeSchema = Type.Union(
  [
    Type.Literal('IDLE'),
    Type.Literal('RUNNING'),
    Type.Literal('SHUTDOWN'),
    Type.Literal('UNHEALTHY'),
    Type.Literal('THROTTLED'),
    Type.Literal('UNKNOWN'),
  ],
  { ref: 'AgentHealthCode' },
)

export type AgentHealthCode = Static<typeof AgentHealthCodeSchema>

export const AssessmentRunAgentSchema = Type.Object(
  {
    agentId: Type.Intersect([
      AgentIdSchema,
      Type.Any({
        description: 'The AWS account of the EC2 instance where the agent is installed.',
      }),
    ]),
    assessmentRunArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the assessment run that is associated with the agent.' }),
    ]),
    agentHealth: Type.Intersect([
      AgentHealthSchema,
      Type.Any({ description: 'The current health state of the agent.' }),
    ]),
    agentHealthCode: Type.Intersect([
      AgentHealthCodeSchema,
      Type.Any({ description: 'The detailed health state of the agent.' }),
    ]),
    agentHealthDetails: Type.Optional(
      Type.Intersect([
        MessageSchema,
        Type.Any({ description: 'The description for the agent health code.' }),
      ]),
    ),
    autoScalingGroup: Type.Optional(
      Type.Intersect([
        AutoScalingGroupSchema,
        Type.Any({
          description:
            'The Auto Scaling group of the EC2 instance that is specified by the agent ID.',
        }),
      ]),
    ),
    telemetryMetadata: Type.Intersect([
      TelemetryMetadataListSchema,
      Type.Any({
        description:
          'The Amazon Inspector application data metrics that are collected by the agent.',
      }),
    ]),
  },
  {
    ref: 'AssessmentRunAgent',
    description:
      'Contains information about an Amazon Inspector agent. This data type is used as a response element in the <a>ListAssessmentRunAgents</a> action.',
  },
)

export type AssessmentRunAgent = Static<typeof AssessmentRunAgentSchema>

export const AssessmentRunAgentListSchema = Type.Array(AssessmentRunAgentSchema, {
  ref: 'AssessmentRunAgentList',
  minItems: 0,
  maxItems: 500,
})

export type AssessmentRunAgentList = Static<typeof AssessmentRunAgentListSchema>

export const ListAssessmentRunAgentsResponseSchema = Type.Object(
  {
    assessmentRunAgents: Type.Intersect([
      AssessmentRunAgentListSchema,
      Type.Any({ description: 'A list of ARNs that specifies the agents returned by the action.' }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            ' When a response is generated, if there is more data to be listed, this parameter is present in the response and contains the value to use for the <b>nextToken</b> parameter in a subsequent pagination request. If there is no more data to be listed, this parameter is set to null.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListAssessmentRunAgentsResponse',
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
  },
)

export type ListAssessmentRunAgentsResponse = Static<typeof ListAssessmentRunAgentsResponseSchema>

export const AgentHealthListSchema = Type.Array(AgentHealthSchema, {
  ref: 'AgentHealthList',
  minItems: 0,
  maxItems: 10,
})

export type AgentHealthList = Static<typeof AgentHealthListSchema>

export const AgentHealthCodeListSchema = Type.Array(AgentHealthCodeSchema, {
  ref: 'AgentHealthCodeList',
  minItems: 0,
  maxItems: 10,
})

export type AgentHealthCodeList = Static<typeof AgentHealthCodeListSchema>

export const AgentFilterSchema = Type.Object(
  {
    agentHealths: Type.Intersect([
      AgentHealthListSchema,
      Type.Any({
        description:
          'The current health state of the agent. Values can be set to <b>HEALTHY</b> or <b>UNHEALTHY</b>.',
      }),
    ]),
    agentHealthCodes: Type.Intersect([
      AgentHealthCodeListSchema,
      Type.Any({
        description:
          'The detailed health state of the agent. Values can be set to <b>IDLE</b>, <b>RUNNING</b>, <b>SHUTDOWN</b>, <b>UNHEALTHY</b>, <b>THROTTLED</b>, and <b>UNKNOWN</b>. ',
      }),
    ]),
  },
  {
    ref: 'AgentFilter',
    description:
      'Contains information about an Amazon Inspector agent. This data type is used as a request parameter in the <a>ListAssessmentRunAgents</a> action.',
  },
)

export type AgentFilter = Static<typeof AgentFilterSchema>

export const ListAssessmentRunAgentsRequestSchema = Type.Object(
  {
    assessmentRunArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'The ARN that specifies the assessment run whose agents you want to list.',
      }),
    ]),
    filter: Type.Optional(
      Type.Intersect([
        AgentFilterSchema,
        Type.Any({
          description:
            "<p>You can use this parameter to specify a subset of data to be included in the action's response.</p> <p>For a record to match a filter, all specified filter attributes must match. When multiple values are specified for a filter attribute, any of the values can match.</p>",
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the <b>ListAssessmentRunAgents</b> action. Subsequent calls to the action fill <b>nextToken</b> in the request with the value of <b>NextToken</b> from the previous response to continue listing data.',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        ListMaxResultsSchema,
        Type.Any({
          description:
            'You can use this parameter to indicate the maximum number of items that you want in the response. The default value is 10. The maximum value is 500.',
        }),
      ]),
    ),
  },
  { ref: 'ListAssessmentRunAgentsRequest' },
)

export type ListAssessmentRunAgentsRequest = Static<typeof ListAssessmentRunAgentsRequestSchema>

export const ListReturnedArnListSchema = Type.Array(ArnSchema, {
  ref: 'ListReturnedArnList',
  minItems: 0,
  maxItems: 100,
})

export type ListReturnedArnList = Static<typeof ListReturnedArnListSchema>

export const ListAssessmentRunsResponseSchema = Type.Object(
  {
    assessmentRunArns: Type.Intersect([
      ListReturnedArnListSchema,
      Type.Any({
        description:
          'A list of ARNs that specifies the assessment runs that are returned by the action.',
      }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            ' When a response is generated, if there is more data to be listed, this parameter is present in the response and contains the value to use for the <b>nextToken</b> parameter in a subsequent pagination request. If there is no more data to be listed, this parameter is set to null.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListAssessmentRunsResponse',
    examples: [
      {
        assessmentRunArns: [
          'arn:aws:inspector:us-west-2:123456789012:target/0-0kFIPusq/template/0-4r1V2mAw/run/0-MKkpXXPE',
          'arn:aws:inspector:us-west-2:123456789012:target/0-0kFIPusq/template/0-4r1V2mAw/run/0-v5D6fI3v',
        ],
        nextToken: '1',
      },
    ],
  },
)

export type ListAssessmentRunsResponse = Static<typeof ListAssessmentRunsResponseSchema>

export const ListParentArnListSchema = Type.Array(ArnSchema, {
  ref: 'ListParentArnList',
  minItems: 0,
  maxItems: 50,
})

export type ListParentArnList = Static<typeof ListParentArnListSchema>

export const NamePatternSchema = Type.String({ ref: 'NamePattern', minLength: 1, maxLength: 140 })

export type NamePattern = Static<typeof NamePatternSchema>

export const AssessmentRunStateListSchema = Type.Array(AssessmentRunStateSchema, {
  ref: 'AssessmentRunStateList',
  minItems: 0,
  maxItems: 50,
})

export type AssessmentRunStateList = Static<typeof AssessmentRunStateListSchema>

export const DurationRangeSchema = Type.Object(
  {
    minSeconds: Type.Optional(
      Type.Intersect([
        AssessmentRunDurationSchema,
        Type.Any({
          description: 'The minimum value of the duration range. Must be greater than zero.',
        }),
      ]),
    ),
    maxSeconds: Type.Optional(
      Type.Intersect([
        AssessmentRunDurationSchema,
        Type.Any({
          description:
            'The maximum value of the duration range. Must be less than or equal to 604800 seconds (1 week).',
        }),
      ]),
    ),
  },
  {
    ref: 'DurationRange',
    description: 'This data type is used in the <a>AssessmentTemplateFilter</a> data type.',
  },
)

export type DurationRange = Static<typeof DurationRangeSchema>

export const FilterRulesPackageArnListSchema = Type.Array(ArnSchema, {
  ref: 'FilterRulesPackageArnList',
  minItems: 0,
  maxItems: 50,
})

export type FilterRulesPackageArnList = Static<typeof FilterRulesPackageArnListSchema>

export const TimestampRangeSchema = Type.Object(
  {
    beginDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The minimum value of the timestamp range.' }),
      ]),
    ),
    endDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The maximum value of the timestamp range.' }),
      ]),
    ),
  },
  {
    ref: 'TimestampRange',
    description: 'This data type is used in the <a>AssessmentRunFilter</a> data type.',
  },
)

export type TimestampRange = Static<typeof TimestampRangeSchema>

export const AssessmentRunFilterSchema = Type.Object(
  {
    namePattern: Type.Optional(
      Type.Intersect([
        NamePatternSchema,
        Type.Any({
          description:
            'For a record to match a filter, an explicit value or a string containing a wildcard that is specified for this data type property must match the value of the <b>assessmentRunName</b> property of the <a>AssessmentRun</a> data type.',
        }),
      ]),
    ),
    states: Type.Optional(
      Type.Intersect([
        AssessmentRunStateListSchema,
        Type.Any({
          description:
            'For a record to match a filter, one of the values specified for this data type property must be the exact match of the value of the <b>assessmentRunState</b> property of the <a>AssessmentRun</a> data type.',
        }),
      ]),
    ),
    durationRange: Type.Optional(
      Type.Intersect([
        DurationRangeSchema,
        Type.Any({
          description:
            'For a record to match a filter, the value that is specified for this data type property must inclusively match any value between the specified minimum and maximum values of the <b>durationInSeconds</b> property of the <a>AssessmentRun</a> data type.',
        }),
      ]),
    ),
    rulesPackageArns: Type.Optional(
      Type.Intersect([
        FilterRulesPackageArnListSchema,
        Type.Any({
          description:
            'For a record to match a filter, the value that is specified for this data type property must be contained in the list of values of the <b>rulesPackages</b> property of the <a>AssessmentRun</a> data type.',
        }),
      ]),
    ),
    startTimeRange: Type.Optional(
      Type.Intersect([
        TimestampRangeSchema,
        Type.Any({
          description:
            'For a record to match a filter, the value that is specified for this data type property must inclusively match any value between the specified minimum and maximum values of the <b>startTime</b> property of the <a>AssessmentRun</a> data type.',
        }),
      ]),
    ),
    completionTimeRange: Type.Optional(
      Type.Intersect([
        TimestampRangeSchema,
        Type.Any({
          description:
            'For a record to match a filter, the value that is specified for this data type property must inclusively match any value between the specified minimum and maximum values of the <b>completedAt</b> property of the <a>AssessmentRun</a> data type.',
        }),
      ]),
    ),
    stateChangeTimeRange: Type.Optional(
      Type.Intersect([
        TimestampRangeSchema,
        Type.Any({
          description:
            'For a record to match a filter, the value that is specified for this data type property must match the <b>stateChangedAt</b> property of the <a>AssessmentRun</a> data type.',
        }),
      ]),
    ),
  },
  {
    ref: 'AssessmentRunFilter',
    description: 'Used as the request parameter in the <a>ListAssessmentRuns</a> action.',
  },
)

export type AssessmentRunFilter = Static<typeof AssessmentRunFilterSchema>

export const ListAssessmentRunsRequestSchema = Type.Object(
  {
    assessmentTemplateArns: Type.Optional(
      Type.Intersect([
        ListParentArnListSchema,
        Type.Any({
          description:
            'The ARNs that specify the assessment templates whose assessment runs you want to list.',
        }),
      ]),
    ),
    filter: Type.Optional(
      Type.Intersect([
        AssessmentRunFilterSchema,
        Type.Any({
          description:
            "<p>You can use this parameter to specify a subset of data to be included in the action's response.</p> <p>For a record to match a filter, all specified filter attributes must match. When multiple values are specified for a filter attribute, any of the values can match.</p>",
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the <b>ListAssessmentRuns</b> action. Subsequent calls to the action fill <b>nextToken</b> in the request with the value of <b>NextToken</b> from the previous response to continue listing data.',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        ListMaxResultsSchema,
        Type.Any({
          description:
            'You can use this parameter to indicate the maximum number of items that you want in the response. The default value is 10. The maximum value is 500.',
        }),
      ]),
    ),
  },
  { ref: 'ListAssessmentRunsRequest' },
)

export type ListAssessmentRunsRequest = Static<typeof ListAssessmentRunsRequestSchema>

export const ListAssessmentTargetsResponseSchema = Type.Object(
  {
    assessmentTargetArns: Type.Intersect([
      ListReturnedArnListSchema,
      Type.Any({
        description:
          'A list of ARNs that specifies the assessment targets that are returned by the action.',
      }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            ' When a response is generated, if there is more data to be listed, this parameter is present in the response and contains the value to use for the <b>nextToken</b> parameter in a subsequent pagination request. If there is no more data to be listed, this parameter is set to null.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListAssessmentTargetsResponse',
    examples: [
      {
        assessmentTargetArns: ['arn:aws:inspector:us-west-2:123456789012:target/0-0kFIPusq'],
        nextToken: '1',
      },
    ],
  },
)

export type ListAssessmentTargetsResponse = Static<typeof ListAssessmentTargetsResponseSchema>

export const AssessmentTargetFilterSchema = Type.Object(
  {
    assessmentTargetNamePattern: Type.Optional(
      Type.Intersect([
        NamePatternSchema,
        Type.Any({
          description:
            'For a record to match a filter, an explicit value or a string that contains a wildcard that is specified for this data type property must match the value of the <b>assessmentTargetName</b> property of the <a>AssessmentTarget</a> data type.',
        }),
      ]),
    ),
  },
  {
    ref: 'AssessmentTargetFilter',
    description: 'Used as the request parameter in the <a>ListAssessmentTargets</a> action.',
  },
)

export type AssessmentTargetFilter = Static<typeof AssessmentTargetFilterSchema>

export const ListAssessmentTargetsRequestSchema = Type.Object(
  {
    filter: Type.Optional(
      Type.Intersect([
        AssessmentTargetFilterSchema,
        Type.Any({
          description:
            "<p>You can use this parameter to specify a subset of data to be included in the action's response.</p> <p>For a record to match a filter, all specified filter attributes must match. When multiple values are specified for a filter attribute, any of the values can match.</p>",
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the <b>ListAssessmentTargets</b> action. Subsequent calls to the action fill <b>nextToken</b> in the request with the value of <b>NextToken</b> from the previous response to continue listing data.',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        ListMaxResultsSchema,
        Type.Any({
          description:
            'You can use this parameter to indicate the maximum number of items you want in the response. The default value is 10. The maximum value is 500.',
        }),
      ]),
    ),
  },
  { ref: 'ListAssessmentTargetsRequest' },
)

export type ListAssessmentTargetsRequest = Static<typeof ListAssessmentTargetsRequestSchema>

export const ListAssessmentTemplatesResponseSchema = Type.Object(
  {
    assessmentTemplateArns: Type.Intersect([
      ListReturnedArnListSchema,
      Type.Any({
        description:
          'A list of ARNs that specifies the assessment templates returned by the action.',
      }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            ' When a response is generated, if there is more data to be listed, this parameter is present in the response and contains the value to use for the <b>nextToken</b> parameter in a subsequent pagination request. If there is no more data to be listed, this parameter is set to null.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListAssessmentTemplatesResponse',
    examples: [
      {
        assessmentTemplateArns: [
          'arn:aws:inspector:us-west-2:123456789012:target/0-0kFIPusq/template/0-4r1V2mAw',
          'arn:aws:inspector:us-west-2:123456789012:target/0-0kFIPusq/template/0-Uza6ihLh',
        ],
        nextToken: '1',
      },
    ],
  },
)

export type ListAssessmentTemplatesResponse = Static<typeof ListAssessmentTemplatesResponseSchema>

export const AssessmentTemplateFilterSchema = Type.Object(
  {
    namePattern: Type.Optional(
      Type.Intersect([
        NamePatternSchema,
        Type.Any({
          description:
            'For a record to match a filter, an explicit value or a string that contains a wildcard that is specified for this data type property must match the value of the <b>assessmentTemplateName</b> property of the <a>AssessmentTemplate</a> data type.',
        }),
      ]),
    ),
    durationRange: Type.Optional(
      Type.Intersect([
        DurationRangeSchema,
        Type.Any({
          description:
            'For a record to match a filter, the value specified for this data type property must inclusively match any value between the specified minimum and maximum values of the <b>durationInSeconds</b> property of the <a>AssessmentTemplate</a> data type.',
        }),
      ]),
    ),
    rulesPackageArns: Type.Optional(
      Type.Intersect([
        FilterRulesPackageArnListSchema,
        Type.Any({
          description:
            'For a record to match a filter, the values that are specified for this data type property must be contained in the list of values of the <b>rulesPackageArns</b> property of the <a>AssessmentTemplate</a> data type.',
        }),
      ]),
    ),
  },
  {
    ref: 'AssessmentTemplateFilter',
    description: 'Used as the request parameter in the <a>ListAssessmentTemplates</a> action.',
  },
)

export type AssessmentTemplateFilter = Static<typeof AssessmentTemplateFilterSchema>

export const ListAssessmentTemplatesRequestSchema = Type.Object(
  {
    assessmentTargetArns: Type.Optional(
      Type.Intersect([
        ListParentArnListSchema,
        Type.Any({
          description:
            'A list of ARNs that specifies the assessment targets whose assessment templates you want to list.',
        }),
      ]),
    ),
    filter: Type.Optional(
      Type.Intersect([
        AssessmentTemplateFilterSchema,
        Type.Any({
          description:
            "<p>You can use this parameter to specify a subset of data to be included in the action's response.</p> <p>For a record to match a filter, all specified filter attributes must match. When multiple values are specified for a filter attribute, any of the values can match.</p>",
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the <b>ListAssessmentTemplates</b> action. Subsequent calls to the action fill <b>nextToken</b> in the request with the value of <b>NextToken</b> from the previous response to continue listing data.',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        ListMaxResultsSchema,
        Type.Any({
          description:
            'You can use this parameter to indicate the maximum number of items you want in the response. The default value is 10. The maximum value is 500.',
        }),
      ]),
    ),
  },
  { ref: 'ListAssessmentTemplatesRequest' },
)

export type ListAssessmentTemplatesRequest = Static<typeof ListAssessmentTemplatesRequestSchema>

export const EventSubscriptionSchema = Type.Object(
  {
    event: Type.Intersect([
      InspectorEventSchema,
      Type.Any({
        description:
          'The event for which Amazon Simple Notification Service (SNS) notifications are sent.',
      }),
    ]),
    subscribedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time at which <a>SubscribeToEvent</a> is called.' }),
    ]),
  },
  {
    ref: 'EventSubscription',
    description: 'This data type is used in the <a>Subscription</a> data type.',
  },
)

export type EventSubscription = Static<typeof EventSubscriptionSchema>

export const EventSubscriptionListSchema = Type.Array(EventSubscriptionSchema, {
  ref: 'EventSubscriptionList',
  minItems: 1,
  maxItems: 50,
})

export type EventSubscriptionList = Static<typeof EventSubscriptionListSchema>

export const SubscriptionSchema = Type.Object(
  {
    resourceArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The ARN of the assessment template that is used during the event for which the SNS notification is sent.',
      }),
    ]),
    topicArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The ARN of the Amazon Simple Notification Service (SNS) topic to which the SNS notifications are sent.',
      }),
    ]),
    eventSubscriptions: Type.Intersect([
      EventSubscriptionListSchema,
      Type.Any({ description: 'The list of existing event subscriptions.' }),
    ]),
  },
  {
    ref: 'Subscription',
    description:
      'This data type is used as a response element in the <a>ListEventSubscriptions</a> action.',
  },
)

export type Subscription = Static<typeof SubscriptionSchema>

export const SubscriptionListSchema = Type.Array(SubscriptionSchema, {
  ref: 'SubscriptionList',
  minItems: 0,
  maxItems: 50,
})

export type SubscriptionList = Static<typeof SubscriptionListSchema>

export const ListEventSubscriptionsResponseSchema = Type.Object(
  {
    subscriptions: Type.Intersect([
      SubscriptionListSchema,
      Type.Any({ description: 'Details of the returned event subscriptions.' }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            ' When a response is generated, if there is more data to be listed, this parameter is present in the response and contains the value to use for the <b>nextToken</b> parameter in a subsequent pagination request. If there is no more data to be listed, this parameter is set to null.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListEventSubscriptionsResponse',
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
  },
)

export type ListEventSubscriptionsResponse = Static<typeof ListEventSubscriptionsResponseSchema>

export const ListEventSubscriptionsMaxResultsSchema = Type.Integer({
  ref: 'ListEventSubscriptionsMaxResults',
})

export type ListEventSubscriptionsMaxResults = Static<typeof ListEventSubscriptionsMaxResultsSchema>

export const ListEventSubscriptionsRequestSchema = Type.Object(
  {
    resourceArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The ARN of the assessment template for which you want to list the existing event subscriptions.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the <b>ListEventSubscriptions</b> action. Subsequent calls to the action fill <b>nextToken</b> in the request with the value of <b>NextToken</b> from the previous response to continue listing data.',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        ListEventSubscriptionsMaxResultsSchema,
        Type.Any({
          description:
            'You can use this parameter to indicate the maximum number of items you want in the response. The default value is 10. The maximum value is 500.',
        }),
      ]),
    ),
  },
  { ref: 'ListEventSubscriptionsRequest' },
)

export type ListEventSubscriptionsRequest = Static<typeof ListEventSubscriptionsRequestSchema>

export const ListExclusionsResponseSchema = Type.Object(
  {
    exclusionArns: Type.Intersect([
      ListReturnedArnListSchema,
      Type.Any({ description: "A list of exclusions' ARNs returned by the action." }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'When a response is generated, if there is more data to be listed, this parameters is present in the response and contains the value to use for the nextToken parameter in a subsequent pagination request. If there is no more data to be listed, this parameter is set to null.',
        }),
      ]),
    ),
  },
  { ref: 'ListExclusionsResponse' },
)

export type ListExclusionsResponse = Static<typeof ListExclusionsResponseSchema>

export const ListExclusionsRequestSchema = Type.Object(
  {
    assessmentRunArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The ARN of the assessment run that generated the exclusions that you want to list.',
      }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the ListExclusionsRequest action. Subsequent calls to the action fill nextToken in the request with the value of nextToken from the previous response to continue listing data.',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        ListMaxResultsSchema,
        Type.Any({
          description:
            'You can use this parameter to indicate the maximum number of items you want in the response. The default value is 100. The maximum value is 500.',
        }),
      ]),
    ),
  },
  { ref: 'ListExclusionsRequest' },
)

export type ListExclusionsRequest = Static<typeof ListExclusionsRequestSchema>

export const ListFindingsResponseSchema = Type.Object(
  {
    findingArns: Type.Intersect([
      ListReturnedArnListSchema,
      Type.Any({
        description: 'A list of ARNs that specifies the findings returned by the action.',
      }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            ' When a response is generated, if there is more data to be listed, this parameter is present in the response and contains the value to use for the <b>nextToken</b> parameter in a subsequent pagination request. If there is no more data to be listed, this parameter is set to null.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListFindingsResponse',
    examples: [
      {
        findingArns: [
          'arn:aws:inspector:us-west-2:123456789012:target/0-0kFIPusq/template/0-4r1V2mAw/run/0-MKkpXXPE/finding/0-HwPnsDm4',
          'arn:aws:inspector:us-west-2:123456789012:target/0-0kFIPusq/template/0-4r1V2mAw/run/0-v5D6fI3v/finding/0-tyvmqBLy',
        ],
        nextToken: '1',
      },
    ],
  },
)

export type ListFindingsResponse = Static<typeof ListFindingsResponseSchema>

export const AgentIdListSchema = Type.Array(AgentIdSchema, {
  ref: 'AgentIdList',
  minItems: 0,
  maxItems: 99,
})

export type AgentIdList = Static<typeof AgentIdListSchema>

export const AutoScalingGroupListSchema = Type.Array(AutoScalingGroupSchema, {
  ref: 'AutoScalingGroupList',
  minItems: 0,
  maxItems: 20,
})

export type AutoScalingGroupList = Static<typeof AutoScalingGroupListSchema>

export const RuleNameSchema = Type.String({ ref: 'RuleName', maxLength: 1000 })

export type RuleName = Static<typeof RuleNameSchema>

export const RuleNameListSchema = Type.Array(RuleNameSchema, {
  ref: 'RuleNameList',
  minItems: 0,
  maxItems: 50,
})

export type RuleNameList = Static<typeof RuleNameListSchema>

export const SeverityListSchema = Type.Array(SeveritySchema, {
  ref: 'SeverityList',
  minItems: 0,
  maxItems: 50,
})

export type SeverityList = Static<typeof SeverityListSchema>

export const FindingFilterSchema = Type.Object(
  {
    agentIds: Type.Optional(
      Type.Intersect([
        AgentIdListSchema,
        Type.Any({
          description:
            'For a record to match a filter, one of the values that is specified for this data type property must be the exact match of the value of the <b>agentId</b> property of the <a>Finding</a> data type.',
        }),
      ]),
    ),
    autoScalingGroups: Type.Optional(
      Type.Intersect([
        AutoScalingGroupListSchema,
        Type.Any({
          description:
            'For a record to match a filter, one of the values that is specified for this data type property must be the exact match of the value of the <b>autoScalingGroup</b> property of the <a>Finding</a> data type.',
        }),
      ]),
    ),
    ruleNames: Type.Optional(
      Type.Intersect([
        RuleNameListSchema,
        Type.Any({
          description:
            'For a record to match a filter, one of the values that is specified for this data type property must be the exact match of the value of the <b>ruleName</b> property of the <a>Finding</a> data type.',
        }),
      ]),
    ),
    severities: Type.Optional(
      Type.Intersect([
        SeverityListSchema,
        Type.Any({
          description:
            'For a record to match a filter, one of the values that is specified for this data type property must be the exact match of the value of the <b>severity</b> property of the <a>Finding</a> data type.',
        }),
      ]),
    ),
    rulesPackageArns: Type.Optional(
      Type.Intersect([
        FilterRulesPackageArnListSchema,
        Type.Any({
          description:
            'For a record to match a filter, one of the values that is specified for this data type property must be the exact match of the value of the <b>rulesPackageArn</b> property of the <a>Finding</a> data type.',
        }),
      ]),
    ),
    attributes: Type.Optional(
      Type.Intersect([
        AttributeListSchema,
        Type.Any({
          description:
            'For a record to match a filter, the list of values that are specified for this data type property must be contained in the list of values of the <b>attributes</b> property of the <a>Finding</a> data type.',
        }),
      ]),
    ),
    userAttributes: Type.Optional(
      Type.Intersect([
        AttributeListSchema,
        Type.Any({
          description:
            'For a record to match a filter, the value that is specified for this data type property must be contained in the list of values of the <b>userAttributes</b> property of the <a>Finding</a> data type.',
        }),
      ]),
    ),
    creationTimeRange: Type.Optional(
      Type.Intersect([
        TimestampRangeSchema,
        Type.Any({ description: 'The time range during which the finding is generated.' }),
      ]),
    ),
  },
  {
    ref: 'FindingFilter',
    description: 'This data type is used as a request parameter in the <a>ListFindings</a> action.',
  },
)

export type FindingFilter = Static<typeof FindingFilterSchema>

export const ListFindingsRequestSchema = Type.Object(
  {
    assessmentRunArns: Type.Optional(
      Type.Intersect([
        ListParentArnListSchema,
        Type.Any({
          description:
            'The ARNs of the assessment runs that generate the findings that you want to list.',
        }),
      ]),
    ),
    filter: Type.Optional(
      Type.Intersect([
        FindingFilterSchema,
        Type.Any({
          description:
            "<p>You can use this parameter to specify a subset of data to be included in the action's response.</p> <p>For a record to match a filter, all specified filter attributes must match. When multiple values are specified for a filter attribute, any of the values can match.</p>",
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the <b>ListFindings</b> action. Subsequent calls to the action fill <b>nextToken</b> in the request with the value of <b>NextToken</b> from the previous response to continue listing data.',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        ListMaxResultsSchema,
        Type.Any({
          description:
            'You can use this parameter to indicate the maximum number of items you want in the response. The default value is 10. The maximum value is 500.',
        }),
      ]),
    ),
  },
  { ref: 'ListFindingsRequest' },
)

export type ListFindingsRequest = Static<typeof ListFindingsRequestSchema>

export const ListRulesPackagesResponseSchema = Type.Object(
  {
    rulesPackageArns: Type.Intersect([
      ListReturnedArnListSchema,
      Type.Any({
        description: 'The list of ARNs that specifies the rules packages returned by the action.',
      }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            ' When a response is generated, if there is more data to be listed, this parameter is present in the response and contains the value to use for the <b>nextToken</b> parameter in a subsequent pagination request. If there is no more data to be listed, this parameter is set to null.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListRulesPackagesResponse',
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
  },
)

export type ListRulesPackagesResponse = Static<typeof ListRulesPackagesResponseSchema>

export const ListRulesPackagesRequestSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the <b>ListRulesPackages</b> action. Subsequent calls to the action fill <b>nextToken</b> in the request with the value of <b>NextToken</b> from the previous response to continue listing data.',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        ListMaxResultsSchema,
        Type.Any({
          description:
            'You can use this parameter to indicate the maximum number of items you want in the response. The default value is 10. The maximum value is 500.',
        }),
      ]),
    ),
  },
  { ref: 'ListRulesPackagesRequest' },
)

export type ListRulesPackagesRequest = Static<typeof ListRulesPackagesRequestSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'TagList', minItems: 0, maxItems: 10 })

export type TagList = Static<typeof TagListSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    tags: Type.Intersect([
      TagListSchema,
      Type.Any({ description: 'A collection of key and value pairs.' }),
    ]),
  },
  { ref: 'ListTagsForResourceResponse', examples: [{ tags: [{ key: 'Name', value: 'Example' }] }] },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {
    resourceArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'The ARN that specifies the assessment template whose tags you want to list.',
      }),
    ]),
  },
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const AgentVersionSchema = Type.String({ ref: 'AgentVersion', minLength: 1, maxLength: 128 })

export type AgentVersion = Static<typeof AgentVersionSchema>

export const OperatingSystemSchema = Type.String({
  ref: 'OperatingSystem',
  minLength: 1,
  maxLength: 256,
})

export type OperatingSystem = Static<typeof OperatingSystemSchema>

export const KernelVersionSchema = Type.String({
  ref: 'KernelVersion',
  minLength: 1,
  maxLength: 128,
})

export type KernelVersion = Static<typeof KernelVersionSchema>

export const AgentPreviewSchema = Type.Object(
  {
    hostname: Type.Optional(
      Type.Intersect([
        HostnameSchema,
        Type.Any({
          description:
            'The hostname of the EC2 instance on which the Amazon Inspector Agent is installed.',
        }),
      ]),
    ),
    agentId: Type.Intersect([
      AgentIdSchema,
      Type.Any({ description: 'The ID of the EC2 instance where the agent is installed.' }),
    ]),
    autoScalingGroup: Type.Optional(
      Type.Intersect([
        AutoScalingGroupSchema,
        Type.Any({
          description: 'The Auto Scaling group for the EC2 instance where the agent is installed.',
        }),
      ]),
    ),
    agentHealth: Type.Optional(
      Type.Intersect([
        AgentHealthSchema,
        Type.Any({ description: 'The health status of the Amazon Inspector Agent.' }),
      ]),
    ),
    agentVersion: Type.Optional(
      Type.Intersect([
        AgentVersionSchema,
        Type.Any({ description: 'The version of the Amazon Inspector Agent.' }),
      ]),
    ),
    operatingSystem: Type.Optional(
      Type.Intersect([
        OperatingSystemSchema,
        Type.Any({
          description:
            'The operating system running on the EC2 instance on which the Amazon Inspector Agent is installed.',
        }),
      ]),
    ),
    kernelVersion: Type.Optional(
      Type.Intersect([
        KernelVersionSchema,
        Type.Any({
          description:
            'The kernel version of the operating system running on the EC2 instance on which the Amazon Inspector Agent is installed.',
        }),
      ]),
    ),
    ipv4Address: Type.Optional(
      Type.Intersect([
        Ipv4AddressSchema,
        Type.Any({
          description:
            'The IP address of the EC2 instance on which the Amazon Inspector Agent is installed.',
        }),
      ]),
    ),
  },
  {
    ref: 'AgentPreview',
    description: 'Used as a response element in the <a>PreviewAgents</a> action.',
  },
)

export type AgentPreview = Static<typeof AgentPreviewSchema>

export const AgentPreviewListSchema = Type.Array(AgentPreviewSchema, {
  ref: 'AgentPreviewList',
  minItems: 0,
  maxItems: 100,
})

export type AgentPreviewList = Static<typeof AgentPreviewListSchema>

export const PreviewAgentsResponseSchema = Type.Object(
  {
    agentPreviews: Type.Intersect([
      AgentPreviewListSchema,
      Type.Any({ description: 'The resulting list of agents.' }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            ' When a response is generated, if there is more data to be listed, this parameter is present in the response and contains the value to use for the <b>nextToken</b> parameter in a subsequent pagination request. If there is no more data to be listed, this parameter is set to null.',
        }),
      ]),
    ),
  },
  {
    ref: 'PreviewAgentsResponse',
    examples: [{ agentPreviews: [{ agentId: 'i-49113b93' }], nextToken: '1' }],
  },
)

export type PreviewAgentsResponse = Static<typeof PreviewAgentsResponseSchema>

export const PreviewAgentsMaxResultsSchema = Type.Integer({ ref: 'PreviewAgentsMaxResults' })

export type PreviewAgentsMaxResults = Static<typeof PreviewAgentsMaxResultsSchema>

export const PreviewAgentsRequestSchema = Type.Object(
  {
    previewAgentsArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'The ARN of the assessment target whose agents you want to preview.',
      }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the <b>PreviewAgents</b> action. Subsequent calls to the action fill <b>nextToken</b> in the request with the value of <b>NextToken</b> from the previous response to continue listing data.',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        PreviewAgentsMaxResultsSchema,
        Type.Any({
          description:
            'You can use this parameter to indicate the maximum number of items you want in the response. The default value is 10. The maximum value is 500.',
        }),
      ]),
    ),
  },
  { ref: 'PreviewAgentsRequest' },
)

export type PreviewAgentsRequest = Static<typeof PreviewAgentsRequestSchema>

export const RegisterCrossAccountAccessRoleRequestSchema = Type.Object(
  {
    roleArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The ARN of the IAM role that grants Amazon Inspector access to AWS Services needed to perform security assessments. ',
      }),
    ]),
  },
  { ref: 'RegisterCrossAccountAccessRoleRequest' },
)

export type RegisterCrossAccountAccessRoleRequest = Static<
  typeof RegisterCrossAccountAccessRoleRequestSchema
>

export const RemoveAttributesFromFindingsResponseSchema = Type.Object(
  {
    failedItems: Type.Intersect([
      FailedItemsSchema,
      Type.Any({
        description:
          'Attributes details that cannot be described. An error code is provided for each failed item.',
      }),
    ]),
  },
  { ref: 'RemoveAttributesFromFindingsResponse', examples: [{ failedItems: {} }] },
)

export type RemoveAttributesFromFindingsResponse = Static<
  typeof RemoveAttributesFromFindingsResponseSchema
>

export const UserAttributeKeyListSchema = Type.Array(AttributeKeySchema, {
  ref: 'UserAttributeKeyList',
  minItems: 0,
  maxItems: 10,
})

export type UserAttributeKeyList = Static<typeof UserAttributeKeyListSchema>

export const RemoveAttributesFromFindingsRequestSchema = Type.Object(
  {
    findingArns: Type.Intersect([
      AddRemoveAttributesFindingArnListSchema,
      Type.Any({
        description: 'The ARNs that specify the findings that you want to remove attributes from.',
      }),
    ]),
    attributeKeys: Type.Intersect([
      UserAttributeKeyListSchema,
      Type.Any({
        description: 'The array of attribute keys that you want to remove from specified findings.',
      }),
    ]),
  },
  { ref: 'RemoveAttributesFromFindingsRequest' },
)

export type RemoveAttributesFromFindingsRequest = Static<
  typeof RemoveAttributesFromFindingsRequestSchema
>

export const SetTagsForResourceRequestSchema = Type.Object(
  {
    resourceArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the assessment template that you want to set tags to.' }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'A collection of key and value pairs that you want to set to the assessment template.',
        }),
      ]),
    ),
  },
  { ref: 'SetTagsForResourceRequest' },
)

export type SetTagsForResourceRequest = Static<typeof SetTagsForResourceRequestSchema>

export const StartAssessmentRunResponseSchema = Type.Object(
  {
    assessmentRunArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the assessment run that has been started.' }),
    ]),
  },
  {
    ref: 'StartAssessmentRunResponse',
    examples: [
      {
        assessmentRunArn:
          'arn:aws:inspector:us-west-2:123456789012:target/0-nvgVhaxX/template/0-it5r2S4T/run/0-jOoroxyY',
      },
    ],
  },
)

export type StartAssessmentRunResponse = Static<typeof StartAssessmentRunResponseSchema>

export const StartAssessmentRunRequestSchema = Type.Object(
  {
    assessmentTemplateArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The ARN of the assessment template of the assessment run that you want to start.',
      }),
    ]),
    assessmentRunName: Type.Optional(
      Type.Intersect([
        AssessmentRunNameSchema,
        Type.Any({
          description:
            'You can specify the name for the assessment run. The name must be unique for the assessment template whose ARN is used to start the assessment run.',
        }),
      ]),
    ),
  },
  { ref: 'StartAssessmentRunRequest' },
)

export type StartAssessmentRunRequest = Static<typeof StartAssessmentRunRequestSchema>

export const AgentsAlreadyRunningAssessmentExceptionSchema = Type.Any({
  ref: 'AgentsAlreadyRunningAssessmentException',
})

export type AgentsAlreadyRunningAssessmentException = Static<
  typeof AgentsAlreadyRunningAssessmentExceptionSchema
>

export const StopActionSchema = Type.Union(
  [Type.Literal('START_EVALUATION'), Type.Literal('SKIP_EVALUATION')],
  { ref: 'StopAction' },
)

export type StopAction = Static<typeof StopActionSchema>

export const StopAssessmentRunRequestSchema = Type.Object(
  {
    assessmentRunArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the assessment run that you want to stop.' }),
    ]),
    stopAction: Type.Optional(
      Type.Intersect([
        StopActionSchema,
        Type.Any({
          description:
            'An input option that can be set to either START_EVALUATION or SKIP_EVALUATION. START_EVALUATION (the default value), stops the AWS agent from collecting data and begins the results evaluation and the findings generation process. SKIP_EVALUATION cancels the assessment run immediately, after which no findings are generated.',
        }),
      ]),
    ),
  },
  { ref: 'StopAssessmentRunRequest' },
)

export type StopAssessmentRunRequest = Static<typeof StopAssessmentRunRequestSchema>

export const SubscribeToEventRequestSchema = Type.Object(
  {
    resourceArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The ARN of the assessment template that is used during the event for which you want to receive SNS notifications.',
      }),
    ]),
    event: Type.Intersect([
      InspectorEventSchema,
      Type.Any({ description: 'The event for which you want to receive SNS notifications.' }),
    ]),
    topicArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'The ARN of the SNS topic to which the SNS notifications are sent.',
      }),
    ]),
  },
  { ref: 'SubscribeToEventRequest' },
)

export type SubscribeToEventRequest = Static<typeof SubscribeToEventRequestSchema>

export const UnsubscribeFromEventRequestSchema = Type.Object(
  {
    resourceArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The ARN of the assessment template that is used during the event for which you want to stop receiving SNS notifications.',
      }),
    ]),
    event: Type.Intersect([
      InspectorEventSchema,
      Type.Any({
        description: 'The event for which you want to stop receiving SNS notifications.',
      }),
    ]),
    topicArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the SNS topic to which SNS notifications are sent.' }),
    ]),
  },
  { ref: 'UnsubscribeFromEventRequest' },
)

export type UnsubscribeFromEventRequest = Static<typeof UnsubscribeFromEventRequestSchema>

export const UpdateAssessmentTargetRequestSchema = Type.Object(
  {
    assessmentTargetArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the assessment target that you want to update.' }),
    ]),
    assessmentTargetName: Type.Intersect([
      AssessmentTargetNameSchema,
      Type.Any({ description: 'The name of the assessment target that you want to update.' }),
    ]),
    resourceGroupArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The ARN of the resource group that is used to specify the new resource group to associate with the assessment target.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateAssessmentTargetRequest' },
)

export type UpdateAssessmentTargetRequest = Static<typeof UpdateAssessmentTargetRequestSchema>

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
