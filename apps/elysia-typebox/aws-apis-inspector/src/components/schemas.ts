import { t } from 'elysia'

export const FailedItemErrorCodeSchema = t.UnionEnum(
  [
    'INVALID_ARN',
    'DUPLICATE_ARN',
    'ITEM_DOES_NOT_EXIST',
    'ACCESS_DENIED',
    'LIMIT_EXCEEDED',
    'INTERNAL_ERROR',
  ],
  { default: undefined },
)

export const BoolSchema = t.Boolean()

export const FailedItemDetailsSchema = t.Object(
  {
    failureCode: t.Intersect([FailedItemErrorCodeSchema, t.Unknown()]),
    retryable: t.Intersect([BoolSchema, t.Unknown()]),
  },
  { description: 'Includes details about the failed items.' },
)

export const FailedItemsSchema = t.Record(t.String(), FailedItemDetailsSchema)

export const AddAttributesToFindingsResponseSchema = t.Object(
  { failedItems: t.Intersect([FailedItemsSchema, t.Unknown()]) },
  { example: { failedItems: {} } },
)

export const ArnSchema = t.String({ minLength: 1, maxLength: 300 })

export const AddRemoveAttributesFindingArnListSchema = t.Array(ArnSchema, {
  minItems: 1,
  maxItems: 10,
})

export const AttributeKeySchema = t.String({ minLength: 1, maxLength: 128 })

export const AttributeValueSchema = t.String({ minLength: 1, maxLength: 256 })

export const AttributeSchema = t.Object(
  {
    key: t.Intersect([AttributeKeySchema, t.Unknown()]),
    value: t.Optional(t.Intersect([AttributeValueSchema, t.Unknown()])),
  },
  {
    description:
      'This data type is used as a request parameter in the <a>AddAttributesToFindings</a> and <a>CreateAssessmentTemplate</a> actions.',
  },
)

export const UserAttributeListSchema = t.Array(AttributeSchema, { minItems: 0, maxItems: 10 })

export const AddAttributesToFindingsRequestSchema = t.Object(
  {
    findingArns: t.Intersect([AddRemoveAttributesFindingArnListSchema, t.Unknown()]),
    attributes: t.Intersect([UserAttributeListSchema, t.Unknown()]),
  },
  { title: 'AddAttributesToFindingsRequest' },
)

export const InternalExceptionSchema = t.Unknown()

export const InvalidInputExceptionSchema = t.Unknown()

export const AccessDeniedExceptionSchema = t.Unknown()

export const NoSuchEntityExceptionSchema = t.Unknown()

export const ServiceTemporarilyUnavailableExceptionSchema = t.Unknown()

export const CreateAssessmentTargetResponseSchema = t.Object(
  { assessmentTargetArn: t.Intersect([ArnSchema, t.Unknown()]) },
  {
    example: { assessmentTargetArn: 'arn:aws:inspector:us-west-2:123456789012:target/0-nvgVhaxX' },
  },
)

export const AssessmentTargetNameSchema = t.String({ minLength: 1, maxLength: 140 })

export const CreateAssessmentTargetRequestSchema = t.Object(
  {
    assessmentTargetName: t.Intersect([AssessmentTargetNameSchema, t.Unknown()]),
    resourceGroupArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  },
  { title: 'CreateAssessmentTargetRequest' },
)

export const LimitExceededExceptionSchema = t.Unknown()

export const InvalidCrossAccountRoleExceptionSchema = t.Unknown()

export const CreateAssessmentTemplateResponseSchema = t.Object(
  { assessmentTemplateArn: t.Intersect([ArnSchema, t.Unknown()]) },
  {
    example: {
      assessmentTemplateArn:
        'arn:aws:inspector:us-west-2:123456789012:target/0-nvgVhaxX/template/0-it5r2S4T',
    },
  },
)

export const AssessmentTemplateNameSchema = t.String({ minLength: 1, maxLength: 140 })

export const AssessmentRunDurationSchema = t.Integer({ minimum: 180, maximum: 86400 })

export const AssessmentTemplateRulesPackageArnListSchema = t.Array(ArnSchema, {
  minItems: 0,
  maxItems: 50,
})

export const CreateAssessmentTemplateRequestSchema = t.Object(
  {
    assessmentTargetArn: t.Intersect([ArnSchema, t.Unknown()]),
    assessmentTemplateName: t.Intersect([AssessmentTemplateNameSchema, t.Unknown()]),
    durationInSeconds: t.Intersect([AssessmentRunDurationSchema, t.Unknown()]),
    rulesPackageArns: t.Intersect([AssessmentTemplateRulesPackageArnListSchema, t.Unknown()]),
    userAttributesForFindings: t.Optional(t.Intersect([UserAttributeListSchema, t.Unknown()])),
  },
  { title: 'CreateAssessmentTemplateRequest' },
)

export const UUIDSchema = t.String({
  pattern: '[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}',
})

export const CreateExclusionsPreviewResponseSchema = t.Object({
  previewToken: t.Intersect([UUIDSchema, t.Unknown()]),
})

export const CreateExclusionsPreviewRequestSchema = t.Object(
  { assessmentTemplateArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'CreateExclusionsPreviewRequest' },
)

export const PreviewGenerationInProgressExceptionSchema = t.Unknown()

export const CreateResourceGroupResponseSchema = t.Object(
  { resourceGroupArn: t.Intersect([ArnSchema, t.Unknown()]) },
  {
    example: {
      resourceGroupArn: 'arn:aws:inspector:us-west-2:123456789012:resourcegroup/0-AB6DMKnv',
    },
  },
)

export const TagKeySchema = t.String({ minLength: 1, maxLength: 128 })

export const TagValueSchema = t.String({ minLength: 1, maxLength: 256 })

export const ResourceGroupTagSchema = t.Object(
  {
    key: t.Intersect([TagKeySchema, t.Unknown()]),
    value: t.Optional(t.Intersect([TagValueSchema, t.Unknown()])),
  },
  {
    description:
      'This data type is used as one of the elements of the <a>ResourceGroup</a> data type.',
  },
)

export const ResourceGroupTagsSchema = t.Array(ResourceGroupTagSchema, {
  minItems: 1,
  maxItems: 10,
})

export const CreateResourceGroupRequestSchema = t.Object(
  { resourceGroupTags: t.Intersect([ResourceGroupTagsSchema, t.Unknown()]) },
  { title: 'CreateResourceGroupRequest' },
)

export const DeleteAssessmentRunRequestSchema = t.Object(
  { assessmentRunArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DeleteAssessmentRunRequest' },
)

export const AssessmentRunInProgressExceptionSchema = t.Unknown()

export const DeleteAssessmentTargetRequestSchema = t.Object(
  { assessmentTargetArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DeleteAssessmentTargetRequest' },
)

export const DeleteAssessmentTemplateRequestSchema = t.Object(
  { assessmentTemplateArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DeleteAssessmentTemplateRequest' },
)

export const AssessmentRunNameSchema = t.String({ minLength: 1, maxLength: 140 })

export const AssessmentRunStateSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const AssessmentRulesPackageArnListSchema = t.Array(ArnSchema, { minItems: 1, maxItems: 50 })

export const TimestampSchema = t.Date()

export const AssessmentRunStateChangeSchema = t.Object(
  {
    stateChangedAt: t.Intersect([TimestampSchema, t.Unknown()]),
    state: t.Intersect([AssessmentRunStateSchema, t.Unknown()]),
  },
  { description: 'Used as one of the elements of the <a>AssessmentRun</a> data type.' },
)

export const AssessmentRunStateChangeListSchema = t.Array(AssessmentRunStateChangeSchema, {
  minItems: 0,
  maxItems: 50,
})

export const InspectorEventSchema = t.UnionEnum(
  [
    'ASSESSMENT_RUN_STARTED',
    'ASSESSMENT_RUN_COMPLETED',
    'ASSESSMENT_RUN_STATE_CHANGED',
    'FINDING_REPORTED',
    'OTHER',
  ],
  { default: undefined },
)

export const MessageSchema = t.String({ minLength: 0, maxLength: 1000 })

export const AssessmentRunNotificationSnsStatusCodeSchema = t.UnionEnum(
  ['SUCCESS', 'TOPIC_DOES_NOT_EXIST', 'ACCESS_DENIED', 'INTERNAL_ERROR'],
  { default: undefined },
)

export const AssessmentRunNotificationSchema = t.Object(
  {
    date: t.Intersect([TimestampSchema, t.Unknown()]),
    event: t.Intersect([InspectorEventSchema, t.Unknown()]),
    message: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
    error: t.Intersect([BoolSchema, t.Unknown()]),
    snsTopicArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    snsPublishStatusCode: t.Optional(
      t.Intersect([AssessmentRunNotificationSnsStatusCodeSchema, t.Unknown()]),
    ),
  },
  { description: 'Used as one of the elements of the <a>AssessmentRun</a> data type.' },
)

export const AssessmentRunNotificationListSchema = t.Array(AssessmentRunNotificationSchema, {
  minItems: 0,
  maxItems: 50,
})

export const FindingCountSchema = t.Integer({ maximum: 9007199254740991 })

export const AssessmentRunFindingCountsSchema = t.Record(t.String(), FindingCountSchema)

export const AssessmentRunSchema = t.Object(
  {
    arn: t.Intersect([ArnSchema, t.Unknown()]),
    name: t.Intersect([AssessmentRunNameSchema, t.Unknown()]),
    assessmentTemplateArn: t.Intersect([ArnSchema, t.Unknown()]),
    state: t.Intersect([AssessmentRunStateSchema, t.Unknown()]),
    durationInSeconds: t.Intersect([AssessmentRunDurationSchema, t.Unknown()]),
    rulesPackageArns: t.Intersect([AssessmentRulesPackageArnListSchema, t.Unknown()]),
    userAttributesForFindings: t.Intersect([UserAttributeListSchema, t.Unknown()]),
    createdAt: t.Intersect([TimestampSchema, t.Unknown()]),
    startedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    completedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    stateChangedAt: t.Intersect([TimestampSchema, t.Unknown()]),
    dataCollected: t.Intersect([BoolSchema, t.Unknown()]),
    stateChanges: t.Intersect([AssessmentRunStateChangeListSchema, t.Unknown()]),
    notifications: t.Intersect([AssessmentRunNotificationListSchema, t.Unknown()]),
    findingCounts: t.Intersect([AssessmentRunFindingCountsSchema, t.Unknown()]),
  },
  {
    description:
      '<p>A snapshot of an Amazon Inspector assessment run that contains the findings of the assessment run .</p> <p>Used as the response element in the <a>DescribeAssessmentRuns</a> action.</p>',
  },
)

export const AssessmentRunListSchema = t.Array(AssessmentRunSchema, { minItems: 0, maxItems: 10 })

export const DescribeAssessmentRunsResponseSchema = t.Object(
  {
    assessmentRuns: t.Intersect([AssessmentRunListSchema, t.Unknown()]),
    failedItems: t.Intersect([FailedItemsSchema, t.Unknown()]),
  },
  {
    example: {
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
  },
)

export const BatchDescribeArnListSchema = t.Array(ArnSchema, { minItems: 1, maxItems: 10 })

export const DescribeAssessmentRunsRequestSchema = t.Object(
  { assessmentRunArns: t.Intersect([BatchDescribeArnListSchema, t.Unknown()]) },
  { title: 'DescribeAssessmentRunsRequest' },
)

export const AssessmentTargetSchema = t.Object(
  {
    arn: t.Intersect([ArnSchema, t.Unknown()]),
    name: t.Intersect([AssessmentTargetNameSchema, t.Unknown()]),
    resourceGroupArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    createdAt: t.Intersect([TimestampSchema, t.Unknown()]),
    updatedAt: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  {
    description:
      'Contains information about an Amazon Inspector application. This data type is used as the response element in the <a>DescribeAssessmentTargets</a> action.',
  },
)

export const AssessmentTargetListSchema = t.Array(AssessmentTargetSchema, {
  minItems: 0,
  maxItems: 10,
})

export const DescribeAssessmentTargetsResponseSchema = t.Object(
  {
    assessmentTargets: t.Intersect([AssessmentTargetListSchema, t.Unknown()]),
    failedItems: t.Intersect([FailedItemsSchema, t.Unknown()]),
  },
  {
    example: {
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
  },
)

export const DescribeAssessmentTargetsRequestSchema = t.Object(
  { assessmentTargetArns: t.Intersect([BatchDescribeArnListSchema, t.Unknown()]) },
  { title: 'DescribeAssessmentTargetsRequest' },
)

export const ArnCountSchema = t.Integer({ maximum: 9007199254740991 })

export const AssessmentTemplateSchema = t.Object(
  {
    arn: t.Intersect([ArnSchema, t.Unknown()]),
    name: t.Intersect([AssessmentTemplateNameSchema, t.Unknown()]),
    assessmentTargetArn: t.Intersect([ArnSchema, t.Unknown()]),
    durationInSeconds: t.Intersect([AssessmentRunDurationSchema, t.Unknown()]),
    rulesPackageArns: t.Intersect([AssessmentTemplateRulesPackageArnListSchema, t.Unknown()]),
    userAttributesForFindings: t.Intersect([UserAttributeListSchema, t.Unknown()]),
    lastAssessmentRunArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    assessmentRunCount: t.Intersect([ArnCountSchema, t.Unknown()]),
    createdAt: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  {
    description:
      'Contains information about an Amazon Inspector assessment template. This data type is used as the response element in the <a>DescribeAssessmentTemplates</a> action.',
  },
)

export const AssessmentTemplateListSchema = t.Array(AssessmentTemplateSchema, {
  minItems: 0,
  maxItems: 10,
})

export const DescribeAssessmentTemplatesResponseSchema = t.Object(
  {
    assessmentTemplates: t.Intersect([AssessmentTemplateListSchema, t.Unknown()]),
    failedItems: t.Intersect([FailedItemsSchema, t.Unknown()]),
  },
  {
    example: {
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
  },
)

export const DescribeAssessmentTemplatesRequestSchema = t.Object(
  { assessmentTemplateArns: BatchDescribeArnListSchema },
  { title: 'DescribeAssessmentTemplatesRequest' },
)

export const DescribeCrossAccountAccessRoleResponseSchema = t.Object(
  {
    roleArn: t.Intersect([ArnSchema, t.Unknown()]),
    valid: t.Intersect([BoolSchema, t.Unknown()]),
    registeredAt: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  {
    example: {
      registeredAt: '1458069182.826',
      roleArn: 'arn:aws:iam::123456789012:role/inspector',
      valid: true,
    },
  },
)

export const TextSchema = t.String({ minLength: 0, maxLength: 20000 })

export const ScopeTypeSchema = t.UnionEnum(['INSTANCE_ID', 'RULES_PACKAGE_ARN'], {
  default: undefined,
})

export const ScopeValueSchema = t.String()

export const ScopeSchema = t.Object(
  {
    key: t.Optional(t.Intersect([ScopeTypeSchema, t.Unknown()])),
    value: t.Optional(t.Intersect([ScopeValueSchema, t.Unknown()])),
  },
  {
    description: 'This data type contains key-value pairs that identify various Amazon resources.',
  },
)

export const ScopeListSchema = t.Array(ScopeSchema, { minItems: 1 })

export const AttributeListSchema = t.Array(AttributeSchema, { minItems: 0, maxItems: 50 })

export const ExclusionSchema = t.Object(
  {
    arn: t.Intersect([ArnSchema, t.Unknown()]),
    title: t.Intersect([TextSchema, t.Unknown()]),
    description: t.Intersect([TextSchema, t.Unknown()]),
    recommendation: t.Intersect([TextSchema, t.Unknown()]),
    scopes: t.Intersect([ScopeListSchema, t.Unknown()]),
    attributes: t.Optional(t.Intersect([AttributeListSchema, t.Unknown()])),
  },
  { description: 'Contains information about what was excluded from an assessment run.' },
)

export const ExclusionMapSchema = t.Record(t.String(), ExclusionSchema, {
  minProperties: 1,
  maxProperties: 100,
})

export const DescribeExclusionsResponseSchema = t.Object({
  exclusions: t.Intersect([ExclusionMapSchema, t.Unknown()]),
  failedItems: t.Intersect([FailedItemsSchema, t.Unknown()]),
})

export const BatchDescribeExclusionsArnListSchema = t.Array(ArnSchema, {
  minItems: 1,
  maxItems: 100,
})

export const LocaleSchema = t.Literal('EN_US')

export const DescribeExclusionsRequestSchema = t.Object(
  {
    exclusionArns: t.Intersect([BatchDescribeExclusionsArnListSchema, t.Unknown()]),
    locale: t.Optional(t.Intersect([LocaleSchema, t.Unknown()])),
  },
  { title: 'DescribeExclusionsRequest' },
)

export const NumericVersionSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const ServiceNameSchema = t.String({ minLength: 0, maxLength: 128 })

export const InspectorServiceAttributesSchema = t.Object(
  {
    schemaVersion: t.Intersect([NumericVersionSchema, t.Unknown()]),
    assessmentRunArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    rulesPackageArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  },
  { description: 'This data type is used in the <a>Finding</a> data type.' },
)

export const AssetTypeSchema = t.Literal('ec2-instance')

export const AgentIdSchema = t.String({ minLength: 1, maxLength: 128 })

export const AutoScalingGroupSchema = t.String({ minLength: 1, maxLength: 256 })

export const AmiIdSchema = t.String({ minLength: 0, maxLength: 256 })

export const HostnameSchema = t.String({ minLength: 0, maxLength: 256 })

export const Ipv4AddressSchema = t.String({ minLength: 7, maxLength: 15 })

export const Ipv4AddressListSchema = t.Array(Ipv4AddressSchema, { minItems: 0, maxItems: 50 })

export const TagSchema = t.Object(
  {
    key: t.Intersect([TagKeySchema, t.Unknown()]),
    value: t.Optional(t.Intersect([TagValueSchema, t.Unknown()])),
  },
  {
    description:
      'A key and value pair. This data type is used as a request parameter in the <a>SetTagsForResource</a> action and a response element in the <a>ListTagsForResource</a> action.',
  },
)

export const TagsSchema = t.Array(TagSchema)

export const PrivateIpSchema = t.Object(
  {
    privateDnsName: t.Optional(t.Intersect([TextSchema, t.Unknown()])),
    privateIpAddress: t.Optional(t.Intersect([TextSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about a private IP address associated with a network interface. This data type is used as a response element in the <a>DescribeFindings</a> action.',
  },
)

export const PrivateIpAddressesSchema = t.Array(PrivateIpSchema)

export const Ipv6AddressesSchema = t.Array(TextSchema)

export const SecurityGroupSchema = t.Object(
  {
    groupName: t.Optional(t.Intersect([TextSchema, t.Unknown()])),
    groupId: t.Optional(t.Intersect([TextSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about a security group associated with a network interface. This data type is used as one of the elements of the <a>NetworkInterface</a> data type.',
  },
)

export const SecurityGroupsSchema = t.Array(SecurityGroupSchema)

export const NetworkInterfaceSchema = t.Object(
  {
    networkInterfaceId: t.Optional(t.Intersect([TextSchema, t.Unknown()])),
    subnetId: t.Optional(t.Intersect([TextSchema, t.Unknown()])),
    vpcId: t.Optional(t.Intersect([TextSchema, t.Unknown()])),
    privateDnsName: t.Optional(t.Intersect([TextSchema, t.Unknown()])),
    privateIpAddress: t.Optional(t.Intersect([TextSchema, t.Unknown()])),
    privateIpAddresses: t.Optional(t.Intersect([PrivateIpAddressesSchema, t.Unknown()])),
    publicDnsName: t.Optional(t.Intersect([TextSchema, t.Unknown()])),
    publicIp: t.Optional(t.Intersect([TextSchema, t.Unknown()])),
    ipv6Addresses: t.Optional(t.Intersect([Ipv6AddressesSchema, t.Unknown()])),
    securityGroups: t.Optional(t.Intersect([SecurityGroupsSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about the network interfaces interacting with an EC2 instance. This data type is used as one of the elements of the <a>AssetAttributes</a> data type.',
  },
)

export const NetworkInterfacesSchema = t.Array(NetworkInterfaceSchema)

export const AssetAttributesSchema = t.Object(
  {
    schemaVersion: t.Intersect([NumericVersionSchema, t.Unknown()]),
    agentId: t.Optional(t.Intersect([AgentIdSchema, t.Unknown()])),
    autoScalingGroup: t.Optional(t.Intersect([AutoScalingGroupSchema, t.Unknown()])),
    amiId: t.Optional(t.Intersect([AmiIdSchema, t.Unknown()])),
    hostname: t.Optional(t.Intersect([HostnameSchema, t.Unknown()])),
    ipv4Addresses: t.Optional(t.Intersect([Ipv4AddressListSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    networkInterfaces: t.Optional(t.Intersect([NetworkInterfacesSchema, t.Unknown()])),
  },
  { description: 'A collection of attributes of the host from which the finding is generated.' },
)

export const FindingIdSchema = t.String({ minLength: 0, maxLength: 128 })

export const SeveritySchema = t.UnionEnum(['Low', 'Medium', 'High', 'Informational', 'Undefined'], {
  default: undefined,
})

export const NumericSeveritySchema = t.Number({ format: 'double', minimum: 0, maximum: 10 })

export const IocConfidenceSchema = t.Integer({ minimum: 0, maximum: 10 })

export const FindingSchema = t.Object(
  {
    arn: t.Intersect([ArnSchema, t.Unknown()]),
    schemaVersion: t.Optional(t.Intersect([NumericVersionSchema, t.Unknown()])),
    service: t.Optional(t.Intersect([ServiceNameSchema, t.Unknown()])),
    serviceAttributes: t.Optional(t.Intersect([InspectorServiceAttributesSchema, t.Unknown()])),
    assetType: t.Optional(t.Intersect([AssetTypeSchema, t.Unknown()])),
    assetAttributes: t.Optional(t.Intersect([AssetAttributesSchema, t.Unknown()])),
    id: t.Optional(t.Intersect([FindingIdSchema, t.Unknown()])),
    title: t.Optional(t.Intersect([TextSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([TextSchema, t.Unknown()])),
    recommendation: t.Optional(t.Intersect([TextSchema, t.Unknown()])),
    severity: t.Optional(t.Intersect([SeveritySchema, t.Unknown()])),
    numericSeverity: t.Optional(t.Intersect([NumericSeveritySchema, t.Unknown()])),
    confidence: t.Optional(t.Intersect([IocConfidenceSchema, t.Unknown()])),
    indicatorOfCompromise: t.Optional(t.Intersect([BoolSchema, t.Unknown()])),
    attributes: t.Intersect([AttributeListSchema, t.Unknown()]),
    userAttributes: t.Intersect([UserAttributeListSchema, t.Unknown()]),
    createdAt: t.Intersect([TimestampSchema, t.Unknown()]),
    updatedAt: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  {
    description:
      'Contains information about an Amazon Inspector finding. This data type is used as the response element in the <a>DescribeFindings</a> action.',
  },
)

export const FindingListSchema = t.Array(FindingSchema, { minItems: 0, maxItems: 100 })

export const DescribeFindingsResponseSchema = t.Object(
  {
    findings: t.Intersect([FindingListSchema, t.Unknown()]),
    failedItems: t.Intersect([FailedItemsSchema, t.Unknown()]),
  },
  {
    example: {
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
  },
)

export const DescribeFindingsRequestSchema = t.Object(
  {
    findingArns: t.Intersect([BatchDescribeArnListSchema, t.Unknown()]),
    locale: t.Optional(t.Intersect([LocaleSchema, t.Unknown()])),
  },
  { title: 'DescribeFindingsRequest' },
)

export const ResourceGroupSchema = t.Object(
  {
    arn: t.Intersect([ArnSchema, t.Unknown()]),
    tags: t.Intersect([ResourceGroupTagsSchema, t.Unknown()]),
    createdAt: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  {
    description:
      'Contains information about a resource group. The resource group defines a set of tags that, when queried, identify the AWS resources that make up the assessment target. This data type is used as the response element in the <a>DescribeResourceGroups</a> action.',
  },
)

export const ResourceGroupListSchema = t.Array(ResourceGroupSchema, { minItems: 0, maxItems: 10 })

export const DescribeResourceGroupsResponseSchema = t.Object(
  {
    resourceGroups: t.Intersect([ResourceGroupListSchema, t.Unknown()]),
    failedItems: t.Intersect([FailedItemsSchema, t.Unknown()]),
  },
  {
    example: {
      failedItems: {},
      resourceGroups: [
        {
          arn: 'arn:aws:inspector:us-west-2:123456789012:resourcegroup/0-PyGXopAI',
          createdAt: '1458074191.098',
          tags: [{ key: 'Name', value: 'example' }],
        },
      ],
    },
  },
)

export const DescribeResourceGroupsRequestSchema = t.Object(
  { resourceGroupArns: t.Intersect([BatchDescribeArnListSchema, t.Unknown()]) },
  { title: 'DescribeResourceGroupsRequest' },
)

export const RulesPackageNameSchema = t.String({ minLength: 0, maxLength: 1000 })

export const VersionSchema = t.String({ minLength: 0, maxLength: 1000 })

export const ProviderNameSchema = t.String({ minLength: 0, maxLength: 1000 })

export const RulesPackageSchema = t.Object(
  {
    arn: t.Intersect([ArnSchema, t.Unknown()]),
    name: t.Intersect([RulesPackageNameSchema, t.Unknown()]),
    version: t.Intersect([VersionSchema, t.Unknown()]),
    provider: t.Intersect([ProviderNameSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([TextSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about an Amazon Inspector rules package. This data type is used as the response element in the <a>DescribeRulesPackages</a> action.',
  },
)

export const RulesPackageListSchema = t.Array(RulesPackageSchema, { minItems: 0, maxItems: 10 })

export const DescribeRulesPackagesResponseSchema = t.Object(
  {
    rulesPackages: t.Intersect([RulesPackageListSchema, t.Unknown()]),
    failedItems: t.Intersect([FailedItemsSchema, t.Unknown()]),
  },
  {
    example: {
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
  },
)

export const DescribeRulesPackagesRequestSchema = t.Object(
  {
    rulesPackageArns: t.Intersect([BatchDescribeArnListSchema, t.Unknown()]),
    locale: t.Optional(t.Intersect([LocaleSchema, t.Unknown()])),
  },
  { title: 'DescribeRulesPackagesRequest' },
)

export const ReportStatusSchema = t.UnionEnum(['WORK_IN_PROGRESS', 'FAILED', 'COMPLETED'], {
  default: undefined,
})

export const UrlSchema = t.String({ maxLength: 2048 })

export const GetAssessmentReportResponseSchema = t.Object({
  status: t.Intersect([ReportStatusSchema, t.Unknown()]),
  url: t.Optional(t.Intersect([UrlSchema, t.Unknown()])),
})

export const ReportFileFormatSchema = t.UnionEnum(['HTML', 'PDF'], { default: undefined })

export const ReportTypeSchema = t.UnionEnum(['FINDING', 'FULL'], { default: undefined })

export const GetAssessmentReportRequestSchema = t.Object(
  {
    assessmentRunArn: t.Intersect([ArnSchema, t.Unknown()]),
    reportFileFormat: t.Intersect([ReportFileFormatSchema, t.Unknown()]),
    reportType: t.Intersect([ReportTypeSchema, t.Unknown()]),
  },
  { title: 'GetAssessmentReportRequest' },
)

export const UnsupportedFeatureExceptionSchema = t.Unknown()

export const PreviewStatusSchema = t.UnionEnum(['WORK_IN_PROGRESS', 'COMPLETED'], {
  default: undefined,
})

export const ExclusionPreviewSchema = t.Object(
  {
    title: t.Intersect([TextSchema, t.Unknown()]),
    description: t.Intersect([TextSchema, t.Unknown()]),
    recommendation: t.Intersect([TextSchema, t.Unknown()]),
    scopes: t.Intersect([ScopeListSchema, t.Unknown()]),
    attributes: t.Optional(t.Intersect([AttributeListSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about what is excluded from an assessment run given the current state of the assessment template.',
  },
)

export const ExclusionPreviewListSchema = t.Array(ExclusionPreviewSchema, {
  minItems: 0,
  maxItems: 100,
})

export const PaginationTokenSchema = t.String({ minLength: 1, maxLength: 300 })

export const GetExclusionsPreviewResponseSchema = t.Object({
  previewStatus: t.Intersect([PreviewStatusSchema, t.Unknown()]),
  exclusionPreviews: t.Optional(t.Intersect([ExclusionPreviewListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ListMaxResultsSchema = t.Integer({ maximum: 9007199254740991 })

export const GetExclusionsPreviewRequestSchema = t.Object(
  {
    assessmentTemplateArn: t.Intersect([ArnSchema, t.Unknown()]),
    previewToken: t.Intersect([UUIDSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([ListMaxResultsSchema, t.Unknown()])),
    locale: t.Optional(t.Intersect([LocaleSchema, t.Unknown()])),
  },
  { title: 'GetExclusionsPreviewRequest' },
)

export const MessageTypeSchema = t.String({ minLength: 1, maxLength: 300 })

export const LongSchema = t.Integer({ maximum: 9007199254740991 })

export const TelemetryMetadataSchema = t.Object(
  {
    messageType: t.Intersect([MessageTypeSchema, t.Unknown()]),
    count: t.Intersect([LongSchema, t.Unknown()]),
    dataSize: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  {
    description:
      'The metadata about the Amazon Inspector application data metrics collected by the agent. This data type is used as the response element in the <a>GetTelemetryMetadata</a> action.',
  },
)

export const TelemetryMetadataListSchema = t.Array(TelemetryMetadataSchema, {
  minItems: 0,
  maxItems: 5000,
})

export const GetTelemetryMetadataResponseSchema = t.Object(
  { telemetryMetadata: t.Intersect([TelemetryMetadataListSchema, t.Unknown()]) },
  {
    example: {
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
  },
)

export const GetTelemetryMetadataRequestSchema = t.Object(
  { assessmentRunArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'GetTelemetryMetadataRequest' },
)

export const AgentHealthSchema = t.UnionEnum(['HEALTHY', 'UNHEALTHY', 'UNKNOWN'], {
  default: undefined,
})

export const AgentHealthCodeSchema = t.UnionEnum(
  ['IDLE', 'RUNNING', 'SHUTDOWN', 'UNHEALTHY', 'THROTTLED', 'UNKNOWN'],
  { default: undefined },
)

export const AssessmentRunAgentSchema = t.Object(
  {
    agentId: t.Intersect([AgentIdSchema, t.Unknown()]),
    assessmentRunArn: t.Intersect([ArnSchema, t.Unknown()]),
    agentHealth: t.Intersect([AgentHealthSchema, t.Unknown()]),
    agentHealthCode: t.Intersect([AgentHealthCodeSchema, t.Unknown()]),
    agentHealthDetails: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
    autoScalingGroup: t.Optional(t.Intersect([AutoScalingGroupSchema, t.Unknown()])),
    telemetryMetadata: t.Intersect([TelemetryMetadataListSchema, t.Unknown()]),
  },
  {
    description:
      'Contains information about an Amazon Inspector agent. This data type is used as a response element in the <a>ListAssessmentRunAgents</a> action.',
  },
)

export const AssessmentRunAgentListSchema = t.Array(AssessmentRunAgentSchema, {
  minItems: 0,
  maxItems: 500,
})

export const ListAssessmentRunAgentsResponseSchema = t.Object(
  {
    assessmentRunAgents: t.Intersect([AssessmentRunAgentListSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  {
    example: {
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
  },
)

export const AgentHealthListSchema = t.Array(AgentHealthSchema, { minItems: 0, maxItems: 10 })

export const AgentHealthCodeListSchema = t.Array(AgentHealthCodeSchema, {
  minItems: 0,
  maxItems: 10,
})

export const AgentFilterSchema = t.Object(
  {
    agentHealths: t.Intersect([AgentHealthListSchema, t.Unknown()]),
    agentHealthCodes: t.Intersect([AgentHealthCodeListSchema, t.Unknown()]),
  },
  {
    description:
      'Contains information about an Amazon Inspector agent. This data type is used as a request parameter in the <a>ListAssessmentRunAgents</a> action.',
  },
)

export const ListAssessmentRunAgentsRequestSchema = t.Object(
  {
    assessmentRunArn: t.Intersect([ArnSchema, t.Unknown()]),
    filter: t.Optional(t.Intersect([AgentFilterSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([ListMaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListAssessmentRunAgentsRequest' },
)

export const ListReturnedArnListSchema = t.Array(ArnSchema, { minItems: 0, maxItems: 100 })

export const ListAssessmentRunsResponseSchema = t.Object(
  {
    assessmentRunArns: t.Intersect([ListReturnedArnListSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  {
    example: {
      assessmentRunArns: [
        'arn:aws:inspector:us-west-2:123456789012:target/0-0kFIPusq/template/0-4r1V2mAw/run/0-MKkpXXPE',
        'arn:aws:inspector:us-west-2:123456789012:target/0-0kFIPusq/template/0-4r1V2mAw/run/0-v5D6fI3v',
      ],
      nextToken: '1',
    },
  },
)

export const ListParentArnListSchema = t.Array(ArnSchema, { minItems: 0, maxItems: 50 })

export const NamePatternSchema = t.String({ minLength: 1, maxLength: 140 })

export const AssessmentRunStateListSchema = t.Array(AssessmentRunStateSchema, {
  minItems: 0,
  maxItems: 50,
})

export const DurationRangeSchema = t.Object(
  {
    minSeconds: t.Optional(t.Intersect([AssessmentRunDurationSchema, t.Unknown()])),
    maxSeconds: t.Optional(t.Intersect([AssessmentRunDurationSchema, t.Unknown()])),
  },
  { description: 'This data type is used in the <a>AssessmentTemplateFilter</a> data type.' },
)

export const FilterRulesPackageArnListSchema = t.Array(ArnSchema, { minItems: 0, maxItems: 50 })

export const TimestampRangeSchema = t.Object(
  {
    beginDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    endDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'This data type is used in the <a>AssessmentRunFilter</a> data type.' },
)

export const AssessmentRunFilterSchema = t.Object(
  {
    namePattern: t.Optional(t.Intersect([NamePatternSchema, t.Unknown()])),
    states: t.Optional(t.Intersect([AssessmentRunStateListSchema, t.Unknown()])),
    durationRange: t.Optional(t.Intersect([DurationRangeSchema, t.Unknown()])),
    rulesPackageArns: t.Optional(t.Intersect([FilterRulesPackageArnListSchema, t.Unknown()])),
    startTimeRange: t.Optional(t.Intersect([TimestampRangeSchema, t.Unknown()])),
    completionTimeRange: t.Optional(t.Intersect([TimestampRangeSchema, t.Unknown()])),
    stateChangeTimeRange: t.Optional(t.Intersect([TimestampRangeSchema, t.Unknown()])),
  },
  { description: 'Used as the request parameter in the <a>ListAssessmentRuns</a> action.' },
)

export const ListAssessmentRunsRequestSchema = t.Object(
  {
    assessmentTemplateArns: t.Optional(t.Intersect([ListParentArnListSchema, t.Unknown()])),
    filter: t.Optional(t.Intersect([AssessmentRunFilterSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([ListMaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListAssessmentRunsRequest' },
)

export const ListAssessmentTargetsResponseSchema = t.Object(
  {
    assessmentTargetArns: t.Intersect([ListReturnedArnListSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  {
    example: {
      assessmentTargetArns: ['arn:aws:inspector:us-west-2:123456789012:target/0-0kFIPusq'],
      nextToken: '1',
    },
  },
)

export const AssessmentTargetFilterSchema = t.Object(
  { assessmentTargetNamePattern: t.Optional(t.Intersect([NamePatternSchema, t.Unknown()])) },
  { description: 'Used as the request parameter in the <a>ListAssessmentTargets</a> action.' },
)

export const ListAssessmentTargetsRequestSchema = t.Object(
  {
    filter: t.Optional(t.Intersect([AssessmentTargetFilterSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([ListMaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListAssessmentTargetsRequest' },
)

export const ListAssessmentTemplatesResponseSchema = t.Object(
  {
    assessmentTemplateArns: t.Intersect([ListReturnedArnListSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  {
    example: {
      assessmentTemplateArns: [
        'arn:aws:inspector:us-west-2:123456789012:target/0-0kFIPusq/template/0-4r1V2mAw',
        'arn:aws:inspector:us-west-2:123456789012:target/0-0kFIPusq/template/0-Uza6ihLh',
      ],
      nextToken: '1',
    },
  },
)

export const AssessmentTemplateFilterSchema = t.Object(
  {
    namePattern: t.Optional(t.Intersect([NamePatternSchema, t.Unknown()])),
    durationRange: t.Optional(t.Intersect([DurationRangeSchema, t.Unknown()])),
    rulesPackageArns: t.Optional(t.Intersect([FilterRulesPackageArnListSchema, t.Unknown()])),
  },
  { description: 'Used as the request parameter in the <a>ListAssessmentTemplates</a> action.' },
)

export const ListAssessmentTemplatesRequestSchema = t.Object(
  {
    assessmentTargetArns: t.Optional(t.Intersect([ListParentArnListSchema, t.Unknown()])),
    filter: t.Optional(t.Intersect([AssessmentTemplateFilterSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([ListMaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListAssessmentTemplatesRequest' },
)

export const EventSubscriptionSchema = t.Object(
  {
    event: t.Intersect([InspectorEventSchema, t.Unknown()]),
    subscribedAt: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  { description: 'This data type is used in the <a>Subscription</a> data type.' },
)

export const EventSubscriptionListSchema = t.Array(EventSubscriptionSchema, {
  minItems: 1,
  maxItems: 50,
})

export const SubscriptionSchema = t.Object(
  {
    resourceArn: t.Intersect([ArnSchema, t.Unknown()]),
    topicArn: t.Intersect([ArnSchema, t.Unknown()]),
    eventSubscriptions: t.Intersect([EventSubscriptionListSchema, t.Unknown()]),
  },
  {
    description:
      'This data type is used as a response element in the <a>ListEventSubscriptions</a> action.',
  },
)

export const SubscriptionListSchema = t.Array(SubscriptionSchema, { minItems: 0, maxItems: 50 })

export const ListEventSubscriptionsResponseSchema = t.Object(
  {
    subscriptions: t.Intersect([SubscriptionListSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  {
    example: {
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
  },
)

export const ListEventSubscriptionsMaxResultsSchema = t.Integer({ maximum: 9007199254740991 })

export const ListEventSubscriptionsRequestSchema = t.Object(
  {
    resourceArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([ListEventSubscriptionsMaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListEventSubscriptionsRequest' },
)

export const ListExclusionsResponseSchema = t.Object({
  exclusionArns: t.Intersect([ListReturnedArnListSchema, t.Unknown()]),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ListExclusionsRequestSchema = t.Object(
  {
    assessmentRunArn: t.Intersect([ArnSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([ListMaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListExclusionsRequest' },
)

export const ListFindingsResponseSchema = t.Object(
  {
    findingArns: t.Intersect([ListReturnedArnListSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  {
    example: {
      findingArns: [
        'arn:aws:inspector:us-west-2:123456789012:target/0-0kFIPusq/template/0-4r1V2mAw/run/0-MKkpXXPE/finding/0-HwPnsDm4',
        'arn:aws:inspector:us-west-2:123456789012:target/0-0kFIPusq/template/0-4r1V2mAw/run/0-v5D6fI3v/finding/0-tyvmqBLy',
      ],
      nextToken: '1',
    },
  },
)

export const AgentIdListSchema = t.Array(AgentIdSchema, { minItems: 0, maxItems: 99 })

export const AutoScalingGroupListSchema = t.Array(AutoScalingGroupSchema, {
  minItems: 0,
  maxItems: 20,
})

export const RuleNameSchema = t.String({ maxLength: 1000 })

export const RuleNameListSchema = t.Array(RuleNameSchema, { minItems: 0, maxItems: 50 })

export const SeverityListSchema = t.Array(SeveritySchema, { minItems: 0, maxItems: 50 })

export const FindingFilterSchema = t.Object(
  {
    agentIds: t.Optional(t.Intersect([AgentIdListSchema, t.Unknown()])),
    autoScalingGroups: t.Optional(t.Intersect([AutoScalingGroupListSchema, t.Unknown()])),
    ruleNames: t.Optional(t.Intersect([RuleNameListSchema, t.Unknown()])),
    severities: t.Optional(t.Intersect([SeverityListSchema, t.Unknown()])),
    rulesPackageArns: t.Optional(t.Intersect([FilterRulesPackageArnListSchema, t.Unknown()])),
    attributes: t.Optional(t.Intersect([AttributeListSchema, t.Unknown()])),
    userAttributes: t.Optional(t.Intersect([AttributeListSchema, t.Unknown()])),
    creationTimeRange: t.Optional(t.Intersect([TimestampRangeSchema, t.Unknown()])),
  },
  {
    description: 'This data type is used as a request parameter in the <a>ListFindings</a> action.',
  },
)

export const ListFindingsRequestSchema = t.Object(
  {
    assessmentRunArns: t.Optional(t.Intersect([ListParentArnListSchema, t.Unknown()])),
    filter: t.Optional(t.Intersect([FindingFilterSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([ListMaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListFindingsRequest' },
)

export const ListRulesPackagesResponseSchema = t.Object(
  {
    rulesPackageArns: t.Intersect([ListReturnedArnListSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  {
    example: {
      nextToken: '1',
      rulesPackageArns: [
        'arn:aws:inspector:us-west-2:758058086616:rulespackage/0-9hgA516p',
        'arn:aws:inspector:us-west-2:758058086616:rulespackage/0-H5hpSawc',
        'arn:aws:inspector:us-west-2:758058086616:rulespackage/0-JJOtZiqQ',
        'arn:aws:inspector:us-west-2:758058086616:rulespackage/0-vg5GGHSD',
      ],
    },
  },
)

export const ListRulesPackagesRequestSchema = t.Object(
  {
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([ListMaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListRulesPackagesRequest' },
)

export const TagListSchema = t.Array(TagSchema, { minItems: 0, maxItems: 10 })

export const ListTagsForResourceResponseSchema = t.Object(
  { tags: t.Intersect([TagListSchema, t.Unknown()]) },
  { example: { tags: [{ key: 'Name', value: 'Example' }] } },
)

export const ListTagsForResourceRequestSchema = t.Object(
  { resourceArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'ListTagsForResourceRequest' },
)

export const AgentVersionSchema = t.String({ minLength: 1, maxLength: 128 })

export const OperatingSystemSchema = t.String({ minLength: 1, maxLength: 256 })

export const KernelVersionSchema = t.String({ minLength: 1, maxLength: 128 })

export const AgentPreviewSchema = t.Object(
  {
    hostname: t.Optional(t.Intersect([HostnameSchema, t.Unknown()])),
    agentId: t.Intersect([AgentIdSchema, t.Unknown()]),
    autoScalingGroup: t.Optional(t.Intersect([AutoScalingGroupSchema, t.Unknown()])),
    agentHealth: t.Optional(t.Intersect([AgentHealthSchema, t.Unknown()])),
    agentVersion: t.Optional(t.Intersect([AgentVersionSchema, t.Unknown()])),
    operatingSystem: t.Optional(t.Intersect([OperatingSystemSchema, t.Unknown()])),
    kernelVersion: t.Optional(t.Intersect([KernelVersionSchema, t.Unknown()])),
    ipv4Address: t.Optional(t.Intersect([Ipv4AddressSchema, t.Unknown()])),
  },
  { description: 'Used as a response element in the <a>PreviewAgents</a> action.' },
)

export const AgentPreviewListSchema = t.Array(AgentPreviewSchema, { minItems: 0, maxItems: 100 })

export const PreviewAgentsResponseSchema = t.Object(
  {
    agentPreviews: t.Intersect([AgentPreviewListSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { example: { agentPreviews: [{ agentId: 'i-49113b93' }], nextToken: '1' } },
)

export const PreviewAgentsMaxResultsSchema = t.Integer({ maximum: 9007199254740991 })

export const PreviewAgentsRequestSchema = t.Object(
  {
    previewAgentsArn: t.Intersect([ArnSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([PreviewAgentsMaxResultsSchema, t.Unknown()])),
  },
  { title: 'PreviewAgentsRequest' },
)

export const RegisterCrossAccountAccessRoleRequestSchema = t.Object(
  { roleArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'RegisterCrossAccountAccessRoleRequest' },
)

export const RemoveAttributesFromFindingsResponseSchema = t.Object(
  { failedItems: t.Intersect([FailedItemsSchema, t.Unknown()]) },
  { example: { failedItems: {} } },
)

export const UserAttributeKeyListSchema = t.Array(AttributeKeySchema, { minItems: 0, maxItems: 10 })

export const RemoveAttributesFromFindingsRequestSchema = t.Object(
  {
    findingArns: t.Intersect([AddRemoveAttributesFindingArnListSchema, t.Unknown()]),
    attributeKeys: t.Intersect([UserAttributeKeyListSchema, t.Unknown()]),
  },
  { title: 'RemoveAttributesFromFindingsRequest' },
)

export const SetTagsForResourceRequestSchema = t.Object(
  {
    resourceArn: t.Intersect([ArnSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'SetTagsForResourceRequest' },
)

export const StartAssessmentRunResponseSchema = t.Object(
  { assessmentRunArn: t.Intersect([ArnSchema, t.Unknown()]) },
  {
    example: {
      assessmentRunArn:
        'arn:aws:inspector:us-west-2:123456789012:target/0-nvgVhaxX/template/0-it5r2S4T/run/0-jOoroxyY',
    },
  },
)

export const StartAssessmentRunRequestSchema = t.Object(
  {
    assessmentTemplateArn: t.Intersect([ArnSchema, t.Unknown()]),
    assessmentRunName: t.Optional(t.Intersect([AssessmentRunNameSchema, t.Unknown()])),
  },
  { title: 'StartAssessmentRunRequest' },
)

export const AgentsAlreadyRunningAssessmentExceptionSchema = t.Unknown()

export const StopActionSchema = t.UnionEnum(['START_EVALUATION', 'SKIP_EVALUATION'], {
  default: undefined,
})

export const StopAssessmentRunRequestSchema = t.Object(
  {
    assessmentRunArn: t.Intersect([ArnSchema, t.Unknown()]),
    stopAction: t.Optional(t.Intersect([StopActionSchema, t.Unknown()])),
  },
  { title: 'StopAssessmentRunRequest' },
)

export const SubscribeToEventRequestSchema = t.Object(
  {
    resourceArn: t.Intersect([ArnSchema, t.Unknown()]),
    event: t.Intersect([InspectorEventSchema, t.Unknown()]),
    topicArn: t.Intersect([ArnSchema, t.Unknown()]),
  },
  { title: 'SubscribeToEventRequest' },
)

export const UnsubscribeFromEventRequestSchema = t.Object(
  {
    resourceArn: t.Intersect([ArnSchema, t.Unknown()]),
    event: t.Intersect([InspectorEventSchema, t.Unknown()]),
    topicArn: t.Intersect([ArnSchema, t.Unknown()]),
  },
  { title: 'UnsubscribeFromEventRequest' },
)

export const UpdateAssessmentTargetRequestSchema = t.Object(
  {
    assessmentTargetArn: t.Intersect([ArnSchema, t.Unknown()]),
    assessmentTargetName: t.Intersect([AssessmentTargetNameSchema, t.Unknown()]),
    resourceGroupArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  },
  { title: 'UpdateAssessmentTargetRequest' },
)
