import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AcceptAdministratorInvitationResponseSchema = type({})

export type AcceptAdministratorInvitationResponse =
  typeof AcceptAdministratorInvitationResponseSchema.infer

export const InternalExceptionSchema = type('unknown')

export type InternalException = typeof InternalExceptionSchema.infer

export const InvalidInputExceptionSchema = type('unknown')

export type InvalidInputException = typeof InvalidInputExceptionSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const InvalidAccessExceptionSchema = type('unknown')

export type InvalidAccessException = typeof InvalidAccessExceptionSchema.infer

export const AcceptInvitationResponseSchema = type({})

export type AcceptInvitationResponse = typeof AcceptInvitationResponseSchema.infer

export const NonEmptyStringSchema = type('string').and(/.*\S.*/)

export type NonEmptyString = typeof NonEmptyStringSchema.infer

export const StandardsInputParameterMapSchema = type({ '[string]': NonEmptyStringSchema })

export type StandardsInputParameterMap = typeof StandardsInputParameterMapSchema.infer

export const StandardsStatusSchema = type(
  "'PENDING' | 'READY' | 'FAILED' | 'DELETING' | 'INCOMPLETE'",
)

export type StandardsStatus = typeof StandardsStatusSchema.infer

export const StatusReasonCodeSchema = type(
  "'NO_AVAILABLE_CONFIGURATION_RECORDER' | 'INTERNAL_ERROR'",
)

export type StatusReasonCode = typeof StatusReasonCodeSchema.infer

export const StandardsStatusReasonSchema = type({
  StatusReasonCode: type(StatusReasonCodeSchema).and(
    type('unknown').describe(
      'The reason code that represents the reason for the current status of a standard subscription.',
    ),
  ),
}).describe('The reason for the current status of a standard subscription.')

export type StandardsStatusReason = typeof StandardsStatusReasonSchema.infer

export const StandardsSubscriptionSchema = type({
  StandardsSubscriptionArn: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The ARN of a resource that represents your subscription to a supported standard.',
    ),
  ),
  StandardsArn: type(NonEmptyStringSchema).and(type('unknown').describe('The ARN of a standard.')),
  StandardsInput: type(StandardsInputParameterMapSchema).and(
    type('unknown').describe('A key-value pair of input for the standard.'),
  ),
  StandardsStatus: type(StandardsStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the standard subscription.</p> <p>The status values are as follows:</p> <ul> <li> <p> <code>PENDING</code> - Standard is in the process of being enabled.</p> </li> <li> <p> <code>READY</code> - Standard is enabled.</p> </li> <li> <p> <code>INCOMPLETE</code> - Standard could not be enabled completely. Some controls may not be available.</p> </li> <li> <p> <code>DELETING</code> - Standard is in the process of being disabled.</p> </li> <li> <p> <code>FAILED</code> - Standard could not be disabled.</p> </li> </ul>',
    ),
  ),
  'StandardsStatusReason?': type(StandardsStatusReasonSchema).and(
    type('unknown').describe('The reason for the current status.'),
  ),
}).describe('A resource that represents your subscription to a supported standard.')

export type StandardsSubscription = typeof StandardsSubscriptionSchema.infer

export const StandardsSubscriptionsSchema = type(StandardsSubscriptionSchema).array()

export type StandardsSubscriptions = typeof StandardsSubscriptionsSchema.infer

export const BatchDisableStandardsResponseSchema = type({
  'StandardsSubscriptions?': type(StandardsSubscriptionsSchema).and(
    type('unknown').describe('The details of the standards subscriptions that were disabled.'),
  ),
})

export type BatchDisableStandardsResponse = typeof BatchDisableStandardsResponseSchema.infer

export const BatchEnableStandardsResponseSchema = type({
  'StandardsSubscriptions?': type(StandardsSubscriptionsSchema).and(
    type('unknown').describe('The details of the standards subscriptions that were enabled.'),
  ),
})

export type BatchEnableStandardsResponse = typeof BatchEnableStandardsResponseSchema.infer

export const StandardsSubscriptionRequestSchema = type({
  StandardsArn: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The ARN of the standard that you want to enable. To view the list of available standards and their ARNs, use the <code>DescribeStandards</code> operation.',
    ),
  ),
  'StandardsInput?': type(StandardsInputParameterMapSchema).and(
    type('unknown').describe('A key-value pair of input for the standard.'),
  ),
}).describe('The standard that you want to enable.')

export type StandardsSubscriptionRequest = typeof StandardsSubscriptionRequestSchema.infer

export const SeverityRatingSchema = type("'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'")

export type SeverityRating = typeof SeverityRatingSchema.infer

export const ControlStatusSchema = type("'ENABLED' | 'DISABLED'")

export type ControlStatus = typeof ControlStatusSchema.infer

export const SecurityControlSchema = type({
  SecurityControlId: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      ' The unique identifier of a security control across standards. Values for this field typically consist of an Amazon Web Service name and a number, such as APIGateway.3. ',
    ),
  ),
  SecurityControlArn: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      " The Amazon Resource Name (ARN) for a security control across standards, such as <code>arn:aws:securityhub:eu-central-1:123456789012:security-control/S3.1</code>. This parameter doesn't mention a specific standard. ",
    ),
  ),
  Title: type(NonEmptyStringSchema).and(
    type('unknown').describe('The title of a security control. '),
  ),
  Description: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      " The description of a security control across standards. This typically summarizes how Security Hub evaluates the control and the conditions under which it produces a failed finding. This parameter doesn't reference a specific standard. ",
    ),
  ),
  RemediationUrl: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      ' A link to Security Hub documentation that explains how to remediate a failed finding for a security control. ',
    ),
  ),
  SeverityRating: type(SeverityRatingSchema).and(
    type('unknown').describe(
      ' The severity of a security control. For more information about how Security Hub determines control severity, see <a href="https://docs.aws.amazon.com/securityhub/latest/userguide/controls-findings-create-update.html#control-findings-severity">Assigning severity to control findings</a> in the <i>Security Hub User Guide</i>. ',
    ),
  ),
  SecurityControlStatus: type(ControlStatusSchema).and(
    type('unknown').describe(
      ' The status of a security control based on the compliance status of its findings. For more information about how control status is determined, see <a href="https://docs.aws.amazon.com/securityhub/latest/userguide/controls-overall-status.html">Determining the overall status of a control from its findings</a> in the <i>Security Hub User Guide</i>. ',
    ),
  ),
}).describe(
  ' A security control in Security Hub describes a security best practice related to a specific resource. ',
)

export type SecurityControl = typeof SecurityControlSchema.infer

export const SecurityControlsSchema = type(SecurityControlSchema).array()

export type SecurityControls = typeof SecurityControlsSchema.infer

export const UnprocessedErrorCodeSchema = type(
  "'INVALID_INPUT' | 'ACCESS_DENIED' | 'NOT_FOUND' | 'LIMIT_EXCEEDED'",
)

export type UnprocessedErrorCode = typeof UnprocessedErrorCodeSchema.infer

export const UnprocessedSecurityControlSchema = type({
  SecurityControlId: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      " The control (identified with <code>SecurityControlId</code>, <code>SecurityControlArn</code>, or a mix of both parameters) for which a response couldn't be returned. ",
    ),
  ),
  ErrorCode: type(UnprocessedErrorCodeSchema).and(
    type('unknown').describe(' The error code for the unprocessed security control. '),
  ),
  'ErrorReason?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' The reason why the security control was unprocessed. '),
  ),
}).describe(
  " Provides details about a security control for which a response couldn't be returned. ",
)

export type UnprocessedSecurityControl = typeof UnprocessedSecurityControlSchema.infer

export const UnprocessedSecurityControlsSchema = type(UnprocessedSecurityControlSchema).array()

export type UnprocessedSecurityControls = typeof UnprocessedSecurityControlsSchema.infer

export const BatchGetSecurityControlsResponseSchema = type({
  SecurityControls: type(SecurityControlsSchema).and(
    type('unknown').describe(
      ' An array that returns the identifier, Amazon Resource Name (ARN), and other details about a security control. The same information is returned whether the request includes <code>SecurityControlId</code> or <code>SecurityControlArn</code>. ',
    ),
  ),
  'UnprocessedIds?': type(UnprocessedSecurityControlsSchema).and(
    type('unknown').describe(
      ' A security control (identified with <code>SecurityControlId</code>, <code>SecurityControlArn</code>, or a mix of both parameters) for which details cannot be returned. ',
    ),
  ),
})

export type BatchGetSecurityControlsResponse = typeof BatchGetSecurityControlsResponseSchema.infer

export const AssociationStatusSchema = type("'ENABLED' | 'DISABLED'")

export type AssociationStatus = typeof AssociationStatusSchema.infer

export const RelatedRequirementsListSchema = type(NonEmptyStringSchema).array()

export type RelatedRequirementsList = typeof RelatedRequirementsListSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const StandardsControlArnListSchema = type(NonEmptyStringSchema).array()

export type StandardsControlArnList = typeof StandardsControlArnListSchema.infer

export const StandardsControlAssociationDetailSchema = type({
  StandardsArn: type(NonEmptyStringSchema).and(
    type('unknown').describe(' The Amazon Resource Name (ARN) of a security standard. '),
  ),
  SecurityControlId: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      ' The unique identifier of a security control across standards. Values for this field typically consist of an Amazon Web Service name and a number, such as APIGateway.3. ',
    ),
  ),
  SecurityControlArn: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      " The ARN of a security control across standards, such as <code>arn:aws:securityhub:eu-central-1:123456789012:security-control/S3.1</code>. This parameter doesn't mention a specific standard. ",
    ),
  ),
  AssociationStatus: type(AssociationStatusSchema).and(
    type('unknown').describe(
      ' Specifies whether a control is enabled or disabled in a specified standard. ',
    ),
  ),
  'RelatedRequirements?': type(RelatedRequirementsListSchema).and(
    type('unknown').describe(
      ' The requirement that underlies a control in the compliance framework related to the standard. ',
    ),
  ),
  'UpdatedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      ' The time at which the enablement status of the control in the specified standard was last updated. ',
    ),
  ),
  'UpdatedReason?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      ' The reason for updating the enablement status of a control in a specified standard. ',
    ),
  ),
  'StandardsControlTitle?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      ' The title of a control. This field may reference a specific standard. ',
    ),
  ),
  'StandardsControlDescription?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      ' The description of a control. This typically summarizes how Security Hub evaluates the control and the conditions under which it produces a failed finding. This parameter may reference a specific standard. ',
    ),
  ),
  'StandardsControlArns?': type(StandardsControlArnListSchema).and(
    type('unknown').describe(
      ' Provides the input parameter that Security Hub uses to call the <a href="https://docs.aws.amazon.com/securityhub/1.0/APIReference/API_UpdateStandardsControl.html">UpdateStandardsControl</a> API. This API can be used to enable or disable a control in a specified standard. ',
    ),
  ),
}).describe(" Provides details about a control's enablement status in a specified standard. ")

export type StandardsControlAssociationDetail = typeof StandardsControlAssociationDetailSchema.infer

export const StandardsControlAssociationDetailsSchema = type(
  StandardsControlAssociationDetailSchema,
).array()

export type StandardsControlAssociationDetails =
  typeof StandardsControlAssociationDetailsSchema.infer

export const StandardsControlAssociationIdSchema = type({
  SecurityControlId: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      ' The unique identifier (identified with <code>SecurityControlId</code>, <code>SecurityControlArn</code>, or a mix of both parameters) of a security control across standards. ',
    ),
  ),
  StandardsArn: type(NonEmptyStringSchema).and(
    type('unknown').describe(' The ARN of a standard. '),
  ),
}).describe(
  ' An array with one or more objects that includes a security control (identified with <code>SecurityControlId</code>, <code>SecurityControlArn</code>, or a mix of both parameters) and the Amazon Resource Name (ARN) of a standard. The security control ID or ARN is the same across standards. ',
)

export type StandardsControlAssociationId = typeof StandardsControlAssociationIdSchema.infer

export const UnprocessedStandardsControlAssociationSchema = type({
  StandardsControlAssociationId: type(StandardsControlAssociationIdSchema).and(
    type('unknown').describe(
      ' An array with one or more objects that includes a security control (identified with <code>SecurityControlId</code>, <code>SecurityControlArn</code>, or a mix of both parameters) and the Amazon Resource Name (ARN) of a standard. This parameter shows the specific controls for which the enablement status couldn\'t be retrieved in specified standards when calling <a href="https://docs.aws.amazon.com/securityhub/1.0/APIReference/API_BatchUpdateStandardsControlAssociations.html">BatchUpdateStandardsControlAssociations</a>. ',
    ),
  ),
  ErrorCode: type(UnprocessedErrorCodeSchema).and(
    type('unknown').describe(
      'The error code for the unprocessed standard and control association. ',
    ),
  ),
  'ErrorReason?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The reason why the standard and control association was unprocessed. ',
    ),
  ),
}).describe(
  ' Provides details about which control\'s enablement status couldn\'t be retrieved in a specified standard when calling <a href="https://docs.aws.amazon.com/securityhub/1.0/APIReference/API_BatchUpdateStandardsControlAssociations.html">BatchUpdateStandardsControlAssociations</a>. This parameter also provides details about why the request was unprocessed. ',
)

export type UnprocessedStandardsControlAssociation =
  typeof UnprocessedStandardsControlAssociationSchema.infer

export const UnprocessedStandardsControlAssociationsSchema = type(
  UnprocessedStandardsControlAssociationSchema,
).array()

export type UnprocessedStandardsControlAssociations =
  typeof UnprocessedStandardsControlAssociationsSchema.infer

export const BatchGetStandardsControlAssociationsResponseSchema = type({
  StandardsControlAssociationDetails: type(StandardsControlAssociationDetailsSchema).and(
    type('unknown').describe(
      'Provides the enablement status of a security control in a specified standard and other details for the control in relation to the specified standard. ',
    ),
  ),
  'UnprocessedAssociations?': type(UnprocessedStandardsControlAssociationsSchema).and(
    type('unknown').describe(
      ' A security control (identified with <code>SecurityControlId</code>, <code>SecurityControlArn</code>, or a mix of both parameters) whose enablement status in a specified standard cannot be returned. ',
    ),
  ),
})

export type BatchGetStandardsControlAssociationsResponse =
  typeof BatchGetStandardsControlAssociationsResponseSchema.infer

export const IntegerSchema = type('number.integer')

export type Integer = typeof IntegerSchema.infer

export const ImportFindingsErrorSchema = type({
  Id: type(NonEmptyStringSchema).and(
    type('unknown').describe('The identifier of the finding that could not be updated.'),
  ),
  ErrorCode: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The code of the error returned by the <code>BatchImportFindings</code> operation.',
    ),
  ),
  ErrorMessage: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The message of the error returned by the <code>BatchImportFindings</code> operation.',
    ),
  ),
}).describe(
  'The list of the findings that cannot be imported. For each finding, the list provides the error.',
)

export type ImportFindingsError = typeof ImportFindingsErrorSchema.infer

export const ImportFindingsErrorListSchema = type(ImportFindingsErrorSchema).array()

export type ImportFindingsErrorList = typeof ImportFindingsErrorListSchema.infer

export const BatchImportFindingsResponseSchema = type({
  FailedCount: type(IntegerSchema).and(
    type('unknown').describe('The number of findings that failed to import.'),
  ),
  SuccessCount: type(IntegerSchema).and(
    type('unknown').describe('The number of findings that were successfully imported.'),
  ),
  'FailedFindings?': type(ImportFindingsErrorListSchema).and(
    type('unknown').describe('The list of findings that failed to import.'),
  ),
})

export type BatchImportFindingsResponse = typeof BatchImportFindingsResponseSchema.infer

export const TypeListSchema = type(NonEmptyStringSchema).array()

export type TypeList = typeof TypeListSchema.infer

export const DoubleSchema = type('number')

export type Double = typeof DoubleSchema.infer

export const SeverityLabelSchema = type("'INFORMATIONAL' | 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'")

export type SeverityLabel = typeof SeverityLabelSchema.infer

export const SeveritySchema = type({
  'Product?': type(DoubleSchema).and(
    type('unknown').describe(
      '<p>Deprecated. This attribute is being deprecated. Instead of providing <code>Product</code>, provide <code>Original</code>.</p> <p>The native severity as defined by the Amazon Web Services service or integrated partner product that generated the finding.</p>',
    ),
  ),
  'Label?': type(SeverityLabelSchema).and(
    type('unknown').describe(
      '<p>The severity value of the finding. The allowed values are the following.</p> <ul> <li> <p> <code>INFORMATIONAL</code> - No issue was found.</p> </li> <li> <p> <code>LOW</code> - The issue does not require action on its own.</p> </li> <li> <p> <code>MEDIUM</code> - The issue must be addressed but not urgently.</p> </li> <li> <p> <code>HIGH</code> - The issue must be addressed as a priority.</p> </li> <li> <p> <code>CRITICAL</code> - The issue must be remediated immediately to avoid it escalating.</p> </li> </ul> <p>If you provide <code>Normalized</code> and do not provide <code>Label</code>, then <code>Label</code> is set automatically as follows. </p> <ul> <li> <p>0 - <code>INFORMATIONAL</code> </p> </li> <li> <p>1–39 - <code>LOW</code> </p> </li> <li> <p>40–69 - <code>MEDIUM</code> </p> </li> <li> <p>70–89 - <code>HIGH</code> </p> </li> <li> <p>90–100 - <code>CRITICAL</code> </p> </li> </ul>',
    ),
  ),
  'Normalized?': type(IntegerSchema).and(
    type('unknown').describe(
      '<p>Deprecated. The normalized severity of a finding. This attribute is being deprecated. Instead of providing <code>Normalized</code>, provide <code>Label</code>.</p> <p>If you provide <code>Label</code> and do not provide <code>Normalized</code>, then <code>Normalized</code> is set automatically as follows.</p> <ul> <li> <p> <code>INFORMATIONAL</code> - 0</p> </li> <li> <p> <code>LOW</code> - 1</p> </li> <li> <p> <code>MEDIUM</code> - 40</p> </li> <li> <p> <code>HIGH</code> - 70</p> </li> <li> <p> <code>CRITICAL</code> - 90</p> </li> </ul>',
    ),
  ),
  'Original?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The native severity from the finding product that generated the finding.',
    ),
  ),
}).describe(
  "<p>The severity of the finding.</p> <p>The finding provider can provide the initial severity. The finding provider can only update the severity if it hasn't been updated using <code>BatchUpdateFindings</code>.</p> <p>The finding must have either <code>Label</code> or <code>Normalized</code> populated. If only one of these attributes is populated, then Security Hub automatically populates the other one. If neither attribute is populated, then the finding is invalid. <code>Label</code> is the preferred attribute.</p>",
)

export type Severity = typeof SeveritySchema.infer

export const RecommendationSchema = type({
  'Text?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'Describes the recommended steps to take to remediate an issue identified in a finding.',
    ),
  ),
  'Url?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'A URL to a page or site that contains information about how to remediate a finding.',
    ),
  ),
}).describe('A recommendation on how to remediate the issue identified in a finding.')

export type Recommendation = typeof RecommendationSchema.infer

export const RemediationSchema = type({
  'Recommendation?': type(RecommendationSchema).and(
    type('unknown').describe(
      'A recommendation on the steps to take to remediate the issue identified by a finding.',
    ),
  ),
}).describe('Details about the remediation steps for a finding.')

export type Remediation = typeof RemediationSchema.infer

export const FieldMapSchema = type({ '[string]': NonEmptyStringSchema })

export type FieldMap = typeof FieldMapSchema.infer

export const MalwareTypeSchema = type(
  "'ADWARE' | 'BLENDED_THREAT' | 'BOTNET_AGENT' | 'COIN_MINER' | 'EXPLOIT_KIT' | 'KEYLOGGER' | 'MACRO' | 'POTENTIALLY_UNWANTED' | 'SPYWARE' | 'RANSOMWARE' | 'REMOTE_ACCESS' | 'ROOTKIT' | 'TROJAN' | 'VIRUS' | 'WORM'",
)

export type MalwareType = typeof MalwareTypeSchema.infer

export const MalwareStateSchema = type("'OBSERVED' | 'REMOVAL_FAILED' | 'REMOVED'")

export type MalwareState = typeof MalwareStateSchema.infer

export const MalwareSchema = type({
  Name: type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the malware that was observed.'),
  ),
  'Type?': type(MalwareTypeSchema).and(
    type('unknown').describe('The type of the malware that was observed.'),
  ),
  'Path?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The file system path of the malware that was observed.'),
  ),
  'State?': type(MalwareStateSchema).and(
    type('unknown').describe('The state of the malware that was observed.'),
  ),
}).describe('A list of malware related to a finding.')

export type Malware = typeof MalwareSchema.infer

export const MalwareListSchema = type(MalwareSchema).array()

export type MalwareList = typeof MalwareListSchema.infer

export const NetworkDirectionSchema = type("'IN' | 'OUT'")

export type NetworkDirection = typeof NetworkDirectionSchema.infer

export const PortRangeSchema = type({
  'Begin?': type(IntegerSchema).and(type('unknown').describe('The first port in the port range.')),
  'End?': type(IntegerSchema).and(type('unknown').describe('The last port in the port range.')),
}).describe('A range of ports.')

export type PortRange = typeof PortRangeSchema.infer

export const NetworkSchema = type({
  'Direction?': type(NetworkDirectionSchema).and(
    type('unknown').describe('The direction of network traffic associated with a finding.'),
  ),
  'Protocol?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The protocol of network-related information about a finding.'),
  ),
  'OpenPortRange?': type(PortRangeSchema).and(
    type('unknown').describe('The range of open ports that is present on the network.'),
  ),
  'SourceIpV4?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The source IPv4 address of network-related information about a finding.',
    ),
  ),
  'SourceIpV6?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The source IPv6 address of network-related information about a finding.',
    ),
  ),
  'SourcePort?': type(IntegerSchema).and(
    type('unknown').describe('The source port of network-related information about a finding.'),
  ),
  'SourceDomain?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The source domain of network-related information about a finding.'),
  ),
  'SourceMac?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The source media access control (MAC) address of network-related information about a finding.',
    ),
  ),
  'DestinationIpV4?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The destination IPv4 address of network-related information about a finding.',
    ),
  ),
  'DestinationIpV6?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The destination IPv6 address of network-related information about a finding.',
    ),
  ),
  'DestinationPort?': type(IntegerSchema).and(
    type('unknown').describe(
      'The destination port of network-related information about a finding.',
    ),
  ),
  'DestinationDomain?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The destination domain of network-related information about a finding.',
    ),
  ),
}).describe('The details of network-related information about a finding.')

export type Network = typeof NetworkSchema.infer

export const StringListSchema = type(NonEmptyStringSchema).array()

export type StringList = typeof StringListSchema.infer

export const PortRangeListSchema = type(PortRangeSchema).array()

export type PortRangeList = typeof PortRangeListSchema.infer

export const NetworkPathComponentDetailsSchema = type({
  'Address?': type(StringListSchema).and(
    type('unknown').describe('The IP addresses of the destination.'),
  ),
  'PortRanges?': type(PortRangeListSchema).and(
    type('unknown').describe('A list of port ranges for the destination.'),
  ),
}).describe('Information about the destination of the next component in the network path.')

export type NetworkPathComponentDetails = typeof NetworkPathComponentDetailsSchema.infer

export const NetworkHeaderSchema = type({
  'Protocol?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The protocol used for the component.'),
  ),
  'Destination?': type(NetworkPathComponentDetailsSchema).and(
    type('unknown').describe('Information about the destination of the component.'),
  ),
  'Source?': type(NetworkPathComponentDetailsSchema).and(
    type('unknown').describe('Information about the origin of the component.'),
  ),
}).describe(
  'Details about a network path component that occurs before or after the current component.',
)

export type NetworkHeader = typeof NetworkHeaderSchema.infer

export const NetworkPathComponentSchema = type({
  'ComponentId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The identifier of a component in the network path.'),
  ),
  'ComponentType?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The type of component.'),
  ),
  'Egress?': type(NetworkHeaderSchema).and(
    type('unknown').describe(
      'Information about the component that comes after the current component in the network path.',
    ),
  ),
  'Ingress?': type(NetworkHeaderSchema).and(
    type('unknown').describe(
      'Information about the component that comes before the current node in the network path.',
    ),
  ),
}).describe('Information about a network path component.')

export type NetworkPathComponent = typeof NetworkPathComponentSchema.infer

export const NetworkPathListSchema = type(NetworkPathComponentSchema).array()

export type NetworkPathList = typeof NetworkPathListSchema.infer

export const ProcessDetailsSchema = type({
  'Name?': type(NonEmptyStringSchema).and(type('unknown').describe('The name of the process.')),
  'Path?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The path to the process executable.'),
  ),
  'Pid?': type(IntegerSchema).and(type('unknown').describe('The process ID.')),
  'ParentPid?': type(IntegerSchema).and(
    type('unknown').describe(
      'The parent process ID. This field accepts positive integers between <code>O</code> and <code>2147483647</code>.',
    ),
  ),
  'LaunchedAt?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>Indicates when the process was launched.</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
  'TerminatedAt?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>Indicates when the process was terminated.</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
}).describe('The details of process-related information about a finding.')

export type ProcessDetails = typeof ProcessDetailsSchema.infer

export const FilePathsSchema = type({
  'FilePath?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'Path to the infected or suspicious file on the resource it was detected on. ',
    ),
  ),
  'FileName?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The name of the infected or suspicious file corresponding to the hash. ',
    ),
  ),
  'ResourceId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the resource on which the threat was detected. ',
    ),
  ),
  'Hash?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The hash value for the infected or suspicious file. '),
  ),
}).describe('Provides information about the file paths that were affected by the threat. ')

export type FilePaths = typeof FilePathsSchema.infer

export const FilePathListSchema = type(FilePathsSchema).array()

export type FilePathList = typeof FilePathListSchema.infer

export const ThreatSchema = type({
  'Name?': type(NonEmptyStringSchema).and(type('unknown').describe('The name of the threat. ')),
  'Severity?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The severity of the threat. '),
  ),
  'ItemCount?': type(IntegerSchema).and(
    type('unknown').describe('This total number of items in which the threat has been detected. '),
  ),
  'FilePaths?': type(FilePathListSchema).and(
    type('unknown').describe(
      'Provides information about the file paths that were affected by the threat. ',
    ),
  ),
}).describe(
  'Provides information about the threat detected in a security finding and the file paths that were affected by the threat. ',
)

export type Threat = typeof ThreatSchema.infer

export const ThreatListSchema = type(ThreatSchema).array()

export type ThreatList = typeof ThreatListSchema.infer

export const ThreatIntelIndicatorTypeSchema = type(
  "'DOMAIN' | 'EMAIL_ADDRESS' | 'HASH_MD5' | 'HASH_SHA1' | 'HASH_SHA256' | 'HASH_SHA512' | 'IPV4_ADDRESS' | 'IPV6_ADDRESS' | 'MUTEX' | 'PROCESS' | 'URL'",
)

export type ThreatIntelIndicatorType = typeof ThreatIntelIndicatorTypeSchema.infer

export const ThreatIntelIndicatorCategorySchema = type(
  "'BACKDOOR' | 'CARD_STEALER' | 'COMMAND_AND_CONTROL' | 'DROP_SITE' | 'EXPLOIT_SITE' | 'KEYLOGGER'",
)

export type ThreatIntelIndicatorCategory = typeof ThreatIntelIndicatorCategorySchema.infer

export const ThreatIntelIndicatorSchema = type({
  'Type?': type(ThreatIntelIndicatorTypeSchema).and(
    type('unknown').describe('The type of threat intelligence indicator.'),
  ),
  'Value?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The value of a threat intelligence indicator.'),
  ),
  'Category?': type(ThreatIntelIndicatorCategorySchema).and(
    type('unknown').describe('The category of a threat intelligence indicator.'),
  ),
  'LastObservedAt?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>Indicates when the most recent instance of a threat intelligence indicator was observed.</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
  'Source?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The source of the threat intelligence indicator.'),
  ),
  'SourceUrl?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The URL to the page or site where you can get more information about the threat intelligence indicator.',
    ),
  ),
}).describe('Details about the threat intelligence related to a finding.')

export type ThreatIntelIndicator = typeof ThreatIntelIndicatorSchema.infer

export const ThreatIntelIndicatorListSchema = type(ThreatIntelIndicatorSchema).array()

export type ThreatIntelIndicatorList = typeof ThreatIntelIndicatorListSchema.infer

export const PartitionSchema = type("'aws' | 'aws-cn' | 'aws-us-gov'")

export type Partition = typeof PartitionSchema.infer

export const LongSchema = type('number.integer')

export type Long = typeof LongSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const ClassificationStatusSchema = type({
  'Code?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The code that represents the status of the sensitive data detection.',
    ),
  ),
  'Reason?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'A longer description of the current status of the sensitive data detection.',
    ),
  ),
}).describe('Provides details about the current status of the sensitive data detection.')

export type ClassificationStatus = typeof ClassificationStatusSchema.infer

export const RangeSchema = type({
  'Start?': type(LongSchema).and(
    type('unknown').describe(
      'The number of lines (for a line range) or characters (for an offset range) from the beginning of the file to the end of the sensitive data.',
    ),
  ),
  'End?': type(LongSchema).and(
    type('unknown').describe(
      'The number of lines (for a line range) or characters (for an offset range) from the beginning of the file to the end of the sensitive data.',
    ),
  ),
  'StartColumn?': type(LongSchema).and(
    type('unknown').describe(
      'In the line where the sensitive data starts, the column within the line where the sensitive data starts.',
    ),
  ),
}).describe('Identifies where the sensitive data begins and ends.')

export type Range = typeof RangeSchema.infer

export const RangesSchema = type(RangeSchema).array()

export type Ranges = typeof RangesSchema.infer

export const PageSchema = type({
  'PageNumber?': type(LongSchema).and(
    type('unknown').describe('The page number of the page that contains the sensitive data.'),
  ),
  'LineRange?': type(RangeSchema).and(
    type('unknown').describe(
      'An occurrence of sensitive data detected in a non-binary text file or a Microsoft Word file. Non-binary text files include files such as HTML, XML, JSON, and TXT files.',
    ),
  ),
  'OffsetRange?': type(RangeSchema).and(
    type('unknown').describe('An occurrence of sensitive data detected in a binary text file.'),
  ),
}).describe('An occurrence of sensitive data in an Adobe Portable Document Format (PDF) file.')

export type Page = typeof PageSchema.infer

export const PagesSchema = type(PageSchema).array()

export type Pages = typeof PagesSchema.infer

export const RecordSchema = type({
  'JsonPath?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The path, as a JSONPath expression, to the field in the record that contains the data. If the field name is longer than 20 characters, it is truncated. If the path is longer than 250 characters, it is truncated.',
    ),
  ),
  'RecordIndex?': type(LongSchema).and(
    type('unknown').describe(
      'The record index, starting from 0, for the record that contains the data.',
    ),
  ),
}).describe(
  'An occurrence of sensitive data in an Apache Avro object container or an Apache Parquet file.',
)

export type Record = typeof RecordSchema.infer

export const RecordsSchema = type(RecordSchema).array()

export type Records = typeof RecordsSchema.infer

export const CellSchema = type({
  'Column?': type(LongSchema).and(
    type('unknown').describe(
      'The column number of the column that contains the data. For a Microsoft Excel workbook, the column number corresponds to the alphabetical column identifiers. For example, a value of 1 for Column corresponds to the A column in the workbook.',
    ),
  ),
  'Row?': type(LongSchema).and(
    type('unknown').describe('The row number of the row that contains the data.'),
  ),
  'ColumnName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the column that contains the data.'),
  ),
  'CellReference?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'For a Microsoft Excel workbook, provides the location of the cell, as an absolute cell reference, that contains the data. For example, Sheet2!C5 for cell C5 on Sheet2.',
    ),
  ),
}).describe(
  'An occurrence of sensitive data detected in a Microsoft Excel workbook, comma-separated value (CSV) file, or tab-separated value (TSV) file.',
)

export type Cell = typeof CellSchema.infer

export const CellsSchema = type(CellSchema).array()

export type Cells = typeof CellsSchema.infer

export const OccurrencesSchema = type({
  'LineRanges?': type(RangesSchema).and(
    type('unknown').describe(
      'Occurrences of sensitive data detected in a non-binary text file or a Microsoft Word file. Non-binary text files include files such as HTML, XML, JSON, and TXT files.',
    ),
  ),
  'OffsetRanges?': type(RangesSchema).and(
    type('unknown').describe('Occurrences of sensitive data detected in a binary text file.'),
  ),
  'Pages?': type(PagesSchema).and(
    type('unknown').describe(
      'Occurrences of sensitive data in an Adobe Portable Document Format (PDF) file.',
    ),
  ),
  'Records?': type(RecordsSchema).and(
    type('unknown').describe(
      'Occurrences of sensitive data in an Apache Avro object container or an Apache Parquet file.',
    ),
  ),
  'Cells?': type(CellsSchema).and(
    type('unknown').describe(
      'Occurrences of sensitive data detected in Microsoft Excel workbooks, comma-separated value (CSV) files, or tab-separated value (TSV) files.',
    ),
  ),
}).describe('The detected occurrences of sensitive data.')

export type Occurrences = typeof OccurrencesSchema.infer

export const SensitiveDataDetectionsSchema = type({
  'Count?': type(LongSchema).and(
    type('unknown').describe(
      'The total number of occurrences of sensitive data that were detected.',
    ),
  ),
  'Type?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The type of sensitive data that was detected. For example, the type might indicate that the data is an email address.',
    ),
  ),
  'Occurrences?': type(OccurrencesSchema).and(
    type('unknown').describe('Details about the sensitive data that was detected.'),
  ),
}).describe('The list of detected instances of sensitive data.')

export type SensitiveDataDetections = typeof SensitiveDataDetectionsSchema.infer

export const SensitiveDataDetectionsListSchema = type(SensitiveDataDetectionsSchema).array()

export type SensitiveDataDetectionsList = typeof SensitiveDataDetectionsListSchema.infer

export const SensitiveDataResultSchema = type({
  'Category?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The category of sensitive data that was detected. For example, the category can indicate that the sensitive data involved credentials, financial information, or personal information.',
    ),
  ),
  'Detections?': type(SensitiveDataDetectionsListSchema).and(
    type('unknown').describe('The list of detected instances of sensitive data.'),
  ),
  'TotalCount?': type(LongSchema).and(
    type('unknown').describe('The total number of occurrences of sensitive data.'),
  ),
}).describe(
  'Contains a detected instance of sensitive data that are based on built-in identifiers.',
)

export type SensitiveDataResult = typeof SensitiveDataResultSchema.infer

export const SensitiveDataResultListSchema = type(SensitiveDataResultSchema).array()

export type SensitiveDataResultList = typeof SensitiveDataResultListSchema.infer

export const CustomDataIdentifiersDetectionsSchema = type({
  'Count?': type(LongSchema).and(
    type('unknown').describe(
      'The total number of occurrences of sensitive data that were detected.',
    ),
  ),
  'Arn?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The ARN of the custom identifier that was used to detect the sensitive data.',
    ),
  ),
  'Name?': type(NonEmptyStringSchema).and(
    type('unknown').describe('he name of the custom identifier that detected the sensitive data.'),
  ),
  'Occurrences?': type(OccurrencesSchema).and(
    type('unknown').describe('Details about the sensitive data that was detected.'),
  ),
}).describe('The list of detected instances of sensitive data.')

export type CustomDataIdentifiersDetections = typeof CustomDataIdentifiersDetectionsSchema.infer

export const CustomDataIdentifiersDetectionsListSchema = type(
  CustomDataIdentifiersDetectionsSchema,
).array()

export type CustomDataIdentifiersDetectionsList =
  typeof CustomDataIdentifiersDetectionsListSchema.infer

export const CustomDataIdentifiersResultSchema = type({
  'Detections?': type(CustomDataIdentifiersDetectionsListSchema).and(
    type('unknown').describe('The list of detected instances of sensitive data.'),
  ),
  'TotalCount?': type(LongSchema).and(
    type('unknown').describe('The total number of occurrences of sensitive data.'),
  ),
}).describe(
  'Contains an instance of sensitive data that was detected by a customer-defined identifier.',
)

export type CustomDataIdentifiersResult = typeof CustomDataIdentifiersResultSchema.infer

export const ClassificationResultSchema = type({
  'MimeType?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The type of content that the finding applies to.'),
  ),
  'SizeClassified?': type(LongSchema).and(
    type('unknown').describe('The total size in bytes of the affected data.'),
  ),
  'AdditionalOccurrences?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether there are additional occurrences of sensitive data that are not included in the finding. This occurs when the number of occurrences exceeds the maximum that can be included.',
    ),
  ),
  'Status?': type(ClassificationStatusSchema).and(
    type('unknown').describe('The current status of the sensitive data detection.'),
  ),
  'SensitiveData?': type(SensitiveDataResultListSchema).and(
    type('unknown').describe(
      'Provides details about sensitive data that was identified based on built-in configuration.',
    ),
  ),
  'CustomDataIdentifiers?': type(CustomDataIdentifiersResultSchema).and(
    type('unknown').describe(
      'Provides details about sensitive data that was identified based on customer-defined configuration.',
    ),
  ),
}).describe('Details about the sensitive data that was detected on the resource.')

export type ClassificationResult = typeof ClassificationResultSchema.infer

export const DataClassificationDetailsSchema = type({
  'DetailedResultsLocation?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The path to the folder or file that contains the sensitive data.'),
  ),
  'Result?': type(ClassificationResultSchema).and(
    type('unknown').describe(
      'The details about the sensitive data that was detected on the resource.',
    ),
  ),
}).describe('Provides details about sensitive data that was detected on a resource.')

export type DataClassificationDetails = typeof DataClassificationDetailsSchema.infer

export const AwsAutoScalingAutoScalingGroupMixedInstancesPolicyInstancesDistributionDetailsSchema =
  type({
    'OnDemandAllocationStrategy?': type(NonEmptyStringSchema).and(
      type('unknown').describe(
        'How to allocate instance types to fulfill On-Demand capacity. The valid value is <code>prioritized</code>.',
      ),
    ),
    'OnDemandBaseCapacity?': type(IntegerSchema).and(
      type('unknown').describe(
        "The minimum amount of the Auto Scaling group's capacity that must be fulfilled by On-Demand Instances.",
      ),
    ),
    'OnDemandPercentageAboveBaseCapacity?': type(IntegerSchema).and(
      type('unknown').describe(
        'The percentage of On-Demand Instances and Spot Instances for additional capacity beyond <code>OnDemandBaseCapacity</code>.',
      ),
    ),
    'SpotAllocationStrategy?': type(NonEmptyStringSchema).and(
      type('unknown').describe(
        '<p>How to allocate instances across Spot Instance pools. Valid values are as follows:</p> <ul> <li> <p> <code>lowest-price</code> </p> </li> <li> <p> <code>capacity-optimized</code> </p> </li> <li> <p> <code>capacity-optimized-prioritized</code> </p> </li> </ul>',
      ),
    ),
    'SpotInstancePools?': type(IntegerSchema).and(
      type('unknown').describe(
        'The number of Spot Instance pools across which to allocate your Spot Instances.',
      ),
    ),
    'SpotMaxPrice?': type(NonEmptyStringSchema).and(
      type('unknown').describe(
        'The maximum price per unit hour that you are willing to pay for a Spot Instance.',
      ),
    ),
  }).describe('Information about the instances distribution.')

export type AwsAutoScalingAutoScalingGroupMixedInstancesPolicyInstancesDistributionDetails =
  typeof AwsAutoScalingAutoScalingGroupMixedInstancesPolicyInstancesDistributionDetailsSchema.infer

export const AwsAutoScalingAutoScalingGroupMixedInstancesPolicyLaunchTemplateLaunchTemplateSpecificationSchema =
  type({
    'LaunchTemplateId?': type(NonEmptyStringSchema).and(
      type('unknown').describe(
        'The identifier of the launch template. You must specify either <code>LaunchTemplateId</code> or <code>LaunchTemplateName</code>.',
      ),
    ),
    'LaunchTemplateName?': type(NonEmptyStringSchema).and(
      type('unknown').describe(
        'The name of the launch template. You must specify either <code>LaunchTemplateId</code> or <code>LaunchTemplateName</code>.',
      ),
    ),
    'Version?': type(NonEmptyStringSchema).and(
      type('unknown').describe(
        'Identifies the version of the launch template. You can specify a version identifier, or use the values <code>$Latest</code> or <code>$Default</code>.',
      ),
    ),
  }).describe('Details about the launch template to use for a mixed instances policy.')

export type AwsAutoScalingAutoScalingGroupMixedInstancesPolicyLaunchTemplateLaunchTemplateSpecification =
  typeof AwsAutoScalingAutoScalingGroupMixedInstancesPolicyLaunchTemplateLaunchTemplateSpecificationSchema.infer

export const AwsAutoScalingAutoScalingGroupMixedInstancesPolicyLaunchTemplateOverridesListDetailsSchema =
  type({
    'InstanceType?': type(NonEmptyStringSchema).and(
      type('unknown').describe('The instance type. For example, <code>m3.xlarge</code>.'),
    ),
    'WeightedCapacity?': type(NonEmptyStringSchema).and(
      type('unknown').describe(
        'The number of capacity units provided by the specified instance type in terms of virtual CPUs, memory, storage, throughput, or other relative performance characteristic.',
      ),
    ),
  }).describe('Property values to use to override the values in the launch template.')

export type AwsAutoScalingAutoScalingGroupMixedInstancesPolicyLaunchTemplateOverridesListDetails =
  typeof AwsAutoScalingAutoScalingGroupMixedInstancesPolicyLaunchTemplateOverridesListDetailsSchema.infer

export const AwsAutoScalingAutoScalingGroupMixedInstancesPolicyLaunchTemplateOverridesListSchema =
  type(
    AwsAutoScalingAutoScalingGroupMixedInstancesPolicyLaunchTemplateOverridesListDetailsSchema,
  ).array()

export type AwsAutoScalingAutoScalingGroupMixedInstancesPolicyLaunchTemplateOverridesList =
  typeof AwsAutoScalingAutoScalingGroupMixedInstancesPolicyLaunchTemplateOverridesListSchema.infer

export const AwsAutoScalingAutoScalingGroupMixedInstancesPolicyLaunchTemplateDetailsSchema = type({
  'LaunchTemplateSpecification?': type(
    AwsAutoScalingAutoScalingGroupMixedInstancesPolicyLaunchTemplateLaunchTemplateSpecificationSchema,
  ).and(type('unknown').describe('The launch template to use for a mixed instances policy.')),
  'Overrides?': type(
    AwsAutoScalingAutoScalingGroupMixedInstancesPolicyLaunchTemplateOverridesListSchema,
  ).and(
    type('unknown').describe(
      'Property values to use to override the values in the launch template.',
    ),
  ),
}).describe('Describes a launch template and overrides for a mixed instances policy.')

export type AwsAutoScalingAutoScalingGroupMixedInstancesPolicyLaunchTemplateDetails =
  typeof AwsAutoScalingAutoScalingGroupMixedInstancesPolicyLaunchTemplateDetailsSchema.infer

export const AwsAutoScalingAutoScalingGroupMixedInstancesPolicyDetailsSchema = type({
  'InstancesDistribution?': type(
    AwsAutoScalingAutoScalingGroupMixedInstancesPolicyInstancesDistributionDetailsSchema,
  ).and(
    type('unknown').describe(
      'The instances distribution. The instances distribution specifies the distribution of On-Demand Instances and Spot Instances, the maximum price to pay for Spot Instances, and how the Auto Scaling group allocates instance types to fulfill On-Demand and Spot capacity.',
    ),
  ),
  'LaunchTemplate?': type(
    AwsAutoScalingAutoScalingGroupMixedInstancesPolicyLaunchTemplateDetailsSchema,
  ).and(
    type('unknown').describe(
      'The launch template to use and the instance types (overrides) to use to provision EC2 instances to fulfill On-Demand and Spot capacities.',
    ),
  ),
}).describe('The mixed instances policy for the automatic scaling group.')

export type AwsAutoScalingAutoScalingGroupMixedInstancesPolicyDetails =
  typeof AwsAutoScalingAutoScalingGroupMixedInstancesPolicyDetailsSchema.infer

export const AwsAutoScalingAutoScalingGroupAvailabilityZonesListDetailsSchema = type({
  'Value?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the Availability Zone.'),
  ),
}).describe('An Availability Zone for the automatic scaling group.')

export type AwsAutoScalingAutoScalingGroupAvailabilityZonesListDetails =
  typeof AwsAutoScalingAutoScalingGroupAvailabilityZonesListDetailsSchema.infer

export const AwsAutoScalingAutoScalingGroupAvailabilityZonesListSchema = type(
  AwsAutoScalingAutoScalingGroupAvailabilityZonesListDetailsSchema,
).array()

export type AwsAutoScalingAutoScalingGroupAvailabilityZonesList =
  typeof AwsAutoScalingAutoScalingGroupAvailabilityZonesListSchema.infer

export const AwsAutoScalingAutoScalingGroupLaunchTemplateLaunchTemplateSpecificationSchema = type({
  'LaunchTemplateId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The identifier of the launch template. You must specify either <code>LaunchTemplateId</code> or <code>LaunchTemplateName</code>.',
    ),
  ),
  'LaunchTemplateName?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The name of the launch template. You must specify either <code>LaunchTemplateId</code> or <code>LaunchTemplateName</code>.',
    ),
  ),
  'Version?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'Identifies the version of the launch template. You can specify a version identifier, or use the values <code>$Latest</code> or <code>$Default</code>.',
    ),
  ),
}).describe('Details about the launch template to use.')

export type AwsAutoScalingAutoScalingGroupLaunchTemplateLaunchTemplateSpecification =
  typeof AwsAutoScalingAutoScalingGroupLaunchTemplateLaunchTemplateSpecificationSchema.infer

export const AwsAutoScalingAutoScalingGroupDetailsSchema = type({
  'LaunchConfigurationName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the launch configuration.'),
  ),
  'LoadBalancerNames?': type(StringListSchema).and(
    type('unknown').describe('The list of load balancers associated with the group.'),
  ),
  'HealthCheckType?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The service to use for the health checks. Valid values are <code>EC2</code> or <code>ELB</code>.',
    ),
  ),
  'HealthCheckGracePeriod?': type(IntegerSchema).and(
    type('unknown').describe(
      'The amount of time, in seconds, that Amazon EC2 Auto Scaling waits before it checks the health status of an EC2 instance that has come into service.',
    ),
  ),
  'CreatedTime?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>Indicates when the auto scaling group was created.</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
  'MixedInstancesPolicy?': type(
    AwsAutoScalingAutoScalingGroupMixedInstancesPolicyDetailsSchema,
  ).and(type('unknown').describe('The mixed instances policy for the automatic scaling group.')),
  'AvailabilityZones?': type(AwsAutoScalingAutoScalingGroupAvailabilityZonesListSchema).and(
    type('unknown').describe('The list of Availability Zones for the automatic scaling group.'),
  ),
  'LaunchTemplate?': type(
    AwsAutoScalingAutoScalingGroupLaunchTemplateLaunchTemplateSpecificationSchema,
  ).and(type('unknown').describe('The launch template to use.')),
  'CapacityRebalance?': type(BooleanSchema).and(
    type('unknown').describe('Indicates whether capacity rebalancing is enabled. '),
  ),
}).describe('Provides details about an auto scaling group.')

export type AwsAutoScalingAutoScalingGroupDetails =
  typeof AwsAutoScalingAutoScalingGroupDetailsSchema.infer

export const AwsCodeBuildProjectArtifactsDetailsSchema = type({
  'ArtifactIdentifier?': type(NonEmptyStringSchema).and(
    type('unknown').describe('An identifier for the artifact definition.'),
  ),
  'EncryptionDisabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether to disable encryption on the artifact. Only valid when <code>Type</code> is <code>S3</code>.',
    ),
  ),
  'Location?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'Only used when <code>Type</code> is <code>S3</code>. The name of the S3 bucket where the artifact is located.',
    ),
  ),
  'Name?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'Only used when Type is S3. The name of the artifact. Used with <code>NamepaceType</code> and <code>Path</code> to determine the pattern for storing the artifact.',
    ),
  ),
  'NamespaceType?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'Only used when <code>Type</code> is <code>S3</code>. The value to use for the namespace. Used with <code>Name</code> and <code>Path</code> to determine the pattern for storing the artifact.',
    ),
  ),
  'OverrideArtifactName?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether the name specified in the buildspec file overrides the artifact name.',
    ),
  ),
  'Packaging?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'Only used when <code>Type</code> is <code>S3</code>. The type of output artifact to create.',
    ),
  ),
  'Path?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'Only used when <code>Type</code> is <code>S3</code>. The path to the artifact. Used with <code>Name</code> and <code>NamespaceType</code> to determine the pattern for storing the artifact.',
    ),
  ),
  'Type?': type(NonEmptyStringSchema).and(type('unknown').describe('The type of build artifact.')),
}).describe('Information about the build artifacts for the CodeBuild project.')

export type AwsCodeBuildProjectArtifactsDetails =
  typeof AwsCodeBuildProjectArtifactsDetailsSchema.infer

export const AwsCodeBuildProjectArtifactsListSchema = type(
  AwsCodeBuildProjectArtifactsDetailsSchema,
).array()

export type AwsCodeBuildProjectArtifactsList = typeof AwsCodeBuildProjectArtifactsListSchema.infer

export const AwsCodeBuildProjectEnvironmentEnvironmentVariablesDetailsSchema = type({
  'Name?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the environment variable.'),
  ),
  'Type?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The type of environment variable.'),
  ),
  'Value?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The value of the environment variable.'),
  ),
}).describe(
  'Information about an environment variable that is available to builds for the build project.',
)

export type AwsCodeBuildProjectEnvironmentEnvironmentVariablesDetails =
  typeof AwsCodeBuildProjectEnvironmentEnvironmentVariablesDetailsSchema.infer

export const AwsCodeBuildProjectEnvironmentEnvironmentVariablesListSchema = type(
  AwsCodeBuildProjectEnvironmentEnvironmentVariablesDetailsSchema,
).array()

export type AwsCodeBuildProjectEnvironmentEnvironmentVariablesList =
  typeof AwsCodeBuildProjectEnvironmentEnvironmentVariablesListSchema.infer

export const AwsCodeBuildProjectEnvironmentRegistryCredentialSchema = type({
  'Credential?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The ARN or name of credentials created using Secrets Manager.</p> <note> <p>The credential can use the name of the credentials only if they exist in your current Amazon Web Services Region. </p> </note>',
    ),
  ),
  'CredentialProvider?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The service that created the credentials to access a private Docker registry.</p> <p>The valid value,<code> SECRETS_MANAGER</code>, is for Secrets Manager.</p>',
    ),
  ),
}).describe('The credentials for access to a private registry.')

export type AwsCodeBuildProjectEnvironmentRegistryCredential =
  typeof AwsCodeBuildProjectEnvironmentRegistryCredentialSchema.infer

export const AwsCodeBuildProjectEnvironmentSchema = type({
  'Certificate?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The certificate to use with this build project.'),
  ),
  'EnvironmentVariables?': type(AwsCodeBuildProjectEnvironmentEnvironmentVariablesListSchema).and(
    type('unknown').describe(
      'A set of environment variables to make available to builds for the build project.',
    ),
  ),
  'PrivilegedMode?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether to allow the Docker daemon to run inside a Docker container. Set to <code>true</code> if the build project is used to build Docker images.',
    ),
  ),
  'ImagePullCredentialsType?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      "<p>The type of credentials CodeBuild uses to pull images in your build.</p> <p>Valid values:</p> <ul> <li> <p> <code>CODEBUILD</code> specifies that CodeBuild uses its own credentials. This requires that you modify your ECR repository policy to trust the CodeBuild service principal.</p> </li> <li> <p> <code>SERVICE_ROLE</code> specifies that CodeBuild uses your build project's service role.</p> </li> </ul> <p>When you use a cross-account or private registry image, you must use <code>SERVICE_ROLE</code> credentials. When you use an CodeBuild curated image, you must use <code>CODEBUILD</code> credentials.</p>",
    ),
  ),
  'RegistryCredential?': type(AwsCodeBuildProjectEnvironmentRegistryCredentialSchema).and(
    type('unknown').describe('The credentials for access to a private registry.'),
  ),
  'Type?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The type of build environment to use for related builds.</p> <p>The environment type <code>ARM_CONTAINER</code> is available only in Regions US East (N. Virginia), US East (Ohio), US West (Oregon), Europe (Ireland), Asia Pacific (Mumbai), Asia Pacific (Tokyo), Asia Pacific (Sydney), and Europe (Frankfurt).</p> <p>The environment type <code>LINUX_CONTAINER</code> with compute type build.general1.2xlarge is available only in Regions US East (N. Virginia), US East (N. Virginia), US West (Oregon), Canada (Central), Europe (Ireland), Europe (London), Europe (Frankfurt), Asia Pacific (Tokyo), Asia Pacific (Seoul), Asia Pacific (Singapore), Asia Pacific (Sydney), China (Beijing), and China (Ningxia).</p> <p>The environment type <code>LINUX_GPU_CONTAINER</code> is available only in Regions US East (N. Virginia), US East (N. Virginia), US West (Oregon), Canada (Central), Europe (Ireland), Europe (London), Europe (Frankfurt), Asia Pacific (Tokyo), Asia Pacific (Seoul), Asia Pacific (Singapore), Asia Pacific (Sydney), China (Beijing), and China (Ningxia).</p> <p>Valid values: <code>WINDOWS_CONTAINER</code> | <code>LINUX_CONTAINER</code> | <code>LINUX_GPU_CONTAINER</code> | <code>ARM_CONTAINER</code> </p>',
    ),
  ),
}).describe('Information about the build environment for this build project.')

export type AwsCodeBuildProjectEnvironment = typeof AwsCodeBuildProjectEnvironmentSchema.infer

export const AwsCodeBuildProjectSourceSchema = type({
  'Type?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The type of repository that contains the source code to be built. Valid values are:</p> <ul> <li> <p> <code>BITBUCKET</code> - The source code is in a Bitbucket repository.</p> </li> <li> <p> <code>CODECOMMIT</code> - The source code is in an CodeCommit repository.</p> </li> <li> <p> <code>CODEPIPELINE</code> - The source code settings are specified in the source action of a pipeline in CodePipeline.</p> </li> <li> <p> <code>GITHUB</code> - The source code is in a GitHub repository.</p> </li> <li> <p> <code>GITHUB_ENTERPRISE</code> - The source code is in a GitHub Enterprise repository.</p> </li> <li> <p> <code>NO_SOURCE</code> - The project does not have input source code.</p> </li> <li> <p> <code>S3</code> - The source code is in an S3 input bucket. </p> </li> </ul>',
    ),
  ),
  'Location?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      "<p>Information about the location of the source code to be built.</p> <p>Valid values include:</p> <ul> <li> <p>For source code settings that are specified in the source action of a pipeline in CodePipeline, location should not be specified. If it is specified, CodePipeline ignores it. This is because CodePipeline uses the settings in a pipeline's source action instead of this value.</p> </li> <li> <p>For source code in an CodeCommit repository, the HTTPS clone URL to the repository that contains the source code and the build spec file (for example, <code>https://git-codecommit.region-ID.amazonaws.com/v1/repos/repo-name</code> ).</p> </li> <li> <p>For source code in an S3 input bucket, one of the following.</p> <ul> <li> <p>The path to the ZIP file that contains the source code (for example, <code>bucket-name/path/to/object-name.zip</code>).</p> </li> <li> <p> The path to the folder that contains the source code (for example, <code>bucket-name/path/to/source-code/folder/</code>).</p> </li> </ul> </li> <li> <p>For source code in a GitHub repository, the HTTPS clone URL to the repository that contains the source and the build spec file.</p> </li> <li> <p>For source code in a Bitbucket repository, the HTTPS clone URL to the repository that contains the source and the build spec file. </p> </li> </ul>",
    ),
  ),
  'GitCloneDepth?': type(IntegerSchema).and(
    type('unknown').describe('Information about the Git clone depth for the build project.'),
  ),
  'InsecureSsl?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether to ignore SSL warnings while connecting to the project source code.',
    ),
  ),
}).describe('Information about the build input source code for this build project.')

export type AwsCodeBuildProjectSource = typeof AwsCodeBuildProjectSourceSchema.infer

export const AwsCodeBuildProjectLogsConfigCloudWatchLogsDetailsSchema = type({
  'GroupName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The group name of the logs in CloudWatch Logs.'),
  ),
  'Status?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The current status of the logs in CloudWatch Logs for a build project.',
    ),
  ),
  'StreamName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The prefix of the stream name of the CloudWatch Logs.'),
  ),
}).describe('Information about CloudWatch Logs for the build project.')

export type AwsCodeBuildProjectLogsConfigCloudWatchLogsDetails =
  typeof AwsCodeBuildProjectLogsConfigCloudWatchLogsDetailsSchema.infer

export const AwsCodeBuildProjectLogsConfigS3LogsDetailsSchema = type({
  'EncryptionDisabled?': type(BooleanSchema).and(
    type('unknown').describe('Whether to disable encryption of the S3 build log output.'),
  ),
  'Location?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ARN of the S3 bucket and the path prefix for S3 logs.'),
  ),
  'Status?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The current status of the S3 build logs.'),
  ),
}).describe('Information about logs built to an S3 bucket for a build project.')

export type AwsCodeBuildProjectLogsConfigS3LogsDetails =
  typeof AwsCodeBuildProjectLogsConfigS3LogsDetailsSchema.infer

export const AwsCodeBuildProjectLogsConfigDetailsSchema = type({
  'CloudWatchLogs?': type(AwsCodeBuildProjectLogsConfigCloudWatchLogsDetailsSchema).and(
    type('unknown').describe('Information about CloudWatch Logs for the build project.'),
  ),
  'S3Logs?': type(AwsCodeBuildProjectLogsConfigS3LogsDetailsSchema).and(
    type('unknown').describe('Information about logs built to an S3 bucket for a build project.'),
  ),
}).describe('Information about logs for the build project.')

export type AwsCodeBuildProjectLogsConfigDetails =
  typeof AwsCodeBuildProjectLogsConfigDetailsSchema.infer

export const NonEmptyStringListSchema = type(NonEmptyStringSchema).array()

export type NonEmptyStringList = typeof NonEmptyStringListSchema.infer

export const AwsCodeBuildProjectVpcConfigSchema = type({
  'VpcId?': type(NonEmptyStringSchema).and(type('unknown').describe('The ID of the VPC.')),
  'Subnets?': type(NonEmptyStringListSchema).and(
    type('unknown').describe('A list of one or more subnet IDs in your VPC.'),
  ),
  'SecurityGroupIds?': type(NonEmptyStringListSchema).and(
    type('unknown').describe('A list of one or more security group IDs in your VPC.'),
  ),
}).describe('Information about the VPC configuration that CodeBuild accesses.')

export type AwsCodeBuildProjectVpcConfig = typeof AwsCodeBuildProjectVpcConfigSchema.infer

export const AwsCodeBuildProjectDetailsSchema = type({
  'EncryptionKey?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The KMS key used to encrypt the build output artifacts.</p> <p>You can specify either the ARN of the KMS key or, if available, the KMS key alias (using the format alias/alias-name). </p>',
    ),
  ),
  'Artifacts?': type(AwsCodeBuildProjectArtifactsListSchema).and(
    type('unknown').describe('Information about the build artifacts for the CodeBuild project.'),
  ),
  'Environment?': type(AwsCodeBuildProjectEnvironmentSchema).and(
    type('unknown').describe('Information about the build environment for this build project.'),
  ),
  'Name?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the build project.'),
  ),
  'Source?': type(AwsCodeBuildProjectSourceSchema).and(
    type('unknown').describe(
      'Information about the build input source code for this build project.',
    ),
  ),
  'ServiceRole?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The ARN of the IAM role that enables CodeBuild to interact with dependent Amazon Web Services services on behalf of the Amazon Web Services account.',
    ),
  ),
  'LogsConfig?': type(AwsCodeBuildProjectLogsConfigDetailsSchema).and(
    type('unknown').describe('Information about logs for the build project.'),
  ),
  'VpcConfig?': type(AwsCodeBuildProjectVpcConfigSchema).and(
    type('unknown').describe('Information about the VPC configuration that CodeBuild accesses.'),
  ),
  'SecondaryArtifacts?': type(AwsCodeBuildProjectArtifactsListSchema).and(
    type('unknown').describe(
      'Information about the secondary artifacts for the CodeBuild project.',
    ),
  ),
}).describe('Information about an CodeBuild project.')

export type AwsCodeBuildProjectDetails = typeof AwsCodeBuildProjectDetailsSchema.infer

export const AwsCloudFrontDistributionCacheBehaviorSchema = type({
  'ViewerProtocolPolicy?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The protocol that viewers can use to access the files in an origin. You can specify the following options:</p> <ul> <li> <p> <code>allow-all</code> - Viewers can use HTTP or HTTPS.</p> </li> <li> <p> <code>redirect-to-https</code> - CloudFront responds to HTTP requests with an HTTP status code of 301 (Moved Permanently) and the HTTPS URL. The viewer then uses the new URL to resubmit.</p> </li> <li> <p> <code>https-only</code> - CloudFront responds to HTTP request with an HTTP status code of 403 (Forbidden).</p> </li> </ul>',
    ),
  ),
}).describe('Information about a cache behavior for the distribution.')

export type AwsCloudFrontDistributionCacheBehavior =
  typeof AwsCloudFrontDistributionCacheBehaviorSchema.infer

export const AwsCloudFrontDistributionCacheBehaviorsItemListSchema = type(
  AwsCloudFrontDistributionCacheBehaviorSchema,
).array()

export type AwsCloudFrontDistributionCacheBehaviorsItemList =
  typeof AwsCloudFrontDistributionCacheBehaviorsItemListSchema.infer

export const AwsCloudFrontDistributionCacheBehaviorsSchema = type({
  'Items?': type(AwsCloudFrontDistributionCacheBehaviorsItemListSchema).and(
    type('unknown').describe('The cache behaviors for the distribution.'),
  ),
}).describe('Provides information about caching for the CloudFront distribution.')

export type AwsCloudFrontDistributionCacheBehaviors =
  typeof AwsCloudFrontDistributionCacheBehaviorsSchema.infer

export const AwsCloudFrontDistributionDefaultCacheBehaviorSchema = type({
  'ViewerProtocolPolicy?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The protocol that viewers can use to access the files in an origin. You can specify the following options:</p> <ul> <li> <p> <code>allow-all</code> - Viewers can use HTTP or HTTPS.</p> </li> <li> <p> <code>redirect-to-https</code> - CloudFront responds to HTTP requests with an HTTP status code of 301 (Moved Permanently) and the HTTPS URL. The viewer then uses the new URL to resubmit.</p> </li> <li> <p> <code>https-only</code> - CloudFront responds to HTTP request with an HTTP status code of 403 (Forbidden).</p> </li> </ul>',
    ),
  ),
}).describe(
  'Contains information about the default cache configuration for the CloudFront distribution.',
)

export type AwsCloudFrontDistributionDefaultCacheBehavior =
  typeof AwsCloudFrontDistributionDefaultCacheBehaviorSchema.infer

export const AwsCloudFrontDistributionLoggingSchema = type({
  'Bucket?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The S3 bucket to store the access logs in.'),
  ),
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'With this field, you can enable or disable the selected distribution.',
    ),
  ),
  'IncludeCookies?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether you want CloudFront to include cookies in access logs.',
    ),
  ),
  'Prefix?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'An optional string that you want CloudFront to use as a prefix to the access log filenames for this distribution.',
    ),
  ),
}).describe(
  'A complex type that controls whether access logs are written for the CloudFront distribution.',
)

export type AwsCloudFrontDistributionLogging = typeof AwsCloudFrontDistributionLoggingSchema.infer

export const AwsCloudFrontDistributionOriginS3OriginConfigSchema = type({
  'OriginAccessIdentity?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The CloudFront origin access identity to associate with the origin.'),
  ),
}).describe(
  'Information about an origin that is an Amazon S3 bucket that is not configured with static website hosting.',
)

export type AwsCloudFrontDistributionOriginS3OriginConfig =
  typeof AwsCloudFrontDistributionOriginS3OriginConfigSchema.infer

export const AwsCloudFrontDistributionOriginSslProtocolsSchema = type({
  'Items?': type(NonEmptyStringListSchema).and(
    type('unknown').describe(
      'A list that contains allowed SSL/TLS protocols for this distribution. ',
    ),
  ),
  'Quantity?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of SSL/TLS protocols that you want to allow CloudFront to use when establishing an HTTPS connection with this origin. ',
    ),
  ),
}).describe(
  'A complex type that contains information about the SSL/TLS protocols that CloudFront can use when establishing an HTTPS connection with your origin. ',
)

export type AwsCloudFrontDistributionOriginSslProtocols =
  typeof AwsCloudFrontDistributionOriginSslProtocolsSchema.infer

export const AwsCloudFrontDistributionOriginCustomOriginConfigSchema = type({
  'HttpPort?': type(IntegerSchema).and(
    type('unknown').describe('The HTTP port that CloudFront uses to connect to the origin. '),
  ),
  'HttpsPort?': type(IntegerSchema).and(
    type('unknown').describe('The HTTPS port that CloudFront uses to connect to the origin. '),
  ),
  'OriginKeepaliveTimeout?': type(IntegerSchema).and(
    type('unknown').describe(
      'Specifies how long, in seconds, CloudFront persists its connection to the origin. ',
    ),
  ),
  'OriginProtocolPolicy?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'Specifies the protocol (HTTP or HTTPS) that CloudFront uses to connect to the origin. ',
    ),
  ),
  'OriginReadTimeout?': type(IntegerSchema).and(
    type('unknown').describe(
      'Specifies how long, in seconds, CloudFront waits for a response from the origin. ',
    ),
  ),
  'OriginSslProtocols?': type(AwsCloudFrontDistributionOriginSslProtocolsSchema).and(
    type('unknown').describe(
      'Specifies the minimum SSL/TLS protocol that CloudFront uses when connecting to your origin over HTTPS. ',
    ),
  ),
}).describe(
  'A custom origin. A custom origin is any origin that is not an Amazon S3 bucket, with one exception. An Amazon S3 bucket that is <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/WebsiteHosting.html">configured with static website hosting</a> is a custom origin. ',
)

export type AwsCloudFrontDistributionOriginCustomOriginConfig =
  typeof AwsCloudFrontDistributionOriginCustomOriginConfigSchema.infer

export const AwsCloudFrontDistributionOriginItemSchema = type({
  'DomainName?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'Amazon S3 origins: The DNS name of the S3 bucket from which you want CloudFront to get objects for this origin.',
    ),
  ),
  'Id?': type(NonEmptyStringSchema).and(
    type('unknown').describe('A unique identifier for the origin or origin group.'),
  ),
  'OriginPath?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'An optional element that causes CloudFront to request your content from a directory in your Amazon S3 bucket or your custom origin.',
    ),
  ),
  'S3OriginConfig?': type(AwsCloudFrontDistributionOriginS3OriginConfigSchema).and(
    type('unknown').describe(
      'An origin that is an S3 bucket that is not configured with static website hosting.',
    ),
  ),
  'CustomOriginConfig?': type(AwsCloudFrontDistributionOriginCustomOriginConfigSchema).and(
    type('unknown').describe(
      'An origin that is not an Amazon S3 bucket, with one exception. If the Amazon S3 bucket is configured with static website hosting, use this attribute. If the Amazon S3 bucket is not configured with static website hosting, use the <code>S3OriginConfig</code> type instead. ',
    ),
  ),
}).describe(
  'A complex type that describes the Amazon S3 bucket, HTTP server (for example, a web server), AWS Elemental MediaStore, or other server from which CloudFront gets your files.',
)

export type AwsCloudFrontDistributionOriginItem =
  typeof AwsCloudFrontDistributionOriginItemSchema.infer

export const AwsCloudFrontDistributionOriginItemListSchema = type(
  AwsCloudFrontDistributionOriginItemSchema,
).array()

export type AwsCloudFrontDistributionOriginItemList =
  typeof AwsCloudFrontDistributionOriginItemListSchema.infer

export const AwsCloudFrontDistributionOriginsSchema = type({
  'Items?': type(AwsCloudFrontDistributionOriginItemListSchema).and(
    type('unknown').describe(
      'A complex type that contains origins or origin groups for this distribution.',
    ),
  ),
}).describe(
  'A complex type that contains information about origins and origin groups for this CloudFront distribution.',
)

export type AwsCloudFrontDistributionOrigins = typeof AwsCloudFrontDistributionOriginsSchema.infer

export const AwsCloudFrontDistributionOriginGroupFailoverStatusCodesItemListSchema =
  type(IntegerSchema).array()

export type AwsCloudFrontDistributionOriginGroupFailoverStatusCodesItemList =
  typeof AwsCloudFrontDistributionOriginGroupFailoverStatusCodesItemListSchema.infer

export const AwsCloudFrontDistributionOriginGroupFailoverStatusCodesSchema = type({
  'Items?': type(AwsCloudFrontDistributionOriginGroupFailoverStatusCodesItemListSchema).and(
    type('unknown').describe(
      'The list of status code values that can cause a failover to the next origin.',
    ),
  ),
  'Quantity?': type(IntegerSchema).and(
    type('unknown').describe('The number of status codes that can cause a failover.'),
  ),
}).describe('The status codes that cause an origin group to fail over.')

export type AwsCloudFrontDistributionOriginGroupFailoverStatusCodes =
  typeof AwsCloudFrontDistributionOriginGroupFailoverStatusCodesSchema.infer

export const AwsCloudFrontDistributionOriginGroupFailoverSchema = type({
  'StatusCodes?': type(AwsCloudFrontDistributionOriginGroupFailoverStatusCodesSchema).and(
    type('unknown').describe(
      'Information about the status codes that cause an origin group to fail over.',
    ),
  ),
}).describe('Provides information about when an origin group fails over.')

export type AwsCloudFrontDistributionOriginGroupFailover =
  typeof AwsCloudFrontDistributionOriginGroupFailoverSchema.infer

export const AwsCloudFrontDistributionOriginGroupSchema = type({
  'FailoverCriteria?': type(AwsCloudFrontDistributionOriginGroupFailoverSchema).and(
    type('unknown').describe('Provides the criteria for an origin group to fail over.'),
  ),
}).describe('Information about an origin group for the CloudFront distribution.')

export type AwsCloudFrontDistributionOriginGroup =
  typeof AwsCloudFrontDistributionOriginGroupSchema.infer

export const AwsCloudFrontDistributionOriginGroupsItemListSchema = type(
  AwsCloudFrontDistributionOriginGroupSchema,
).array()

export type AwsCloudFrontDistributionOriginGroupsItemList =
  typeof AwsCloudFrontDistributionOriginGroupsItemListSchema.infer

export const AwsCloudFrontDistributionOriginGroupsSchema = type({
  'Items?': type(AwsCloudFrontDistributionOriginGroupsItemListSchema).and(
    type('unknown').describe('The list of origin groups.'),
  ),
}).describe(
  'Provides information about origin groups that are associated with the CloudFront distribution.',
)

export type AwsCloudFrontDistributionOriginGroups =
  typeof AwsCloudFrontDistributionOriginGroupsSchema.infer

export const AwsCloudFrontDistributionViewerCertificateSchema = type({
  'AcmCertificateArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The ARN of the ACM certificate. Used if the certificate is stored in ACM. If you provide an ACM certificate ARN, you must also provide <code>MinimumCertificateVersion</code> and <code>SslSupportMethod</code>.',
    ),
  ),
  'Certificate?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The identifier of the certificate. Note that in CloudFront, this attribute is deprecated.',
    ),
  ),
  'CertificateSource?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The source of the certificate identified by <code>Certificate</code>. Note that in CloudFront, this attribute is deprecated.',
    ),
  ),
  'CloudFrontDefaultCertificate?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether the distribution uses the CloudFront domain name. If set to <code>false</code>, then you provide either <code>AcmCertificateArn</code> or <code>IamCertificateId</code>.',
    ),
  ),
  'IamCertificateId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The identifier of the IAM certificate. Used if the certificate is stored in IAM. If you provide <code>IamCertificateId</code>, then you also must provide <code>MinimumProtocolVersion</code> and <code>SslSupportMethod</code>.',
    ),
  ),
  'MinimumProtocolVersion?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The security policy that CloudFront uses for HTTPS connections with viewers. If <code>SslSupportMethod</code> is <code>sni-only</code>, then <code>MinimumProtocolVersion</code> must be <code>TLSv1</code> or higher.',
    ),
  ),
  'SslSupportMethod?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The viewers that the distribution accepts HTTPS connections from.'),
  ),
}).describe(
  'Provides information about the TLS/SSL configuration that the CloudFront distribution uses to communicate with viewers.',
)

export type AwsCloudFrontDistributionViewerCertificate =
  typeof AwsCloudFrontDistributionViewerCertificateSchema.infer

export const AwsCloudFrontDistributionDetailsSchema = type({
  'CacheBehaviors?': type(AwsCloudFrontDistributionCacheBehaviorsSchema).and(
    type('unknown').describe(
      'Provides information about the cache configuration for the distribution.',
    ),
  ),
  'DefaultCacheBehavior?': type(AwsCloudFrontDistributionDefaultCacheBehaviorSchema).and(
    type('unknown').describe('The default cache behavior for the configuration.'),
  ),
  'DefaultRootObject?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The object that CloudFront sends in response to requests from the origin (for example, index.html) when a viewer requests the root URL for the distribution (http://www.example.com) instead of an object in your distribution (http://www.example.com/product-description.html). ',
    ),
  ),
  'DomainName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The domain name corresponding to the distribution.'),
  ),
  'ETag?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The entity tag is a hash of the object.'),
  ),
  'LastModifiedTime?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>Indicates when that the distribution was last modified.</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
  'Logging?': type(AwsCloudFrontDistributionLoggingSchema).and(
    type('unknown').describe(
      'A complex type that controls whether access logs are written for the distribution.',
    ),
  ),
  'Origins?': type(AwsCloudFrontDistributionOriginsSchema).and(
    type('unknown').describe(
      'A complex type that contains information about origins for this distribution.',
    ),
  ),
  'OriginGroups?': type(AwsCloudFrontDistributionOriginGroupsSchema).and(
    type('unknown').describe('Provides information about the origin groups in the distribution.'),
  ),
  'ViewerCertificate?': type(AwsCloudFrontDistributionViewerCertificateSchema).and(
    type('unknown').describe(
      'Provides information about the TLS/SSL configuration that the distribution uses to communicate with viewers.',
    ),
  ),
  'Status?': type(NonEmptyStringSchema).and(
    type('unknown').describe('Indicates the current status of the distribution.'),
  ),
  'WebAclId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'A unique identifier that specifies the WAF web ACL, if any, to associate with this distribution.',
    ),
  ),
}).describe('A CloudFront distribution configuration.')

export type AwsCloudFrontDistributionDetails = typeof AwsCloudFrontDistributionDetailsSchema.infer

export const AwsEc2InstanceNetworkInterfacesDetailsSchema = type({
  'NetworkInterfaceId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The identifier of the network interface. The details are in a corresponding <code>AwsEc2NetworkInterfacesDetails</code> object.',
    ),
  ),
}).describe('Identifies a network interface for the Amazon EC2 instance.')

export type AwsEc2InstanceNetworkInterfacesDetails =
  typeof AwsEc2InstanceNetworkInterfacesDetailsSchema.infer

export const AwsEc2InstanceNetworkInterfacesListSchema = type(
  AwsEc2InstanceNetworkInterfacesDetailsSchema,
).array()

export type AwsEc2InstanceNetworkInterfacesList =
  typeof AwsEc2InstanceNetworkInterfacesListSchema.infer

export const AwsEc2InstanceMetadataOptionsSchema = type({
  'HttpEndpoint?': type(NonEmptyStringSchema).and(
    type('unknown').describe('Enables or disables the HTTP metadata endpoint on the instance. '),
  ),
  'HttpProtocolIpv6?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'Enables or disables the IPv6 endpoint for the instance metadata service. ',
    ),
  ),
  'HttpPutResponseHopLimit?': type(IntegerSchema).and(
    type('unknown').describe(
      'The desired HTTP PUT response hop limit for instance metadata requests. The larger the number, the further instance metadata requests can travel. ',
    ),
  ),
  'HttpTokens?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The state of token usage for your instance metadata requests. '),
  ),
  'InstanceMetadataTags?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'Specifies whether to allow access to instance tags from the instance metadata. ',
    ),
  ),
}).describe('Metadata options that allow you to configure and secure the Amazon EC2 instance.')

export type AwsEc2InstanceMetadataOptions = typeof AwsEc2InstanceMetadataOptionsSchema.infer

export const AwsEc2InstanceMonitoringDetailsSchema = type({
  'State?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      ' Indicates whether detailed monitoring is turned on. Otherwise, basic monitoring is turned on. ',
    ),
  ),
}).describe(' The type of monitoring that’s turned on for an Amazon EC2 instance. ')

export type AwsEc2InstanceMonitoringDetails = typeof AwsEc2InstanceMonitoringDetailsSchema.infer

export const AwsEc2InstanceDetailsSchema = type({
  'Type?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The instance type of the instance. '),
  ),
  'ImageId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The Amazon Machine Image (AMI) ID of the instance.'),
  ),
  'IpV4Addresses?': type(StringListSchema).and(
    type('unknown').describe('The IPv4 addresses associated with the instance.'),
  ),
  'IpV6Addresses?': type(StringListSchema).and(
    type('unknown').describe('The IPv6 addresses associated with the instance.'),
  ),
  'KeyName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The key name associated with the instance.'),
  ),
  'IamInstanceProfileArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The IAM profile ARN of the instance.'),
  ),
  'VpcId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The identifier of the VPC that the instance was launched in.'),
  ),
  'SubnetId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The identifier of the subnet that the instance was launched in.'),
  ),
  'LaunchedAt?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>Indicates when the instance was launched.</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
  'NetworkInterfaces?': type(AwsEc2InstanceNetworkInterfacesListSchema).and(
    type('unknown').describe(
      'The identifiers of the network interfaces for the EC2 instance. The details for each network interface are in a corresponding <code>AwsEc2NetworkInterfacesDetails</code> object.',
    ),
  ),
  'VirtualizationType?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The virtualization type of the Amazon Machine Image (AMI) required to launch the instance. ',
    ),
  ),
  'MetadataOptions?': type(AwsEc2InstanceMetadataOptionsSchema).and(
    type('unknown').describe('Details about the metadata options for the Amazon EC2 instance. '),
  ),
  'Monitoring?': type(AwsEc2InstanceMonitoringDetailsSchema).and(
    type('unknown').describe(
      ' Describes the type of monitoring that’s turned on for an instance. ',
    ),
  ),
}).describe('The details of an Amazon EC2 instance.')

export type AwsEc2InstanceDetails = typeof AwsEc2InstanceDetailsSchema.infer

export const AwsEc2NetworkInterfaceAttachmentSchema = type({
  'AttachTime?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>Indicates when the attachment initiated.</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
  'AttachmentId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The identifier of the network interface attachment'),
  ),
  'DeleteOnTermination?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether the network interface is deleted when the instance is terminated.',
    ),
  ),
  'DeviceIndex?': type(IntegerSchema).and(
    type('unknown').describe(
      'The device index of the network interface attachment on the instance.',
    ),
  ),
  'InstanceId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ID of the instance.'),
  ),
  'InstanceOwnerId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The Amazon Web Services account ID of the owner of the instance.'),
  ),
  'Status?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The attachment state.</p> <p>Valid values: <code>attaching</code> | <code>attached</code> | <code>detaching</code> | <code>detached</code> </p>',
    ),
  ),
}).describe('Information about the network interface attachment.')

export type AwsEc2NetworkInterfaceAttachment = typeof AwsEc2NetworkInterfaceAttachmentSchema.infer

export const AwsEc2NetworkInterfaceSecurityGroupSchema = type({
  'GroupName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the security group.'),
  ),
  'GroupId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ID of the security group.'),
  ),
}).describe('A security group associated with the network interface.')

export type AwsEc2NetworkInterfaceSecurityGroup =
  typeof AwsEc2NetworkInterfaceSecurityGroupSchema.infer

export const AwsEc2NetworkInterfaceSecurityGroupListSchema = type(
  AwsEc2NetworkInterfaceSecurityGroupSchema,
).array()

export type AwsEc2NetworkInterfaceSecurityGroupList =
  typeof AwsEc2NetworkInterfaceSecurityGroupListSchema.infer

export const AwsEc2NetworkInterfaceIpV6AddressDetailSchema = type({
  'IpV6Address?': type(NonEmptyStringSchema).and(type('unknown').describe('The IPV6 address.')),
}).describe(
  'Provides information about an IPV6 address that is associated with the network interface.',
)

export type AwsEc2NetworkInterfaceIpV6AddressDetail =
  typeof AwsEc2NetworkInterfaceIpV6AddressDetailSchema.infer

export const AwsEc2NetworkInterfaceIpV6AddressListSchema = type(
  AwsEc2NetworkInterfaceIpV6AddressDetailSchema,
).array()

export type AwsEc2NetworkInterfaceIpV6AddressList =
  typeof AwsEc2NetworkInterfaceIpV6AddressListSchema.infer

export const AwsEc2NetworkInterfacePrivateIpAddressDetailSchema = type({
  'PrivateIpAddress?': type(NonEmptyStringSchema).and(type('unknown').describe('The IP address.')),
  'PrivateDnsName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The private DNS name for the IP address.'),
  ),
}).describe('Provides information about a private IPv4 address that is with the network interface.')

export type AwsEc2NetworkInterfacePrivateIpAddressDetail =
  typeof AwsEc2NetworkInterfacePrivateIpAddressDetailSchema.infer

export const AwsEc2NetworkInterfacePrivateIpAddressListSchema = type(
  AwsEc2NetworkInterfacePrivateIpAddressDetailSchema,
).array()

export type AwsEc2NetworkInterfacePrivateIpAddressList =
  typeof AwsEc2NetworkInterfacePrivateIpAddressListSchema.infer

export const AwsEc2NetworkInterfaceDetailsSchema = type({
  'Attachment?': type(AwsEc2NetworkInterfaceAttachmentSchema).and(
    type('unknown').describe('The network interface attachment.'),
  ),
  'NetworkInterfaceId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ID of the network interface.'),
  ),
  'SecurityGroups?': type(AwsEc2NetworkInterfaceSecurityGroupListSchema).and(
    type('unknown').describe('Security groups for the network interface.'),
  ),
  'SourceDestCheck?': type(BooleanSchema).and(
    type('unknown').describe('Indicates whether traffic to or from the instance is validated.'),
  ),
  'IpV6Addresses?': type(AwsEc2NetworkInterfaceIpV6AddressListSchema).and(
    type('unknown').describe('The IPv6 addresses associated with the network interface.'),
  ),
  'PrivateIpAddresses?': type(AwsEc2NetworkInterfacePrivateIpAddressListSchema).and(
    type('unknown').describe('The private IPv4 addresses associated with the network interface.'),
  ),
  'PublicDnsName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The public DNS name of the network interface.'),
  ),
  'PublicIp?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The address of the Elastic IP address bound to the network interface.',
    ),
  ),
}).describe('Details about the network interface')

export type AwsEc2NetworkInterfaceDetails = typeof AwsEc2NetworkInterfaceDetailsSchema.infer

export const AwsEc2SecurityGroupUserIdGroupPairSchema = type({
  'GroupId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ID of the security group.'),
  ),
  'GroupName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the security group.'),
  ),
  'PeeringStatus?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The status of a VPC peering connection, if applicable.'),
  ),
  'UserId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The ID of an Amazon Web Services account.</p> <p>For a referenced security group in another VPC, the account ID of the referenced security group is returned in the response. If the referenced security group is deleted, this value is not returned.</p> <p>[EC2-Classic] Required when adding or removing rules that reference a security group in another VPC. </p>',
    ),
  ),
  'VpcId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ID of the VPC for the referenced security group, if applicable.'),
  ),
  'VpcPeeringConnectionId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ID of the VPC peering connection, if applicable.'),
  ),
}).describe('A relationship between a security group and a user.')

export type AwsEc2SecurityGroupUserIdGroupPair =
  typeof AwsEc2SecurityGroupUserIdGroupPairSchema.infer

export const AwsEc2SecurityGroupUserIdGroupPairListSchema = type(
  AwsEc2SecurityGroupUserIdGroupPairSchema,
).array()

export type AwsEc2SecurityGroupUserIdGroupPairList =
  typeof AwsEc2SecurityGroupUserIdGroupPairListSchema.infer

export const AwsEc2SecurityGroupIpRangeSchema = type({
  'CidrIp?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The IPv4 CIDR range. You can specify either a CIDR range or a source security group, but not both. To specify a single IPv4 address, use the /32 prefix length.',
    ),
  ),
}).describe('A range of IPv4 addresses.')

export type AwsEc2SecurityGroupIpRange = typeof AwsEc2SecurityGroupIpRangeSchema.infer

export const AwsEc2SecurityGroupIpRangeListSchema = type(AwsEc2SecurityGroupIpRangeSchema).array()

export type AwsEc2SecurityGroupIpRangeList = typeof AwsEc2SecurityGroupIpRangeListSchema.infer

export const AwsEc2SecurityGroupIpv6RangeSchema = type({
  'CidrIpv6?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The IPv6 CIDR range. You can specify either a CIDR range or a source security group, but not both. To specify a single IPv6 address, use the /128 prefix length.',
    ),
  ),
}).describe('A range of IPv6 addresses.')

export type AwsEc2SecurityGroupIpv6Range = typeof AwsEc2SecurityGroupIpv6RangeSchema.infer

export const AwsEc2SecurityGroupIpv6RangeListSchema = type(
  AwsEc2SecurityGroupIpv6RangeSchema,
).array()

export type AwsEc2SecurityGroupIpv6RangeList = typeof AwsEc2SecurityGroupIpv6RangeListSchema.infer

export const AwsEc2SecurityGroupPrefixListIdSchema = type({
  'PrefixListId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ID of the prefix.'),
  ),
}).describe('A prefix list ID.')

export type AwsEc2SecurityGroupPrefixListId = typeof AwsEc2SecurityGroupPrefixListIdSchema.infer

export const AwsEc2SecurityGroupPrefixListIdListSchema = type(
  AwsEc2SecurityGroupPrefixListIdSchema,
).array()

export type AwsEc2SecurityGroupPrefixListIdList =
  typeof AwsEc2SecurityGroupPrefixListIdListSchema.infer

export const AwsEc2SecurityGroupIpPermissionSchema = type({
  'IpProtocol?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The IP protocol name (<code>tcp</code>, <code>udp</code>, <code>icmp</code>, <code>icmpv6</code>) or number.</p> <p>[VPC only] Use <code>-1</code> to specify all protocols.</p> <p>When authorizing security group rules, specifying <code>-1</code> or a protocol number other than <code>tcp</code>, <code>udp</code>, <code>icmp</code>, or <code>icmpv6</code> allows traffic on all ports, regardless of any port range you specify.</p> <p>For <code>tcp</code>, <code>udp</code>, and <code>icmp</code>, you must specify a port range.</p> <p>For <code>icmpv6</code>, the port range is optional. If you omit the port range, traffic for all types and codes is allowed. </p>',
    ),
  ),
  'FromPort?': type(IntegerSchema).and(
    type('unknown').describe(
      '<p>The start of the port range for the TCP and UDP protocols, or an ICMP/ICMPv6 type number.</p> <p>A value of -1 indicates all ICMP/ICMPv6 types. If you specify all ICMP/ICMPv6 types, you must specify all codes. </p>',
    ),
  ),
  'ToPort?': type(IntegerSchema).and(
    type('unknown').describe(
      '<p>The end of the port range for the TCP and UDP protocols, or an ICMP/ICMPv6 code.</p> <p>A value of <code>-1</code> indicates all ICMP/ICMPv6 codes. If you specify all ICMP/ICMPv6 types, you must specify all codes.</p>',
    ),
  ),
  'UserIdGroupPairs?': type(AwsEc2SecurityGroupUserIdGroupPairListSchema).and(
    type('unknown').describe('The security group and Amazon Web Services account ID pairs.'),
  ),
  'IpRanges?': type(AwsEc2SecurityGroupIpRangeListSchema).and(
    type('unknown').describe('The IPv4 ranges.'),
  ),
  'Ipv6Ranges?': type(AwsEc2SecurityGroupIpv6RangeListSchema).and(
    type('unknown').describe('The IPv6 ranges.'),
  ),
  'PrefixListIds?': type(AwsEc2SecurityGroupPrefixListIdListSchema).and(
    type('unknown').describe(
      '[VPC only] The prefix list IDs for an Amazon Web Services service. With outbound rules, this is the Amazon Web Services service to access through a VPC endpoint from instances associated with the security group.',
    ),
  ),
}).describe('An IP permission for an EC2 security group.')

export type AwsEc2SecurityGroupIpPermission = typeof AwsEc2SecurityGroupIpPermissionSchema.infer

export const AwsEc2SecurityGroupIpPermissionListSchema = type(
  AwsEc2SecurityGroupIpPermissionSchema,
).array()

export type AwsEc2SecurityGroupIpPermissionList =
  typeof AwsEc2SecurityGroupIpPermissionListSchema.infer

export const AwsEc2SecurityGroupDetailsSchema = type({
  'GroupName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the security group.'),
  ),
  'GroupId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ID of the security group.'),
  ),
  'OwnerId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account ID of the owner of the security group.',
    ),
  ),
  'VpcId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('[VPC only] The ID of the VPC for the security group.'),
  ),
  'IpPermissions?': type(AwsEc2SecurityGroupIpPermissionListSchema).and(
    type('unknown').describe('The inbound rules associated with the security group.'),
  ),
  'IpPermissionsEgress?': type(AwsEc2SecurityGroupIpPermissionListSchema).and(
    type('unknown').describe('[VPC only] The outbound rules associated with the security group.'),
  ),
}).describe('Details about an Amazon EC2 security group.')

export type AwsEc2SecurityGroupDetails = typeof AwsEc2SecurityGroupDetailsSchema.infer

export const AwsEc2VolumeAttachmentSchema = type({
  'AttachTime?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The datetime when the attachment initiated.'),
  ),
  'DeleteOnTermination?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether the EBS volume is deleted when the EC2 instance is terminated.',
    ),
  ),
  'InstanceId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The identifier of the EC2 instance.'),
  ),
  'Status?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The attachment state of the volume. Valid values are as follows:</p> <ul> <li> <p> <code>attaching</code> </p> </li> <li> <p> <code>attached</code> </p> </li> <li> <p> <code>busy</code> </p> </li> <li> <p> <code>detaching</code> </p> </li> <li> <p> <code>detached</code> </p> </li> </ul>',
    ),
  ),
}).describe('An attachment to an Amazon EC2 volume.')

export type AwsEc2VolumeAttachment = typeof AwsEc2VolumeAttachmentSchema.infer

export const AwsEc2VolumeAttachmentListSchema = type(AwsEc2VolumeAttachmentSchema).array()

export type AwsEc2VolumeAttachmentList = typeof AwsEc2VolumeAttachmentListSchema.infer

export const AwsEc2VolumeDetailsSchema = type({
  'CreateTime?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>Indicates when the volume was created.</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
  'DeviceName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The device name for the volume that is attached to the instance. '),
  ),
  'Encrypted?': type(BooleanSchema).and(
    type('unknown').describe('Specifies whether the volume is encrypted.'),
  ),
  'Size?': type(IntegerSchema).and(type('unknown').describe('The size of the volume, in GiBs.')),
  'SnapshotId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The snapshot from which the volume was created.'),
  ),
  'Status?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The volume state. Valid values are as follows:</p> <ul> <li> <p> <code>available</code> </p> </li> <li> <p> <code>creating</code> </p> </li> <li> <p> <code>deleted</code> </p> </li> <li> <p> <code>deleting</code> </p> </li> <li> <p> <code>error</code> </p> </li> <li> <p> <code>in-use</code> </p> </li> </ul>',
    ),
  ),
  'KmsKeyId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The ARN of the KMS key that was used to protect the volume encryption key for the volume.',
    ),
  ),
  'Attachments?': type(AwsEc2VolumeAttachmentListSchema).and(
    type('unknown').describe('The volume attachments.'),
  ),
  'VolumeId?': type(NonEmptyStringSchema).and(type('unknown').describe('The ID of the volume. ')),
  'VolumeType?': type(NonEmptyStringSchema).and(type('unknown').describe('The volume type. ')),
  'VolumeScanStatus?': type(NonEmptyStringSchema).and(
    type('unknown').describe('Indicates whether the volume was scanned or skipped. '),
  ),
}).describe('Details about an EC2 volume.')

export type AwsEc2VolumeDetails = typeof AwsEc2VolumeDetailsSchema.infer

export const CidrBlockAssociationSchema = type({
  'AssociationId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The association ID for the IPv4 CIDR block.'),
  ),
  'CidrBlock?': type(NonEmptyStringSchema).and(type('unknown').describe('The IPv4 CIDR block.')),
  'CidrBlockState?': type(NonEmptyStringSchema).and(
    type('unknown').describe('Information about the state of the IPv4 CIDR block.'),
  ),
}).describe('An IPv4 CIDR block association.')

export type CidrBlockAssociation = typeof CidrBlockAssociationSchema.infer

export const CidrBlockAssociationListSchema = type(CidrBlockAssociationSchema).array()

export type CidrBlockAssociationList = typeof CidrBlockAssociationListSchema.infer

export const Ipv6CidrBlockAssociationSchema = type({
  'AssociationId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The association ID for the IPv6 CIDR block.'),
  ),
  'Ipv6CidrBlock?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The IPv6 CIDR block.'),
  ),
  'CidrBlockState?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>Information about the state of the CIDR block. Valid values are as follows:</p> <ul> <li> <p> <code>associating</code> </p> </li> <li> <p> <code>associated</code> </p> </li> <li> <p> <code>disassociating</code> </p> </li> <li> <p> <code>disassociated</code> </p> </li> <li> <p> <code>failed</code> </p> </li> <li> <p> <code>failing</code> </p> </li> </ul>',
    ),
  ),
}).describe('An IPV6 CIDR block association.')

export type Ipv6CidrBlockAssociation = typeof Ipv6CidrBlockAssociationSchema.infer

export const Ipv6CidrBlockAssociationListSchema = type(Ipv6CidrBlockAssociationSchema).array()

export type Ipv6CidrBlockAssociationList = typeof Ipv6CidrBlockAssociationListSchema.infer

export const AwsEc2VpcDetailsSchema = type({
  'CidrBlockAssociationSet?': type(CidrBlockAssociationListSchema).and(
    type('unknown').describe('Information about the IPv4 CIDR blocks associated with the VPC.'),
  ),
  'Ipv6CidrBlockAssociationSet?': type(Ipv6CidrBlockAssociationListSchema).and(
    type('unknown').describe('Information about the IPv6 CIDR blocks associated with the VPC.'),
  ),
  'DhcpOptionsId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The identifier of the set of Dynamic Host Configuration Protocol (DHCP) options that are associated with the VPC. If the default options are associated with the VPC, then this is default.',
    ),
  ),
  'State?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The current state of the VPC. Valid values are <code>available</code> or <code>pending</code>.',
    ),
  ),
}).describe('Details about an EC2 VPC.')

export type AwsEc2VpcDetails = typeof AwsEc2VpcDetailsSchema.infer

export const AwsEc2EipDetailsSchema = type({
  'InstanceId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The identifier of the EC2 instance.'),
  ),
  'PublicIp?': type(NonEmptyStringSchema).and(
    type('unknown').describe('A public IP address that is associated with the EC2 instance.'),
  ),
  'AllocationId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The identifier that Amazon Web Services assigns to represent the allocation of the Elastic IP address for use with Amazon VPC.',
    ),
  ),
  'AssociationId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The identifier that represents the association of the Elastic IP address with an EC2 instance.',
    ),
  ),
  'Domain?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The domain in which to allocate the address.</p> <p>If the address is for use with EC2 instances in a VPC, then <code>Domain</code> is <code>vpc</code>. Otherwise, <code>Domain</code> is <code>standard</code>. </p>',
    ),
  ),
  'PublicIpv4Pool?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The identifier of an IP address pool. This parameter allows Amazon EC2 to select an IP address from the address pool.',
    ),
  ),
  'NetworkBorderGroup?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The name of the location from which the Elastic IP address is advertised.',
    ),
  ),
  'NetworkInterfaceId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The identifier of the network interface.'),
  ),
  'NetworkInterfaceOwnerId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account ID of the owner of the network interface.',
    ),
  ),
  'PrivateIpAddress?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The private IP address that is associated with the Elastic IP address.',
    ),
  ),
}).describe('Information about an Elastic IP address.')

export type AwsEc2EipDetails = typeof AwsEc2EipDetailsSchema.infer

export const AwsEc2SubnetDetailsSchema = type({
  'AssignIpv6AddressOnCreation?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether to assign an IPV6 address to a network interface that is created in this subnet.',
    ),
  ),
  'AvailabilityZone?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The Availability Zone for the subnet.'),
  ),
  'AvailabilityZoneId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The identifier of the Availability Zone for the subnet.'),
  ),
  'AvailableIpAddressCount?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of available IPV4 addresses in the subnet. Does not include addresses for stopped instances.',
    ),
  ),
  'CidrBlock?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The IPV4 CIDR block that is assigned to the subnet.'),
  ),
  'DefaultForAz?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether this subnet is the default subnet for the Availability Zone.',
    ),
  ),
  'MapPublicIpOnLaunch?': type(BooleanSchema).and(
    type('unknown').describe('Whether instances in this subnet receive a public IP address.'),
  ),
  'OwnerId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The identifier of the Amazon Web Services account that owns the subnet.',
    ),
  ),
  'State?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The current state of the subnet. Valid values are <code>available</code> or <code>pending</code>.',
    ),
  ),
  'SubnetArn?': type(NonEmptyStringSchema).and(type('unknown').describe('The ARN of the subnet.')),
  'SubnetId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The identifier of the subnet.'),
  ),
  'VpcId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The identifier of the VPC that contains the subnet.'),
  ),
  'Ipv6CidrBlockAssociationSet?': type(Ipv6CidrBlockAssociationListSchema).and(
    type('unknown').describe('The IPV6 CIDR blocks that are associated with the subnet.'),
  ),
}).describe('Contains information about a subnet in Amazon EC2.')

export type AwsEc2SubnetDetails = typeof AwsEc2SubnetDetailsSchema.infer

export const AwsEc2NetworkAclAssociationSchema = type({
  'NetworkAclAssociationId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The identifier of the association between the network ACL and the subnet.',
    ),
  ),
  'NetworkAclId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The identifier of the network ACL.'),
  ),
  'SubnetId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The identifier of the subnet that is associated with the network ACL.',
    ),
  ),
}).describe('An association between the network ACL and a subnet.')

export type AwsEc2NetworkAclAssociation = typeof AwsEc2NetworkAclAssociationSchema.infer

export const AwsEc2NetworkAclAssociationListSchema = type(AwsEc2NetworkAclAssociationSchema).array()

export type AwsEc2NetworkAclAssociationList = typeof AwsEc2NetworkAclAssociationListSchema.infer

export const IcmpTypeCodeSchema = type({
  'Code?': type(IntegerSchema).and(
    type('unknown').describe(
      'The ICMP code for which to deny or allow access. To deny or allow all codes, use the value <code>-1</code>.',
    ),
  ),
  'Type?': type(IntegerSchema).and(
    type('unknown').describe(
      'The ICMP type for which to deny or allow access. To deny or allow all types, use the value <code>-1</code>.',
    ),
  ),
}).describe('An Internet Control Message Protocol (ICMP) type and code.')

export type IcmpTypeCode = typeof IcmpTypeCodeSchema.infer

export const PortRangeFromToSchema = type({
  'From?': type(IntegerSchema).and(type('unknown').describe('The first port in the port range.')),
  'To?': type(IntegerSchema).and(type('unknown').describe('The last port in the port range.')),
}).describe('A range of ports.')

export type PortRangeFromTo = typeof PortRangeFromToSchema.infer

export const AwsEc2NetworkAclEntrySchema = type({
  'CidrBlock?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The IPV4 network range for which to deny or allow access.'),
  ),
  'Egress?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether the rule is an egress rule. An egress rule is a rule that applies to traffic that leaves the subnet.',
    ),
  ),
  'IcmpTypeCode?': type(IcmpTypeCodeSchema).and(
    type('unknown').describe(
      'The Internet Control Message Protocol (ICMP) type and code for which to deny or allow access.',
    ),
  ),
  'Ipv6CidrBlock?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The IPV6 network range for which to deny or allow access.'),
  ),
  'PortRange?': type(PortRangeFromToSchema).and(
    type('unknown').describe(
      'For TCP or UDP protocols, the range of ports that the rule applies to.',
    ),
  ),
  'Protocol?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The protocol that the rule applies to. To deny or allow access to all protocols, use the value <code>-1</code>.',
    ),
  ),
  'RuleAction?': type(NonEmptyStringSchema).and(
    type('unknown').describe('Whether the rule is used to allow access or deny access.'),
  ),
  'RuleNumber?': type(IntegerSchema).and(
    type('unknown').describe('The rule number. The rules are processed in order by their number.'),
  ),
}).describe(
  'A rule for the network ACL. Each rule allows or denies access based on the IP address, traffic direction, port, and protocol.',
)

export type AwsEc2NetworkAclEntry = typeof AwsEc2NetworkAclEntrySchema.infer

export const AwsEc2NetworkAclEntryListSchema = type(AwsEc2NetworkAclEntrySchema).array()

export type AwsEc2NetworkAclEntryList = typeof AwsEc2NetworkAclEntryListSchema.infer

export const AwsEc2NetworkAclDetailsSchema = type({
  'IsDefault?': type(BooleanSchema).and(
    type('unknown').describe('Whether this is the default network ACL for the VPC.'),
  ),
  'NetworkAclId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The identifier of the network ACL.'),
  ),
  'OwnerId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The identifier of the Amazon Web Services account that owns the network ACL.',
    ),
  ),
  'VpcId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The identifier of the VPC for the network ACL.'),
  ),
  'Associations?': type(AwsEc2NetworkAclAssociationListSchema).and(
    type('unknown').describe('Associations between the network ACL and subnets.'),
  ),
  'Entries?': type(AwsEc2NetworkAclEntryListSchema).and(
    type('unknown').describe('The set of rules in the network ACL.'),
  ),
}).describe('Contains details about an Amazon EC2 network access control list (ACL).')

export type AwsEc2NetworkAclDetails = typeof AwsEc2NetworkAclDetailsSchema.infer

export const AvailabilityZoneSchema = type({
  'ZoneName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the Availability Zone.'),
  ),
  'SubnetId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The ID of the subnet. You can specify one subnet per Availability Zone.',
    ),
  ),
}).describe('Information about an Availability Zone.')

export type AvailabilityZone = typeof AvailabilityZoneSchema.infer

export const AvailabilityZonesSchema = type(AvailabilityZoneSchema).array()

export type AvailabilityZones = typeof AvailabilityZonesSchema.infer

export const SecurityGroupsSchema = type(NonEmptyStringSchema).array()

export type SecurityGroups = typeof SecurityGroupsSchema.infer

export const LoadBalancerStateSchema = type({
  'Code?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The state code. The initial state of the load balancer is provisioning.</p> <p>After the load balancer is fully set up and ready to route traffic, its state is active.</p> <p>If the load balancer could not be set up, its state is failed. </p>',
    ),
  ),
  'Reason?': type(NonEmptyStringSchema).and(
    type('unknown').describe('A description of the state.'),
  ),
}).describe('Information about the state of the load balancer.')

export type LoadBalancerState = typeof LoadBalancerStateSchema.infer

export const AwsElbv2LoadBalancerAttributeSchema = type({
  'Key?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the load balancer attribute.'),
  ),
  'Value?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The value of the load balancer attribute.'),
  ),
}).describe('A load balancer attribute.')

export type AwsElbv2LoadBalancerAttribute = typeof AwsElbv2LoadBalancerAttributeSchema.infer

export const AwsElbv2LoadBalancerAttributesSchema = type(
  AwsElbv2LoadBalancerAttributeSchema,
).array()

export type AwsElbv2LoadBalancerAttributes = typeof AwsElbv2LoadBalancerAttributesSchema.infer

export const AwsElbv2LoadBalancerDetailsSchema = type({
  'AvailabilityZones?': type(AvailabilityZonesSchema).and(
    type('unknown').describe('The Availability Zones for the load balancer.'),
  ),
  'CanonicalHostedZoneId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The ID of the Amazon Route 53 hosted zone associated with the load balancer.',
    ),
  ),
  'CreatedTime?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>Indicates when the load balancer was created.</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
  'DNSName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The public DNS name of the load balancer.'),
  ),
  'IpAddressType?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The type of IP addresses used by the subnets for your load balancer. The possible values are <code>ipv4</code> (for IPv4 addresses) and <code>dualstack</code> (for IPv4 and IPv6 addresses).',
    ),
  ),
  'Scheme?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The nodes of an Internet-facing load balancer have public IP addresses.',
    ),
  ),
  'SecurityGroups?': type(SecurityGroupsSchema).and(
    type('unknown').describe('The IDs of the security groups for the load balancer.'),
  ),
  'State?': type(LoadBalancerStateSchema).and(
    type('unknown').describe('The state of the load balancer.'),
  ),
  'Type?': type(NonEmptyStringSchema).and(type('unknown').describe('The type of load balancer.')),
  'VpcId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ID of the VPC for the load balancer.'),
  ),
  'LoadBalancerAttributes?': type(AwsElbv2LoadBalancerAttributesSchema).and(
    type('unknown').describe('Attributes of the load balancer.'),
  ),
}).describe('Information about a load balancer.')

export type AwsElbv2LoadBalancerDetails = typeof AwsElbv2LoadBalancerDetailsSchema.infer

export const AwsElasticBeanstalkEnvironmentEnvironmentLinkSchema = type({
  'EnvironmentName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the linked environment.'),
  ),
  'LinkName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the environment link.'),
  ),
}).describe('Contains information about a link to another environment that is in the same group.')

export type AwsElasticBeanstalkEnvironmentEnvironmentLink =
  typeof AwsElasticBeanstalkEnvironmentEnvironmentLinkSchema.infer

export const AwsElasticBeanstalkEnvironmentEnvironmentLinksSchema = type(
  AwsElasticBeanstalkEnvironmentEnvironmentLinkSchema,
).array()

export type AwsElasticBeanstalkEnvironmentEnvironmentLinks =
  typeof AwsElasticBeanstalkEnvironmentEnvironmentLinksSchema.infer

export const AwsElasticBeanstalkEnvironmentOptionSettingSchema = type({
  'Namespace?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The type of resource that the configuration option is associated with.',
    ),
  ),
  'OptionName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the option.'),
  ),
  'ResourceName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the resource.'),
  ),
  'Value?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The value of the configuration setting.'),
  ),
}).describe('A configuration option setting for the environment.')

export type AwsElasticBeanstalkEnvironmentOptionSetting =
  typeof AwsElasticBeanstalkEnvironmentOptionSettingSchema.infer

export const AwsElasticBeanstalkEnvironmentOptionSettingsSchema = type(
  AwsElasticBeanstalkEnvironmentOptionSettingSchema,
).array()

export type AwsElasticBeanstalkEnvironmentOptionSettings =
  typeof AwsElasticBeanstalkEnvironmentOptionSettingsSchema.infer

export const AwsElasticBeanstalkEnvironmentTierSchema = type({
  'Name?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The name of the environment tier. Valid values are <code>WebServer</code> or <code>Worker</code>.',
    ),
  ),
  'Type?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The type of environment tier. Valid values are <code>Standard</code> or <code>SQS/HTTP</code>.',
    ),
  ),
  'Version?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The version of the environment tier.'),
  ),
}).describe('Contains information about the tier of the environment.')

export type AwsElasticBeanstalkEnvironmentTier =
  typeof AwsElasticBeanstalkEnvironmentTierSchema.infer

export const AwsElasticBeanstalkEnvironmentDetailsSchema = type({
  'ApplicationName?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The name of the application that is associated with the environment.',
    ),
  ),
  'Cname?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The URL to the CNAME for this environment.'),
  ),
  'DateCreated?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The creation date for this environment.'),
  ),
  'DateUpdated?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The date when this environment was last modified.'),
  ),
  'Description?': type(NonEmptyStringSchema).and(
    type('unknown').describe('A description of the environment.'),
  ),
  'EndpointUrl?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'For load-balanced, autoscaling environments, the URL to the load balancer. For single-instance environments, the IP address of the instance.',
    ),
  ),
  'EnvironmentArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ARN of the environment.'),
  ),
  'EnvironmentId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The identifier of the environment.'),
  ),
  'EnvironmentLinks?': type(AwsElasticBeanstalkEnvironmentEnvironmentLinksSchema).and(
    type('unknown').describe('Links to other environments in the same group.'),
  ),
  'EnvironmentName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the environment.'),
  ),
  'OptionSettings?': type(AwsElasticBeanstalkEnvironmentOptionSettingsSchema).and(
    type('unknown').describe('The configuration setting for the environment.'),
  ),
  'PlatformArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ARN of the platform version for the environment.'),
  ),
  'SolutionStackName?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The name of the solution stack that is deployed with the environment.',
    ),
  ),
  'Status?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The current operational status of the environment. Valid values are as follows:</p> <ul> <li> <p> <code>Aborting</code> </p> </li> <li> <p> <code>Launching</code> </p> </li> <li> <p> <code>LinkingFrom</code> </p> </li> <li> <p> <code>LinkingTo</code> </p> </li> <li> <p> <code>Ready</code> </p> </li> <li> <p> <code>Terminated</code> </p> </li> <li> <p> <code>Terminating</code> </p> </li> <li> <p> <code>Updating</code> </p> </li> </ul>',
    ),
  ),
  'Tier?': type(AwsElasticBeanstalkEnvironmentTierSchema).and(
    type('unknown').describe('The tier of the environment.'),
  ),
  'VersionLabel?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The application version of the environment.'),
  ),
}).describe('Contains details about an Elastic Beanstalk environment.')

export type AwsElasticBeanstalkEnvironmentDetails =
  typeof AwsElasticBeanstalkEnvironmentDetailsSchema.infer

export const AwsElasticsearchDomainDomainEndpointOptionsSchema = type({
  'EnforceHTTPS?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether to require that all traffic to the domain arrive over HTTPS.',
    ),
  ),
  'TLSSecurityPolicy?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The TLS security policy to apply to the HTTPS endpoint of the OpenSearch domain.</p> <p>Valid values:</p> <ul> <li> <p> <code>Policy-Min-TLS-1-0-2019-07</code>, which supports TLSv1.0 and higher</p> </li> <li> <p> <code>Policy-Min-TLS-1-2-2019-07</code>, which only supports TLSv1.2</p> </li> </ul>',
    ),
  ),
}).describe(
  'Additional options for the domain endpoint, such as whether to require HTTPS for all traffic.',
)

export type AwsElasticsearchDomainDomainEndpointOptions =
  typeof AwsElasticsearchDomainDomainEndpointOptionsSchema.infer

export const AwsElasticsearchDomainElasticsearchClusterConfigZoneAwarenessConfigDetailsSchema =
  type({
    'AvailabilityZoneCount?': type(IntegerSchema).and(
      type('unknown').describe(
        'he number of Availability Zones that the domain uses. Valid values are 2 and 3. The default is 2.',
      ),
    ),
  }).describe('Configuration options for zone awareness.')

export type AwsElasticsearchDomainElasticsearchClusterConfigZoneAwarenessConfigDetails =
  typeof AwsElasticsearchDomainElasticsearchClusterConfigZoneAwarenessConfigDetailsSchema.infer

export const AwsElasticsearchDomainElasticsearchClusterConfigDetailsSchema = type({
  'DedicatedMasterCount?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of instances to use for the master node. If this attribute is specified, then <code>DedicatedMasterEnabled</code> must be <code>true</code>.',
    ),
  ),
  'DedicatedMasterEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      "Whether to use a dedicated master node for the Elasticsearch domain. A dedicated master node performs cluster management tasks, but doesn't hold data or respond to data upload requests.",
    ),
  ),
  'DedicatedMasterType?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The hardware configuration of the computer that hosts the dedicated master node. A sample value is <code>m3.medium.elasticsearch</code>. If this attribute is specified, then <code>DedicatedMasterEnabled</code> must be <code>true</code>.</p> <p>For a list of valid values, see <a href="https://docs.aws.amazon.com/opensearch-service/latest/developerguide/supported-instance-types.html">Supported instance types in Amazon OpenSearch Service</a> in the <i>Amazon OpenSearch Service Developer Guide</i>.</p>',
    ),
  ),
  'InstanceCount?': type(IntegerSchema).and(
    type('unknown').describe('The number of data nodes to use in the Elasticsearch domain.'),
  ),
  'InstanceType?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The instance type for your data nodes. For example, <code>m3.medium.elasticsearch</code>.</p> <p>For a list of valid values, see <a href="https://docs.aws.amazon.com/opensearch-service/latest/developerguide/supported-instance-types.html">Supported instance types in Amazon OpenSearch Service</a> in the <i>Amazon OpenSearch Service Developer Guide</i>.</p>',
    ),
  ),
  'ZoneAwarenessConfig?': type(
    AwsElasticsearchDomainElasticsearchClusterConfigZoneAwarenessConfigDetailsSchema,
  ).and(
    type('unknown').describe(
      'Configuration options for zone awareness. Provided if <code>ZoneAwarenessEnabled</code> is <code>true</code>.',
    ),
  ),
  'ZoneAwarenessEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      "Whether to enable zone awareness for the Elasticsearch domain. When zone awareness is enabled, OpenSearch allocates the cluster's nodes and replica index shards across Availability Zones in the same Region. This prevents data loss and minimizes downtime if a node or data center fails.",
    ),
  ),
}).describe('details about the configuration of an OpenSearch cluster.')

export type AwsElasticsearchDomainElasticsearchClusterConfigDetails =
  typeof AwsElasticsearchDomainElasticsearchClusterConfigDetailsSchema.infer

export const AwsElasticsearchDomainEncryptionAtRestOptionsSchema = type({
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe('Whether encryption at rest is enabled.'),
  ),
  'KmsKeyId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The KMS key ID. Takes the form <code>1a2a3a4-1a2a-3a4a-5a6a-1a2a3a4a5a6a</code>.',
    ),
  ),
}).describe('Details about the configuration for encryption at rest.')

export type AwsElasticsearchDomainEncryptionAtRestOptions =
  typeof AwsElasticsearchDomainEncryptionAtRestOptionsSchema.infer

export const AwsElasticsearchDomainLogPublishingOptionsLogConfigSchema = type({
  'CloudWatchLogsLogGroupArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ARN of the CloudWatch Logs group to publish the logs to.'),
  ),
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe('Whether the log publishing is enabled.'),
  ),
}).describe('The log configuration.')

export type AwsElasticsearchDomainLogPublishingOptionsLogConfig =
  typeof AwsElasticsearchDomainLogPublishingOptionsLogConfigSchema.infer

export const AwsElasticsearchDomainLogPublishingOptionsSchema = type({
  'IndexSlowLogs?': type(AwsElasticsearchDomainLogPublishingOptionsLogConfigSchema).and(
    type('unknown').describe('Configures the OpenSearch index logs publishing.'),
  ),
  'SearchSlowLogs?': type(AwsElasticsearchDomainLogPublishingOptionsLogConfigSchema).and(
    type('unknown').describe('Configures the OpenSearch search slow log publishing.'),
  ),
  'AuditLogs?': AwsElasticsearchDomainLogPublishingOptionsLogConfigSchema,
}).describe('configures the CloudWatch Logs to publish for the Elasticsearch domain.')

export type AwsElasticsearchDomainLogPublishingOptions =
  typeof AwsElasticsearchDomainLogPublishingOptionsSchema.infer

export const AwsElasticsearchDomainNodeToNodeEncryptionOptionsSchema = type({
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe('Whether node-to-node encryption is enabled.'),
  ),
}).describe('Details about the configuration for node-to-node encryption.')

export type AwsElasticsearchDomainNodeToNodeEncryptionOptions =
  typeof AwsElasticsearchDomainNodeToNodeEncryptionOptionsSchema.infer

export const AwsElasticsearchDomainServiceSoftwareOptionsSchema = type({
  'AutomatedUpdateDate?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The epoch time when the deployment window closes for required updates. After this time, Amazon OpenSearch Service schedules the software upgrade automatically.',
    ),
  ),
  'Cancellable?': type(BooleanSchema).and(
    type('unknown').describe('Whether a request to update the domain can be canceled.'),
  ),
  'CurrentVersion?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The version of the service software that is currently installed on the domain.',
    ),
  ),
  'Description?': type(NonEmptyStringSchema).and(
    type('unknown').describe('A more detailed description of the service software status.'),
  ),
  'NewVersion?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The most recent version of the service software.'),
  ),
  'UpdateAvailable?': type(BooleanSchema).and(
    type('unknown').describe('Whether a service software update is available for the domain.'),
  ),
  'UpdateStatus?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The status of the service software update. Valid values are as follows:</p> <ul> <li> <p> <code>COMPLETED</code> </p> </li> <li> <p> <code>ELIGIBLE</code> </p> </li> <li> <p> <code>IN_PROGRESS</code> </p> </li> <li> <p> <code>NOT_ELIGIBLE</code> </p> </li> <li> <p> <code>PENDING_UPDATE</code> </p> </li> </ul>',
    ),
  ),
}).describe('Information about the state of the domain relative to the latest service software.')

export type AwsElasticsearchDomainServiceSoftwareOptions =
  typeof AwsElasticsearchDomainServiceSoftwareOptionsSchema.infer

export const AwsElasticsearchDomainVPCOptionsSchema = type({
  'AvailabilityZones?': type(NonEmptyStringListSchema).and(
    type('unknown').describe('The list of Availability Zones associated with the VPC subnets.'),
  ),
  'SecurityGroupIds?': type(NonEmptyStringListSchema).and(
    type('unknown').describe(
      'The list of security group IDs associated with the VPC endpoints for the domain.',
    ),
  ),
  'SubnetIds?': type(NonEmptyStringListSchema).and(
    type('unknown').describe(
      'A list of subnet IDs associated with the VPC endpoints for the domain.',
    ),
  ),
  'VPCId?': type(NonEmptyStringSchema).and(type('unknown').describe('ID for the VPC.')),
}).describe('Information that OpenSearch derives based on <code>VPCOptions</code> for the domain.')

export type AwsElasticsearchDomainVPCOptions = typeof AwsElasticsearchDomainVPCOptionsSchema.infer

export const AwsElasticsearchDomainDetailsSchema = type({
  'AccessPolicies?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'IAM policy document specifying the access policies for the new Elasticsearch domain.',
    ),
  ),
  'DomainEndpointOptions?': type(AwsElasticsearchDomainDomainEndpointOptionsSchema).and(
    type('unknown').describe('Additional options for the domain endpoint.'),
  ),
  'DomainId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('Unique identifier for an Elasticsearch domain.'),
  ),
  'DomainName?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>Name of an Elasticsearch domain.</p> <p>Domain names are unique across all domains owned by the same account within an Amazon Web Services Region.</p> <p>Domain names must start with a lowercase letter and must be between 3 and 28 characters.</p> <p>Valid characters are a-z (lowercase only), 0-9, and – (hyphen). </p>',
    ),
  ),
  'Endpoint?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>Domain-specific endpoint used to submit index, search, and data upload requests to an Elasticsearch domain.</p> <p>The endpoint is a service URL. </p>',
    ),
  ),
  'Endpoints?': type(FieldMapSchema).and(
    type('unknown').describe(
      'The key-value pair that exists if the Elasticsearch domain uses VPC endpoints.',
    ),
  ),
  'ElasticsearchVersion?': type(NonEmptyStringSchema).and(
    type('unknown').describe('OpenSearch version.'),
  ),
  'ElasticsearchClusterConfig?': type(
    AwsElasticsearchDomainElasticsearchClusterConfigDetailsSchema,
  ).and(type('unknown').describe('Information about an OpenSearch cluster configuration.')),
  'EncryptionAtRestOptions?': type(AwsElasticsearchDomainEncryptionAtRestOptionsSchema).and(
    type('unknown').describe('Details about the configuration for encryption at rest.'),
  ),
  'LogPublishingOptions?': type(AwsElasticsearchDomainLogPublishingOptionsSchema).and(
    type('unknown').describe(
      'Configures the CloudWatch Logs to publish for the Elasticsearch domain.',
    ),
  ),
  'NodeToNodeEncryptionOptions?': type(AwsElasticsearchDomainNodeToNodeEncryptionOptionsSchema).and(
    type('unknown').describe('Details about the configuration for node-to-node encryption.'),
  ),
  'ServiceSoftwareOptions?': type(AwsElasticsearchDomainServiceSoftwareOptionsSchema).and(
    type('unknown').describe(
      'Information about the status of a domain relative to the latest service software.',
    ),
  ),
  'VPCOptions?': type(AwsElasticsearchDomainVPCOptionsSchema).and(
    type('unknown').describe(
      'Information that OpenSearch derives based on <code>VPCOptions</code> for the domain.',
    ),
  ),
}).describe('Information about an Elasticsearch domain.')

export type AwsElasticsearchDomainDetails = typeof AwsElasticsearchDomainDetailsSchema.infer

export const AwsS3BucketServerSideEncryptionByDefaultSchema = type({
  'SSEAlgorithm?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'Server-side encryption algorithm to use for the default encryption. Valid values are <code>aws: kms</code> or <code>AES256</code>.',
    ),
  ),
  'KMSMasterKeyID?': type(NonEmptyStringSchema).and(
    type('unknown').describe('KMS key ID to use for the default encryption.'),
  ),
}).describe('Specifies the default server-side encryption to apply to new objects in the bucket.')

export type AwsS3BucketServerSideEncryptionByDefault =
  typeof AwsS3BucketServerSideEncryptionByDefaultSchema.infer

export const AwsS3BucketServerSideEncryptionRuleSchema = type({
  'ApplyServerSideEncryptionByDefault?': type(AwsS3BucketServerSideEncryptionByDefaultSchema).and(
    type('unknown').describe(
      "Specifies the default server-side encryption to apply to new objects in the bucket. If a <code>PUT</code> object request doesn't specify any server-side encryption, this default encryption is applied.",
    ),
  ),
}).describe('An encryption rule to apply to the S3 bucket.')

export type AwsS3BucketServerSideEncryptionRule =
  typeof AwsS3BucketServerSideEncryptionRuleSchema.infer

export const AwsS3BucketServerSideEncryptionRulesSchema = type(
  AwsS3BucketServerSideEncryptionRuleSchema,
).array()

export type AwsS3BucketServerSideEncryptionRules =
  typeof AwsS3BucketServerSideEncryptionRulesSchema.infer

export const AwsS3BucketServerSideEncryptionConfigurationSchema = type({
  'Rules?': type(AwsS3BucketServerSideEncryptionRulesSchema).and(
    type('unknown').describe('The encryption rules that are applied to the S3 bucket.'),
  ),
}).describe('The encryption configuration for the S3 bucket.')

export type AwsS3BucketServerSideEncryptionConfiguration =
  typeof AwsS3BucketServerSideEncryptionConfigurationSchema.infer

export const AwsS3BucketBucketLifecycleConfigurationRulesAbortIncompleteMultipartUploadDetailsSchema =
  type({
    'DaysAfterInitiation?': type(IntegerSchema).and(
      type('unknown').describe(
        'The number of days after which Amazon S3 cancels an incomplete multipart upload.',
      ),
    ),
  }).describe('Information about what Amazon S3 does when a multipart upload is incomplete.')

export type AwsS3BucketBucketLifecycleConfigurationRulesAbortIncompleteMultipartUploadDetails =
  typeof AwsS3BucketBucketLifecycleConfigurationRulesAbortIncompleteMultipartUploadDetailsSchema.infer

export const AwsS3BucketBucketLifecycleConfigurationRulesFilterPredicateOperandsTagDetailsSchema =
  type({
    'Key?': type(NonEmptyStringSchema).and(type('unknown').describe('The tag key.')),
    'Value?': type(NonEmptyStringSchema).and(type('unknown').describe('The tag value.')),
  }).describe('A tag that is assigned to matching objects.')

export type AwsS3BucketBucketLifecycleConfigurationRulesFilterPredicateOperandsTagDetails =
  typeof AwsS3BucketBucketLifecycleConfigurationRulesFilterPredicateOperandsTagDetailsSchema.infer

export const AwsS3BucketBucketLifecycleConfigurationRulesFilterPredicateOperandsDetailsSchema =
  type({
    'Prefix?': type(NonEmptyStringSchema).and(
      type('unknown').describe('Prefix text for matching objects.'),
    ),
    'Tag?': type(
      AwsS3BucketBucketLifecycleConfigurationRulesFilterPredicateOperandsTagDetailsSchema,
    ).and(type('unknown').describe('A tag that is assigned to matching objects.')),
    'Type?': type(NonEmptyStringSchema).and(
      type('unknown').describe(
        'The type of filter value. Valid values are <code>LifecyclePrefixPredicate</code> or <code>LifecycleTagPredicate</code>.',
      ),
    ),
  }).describe('A value to use for the filter.')

export type AwsS3BucketBucketLifecycleConfigurationRulesFilterPredicateOperandsDetails =
  typeof AwsS3BucketBucketLifecycleConfigurationRulesFilterPredicateOperandsDetailsSchema.infer

export const AwsS3BucketBucketLifecycleConfigurationRulesFilterPredicateOperandsListSchema = type(
  AwsS3BucketBucketLifecycleConfigurationRulesFilterPredicateOperandsDetailsSchema,
).array()

export type AwsS3BucketBucketLifecycleConfigurationRulesFilterPredicateOperandsList =
  typeof AwsS3BucketBucketLifecycleConfigurationRulesFilterPredicateOperandsListSchema.infer

export const AwsS3BucketBucketLifecycleConfigurationRulesFilterPredicateTagDetailsSchema = type({
  'Key?': type(NonEmptyStringSchema).and(type('unknown').describe('The tag key.')),
  'Value?': type(NonEmptyStringSchema).and(type('unknown').describe('The tag value')),
}).describe('A tag filter.')

export type AwsS3BucketBucketLifecycleConfigurationRulesFilterPredicateTagDetails =
  typeof AwsS3BucketBucketLifecycleConfigurationRulesFilterPredicateTagDetailsSchema.infer

export const AwsS3BucketBucketLifecycleConfigurationRulesFilterPredicateDetailsSchema = type({
  'Operands?': type(
    AwsS3BucketBucketLifecycleConfigurationRulesFilterPredicateOperandsListSchema,
  ).and(type('unknown').describe('The values to use for the filter.')),
  'Prefix?': type(NonEmptyStringSchema).and(type('unknown').describe('A prefix filter.')),
  'Tag?': type(AwsS3BucketBucketLifecycleConfigurationRulesFilterPredicateTagDetailsSchema).and(
    type('unknown').describe('A tag filter.'),
  ),
  'Type?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'Whether to use <code>AND</code> or <code>OR</code> to join the operands. Valid values are <code>LifecycleAndOperator</code> or <code>LifecycleOrOperator</code>.',
    ),
  ),
}).describe('The configuration for the filter.')

export type AwsS3BucketBucketLifecycleConfigurationRulesFilterPredicateDetails =
  typeof AwsS3BucketBucketLifecycleConfigurationRulesFilterPredicateDetailsSchema.infer

export const AwsS3BucketBucketLifecycleConfigurationRulesFilterDetailsSchema = type({
  'Predicate?': type(AwsS3BucketBucketLifecycleConfigurationRulesFilterPredicateDetailsSchema).and(
    type('unknown').describe('The configuration for the filter.'),
  ),
}).describe('Identifies the objects that a rule applies to.')

export type AwsS3BucketBucketLifecycleConfigurationRulesFilterDetails =
  typeof AwsS3BucketBucketLifecycleConfigurationRulesFilterDetailsSchema.infer

export const AwsS3BucketBucketLifecycleConfigurationRulesNoncurrentVersionTransitionsDetailsSchema =
  type({
    'Days?': type(IntegerSchema).and(
      type('unknown').describe(
        'The number of days that an object is noncurrent before Amazon S3 can perform the associated action.',
      ),
    ),
    'StorageClass?': type(NonEmptyStringSchema).and(
      type('unknown').describe(
        'The class of storage to change the object to after the object is noncurrent for the specified number of days.',
      ),
    ),
  }).describe(
    'A transition rule that describes when noncurrent objects transition to a specified storage class.',
  )

export type AwsS3BucketBucketLifecycleConfigurationRulesNoncurrentVersionTransitionsDetails =
  typeof AwsS3BucketBucketLifecycleConfigurationRulesNoncurrentVersionTransitionsDetailsSchema.infer

export const AwsS3BucketBucketLifecycleConfigurationRulesNoncurrentVersionTransitionsListSchema =
  type(
    AwsS3BucketBucketLifecycleConfigurationRulesNoncurrentVersionTransitionsDetailsSchema,
  ).array()

export type AwsS3BucketBucketLifecycleConfigurationRulesNoncurrentVersionTransitionsList =
  typeof AwsS3BucketBucketLifecycleConfigurationRulesNoncurrentVersionTransitionsListSchema.infer

export const AwsS3BucketBucketLifecycleConfigurationRulesTransitionsDetailsSchema = type({
  'Date?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>A date on which to transition objects to the specified storage class. If you provide <code>Date</code>, you cannot provide <code>Days</code>.</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
  'Days?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of days after which to transition the object to the specified storage class. If you provide <code>Days</code>, you cannot provide <code>Date</code>.',
    ),
  ),
  'StorageClass?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The storage class to transition the object to. Valid values are as follows:</p> <ul> <li> <p> <code>DEEP_ARCHIVE</code> </p> </li> <li> <p> <code>GLACIER</code> </p> </li> <li> <p> <code>INTELLIGENT_TIERING</code> </p> </li> <li> <p> <code>ONEZONE_IA</code> </p> </li> <li> <p> <code>STANDARD_IA</code> </p> </li> </ul>',
    ),
  ),
}).describe('A rule for when objects transition to specific storage classes.')

export type AwsS3BucketBucketLifecycleConfigurationRulesTransitionsDetails =
  typeof AwsS3BucketBucketLifecycleConfigurationRulesTransitionsDetailsSchema.infer

export const AwsS3BucketBucketLifecycleConfigurationRulesTransitionsListSchema = type(
  AwsS3BucketBucketLifecycleConfigurationRulesTransitionsDetailsSchema,
).array()

export type AwsS3BucketBucketLifecycleConfigurationRulesTransitionsList =
  typeof AwsS3BucketBucketLifecycleConfigurationRulesTransitionsListSchema.infer

export const AwsS3BucketBucketLifecycleConfigurationRulesDetailsSchema = type({
  'AbortIncompleteMultipartUpload?': type(
    AwsS3BucketBucketLifecycleConfigurationRulesAbortIncompleteMultipartUploadDetailsSchema,
  ).and(
    type('unknown').describe(
      'How Amazon S3 responds when a multipart upload is incomplete. Specifically, provides a number of days before Amazon S3 cancels the entire upload.',
    ),
  ),
  'ExpirationDate?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The date when objects are moved or deleted.</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
  'ExpirationInDays?': type(IntegerSchema).and(
    type('unknown').describe(
      'The length in days of the lifetime for objects that are subject to the rule.',
    ),
  ),
  'ExpiredObjectDeleteMarker?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Whether Amazon S3 removes a delete marker that has no noncurrent versions. If set to <code>true</code>, the delete marker is expired. If set to <code>false</code>, the policy takes no action.</p> <p>If you provide <code>ExpiredObjectDeleteMarker</code>, you cannot provide <code>ExpirationInDays</code> or <code>ExpirationDate</code>.</p>',
    ),
  ),
  'Filter?': type(AwsS3BucketBucketLifecycleConfigurationRulesFilterDetailsSchema).and(
    type('unknown').describe('Identifies the objects that a rule applies to.'),
  ),
  'ID?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The unique identifier of the rule.'),
  ),
  'NoncurrentVersionExpirationInDays?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of days that an object is noncurrent before Amazon S3 can perform the associated action.',
    ),
  ),
  'NoncurrentVersionTransitions?': type(
    AwsS3BucketBucketLifecycleConfigurationRulesNoncurrentVersionTransitionsListSchema,
  ).and(
    type('unknown').describe(
      'Transition rules that describe when noncurrent objects transition to a specified storage class.',
    ),
  ),
  'Prefix?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'A prefix that identifies one or more objects that the rule applies to.',
    ),
  ),
  'Status?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The current status of the rule. Indicates whether the rule is currently being applied.',
    ),
  ),
  'Transitions?': type(AwsS3BucketBucketLifecycleConfigurationRulesTransitionsListSchema).and(
    type('unknown').describe(
      'Transition rules that indicate when objects transition to a specified storage class.',
    ),
  ),
}).describe('Configuration for a lifecycle rule.')

export type AwsS3BucketBucketLifecycleConfigurationRulesDetails =
  typeof AwsS3BucketBucketLifecycleConfigurationRulesDetailsSchema.infer

export const AwsS3BucketBucketLifecycleConfigurationRulesListSchema = type(
  AwsS3BucketBucketLifecycleConfigurationRulesDetailsSchema,
).array()

export type AwsS3BucketBucketLifecycleConfigurationRulesList =
  typeof AwsS3BucketBucketLifecycleConfigurationRulesListSchema.infer

export const AwsS3BucketBucketLifecycleConfigurationDetailsSchema = type({
  'Rules?': type(AwsS3BucketBucketLifecycleConfigurationRulesListSchema).and(
    type('unknown').describe('The lifecycle rules.'),
  ),
}).describe('The lifecycle configuration for the objects in the S3 bucket.')

export type AwsS3BucketBucketLifecycleConfigurationDetails =
  typeof AwsS3BucketBucketLifecycleConfigurationDetailsSchema.infer

export const AwsS3AccountPublicAccessBlockDetailsSchema = type({
  'BlockPublicAcls?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether to reject calls to update an S3 bucket if the calls include a public access control list (ACL).',
    ),
  ),
  'BlockPublicPolicy?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether to reject calls to update the access policy for an S3 bucket or access point if the policy allows public access.',
    ),
  ),
  'IgnorePublicAcls?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether Amazon S3 ignores public ACLs that are associated with an S3 bucket.',
    ),
  ),
  'RestrictPublicBuckets?': type(BooleanSchema).and(
    type('unknown').describe(
      "Indicates whether to restrict access to an access point or S3 bucket that has a public policy to only Amazon Web Services service principals and authorized users within the S3 bucket owner's account.",
    ),
  ),
}).describe(
  'provides information about the Amazon S3 Public Access Block configuration for accounts.',
)

export type AwsS3AccountPublicAccessBlockDetails =
  typeof AwsS3AccountPublicAccessBlockDetailsSchema.infer

export const AwsS3BucketLoggingConfigurationSchema = type({
  'DestinationBucketName?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The name of the S3 bucket where log files for the S3 bucket are stored.',
    ),
  ),
  'LogFilePrefix?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The prefix added to log files for the S3 bucket.'),
  ),
}).describe('Information about logging for the S3 bucket')

export type AwsS3BucketLoggingConfiguration = typeof AwsS3BucketLoggingConfigurationSchema.infer

export const AwsS3BucketWebsiteConfigurationRedirectToSchema = type({
  'Hostname?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the host to redirect requests to.'),
  ),
  'Protocol?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The protocol to use when redirecting requests. By default, this field uses the same protocol as the original request. Valid values are <code>http</code> or <code>https</code>.',
    ),
  ),
}).describe('The redirect behavior for requests to the website.')

export type AwsS3BucketWebsiteConfigurationRedirectTo =
  typeof AwsS3BucketWebsiteConfigurationRedirectToSchema.infer

export const AwsS3BucketWebsiteConfigurationRoutingRuleConditionSchema = type({
  'HttpErrorCodeReturnedEquals?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'Indicates to redirect the request if the HTTP error code matches this value.',
    ),
  ),
  'KeyPrefixEquals?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'Indicates to redirect the request if the key prefix matches this value.',
    ),
  ),
}).describe('The condition that must be met in order to apply the routing rule.')

export type AwsS3BucketWebsiteConfigurationRoutingRuleCondition =
  typeof AwsS3BucketWebsiteConfigurationRoutingRuleConditionSchema.infer

export const AwsS3BucketWebsiteConfigurationRoutingRuleRedirectSchema = type({
  'Hostname?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The host name to use in the redirect request.'),
  ),
  'HttpRedirectCode?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The HTTP redirect code to use in the response.'),
  ),
  'Protocol?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The protocol to use to redirect the request. By default, uses the protocol from the original request.',
    ),
  ),
  'ReplaceKeyPrefixWith?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The object key prefix to use in the redirect request.</p> <p>Cannot be provided if <code>ReplaceKeyWith</code> is present.</p>',
    ),
  ),
  'ReplaceKeyWith?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The specific object key to use in the redirect request.</p> <p>Cannot be provided if <code>ReplaceKeyPrefixWith</code> is present.</p>',
    ),
  ),
}).describe('The rules to redirect the request if the condition in <code>Condition</code> is met.')

export type AwsS3BucketWebsiteConfigurationRoutingRuleRedirect =
  typeof AwsS3BucketWebsiteConfigurationRoutingRuleRedirectSchema.infer

export const AwsS3BucketWebsiteConfigurationRoutingRuleSchema = type({
  'Condition?': type(AwsS3BucketWebsiteConfigurationRoutingRuleConditionSchema).and(
    type('unknown').describe(
      'Provides the condition that must be met in order to apply the routing rule.',
    ),
  ),
  'Redirect?': type(AwsS3BucketWebsiteConfigurationRoutingRuleRedirectSchema).and(
    type('unknown').describe(
      'Provides the rules to redirect the request if the condition in <code>Condition</code> is met.',
    ),
  ),
}).describe('A rule for redirecting requests to the website.')

export type AwsS3BucketWebsiteConfigurationRoutingRule =
  typeof AwsS3BucketWebsiteConfigurationRoutingRuleSchema.infer

export const AwsS3BucketWebsiteConfigurationRoutingRulesSchema = type(
  AwsS3BucketWebsiteConfigurationRoutingRuleSchema,
).array()

export type AwsS3BucketWebsiteConfigurationRoutingRules =
  typeof AwsS3BucketWebsiteConfigurationRoutingRulesSchema.infer

export const AwsS3BucketWebsiteConfigurationSchema = type({
  'ErrorDocument?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the error document for the website.'),
  ),
  'IndexDocumentSuffix?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the index document for the website.'),
  ),
  'RedirectAllRequestsTo?': type(AwsS3BucketWebsiteConfigurationRedirectToSchema).and(
    type('unknown').describe('The redirect behavior for requests to the website.'),
  ),
  'RoutingRules?': type(AwsS3BucketWebsiteConfigurationRoutingRulesSchema).and(
    type('unknown').describe('The rules for applying redirects for requests to the website.'),
  ),
}).describe('Website parameters for the S3 bucket.')

export type AwsS3BucketWebsiteConfiguration = typeof AwsS3BucketWebsiteConfigurationSchema.infer

export const AwsS3BucketNotificationConfigurationEventsSchema = type(NonEmptyStringSchema).array()

export type AwsS3BucketNotificationConfigurationEvents =
  typeof AwsS3BucketNotificationConfigurationEventsSchema.infer

export const AwsS3BucketNotificationConfigurationS3KeyFilterRuleNameSchema =
  type("'Prefix' | 'Suffix'")

export type AwsS3BucketNotificationConfigurationS3KeyFilterRuleName =
  typeof AwsS3BucketNotificationConfigurationS3KeyFilterRuleNameSchema.infer

export const AwsS3BucketNotificationConfigurationS3KeyFilterRuleSchema = type({
  'Name?': type(AwsS3BucketNotificationConfigurationS3KeyFilterRuleNameSchema).and(
    type('unknown').describe(
      'Indicates whether the filter is based on the prefix or suffix of the Amazon S3 key.',
    ),
  ),
  'Value?': type(NonEmptyStringSchema).and(type('unknown').describe('The filter value.')),
}).describe('Details for a filter rule.')

export type AwsS3BucketNotificationConfigurationS3KeyFilterRule =
  typeof AwsS3BucketNotificationConfigurationS3KeyFilterRuleSchema.infer

export const AwsS3BucketNotificationConfigurationS3KeyFilterRulesSchema = type(
  AwsS3BucketNotificationConfigurationS3KeyFilterRuleSchema,
).array()

export type AwsS3BucketNotificationConfigurationS3KeyFilterRules =
  typeof AwsS3BucketNotificationConfigurationS3KeyFilterRulesSchema.infer

export const AwsS3BucketNotificationConfigurationS3KeyFilterSchema = type({
  'FilterRules?': type(AwsS3BucketNotificationConfigurationS3KeyFilterRulesSchema).and(
    type('unknown').describe('The filter rules for the filter.'),
  ),
}).describe('Details for an Amazon S3 filter.')

export type AwsS3BucketNotificationConfigurationS3KeyFilter =
  typeof AwsS3BucketNotificationConfigurationS3KeyFilterSchema.infer

export const AwsS3BucketNotificationConfigurationFilterSchema = type({
  'S3KeyFilter?': type(AwsS3BucketNotificationConfigurationS3KeyFilterSchema).and(
    type('unknown').describe('Details for an Amazon S3 filter.'),
  ),
}).describe(
  'Filtering information for the notifications. The filtering is based on Amazon S3 key names.',
)

export type AwsS3BucketNotificationConfigurationFilter =
  typeof AwsS3BucketNotificationConfigurationFilterSchema.infer

export const AwsS3BucketNotificationConfigurationDetailSchema = type({
  'Events?': type(AwsS3BucketNotificationConfigurationEventsSchema).and(
    type('unknown').describe('The list of events that trigger a notification.'),
  ),
  'Filter?': type(AwsS3BucketNotificationConfigurationFilterSchema).and(
    type('unknown').describe('The filters that determine which S3 buckets generate notifications.'),
  ),
  'Destination?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The ARN of the Lambda function, Amazon SQS queue, or Amazon SNS topic that generates the notification.',
    ),
  ),
  'Type?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>Indicates the type of notification. Notifications can be generated using Lambda functions, Amazon SQS queues, or Amazon SNS topics, with corresponding valid values as follows:</p> <ul> <li> <p> <code>LambdaConfiguration</code> </p> </li> <li> <p> <code>QueueConfiguration</code> </p> </li> <li> <p> <code>TopicConfiguration</code> </p> </li> </ul>',
    ),
  ),
}).describe('Details for an S3 bucket notification configuration.')

export type AwsS3BucketNotificationConfigurationDetail =
  typeof AwsS3BucketNotificationConfigurationDetailSchema.infer

export const AwsS3BucketNotificationConfigurationDetailsSchema = type(
  AwsS3BucketNotificationConfigurationDetailSchema,
).array()

export type AwsS3BucketNotificationConfigurationDetails =
  typeof AwsS3BucketNotificationConfigurationDetailsSchema.infer

export const AwsS3BucketNotificationConfigurationSchema = type({
  'Configurations?': type(AwsS3BucketNotificationConfigurationDetailsSchema).and(
    type('unknown').describe('Configurations for S3 bucket notifications.'),
  ),
}).describe('The notification configuration for the S3 bucket.')

export type AwsS3BucketNotificationConfiguration =
  typeof AwsS3BucketNotificationConfigurationSchema.infer

export const AwsS3BucketBucketVersioningConfigurationSchema = type({
  'IsMfaDeleteEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether MFA delete is currently enabled in the S3 bucket versioning configuration. If the S3 bucket was never configured with MFA delete, then this attribute is not included.',
    ),
  ),
  'Status?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The versioning status of the S3 bucket. Valid values are <code>Enabled</code> or <code>Suspended</code>.',
    ),
  ),
}).describe('Describes the versioning state of an S3 bucket.')

export type AwsS3BucketBucketVersioningConfiguration =
  typeof AwsS3BucketBucketVersioningConfigurationSchema.infer

export const AwsS3BucketObjectLockConfigurationRuleDefaultRetentionDetailsSchema = type({
  'Days?': type(IntegerSchema).and(
    type('unknown').describe(
      ' The number of days that you want to specify for the default retention period. ',
    ),
  ),
  'Mode?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      ' The default Object Lock retention mode you want to apply to new objects placed in the specified bucket. ',
    ),
  ),
  'Years?': type(IntegerSchema).and(
    type('unknown').describe(
      ' The number of years that you want to specify for the default retention period. ',
    ),
  ),
}).describe(
  ' The default S3 Object Lock retention mode and period that you want to apply to new objects placed in the specified Amazon S3 bucket. ',
)

export type AwsS3BucketObjectLockConfigurationRuleDefaultRetentionDetails =
  typeof AwsS3BucketObjectLockConfigurationRuleDefaultRetentionDetailsSchema.infer

export const AwsS3BucketObjectLockConfigurationRuleDetailsSchema = type({
  'DefaultRetention?': type(
    AwsS3BucketObjectLockConfigurationRuleDefaultRetentionDetailsSchema,
  ).and(
    type('unknown').describe(
      ' The default Object Lock retention mode and period that you want to apply to new objects placed in the specified bucket. ',
    ),
  ),
}).describe(
  ' Specifies the S3 Object Lock rule for the specified object. In Amazon S3, Object Lock can help prevent objects from being deleted or overwritten for a fixed amount of time or indefinitely. ',
)

export type AwsS3BucketObjectLockConfigurationRuleDetails =
  typeof AwsS3BucketObjectLockConfigurationRuleDetailsSchema.infer

export const AwsS3BucketObjectLockConfigurationSchema = type({
  'ObjectLockEnabled?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      ' Indicates whether the bucket has an Object Lock configuration enabled. ',
    ),
  ),
  'Rule?': type(AwsS3BucketObjectLockConfigurationRuleDetailsSchema).and(
    type('unknown').describe(' Specifies the Object Lock rule for the specified object. '),
  ),
}).describe(
  ' The container element for S3 Object Lock configuration parameters. In Amazon S3, Object Lock can help prevent objects from being deleted or overwritten for a fixed amount of time or indefinitely. ',
)

export type AwsS3BucketObjectLockConfiguration =
  typeof AwsS3BucketObjectLockConfigurationSchema.infer

export const AwsS3BucketDetailsSchema = type({
  'OwnerId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The canonical user ID of the owner of the S3 bucket.'),
  ),
  'OwnerName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The display name of the owner of the S3 bucket.'),
  ),
  'OwnerAccountId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account identifier of the account that owns the S3 bucket.',
    ),
  ),
  'CreatedAt?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>Indicates when the S3 bucket was created.</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
  'ServerSideEncryptionConfiguration?': type(
    AwsS3BucketServerSideEncryptionConfigurationSchema,
  ).and(type('unknown').describe('The encryption rules that are applied to the S3 bucket.')),
  'BucketLifecycleConfiguration?': type(AwsS3BucketBucketLifecycleConfigurationDetailsSchema).and(
    type('unknown').describe('The lifecycle configuration for objects in the S3 bucket.'),
  ),
  'PublicAccessBlockConfiguration?': type(AwsS3AccountPublicAccessBlockDetailsSchema).and(
    type('unknown').describe(
      'Provides information about the Amazon S3 Public Access Block configuration for the S3 bucket.',
    ),
  ),
  'AccessControlList?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The access control list for the S3 bucket.'),
  ),
  'BucketLoggingConfiguration?': type(AwsS3BucketLoggingConfigurationSchema).and(
    type('unknown').describe('The logging configuration for the S3 bucket.'),
  ),
  'BucketWebsiteConfiguration?': type(AwsS3BucketWebsiteConfigurationSchema).and(
    type('unknown').describe('The website configuration parameters for the S3 bucket.'),
  ),
  'BucketNotificationConfiguration?': type(AwsS3BucketNotificationConfigurationSchema).and(
    type('unknown').describe('The notification configuration for the S3 bucket.'),
  ),
  'BucketVersioningConfiguration?': type(AwsS3BucketBucketVersioningConfigurationSchema).and(
    type('unknown').describe('The versioning state of an S3 bucket.'),
  ),
  'ObjectLockConfiguration?': type(AwsS3BucketObjectLockConfigurationSchema).and(
    type('unknown').describe(
      ' Specifies which rule Amazon S3 applies by default to every new object placed in the specified bucket. ',
    ),
  ),
}).describe('The details of an Amazon S3 bucket.')

export type AwsS3BucketDetails = typeof AwsS3BucketDetailsSchema.infer

export const AwsS3ObjectDetailsSchema = type({
  'LastModified?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>Indicates when the object was last modified.</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
  'ETag?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The opaque identifier assigned by a web server to a specific version of a resource found at a URL.',
    ),
  ),
  'VersionId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The version of the object.'),
  ),
  'ContentType?': type(NonEmptyStringSchema).and(
    type('unknown').describe('A standard MIME type describing the format of the object data.'),
  ),
  'ServerSideEncryption?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'If the object is stored using server-side encryption, the value of the server-side encryption algorithm used when storing this object in Amazon S3.',
    ),
  ),
  'SSEKMSKeyId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The identifier of the KMS symmetric customer managed key that was used for the object.',
    ),
  ),
}).describe('Details about an Amazon S3 object.')

export type AwsS3ObjectDetails = typeof AwsS3ObjectDetailsSchema.infer

export const AwsSecretsManagerSecretRotationRulesSchema = type({
  'AutomaticallyAfterDays?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of days after the previous rotation to rotate the secret.',
    ),
  ),
}).describe('Defines the rotation schedule for the secret.')

export type AwsSecretsManagerSecretRotationRules =
  typeof AwsSecretsManagerSecretRotationRulesSchema.infer

export const AwsSecretsManagerSecretDetailsSchema = type({
  'RotationRules?': type(AwsSecretsManagerSecretRotationRulesSchema).and(
    type('unknown').describe('Defines the rotation schedule for the secret.'),
  ),
  'RotationOccurredWithinFrequency?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether the rotation occurred within the specified rotation frequency.',
    ),
  ),
  'KmsKeyId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The ARN, Key ID, or alias of the KMS key used to encrypt the <code>SecretString</code> or <code>SecretBinary</code> values for versions of this secret.',
    ),
  ),
  'RotationEnabled?': type(BooleanSchema).and(
    type('unknown').describe('Whether rotation is enabled.'),
  ),
  'RotationLambdaArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ARN of the Lambda function that rotates the secret.'),
  ),
  'Deleted?': type(BooleanSchema).and(type('unknown').describe('Whether the secret is deleted.')),
  'Name?': type(NonEmptyStringSchema).and(type('unknown').describe('The name of the secret.')),
  'Description?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The user-provided description of the secret.'),
  ),
}).describe('Details about an Secrets Manager secret.')

export type AwsSecretsManagerSecretDetails = typeof AwsSecretsManagerSecretDetailsSchema.infer

export const AwsIamAccessKeyStatusSchema = type("'Active' | 'Inactive'")

export type AwsIamAccessKeyStatus = typeof AwsIamAccessKeyStatusSchema.infer

export const AwsIamAccessKeySessionContextAttributesSchema = type({
  'MfaAuthenticated?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether the session used multi-factor authentication (MFA).',
    ),
  ),
  'CreationDate?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>Indicates when the session was created.</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
}).describe('Attributes of the session that the key was used for.')

export type AwsIamAccessKeySessionContextAttributes =
  typeof AwsIamAccessKeySessionContextAttributesSchema.infer

export const AwsIamAccessKeySessionContextSessionIssuerSchema = type({
  'Type?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The type of principal (user, role, or group) that created the session.',
    ),
  ),
  'PrincipalId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The principal ID of the principal (user, role, or group) that created the session.',
    ),
  ),
  'Arn?': type(NonEmptyStringSchema).and(type('unknown').describe('The ARN of the session.')),
  'AccountId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The identifier of the Amazon Web Services account that created the session.',
    ),
  ),
  'UserName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the principal that created the session.'),
  ),
}).describe('Information about the entity that created the session.')

export type AwsIamAccessKeySessionContextSessionIssuer =
  typeof AwsIamAccessKeySessionContextSessionIssuerSchema.infer

export const AwsIamAccessKeySessionContextSchema = type({
  'Attributes?': type(AwsIamAccessKeySessionContextAttributesSchema).and(
    type('unknown').describe('Attributes of the session that the key was used for.'),
  ),
  'SessionIssuer?': type(AwsIamAccessKeySessionContextSessionIssuerSchema).and(
    type('unknown').describe('Information about the entity that created the session.'),
  ),
}).describe('Provides information about the session that the key was used for.')

export type AwsIamAccessKeySessionContext = typeof AwsIamAccessKeySessionContextSchema.infer

export const AwsIamAccessKeyDetailsSchema = type({
  'UserName?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The user associated with the IAM access key related to a finding.</p> <p>The <code>UserName</code> parameter has been replaced with the <code>PrincipalName</code> parameter because access keys can also be assigned to principals that are not IAM users.</p>This filter is deprecated. Instead, use PrincipalName.',
    ),
  ),
  'Status?': type(AwsIamAccessKeyStatusSchema).and(
    type('unknown').describe('The status of the IAM access key related to a finding.'),
  ),
  'CreatedAt?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>Indicates when the IAM access key was created.</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
  'PrincipalId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ID of the principal associated with an access key.'),
  ),
  'PrincipalType?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The type of principal associated with an access key.'),
  ),
  'PrincipalName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the principal.'),
  ),
  'AccountId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The Amazon Web Services account ID of the account for the key.'),
  ),
  'AccessKeyId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The identifier of the access key.'),
  ),
  'SessionContext?': type(AwsIamAccessKeySessionContextSchema).and(
    type('unknown').describe('Information about the session that the key was used for.'),
  ),
}).describe('IAM access key details related to a finding.')

export type AwsIamAccessKeyDetails = typeof AwsIamAccessKeyDetailsSchema.infer

export const AwsIamAttachedManagedPolicySchema = type({
  'PolicyName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the policy.'),
  ),
  'PolicyArn?': type(NonEmptyStringSchema).and(type('unknown').describe('The ARN of the policy.')),
}).describe('A managed policy that is attached to an IAM principal.')

export type AwsIamAttachedManagedPolicy = typeof AwsIamAttachedManagedPolicySchema.infer

export const AwsIamAttachedManagedPolicyListSchema = type(AwsIamAttachedManagedPolicySchema).array()

export type AwsIamAttachedManagedPolicyList = typeof AwsIamAttachedManagedPolicyListSchema.infer

export const AwsIamPermissionsBoundarySchema = type({
  'PermissionsBoundaryArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ARN of the policy used to set the permissions boundary.'),
  ),
  'PermissionsBoundaryType?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The usage type for the permissions boundary.'),
  ),
}).describe(
  'Information about the policy used to set the permissions boundary for an IAM principal.',
)

export type AwsIamPermissionsBoundary = typeof AwsIamPermissionsBoundarySchema.infer

export const AwsIamUserPolicySchema = type({
  'PolicyName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the policy.'),
  ),
}).describe('Information about an inline policy that is embedded in the user.')

export type AwsIamUserPolicy = typeof AwsIamUserPolicySchema.infer

export const AwsIamUserPolicyListSchema = type(AwsIamUserPolicySchema).array()

export type AwsIamUserPolicyList = typeof AwsIamUserPolicyListSchema.infer

export const AwsIamUserDetailsSchema = type({
  'AttachedManagedPolicies?': type(AwsIamAttachedManagedPolicyListSchema).and(
    type('unknown').describe('A list of the managed policies that are attached to the user.'),
  ),
  'CreateDate?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>Indicates when the user was created.</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
  'GroupList?': type(StringListSchema).and(
    type('unknown').describe('A list of IAM groups that the user belongs to.'),
  ),
  'Path?': type(NonEmptyStringSchema).and(type('unknown').describe('The path to the user.')),
  'PermissionsBoundary?': type(AwsIamPermissionsBoundarySchema).and(
    type('unknown').describe('The permissions boundary for the user.'),
  ),
  'UserId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The unique identifier for the user.'),
  ),
  'UserName?': type(NonEmptyStringSchema).and(type('unknown').describe('The name of the user.')),
  'UserPolicyList?': type(AwsIamUserPolicyListSchema).and(
    type('unknown').describe('The list of inline policies that are embedded in the user.'),
  ),
}).describe('Information about an IAM user.')

export type AwsIamUserDetails = typeof AwsIamUserDetailsSchema.infer

export const AwsIamPolicyVersionSchema = type({
  'VersionId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The identifier of the policy version.'),
  ),
  'IsDefaultVersion?': type(BooleanSchema).and(
    type('unknown').describe('Whether the version is the default version.'),
  ),
  'CreateDate?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>Indicates when the version was created.</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
}).describe('A version of an IAM policy.')

export type AwsIamPolicyVersion = typeof AwsIamPolicyVersionSchema.infer

export const AwsIamPolicyVersionListSchema = type(AwsIamPolicyVersionSchema).array()

export type AwsIamPolicyVersionList = typeof AwsIamPolicyVersionListSchema.infer

export const AwsIamPolicyDetailsSchema = type({
  'AttachmentCount?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of users, groups, and roles that the policy is attached to.',
    ),
  ),
  'CreateDate?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>When the policy was created.</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
  'DefaultVersionId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The identifier of the default version of the policy.'),
  ),
  'Description?': type(NonEmptyStringSchema).and(
    type('unknown').describe('A description of the policy.'),
  ),
  'IsAttachable?': type(BooleanSchema).and(
    type('unknown').describe('Whether the policy can be attached to a user, group, or role.'),
  ),
  'Path?': type(NonEmptyStringSchema).and(type('unknown').describe('The path to the policy.')),
  'PermissionsBoundaryUsageCount?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of users and roles that use the policy to set the permissions boundary.',
    ),
  ),
  'PolicyId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The unique identifier of the policy.'),
  ),
  'PolicyName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the policy.'),
  ),
  'PolicyVersionList?': type(AwsIamPolicyVersionListSchema).and(
    type('unknown').describe('List of versions of the policy.'),
  ),
  'UpdateDate?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>When the policy was most recently updated.</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
}).describe('Represents an IAM permissions policy.')

export type AwsIamPolicyDetails = typeof AwsIamPolicyDetailsSchema.infer

export const AwsApiGatewayV2RouteSettingsSchema = type({
  'DetailedMetricsEnabled?': type(BooleanSchema).and(
    type('unknown').describe('Indicates whether detailed metrics are enabled.'),
  ),
  'LoggingLevel?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The logging level. The logging level affects the log entries that are pushed to CloudWatch Logs. Supported only for WebSocket APIs.</p> <p>If the logging level is <code>ERROR</code>, then the logs only include error-level entries.</p> <p>If the logging level is <code>INFO</code>, then the logs include both <code>ERROR</code> events and extra informational events.</p> <p>Valid values: <code>OFF</code> | <code>ERROR</code> | <code>INFO</code> </p>',
    ),
  ),
  'DataTraceEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether data trace logging is enabled. Data trace logging affects the log entries that are pushed to CloudWatch Logs. Supported only for WebSocket APIs.',
    ),
  ),
  'ThrottlingBurstLimit?': type(IntegerSchema).and(
    type('unknown').describe('The throttling burst limit.'),
  ),
  'ThrottlingRateLimit?': type(DoubleSchema).and(
    type('unknown').describe('The throttling rate limit.'),
  ),
}).describe('Contains route settings for a stage.')

export type AwsApiGatewayV2RouteSettings = typeof AwsApiGatewayV2RouteSettingsSchema.infer

export const AwsApiGatewayAccessLogSettingsSchema = type({
  'Format?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'A single-line format of the access logs of data, as specified by selected <code>$context</code> variables. The format must include at least <code>$context.requestId</code>.',
    ),
  ),
  'DestinationArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The ARN of the CloudWatch Logs log group that receives the access logs.',
    ),
  ),
}).describe('Contains information about settings for logging access for the stage.')

export type AwsApiGatewayAccessLogSettings = typeof AwsApiGatewayAccessLogSettingsSchema.infer

export const AwsApiGatewayV2StageDetailsSchema = type({
  'ClientCertificateId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The identifier of a client certificate for a stage. Supported only for WebSocket API calls.',
    ),
  ),
  'CreatedDate?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>Indicates when the stage was created.</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
  'Description?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The description of the stage.'),
  ),
  'DefaultRouteSettings?': type(AwsApiGatewayV2RouteSettingsSchema).and(
    type('unknown').describe('Default route settings for the stage.'),
  ),
  'DeploymentId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The identifier of the deployment that the stage is associated with. ',
    ),
  ),
  'LastUpdatedDate?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>Indicates when the stage was most recently updated.</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
  'RouteSettings?': type(AwsApiGatewayV2RouteSettingsSchema).and(
    type('unknown').describe('The route settings for the stage.'),
  ),
  'StageName?': type(NonEmptyStringSchema).and(type('unknown').describe('The name of the stage.')),
  'StageVariables?': type(FieldMapSchema).and(
    type('unknown').describe(
      '<p>A map that defines the stage variables for the stage.</p> <p>Variable names can have alphanumeric and underscore characters.</p> <p>Variable values can contain the following characters:</p> <ul> <li> <p>Uppercase and lowercase letters</p> </li> <li> <p>Numbers</p> </li> <li> <p>Special characters -._~:/?#&amp;=,</p> </li> </ul>',
    ),
  ),
  'AccessLogSettings?': type(AwsApiGatewayAccessLogSettingsSchema).and(
    type('unknown').describe('Information about settings for logging access for the stage.'),
  ),
  'AutoDeploy?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether updates to an API automatically trigger a new deployment.',
    ),
  ),
  'LastDeploymentStatusMessage?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The status of the last deployment of a stage. Supported only if the stage has automatic deployment enabled.',
    ),
  ),
  'ApiGatewayManaged?': type(BooleanSchema).and(
    type('unknown').describe('Indicates whether the stage is managed by API Gateway.'),
  ),
}).describe('Contains information about a version 2 stage for Amazon API Gateway.')

export type AwsApiGatewayV2StageDetails = typeof AwsApiGatewayV2StageDetailsSchema.infer

export const AwsCorsConfigurationSchema = type({
  'AllowOrigins?': type(NonEmptyStringListSchema).and(
    type('unknown').describe('The allowed origins for CORS requests.'),
  ),
  'AllowCredentials?': type(BooleanSchema).and(
    type('unknown').describe('Indicates whether the CORS request includes credentials.'),
  ),
  'ExposeHeaders?': type(NonEmptyStringListSchema).and(
    type('unknown').describe('The exposed headers for CORS requests.'),
  ),
  'MaxAge?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of seconds for which the browser caches preflight request results.',
    ),
  ),
  'AllowMethods?': type(NonEmptyStringListSchema).and(
    type('unknown').describe('The allowed methods for CORS requests.'),
  ),
  'AllowHeaders?': type(NonEmptyStringListSchema).and(
    type('unknown').describe('The allowed headers for CORS requests.'),
  ),
}).describe(
  'Contains the cross-origin resource sharing (CORS) configuration for the API. CORS is only supported for HTTP APIs.',
)

export type AwsCorsConfiguration = typeof AwsCorsConfigurationSchema.infer

export const AwsApiGatewayV2ApiDetailsSchema = type({
  'ApiEndpoint?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The URI of the API. </p> <p>Uses the format <code> <i>&lt;api-id&gt;</i>.execute-api.<i>&lt;region&gt;</i>.amazonaws.com</code> </p> <p>The stage name is typically appended to the URI to form a complete path to a deployed API stage.</p>',
    ),
  ),
  'ApiId?': type(NonEmptyStringSchema).and(type('unknown').describe('The identifier of the API.')),
  'ApiKeySelectionExpression?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'An API key selection expression. Supported only for WebSocket APIs. ',
    ),
  ),
  'CreatedDate?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>Indicates when the API was created.</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
  'Description?': type(NonEmptyStringSchema).and(
    type('unknown').describe('A description of the API.'),
  ),
  'Version?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The version identifier for the API.'),
  ),
  'Name?': type(NonEmptyStringSchema).and(type('unknown').describe('The name of the API.')),
  'ProtocolType?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The API protocol for the API.</p> <p>Valid values: <code>WEBSOCKET</code> | <code>HTTP</code> </p>',
    ),
  ),
  'RouteSelectionExpression?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The route selection expression for the API.</p> <p>For HTTP APIs, must be <code>${request.method} ${request.path}</code>. This is the default value for HTTP APIs.</p> <p>For WebSocket APIs, there is no default value.</p>',
    ),
  ),
  'CorsConfiguration?': type(AwsCorsConfigurationSchema).and(
    type('unknown').describe(
      'A cross-origin resource sharing (CORS) configuration. Supported only for HTTP APIs.',
    ),
  ),
}).describe('Contains information about a version 2 API in Amazon API Gateway.')

export type AwsApiGatewayV2ApiDetails = typeof AwsApiGatewayV2ApiDetailsSchema.infer

export const AwsDynamoDbTableAttributeDefinitionSchema = type({
  'AttributeName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the attribute.'),
  ),
  'AttributeType?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The type of the attribute.'),
  ),
}).describe('Contains a definition of an attribute for the table.')

export type AwsDynamoDbTableAttributeDefinition =
  typeof AwsDynamoDbTableAttributeDefinitionSchema.infer

export const AwsDynamoDbTableAttributeDefinitionListSchema = type(
  AwsDynamoDbTableAttributeDefinitionSchema,
).array()

export type AwsDynamoDbTableAttributeDefinitionList =
  typeof AwsDynamoDbTableAttributeDefinitionListSchema.infer

export const AwsDynamoDbTableBillingModeSummarySchema = type({
  'BillingMode?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The method used to charge for read and write throughput and to manage capacity.',
    ),
  ),
  'LastUpdateToPayPerRequestDateTime?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>If the billing mode is <code>PAY_PER_REQUEST</code>, indicates when the billing mode was set to that value.</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
}).describe('Provides information about the billing for read/write capacity on the table.')

export type AwsDynamoDbTableBillingModeSummary =
  typeof AwsDynamoDbTableBillingModeSummarySchema.infer

export const SizeBytesSchema = type('number.integer')

export type SizeBytes = typeof SizeBytesSchema.infer

export const AwsDynamoDbTableKeySchemaSchema = type({
  'AttributeName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the key schema attribute.'),
  ),
  'KeyType?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The type of key used for the key schema attribute. Valid values are <code>HASH</code> or <code>RANGE</code>.',
    ),
  ),
}).describe(
  'A component of the key schema for the DynamoDB table, a global secondary index, or a local secondary index.',
)

export type AwsDynamoDbTableKeySchema = typeof AwsDynamoDbTableKeySchemaSchema.infer

export const AwsDynamoDbTableKeySchemaListSchema = type(AwsDynamoDbTableKeySchemaSchema).array()

export type AwsDynamoDbTableKeySchemaList = typeof AwsDynamoDbTableKeySchemaListSchema.infer

export const AwsDynamoDbTableProjectionSchema = type({
  'NonKeyAttributes?': type(StringListSchema).and(
    type('unknown').describe(
      'The nonkey attributes that are projected into the index. For each attribute, provide the attribute name.',
    ),
  ),
  'ProjectionType?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The types of attributes that are projected into the index. Valid values are as follows:</p> <ul> <li> <p> <code>ALL</code> </p> </li> <li> <p> <code>INCLUDE</code> </p> </li> <li> <p> <code>KEYS_ONLY</code> </p> </li> </ul>',
    ),
  ),
}).describe(
  'For global and local secondary indexes, identifies the attributes that are copied from the table into the index.',
)

export type AwsDynamoDbTableProjection = typeof AwsDynamoDbTableProjectionSchema.infer

export const AwsDynamoDbTableProvisionedThroughputSchema = type({
  'LastDecreaseDateTime?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>Indicates when the provisioned throughput was last decreased.</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
  'LastIncreaseDateTime?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>Indicates when the provisioned throughput was last increased.</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
  'NumberOfDecreasesToday?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of times during the current UTC calendar day that the provisioned throughput was decreased.',
    ),
  ),
  'ReadCapacityUnits?': type(IntegerSchema).and(
    type('unknown').describe(
      'The maximum number of strongly consistent reads consumed per second before DynamoDB returns a <code>ThrottlingException</code>.',
    ),
  ),
  'WriteCapacityUnits?': type(IntegerSchema).and(
    type('unknown').describe(
      'The maximum number of writes consumed per second before DynamoDB returns a <code>ThrottlingException</code>.',
    ),
  ),
}).describe(
  'Information about the provisioned throughput for the table or for a global secondary index.',
)

export type AwsDynamoDbTableProvisionedThroughput =
  typeof AwsDynamoDbTableProvisionedThroughputSchema.infer

export const AwsDynamoDbTableGlobalSecondaryIndexSchema = type({
  'Backfilling?': type(BooleanSchema).and(
    type('unknown').describe('Whether the index is currently backfilling.'),
  ),
  'IndexArn?': type(NonEmptyStringSchema).and(type('unknown').describe('The ARN of the index.')),
  'IndexName?': type(NonEmptyStringSchema).and(type('unknown').describe('The name of the index.')),
  'IndexSizeBytes?': type(SizeBytesSchema).and(
    type('unknown').describe('The total size in bytes of the index.'),
  ),
  'IndexStatus?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The current status of the index.</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATING</code> </p> </li> <li> <p> <code>DELETING</code> </p> </li> <li> <p> <code>UPDATING</code> </p> </li> </ul>',
    ),
  ),
  'ItemCount?': type(IntegerSchema).and(
    type('unknown').describe('The number of items in the index.'),
  ),
  'KeySchema?': type(AwsDynamoDbTableKeySchemaListSchema).and(
    type('unknown').describe('The key schema for the index.'),
  ),
  'Projection?': type(AwsDynamoDbTableProjectionSchema).and(
    type('unknown').describe('Attributes that are copied from the table into an index.'),
  ),
  'ProvisionedThroughput?': type(AwsDynamoDbTableProvisionedThroughputSchema).and(
    type('unknown').describe(
      'Information about the provisioned throughput settings for the indexes.',
    ),
  ),
}).describe('Information abut a global secondary index for the table.')

export type AwsDynamoDbTableGlobalSecondaryIndex =
  typeof AwsDynamoDbTableGlobalSecondaryIndexSchema.infer

export const AwsDynamoDbTableGlobalSecondaryIndexListSchema = type(
  AwsDynamoDbTableGlobalSecondaryIndexSchema,
).array()

export type AwsDynamoDbTableGlobalSecondaryIndexList =
  typeof AwsDynamoDbTableGlobalSecondaryIndexListSchema.infer

export const AwsDynamoDbTableLocalSecondaryIndexSchema = type({
  'IndexArn?': type(NonEmptyStringSchema).and(type('unknown').describe('The ARN of the index.')),
  'IndexName?': type(NonEmptyStringSchema).and(type('unknown').describe('The name of the index.')),
  'KeySchema?': type(AwsDynamoDbTableKeySchemaListSchema).and(
    type('unknown').describe('The complete key schema for the index.'),
  ),
  'Projection?': type(AwsDynamoDbTableProjectionSchema).and(
    type('unknown').describe(
      'Attributes that are copied from the table into the index. These are in addition to the primary key attributes and index key attributes, which are automatically projected.',
    ),
  ),
}).describe('Information about a local secondary index for a DynamoDB table.')

export type AwsDynamoDbTableLocalSecondaryIndex =
  typeof AwsDynamoDbTableLocalSecondaryIndexSchema.infer

export const AwsDynamoDbTableLocalSecondaryIndexListSchema = type(
  AwsDynamoDbTableLocalSecondaryIndexSchema,
).array()

export type AwsDynamoDbTableLocalSecondaryIndexList =
  typeof AwsDynamoDbTableLocalSecondaryIndexListSchema.infer

export const AwsDynamoDbTableProvisionedThroughputOverrideSchema = type({
  'ReadCapacityUnits?': type(IntegerSchema).and(
    type('unknown').describe('The read capacity units for the replica.'),
  ),
}).describe('Replica-specific configuration for the provisioned throughput.')

export type AwsDynamoDbTableProvisionedThroughputOverride =
  typeof AwsDynamoDbTableProvisionedThroughputOverrideSchema.infer

export const AwsDynamoDbTableReplicaGlobalSecondaryIndexSchema = type({
  'IndexName?': type(NonEmptyStringSchema).and(type('unknown').describe('The name of the index.')),
  'ProvisionedThroughputOverride?': type(AwsDynamoDbTableProvisionedThroughputOverrideSchema).and(
    type('unknown').describe(
      'Replica-specific configuration for the provisioned throughput for the index.',
    ),
  ),
}).describe('Information about a global secondary index for a DynamoDB table replica.')

export type AwsDynamoDbTableReplicaGlobalSecondaryIndex =
  typeof AwsDynamoDbTableReplicaGlobalSecondaryIndexSchema.infer

export const AwsDynamoDbTableReplicaGlobalSecondaryIndexListSchema = type(
  AwsDynamoDbTableReplicaGlobalSecondaryIndexSchema,
).array()

export type AwsDynamoDbTableReplicaGlobalSecondaryIndexList =
  typeof AwsDynamoDbTableReplicaGlobalSecondaryIndexListSchema.infer

export const AwsDynamoDbTableReplicaSchema = type({
  'GlobalSecondaryIndexes?': type(AwsDynamoDbTableReplicaGlobalSecondaryIndexListSchema).and(
    type('unknown').describe('List of global secondary indexes for the replica.'),
  ),
  'KmsMasterKeyId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The identifier of the KMS key that will be used for KMS encryption for the replica.',
    ),
  ),
  'ProvisionedThroughputOverride?': type(AwsDynamoDbTableProvisionedThroughputOverrideSchema).and(
    type('unknown').describe('Replica-specific configuration for the provisioned throughput.'),
  ),
  'RegionName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the Region where the replica is located.'),
  ),
  'ReplicaStatus?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The current status of the replica. Valid values are as follows:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATING</code> </p> </li> <li> <p> <code>CREATION_FAILED</code> </p> </li> <li> <p> <code>DELETING</code> </p> </li> <li> <p> <code>UPDATING</code> </p> </li> </ul>',
    ),
  ),
  'ReplicaStatusDescription?': type(NonEmptyStringSchema).and(
    type('unknown').describe('Detailed information about the replica status.'),
  ),
}).describe('Information about a replica of a DynamoDB table.')

export type AwsDynamoDbTableReplica = typeof AwsDynamoDbTableReplicaSchema.infer

export const AwsDynamoDbTableReplicaListSchema = type(AwsDynamoDbTableReplicaSchema).array()

export type AwsDynamoDbTableReplicaList = typeof AwsDynamoDbTableReplicaListSchema.infer

export const AwsDynamoDbTableRestoreSummarySchema = type({
  'SourceBackupArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ARN of the source backup from which the table was restored.'),
  ),
  'SourceTableArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ARN of the source table for the backup.'),
  ),
  'RestoreDateTime?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>Indicates the point in time that the table was restored to.</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
  'RestoreInProgress?': type(BooleanSchema).and(
    type('unknown').describe('Whether a restore is currently in progress.'),
  ),
}).describe('Information about the restore for the table.')

export type AwsDynamoDbTableRestoreSummary = typeof AwsDynamoDbTableRestoreSummarySchema.infer

export const AwsDynamoDbTableSseDescriptionSchema = type({
  'InaccessibleEncryptionDateTime?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>If the key is inaccessible, the date and time when DynamoDB detected that the key was inaccessible.</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
  'Status?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The status of the server-side encryption.'),
  ),
  'SseType?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The type of server-side encryption.'),
  ),
  'KmsMasterKeyArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ARN of the KMS key that is used for the KMS encryption.'),
  ),
}).describe('Information about the server-side encryption for the table.')

export type AwsDynamoDbTableSseDescription = typeof AwsDynamoDbTableSseDescriptionSchema.infer

export const AwsDynamoDbTableStreamSpecificationSchema = type({
  'StreamEnabled?': type(BooleanSchema).and(
    type('unknown').describe('Indicates whether DynamoDB Streams is enabled on the table.'),
  ),
  'StreamViewType?': type(NonEmptyStringSchema).and(
    type('unknown').describe('Determines the information that is written to the table.'),
  ),
}).describe('The current DynamoDB Streams configuration for the table.')

export type AwsDynamoDbTableStreamSpecification =
  typeof AwsDynamoDbTableStreamSpecificationSchema.infer

export const AwsDynamoDbTableDetailsSchema = type({
  'AttributeDefinitions?': type(AwsDynamoDbTableAttributeDefinitionListSchema).and(
    type('unknown').describe('A list of attribute definitions for the table.'),
  ),
  'BillingModeSummary?': type(AwsDynamoDbTableBillingModeSummarySchema).and(
    type('unknown').describe('Information about the billing for read/write capacity on the table.'),
  ),
  'CreationDateTime?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>Indicates when the table was created.</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
  'GlobalSecondaryIndexes?': type(AwsDynamoDbTableGlobalSecondaryIndexListSchema).and(
    type('unknown').describe('List of global secondary indexes for the table.'),
  ),
  'GlobalTableVersion?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The version of global tables being used.'),
  ),
  'ItemCount?': type(IntegerSchema).and(
    type('unknown').describe('The number of items in the table.'),
  ),
  'KeySchema?': type(AwsDynamoDbTableKeySchemaListSchema).and(
    type('unknown').describe('The primary key structure for the table.'),
  ),
  'LatestStreamArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ARN of the latest stream for the table.'),
  ),
  'LatestStreamLabel?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The label of the latest stream. The label is not a unique identifier.',
    ),
  ),
  'LocalSecondaryIndexes?': type(AwsDynamoDbTableLocalSecondaryIndexListSchema).and(
    type('unknown').describe('The list of local secondary indexes for the table.'),
  ),
  'ProvisionedThroughput?': type(AwsDynamoDbTableProvisionedThroughputSchema).and(
    type('unknown').describe('Information about the provisioned throughput for the table.'),
  ),
  'Replicas?': type(AwsDynamoDbTableReplicaListSchema).and(
    type('unknown').describe('The list of replicas of this table.'),
  ),
  'RestoreSummary?': type(AwsDynamoDbTableRestoreSummarySchema).and(
    type('unknown').describe('Information about the restore for the table.'),
  ),
  'SseDescription?': type(AwsDynamoDbTableSseDescriptionSchema).and(
    type('unknown').describe('Information about the server-side encryption for the table.'),
  ),
  'StreamSpecification?': type(AwsDynamoDbTableStreamSpecificationSchema).and(
    type('unknown').describe('The current DynamoDB Streams configuration for the table.'),
  ),
  'TableId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The identifier of the table.'),
  ),
  'TableName?': type(NonEmptyStringSchema).and(type('unknown').describe('The name of the table.')),
  'TableSizeBytes?': type(SizeBytesSchema).and(
    type('unknown').describe('The total size of the table in bytes.'),
  ),
  'TableStatus?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The current status of the table. Valid values are as follows:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>ARCHIVED</code> </p> </li> <li> <p> <code>ARCHIVING</code> </p> </li> <li> <p> <code>CREATING</code> </p> </li> <li> <p> <code>DELETING</code> </p> </li> <li> <p> <code>INACCESSIBLE_ENCRYPTION_CREDENTIALS</code> </p> </li> <li> <p> <code>UPDATING</code> </p> </li> </ul>',
    ),
  ),
}).describe('Provides details about a DynamoDB table.')

export type AwsDynamoDbTableDetails = typeof AwsDynamoDbTableDetailsSchema.infer

export const AwsApiGatewayMethodSettingsSchema = type({
  'MetricsEnabled?': type(BooleanSchema).and(
    type('unknown').describe('Indicates whether CloudWatch metrics are enabled for the method. '),
  ),
  'LoggingLevel?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The logging level for this method. The logging level affects the log entries that are pushed to CloudWatch Logs.</p> <p>If the logging level is <code>ERROR</code>, then the logs only include error-level entries.</p> <p>If the logging level is <code>INFO</code>, then the logs include both <code>ERROR</code> events and extra informational events.</p> <p>Valid values: <code>OFF</code> | <code>ERROR</code> | <code>INFO</code> </p>',
    ),
  ),
  'DataTraceEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether data trace logging is enabled for the method. Data trace logging affects the log entries that are pushed to CloudWatch Logs.',
    ),
  ),
  'ThrottlingBurstLimit?': type(IntegerSchema).and(
    type('unknown').describe('The throttling burst limit for the method.'),
  ),
  'ThrottlingRateLimit?': type(DoubleSchema).and(
    type('unknown').describe('The throttling rate limit for the method.'),
  ),
  'CachingEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether responses are cached and returned for requests. For responses to be cached, a cache cluster must be enabled on the stage.',
    ),
  ),
  'CacheTtlInSeconds?': type(IntegerSchema).and(
    type('unknown').describe(
      'Specifies the time to live (TTL), in seconds, for cached responses. The higher the TTL, the longer the response is cached.',
    ),
  ),
  'CacheDataEncrypted?': type(BooleanSchema).and(
    type('unknown').describe('Indicates whether the cached responses are encrypted. '),
  ),
  'RequireAuthorizationForCacheControl?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether authorization is required for a cache invalidation request.',
    ),
  ),
  'UnauthorizedCacheControlHeaderStrategy?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>Indicates how to handle unauthorized requests for cache invalidation.</p> <p>Valid values: <code>FAIL_WITH_403</code> | <code>SUCCEED_WITH_RESPONSE_HEADER</code> | <code>SUCCEED_WITHOUT_RESPONSE_HEADER</code> </p>',
    ),
  ),
  'HttpMethod?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The HTTP method. You can use an asterisk (*) as a wildcard to apply method settings to multiple methods.',
    ),
  ),
  'ResourcePath?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The resource path for this method. Forward slashes (/) are encoded as ~1 . The initial slash must include a forward slash.</p> <p>For example, the path value <code>/resource/subresource</code> must be encoded as <code>/~1resource~1subresource</code>.</p> <p>To specify the root path, use only a slash (/). You can use an asterisk (*) as a wildcard to apply method settings to multiple methods.</p>',
    ),
  ),
}).describe('Defines settings for a method for the stage.')

export type AwsApiGatewayMethodSettings = typeof AwsApiGatewayMethodSettingsSchema.infer

export const AwsApiGatewayMethodSettingsListSchema = type(AwsApiGatewayMethodSettingsSchema).array()

export type AwsApiGatewayMethodSettingsList = typeof AwsApiGatewayMethodSettingsListSchema.infer

export const AwsApiGatewayCanarySettingsSchema = type({
  'PercentTraffic?': type(DoubleSchema).and(
    type('unknown').describe('The percentage of traffic that is diverted to a canary deployment.'),
  ),
  'DeploymentId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The deployment identifier for the canary deployment.'),
  ),
  'StageVariableOverrides?': type(FieldMapSchema).and(
    type('unknown').describe(
      '<p>Stage variables that are overridden in the canary release deployment. The variables include new stage variables that are introduced in the canary.</p> <p>Each variable is represented as a string-to-string map between the stage variable name and the variable value.</p>',
    ),
  ),
  'UseStageCache?': type(BooleanSchema).and(
    type('unknown').describe('Indicates whether the canary deployment uses the stage cache.'),
  ),
}).describe('Contains information about settings for canary deployment in the stage.')

export type AwsApiGatewayCanarySettings = typeof AwsApiGatewayCanarySettingsSchema.infer

export const AwsApiGatewayStageDetailsSchema = type({
  'DeploymentId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The identifier of the deployment that the stage points to.'),
  ),
  'ClientCertificateId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The identifier of the client certificate for the stage.'),
  ),
  'StageName?': type(NonEmptyStringSchema).and(type('unknown').describe('The name of the stage.')),
  'Description?': type(NonEmptyStringSchema).and(
    type('unknown').describe('A description of the stage.'),
  ),
  'CacheClusterEnabled?': type(BooleanSchema).and(
    type('unknown').describe('Indicates whether a cache cluster is enabled for the stage.'),
  ),
  'CacheClusterSize?': type(NonEmptyStringSchema).and(
    type('unknown').describe('If a cache cluster is enabled, the size of the cache cluster.'),
  ),
  'CacheClusterStatus?': type(NonEmptyStringSchema).and(
    type('unknown').describe('If a cache cluster is enabled, the status of the cache cluster.'),
  ),
  'MethodSettings?': type(AwsApiGatewayMethodSettingsListSchema).and(
    type('unknown').describe('Defines the method settings for the stage.'),
  ),
  'Variables?': type(FieldMapSchema).and(
    type('unknown').describe(
      '<p>A map that defines the stage variables for the stage.</p> <p>Variable names can have alphanumeric and underscore characters.</p> <p>Variable values can contain the following characters:</p> <ul> <li> <p>Uppercase and lowercase letters</p> </li> <li> <p>Numbers</p> </li> <li> <p>Special characters -._~:/?#&amp;=,</p> </li> </ul>',
    ),
  ),
  'DocumentationVersion?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The version of the API documentation that is associated with the stage.',
    ),
  ),
  'AccessLogSettings?': type(AwsApiGatewayAccessLogSettingsSchema).and(
    type('unknown').describe('Settings for logging access for the stage.'),
  ),
  'CanarySettings?': type(AwsApiGatewayCanarySettingsSchema).and(
    type('unknown').describe('Information about settings for canary deployment in the stage.'),
  ),
  'TracingEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether active tracing with X-Ray is enabled for the stage.',
    ),
  ),
  'CreatedDate?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>Indicates when the stage was created.</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
  'LastUpdatedDate?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>Indicates when the stage was most recently updated.</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
  'WebAclArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ARN of the web ACL associated with the stage.'),
  ),
}).describe('Provides information about a version 1 Amazon API Gateway stage.')

export type AwsApiGatewayStageDetails = typeof AwsApiGatewayStageDetailsSchema.infer

export const AwsApiGatewayEndpointConfigurationSchema = type({
  'Types?': type(NonEmptyStringListSchema).and(
    type('unknown').describe(
      '<p>A list of endpoint types for the REST API.</p> <p>For an edge-optimized API, the endpoint type is <code>EDGE</code>. For a Regional API, the endpoint type is <code>REGIONAL</code>. For a private API, the endpoint type is <code>PRIVATE</code>.</p>',
    ),
  ),
}).describe('Contains information about the endpoints for the API.')

export type AwsApiGatewayEndpointConfiguration =
  typeof AwsApiGatewayEndpointConfigurationSchema.infer

export const AwsApiGatewayRestApiDetailsSchema = type({
  'Id?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The identifier of the REST API.'),
  ),
  'Name?': type(NonEmptyStringSchema).and(type('unknown').describe('The name of the REST API.')),
  'Description?': type(NonEmptyStringSchema).and(
    type('unknown').describe('A description of the REST API.'),
  ),
  'CreatedDate?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>Indicates when the API was created.</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
  'Version?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The version identifier for the REST API.'),
  ),
  'BinaryMediaTypes?': type(NonEmptyStringListSchema).and(
    type('unknown').describe('The list of binary media types supported by the REST API.'),
  ),
  'MinimumCompressionSize?': type(IntegerSchema).and(
    type('unknown').describe(
      '<p>The minimum size in bytes of a payload before compression is enabled.</p> <p>If <code>null</code>, then compression is disabled.</p> <p>If 0, then all payloads are compressed.</p>',
    ),
  ),
  'ApiKeySource?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The source of the API key for metering requests according to a usage plan.</p> <p> <code>HEADER</code> indicates whether to read the API key from the X-API-Key header of a request.</p> <p> <code>AUTHORIZER</code> indicates whether to read the API key from the <code>UsageIdentifierKey</code> from a custom authorizer.</p>',
    ),
  ),
  'EndpointConfiguration?': type(AwsApiGatewayEndpointConfigurationSchema).and(
    type('unknown').describe('The endpoint configuration of the REST API.'),
  ),
}).describe('Contains information about a REST API in version 1 of Amazon API Gateway.')

export type AwsApiGatewayRestApiDetails = typeof AwsApiGatewayRestApiDetailsSchema.infer

export const AwsCloudTrailTrailDetailsSchema = type({
  'CloudWatchLogsLogGroupArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ARN of the log group that CloudTrail logs are delivered to.'),
  ),
  'CloudWatchLogsRoleArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The ARN of the role that the CloudWatch Events endpoint assumes when it writes to the log group.',
    ),
  ),
  'HasCustomEventSelectors?': type(BooleanSchema).and(
    type('unknown').describe('Indicates whether the trail has custom event selectors.'),
  ),
  'HomeRegion?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The Region where the trail was created.'),
  ),
  'IncludeGlobalServiceEvents?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether the trail publishes events from global services such as IAM to the log files.',
    ),
  ),
  'IsMultiRegionTrail?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether the trail applies only to the current Region or to all Regions.',
    ),
  ),
  'IsOrganizationTrail?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether the trail is created for all accounts in an organization in Organizations, or only for the current Amazon Web Services account.',
    ),
  ),
  'KmsKeyId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The KMS key ID to use to encrypt the logs.'),
  ),
  'LogFileValidationEnabled?': type(BooleanSchema).and(
    type('unknown').describe('Indicates whether CloudTrail log file validation is enabled.'),
  ),
  'Name?': type(NonEmptyStringSchema).and(type('unknown').describe('The name of the trail.')),
  'S3BucketName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the S3 bucket where the log files are published.'),
  ),
  'S3KeyPrefix?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The S3 key prefix. The key prefix is added after the name of the S3 bucket where the log files are published.',
    ),
  ),
  'SnsTopicArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The ARN of the SNS topic that is used for notifications of log file delivery.',
    ),
  ),
  'SnsTopicName?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The name of the SNS topic that is used for notifications of log file delivery.',
    ),
  ),
  'TrailArn?': type(NonEmptyStringSchema).and(type('unknown').describe('The ARN of the trail.')),
}).describe('Provides details about a CloudTrail trail.')

export type AwsCloudTrailTrailDetails = typeof AwsCloudTrailTrailDetailsSchema.infer

export const AwsSsmComplianceSummarySchema = type({
  'Status?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The current patch compliance status. Valid values are as follows:</p> <ul> <li> <p> <code>COMPLIANT</code> </p> </li> <li> <p> <code>NON_COMPLIANT</code> </p> </li> <li> <p> <code>UNSPECIFIED_DATA</code> </p> </li> </ul>',
    ),
  ),
  'CompliantCriticalCount?': type(IntegerSchema).and(
    type('unknown').describe(
      'For the patches that are compliant, the number that have a severity of <code>CRITICAL</code>.',
    ),
  ),
  'CompliantHighCount?': type(IntegerSchema).and(
    type('unknown').describe(
      'For the patches that are compliant, the number that have a severity of <code>HIGH</code>.',
    ),
  ),
  'CompliantMediumCount?': type(IntegerSchema).and(
    type('unknown').describe(
      'For the patches that are compliant, the number that have a severity of <code>MEDIUM</code>.',
    ),
  ),
  'ExecutionType?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The type of execution that was used determine compliance.'),
  ),
  'NonCompliantCriticalCount?': type(IntegerSchema).and(
    type('unknown').describe(
      'For the patch items that are noncompliant, the number of items that have a severity of <code>CRITICAL</code>.',
    ),
  ),
  'CompliantInformationalCount?': type(IntegerSchema).and(
    type('unknown').describe(
      'For the patches that are compliant, the number that have a severity of <code>INFORMATIONAL</code>.',
    ),
  ),
  'NonCompliantInformationalCount?': type(IntegerSchema).and(
    type('unknown').describe(
      'For the patches that are noncompliant, the number that have a severity of <code>INFORMATIONAL</code>.',
    ),
  ),
  'CompliantUnspecifiedCount?': type(IntegerSchema).and(
    type('unknown').describe(
      'For the patches that are compliant, the number that have a severity of <code>UNSPECIFIED</code>.',
    ),
  ),
  'NonCompliantLowCount?': type(IntegerSchema).and(
    type('unknown').describe(
      'For the patches that are noncompliant, the number that have a severity of <code>LOW</code>.',
    ),
  ),
  'NonCompliantHighCount?': type(IntegerSchema).and(
    type('unknown').describe(
      'For the patches that are noncompliant, the number that have a severity of <code>HIGH</code>.',
    ),
  ),
  'CompliantLowCount?': type(IntegerSchema).and(
    type('unknown').describe(
      'For the patches that are compliant, the number that have a severity of <code>LOW</code>.',
    ),
  ),
  'ComplianceType?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The type of resource for which the compliance was determined. For <code>AwsSsmPatchCompliance</code>, <code>ComplianceType</code> is <code>Patch</code>. ',
    ),
  ),
  'PatchBaselineId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The identifier of the patch baseline. The patch baseline lists the patches that are approved for installation.',
    ),
  ),
  'OverallSeverity?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The highest severity for the patches. Valid values are as follows:</p> <ul> <li> <p> <code>CRITICAL</code> </p> </li> <li> <p> <code>HIGH</code> </p> </li> <li> <p> <code>MEDIUM</code> </p> </li> <li> <p> <code>LOW</code> </p> </li> <li> <p> <code>INFORMATIONAL</code> </p> </li> <li> <p> <code>UNSPECIFIED</code> </p> </li> </ul>',
    ),
  ),
  'NonCompliantMediumCount?': type(IntegerSchema).and(
    type('unknown').describe(
      'For the patches that are noncompliant, the number that have a severity of <code>MEDIUM</code>.',
    ),
  ),
  'NonCompliantUnspecifiedCount?': type(IntegerSchema).and(
    type('unknown').describe(
      'For the patches that are noncompliant, the number that have a severity of <code>UNSPECIFIED</code>.',
    ),
  ),
  'PatchGroup?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The identifier of the patch group for which compliance was determined. A patch group uses tags to group EC2 instances that should have the same patch compliance.',
    ),
  ),
}).describe('Provides the details about the compliance status for a patch.')

export type AwsSsmComplianceSummary = typeof AwsSsmComplianceSummarySchema.infer

export const AwsSsmPatchSchema = type({
  'ComplianceSummary?': type(AwsSsmComplianceSummarySchema).and(
    type('unknown').describe('The compliance status details for the patch.'),
  ),
}).describe('Provides details about the compliance for a patch.')

export type AwsSsmPatch = typeof AwsSsmPatchSchema.infer

export const AwsSsmPatchComplianceDetailsSchema = type({
  'Patch?': type(AwsSsmPatchSchema).and(
    type('unknown').describe('Information about the status of a patch.'),
  ),
}).describe(
  'Provides information about the state of a patch on an instance based on the patch baseline that was used to patch the instance.',
)

export type AwsSsmPatchComplianceDetails = typeof AwsSsmPatchComplianceDetailsSchema.infer

export const AwsCertificateManagerCertificateResourceRecordSchema = type({
  'Name?': type(NonEmptyStringSchema).and(type('unknown').describe('The name of the resource.')),
  'Type?': type(NonEmptyStringSchema).and(type('unknown').describe('The type of resource.')),
  'Value?': type(NonEmptyStringSchema).and(type('unknown').describe('The value of the resource.')),
}).describe(
  'Provides details about the CNAME record that is added to the DNS database for domain validation.',
)

export type AwsCertificateManagerCertificateResourceRecord =
  typeof AwsCertificateManagerCertificateResourceRecordSchema.infer

export const AwsCertificateManagerCertificateDomainValidationOptionSchema = type({
  'DomainName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('A fully qualified domain name (FQDN) in the certificate.'),
  ),
  'ResourceRecord?': type(AwsCertificateManagerCertificateResourceRecordSchema).and(
    type('unknown').describe(
      'The CNAME record that is added to the DNS database for domain validation.',
    ),
  ),
  'ValidationDomain?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The domain name that Certificate Manager uses to send domain validation emails.',
    ),
  ),
  'ValidationEmails?': type(StringListSchema).and(
    type('unknown').describe(
      'A list of email addresses that Certificate Manager uses to send domain validation emails.',
    ),
  ),
  'ValidationMethod?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The method used to validate the domain name.'),
  ),
  'ValidationStatus?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The validation status of the domain name.'),
  ),
}).describe(
  '<p>Contains information about one of the following:</p> <ul> <li> <p>The initial validation of each domain name that occurs as a result of the <code>RequestCertificate</code> request</p> </li> <li> <p>The validation of each domain name in the certificate, as it pertains to Certificate Manager managed renewal</p> </li> </ul>',
)

export type AwsCertificateManagerCertificateDomainValidationOption =
  typeof AwsCertificateManagerCertificateDomainValidationOptionSchema.infer

export const AwsCertificateManagerCertificateDomainValidationOptionsSchema = type(
  AwsCertificateManagerCertificateDomainValidationOptionSchema,
).array()

export type AwsCertificateManagerCertificateDomainValidationOptions =
  typeof AwsCertificateManagerCertificateDomainValidationOptionsSchema.infer

export const AwsCertificateManagerCertificateExtendedKeyUsageSchema = type({
  'Name?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The name of an extension value. Indicates the purpose for which the certificate public key can be used.',
    ),
  ),
  'OId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>An object identifier (OID) for the extension value.</p> <p>The format is numbers separated by periods.</p>',
    ),
  ),
}).describe('Contains information about an extended key usage X.509 v3 extension object.')

export type AwsCertificateManagerCertificateExtendedKeyUsage =
  typeof AwsCertificateManagerCertificateExtendedKeyUsageSchema.infer

export const AwsCertificateManagerCertificateExtendedKeyUsagesSchema = type(
  AwsCertificateManagerCertificateExtendedKeyUsageSchema,
).array()

export type AwsCertificateManagerCertificateExtendedKeyUsages =
  typeof AwsCertificateManagerCertificateExtendedKeyUsagesSchema.infer

export const AwsCertificateManagerCertificateKeyUsageSchema = type({
  'Name?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The key usage extension name.'),
  ),
}).describe('Contains information about a key usage X.509 v3 extension object.')

export type AwsCertificateManagerCertificateKeyUsage =
  typeof AwsCertificateManagerCertificateKeyUsageSchema.infer

export const AwsCertificateManagerCertificateKeyUsagesSchema = type(
  AwsCertificateManagerCertificateKeyUsageSchema,
).array()

export type AwsCertificateManagerCertificateKeyUsages =
  typeof AwsCertificateManagerCertificateKeyUsagesSchema.infer

export const AwsCertificateManagerCertificateOptionsSchema = type({
  'CertificateTransparencyLoggingPreference?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>Whether to add the certificate to a transparency log.</p> <p>Valid values: <code>DISABLED</code> | <code>ENABLED</code> </p>',
    ),
  ),
}).describe('Contains other options for the certificate.')

export type AwsCertificateManagerCertificateOptions =
  typeof AwsCertificateManagerCertificateOptionsSchema.infer

export const AwsCertificateManagerCertificateRenewalSummarySchema = type({
  'DomainValidationOptions?': type(
    AwsCertificateManagerCertificateDomainValidationOptionsSchema,
  ).and(
    type('unknown').describe(
      'Information about the validation of each domain name in the certificate, as it pertains to Certificate Manager managed renewal. Provided only when the certificate type is <code>AMAZON_ISSUED</code>.',
    ),
  ),
  'RenewalStatus?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The status of the Certificate Manager managed renewal of the certificate.</p> <p>Valid values: <code>PENDING_AUTO_RENEWAL</code> | <code>PENDING_VALIDATION</code> | <code>SUCCESS</code> | <code>FAILED</code> </p>',
    ),
  ),
  'RenewalStatusReason?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The reason that a renewal request was unsuccessful. This attribute is used only when <code>RenewalStatus</code> is <code>FAILED</code>.</p> <p>Valid values: <code>NO_AVAILABLE_CONTACTS</code> | <code>ADDITIONAL_VERIFICATION_REQUIRED</code> | <code>DOMAIN_NOT_ALLOWED</code> | <code>INVALID_PUBLIC_DOMAIN</code> | <code>DOMAIN_VALIDATION_DENIED</code> | <code>CAA_ERROR</code> | <code>PCA_LIMIT_EXCEEDED</code> | <code>PCA_INVALID_ARN</code> | <code>PCA_INVALID_STATE</code> | <code>PCA_REQUEST_FAILED</code> | <code>PCA_NAME_CONSTRAINTS_VALIDATION</code> | <code>PCA_RESOURCE_NOT_FOUND</code> | <code>PCA_INVALID_ARGS</code> | <code>PCA_INVALID_DURATION</code> | <code>PCA_ACCESS_DENIED</code> | <code>SLR_NOT_FOUND</code> | <code>OTHER</code> </p>',
    ),
  ),
  'UpdatedAt?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>Indicates when the renewal summary was last updated.</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
}).describe(
  'Contains information about the Certificate Manager managed renewal for an <code>AMAZON_ISSUED</code> certificate.',
)

export type AwsCertificateManagerCertificateRenewalSummary =
  typeof AwsCertificateManagerCertificateRenewalSummarySchema.infer

export const AwsCertificateManagerCertificateDetailsSchema = type({
  'CertificateAuthorityArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The ARN of the private certificate authority (CA) that will be used to issue the certificate.',
    ),
  ),
  'CreatedAt?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>Indicates when the certificate was requested.</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
  'DomainName?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The fully qualified domain name (FQDN), such as www.example.com, that is secured by the certificate.',
    ),
  ),
  'DomainValidationOptions?': type(
    AwsCertificateManagerCertificateDomainValidationOptionsSchema,
  ).and(
    type('unknown').describe(
      '<p>Contains information about the initial validation of each domain name that occurs as a result of the <code>RequestCertificate</code> request.</p> <p>Only provided if the certificate type is <code>AMAZON_ISSUED</code>.</p>',
    ),
  ),
  'ExtendedKeyUsages?': type(AwsCertificateManagerCertificateExtendedKeyUsagesSchema).and(
    type('unknown').describe(
      'Contains a list of Extended Key Usage X.509 v3 extension objects. Each object specifies a purpose for which the certificate public key can be used and consists of a name and an object identifier (OID).',
    ),
  ),
  'FailureReason?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>For a failed certificate request, the reason for the failure.</p> <p>Valid values: <code>NO_AVAILABLE_CONTACTS</code> | <code>ADDITIONAL_VERIFICATION_REQUIRED</code> | <code>DOMAIN_NOT_ALLOWED</code> | <code>INVALID_PUBLIC_DOMAIN</code> | <code>DOMAIN_VALIDATION_DENIED</code> | <code>CAA_ERROR</code> | <code>PCA_LIMIT_EXCEEDED</code> | <code>PCA_INVALID_ARN</code> | <code>PCA_INVALID_STATE</code> | <code>PCA_REQUEST_FAILED</code> | <code>PCA_NAME_CONSTRAINTS_VALIDATION</code> | <code>PCA_RESOURCE_NOT_FOUND</code> | <code>PCA_INVALID_ARGS</code> | <code>PCA_INVALID_DURATION</code> | <code>PCA_ACCESS_DENIED</code> | <code>SLR_NOT_FOUND</code> | <code>OTHER</code> </p>',
    ),
  ),
  'ImportedAt?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>Indicates when the certificate was imported. Provided if the certificate type is <code>IMPORTED</code>.</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
  'InUseBy?': type(StringListSchema).and(
    type('unknown').describe(
      'The list of ARNs for the Amazon Web Services resources that use the certificate.',
    ),
  ),
  'IssuedAt?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>Indicates when the certificate was issued. Provided if the certificate type is <code>AMAZON_ISSUED</code>.</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
  'Issuer?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The name of the certificate authority that issued and signed the certificate.',
    ),
  ),
  'KeyAlgorithm?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The algorithm that was used to generate the public-private key pair.</p> <p>Valid values: <code>RSA_2048</code> | <code>RSA_1024</code> |<code> RSA_4096</code> | <code>EC_prime256v1</code> | <code>EC_secp384r1</code> | <code>EC_secp521r1</code> </p>',
    ),
  ),
  'KeyUsages?': type(AwsCertificateManagerCertificateKeyUsagesSchema).and(
    type('unknown').describe('A list of key usage X.509 v3 extension objects.'),
  ),
  'NotAfter?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The time after which the certificate becomes invalid.</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
  'NotBefore?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The time before which the certificate is not valid.</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
  'Options?': type(AwsCertificateManagerCertificateOptionsSchema).and(
    type('unknown').describe(
      'Provides a value that specifies whether to add the certificate to a transparency log.',
    ),
  ),
  'RenewalEligibility?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>Whether the certificate is eligible for renewal.</p> <p>Valid values: <code>ELIGIBLE</code> | <code>INELIGIBLE</code> </p>',
    ),
  ),
  'RenewalSummary?': type(AwsCertificateManagerCertificateRenewalSummarySchema).and(
    type('unknown').describe(
      'Information about the status of the Certificate Manager managed renewal for the certificate. Provided only when the certificate type is <code>AMAZON_ISSUED</code>.',
    ),
  ),
  'Serial?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The serial number of the certificate.'),
  ),
  'SignatureAlgorithm?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The algorithm that was used to sign the certificate.'),
  ),
  'Status?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The status of the certificate.</p> <p>Valid values: <code>PENDING_VALIDATION</code> | <code>ISSUED</code> | <code>INACTIVE</code> | <code>EXPIRED</code> | <code>VALIDATION_TIMED_OUT</code> | <code>REVOKED</code> | <code>FAILED</code> </p>',
    ),
  ),
  'Subject?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The name of the entity that is associated with the public key contained in the certificate.',
    ),
  ),
  'SubjectAlternativeNames?': type(StringListSchema).and(
    type('unknown').describe(
      '<p>One or more domain names (subject alternative names) included in the certificate. This list contains the domain names that are bound to the public key that is contained in the certificate.</p> <p>The subject alternative names include the canonical domain name (CN) of the certificate and additional domain names that can be used to connect to the website.</p>',
    ),
  ),
  'Type?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The source of the certificate. For certificates that Certificate Manager provides, <code>Type</code> is <code>AMAZON_ISSUED</code>. For certificates that are imported with <code>ImportCertificate</code>, <code>Type</code> is <code>IMPORTED</code>.</p> <p>Valid values: <code>IMPORTED</code> | <code>AMAZON_ISSUED</code> | <code>PRIVATE</code> </p>',
    ),
  ),
}).describe('Provides details about an Certificate Manager certificate.')

export type AwsCertificateManagerCertificateDetails =
  typeof AwsCertificateManagerCertificateDetailsSchema.infer

export const AwsRedshiftClusterClusterNodeSchema = type({
  'NodeRole?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The role of the node. A node might be a leader node or a compute node.',
    ),
  ),
  'PrivateIpAddress?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The private IP address of the node.'),
  ),
  'PublicIpAddress?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The public IP address of the node.'),
  ),
}).describe('A node in an Amazon Redshift cluster.')

export type AwsRedshiftClusterClusterNode = typeof AwsRedshiftClusterClusterNodeSchema.infer

export const AwsRedshiftClusterClusterNodesSchema = type(
  AwsRedshiftClusterClusterNodeSchema,
).array()

export type AwsRedshiftClusterClusterNodes = typeof AwsRedshiftClusterClusterNodesSchema.infer

export const AwsRedshiftClusterClusterParameterStatusSchema = type({
  'ParameterName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the parameter.'),
  ),
  'ParameterApplyStatus?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The status of the parameter. Indicates whether the parameter is in sync with the database, waiting for a cluster reboot, or encountered an error when it was applied.</p> <p>Valid values: <code>in-sync</code> | <code>pending-reboot</code> | <code>applying</code> | <code>invalid-parameter</code> | <code>apply-deferred</code> | <code>apply-error</code> | <code>unknown-error</code> </p>',
    ),
  ),
  'ParameterApplyErrorDescription?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The error that prevented the parameter from being applied to the database.',
    ),
  ),
}).describe(
  'The status of a parameter in a cluster parameter group for an Amazon Redshift cluster.',
)

export type AwsRedshiftClusterClusterParameterStatus =
  typeof AwsRedshiftClusterClusterParameterStatusSchema.infer

export const AwsRedshiftClusterClusterParameterStatusListSchema = type(
  AwsRedshiftClusterClusterParameterStatusSchema,
).array()

export type AwsRedshiftClusterClusterParameterStatusList =
  typeof AwsRedshiftClusterClusterParameterStatusListSchema.infer

export const AwsRedshiftClusterClusterParameterGroupSchema = type({
  'ClusterParameterStatusList?': type(AwsRedshiftClusterClusterParameterStatusListSchema).and(
    type('unknown').describe('The list of parameter statuses.'),
  ),
  'ParameterApplyStatus?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The status of updates to the parameters.'),
  ),
  'ParameterGroupName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the parameter group.'),
  ),
}).describe('A cluster parameter group that is associated with an Amazon Redshift cluster.')

export type AwsRedshiftClusterClusterParameterGroup =
  typeof AwsRedshiftClusterClusterParameterGroupSchema.infer

export const AwsRedshiftClusterClusterParameterGroupsSchema = type(
  AwsRedshiftClusterClusterParameterGroupSchema,
).array()

export type AwsRedshiftClusterClusterParameterGroups =
  typeof AwsRedshiftClusterClusterParameterGroupsSchema.infer

export const AwsRedshiftClusterClusterSecurityGroupSchema = type({
  'ClusterSecurityGroupName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the cluster security group.'),
  ),
  'Status?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The status of the cluster security group.'),
  ),
}).describe('A security group that is associated with the cluster.')

export type AwsRedshiftClusterClusterSecurityGroup =
  typeof AwsRedshiftClusterClusterSecurityGroupSchema.infer

export const AwsRedshiftClusterClusterSecurityGroupsSchema = type(
  AwsRedshiftClusterClusterSecurityGroupSchema,
).array()

export type AwsRedshiftClusterClusterSecurityGroups =
  typeof AwsRedshiftClusterClusterSecurityGroupsSchema.infer

export const AwsRedshiftClusterClusterSnapshotCopyStatusSchema = type({
  'DestinationRegion?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The destination Region that snapshots are automatically copied to when cross-Region snapshot copy is enabled.',
    ),
  ),
  'ManualSnapshotRetentionPeriod?': type(IntegerSchema).and(
    type('unknown').describe(
      '<p>The number of days that manual snapshots are retained in the destination Region after they are copied from a source Region.</p> <p>If the value is <code>-1</code>, then the manual snapshot is retained indefinitely.</p> <p>Valid values: Either <code>-1</code> or an integer between 1 and 3,653</p>',
    ),
  ),
  'RetentionPeriod?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of days to retain automated snapshots in the destination Region after they are copied from a source Region.',
    ),
  ),
  'SnapshotCopyGrantName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the snapshot copy grant.'),
  ),
}).describe(
  'You can configure Amazon Redshift to copy snapshots for a cluster to another Amazon Web Services Region. This parameter provides information about a cross-Region snapshot copy.',
)

export type AwsRedshiftClusterClusterSnapshotCopyStatus =
  typeof AwsRedshiftClusterClusterSnapshotCopyStatusSchema.infer

export const AwsRedshiftClusterDeferredMaintenanceWindowSchema = type({
  'DeferMaintenanceEndTime?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The end of the time window for which maintenance was deferred.</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
  'DeferMaintenanceIdentifier?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The identifier of the maintenance window.'),
  ),
  'DeferMaintenanceStartTime?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The start of the time window for which maintenance was deferred.</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
}).describe('A time windows during which maintenance was deferred for an Amazon Redshift cluster.')

export type AwsRedshiftClusterDeferredMaintenanceWindow =
  typeof AwsRedshiftClusterDeferredMaintenanceWindowSchema.infer

export const AwsRedshiftClusterDeferredMaintenanceWindowsSchema = type(
  AwsRedshiftClusterDeferredMaintenanceWindowSchema,
).array()

export type AwsRedshiftClusterDeferredMaintenanceWindows =
  typeof AwsRedshiftClusterDeferredMaintenanceWindowsSchema.infer

export const AwsRedshiftClusterElasticIpStatusSchema = type({
  'ElasticIp?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The elastic IP address for the cluster.'),
  ),
  'Status?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The status of the elastic IP address.'),
  ),
}).describe('The status of the elastic IP (EIP) address for an Amazon Redshift cluster.')

export type AwsRedshiftClusterElasticIpStatus = typeof AwsRedshiftClusterElasticIpStatusSchema.infer

export const AwsRedshiftClusterEndpointSchema = type({
  'Address?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The DNS address of the cluster.'),
  ),
  'Port?': type(IntegerSchema).and(
    type('unknown').describe('The port that the database engine listens on.'),
  ),
}).describe('The connection endpoint for an Amazon Redshift cluster.')

export type AwsRedshiftClusterEndpoint = typeof AwsRedshiftClusterEndpointSchema.infer

export const AwsRedshiftClusterHsmStatusSchema = type({
  'HsmClientCertificateIdentifier?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The name of the HSM client certificate that the Amazon Redshift cluster uses to retrieve the data encryption keys that are stored in an HSM.',
    ),
  ),
  'HsmConfigurationIdentifier?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The name of the HSM configuration that contains the information that the Amazon Redshift cluster can use to retrieve and store keys in an HSM.',
    ),
  ),
  'Status?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>Indicates whether the Amazon Redshift cluster has finished applying any HSM settings changes specified in a modify cluster command.</p> <p>Type: String</p> <p>Valid values: <code>active</code> | <code>applying</code> </p>',
    ),
  ),
}).describe(
  'Information about whether an Amazon Redshift cluster finished applying any hardware changes to security module (HSM) settings that were specified in a modify cluster command.',
)

export type AwsRedshiftClusterHsmStatus = typeof AwsRedshiftClusterHsmStatusSchema.infer

export const AwsRedshiftClusterIamRoleSchema = type({
  'ApplyStatus?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      "<p>The status of the IAM role's association with the cluster.</p> <p>Valid values: <code>in-sync</code> | <code>adding</code> | <code>removing</code> </p>",
    ),
  ),
  'IamRoleArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ARN of the IAM role.'),
  ),
}).describe('An IAM role that the cluster can use to access other Amazon Web Services services.')

export type AwsRedshiftClusterIamRole = typeof AwsRedshiftClusterIamRoleSchema.infer

export const AwsRedshiftClusterIamRolesSchema = type(AwsRedshiftClusterIamRoleSchema).array()

export type AwsRedshiftClusterIamRoles = typeof AwsRedshiftClusterIamRolesSchema.infer

export const AwsRedshiftClusterPendingModifiedValuesSchema = type({
  'AutomatedSnapshotRetentionPeriod?': type(IntegerSchema).and(
    type('unknown').describe(
      'The pending or in-progress change to the automated snapshot retention period.',
    ),
  ),
  'ClusterIdentifier?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The pending or in-progress change to the identifier for the cluster.',
    ),
  ),
  'ClusterType?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The pending or in-progress change to the cluster type.'),
  ),
  'ClusterVersion?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The pending or in-progress change to the service version.'),
  ),
  'EncryptionType?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The encryption type for a cluster.'),
  ),
  'EnhancedVpcRouting?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether to create the cluster with enhanced VPC routing enabled.',
    ),
  ),
  'MaintenanceTrackName?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The name of the maintenance track that the cluster changes to during the next maintenance window.',
    ),
  ),
  'MasterUserPassword?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The pending or in-progress change to the master user password for the cluster.',
    ),
  ),
  'NodeType?': type(NonEmptyStringSchema).and(
    type('unknown').describe("The pending or in-progress change to the cluster's node type."),
  ),
  'NumberOfNodes?': type(IntegerSchema).and(
    type('unknown').describe(
      'The pending or in-progress change to the number of nodes in the cluster.',
    ),
  ),
  'PubliclyAccessible?': type(BooleanSchema).and(
    type('unknown').describe(
      'The pending or in-progress change to whether the cluster can be connected to from the public network.',
    ),
  ),
}).describe('Changes to the Amazon Redshift cluster that are currently pending.')

export type AwsRedshiftClusterPendingModifiedValues =
  typeof AwsRedshiftClusterPendingModifiedValuesSchema.infer

export const AwsRedshiftClusterResizeInfoSchema = type({
  'AllowCancelResize?': type(BooleanSchema).and(
    type('unknown').describe('Indicates whether the resize operation can be canceled.'),
  ),
  'ResizeType?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The type of resize operation.</p> <p>Valid values: <code>ClassicResize</code> </p>',
    ),
  ),
}).describe('Information about the resize operation for the cluster.')

export type AwsRedshiftClusterResizeInfo = typeof AwsRedshiftClusterResizeInfoSchema.infer

export const AwsRedshiftClusterRestoreStatusSchema = type({
  'CurrentRestoreRateInMegaBytesPerSecond?': type(DoubleSchema).and(
    type('unknown').describe(
      '<p>The number of megabytes per second being transferred from the backup storage. Returns the average rate for a completed backup.</p> <p>This field is only updated when you restore to DC2 and DS2 node types.</p>',
    ),
  ),
  'ElapsedTimeInSeconds?': type(LongSchema).and(
    type('unknown').describe(
      '<p>The amount of time an in-progress restore has been running, or the amount of time it took a completed restore to finish.</p> <p>This field is only updated when you restore to DC2 and DS2 node types.</p>',
    ),
  ),
  'EstimatedTimeToCompletionInSeconds?': type(LongSchema).and(
    type('unknown').describe(
      '<p>The estimate of the time remaining before the restore is complete. Returns 0 for a completed restore.</p> <p>This field is only updated when you restore to DC2 and DS2 node types.</p>',
    ),
  ),
  'ProgressInMegaBytes?': type(LongSchema).and(
    type('unknown').describe(
      '<p>The number of megabytes that were transferred from snapshot storage.</p> <p>This field is only updated when you restore to DC2 and DS2 node types.</p>',
    ),
  ),
  'SnapshotSizeInMegaBytes?': type(LongSchema).and(
    type('unknown').describe(
      '<p>The size of the set of snapshot data that was used to restore the cluster.</p> <p>This field is only updated when you restore to DC2 and DS2 node types.</p>',
    ),
  ),
  'Status?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The status of the restore action.</p> <p>Valid values: <code>starting</code> | <code>restoring</code> | <code>completed</code> | <code>failed</code> </p>',
    ),
  ),
}).describe(
  'Information about the status of a cluster restore action. It only applies if the cluster was created by restoring a snapshot.',
)

export type AwsRedshiftClusterRestoreStatus = typeof AwsRedshiftClusterRestoreStatusSchema.infer

export const AwsRedshiftClusterVpcSecurityGroupSchema = type({
  'Status?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The status of the VPC security group.'),
  ),
  'VpcSecurityGroupId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The identifier of the VPC security group.'),
  ),
}).describe('A VPC security group that the cluster belongs to, if the cluster is in a VPC.')

export type AwsRedshiftClusterVpcSecurityGroup =
  typeof AwsRedshiftClusterVpcSecurityGroupSchema.infer

export const AwsRedshiftClusterVpcSecurityGroupsSchema = type(
  AwsRedshiftClusterVpcSecurityGroupSchema,
).array()

export type AwsRedshiftClusterVpcSecurityGroups =
  typeof AwsRedshiftClusterVpcSecurityGroupsSchema.infer

export const AwsRedshiftClusterLoggingStatusSchema = type({
  'BucketName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the S3 bucket where the log files are stored.'),
  ),
  'LastFailureMessage?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The message indicating that the logs failed to be delivered.'),
  ),
  'LastFailureTime?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The last time when logs failed to be delivered.</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
  'LastSuccessfulDeliveryTime?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The last time that logs were delivered successfully.</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
  'LoggingEnabled?': type(BooleanSchema).and(
    type('unknown').describe('Indicates whether logging is enabled.'),
  ),
  'S3KeyPrefix?': type(NonEmptyStringSchema).and(
    type('unknown').describe('Provides the prefix applied to the log file names.'),
  ),
}).describe('Provides information about the logging status of the cluster.')

export type AwsRedshiftClusterLoggingStatus = typeof AwsRedshiftClusterLoggingStatusSchema.infer

export const AwsRedshiftClusterDetailsSchema = type({
  'AllowVersionUpgrade?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether major version upgrades are applied automatically to the cluster during the maintenance window.',
    ),
  ),
  'AutomatedSnapshotRetentionPeriod?': type(IntegerSchema).and(
    type('unknown').describe('The number of days that automatic cluster snapshots are retained.'),
  ),
  'AvailabilityZone?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the Availability Zone in which the cluster is located.'),
  ),
  'ClusterAvailabilityStatus?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The availability status of the cluster for queries. Possible values are the following:</p> <ul> <li> <p> <code>Available</code> - The cluster is available for queries.</p> </li> <li> <p> <code>Unavailable</code> - The cluster is not available for queries.</p> </li> <li> <p> <code>Maintenance</code> - The cluster is intermittently available for queries due to maintenance activities.</p> </li> <li> <p> <code>Modifying</code> -The cluster is intermittently available for queries due to changes that modify the cluster.</p> </li> <li> <p> <code>Failed</code> - The cluster failed and is not available for queries.</p> </li> </ul>',
    ),
  ),
  'ClusterCreateTime?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>Indicates when the cluster was created.</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
  'ClusterIdentifier?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The unique identifier of the cluster.'),
  ),
  'ClusterNodes?': type(AwsRedshiftClusterClusterNodesSchema).and(
    type('unknown').describe('The nodes in the cluster.'),
  ),
  'ClusterParameterGroups?': type(AwsRedshiftClusterClusterParameterGroupsSchema).and(
    type('unknown').describe(
      'The list of cluster parameter groups that are associated with this cluster.',
    ),
  ),
  'ClusterPublicKey?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The public key for the cluster.'),
  ),
  'ClusterRevisionNumber?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The specific revision number of the database in the cluster.'),
  ),
  'ClusterSecurityGroups?': type(AwsRedshiftClusterClusterSecurityGroupsSchema).and(
    type('unknown').describe(
      'A list of cluster security groups that are associated with the cluster.',
    ),
  ),
  'ClusterSnapshotCopyStatus?': type(AwsRedshiftClusterClusterSnapshotCopyStatusSchema).and(
    type('unknown').describe(
      'Information about the destination Region and retention period for the cross-Region snapshot copy.',
    ),
  ),
  'ClusterStatus?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The current status of the cluster.</p> <p>Valid values: <code>available</code> | <code>available, prep-for-resize</code> | <code>available, resize-cleanup</code> |<code> cancelling-resize</code> | <code>creating</code> | <code>deleting</code> | <code>final-snapshot</code> | <code>hardware-failure</code> | <code>incompatible-hsm</code> |<code> incompatible-network</code> | <code>incompatible-parameters</code> | <code>incompatible-restore</code> | <code>modifying</code> | <code>paused</code> | <code>rebooting</code> | <code>renaming</code> | <code>resizing</code> | <code>rotating-keys</code> | <code>storage-full</code> | <code>updating-hsm</code> </p>',
    ),
  ),
  'ClusterSubnetGroupName?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The name of the subnet group that is associated with the cluster. This parameter is valid only when the cluster is in a VPC.',
    ),
  ),
  'ClusterVersion?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The version ID of the Amazon Redshift engine that runs on the cluster.',
    ),
  ),
  'DBName?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The name of the initial database that was created when the cluster was created.</p> <p>The same name is returned for the life of the cluster.</p> <p>If an initial database is not specified, a database named <code>devdev</code> is created by default.</p>',
    ),
  ),
  'DeferredMaintenanceWindows?': type(AwsRedshiftClusterDeferredMaintenanceWindowsSchema).and(
    type('unknown').describe('List of time windows during which maintenance was deferred.'),
  ),
  'ElasticIpStatus?': type(AwsRedshiftClusterElasticIpStatusSchema).and(
    type('unknown').describe('Information about the status of the Elastic IP (EIP) address.'),
  ),
  'ElasticResizeNumberOfNodeOptions?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The number of nodes that you can use the elastic resize method to resize the cluster to.',
    ),
  ),
  'Encrypted?': type(BooleanSchema).and(
    type('unknown').describe('Indicates whether the data in the cluster is encrypted at rest.'),
  ),
  'Endpoint?': type(AwsRedshiftClusterEndpointSchema).and(
    type('unknown').describe('The connection endpoint.'),
  ),
  'EnhancedVpcRouting?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether to create the cluster with enhanced VPC routing enabled.',
    ),
  ),
  'ExpectedNextSnapshotScheduleTime?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>Indicates when the next snapshot is expected to be taken. The cluster must have a valid snapshot schedule and have backups enabled.</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
  'ExpectedNextSnapshotScheduleTimeStatus?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The status of the next expected snapshot.</p> <p>Valid values: <code>OnTrack</code> | <code>Pending</code> </p>',
    ),
  ),
  'HsmStatus?': type(AwsRedshiftClusterHsmStatusSchema).and(
    type('unknown').describe(
      'Information about whether the Amazon Redshift cluster finished applying any changes to hardware security module (HSM) settings that were specified in a modify cluster command.',
    ),
  ),
  'IamRoles?': type(AwsRedshiftClusterIamRolesSchema).and(
    type('unknown').describe(
      'A list of IAM roles that the cluster can use to access other Amazon Web Services services.',
    ),
  ),
  'KmsKeyId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The identifier of the KMS encryption key that is used to encrypt data in the cluster.',
    ),
  ),
  'MaintenanceTrackName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the maintenance track for the cluster.'),
  ),
  'ManualSnapshotRetentionPeriod?': type(IntegerSchema).and(
    type('unknown').describe(
      "<p>The default number of days to retain a manual snapshot.</p> <p>If the value is <code>-1</code>, the snapshot is retained indefinitely.</p> <p>This setting doesn't change the retention period of existing snapshots.</p> <p>Valid values: Either <code>-1</code> or an integer between 1 and 3,653</p>",
    ),
  ),
  'MasterUsername?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The master user name for the cluster. This name is used to connect to the database that is specified in as the value of <code>DBName</code>.',
    ),
  ),
  'NextMaintenanceWindowStartTime?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>Indicates the start of the next maintenance window.</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
  'NodeType?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The node type for the nodes in the cluster.'),
  ),
  'NumberOfNodes?': type(IntegerSchema).and(
    type('unknown').describe('The number of compute nodes in the cluster.'),
  ),
  'PendingActions?': type(StringListSchema).and(
    type('unknown').describe('A list of cluster operations that are waiting to start.'),
  ),
  'PendingModifiedValues?': type(AwsRedshiftClusterPendingModifiedValuesSchema).and(
    type('unknown').describe('A list of changes to the cluster that are currently pending.'),
  ),
  'PreferredMaintenanceWindow?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The weekly time range, in Universal Coordinated Time (UTC), during which system maintenance can occur.</p> <p>Format: <code> <i>&lt;day&gt;</i>:HH:MM-<i>&lt;day&gt;</i>:HH:MM</code> </p> <p>For the day values, use <code>mon</code> | <code>tue</code> | <code>wed</code> | <code>thu</code> | <code>fri</code> | <code>sat</code> | <code>sun</code> </p> <p>For example, <code>sun:09:32-sun:10:02</code> </p>',
    ),
  ),
  'PubliclyAccessible?': type(BooleanSchema).and(
    type('unknown').describe('Whether the cluster can be accessed from a public network.'),
  ),
  'ResizeInfo?': type(AwsRedshiftClusterResizeInfoSchema).and(
    type('unknown').describe('Information about the resize operation for the cluster.'),
  ),
  'RestoreStatus?': type(AwsRedshiftClusterRestoreStatusSchema).and(
    type('unknown').describe(
      'Information about the status of a cluster restore action. Only applies to a cluster that was created by restoring a snapshot.',
    ),
  ),
  'SnapshotScheduleIdentifier?': type(NonEmptyStringSchema).and(
    type('unknown').describe('A unique identifier for the cluster snapshot schedule.'),
  ),
  'SnapshotScheduleState?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The current state of the cluster snapshot schedule.</p> <p>Valid values: <code>MODIFYING</code> | <code>ACTIVE</code> | <code>FAILED</code> </p>',
    ),
  ),
  'VpcId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The identifier of the VPC that the cluster is in, if the cluster is in a VPC.',
    ),
  ),
  'VpcSecurityGroups?': type(AwsRedshiftClusterVpcSecurityGroupsSchema).and(
    type('unknown').describe(
      'The list of VPC security groups that the cluster belongs to, if the cluster is in a VPC.',
    ),
  ),
  'LoggingStatus?': type(AwsRedshiftClusterLoggingStatusSchema).and(
    type('unknown').describe('Information about the logging status of the cluster.'),
  ),
}).describe('Details about an Amazon Redshift cluster.')

export type AwsRedshiftClusterDetails = typeof AwsRedshiftClusterDetailsSchema.infer

export const AwsElbLoadBalancerBackendServerDescriptionSchema = type({
  'InstancePort?': type(IntegerSchema).and(
    type('unknown').describe('The port on which the EC2 instance is listening.'),
  ),
  'PolicyNames?': type(StringListSchema).and(
    type('unknown').describe('The names of the policies that are enabled for the EC2 instance.'),
  ),
}).describe(
  'Provides information about the configuration of an EC2 instance for the load balancer.',
)

export type AwsElbLoadBalancerBackendServerDescription =
  typeof AwsElbLoadBalancerBackendServerDescriptionSchema.infer

export const AwsElbLoadBalancerBackendServerDescriptionsSchema = type(
  AwsElbLoadBalancerBackendServerDescriptionSchema,
).array()

export type AwsElbLoadBalancerBackendServerDescriptions =
  typeof AwsElbLoadBalancerBackendServerDescriptionsSchema.infer

export const AwsElbLoadBalancerHealthCheckSchema = type({
  'HealthyThreshold?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of consecutive health check successes required before the instance is moved to the Healthy state.',
    ),
  ),
  'Interval?': type(IntegerSchema).and(
    type('unknown').describe(
      'The approximate interval, in seconds, between health checks of an individual instance.',
    ),
  ),
  'Target?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The instance that is being checked. The target specifies the protocol and port. The available protocols are TCP, SSL, HTTP, and HTTPS. The range of valid ports is 1 through 65535.</p> <p>For the HTTP and HTTPS protocols, the target also specifies the ping path.</p> <p>For the TCP protocol, the target is specified as <code>TCP: <i>&lt;port&gt;</i> </code>.</p> <p>For the SSL protocol, the target is specified as <code>SSL.<i>&lt;port&gt;</i> </code>.</p> <p>For the HTTP and HTTPS protocols, the target is specified as <code> <i>&lt;protocol&gt;</i>:<i>&lt;port&gt;</i>/<i>&lt;path to ping&gt;</i> </code>.</p>',
    ),
  ),
  'Timeout?': type(IntegerSchema).and(
    type('unknown').describe(
      'The amount of time, in seconds, during which no response means a failed health check.',
    ),
  ),
  'UnhealthyThreshold?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of consecutive health check failures that must occur before the instance is moved to the Unhealthy state.',
    ),
  ),
}).describe('Contains information about the health checks that are conducted on the load balancer.')

export type AwsElbLoadBalancerHealthCheck = typeof AwsElbLoadBalancerHealthCheckSchema.infer

export const AwsElbLoadBalancerInstanceSchema = type({
  'InstanceId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The instance identifier.'),
  ),
}).describe('Provides information about an EC2 instance for a load balancer.')

export type AwsElbLoadBalancerInstance = typeof AwsElbLoadBalancerInstanceSchema.infer

export const AwsElbLoadBalancerInstancesSchema = type(AwsElbLoadBalancerInstanceSchema).array()

export type AwsElbLoadBalancerInstances = typeof AwsElbLoadBalancerInstancesSchema.infer

export const AwsElbLoadBalancerListenerSchema = type({
  'InstancePort?': type(IntegerSchema).and(
    type('unknown').describe('The port on which the instance is listening.'),
  ),
  'InstanceProtocol?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The protocol to use to route traffic to instances.</p> <p>Valid values: <code>HTTP</code> | <code>HTTPS</code> | <code>TCP</code> | <code>SSL</code> </p>',
    ),
  ),
  'LoadBalancerPort?': type(IntegerSchema).and(
    type('unknown').describe(
      '<p>The port on which the load balancer is listening.</p> <p>On EC2-VPC, you can specify any port from the range 1-65535.</p> <p>On EC2-Classic, you can specify any port from the following list: 25, 80, 443, 465, 587, 1024-65535.</p>',
    ),
  ),
  'Protocol?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The load balancer transport protocol to use for routing.</p> <p>Valid values: <code>HTTP</code> | <code>HTTPS</code> | <code>TCP</code> | <code>SSL</code> </p>',
    ),
  ),
  'SslCertificateId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ARN of the server certificate.'),
  ),
}).describe('Information about a load balancer listener.')

export type AwsElbLoadBalancerListener = typeof AwsElbLoadBalancerListenerSchema.infer

export const AwsElbLoadBalancerListenerDescriptionSchema = type({
  'Listener?': type(AwsElbLoadBalancerListenerSchema).and(
    type('unknown').describe('Information about the listener.'),
  ),
  'PolicyNames?': type(StringListSchema).and(
    type('unknown').describe('The policies enabled for the listener.'),
  ),
}).describe('Lists the policies that are enabled for a load balancer listener.')

export type AwsElbLoadBalancerListenerDescription =
  typeof AwsElbLoadBalancerListenerDescriptionSchema.infer

export const AwsElbLoadBalancerListenerDescriptionsSchema = type(
  AwsElbLoadBalancerListenerDescriptionSchema,
).array()

export type AwsElbLoadBalancerListenerDescriptions =
  typeof AwsElbLoadBalancerListenerDescriptionsSchema.infer

export const AwsElbLoadBalancerAccessLogSchema = type({
  'EmitInterval?': type(IntegerSchema).and(
    type('unknown').describe(
      '<p>The interval in minutes for publishing the access logs.</p> <p>You can publish access logs either every 5 minutes or every 60 minutes.</p>',
    ),
  ),
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe('Indicates whether access logs are enabled for the load balancer.'),
  ),
  'S3BucketName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the S3 bucket where the access logs are stored.'),
  ),
  'S3BucketPrefix?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The logical hierarchy that was created for the S3 bucket.</p> <p>If a prefix is not provided, the log is placed at the root level of the bucket.</p>',
    ),
  ),
}).describe('Contains information about the access log configuration for the load balancer.')

export type AwsElbLoadBalancerAccessLog = typeof AwsElbLoadBalancerAccessLogSchema.infer

export const AwsElbLoadBalancerConnectionDrainingSchema = type({
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether connection draining is enabled for the load balancer.',
    ),
  ),
  'Timeout?': type(IntegerSchema).and(
    type('unknown').describe(
      'The maximum time, in seconds, to keep the existing connections open before deregistering the instances.',
    ),
  ),
}).describe(
  'Contains information about the connection draining configuration for the load balancer.',
)

export type AwsElbLoadBalancerConnectionDraining =
  typeof AwsElbLoadBalancerConnectionDrainingSchema.infer

export const AwsElbLoadBalancerConnectionSettingsSchema = type({
  'IdleTimeout?': type(IntegerSchema).and(
    type('unknown').describe(
      'The time, in seconds, that the connection can be idle (no data is sent over the connection) before it is closed by the load balancer.',
    ),
  ),
}).describe('Contains connection settings for the load balancer.')

export type AwsElbLoadBalancerConnectionSettings =
  typeof AwsElbLoadBalancerConnectionSettingsSchema.infer

export const AwsElbLoadBalancerCrossZoneLoadBalancingSchema = type({
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether cross-zone load balancing is enabled for the load balancer.',
    ),
  ),
}).describe('Contains cross-zone load balancing settings for the load balancer.')

export type AwsElbLoadBalancerCrossZoneLoadBalancing =
  typeof AwsElbLoadBalancerCrossZoneLoadBalancingSchema.infer

export const AwsElbLoadBalancerAdditionalAttributeSchema = type({
  'Key?': type(NonEmptyStringSchema).and(type('unknown').describe('The name of the attribute.')),
  'Value?': type(NonEmptyStringSchema).and(type('unknown').describe('The value of the attribute.')),
}).describe('Provides information about additional attributes for the load balancer.')

export type AwsElbLoadBalancerAdditionalAttribute =
  typeof AwsElbLoadBalancerAdditionalAttributeSchema.infer

export const AwsElbLoadBalancerAdditionalAttributeListSchema = type(
  AwsElbLoadBalancerAdditionalAttributeSchema,
).array()

export type AwsElbLoadBalancerAdditionalAttributeList =
  typeof AwsElbLoadBalancerAdditionalAttributeListSchema.infer

export const AwsElbLoadBalancerAttributesSchema = type({
  'AccessLog?': type(AwsElbLoadBalancerAccessLogSchema).and(
    type('unknown').describe(
      '<p>Information about the access log configuration for the load balancer.</p> <p>If the access log is enabled, the load balancer captures detailed information about all requests. It delivers the information to a specified S3 bucket.</p>',
    ),
  ),
  'ConnectionDraining?': type(AwsElbLoadBalancerConnectionDrainingSchema).and(
    type('unknown').describe(
      '<p>Information about the connection draining configuration for the load balancer.</p> <p>If connection draining is enabled, the load balancer allows existing requests to complete before it shifts traffic away from a deregistered or unhealthy instance.</p>',
    ),
  ),
  'ConnectionSettings?': type(AwsElbLoadBalancerConnectionSettingsSchema).and(
    type('unknown').describe(
      '<p>Connection settings for the load balancer.</p> <p>If an idle timeout is configured, the load balancer allows connections to remain idle for the specified duration. When a connection is idle, no data is sent over the connection.</p>',
    ),
  ),
  'CrossZoneLoadBalancing?': type(AwsElbLoadBalancerCrossZoneLoadBalancingSchema).and(
    type('unknown').describe(
      '<p>Cross-zone load balancing settings for the load balancer.</p> <p>If cross-zone load balancing is enabled, the load balancer routes the request traffic evenly across all instances regardless of the Availability Zones.</p>',
    ),
  ),
  'AdditionalAttributes?': type(AwsElbLoadBalancerAdditionalAttributeListSchema).and(
    type('unknown').describe('Any additional attributes for a load balancer.'),
  ),
}).describe('Contains attributes for the load balancer.')

export type AwsElbLoadBalancerAttributes = typeof AwsElbLoadBalancerAttributesSchema.infer

export const AwsElbAppCookieStickinessPolicySchema = type({
  'CookieName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the application cookie used for stickiness.'),
  ),
  'PolicyName?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The mnemonic name for the policy being created. The name must be unique within the set of policies for the load balancer.',
    ),
  ),
}).describe(
  'Contains information about a stickiness policy that was created using <code>CreateAppCookieStickinessPolicy</code>.',
)

export type AwsElbAppCookieStickinessPolicy = typeof AwsElbAppCookieStickinessPolicySchema.infer

export const AwsElbAppCookieStickinessPoliciesSchema = type(
  AwsElbAppCookieStickinessPolicySchema,
).array()

export type AwsElbAppCookieStickinessPolicies = typeof AwsElbAppCookieStickinessPoliciesSchema.infer

export const AwsElbLbCookieStickinessPolicySchema = type({
  'CookieExpirationPeriod?': type(LongSchema).and(
    type('unknown').describe(
      'The amount of time, in seconds, after which the cookie is considered stale. If an expiration period is not specified, the stickiness session lasts for the duration of the browser session.',
    ),
  ),
  'PolicyName?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The name of the policy. The name must be unique within the set of policies for the load balancer.',
    ),
  ),
}).describe(
  'Contains information about a stickiness policy that was created using <code>CreateLBCookieStickinessPolicy</code>.',
)

export type AwsElbLbCookieStickinessPolicy = typeof AwsElbLbCookieStickinessPolicySchema.infer

export const AwsElbLbCookieStickinessPoliciesSchema = type(
  AwsElbLbCookieStickinessPolicySchema,
).array()

export type AwsElbLbCookieStickinessPolicies = typeof AwsElbLbCookieStickinessPoliciesSchema.infer

export const AwsElbLoadBalancerPoliciesSchema = type({
  'AppCookieStickinessPolicies?': type(AwsElbAppCookieStickinessPoliciesSchema).and(
    type('unknown').describe(
      'The stickiness policies that are created using <code>CreateAppCookieStickinessPolicy</code>.',
    ),
  ),
  'LbCookieStickinessPolicies?': type(AwsElbLbCookieStickinessPoliciesSchema).and(
    type('unknown').describe(
      'The stickiness policies that are created using <code>CreateLBCookieStickinessPolicy</code>.',
    ),
  ),
  'OtherPolicies?': type(StringListSchema).and(
    type('unknown').describe('The policies other than the stickiness policies.'),
  ),
}).describe('Contains information about the policies for a load balancer.')

export type AwsElbLoadBalancerPolicies = typeof AwsElbLoadBalancerPoliciesSchema.infer

export const AwsElbLoadBalancerSourceSecurityGroupSchema = type({
  'GroupName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the security group.'),
  ),
  'OwnerAlias?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The owner of the security group.'),
  ),
}).describe('Contains information about the security group for the load balancer.')

export type AwsElbLoadBalancerSourceSecurityGroup =
  typeof AwsElbLoadBalancerSourceSecurityGroupSchema.infer

export const AwsElbLoadBalancerDetailsSchema = type({
  'AvailabilityZones?': type(StringListSchema).and(
    type('unknown').describe('The list of Availability Zones for the load balancer.'),
  ),
  'BackendServerDescriptions?': type(AwsElbLoadBalancerBackendServerDescriptionsSchema).and(
    type('unknown').describe('Information about the configuration of the EC2 instances.'),
  ),
  'CanonicalHostedZoneName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the Amazon Route 53 hosted zone for the load balancer.'),
  ),
  'CanonicalHostedZoneNameID?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ID of the Amazon Route 53 hosted zone for the load balancer.'),
  ),
  'CreatedTime?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>Indicates when the load balancer was created.</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
  'DnsName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The DNS name of the load balancer.'),
  ),
  'HealthCheck?': type(AwsElbLoadBalancerHealthCheckSchema).and(
    type('unknown').describe(
      'Information about the health checks that are conducted on the load balancer.',
    ),
  ),
  'Instances?': type(AwsElbLoadBalancerInstancesSchema).and(
    type('unknown').describe('List of EC2 instances for the load balancer.'),
  ),
  'ListenerDescriptions?': type(AwsElbLoadBalancerListenerDescriptionsSchema).and(
    type('unknown').describe('The policies that are enabled for the load balancer listeners.'),
  ),
  'LoadBalancerAttributes?': type(AwsElbLoadBalancerAttributesSchema).and(
    type('unknown').describe('The attributes for a load balancer.'),
  ),
  'LoadBalancerName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the load balancer.'),
  ),
  'Policies?': type(AwsElbLoadBalancerPoliciesSchema).and(
    type('unknown').describe('The policies for a load balancer.'),
  ),
  'Scheme?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The type of load balancer. Only provided if the load balancer is in a VPC.</p> <p>If <code>Scheme</code> is <code>internet-facing</code>, the load balancer has a public DNS name that resolves to a public IP address.</p> <p>If <code>Scheme</code> is <code>internal</code>, the load balancer has a public DNS name that resolves to a private IP address.</p>',
    ),
  ),
  'SecurityGroups?': type(StringListSchema).and(
    type('unknown').describe(
      'The security groups for the load balancer. Only provided if the load balancer is in a VPC.',
    ),
  ),
  'SourceSecurityGroup?': type(AwsElbLoadBalancerSourceSecurityGroupSchema).and(
    type('unknown').describe(
      'Information about the security group for the load balancer. This is the security group that is used for inbound rules.',
    ),
  ),
  'Subnets?': type(StringListSchema).and(
    type('unknown').describe('The list of subnet identifiers for the load balancer.'),
  ),
  'VpcId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The identifier of the VPC for the load balancer.'),
  ),
}).describe('Contains details about a Classic Load Balancer.')

export type AwsElbLoadBalancerDetails = typeof AwsElbLoadBalancerDetailsSchema.infer

export const AwsIamGroupPolicySchema = type({
  'PolicyName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the policy.'),
  ),
}).describe('A managed policy that is attached to the IAM group.')

export type AwsIamGroupPolicy = typeof AwsIamGroupPolicySchema.infer

export const AwsIamGroupPolicyListSchema = type(AwsIamGroupPolicySchema).array()

export type AwsIamGroupPolicyList = typeof AwsIamGroupPolicyListSchema.infer

export const AwsIamGroupDetailsSchema = type({
  'AttachedManagedPolicies?': type(AwsIamAttachedManagedPolicyListSchema).and(
    type('unknown').describe('A list of the managed policies that are attached to the IAM group.'),
  ),
  'CreateDate?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>Indicates when the IAM group was created.</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
  'GroupId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The identifier of the IAM group.'),
  ),
  'GroupName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the IAM group.'),
  ),
  'GroupPolicyList?': type(AwsIamGroupPolicyListSchema).and(
    type('unknown').describe('The list of inline policies that are embedded in the group.'),
  ),
  'Path?': type(NonEmptyStringSchema).and(type('unknown').describe('The path to the group.')),
}).describe('Contains details about an IAM group.')

export type AwsIamGroupDetails = typeof AwsIamGroupDetailsSchema.infer

export const AwsIamRoleAssumeRolePolicyDocumentSchema = type('string')
  .and(/[\u0009\u000A\u000D\u0020-\u007E\u00A1-\u00FF]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 131072 || ctx.mustBe('at most 131072 characters'))

export type AwsIamRoleAssumeRolePolicyDocument =
  typeof AwsIamRoleAssumeRolePolicyDocumentSchema.infer

export const AwsIamInstanceProfileRoleSchema = type({
  'Arn?': type(NonEmptyStringSchema).and(type('unknown').describe('The ARN of the role.')),
  'AssumeRolePolicyDocument?': type(AwsIamRoleAssumeRolePolicyDocumentSchema).and(
    type('unknown').describe('The policy that grants an entity permission to assume the role.'),
  ),
  'CreateDate?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>Indicates when the role was created.</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
  'Path?': type(NonEmptyStringSchema).and(type('unknown').describe('The path to the role.')),
  'RoleId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The identifier of the role.'),
  ),
  'RoleName?': type(NonEmptyStringSchema).and(type('unknown').describe('The name of the role.')),
}).describe('Information about a role associated with an instance profile.')

export type AwsIamInstanceProfileRole = typeof AwsIamInstanceProfileRoleSchema.infer

export const AwsIamInstanceProfileRolesSchema = type(AwsIamInstanceProfileRoleSchema).array()

export type AwsIamInstanceProfileRoles = typeof AwsIamInstanceProfileRolesSchema.infer

export const AwsIamInstanceProfileSchema = type({
  'Arn?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ARN of the instance profile.'),
  ),
  'CreateDate?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>Indicates when the instance profile was created.</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
  'InstanceProfileId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The identifier of the instance profile.'),
  ),
  'InstanceProfileName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the instance profile.'),
  ),
  'Path?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The path to the instance profile.'),
  ),
  'Roles?': type(AwsIamInstanceProfileRolesSchema).and(
    type('unknown').describe('The roles associated with the instance profile.'),
  ),
}).describe('Information about an instance profile.')

export type AwsIamInstanceProfile = typeof AwsIamInstanceProfileSchema.infer

export const AwsIamInstanceProfileListSchema = type(AwsIamInstanceProfileSchema).array()

export type AwsIamInstanceProfileList = typeof AwsIamInstanceProfileListSchema.infer

export const AwsIamRolePolicySchema = type({
  'PolicyName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the policy.'),
  ),
}).describe('An inline policy that is embedded in the role.')

export type AwsIamRolePolicy = typeof AwsIamRolePolicySchema.infer

export const AwsIamRolePolicyListSchema = type(AwsIamRolePolicySchema).array()

export type AwsIamRolePolicyList = typeof AwsIamRolePolicyListSchema.infer

export const AwsIamRoleDetailsSchema = type({
  'AssumeRolePolicyDocument?': type(AwsIamRoleAssumeRolePolicyDocumentSchema).and(
    type('unknown').describe('The trust policy that grants permission to assume the role.'),
  ),
  'AttachedManagedPolicies?': type(AwsIamAttachedManagedPolicyListSchema).and(
    type('unknown').describe('The list of the managed policies that are attached to the role.'),
  ),
  'CreateDate?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>Indicates when the role was created.</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
  'InstanceProfileList?': type(AwsIamInstanceProfileListSchema).and(
    type('unknown').describe('The list of instance profiles that contain this role.'),
  ),
  'PermissionsBoundary?': AwsIamPermissionsBoundarySchema,
  'RoleId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The stable and unique string identifying the role.'),
  ),
  'RoleName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The friendly name that identifies the role.'),
  ),
  'RolePolicyList?': type(AwsIamRolePolicyListSchema).and(
    type('unknown').describe('The list of inline policies that are embedded in the role.'),
  ),
  'MaxSessionDuration?': type(IntegerSchema).and(
    type('unknown').describe(
      'The maximum session duration (in seconds) that you want to set for the specified role.',
    ),
  ),
  'Path?': type(NonEmptyStringSchema).and(type('unknown').describe('The path to the role.')),
}).describe("Contains information about an IAM role, including all of the role's policies.")

export type AwsIamRoleDetails = typeof AwsIamRoleDetailsSchema.infer

export const AwsKmsKeyDetailsSchema = type({
  'AWSAccountId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The twelve-digit account ID of the Amazon Web Services account that owns the KMS key.',
    ),
  ),
  'CreationDate?': type(DoubleSchema).and(
    type('unknown').describe(
      '<p>Indicates when the KMS key was created.</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
  'KeyId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The globally unique identifier for the KMS key.'),
  ),
  'KeyManager?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The manager of the KMS key. KMS keys in your Amazon Web Services account are either customer managed or Amazon Web Services managed.',
    ),
  ),
  'KeyState?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The state of the KMS key. Valid values are as follows:</p> <ul> <li> <p> <code>Disabled</code> </p> </li> <li> <p> <code>Enabled</code> </p> </li> <li> <p> <code>PendingDeletion</code> </p> </li> <li> <p> <code>PendingImport</code> </p> </li> <li> <p> <code>Unavailable</code> </p> </li> </ul>',
    ),
  ),
  'Origin?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The source of the KMS key material.</p> <p>When this value is <code>AWS_KMS</code>, KMS created the key material.</p> <p>When this value is <code>EXTERNAL</code>, the key material was imported from your existing key management infrastructure or the KMS key lacks key material.</p> <p>When this value is <code>AWS_CLOUDHSM</code>, the key material was created in the CloudHSM cluster associated with a custom key store.</p>',
    ),
  ),
  'Description?': type(NonEmptyStringSchema).and(
    type('unknown').describe('A description of the KMS key.'),
  ),
  'KeyRotationStatus?': type(BooleanSchema).and(
    type('unknown').describe('Whether the key has key rotation enabled.'),
  ),
}).describe('Contains metadata about an KMS key.')

export type AwsKmsKeyDetails = typeof AwsKmsKeyDetailsSchema.infer

export const AwsLambdaFunctionCodeSchema = type({
  'S3Bucket?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'An Amazon S3 bucket in the same Amazon Web Services Region as your function. The bucket can be in a different Amazon Web Services account.',
    ),
  ),
  'S3Key?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The Amazon S3 key of the deployment package.'),
  ),
  'S3ObjectVersion?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'For versioned objects, the version of the deployment package object to use.',
    ),
  ),
  'ZipFile?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The base64-encoded contents of the deployment package. Amazon Web Services SDK and Amazon Web Services CLI clients handle the encoding for you.',
    ),
  ),
}).describe(
  'The code for the Lambda function. You can specify either an object in Amazon S3, or upload a deployment package directly.',
)

export type AwsLambdaFunctionCode = typeof AwsLambdaFunctionCodeSchema.infer

export const AwsLambdaFunctionDeadLetterConfigSchema = type({
  'TargetArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ARN of an SQS queue or SNS topic.'),
  ),
}).describe('The dead-letter queue for failed asynchronous invocations.')

export type AwsLambdaFunctionDeadLetterConfig = typeof AwsLambdaFunctionDeadLetterConfigSchema.infer

export const AwsLambdaFunctionEnvironmentErrorSchema = type({
  'ErrorCode?': type(NonEmptyStringSchema).and(type('unknown').describe('The error code.')),
  'Message?': type(NonEmptyStringSchema).and(type('unknown').describe('The error message.')),
}).describe('Error messages for environment variables that could not be applied.')

export type AwsLambdaFunctionEnvironmentError = typeof AwsLambdaFunctionEnvironmentErrorSchema.infer

export const AwsLambdaFunctionEnvironmentSchema = type({
  'Variables?': type(FieldMapSchema).and(
    type('unknown').describe('Environment variable key-value pairs.'),
  ),
  'Error?': type(AwsLambdaFunctionEnvironmentErrorSchema).and(
    type('unknown').describe('An <code>AwsLambdaFunctionEnvironmentError</code> object.'),
  ),
}).describe("A function's environment variable settings.")

export type AwsLambdaFunctionEnvironment = typeof AwsLambdaFunctionEnvironmentSchema.infer

export const AwsLambdaFunctionLayerSchema = type({
  'Arn?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ARN of the function layer.'),
  ),
  'CodeSize?': type(IntegerSchema).and(
    type('unknown').describe('The size of the layer archive in bytes.'),
  ),
}).describe('An Lambda layer.')

export type AwsLambdaFunctionLayer = typeof AwsLambdaFunctionLayerSchema.infer

export const AwsLambdaFunctionLayerListSchema = type(AwsLambdaFunctionLayerSchema).array()

export type AwsLambdaFunctionLayerList = typeof AwsLambdaFunctionLayerListSchema.infer

export const AwsLambdaFunctionTracingConfigSchema = type({
  'Mode?': type(NonEmptyStringSchema).and(type('unknown').describe('The tracing mode.')),
}).describe("The function's X-Ray tracing configuration.")

export type AwsLambdaFunctionTracingConfig = typeof AwsLambdaFunctionTracingConfigSchema.infer

export const AwsLambdaFunctionVpcConfigSchema = type({
  'SecurityGroupIds?': type(NonEmptyStringListSchema).and(
    type('unknown').describe('A list of VPC security groups IDs.'),
  ),
  'SubnetIds?': type(NonEmptyStringListSchema).and(
    type('unknown').describe('A list of VPC subnet IDs.'),
  ),
  'VpcId?': type(NonEmptyStringSchema).and(type('unknown').describe('The ID of the VPC.')),
}).describe('The VPC security groups and subnets that are attached to a Lambda function.')

export type AwsLambdaFunctionVpcConfig = typeof AwsLambdaFunctionVpcConfigSchema.infer

export const AwsLambdaFunctionDetailsSchema = type({
  'Code?': type(AwsLambdaFunctionCodeSchema).and(
    type('unknown').describe('An <code>AwsLambdaFunctionCode</code> object.'),
  ),
  'CodeSha256?': type(NonEmptyStringSchema).and(
    type('unknown').describe("The SHA256 hash of the function's deployment package."),
  ),
  'DeadLetterConfig?': type(AwsLambdaFunctionDeadLetterConfigSchema).and(
    type('unknown').describe("The function's dead letter queue."),
  ),
  'Environment?': type(AwsLambdaFunctionEnvironmentSchema).and(
    type('unknown').describe("The function's environment variables."),
  ),
  'FunctionName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the function.'),
  ),
  'Handler?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The function that Lambda calls to begin executing your function.'),
  ),
  'KmsKeyArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      "The KMS key that is used to encrypt the function's environment variables. This key is only returned if you've configured a customer managed customer managed key.",
    ),
  ),
  'LastModified?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>Indicates when the function was last updated.</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
  'Layers?': type(AwsLambdaFunctionLayerListSchema).and(
    type('unknown').describe("The function's layers."),
  ),
  'MasterArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe('For Lambda@Edge functions, the ARN of the master function.'),
  ),
  'MemorySize?': type(IntegerSchema).and(
    type('unknown').describe('The memory that is allocated to the function.'),
  ),
  'RevisionId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The latest updated revision of the function or alias.'),
  ),
  'Role?': type(NonEmptyStringSchema).and(
    type('unknown').describe("The function's execution role."),
  ),
  'Runtime?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The runtime environment for the Lambda function.'),
  ),
  'Timeout?': type(IntegerSchema).and(
    type('unknown').describe(
      'The amount of time that Lambda allows a function to run before stopping it.',
    ),
  ),
  'TracingConfig?': type(AwsLambdaFunctionTracingConfigSchema).and(
    type('unknown').describe("The function's X-Ray tracing configuration."),
  ),
  'VpcConfig?': type(AwsLambdaFunctionVpcConfigSchema).and(
    type('unknown').describe("The function's networking configuration."),
  ),
  'Version?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The version of the Lambda function.'),
  ),
  'Architectures?': type(NonEmptyStringListSchema).and(
    type('unknown').describe(
      'The instruction set architecture that the function uses. Valid values are <code>x86_64</code> or <code>arm64</code>.',
    ),
  ),
  'PackageType?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      "The type of deployment package that's used to deploy the function code to Lambda. Set to <code>Image</code> for a container image and <code>Zip</code> for a .zip file archive. ",
    ),
  ),
}).describe("Details about an Lambda function's configuration.")

export type AwsLambdaFunctionDetails = typeof AwsLambdaFunctionDetailsSchema.infer

export const AwsLambdaLayerVersionNumberSchema = type('number.integer')

export type AwsLambdaLayerVersionNumber = typeof AwsLambdaLayerVersionNumberSchema.infer

export const AwsLambdaLayerVersionDetailsSchema = type({
  'Version?': type(AwsLambdaLayerVersionNumberSchema).and(
    type('unknown').describe('The version number.'),
  ),
  'CompatibleRuntimes?': type(NonEmptyStringListSchema).and(
    type('unknown').describe(
      "<p>The layer's compatible runtimes. Maximum number of five items.</p> <p>Valid values: <code>nodejs10.x</code> | <code>nodejs12.x</code> | <code>java8</code> | <code>java11</code> | <code>python2.7</code> | <code>python3.6</code> | <code>python3.7</code> | <code>python3.8</code> | <code>dotnetcore1.0</code> | <code>dotnetcore2.1</code> | <code>go1.x</code> | <code>ruby2.5</code> | <code>provided</code> </p>",
    ),
  ),
  'CreatedDate?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>Indicates when the version was created.</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
}).describe('Details about a Lambda layer version.')

export type AwsLambdaLayerVersionDetails = typeof AwsLambdaLayerVersionDetailsSchema.infer

export const AwsRdsDbInstanceAssociatedRoleSchema = type({
  'RoleArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ARN of the IAM role that is associated with the DB instance.'),
  ),
  'FeatureName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the feature associated with the IAM role.'),
  ),
  'Status?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>Describes the state of the association between the IAM role and the DB instance. The <code>Status</code> property returns one of the following values:</p> <ul> <li> <p> <code>ACTIVE</code> - The IAM role ARN is associated with the DB instance and can be used to access other Amazon Web Services services on your behalf.</p> </li> <li> <p> <code>PENDING</code> - The IAM role ARN is being associated with the DB instance.</p> </li> <li> <p> <code>INVALID</code> - The IAM role ARN is associated with the DB instance. But the DB instance is unable to assume the IAM role in order to access other Amazon Web Services services on your behalf. </p> </li> </ul>',
    ),
  ),
}).describe('An IAM role associated with the DB instance.')

export type AwsRdsDbInstanceAssociatedRole = typeof AwsRdsDbInstanceAssociatedRoleSchema.infer

export const AwsRdsDbInstanceAssociatedRolesSchema = type(
  AwsRdsDbInstanceAssociatedRoleSchema,
).array()

export type AwsRdsDbInstanceAssociatedRoles = typeof AwsRdsDbInstanceAssociatedRolesSchema.infer

export const AwsRdsDbInstanceEndpointSchema = type({
  'Address?': type(NonEmptyStringSchema).and(
    type('unknown').describe('Specifies the DNS address of the DB instance.'),
  ),
  'Port?': type(IntegerSchema).and(
    type('unknown').describe('Specifies the port that the database engine is listening on.'),
  ),
  'HostedZoneId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'Specifies the ID that Amazon Route 53 assigns when you create a hosted zone.',
    ),
  ),
}).describe('Specifies the connection endpoint.')

export type AwsRdsDbInstanceEndpoint = typeof AwsRdsDbInstanceEndpointSchema.infer

export const AwsRdsDbInstanceVpcSecurityGroupSchema = type({
  'VpcSecurityGroupId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the VPC security group.'),
  ),
  'Status?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The status of the VPC security group.'),
  ),
}).describe('A VPC security groups that the DB instance belongs to.')

export type AwsRdsDbInstanceVpcSecurityGroup = typeof AwsRdsDbInstanceVpcSecurityGroupSchema.infer

export const AwsRdsDbInstanceVpcSecurityGroupsSchema = type(
  AwsRdsDbInstanceVpcSecurityGroupSchema,
).array()

export type AwsRdsDbInstanceVpcSecurityGroups = typeof AwsRdsDbInstanceVpcSecurityGroupsSchema.infer

export const AwsRdsDbParameterGroupSchema = type({
  'DbParameterGroupName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the parameter group.'),
  ),
  'ParameterApplyStatus?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The status of parameter updates.'),
  ),
}).describe('Provides information about a parameter group for a DB instance.')

export type AwsRdsDbParameterGroup = typeof AwsRdsDbParameterGroupSchema.infer

export const AwsRdsDbParameterGroupsSchema = type(AwsRdsDbParameterGroupSchema).array()

export type AwsRdsDbParameterGroups = typeof AwsRdsDbParameterGroupsSchema.infer

export const AwsRdsDbSubnetGroupSubnetAvailabilityZoneSchema = type({
  'Name?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the Availability Zone for a subnet in the subnet group.'),
  ),
}).describe('An Availability Zone for a subnet in a subnet group.')

export type AwsRdsDbSubnetGroupSubnetAvailabilityZone =
  typeof AwsRdsDbSubnetGroupSubnetAvailabilityZoneSchema.infer

export const AwsRdsDbSubnetGroupSubnetSchema = type({
  'SubnetIdentifier?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The identifier of a subnet in the subnet group.'),
  ),
  'SubnetAvailabilityZone?': type(AwsRdsDbSubnetGroupSubnetAvailabilityZoneSchema).and(
    type('unknown').describe(
      'Information about the Availability Zone for a subnet in the subnet group.',
    ),
  ),
  'SubnetStatus?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The status of a subnet in the subnet group.'),
  ),
}).describe('Information about a subnet in a subnet group.')

export type AwsRdsDbSubnetGroupSubnet = typeof AwsRdsDbSubnetGroupSubnetSchema.infer

export const AwsRdsDbSubnetGroupSubnetsSchema = type(AwsRdsDbSubnetGroupSubnetSchema).array()

export type AwsRdsDbSubnetGroupSubnets = typeof AwsRdsDbSubnetGroupSubnetsSchema.infer

export const AwsRdsDbSubnetGroupSchema = type({
  'DbSubnetGroupName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the subnet group.'),
  ),
  'DbSubnetGroupDescription?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The description of the subnet group.'),
  ),
  'VpcId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The VPC ID of the subnet group.'),
  ),
  'SubnetGroupStatus?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The status of the subnet group.'),
  ),
  'Subnets?': type(AwsRdsDbSubnetGroupSubnetsSchema).and(
    type('unknown').describe('A list of subnets in the subnet group.'),
  ),
  'DbSubnetGroupArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ARN of the subnet group.'),
  ),
}).describe('Information about the subnet group for the database instance.')

export type AwsRdsDbSubnetGroup = typeof AwsRdsDbSubnetGroupSchema.infer

export const AwsRdsPendingCloudWatchLogsExportsSchema = type({
  'LogTypesToEnable?': type(StringListSchema).and(
    type('unknown').describe('A list of log types that are being enabled.'),
  ),
  'LogTypesToDisable?': type(StringListSchema).and(
    type('unknown').describe('A list of log types that are being disabled.'),
  ),
}).describe('Identifies the log types to enable and disable.')

export type AwsRdsPendingCloudWatchLogsExports =
  typeof AwsRdsPendingCloudWatchLogsExportsSchema.infer

export const AwsRdsDbProcessorFeatureSchema = type({
  'Name?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The name of the processor feature. Valid values are <code>coreCount</code> or <code>threadsPerCore</code>.',
    ),
  ),
  'Value?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The value of the processor feature.'),
  ),
}).describe('A processor feature.')

export type AwsRdsDbProcessorFeature = typeof AwsRdsDbProcessorFeatureSchema.infer

export const AwsRdsDbProcessorFeaturesSchema = type(AwsRdsDbProcessorFeatureSchema).array()

export type AwsRdsDbProcessorFeatures = typeof AwsRdsDbProcessorFeaturesSchema.infer

export const AwsRdsDbPendingModifiedValuesSchema = type({
  'DbInstanceClass?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The new DB instance class for the DB instance.'),
  ),
  'AllocatedStorage?': type(IntegerSchema).and(
    type('unknown').describe('The new value of the allocated storage for the DB instance.'),
  ),
  'MasterUserPassword?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The new master user password for the DB instance.'),
  ),
  'Port?': type(IntegerSchema).and(type('unknown').describe('The new port for the DB instance.')),
  'BackupRetentionPeriod?': type(IntegerSchema).and(
    type('unknown').describe('The new backup retention period for the DB instance.'),
  ),
  'MultiAZ?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates that a single Availability Zone DB instance is changing to a multiple Availability Zone deployment.',
    ),
  ),
  'EngineVersion?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The new engine version for the DB instance.'),
  ),
  'LicenseModel?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The new license model value for the DB instance.'),
  ),
  'Iops?': type(IntegerSchema).and(
    type('unknown').describe('The new provisioned IOPS value for the DB instance.'),
  ),
  'DbInstanceIdentifier?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The new DB instance identifier for the DB instance.'),
  ),
  'StorageType?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The new storage type for the DB instance.'),
  ),
  'CaCertificateIdentifier?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The new CA certificate identifier for the DB instance.'),
  ),
  'DbSubnetGroupName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the new subnet group for the DB instance.'),
  ),
  'PendingCloudWatchLogsExports?': type(AwsRdsPendingCloudWatchLogsExportsSchema).and(
    type('unknown').describe('A list of log types that are being enabled or disabled.'),
  ),
  'ProcessorFeatures?': type(AwsRdsDbProcessorFeaturesSchema).and(
    type('unknown').describe('Processor features that are being updated.'),
  ),
}).describe('Changes to a DB instance that are currently pending.')

export type AwsRdsDbPendingModifiedValues = typeof AwsRdsDbPendingModifiedValuesSchema.infer

export const AwsRdsDbOptionGroupMembershipSchema = type({
  'OptionGroupName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the option group.'),
  ),
  'Status?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The status of the option group membership.'),
  ),
}).describe('An option group membership.')

export type AwsRdsDbOptionGroupMembership = typeof AwsRdsDbOptionGroupMembershipSchema.infer

export const AwsRdsDbOptionGroupMembershipsSchema = type(
  AwsRdsDbOptionGroupMembershipSchema,
).array()

export type AwsRdsDbOptionGroupMemberships = typeof AwsRdsDbOptionGroupMembershipsSchema.infer

export const AwsRdsDbStatusInfoSchema = type({
  'StatusType?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The type of status. For a read replica, the status type is read replication.',
    ),
  ),
  'Normal?': type(BooleanSchema).and(
    type('unknown').describe('Whether the read replica instance is operating normally.'),
  ),
  'Status?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The status of the read replica instance.'),
  ),
  'Message?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'If the read replica is currently in an error state, provides the error details.',
    ),
  ),
}).describe('Information about the status of a read replica.')

export type AwsRdsDbStatusInfo = typeof AwsRdsDbStatusInfoSchema.infer

export const AwsRdsDbStatusInfosSchema = type(AwsRdsDbStatusInfoSchema).array()

export type AwsRdsDbStatusInfos = typeof AwsRdsDbStatusInfosSchema.infer

export const AwsRdsDbDomainMembershipSchema = type({
  'Domain?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The identifier of the Active Directory domain.'),
  ),
  'Status?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The status of the Active Directory Domain membership for the DB instance.',
    ),
  ),
  'Fqdn?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The fully qualified domain name of the Active Directory domain.'),
  ),
  'IamRoleName?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The name of the IAM role to use when making API calls to the Directory Service.',
    ),
  ),
}).describe(
  'Information about an Active Directory domain membership record associated with the DB instance.',
)

export type AwsRdsDbDomainMembership = typeof AwsRdsDbDomainMembershipSchema.infer

export const AwsRdsDbDomainMembershipsSchema = type(AwsRdsDbDomainMembershipSchema).array()

export type AwsRdsDbDomainMemberships = typeof AwsRdsDbDomainMembershipsSchema.infer

export const AwsRdsDbInstanceDetailsSchema = type({
  'AssociatedRoles?': type(AwsRdsDbInstanceAssociatedRolesSchema).and(
    type('unknown').describe('The IAM roles associated with the DB instance.'),
  ),
  'CACertificateIdentifier?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The identifier of the CA certificate for this DB instance.'),
  ),
  'DBClusterIdentifier?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'If the DB instance is a member of a DB cluster, contains the name of the DB cluster that the DB instance is a member of.',
    ),
  ),
  'DBInstanceIdentifier?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'Contains a user-supplied database identifier. This identifier is the unique key that identifies a DB instance.',
    ),
  ),
  'DBInstanceClass?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'Contains the name of the compute and memory capacity class of the DB instance.',
    ),
  ),
  'DbInstancePort?': type(IntegerSchema).and(
    type('unknown').describe(
      'Specifies the port that the DB instance listens on. If the DB instance is part of a DB cluster, this can be a different port than the DB cluster port.',
    ),
  ),
  'DbiResourceId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The Amazon Web Services Region-unique, immutable identifier for the DB instance. This identifier is found in CloudTrail log entries whenever the KMS key for the DB instance is accessed. ',
    ),
  ),
  'DBName?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The meaning of this parameter differs according to the database engine you use.</p> <p> <b>MySQL, MariaDB, SQL Server, PostgreSQL</b> </p> <p>Contains the name of the initial database of this instance that was provided at create time, if one was specified when the DB instance was created. This same name is returned for the life of the DB instance.</p> <p> <b>Oracle</b> </p> <p>Contains the Oracle System ID (SID) of the created DB instance. Not shown when the returned parameters do not apply to an Oracle DB instance. </p>',
    ),
  ),
  'DeletionProtection?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Indicates whether the DB instance has deletion protection enabled.</p> <p>When deletion protection is enabled, the database cannot be deleted.</p>',
    ),
  ),
  'Endpoint?': type(AwsRdsDbInstanceEndpointSchema).and(
    type('unknown').describe('Specifies the connection endpoint.'),
  ),
  'Engine?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'Provides the name of the database engine to use for this DB instance.',
    ),
  ),
  'EngineVersion?': type(NonEmptyStringSchema).and(
    type('unknown').describe('Indicates the database engine version.'),
  ),
  'IAMDatabaseAuthenticationEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>True if mapping of IAM accounts to database accounts is enabled, and otherwise false.</p> <p>IAM database authentication can be enabled for the following database engines.</p> <ul> <li> <p>For MySQL 5.6, minor version 5.6.34 or higher</p> </li> <li> <p>For MySQL 5.7, minor version 5.7.16 or higher</p> </li> <li> <p>Aurora 5.6 or higher</p> </li> </ul>',
    ),
  ),
  'InstanceCreateTime?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>Indicates when the DB instance was created.</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
  'KmsKeyId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'If <code>StorageEncrypted</code> is true, the KMS key identifier for the encrypted DB instance.',
    ),
  ),
  'PubliclyAccessible?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Specifies the accessibility options for the DB instance.</p> <p>A value of true specifies an Internet-facing instance with a publicly resolvable DNS name, which resolves to a public IP address.</p> <p>A value of false specifies an internal instance with a DNS name that resolves to a private IP address. </p>',
    ),
  ),
  'StorageEncrypted?': type(BooleanSchema).and(
    type('unknown').describe('Specifies whether the DB instance is encrypted.'),
  ),
  'TdeCredentialArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The ARN from the key store with which the instance is associated for TDE encryption.',
    ),
  ),
  'VpcSecurityGroups?': type(AwsRdsDbInstanceVpcSecurityGroupsSchema).and(
    type('unknown').describe('A list of VPC security groups that the DB instance belongs to.'),
  ),
  'MultiAz?': type(BooleanSchema).and(
    type('unknown').describe('Whether the DB instance is a multiple Availability Zone deployment.'),
  ),
  'EnhancedMonitoringResourceArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The ARN of the CloudWatch Logs log stream that receives the enhanced monitoring metrics data for the DB instance.',
    ),
  ),
  'DbInstanceStatus?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The current status of the DB instance.'),
  ),
  'MasterUsername?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The master user name of the DB instance.'),
  ),
  'AllocatedStorage?': type(IntegerSchema).and(
    type('unknown').describe(
      'The amount of storage (in gigabytes) to initially allocate for the DB instance.',
    ),
  ),
  'PreferredBackupWindow?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The range of time each day when automated backups are created, if automated backups are enabled.</p> <p>Uses the format <code>HH:MM-HH:MM</code>. For example, <code>04:52-05:22</code>.</p>',
    ),
  ),
  'BackupRetentionPeriod?': type(IntegerSchema).and(
    type('unknown').describe('The number of days for which to retain automated backups.'),
  ),
  'DbSecurityGroups?': type(StringListSchema).and(
    type('unknown').describe('A list of the DB security groups to assign to the DB instance.'),
  ),
  'DbParameterGroups?': type(AwsRdsDbParameterGroupsSchema).and(
    type('unknown').describe('A list of the DB parameter groups to assign to the DB instance.'),
  ),
  'AvailabilityZone?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The Availability Zone where the DB instance will be created.'),
  ),
  'DbSubnetGroup?': type(AwsRdsDbSubnetGroupSchema).and(
    type('unknown').describe(
      'Information about the subnet group that is associated with the DB instance.',
    ),
  ),
  'PreferredMaintenanceWindow?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The weekly time range during which system maintenance can occur, in Universal Coordinated Time (UTC).</p> <p>Uses the format <code>&lt;day&gt;:HH:MM-&lt;day&gt;:HH:MM</code>.</p> <p>For the day values, use <code>mon</code>|<code>tue</code>|<code>wed</code>|<code>thu</code>|<code>fri</code>|<code>sat</code>|<code>sun</code>.</p> <p>For example, <code>sun:09:32-sun:10:02</code>.</p>',
    ),
  ),
  'PendingModifiedValues?': type(AwsRdsDbPendingModifiedValuesSchema).and(
    type('unknown').describe('Changes to the DB instance that are currently pending.'),
  ),
  'LatestRestorableTime?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>Specifies the latest time to which a database can be restored with point-in-time restore.</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
  'AutoMinorVersionUpgrade?': type(BooleanSchema).and(
    type('unknown').describe('Indicates whether minor version patches are applied automatically.'),
  ),
  'ReadReplicaSourceDBInstanceIdentifier?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'If this DB instance is a read replica, contains the identifier of the source DB instance.',
    ),
  ),
  'ReadReplicaDBInstanceIdentifiers?': type(StringListSchema).and(
    type('unknown').describe(
      'List of identifiers of the read replicas associated with this DB instance.',
    ),
  ),
  'ReadReplicaDBClusterIdentifiers?': type(StringListSchema).and(
    type('unknown').describe(
      'List of identifiers of Aurora DB clusters to which the RDS DB instance is replicated as a read replica.',
    ),
  ),
  'LicenseModel?': type(NonEmptyStringSchema).and(
    type('unknown').describe('License model information for this DB instance.'),
  ),
  'Iops?': type(IntegerSchema).and(
    type('unknown').describe(
      'Specifies the provisioned IOPS (I/O operations per second) for this DB instance.',
    ),
  ),
  'OptionGroupMemberships?': type(AwsRdsDbOptionGroupMembershipsSchema).and(
    type('unknown').describe('The list of option group memberships for this DB instance.'),
  ),
  'CharacterSetName?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The name of the character set that this DB instance is associated with.',
    ),
  ),
  'SecondaryAvailabilityZone?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'For a DB instance with multi-Availability Zone support, the name of the secondary Availability Zone.',
    ),
  ),
  'StatusInfos?': type(AwsRdsDbStatusInfosSchema).and(
    type('unknown').describe(
      "The status of a read replica. If the instance isn't a read replica, this is empty.",
    ),
  ),
  'StorageType?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The storage type for the DB instance.'),
  ),
  'DomainMemberships?': type(AwsRdsDbDomainMembershipsSchema).and(
    type('unknown').describe(
      'The Active Directory domain membership records associated with the DB instance.',
    ),
  ),
  'CopyTagsToSnapshot?': type(BooleanSchema).and(
    type('unknown').describe('Whether to copy resource tags to snapshots of the DB instance.'),
  ),
  'MonitoringInterval?': type(IntegerSchema).and(
    type('unknown').describe(
      'The interval, in seconds, between points when enhanced monitoring metrics are collected for the DB instance.',
    ),
  ),
  'MonitoringRoleArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The ARN for the IAM role that permits Amazon RDS to send enhanced monitoring metrics to CloudWatch Logs.',
    ),
  ),
  'PromotionTier?': type(IntegerSchema).and(
    type('unknown').describe(
      'The order in which to promote an Aurora replica to the primary instance after a failure of the existing primary instance.',
    ),
  ),
  'Timezone?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The time zone of the DB instance.'),
  ),
  'PerformanceInsightsEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether Performance Insights is enabled for the DB instance.',
    ),
  ),
  'PerformanceInsightsKmsKeyId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The identifier of the KMS key used to encrypt the Performance Insights data.',
    ),
  ),
  'PerformanceInsightsRetentionPeriod?': type(IntegerSchema).and(
    type('unknown').describe('The number of days to retain Performance Insights data.'),
  ),
  'EnabledCloudWatchLogsExports?': type(StringListSchema).and(
    type('unknown').describe(
      'A list of log types that this DB instance is configured to export to CloudWatch Logs.',
    ),
  ),
  'ProcessorFeatures?': type(AwsRdsDbProcessorFeaturesSchema).and(
    type('unknown').describe(
      'The number of CPU cores and the number of threads per core for the DB instance class of the DB instance.',
    ),
  ),
  'ListenerEndpoint?': AwsRdsDbInstanceEndpointSchema,
  'MaxAllocatedStorage?': type(IntegerSchema).and(
    type('unknown').describe(
      'The upper limit to which Amazon RDS can automatically scale the storage of the DB instance.',
    ),
  ),
}).describe('Contains the details of an Amazon RDS DB instance.')

export type AwsRdsDbInstanceDetails = typeof AwsRdsDbInstanceDetailsSchema.infer

export const AwsSnsTopicSubscriptionSchema = type({
  'Endpoint?': type(NonEmptyStringSchema).and(
    type('unknown').describe("The subscription's endpoint (format depends on the protocol)."),
  ),
  'Protocol?': type(NonEmptyStringSchema).and(
    type('unknown').describe("The subscription's protocol."),
  ),
}).describe('A wrapper type for the attributes of an Amazon SNS subscription.')

export type AwsSnsTopicSubscription = typeof AwsSnsTopicSubscriptionSchema.infer

export const AwsSnsTopicSubscriptionListSchema = type(AwsSnsTopicSubscriptionSchema).array()

export type AwsSnsTopicSubscriptionList = typeof AwsSnsTopicSubscriptionListSchema.infer

export const AwsSnsTopicDetailsSchema = type({
  'KmsMasterKeyId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The ID of an Amazon Web Services managed key for Amazon SNS or a customer managed key.',
    ),
  ),
  'Subscription?': type(AwsSnsTopicSubscriptionListSchema).and(
    type('unknown').describe(
      'Subscription is an embedded property that describes the subscription endpoints of an Amazon SNS topic.',
    ),
  ),
  'TopicName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the Amazon SNS topic.'),
  ),
  'Owner?': type(NonEmptyStringSchema).and(type('unknown').describe("The subscription's owner.")),
  'SqsSuccessFeedbackRoleArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'Indicates successful message delivery status for an Amazon SNS topic that is subscribed to an Amazon SQS endpoint. ',
    ),
  ),
  'SqsFailureFeedbackRoleArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'Indicates failed message delivery status for an Amazon SNS topic that is subscribed to an Amazon SQS endpoint. ',
    ),
  ),
  'ApplicationSuccessFeedbackRoleArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'Indicates failed message delivery status for an Amazon SNS topic that is subscribed to a platform application endpoint. ',
    ),
  ),
  'FirehoseSuccessFeedbackRoleArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'Indicates successful message delivery status for an Amazon SNS topic that is subscribed to an Amazon Kinesis Data Firehose endpoint. ',
    ),
  ),
  'FirehoseFailureFeedbackRoleArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'Indicates failed message delivery status for an Amazon SNS topic that is subscribed to an Amazon Kinesis Data Firehose endpoint. ',
    ),
  ),
  'HttpSuccessFeedbackRoleArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'Indicates successful message delivery status for an Amazon SNS topic that is subscribed to an HTTP endpoint. ',
    ),
  ),
  'HttpFailureFeedbackRoleArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'Indicates failed message delivery status for an Amazon SNS topic that is subscribed to an HTTP endpoint. ',
    ),
  ),
}).describe(
  'Provides information about an Amazon SNS topic to which notifications can be published.',
)

export type AwsSnsTopicDetails = typeof AwsSnsTopicDetailsSchema.infer

export const AwsSqsQueueDetailsSchema = type({
  'KmsDataKeyReusePeriodSeconds?': type(IntegerSchema).and(
    type('unknown').describe(
      'The length of time, in seconds, for which Amazon SQS can reuse a data key to encrypt or decrypt messages before calling KMS again.',
    ),
  ),
  'KmsMasterKeyId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The ID of an Amazon Web Services managed key for Amazon SQS or a custom KMS key.',
    ),
  ),
  'QueueName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the new queue.'),
  ),
  'DeadLetterTargetArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The ARN of the dead-letter queue to which Amazon SQS moves messages after the value of <code>maxReceiveCount</code> is exceeded. ',
    ),
  ),
}).describe('Data about a queue.')

export type AwsSqsQueueDetails = typeof AwsSqsQueueDetailsSchema.infer

export const WafActionSchema = type({
  'Type?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      "<p>Specifies how you want WAF to respond to requests that match the settings in a rule.</p> <p>Valid settings include the following:</p> <ul> <li> <p> <code>ALLOW</code> - WAF allows requests</p> </li> <li> <p> <code>BLOCK</code> - WAF blocks requests</p> </li> <li> <p> <code>COUNT</code> - WAF increments a counter of the requests that match all of the conditions in the rule. WAF then continues to inspect the web request based on the remaining rules in the web ACL. You can't specify <code>COUNT</code> for the default action for a web ACL.</p> </li> </ul>",
    ),
  ),
}).describe(
  'Details about the action that CloudFront or WAF takes when a web request matches the conditions in the rule. ',
)

export type WafAction = typeof WafActionSchema.infer

export const WafExcludedRuleSchema = type({
  'RuleId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The unique identifier for the rule to exclude from the rule group.'),
  ),
}).describe('Details about a rule to exclude from a rule group.')

export type WafExcludedRule = typeof WafExcludedRuleSchema.infer

export const WafExcludedRuleListSchema = type(WafExcludedRuleSchema).array()

export type WafExcludedRuleList = typeof WafExcludedRuleListSchema.infer

export const WafOverrideActionSchema = type({
  'Type?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      "<p> <code>COUNT</code> overrides the action specified by the individual rule within a <code>RuleGroup</code> .</p> <p>If set to <code>NONE</code>, the rule's action takes place.</p>",
    ),
  ),
}).describe('Details about an override action for a rule.')

export type WafOverrideAction = typeof WafOverrideActionSchema.infer

export const AwsWafWebAclRuleSchema = type({
  'Action?': type(WafActionSchema).and(
    type('unknown').describe(
      'Specifies the action that CloudFront or WAF takes when a web request matches the conditions in the rule. ',
    ),
  ),
  'ExcludedRules?': type(WafExcludedRuleListSchema).and(
    type('unknown').describe('Rules to exclude from a rule group.'),
  ),
  'OverrideAction?': type(WafOverrideActionSchema).and(
    type('unknown').describe(
      '<p>Use the <code>OverrideAction</code> to test your <code>RuleGroup</code>.</p> <p>Any rule in a <code>RuleGroup</code> can potentially block a request. If you set the <code>OverrideAction</code> to <code>None</code>, the <code>RuleGroup</code> blocks a request if any individual rule in the <code>RuleGroup</code> matches the request and is configured to block that request.</p> <p>However, if you first want to test the <code>RuleGroup</code>, set the <code>OverrideAction</code> to <code>Count</code>. The <code>RuleGroup</code> then overrides any block action specified by individual rules contained within the group. Instead of blocking matching requests, those requests are counted.</p> <p> <code>ActivatedRule</code>|<code>OverrideAction</code> applies only when updating or adding a <code>RuleGroup</code> to a web ACL. In this case you do not use <code>ActivatedRule</code> <code>Action</code>. For all other update requests, <code>ActivatedRule</code> <code>Action</code> is used instead of <code>ActivatedRule</code> <code>OverrideAction</code>.</p>',
    ),
  ),
  'Priority?': type(IntegerSchema).and(
    type('unknown').describe(
      'Specifies the order in which the rules in a web ACL are evaluated. Rules with a lower value for <code>Priority</code> are evaluated before rules with a higher value. The value must be a unique integer. If you add multiple rules to a web ACL, the values do not need to be consecutive.',
    ),
  ),
  'RuleId?': type(NonEmptyStringSchema).and(type('unknown').describe('The identifier for a rule.')),
  'Type?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The rule type.</p> <p>Valid values: <code>REGULAR</code> | <code>RATE_BASED</code> | <code>GROUP</code> </p> <p>The default is <code>REGULAR</code>.</p>',
    ),
  ),
}).describe('Details for a rule in an WAF web ACL.')

export type AwsWafWebAclRule = typeof AwsWafWebAclRuleSchema.infer

export const AwsWafWebAclRuleListSchema = type(AwsWafWebAclRuleSchema).array()

export type AwsWafWebAclRuleList = typeof AwsWafWebAclRuleListSchema.infer

export const AwsWafWebAclDetailsSchema = type({
  'Name?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      "A friendly name or description of the web ACL. You can't change the name of a web ACL after you create it.",
    ),
  ),
  'DefaultAction?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The action to perform if none of the rules contained in the web ACL match.',
    ),
  ),
  'Rules?': type(AwsWafWebAclRuleListSchema).and(
    type('unknown').describe(
      'An array that contains the action for each rule in a web ACL, the priority of the rule, and the ID of the rule.',
    ),
  ),
  'WebAclId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('A unique identifier for a web ACL.'),
  ),
}).describe('Provides information about an WAF web access control list (web ACL).')

export type AwsWafWebAclDetails = typeof AwsWafWebAclDetailsSchema.infer

export const AwsRdsDbSnapshotDetailsSchema = type({
  'DbSnapshotIdentifier?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The name or ARN of the DB snapshot that is used to restore the DB instance.',
    ),
  ),
  'DbInstanceIdentifier?': type(NonEmptyStringSchema).and(
    type('unknown').describe('A name for the DB instance.'),
  ),
  'SnapshotCreateTime?': type(NonEmptyStringSchema).and(
    type('unknown').describe('When the snapshot was taken in Coordinated Universal Time (UTC).'),
  ),
  'Engine?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The name of the database engine to use for this DB instance. Valid values are as follows:</p> <ul> <li> <p> <code>aurora</code> </p> </li> <li> <p> <code>aurora-mysql</code> </p> </li> <li> <p> <code>aurora-postgresql</code> </p> </li> <li> <p> <code>c</code> </p> </li> <li> <p> <code>mariadb</code> </p> </li> <li> <p> <code>mysql</code> </p> </li> <li> <p> <code>oracle-ee</code> </p> </li> <li> <p> <code>oracle-se</code> </p> </li> <li> <p> <code>oracle-se1</code> </p> </li> <li> <p> <code>oracle-se2</code> </p> </li> <li> <p> <code>sqlserver-ee</code> </p> </li> <li> <p> <code>sqlserver-ex</code> </p> </li> <li> <p> <code>sqlserver-se</code> </p> </li> <li> <p> <code>sqlserver-web</code> </p> </li> </ul>',
    ),
  ),
  'AllocatedStorage?': type(IntegerSchema).and(
    type('unknown').describe(
      'The amount of storage (in gigabytes) to be initially allocated for the database instance.',
    ),
  ),
  'Status?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The status of this DB snapshot.'),
  ),
  'Port?': type(IntegerSchema).and(
    type('unknown').describe(
      'The port that the database engine was listening on at the time of the snapshot.',
    ),
  ),
  'AvailabilityZone?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'Specifies the name of the Availability Zone in which the DB instance was located at the time of the DB snapshot.',
    ),
  ),
  'VpcId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The VPC ID associated with the DB snapshot.'),
  ),
  'InstanceCreateTime?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'Specifies the time in Coordinated Universal Time (UTC) when the DB instance, from which the snapshot was taken, was created.',
    ),
  ),
  'MasterUsername?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The master user name for the DB snapshot.'),
  ),
  'EngineVersion?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The version of the database engine.'),
  ),
  'LicenseModel?': type(NonEmptyStringSchema).and(
    type('unknown').describe('License model information for the restored DB instance.'),
  ),
  'SnapshotType?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The type of the DB snapshot.'),
  ),
  'Iops?': type(IntegerSchema).and(
    type('unknown').describe(
      'The provisioned IOPS (I/O operations per second) value of the DB instance at the time of the snapshot.',
    ),
  ),
  'OptionGroupName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The option group name for the DB snapshot.'),
  ),
  'PercentProgress?': type(IntegerSchema).and(
    type('unknown').describe('The percentage of the estimated data that has been transferred.'),
  ),
  'SourceRegion?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The Amazon Web Services Region that the DB snapshot was created in or copied from.',
    ),
  ),
  'SourceDbSnapshotIdentifier?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The DB snapshot ARN that the DB snapshot was copied from.'),
  ),
  'StorageType?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The storage type associated with the DB snapshot. Valid values are as follows:</p> <ul> <li> <p> <code>gp2</code> </p> </li> <li> <p> <code>io1</code> </p> </li> <li> <p> <code>standard</code> </p> </li> </ul>',
    ),
  ),
  'TdeCredentialArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The ARN from the key store with which to associate the instance for TDE encryption.',
    ),
  ),
  'Encrypted?': type(BooleanSchema).and(
    type('unknown').describe('Whether the DB snapshot is encrypted.'),
  ),
  'KmsKeyId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'If <code>Encrypted</code> is <code>true</code>, the KMS key identifier for the encrypted DB snapshot.',
    ),
  ),
  'Timezone?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The time zone of the DB snapshot.'),
  ),
  'IamDatabaseAuthenticationEnabled?': type(BooleanSchema).and(
    type('unknown').describe('Whether mapping of IAM accounts to database accounts is enabled.'),
  ),
  'ProcessorFeatures?': type(AwsRdsDbProcessorFeaturesSchema).and(
    type('unknown').describe(
      'The number of CPU cores and the number of threads per core for the DB instance class of the DB instance.',
    ),
  ),
  'DbiResourceId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The identifier for the source DB instance.'),
  ),
}).describe('Provides details about an Amazon RDS DB cluster snapshot.')

export type AwsRdsDbSnapshotDetails = typeof AwsRdsDbSnapshotDetailsSchema.infer

export const AwsRdsDbClusterSnapshotDetailsSchema = type({
  'AvailabilityZones?': type(StringListSchema).and(
    type('unknown').describe(
      'A list of Availability Zones where instances in the DB cluster can be created.',
    ),
  ),
  'SnapshotCreateTime?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>Indicates when the snapshot was taken.</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
  'Engine?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The name of the database engine that you want to use for this DB instance.',
    ),
  ),
  'AllocatedStorage?': type(IntegerSchema).and(
    type('unknown').describe('Specifies the allocated storage size in gibibytes (GiB).'),
  ),
  'Status?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The status of this DB cluster snapshot.'),
  ),
  'Port?': type(IntegerSchema).and(
    type('unknown').describe(
      'The port number on which the DB instances in the DB cluster accept connections.',
    ),
  ),
  'VpcId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The VPC ID that is associated with the DB cluster snapshot.'),
  ),
  'ClusterCreateTime?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>Indicates when the DB cluster was created, in Universal Coordinated Time (UTC).</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
  'MasterUsername?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the master user for the DB cluster.'),
  ),
  'EngineVersion?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The version of the database engine to use.'),
  ),
  'LicenseModel?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The license model information for this DB cluster snapshot.'),
  ),
  'SnapshotType?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The type of DB cluster snapshot.'),
  ),
  'PercentProgress?': type(IntegerSchema).and(
    type('unknown').describe(
      'Specifies the percentage of the estimated data that has been transferred.',
    ),
  ),
  'StorageEncrypted?': type(BooleanSchema).and(
    type('unknown').describe('Whether the DB cluster is encrypted.'),
  ),
  'KmsKeyId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The ARN of the KMS master key that is used to encrypt the database instances in the DB cluster.',
    ),
  ),
  'DbClusterIdentifier?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The DB cluster identifier.'),
  ),
  'DbClusterSnapshotIdentifier?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The identifier of the DB cluster snapshot.'),
  ),
  'IamDatabaseAuthenticationEnabled?': type(BooleanSchema).and(
    type('unknown').describe('Whether mapping of IAM accounts to database accounts is enabled.'),
  ),
}).describe('Information about an Amazon RDS DB cluster snapshot.')

export type AwsRdsDbClusterSnapshotDetails = typeof AwsRdsDbClusterSnapshotDetailsSchema.infer

export const AwsRdsDbClusterAssociatedRoleSchema = type({
  'RoleArn?': type(NonEmptyStringSchema).and(type('unknown').describe('The ARN of the IAM role.')),
  'Status?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The status of the association between the IAM role and the DB cluster. Valid values are as follows:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>INVALID</code> </p> </li> <li> <p> <code>PENDING</code> </p> </li> </ul>',
    ),
  ),
}).describe('An IAM role that is associated with the Amazon RDS DB cluster.')

export type AwsRdsDbClusterAssociatedRole = typeof AwsRdsDbClusterAssociatedRoleSchema.infer

export const AwsRdsDbClusterAssociatedRolesSchema = type(
  AwsRdsDbClusterAssociatedRoleSchema,
).array()

export type AwsRdsDbClusterAssociatedRoles = typeof AwsRdsDbClusterAssociatedRolesSchema.infer

export const AwsRdsDbClusterOptionGroupMembershipSchema = type({
  'DbClusterOptionGroupName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the DB cluster option group.'),
  ),
  'Status?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The status of the DB cluster option group.'),
  ),
}).describe('Information about an option group membership for a DB cluster.')

export type AwsRdsDbClusterOptionGroupMembership =
  typeof AwsRdsDbClusterOptionGroupMembershipSchema.infer

export const AwsRdsDbClusterOptionGroupMembershipsSchema = type(
  AwsRdsDbClusterOptionGroupMembershipSchema,
).array()

export type AwsRdsDbClusterOptionGroupMemberships =
  typeof AwsRdsDbClusterOptionGroupMembershipsSchema.infer

export const AwsRdsDbClusterMemberSchema = type({
  'IsClusterWriter?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether the cluster member is the primary instance for the DB cluster.',
    ),
  ),
  'PromotionTier?': type(IntegerSchema).and(
    type('unknown').describe(
      'Specifies the order in which an Aurora replica is promoted to the primary instance when the existing primary instance fails.',
    ),
  ),
  'DbInstanceIdentifier?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The instance identifier for this member of the DB cluster.'),
  ),
  'DbClusterParameterGroupStatus?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The status of the DB cluster parameter group for this member of the DB cluster.',
    ),
  ),
}).describe('Information about an instance in the DB cluster.')

export type AwsRdsDbClusterMember = typeof AwsRdsDbClusterMemberSchema.infer

export const AwsRdsDbClusterMembersSchema = type(AwsRdsDbClusterMemberSchema).array()

export type AwsRdsDbClusterMembers = typeof AwsRdsDbClusterMembersSchema.infer

export const AwsRdsDbClusterDetailsSchema = type({
  'AllocatedStorage?': type(IntegerSchema).and(
    type('unknown').describe(
      'For all database engines except Aurora, specifies the allocated storage size in gibibytes (GiB).',
    ),
  ),
  'AvailabilityZones?': type(StringListSchema).and(
    type('unknown').describe(
      'A list of Availability Zones (AZs) where instances in the DB cluster can be created.',
    ),
  ),
  'BackupRetentionPeriod?': type(IntegerSchema).and(
    type('unknown').describe('The number of days for which automated backups are retained.'),
  ),
  'DatabaseName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the database.'),
  ),
  'Status?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The current status of this DB cluster.'),
  ),
  'Endpoint?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The connection endpoint for the primary instance of the DB cluster.'),
  ),
  'ReaderEndpoint?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The reader endpoint for the DB cluster.'),
  ),
  'CustomEndpoints?': type(StringListSchema).and(
    type('unknown').describe('A list of custom endpoints for the DB cluster.'),
  ),
  'MultiAz?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether the DB cluster has instances in multiple Availability Zones.',
    ),
  ),
  'Engine?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The name of the database engine to use for this DB cluster. Valid values are as follows:</p> <ul> <li> <p> <code>aurora</code> </p> </li> <li> <p> <code>aurora-mysql</code> </p> </li> <li> <p> <code>aurora-postgresql</code> </p> </li> </ul>',
    ),
  ),
  'EngineVersion?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The version number of the database engine to use.'),
  ),
  'Port?': type(IntegerSchema).and(
    type('unknown').describe(
      'The port number on which the DB instances in the DB cluster accept connections.',
    ),
  ),
  'MasterUsername?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the master user for the DB cluster.'),
  ),
  'PreferredBackupWindow?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The range of time each day when automated backups are created, if automated backups are enabled.</p> <p>Uses the format <code>HH:MM-HH:MM</code>. For example, <code>04:52-05:22</code>.</p>',
    ),
  ),
  'PreferredMaintenanceWindow?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The weekly time range during which system maintenance can occur, in Universal Coordinated Time (UTC).</p> <p>Uses the format <code>&lt;day&gt;:HH:MM-&lt;day&gt;:HH:MM</code>.</p> <p>For the day values, use <code>mon</code>|<code>tue</code>|<code>wed</code>|<code>thu</code>|<code>fri</code>|<code>sat</code>|<code>sun</code>.</p> <p>For example, <code>sun:09:32-sun:10:02</code>.</p>',
    ),
  ),
  'ReadReplicaIdentifiers?': type(StringListSchema).and(
    type('unknown').describe(
      'The identifiers of the read replicas that are associated with this DB cluster.',
    ),
  ),
  'VpcSecurityGroups?': type(AwsRdsDbInstanceVpcSecurityGroupsSchema).and(
    type('unknown').describe('A list of VPC security groups that the DB cluster belongs to.'),
  ),
  'HostedZoneId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'Specifies the identifier that Amazon Route 53 assigns when you create a hosted zone.',
    ),
  ),
  'StorageEncrypted?': type(BooleanSchema).and(
    type('unknown').describe('Whether the DB cluster is encrypted.'),
  ),
  'KmsKeyId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The ARN of the KMS master key that is used to encrypt the database instances in the DB cluster.',
    ),
  ),
  'DbClusterResourceId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The identifier of the DB cluster. The identifier must be unique within each Amazon Web Services Region and is immutable.',
    ),
  ),
  'AssociatedRoles?': type(AwsRdsDbClusterAssociatedRolesSchema).and(
    type('unknown').describe('A list of the IAM roles that are associated with the DB cluster.'),
  ),
  'ClusterCreateTime?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>Indicates when the DB cluster was created, in Universal Coordinated Time (UTC).</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
  'EnabledCloudWatchLogsExports?': type(StringListSchema).and(
    type('unknown').describe(
      'A list of log types that this DB cluster is configured to export to CloudWatch Logs.',
    ),
  ),
  'EngineMode?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The database engine mode of the DB cluster.Valid values are as follows:</p> <ul> <li> <p> <code>global</code> </p> </li> <li> <p> <code>multimaster</code> </p> </li> <li> <p> <code>parallelquery</code> </p> </li> <li> <p> <code>provisioned</code> </p> </li> <li> <p> <code>serverless</code> </p> </li> </ul>',
    ),
  ),
  'DeletionProtection?': type(BooleanSchema).and(
    type('unknown').describe('Whether the DB cluster has deletion protection enabled.'),
  ),
  'HttpEndpointEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether the HTTP endpoint for an Aurora Serverless DB cluster is enabled.',
    ),
  ),
  'ActivityStreamStatus?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The status of the database activity stream. Valid values are as follows:</p> <ul> <li> <p> <code>started</code> </p> </li> <li> <p> <code>starting</code> </p> </li> <li> <p> <code>stopped</code> </p> </li> <li> <p> <code>stopping</code> </p> </li> </ul>',
    ),
  ),
  'CopyTagsToSnapshot?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether tags are copied from the DB cluster to snapshots of the DB cluster.',
    ),
  ),
  'CrossAccountClone?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether the DB cluster is a clone of a DB cluster owned by a different Amazon Web Services account.',
    ),
  ),
  'DomainMemberships?': type(AwsRdsDbDomainMembershipsSchema).and(
    type('unknown').describe(
      'The Active Directory domain membership records that are associated with the DB cluster.',
    ),
  ),
  'DbClusterParameterGroup?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the DB cluster parameter group for the DB cluster.'),
  ),
  'DbSubnetGroup?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The subnet group that is associated with the DB cluster, including the name, description, and subnets in the subnet group.',
    ),
  ),
  'DbClusterOptionGroupMemberships?': type(AwsRdsDbClusterOptionGroupMembershipsSchema).and(
    type('unknown').describe('The list of option group memberships for this DB cluster.'),
  ),
  'DbClusterIdentifier?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The DB cluster identifier that the user assigned to the cluster. This identifier is the unique key that identifies a DB cluster.',
    ),
  ),
  'DbClusterMembers?': type(AwsRdsDbClusterMembersSchema).and(
    type('unknown').describe('The list of instances that make up the DB cluster.'),
  ),
  'IamDatabaseAuthenticationEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether the mapping of IAM accounts to database accounts is enabled.',
    ),
  ),
}).describe('Information about an Amazon RDS DB cluster.')

export type AwsRdsDbClusterDetails = typeof AwsRdsDbClusterDetailsSchema.infer

export const AwsEcsClusterClusterSettingsDetailsSchema = type({
  'Name?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The name of the setting. The valid value is <code>containerInsights</code>.',
    ),
  ),
  'Value?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The value of the setting. Valid values are <code>disabled</code> or <code>enabled</code>.',
    ),
  ),
}).describe('Indicates whether to enable CloudWatch Container Insights for the ECS cluster.')

export type AwsEcsClusterClusterSettingsDetails =
  typeof AwsEcsClusterClusterSettingsDetailsSchema.infer

export const AwsEcsClusterClusterSettingsListSchema = type(
  AwsEcsClusterClusterSettingsDetailsSchema,
).array()

export type AwsEcsClusterClusterSettingsList = typeof AwsEcsClusterClusterSettingsListSchema.infer

export const AwsEcsClusterConfigurationExecuteCommandConfigurationLogConfigurationDetailsSchema =
  type({
    'CloudWatchEncryptionEnabled?': type(BooleanSchema).and(
      type('unknown').describe('Whether to enable encryption on the CloudWatch logs.'),
    ),
    'CloudWatchLogGroupName?': type(NonEmptyStringSchema).and(
      type('unknown').describe('The name of the CloudWatch log group to send the logs to.'),
    ),
    'S3BucketName?': type(NonEmptyStringSchema).and(
      type('unknown').describe('The name of the S3 bucket to send logs to.'),
    ),
    'S3EncryptionEnabled?': type(BooleanSchema).and(
      type('unknown').describe('Whether to encrypt the logs that are sent to the S3 bucket.'),
    ),
    'S3KeyPrefix?': type(NonEmptyStringSchema).and(
      type('unknown').describe('Identifies the folder in the S3 bucket to send the logs to.'),
    ),
  }).describe('The log configuration for the results of the run command actions.')

export type AwsEcsClusterConfigurationExecuteCommandConfigurationLogConfigurationDetails =
  typeof AwsEcsClusterConfigurationExecuteCommandConfigurationLogConfigurationDetailsSchema.infer

export const AwsEcsClusterConfigurationExecuteCommandConfigurationDetailsSchema = type({
  'KmsKeyId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The identifier of the KMS key that is used to encrypt the data between the local client and the container.',
    ),
  ),
  'LogConfiguration?': type(
    AwsEcsClusterConfigurationExecuteCommandConfigurationLogConfigurationDetailsSchema,
  ).and(
    type('unknown').describe(
      'The log configuration for the results of the run command actions. Required if <code>Logging</code> is <code>NONE</code>.',
    ),
  ),
  'Logging?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The log setting to use for redirecting logs for run command results.',
    ),
  ),
}).describe('Contains the run command configuration for the cluster.')

export type AwsEcsClusterConfigurationExecuteCommandConfigurationDetails =
  typeof AwsEcsClusterConfigurationExecuteCommandConfigurationDetailsSchema.infer

export const AwsEcsClusterConfigurationDetailsSchema = type({
  'ExecuteCommandConfiguration?': type(
    AwsEcsClusterConfigurationExecuteCommandConfigurationDetailsSchema,
  ).and(type('unknown').describe('Contains the run command configuration for the cluster.')),
}).describe('The run command configuration for the cluster.')

export type AwsEcsClusterConfigurationDetails = typeof AwsEcsClusterConfigurationDetailsSchema.infer

export const AwsEcsClusterDefaultCapacityProviderStrategyDetailsSchema = type({
  'Base?': type(IntegerSchema).and(
    type('unknown').describe(
      'The minimum number of tasks to run on the specified capacity provider.',
    ),
  ),
  'CapacityProvider?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the capacity provider.'),
  ),
  'Weight?': type(IntegerSchema).and(
    type('unknown').describe(
      'The relative percentage of the total number of tasks launched that should use the capacity provider.',
    ),
  ),
}).describe(
  'The default capacity provider strategy for the cluster. The default capacity provider strategy is used when services or tasks are run without a specified launch type or capacity provider strategy.',
)

export type AwsEcsClusterDefaultCapacityProviderStrategyDetails =
  typeof AwsEcsClusterDefaultCapacityProviderStrategyDetailsSchema.infer

export const AwsEcsClusterDefaultCapacityProviderStrategyListSchema = type(
  AwsEcsClusterDefaultCapacityProviderStrategyDetailsSchema,
).array()

export type AwsEcsClusterDefaultCapacityProviderStrategyList =
  typeof AwsEcsClusterDefaultCapacityProviderStrategyListSchema.infer

export const AwsEcsClusterDetailsSchema = type({
  'ClusterArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) that identifies the cluster. '),
  ),
  'ActiveServicesCount?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of services that are running on the cluster in an <code>ACTIVE</code> state. You can view these services with the Amazon ECS <a href="https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_ListServices.html"> <code>ListServices</code> </a> API operation. ',
    ),
  ),
  'CapacityProviders?': type(NonEmptyStringListSchema).and(
    type('unknown').describe(
      'The short name of one or more capacity providers to associate with the cluster.',
    ),
  ),
  'ClusterSettings?': type(AwsEcsClusterClusterSettingsListSchema).and(
    type('unknown').describe(
      'The setting to use to create the cluster. Specifically used to configure whether to enable CloudWatch Container Insights for the cluster.',
    ),
  ),
  'Configuration?': type(AwsEcsClusterConfigurationDetailsSchema).and(
    type('unknown').describe('The run command configuration for the cluster.'),
  ),
  'DefaultCapacityProviderStrategy?': type(
    AwsEcsClusterDefaultCapacityProviderStrategyListSchema,
  ).and(
    type('unknown').describe(
      'The default capacity provider strategy for the cluster. The default capacity provider strategy is used when services or tasks are run without a specified launch type or capacity provider strategy.',
    ),
  ),
  'ClusterName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('A name that you use to identify your cluster. '),
  ),
  'RegisteredContainerInstancesCount?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of container instances registered into the cluster. This includes container instances in both <code>ACTIVE</code> and <code>DRAINING</code> status. ',
    ),
  ),
  'RunningTasksCount?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of tasks in the cluster that are in the <code>RUNNING</code> state. ',
    ),
  ),
  'Status?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The status of the cluster. '),
  ),
}).describe('Provides details about an Amazon ECS cluster.')

export type AwsEcsClusterDetails = typeof AwsEcsClusterDetailsSchema.infer

export const AwsMountPointSchema = type({
  'SourceVolume?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The name of the volume to mount. Must be a volume name referenced in the <code>name</code> parameter of task definition <code>volume</code>. ',
    ),
  ),
  'ContainerPath?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The path on the container to mount the host volume at. '),
  ),
}).describe("Details for a volume mount point that's used in a container definition. ")

export type AwsMountPoint = typeof AwsMountPointSchema.infer

export const AwsMountPointListSchema = type(AwsMountPointSchema).array()

export type AwsMountPointList = typeof AwsMountPointListSchema.infer

export const AwsEcsContainerDetailsSchema = type({
  'Name?': type(NonEmptyStringSchema).and(type('unknown').describe('The name of the container. ')),
  'Image?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The image used for the container. '),
  ),
  'MountPoints?': type(AwsMountPointListSchema).and(
    type('unknown').describe('The mount points for data volumes in your container. '),
  ),
  'Privileged?': type(BooleanSchema).and(
    type('unknown').describe(
      'When this parameter is true, the container is given elevated privileges on the host container instance (similar to the root user). ',
    ),
  ),
}).describe('Provides information about an Amazon ECS container. ')

export type AwsEcsContainerDetails = typeof AwsEcsContainerDetailsSchema.infer

export const AwsEcsTaskDefinitionContainerDefinitionsDependsOnDetailsSchema = type({
  'Condition?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The dependency condition of the dependent container. Indicates the required status of the dependent container before the current container can start. Valid values are as follows:</p> <ul> <li> <p> <code>COMPLETE</code> </p> </li> <li> <p> <code>HEALTHY</code> </p> </li> <li> <p> <code>SUCCESS</code> </p> </li> <li> <p> <code>START</code> </p> </li> </ul>',
    ),
  ),
  'ContainerName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the dependent container.'),
  ),
}).describe('A dependency that is defined for container startup and shutdown.')

export type AwsEcsTaskDefinitionContainerDefinitionsDependsOnDetails =
  typeof AwsEcsTaskDefinitionContainerDefinitionsDependsOnDetailsSchema.infer

export const AwsEcsTaskDefinitionContainerDefinitionsDependsOnListSchema = type(
  AwsEcsTaskDefinitionContainerDefinitionsDependsOnDetailsSchema,
).array()

export type AwsEcsTaskDefinitionContainerDefinitionsDependsOnList =
  typeof AwsEcsTaskDefinitionContainerDefinitionsDependsOnListSchema.infer

export const AwsEcsTaskDefinitionContainerDefinitionsEnvironmentDetailsSchema = type({
  'Name?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the environment variable.'),
  ),
  'Value?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The value of the environment variable.'),
  ),
}).describe('An environment variable to pass to the container.')

export type AwsEcsTaskDefinitionContainerDefinitionsEnvironmentDetails =
  typeof AwsEcsTaskDefinitionContainerDefinitionsEnvironmentDetailsSchema.infer

export const AwsEcsTaskDefinitionContainerDefinitionsEnvironmentListSchema = type(
  AwsEcsTaskDefinitionContainerDefinitionsEnvironmentDetailsSchema,
).array()

export type AwsEcsTaskDefinitionContainerDefinitionsEnvironmentList =
  typeof AwsEcsTaskDefinitionContainerDefinitionsEnvironmentListSchema.infer

export const AwsEcsTaskDefinitionContainerDefinitionsEnvironmentFilesDetailsSchema = type({
  'Type?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The type of environment file. The valid value is <code>s3</code>.'),
  ),
  'Value?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The ARN of the S3 object that contains the environment variable file.',
    ),
  ),
}).describe('A file that contain environment variables to pass to a container.')

export type AwsEcsTaskDefinitionContainerDefinitionsEnvironmentFilesDetails =
  typeof AwsEcsTaskDefinitionContainerDefinitionsEnvironmentFilesDetailsSchema.infer

export const AwsEcsTaskDefinitionContainerDefinitionsEnvironmentFilesListSchema = type(
  AwsEcsTaskDefinitionContainerDefinitionsEnvironmentFilesDetailsSchema,
).array()

export type AwsEcsTaskDefinitionContainerDefinitionsEnvironmentFilesList =
  typeof AwsEcsTaskDefinitionContainerDefinitionsEnvironmentFilesListSchema.infer

export const AwsEcsTaskDefinitionContainerDefinitionsExtraHostsDetailsSchema = type({
  'Hostname?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The hostname to use in the <b>/etc/hosts</b> entry.'),
  ),
  'IpAddress?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The IP address to use in the <b>/etc/hosts</b> entry.'),
  ),
}).describe(
  'A hostname and IP address mapping to append to the <b>/etc/hosts</b> file on the container.',
)

export type AwsEcsTaskDefinitionContainerDefinitionsExtraHostsDetails =
  typeof AwsEcsTaskDefinitionContainerDefinitionsExtraHostsDetailsSchema.infer

export const AwsEcsTaskDefinitionContainerDefinitionsExtraHostsListSchema = type(
  AwsEcsTaskDefinitionContainerDefinitionsExtraHostsDetailsSchema,
).array()

export type AwsEcsTaskDefinitionContainerDefinitionsExtraHostsList =
  typeof AwsEcsTaskDefinitionContainerDefinitionsExtraHostsListSchema.infer

export const AwsEcsTaskDefinitionContainerDefinitionsFirelensConfigurationDetailsSchema = type({
  'Options?': type(FieldMapSchema).and(
    type('unknown').describe(
      '<p>The options to use to configure the log router.</p> <p>The valid option keys are as follows:</p> <ul> <li> <p> <code>enable-ecs-log-metadata</code>. The value can be <code>true</code> or <code>false</code>.</p> </li> <li> <p> <code>config-file-type</code>. The value can be <code>s3</code> or <code>file</code>.</p> </li> <li> <p> <code>config-file-value</code>. The value is either an S3 ARN or a file path.</p> </li> </ul>',
    ),
  ),
  'Type?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The log router to use. Valid values are <code>fluentbit</code> or <code>fluentd</code>.',
    ),
  ),
}).describe(
  'The FireLens configuration for the container. The configuration specifies and configures a log router for container logs.',
)

export type AwsEcsTaskDefinitionContainerDefinitionsFirelensConfigurationDetails =
  typeof AwsEcsTaskDefinitionContainerDefinitionsFirelensConfigurationDetailsSchema.infer

export const AwsEcsTaskDefinitionContainerDefinitionsHealthCheckDetailsSchema = type({
  'Command?': type(NonEmptyStringListSchema).and(
    type('unknown').describe(
      'The command that the container runs to determine whether it is healthy.',
    ),
  ),
  'Interval?': type(IntegerSchema).and(
    type('unknown').describe(
      'The time period in seconds between each health check execution. The default value is 30 seconds.',
    ),
  ),
  'Retries?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of times to retry a failed health check before the container is considered unhealthy. The default value is 3.',
    ),
  ),
  'StartPeriod?': type(IntegerSchema).and(
    type('unknown').describe(
      'The optional grace period in seconds that allows containers time to bootstrap before failed health checks count towards the maximum number of retries.',
    ),
  ),
  'Timeout?': type(IntegerSchema).and(
    type('unknown').describe(
      'The time period in seconds to wait for a health check to succeed before it is considered a failure. The default value is 5.',
    ),
  ),
}).describe(
  'The container health check command and associated configuration parameters for the container.',
)

export type AwsEcsTaskDefinitionContainerDefinitionsHealthCheckDetails =
  typeof AwsEcsTaskDefinitionContainerDefinitionsHealthCheckDetailsSchema.infer

export const AwsEcsTaskDefinitionContainerDefinitionsLinuxParametersCapabilitiesDetailsSchema =
  type({
    'Add?': type(NonEmptyStringListSchema).and(
      type('unknown').describe(
        '<p>The Linux capabilities for the container that are added to the default configuration provided by Docker. Valid values are as follows:</p> <p>Valid values: <code>"ALL"</code> | <code>"AUDIT_CONTROL"</code> |<code> "AUDIT_WRITE"</code> | <code>"BLOCK_SUSPEND"</code> | <code>"CHOWN"</code> | <code>"DAC_OVERRIDE"</code> | <code>"DAC_READ_SEARCH"</code> | <code>"FOWNER"</code> | <code>"FSETID"</code> | <code>"IPC_LOCK"</code> | <code>"IPC_OWNER"</code> | <code>"KILL"</code> | <code>"LEASE"</code> | <code>"LINUX_IMMUTABLE"</code> | <code>"MAC_ADMIN"</code> |<code> "MAC_OVERRIDE"</code> | <code>"MKNOD"</code> | <code>"NET_ADMIN"</code> | <code>"NET_BIND_SERVICE"</code> | <code>"NET_BROADCAST"</code> | <code>"NET_RAW"</code> | <code>"SETFCAP"</code> | <code>"SETGID"</code> | <code>"SETPCAP"</code> | <code>"SETUID"</code> | <code>"SYS_ADMIN"</code> | <code>"SYS_BOOT"</code> | <code>"SYS_CHROOT"</code> | <code>"SYS_MODULE"</code> | <code>"SYS_NICE"</code> | <code>"SYS_PACCT"</code> | <code>"SYS_PTRACE"</code> | <code>"SYS_RAWIO"</code> | <code>"SYS_RESOURCE"</code> | <code>"SYS_TIME"</code> | <code>"SYS_TTY_CONFIG"</code> | <code>"SYSLOG"</code> | <code>"WAKE_ALARM"</code> </p>',
      ),
    ),
    'Drop?': type(NonEmptyStringListSchema).and(
      type('unknown').describe(
        '<p>The Linux capabilities for the container that are dropped from the default configuration provided by Docker.</p> <p>Valid values: <code>"ALL"</code> | <code>"AUDIT_CONTROL"</code> |<code> "AUDIT_WRITE"</code> | <code>"BLOCK_SUSPEND"</code> | <code>"CHOWN"</code> | <code>"DAC_OVERRIDE"</code> | <code>"DAC_READ_SEARCH"</code> | <code>"FOWNER"</code> | <code>"FSETID"</code> | <code>"IPC_LOCK"</code> | <code>"IPC_OWNER"</code> | <code>"KILL"</code> | <code>"LEASE"</code> | <code>"LINUX_IMMUTABLE"</code> | <code>"MAC_ADMIN"</code> |<code> "MAC_OVERRIDE"</code> | <code>"MKNOD"</code> | <code>"NET_ADMIN"</code> | <code>"NET_BIND_SERVICE"</code> | <code>"NET_BROADCAST"</code> | <code>"NET_RAW"</code> | <code>"SETFCAP"</code> | <code>"SETGID"</code> | <code>"SETPCAP"</code> | <code>"SETUID"</code> | <code>"SYS_ADMIN"</code> | <code>"SYS_BOOT"</code> | <code>"SYS_CHROOT"</code> | <code>"SYS_MODULE"</code> | <code>"SYS_NICE"</code> | <code>"SYS_PACCT"</code> | <code>"SYS_PTRACE"</code> | <code>"SYS_RAWIO"</code> | <code>"SYS_RESOURCE"</code> | <code>"SYS_TIME"</code> | <code>"SYS_TTY_CONFIG"</code> | <code>"SYSLOG"</code> | <code>"WAKE_ALARM"</code> </p>',
      ),
    ),
  }).describe(
    'The Linux capabilities for the container that are added to or dropped from the default configuration provided by Docker.',
  )

export type AwsEcsTaskDefinitionContainerDefinitionsLinuxParametersCapabilitiesDetails =
  typeof AwsEcsTaskDefinitionContainerDefinitionsLinuxParametersCapabilitiesDetailsSchema.infer

export const AwsEcsTaskDefinitionContainerDefinitionsLinuxParametersDevicesDetailsSchema = type({
  'ContainerPath?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The path inside the container at which to expose the host device.'),
  ),
  'HostPath?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The path for the device on the host container instance.'),
  ),
  'Permissions?': type(NonEmptyStringListSchema).and(
    type('unknown').describe(
      'The explicit permissions to provide to the container for the device. By default, the container has permissions for read, write, and <code>mknod</code> for the device.',
    ),
  ),
}).describe('A host device to expose to the container.')

export type AwsEcsTaskDefinitionContainerDefinitionsLinuxParametersDevicesDetails =
  typeof AwsEcsTaskDefinitionContainerDefinitionsLinuxParametersDevicesDetailsSchema.infer

export const AwsEcsTaskDefinitionContainerDefinitionsLinuxParametersDevicesListSchema = type(
  AwsEcsTaskDefinitionContainerDefinitionsLinuxParametersDevicesDetailsSchema,
).array()

export type AwsEcsTaskDefinitionContainerDefinitionsLinuxParametersDevicesList =
  typeof AwsEcsTaskDefinitionContainerDefinitionsLinuxParametersDevicesListSchema.infer

export const AwsEcsTaskDefinitionContainerDefinitionsLinuxParametersTmpfsDetailsSchema = type({
  'ContainerPath?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The absolute file path where the tmpfs volume is to be mounted.'),
  ),
  'MountOptions?': type(NonEmptyStringListSchema).and(
    type('unknown').describe(
      '<p>The list of tmpfs volume mount options.</p> <p>Valid values: <code>"defaults"</code> | <code>"ro"</code> | <code>"rw"</code> | <code>"suid"</code> | <code>"nosuid"</code> | <code>"dev"</code> | <code>"nodev"</code> |<code> "exec"</code> | <code>"noexec"</code> | <code>"sync"</code> | <code>"async"</code> | <code>"dirsync"</code> | <code>"remount"</code> | <code>"mand"</code> | <code>"nomand"</code> | <code>"atime"</code> | <code>"noatime"</code> | <code>"diratime"</code> | <code>"nodiratime"</code> | <code>"bind"</code> | <code>"rbind"</code> | <code>"unbindable"</code> | <code>"runbindable"</code> | <code>"private"</code> | <code>"rprivate"</code> | <code>"shared"</code> | <code>"rshared"</code> | <code>"slave"</code> | <code>"rslave"</code> | <code>"relatime"</code> | <code>"norelatime"</code> | <code>"strictatime"</code> | <code>"nostrictatime"</code> |<code> "mode"</code> | <code>"uid"</code> | <code>"gid"</code> | <code>"nr_inodes"</code> |<code> "nr_blocks"</code> | <code>"mpol"</code> </p>',
    ),
  ),
  'Size?': type(IntegerSchema).and(
    type('unknown').describe('The maximum size (in MiB) of the tmpfs volume.'),
  ),
}).describe('The container path, mount options, and size (in MiB) of a tmpfs mount.')

export type AwsEcsTaskDefinitionContainerDefinitionsLinuxParametersTmpfsDetails =
  typeof AwsEcsTaskDefinitionContainerDefinitionsLinuxParametersTmpfsDetailsSchema.infer

export const AwsEcsTaskDefinitionContainerDefinitionsLinuxParametersTmpfsListSchema = type(
  AwsEcsTaskDefinitionContainerDefinitionsLinuxParametersTmpfsDetailsSchema,
).array()

export type AwsEcsTaskDefinitionContainerDefinitionsLinuxParametersTmpfsList =
  typeof AwsEcsTaskDefinitionContainerDefinitionsLinuxParametersTmpfsListSchema.infer

export const AwsEcsTaskDefinitionContainerDefinitionsLinuxParametersDetailsSchema = type({
  'Capabilities?': type(
    AwsEcsTaskDefinitionContainerDefinitionsLinuxParametersCapabilitiesDetailsSchema,
  ).and(
    type('unknown').describe(
      'The Linux capabilities for the container that are added to or dropped from the default configuration provided by Docker.',
    ),
  ),
  'Devices?': type(AwsEcsTaskDefinitionContainerDefinitionsLinuxParametersDevicesListSchema).and(
    type('unknown').describe('The host devices to expose to the container.'),
  ),
  'InitProcessEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether to run an <code>init</code> process inside the container that forwards signals and reaps processes. ',
    ),
  ),
  'MaxSwap?': type(IntegerSchema).and(
    type('unknown').describe('The total amount of swap memory (in MiB) that a container can use.'),
  ),
  'SharedMemorySize?': type(IntegerSchema).and(
    type('unknown').describe('The value for the size (in MiB) of the <b>/dev/shm</b> volume.'),
  ),
  'Swappiness?': type(IntegerSchema).and(
    type('unknown').describe(
      "Configures the container's memory swappiness behavior. Determines how aggressively pages are swapped. The higher the value, the more aggressive the swappiness. The default is 60.",
    ),
  ),
  'Tmpfs?': type(AwsEcsTaskDefinitionContainerDefinitionsLinuxParametersTmpfsListSchema).and(
    type('unknown').describe(
      'The container path, mount options, and size (in MiB) of the tmpfs mount.',
    ),
  ),
}).describe(
  '&gt;Linux-specific modifications that are applied to the container, such as Linux kernel capabilities.',
)

export type AwsEcsTaskDefinitionContainerDefinitionsLinuxParametersDetails =
  typeof AwsEcsTaskDefinitionContainerDefinitionsLinuxParametersDetailsSchema.infer

export const AwsEcsTaskDefinitionContainerDefinitionsLogConfigurationSecretOptionsDetailsSchema =
  type({
    'Name?': type(NonEmptyStringSchema).and(type('unknown').describe('The name of the secret.')),
    'ValueFrom?': type(NonEmptyStringSchema).and(
      type('unknown').describe(
        '<p>The secret to expose to the container.</p> <p>The value is either the full ARN of the Secrets Manager secret or the full ARN of the parameter in the Systems Manager Parameter Store.</p>',
      ),
    ),
  }).describe('A secret to pass to the log configuration.')

export type AwsEcsTaskDefinitionContainerDefinitionsLogConfigurationSecretOptionsDetails =
  typeof AwsEcsTaskDefinitionContainerDefinitionsLogConfigurationSecretOptionsDetailsSchema.infer

export const AwsEcsTaskDefinitionContainerDefinitionsLogConfigurationSecretOptionsListSchema = type(
  AwsEcsTaskDefinitionContainerDefinitionsLogConfigurationSecretOptionsDetailsSchema,
).array()

export type AwsEcsTaskDefinitionContainerDefinitionsLogConfigurationSecretOptionsList =
  typeof AwsEcsTaskDefinitionContainerDefinitionsLogConfigurationSecretOptionsListSchema.infer

export const AwsEcsTaskDefinitionContainerDefinitionsLogConfigurationDetailsSchema = type({
  'LogDriver?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The log driver to use for the container.</p> <p>Valid values on Fargate are as follows:</p> <ul> <li> <p> <code>awsfirelens</code> </p> </li> <li> <p> <code>awslogs</code> </p> </li> <li> <p> <code>splunk</code> </p> </li> </ul> <p>Valid values on Amazon EC2 are as follows:</p> <ul> <li> <p> <code>awsfirelens</code> </p> </li> <li> <p> <code>awslogs</code> </p> </li> <li> <p> <code>fluentd</code> </p> </li> <li> <p> <code>gelf</code> </p> </li> <li> <p> <code>journald</code> </p> </li> <li> <p> <code>json-file</code> </p> </li> <li> <p> <code>logentries</code> </p> </li> <li> <p> <code>splunk</code> </p> </li> <li> <p> <code>syslog</code> </p> </li> </ul>',
    ),
  ),
  'Options?': type(FieldMapSchema).and(
    type('unknown').describe(
      'The configuration options to send to the log driver. Requires version 1.19 of the Docker Remote API or greater on your container instance.',
    ),
  ),
  'SecretOptions?': type(
    AwsEcsTaskDefinitionContainerDefinitionsLogConfigurationSecretOptionsListSchema,
  ).and(type('unknown').describe('The secrets to pass to the log configuration.')),
}).describe('The log configuration specification for the container.')

export type AwsEcsTaskDefinitionContainerDefinitionsLogConfigurationDetails =
  typeof AwsEcsTaskDefinitionContainerDefinitionsLogConfigurationDetailsSchema.infer

export const AwsEcsTaskDefinitionContainerDefinitionsMountPointsDetailsSchema = type({
  'ContainerPath?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The path on the container to mount the host volume at.'),
  ),
  'ReadOnly?': type(BooleanSchema).and(
    type('unknown').describe('Whether the container has read-only access to the volume.'),
  ),
  'SourceVolume?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The name of the volume to mount. Must match the name of a volume listed in <code>VolumeDetails</code> for the task definition.',
    ),
  ),
}).describe('A mount point for the data volumes in the container.')

export type AwsEcsTaskDefinitionContainerDefinitionsMountPointsDetails =
  typeof AwsEcsTaskDefinitionContainerDefinitionsMountPointsDetailsSchema.infer

export const AwsEcsTaskDefinitionContainerDefinitionsMountPointsListSchema = type(
  AwsEcsTaskDefinitionContainerDefinitionsMountPointsDetailsSchema,
).array()

export type AwsEcsTaskDefinitionContainerDefinitionsMountPointsList =
  typeof AwsEcsTaskDefinitionContainerDefinitionsMountPointsListSchema.infer

export const AwsEcsTaskDefinitionContainerDefinitionsPortMappingsDetailsSchema = type({
  'ContainerPort?': type(IntegerSchema).and(
    type('unknown').describe(
      'The port number on the container that is bound to the user-specified or automatically assigned host port.',
    ),
  ),
  'HostPort?': type(IntegerSchema).and(
    type('unknown').describe(
      'The port number on the container instance to reserve for the container.',
    ),
  ),
  'Protocol?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The protocol used for the port mapping. The default is <code>tcp</code>.',
    ),
  ),
}).describe('A port mapping for the container.')

export type AwsEcsTaskDefinitionContainerDefinitionsPortMappingsDetails =
  typeof AwsEcsTaskDefinitionContainerDefinitionsPortMappingsDetailsSchema.infer

export const AwsEcsTaskDefinitionContainerDefinitionsPortMappingsListSchema = type(
  AwsEcsTaskDefinitionContainerDefinitionsPortMappingsDetailsSchema,
).array()

export type AwsEcsTaskDefinitionContainerDefinitionsPortMappingsList =
  typeof AwsEcsTaskDefinitionContainerDefinitionsPortMappingsListSchema.infer

export const AwsEcsTaskDefinitionContainerDefinitionsRepositoryCredentialsDetailsSchema = type({
  'CredentialsParameter?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The ARN of the secret that contains the private repository credentials.',
    ),
  ),
}).describe('The private repository authentication credentials to use.')

export type AwsEcsTaskDefinitionContainerDefinitionsRepositoryCredentialsDetails =
  typeof AwsEcsTaskDefinitionContainerDefinitionsRepositoryCredentialsDetailsSchema.infer

export const AwsEcsTaskDefinitionContainerDefinitionsResourceRequirementsDetailsSchema = type({
  'Type?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The type of resource to assign to a container. Valid values are <code>GPU</code> or <code>InferenceAccelerator</code>.',
    ),
  ),
  'Value?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The value for the specified resource type.</p> <p>For <code>GPU</code>, the value is the number of physical GPUs the Amazon ECS container agent reserves for the container.</p> <p>For <code>InferenceAccelerator</code>, the value should match the <code>DeviceName</code> attribute of an entry in <code>InferenceAccelerators</code>.</p>',
    ),
  ),
}).describe('A resource to assign to a container.')

export type AwsEcsTaskDefinitionContainerDefinitionsResourceRequirementsDetails =
  typeof AwsEcsTaskDefinitionContainerDefinitionsResourceRequirementsDetailsSchema.infer

export const AwsEcsTaskDefinitionContainerDefinitionsResourceRequirementsListSchema = type(
  AwsEcsTaskDefinitionContainerDefinitionsResourceRequirementsDetailsSchema,
).array()

export type AwsEcsTaskDefinitionContainerDefinitionsResourceRequirementsList =
  typeof AwsEcsTaskDefinitionContainerDefinitionsResourceRequirementsListSchema.infer

export const AwsEcsTaskDefinitionContainerDefinitionsSecretsDetailsSchema = type({
  'Name?': type(NonEmptyStringSchema).and(type('unknown').describe('The name of the secret.')),
  'ValueFrom?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The secret to expose to the container. The value is either the full ARN of the Secrets Manager secret or the full ARN of the parameter in the Systems Manager Parameter Store.',
    ),
  ),
}).describe('A secret to pass to the container.')

export type AwsEcsTaskDefinitionContainerDefinitionsSecretsDetails =
  typeof AwsEcsTaskDefinitionContainerDefinitionsSecretsDetailsSchema.infer

export const AwsEcsTaskDefinitionContainerDefinitionsSecretsListSchema = type(
  AwsEcsTaskDefinitionContainerDefinitionsSecretsDetailsSchema,
).array()

export type AwsEcsTaskDefinitionContainerDefinitionsSecretsList =
  typeof AwsEcsTaskDefinitionContainerDefinitionsSecretsListSchema.infer

export const AwsEcsTaskDefinitionContainerDefinitionsSystemControlsDetailsSchema = type({
  'Namespace?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The namespaced kernel parameter for which to set a value.'),
  ),
  'Value?': type(NonEmptyStringSchema).and(type('unknown').describe('The value of the parameter.')),
}).describe('A namespaced kernel parameter to set in the container.')

export type AwsEcsTaskDefinitionContainerDefinitionsSystemControlsDetails =
  typeof AwsEcsTaskDefinitionContainerDefinitionsSystemControlsDetailsSchema.infer

export const AwsEcsTaskDefinitionContainerDefinitionsSystemControlsListSchema = type(
  AwsEcsTaskDefinitionContainerDefinitionsSystemControlsDetailsSchema,
).array()

export type AwsEcsTaskDefinitionContainerDefinitionsSystemControlsList =
  typeof AwsEcsTaskDefinitionContainerDefinitionsSystemControlsListSchema.infer

export const AwsEcsTaskDefinitionContainerDefinitionsUlimitsDetailsSchema = type({
  'HardLimit?': type(IntegerSchema).and(
    type('unknown').describe('The hard limit for the ulimit type.'),
  ),
  'Name?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The type of the ulimit. Valid values are as follows:</p> <ul> <li> <p> <code>core</code> </p> </li> <li> <p> <code>cpu</code> </p> </li> <li> <p> <code>data</code> </p> </li> <li> <p> <code>fsize</code> </p> </li> <li> <p> <code>locks</code> </p> </li> <li> <p> <code>memlock</code> </p> </li> <li> <p> <code>msgqueue</code> </p> </li> <li> <p> <code>nice</code> </p> </li> <li> <p> <code>nofile</code> </p> </li> <li> <p> <code>nproc</code> </p> </li> <li> <p> <code>rss</code> </p> </li> <li> <p> <code>rtprio</code> </p> </li> <li> <p> <code>rttime</code> </p> </li> <li> <p> <code>sigpending</code> </p> </li> <li> <p> <code>stack</code> </p> </li> </ul>',
    ),
  ),
  'SoftLimit?': type(IntegerSchema).and(
    type('unknown').describe('The soft limit for the ulimit type.'),
  ),
}).describe('A ulimit to set in the container.')

export type AwsEcsTaskDefinitionContainerDefinitionsUlimitsDetails =
  typeof AwsEcsTaskDefinitionContainerDefinitionsUlimitsDetailsSchema.infer

export const AwsEcsTaskDefinitionContainerDefinitionsUlimitsListSchema = type(
  AwsEcsTaskDefinitionContainerDefinitionsUlimitsDetailsSchema,
).array()

export type AwsEcsTaskDefinitionContainerDefinitionsUlimitsList =
  typeof AwsEcsTaskDefinitionContainerDefinitionsUlimitsListSchema.infer

export const AwsEcsTaskDefinitionContainerDefinitionsVolumesFromDetailsSchema = type({
  'ReadOnly?': type(BooleanSchema).and(
    type('unknown').describe('Whether the container has read-only access to the volume.'),
  ),
  'SourceContainer?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The name of another container within the same task definition from which to mount volumes.',
    ),
  ),
}).describe('A data volume to mount from another container.')

export type AwsEcsTaskDefinitionContainerDefinitionsVolumesFromDetails =
  typeof AwsEcsTaskDefinitionContainerDefinitionsVolumesFromDetailsSchema.infer

export const AwsEcsTaskDefinitionContainerDefinitionsVolumesFromListSchema = type(
  AwsEcsTaskDefinitionContainerDefinitionsVolumesFromDetailsSchema,
).array()

export type AwsEcsTaskDefinitionContainerDefinitionsVolumesFromList =
  typeof AwsEcsTaskDefinitionContainerDefinitionsVolumesFromListSchema.infer

export const AwsEcsTaskDefinitionContainerDefinitionsDetailsSchema = type({
  'Command?': type(NonEmptyStringListSchema).and(
    type('unknown').describe('The command that is passed to the container.'),
  ),
  'Cpu?': type(IntegerSchema).and(
    type('unknown').describe('The number of CPU units reserved for the container.'),
  ),
  'DependsOn?': type(AwsEcsTaskDefinitionContainerDefinitionsDependsOnListSchema).and(
    type('unknown').describe(
      'The dependencies that are defined for container startup and shutdown.',
    ),
  ),
  'DisableNetworking?': type(BooleanSchema).and(
    type('unknown').describe('Whether to disable networking within the container.'),
  ),
  'DnsSearchDomains?': type(NonEmptyStringListSchema).and(
    type('unknown').describe('A list of DNS search domains that are presented to the container.'),
  ),
  'DnsServers?': type(NonEmptyStringListSchema).and(
    type('unknown').describe('A list of DNS servers that are presented to the container.'),
  ),
  'DockerLabels?': type(FieldMapSchema).and(
    type('unknown').describe('A key-value map of labels to add to the container.'),
  ),
  'DockerSecurityOptions?': type(NonEmptyStringListSchema).and(
    type('unknown').describe(
      'A list of strings to provide custom labels for SELinux and AppArmor multi-level security systems.',
    ),
  ),
  'EntryPoint?': type(NonEmptyStringListSchema).and(
    type('unknown').describe('The entry point that is passed to the container.'),
  ),
  'Environment?': type(AwsEcsTaskDefinitionContainerDefinitionsEnvironmentListSchema).and(
    type('unknown').describe('The environment variables to pass to a container.'),
  ),
  'EnvironmentFiles?': type(AwsEcsTaskDefinitionContainerDefinitionsEnvironmentFilesListSchema).and(
    type('unknown').describe(
      'A list of files containing the environment variables to pass to a container.',
    ),
  ),
  'Essential?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether the container is essential. All tasks must have at least one essential container.',
    ),
  ),
  'ExtraHosts?': type(AwsEcsTaskDefinitionContainerDefinitionsExtraHostsListSchema).and(
    type('unknown').describe(
      'A list of hostnames and IP address mappings to append to the <b>/etc/hosts</b> file on the container.',
    ),
  ),
  'FirelensConfiguration?': type(
    AwsEcsTaskDefinitionContainerDefinitionsFirelensConfigurationDetailsSchema,
  ).and(
    type('unknown').describe(
      'The FireLens configuration for the container. Specifies and configures a log router for container logs.',
    ),
  ),
  'HealthCheck?': type(AwsEcsTaskDefinitionContainerDefinitionsHealthCheckDetailsSchema).and(
    type('unknown').describe(
      'The container health check command and associated configuration parameters for the container.',
    ),
  ),
  'Hostname?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The hostname to use for the container.'),
  ),
  'Image?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The image used to start the container.'),
  ),
  'Interactive?': type(BooleanSchema).and(
    type('unknown').describe(
      'If set to true, then containerized applications can be deployed that require <code>stdin</code> or a <code>tty</code> to be allocated.',
    ),
  ),
  'Links?': type(NonEmptyStringListSchema).and(
    type('unknown').describe(
      'A list of links for the container in the form <code> <i>container_name</i>:<i>alias</i> </code>. Allows containers to communicate with each other without the need for port mappings.',
    ),
  ),
  'LinuxParameters?': type(
    AwsEcsTaskDefinitionContainerDefinitionsLinuxParametersDetailsSchema,
  ).and(
    type('unknown').describe(
      'Linux-specific modifications that are applied to the container, such as Linux kernel capabilities.',
    ),
  ),
  'LogConfiguration?': type(
    AwsEcsTaskDefinitionContainerDefinitionsLogConfigurationDetailsSchema,
  ).and(type('unknown').describe('The log configuration specification for the container.')),
  'Memory?': type(IntegerSchema).and(
    type('unknown').describe(
      'The amount (in MiB) of memory to present to the container. If the container attempts to exceed the memory specified here, the container is shut down. The total amount of memory reserved for all containers within a task must be lower than the task memory value, if one is specified.',
    ),
  ),
  'MemoryReservation?': type(IntegerSchema).and(
    type('unknown').describe('The soft limit (in MiB) of memory to reserve for the container.'),
  ),
  'MountPoints?': type(AwsEcsTaskDefinitionContainerDefinitionsMountPointsListSchema).and(
    type('unknown').describe('The mount points for the data volumes in the container.'),
  ),
  'Name?': type(NonEmptyStringSchema).and(type('unknown').describe('The name of the container.')),
  'PortMappings?': type(AwsEcsTaskDefinitionContainerDefinitionsPortMappingsListSchema).and(
    type('unknown').describe('The list of port mappings for the container.'),
  ),
  'Privileged?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether the container is given elevated privileges on the host container instance. The elevated privileges are similar to the root user.',
    ),
  ),
  'PseudoTerminal?': type(BooleanSchema).and(
    type('unknown').describe('Whether to allocate a TTY to the container.'),
  ),
  'ReadonlyRootFilesystem?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether the container is given read-only access to its root file system.',
    ),
  ),
  'RepositoryCredentials?': type(
    AwsEcsTaskDefinitionContainerDefinitionsRepositoryCredentialsDetailsSchema,
  ).and(type('unknown').describe('The private repository authentication credentials to use.')),
  'ResourceRequirements?': type(
    AwsEcsTaskDefinitionContainerDefinitionsResourceRequirementsListSchema,
  ).and(
    type('unknown').describe(
      'The type and amount of a resource to assign to a container. The only supported resource is a GPU.',
    ),
  ),
  'Secrets?': type(AwsEcsTaskDefinitionContainerDefinitionsSecretsListSchema).and(
    type('unknown').describe('The secrets to pass to the container.'),
  ),
  'StartTimeout?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of seconds to wait before giving up on resolving dependencies for a container. ',
    ),
  ),
  'StopTimeout?': type(IntegerSchema).and(
    type('unknown').describe(
      "The number of seconds to wait before the container is stopped if it doesn't shut down normally on its own.",
    ),
  ),
  'SystemControls?': type(AwsEcsTaskDefinitionContainerDefinitionsSystemControlsListSchema).and(
    type('unknown').describe('A list of namespaced kernel parameters to set in the container.'),
  ),
  'Ulimits?': type(AwsEcsTaskDefinitionContainerDefinitionsUlimitsListSchema).and(
    type('unknown').describe('A list of ulimits to set in the container. '),
  ),
  'User?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The user to use inside the container.</p> <p>The value can use one of the following formats.</p> <ul> <li> <p> <code> <i>user</i> </code> </p> </li> <li> <p> <code> <i>user</i> </code>:<code> <i>group</i> </code> </p> </li> <li> <p> <code> <i>uid</i> </code> </p> </li> <li> <p> <code> <i>uid</i> </code>:<code> <i>gid</i> </code> </p> </li> <li> <p> <code> <i>user</i> </code>:<code> <i>gid</i> </code> </p> </li> <li> <p> <code> <i>uid</i> </code>:<code> <i>group</i> </code> </p> </li> </ul>',
    ),
  ),
  'VolumesFrom?': type(AwsEcsTaskDefinitionContainerDefinitionsVolumesFromListSchema).and(
    type('unknown').describe('Data volumes to mount from another container.'),
  ),
  'WorkingDirectory?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The working directory in which to run commands inside the container.',
    ),
  ),
}).describe('A container definition that describes a container in the task.')

export type AwsEcsTaskDefinitionContainerDefinitionsDetails =
  typeof AwsEcsTaskDefinitionContainerDefinitionsDetailsSchema.infer

export const AwsEcsTaskDefinitionContainerDefinitionsListSchema = type(
  AwsEcsTaskDefinitionContainerDefinitionsDetailsSchema,
).array()

export type AwsEcsTaskDefinitionContainerDefinitionsList =
  typeof AwsEcsTaskDefinitionContainerDefinitionsListSchema.infer

export const AwsEcsTaskDefinitionInferenceAcceleratorsDetailsSchema = type({
  'DeviceName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The Elastic Inference accelerator device name.'),
  ),
  'DeviceType?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The Elastic Inference accelerator type to use.'),
  ),
}).describe('An Elastic Inference accelerator to use for the containers in the task.')

export type AwsEcsTaskDefinitionInferenceAcceleratorsDetails =
  typeof AwsEcsTaskDefinitionInferenceAcceleratorsDetailsSchema.infer

export const AwsEcsTaskDefinitionInferenceAcceleratorsListSchema = type(
  AwsEcsTaskDefinitionInferenceAcceleratorsDetailsSchema,
).array()

export type AwsEcsTaskDefinitionInferenceAcceleratorsList =
  typeof AwsEcsTaskDefinitionInferenceAcceleratorsListSchema.infer

export const AwsEcsTaskDefinitionPlacementConstraintsDetailsSchema = type({
  'Expression?': type(NonEmptyStringSchema).and(
    type('unknown').describe('A cluster query language expression to apply to the constraint.'),
  ),
  'Type?': type(NonEmptyStringSchema).and(type('unknown').describe('The type of constraint.')),
}).describe('A placement constraint object to use for tasks.')

export type AwsEcsTaskDefinitionPlacementConstraintsDetails =
  typeof AwsEcsTaskDefinitionPlacementConstraintsDetailsSchema.infer

export const AwsEcsTaskDefinitionPlacementConstraintsListSchema = type(
  AwsEcsTaskDefinitionPlacementConstraintsDetailsSchema,
).array()

export type AwsEcsTaskDefinitionPlacementConstraintsList =
  typeof AwsEcsTaskDefinitionPlacementConstraintsListSchema.infer

export const AwsEcsTaskDefinitionProxyConfigurationProxyConfigurationPropertiesDetailsSchema = type(
  {
    'Name?': type(NonEmptyStringSchema).and(type('unknown').describe('The name of the property.')),
    'Value?': type(NonEmptyStringSchema).and(
      type('unknown').describe('The value of the property.'),
    ),
  },
).describe(
  'A network configuration parameter to provide to the Container Network Interface (CNI) plugin.',
)

export type AwsEcsTaskDefinitionProxyConfigurationProxyConfigurationPropertiesDetails =
  typeof AwsEcsTaskDefinitionProxyConfigurationProxyConfigurationPropertiesDetailsSchema.infer

export const AwsEcsTaskDefinitionProxyConfigurationProxyConfigurationPropertiesListSchema = type(
  AwsEcsTaskDefinitionProxyConfigurationProxyConfigurationPropertiesDetailsSchema,
).array()

export type AwsEcsTaskDefinitionProxyConfigurationProxyConfigurationPropertiesList =
  typeof AwsEcsTaskDefinitionProxyConfigurationProxyConfigurationPropertiesListSchema.infer

export const AwsEcsTaskDefinitionProxyConfigurationDetailsSchema = type({
  'ContainerName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the container that will serve as the App Mesh proxy.'),
  ),
  'ProxyConfigurationProperties?': type(
    AwsEcsTaskDefinitionProxyConfigurationProxyConfigurationPropertiesListSchema,
  ).and(
    type('unknown').describe(
      'The set of network configuration parameters to provide to the Container Network Interface (CNI) plugin, specified as key-value pairs.',
    ),
  ),
  'Type?': type(NonEmptyStringSchema).and(type('unknown').describe('The proxy type.')),
}).describe('The configuration details for the App Mesh proxy.')

export type AwsEcsTaskDefinitionProxyConfigurationDetails =
  typeof AwsEcsTaskDefinitionProxyConfigurationDetailsSchema.infer

export const AwsEcsTaskDefinitionVolumesDockerVolumeConfigurationDetailsSchema = type({
  'Autoprovision?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether to create the Docker volume automatically if it does not already exist.',
    ),
  ),
  'Driver?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The Docker volume driver to use.'),
  ),
  'DriverOpts?': type(FieldMapSchema).and(
    type('unknown').describe('A map of Docker driver-specific options that are passed through.'),
  ),
  'Labels?': type(FieldMapSchema).and(
    type('unknown').describe('Custom metadata to add to the Docker volume.'),
  ),
  'Scope?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The scope for the Docker volume that determines its lifecycle. Docker volumes that are scoped to a task are provisioned automatically when the task starts and destroyed when the task stops. Docker volumes that are shared persist after the task stops. Valid values are <code>shared</code> or <code>task</code>.',
    ),
  ),
}).describe('Information about a Docker volume.')

export type AwsEcsTaskDefinitionVolumesDockerVolumeConfigurationDetails =
  typeof AwsEcsTaskDefinitionVolumesDockerVolumeConfigurationDetailsSchema.infer

export const AwsEcsTaskDefinitionVolumesEfsVolumeConfigurationAuthorizationConfigDetailsSchema =
  type({
    'AccessPointId?': type(NonEmptyStringSchema).and(
      type('unknown').describe('The Amazon EFS access point identifier to use.'),
    ),
    'Iam?': type(NonEmptyStringSchema).and(
      type('unknown').describe(
        'Whether to use the Amazon ECS task IAM role defined in a task definition when mounting the Amazon EFS file system.',
      ),
    ),
  }).describe('<p/>')

export type AwsEcsTaskDefinitionVolumesEfsVolumeConfigurationAuthorizationConfigDetails =
  typeof AwsEcsTaskDefinitionVolumesEfsVolumeConfigurationAuthorizationConfigDetailsSchema.infer

export const AwsEcsTaskDefinitionVolumesEfsVolumeConfigurationDetailsSchema = type({
  'AuthorizationConfig?': type(
    AwsEcsTaskDefinitionVolumesEfsVolumeConfigurationAuthorizationConfigDetailsSchema,
  ).and(
    type('unknown').describe(
      'The authorization configuration details for the Amazon EFS file system.',
    ),
  ),
  'FilesystemId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The Amazon EFS file system identifier to use.'),
  ),
  'RootDirectory?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The directory within the Amazon EFS file system to mount as the root directory inside the host.',
    ),
  ),
  'TransitEncryption?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'Whether to enable encryption for Amazon EFS data in transit between the Amazon ECS host and the Amazon EFS server. ',
    ),
  ),
  'TransitEncryptionPort?': type(IntegerSchema).and(
    type('unknown').describe(
      'The port to use when sending encrypted data between the Amazon ECS host and the Amazon EFS server.',
    ),
  ),
}).describe(
  'Information about the Amazon Elastic File System file system that is used for task storage.',
)

export type AwsEcsTaskDefinitionVolumesEfsVolumeConfigurationDetails =
  typeof AwsEcsTaskDefinitionVolumesEfsVolumeConfigurationDetailsSchema.infer

export const AwsEcsTaskDefinitionVolumesHostDetailsSchema = type({
  'SourcePath?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The path on the host container instance that is presented to the container.',
    ),
  ),
}).describe('Information about a bind mount host volume.')

export type AwsEcsTaskDefinitionVolumesHostDetails =
  typeof AwsEcsTaskDefinitionVolumesHostDetailsSchema.infer

export const AwsEcsTaskDefinitionVolumesDetailsSchema = type({
  'DockerVolumeConfiguration?': type(
    AwsEcsTaskDefinitionVolumesDockerVolumeConfigurationDetailsSchema,
  ).and(type('unknown').describe('Information about a Docker volume.')),
  'EfsVolumeConfiguration?': type(
    AwsEcsTaskDefinitionVolumesEfsVolumeConfigurationDetailsSchema,
  ).and(
    type('unknown').describe(
      'Information about the Amazon Elastic File System file system that is used for task storage.',
    ),
  ),
  'Host?': type(AwsEcsTaskDefinitionVolumesHostDetailsSchema).and(
    type('unknown').describe('Information about a bind mount host volume.'),
  ),
  'Name?': type(NonEmptyStringSchema).and(type('unknown').describe('The name of the data volume.')),
}).describe('A data volume to mount from another container.')

export type AwsEcsTaskDefinitionVolumesDetails =
  typeof AwsEcsTaskDefinitionVolumesDetailsSchema.infer

export const AwsEcsTaskDefinitionVolumesListSchema = type(
  AwsEcsTaskDefinitionVolumesDetailsSchema,
).array()

export type AwsEcsTaskDefinitionVolumesList = typeof AwsEcsTaskDefinitionVolumesListSchema.infer

export const AwsEcsTaskDefinitionDetailsSchema = type({
  'ContainerDefinitions?': type(AwsEcsTaskDefinitionContainerDefinitionsListSchema).and(
    type('unknown').describe(
      'The container definitions that describe the containers that make up the task.',
    ),
  ),
  'Cpu?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The number of CPU units used by the task.Valid values are as follows:</p> <ul> <li> <p> <code>256 (.25 vCPU)</code> </p> </li> <li> <p> <code>512 (.5 vCPU)</code> </p> </li> <li> <p> <code>1024 (1 vCPU)</code> </p> </li> <li> <p> <code>2048 (2 vCPU)</code> </p> </li> <li> <p> <code>4096 (4 vCPU)</code> </p> </li> </ul>',
    ),
  ),
  'ExecutionRoleArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The ARN of the task execution role that grants the container agent permission to make API calls on behalf of the container user.',
    ),
  ),
  'Family?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of a family that this task definition is registered to.'),
  ),
  'InferenceAccelerators?': type(AwsEcsTaskDefinitionInferenceAcceleratorsListSchema).and(
    type('unknown').describe(
      'The Elastic Inference accelerators to use for the containers in the task.',
    ),
  ),
  'IpcMode?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The inter-process communication (IPC) resource namespace to use for the containers in the task. Valid values are as follows:</p> <ul> <li> <p> <code>host</code> </p> </li> <li> <p> <code>none</code> </p> </li> <li> <p> <code>task</code> </p> </li> </ul>',
    ),
  ),
  'Memory?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The amount (in MiB) of memory used by the task. </p> <p>For tasks that are hosted on Amazon EC2, you can provide a task-level memory value or a container-level memory value. For tasks that are hosted on Fargate, you must use one of the <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_definition_parameters.html#task_size">specified values</a> in the <i> <i>Amazon Elastic Container Service Developer Guide</i> </i>, which determines your range of supported values for the <code>Cpu</code> and <code>Memory</code> parameters.</p>',
    ),
  ),
  'NetworkMode?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The Docker networking mode to use for the containers in the task. Valid values are as follows:</p> <ul> <li> <p> <code>awsvpc</code> </p> </li> <li> <p> <code>bridge</code> </p> </li> <li> <p> <code>host</code> </p> </li> <li> <p> <code>none</code> </p> </li> </ul>',
    ),
  ),
  'PidMode?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The process namespace to use for the containers in the task. Valid values are <code>host</code> or <code>task</code>.',
    ),
  ),
  'PlacementConstraints?': type(AwsEcsTaskDefinitionPlacementConstraintsListSchema).and(
    type('unknown').describe('The placement constraint objects to use for tasks.'),
  ),
  'ProxyConfiguration?': type(AwsEcsTaskDefinitionProxyConfigurationDetailsSchema).and(
    type('unknown').describe('The configuration details for the App Mesh proxy.'),
  ),
  'RequiresCompatibilities?': type(NonEmptyStringListSchema).and(
    type('unknown').describe(
      'The task launch types that the task definition was validated against.',
    ),
  ),
  'TaskRoleArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The short name or ARN of the IAM role that grants containers in the task permission to call Amazon Web Services API operations on your behalf.',
    ),
  ),
  'Volumes?': type(AwsEcsTaskDefinitionVolumesListSchema).and(
    type('unknown').describe('The data volume definitions for the task.'),
  ),
}).describe(
  'Details about a task definition. A task definition describes the container and volume definitions of an Amazon Elastic Container Service task.',
)

export type AwsEcsTaskDefinitionDetails = typeof AwsEcsTaskDefinitionDetailsSchema.infer

export const VolumeMountSchema = type({
  'Name?': type(NonEmptyStringSchema).and(type('unknown').describe('The name of the volume. ')),
  'MountPath?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The path in the container at which the volume should be mounted. '),
  ),
}).describe('Describes the mounting of a volume in a container. ')

export type VolumeMount = typeof VolumeMountSchema.infer

export const VolumeMountListSchema = type(VolumeMountSchema).array()

export type VolumeMountList = typeof VolumeMountListSchema.infer

export const ContainerDetailsSchema = type({
  'ContainerRuntime?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The runtime of the container. '),
  ),
  'Name?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the container related to a finding.'),
  ),
  'ImageId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The identifier of the container image related to a finding.'),
  ),
  'ImageName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the container image related to a finding.'),
  ),
  'LaunchedAt?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>Indicates when the container started.</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
  'VolumeMounts?': type(VolumeMountListSchema).and(
    type('unknown').describe(
      'Provides information about the mounting of a volume in a container. ',
    ),
  ),
  'Privileged?': type(BooleanSchema).and(
    type('unknown').describe(
      'When this parameter is <code>true</code>, the container is given elevated privileges on the host container instance (similar to the root user). ',
    ),
  ),
}).describe('Container details related to a finding.')

export type ContainerDetails = typeof ContainerDetailsSchema.infer

export const AwsRdsEventSubscriptionDetailsSchema = type({
  'CustSubscriptionId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The identifier of the account that is associated with the event notification subscription.',
    ),
  ),
  'CustomerAwsId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The identifier of the event notification subscription.'),
  ),
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe('Whether the event notification subscription is enabled.'),
  ),
  'EventCategoriesList?': type(NonEmptyStringListSchema).and(
    type('unknown').describe(
      'The list of event categories for the event notification subscription.',
    ),
  ),
  'EventSubscriptionArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ARN of the event notification subscription.'),
  ),
  'SnsTopicArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ARN of the SNS topic to post the event notifications to.'),
  ),
  'SourceIdsList?': type(NonEmptyStringListSchema).and(
    type('unknown').describe(
      'A list of source identifiers for the event notification subscription.',
    ),
  ),
  'SourceType?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The source type for the event notification subscription.'),
  ),
  'Status?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The status of the event notification subscription.</p> <p>Valid values: <code>creating</code> | <code>modifying</code> | <code>deleting</code> | <code>active</code> | <code>no-permission</code> | <code>topic-not-exist</code> </p>',
    ),
  ),
  'SubscriptionCreationTime?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The datetime when the event notification subscription was created.</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
}).describe(
  'Details about an Amazon RDS event notification subscription. The subscription allows Amazon RDS to post events to an SNS topic.',
)

export type AwsRdsEventSubscriptionDetails = typeof AwsRdsEventSubscriptionDetailsSchema.infer

export const AwsEcsServiceCapacityProviderStrategyDetailsSchema = type({
  'Base?': type(IntegerSchema).and(
    type('unknown').describe(
      '<p>The minimum number of tasks to run on the capacity provider. Only one strategy item can specify a value for <code>Base</code>.</p> <p>The value must be between 0 and 100000.</p>',
    ),
  ),
  'CapacityProvider?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The short name of the capacity provider.'),
  ),
  'Weight?': type(IntegerSchema).and(
    type('unknown').describe(
      '<p>The relative percentage of the total number of tasks that should use the capacity provider.</p> <p>If no weight is specified, the default value is 0. At least one capacity provider must have a weight greater than 0.</p> <p>The value can be between 0 and 1000.</p>',
    ),
  ),
}).describe('Strategy item for the capacity provider strategy that the service uses.')

export type AwsEcsServiceCapacityProviderStrategyDetails =
  typeof AwsEcsServiceCapacityProviderStrategyDetailsSchema.infer

export const AwsEcsServiceCapacityProviderStrategyListSchema = type(
  AwsEcsServiceCapacityProviderStrategyDetailsSchema,
).array()

export type AwsEcsServiceCapacityProviderStrategyList =
  typeof AwsEcsServiceCapacityProviderStrategyListSchema.infer

export const AwsEcsServiceDeploymentConfigurationDeploymentCircuitBreakerDetailsSchema = type({
  'Enable?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether to enable the deployment circuit breaker logic for the service.',
    ),
  ),
  'Rollback?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether to roll back the service if a service deployment fails. If rollback is enabled, when a service deployment fails, the service is rolled back to the last deployment that completed successfully.',
    ),
  ),
}).describe(
  'Determines whether a service deployment fails if a service cannot reach a steady state.',
)

export type AwsEcsServiceDeploymentConfigurationDeploymentCircuitBreakerDetails =
  typeof AwsEcsServiceDeploymentConfigurationDeploymentCircuitBreakerDetailsSchema.infer

export const AwsEcsServiceDeploymentConfigurationDetailsSchema = type({
  'DeploymentCircuitBreaker?': type(
    AwsEcsServiceDeploymentConfigurationDeploymentCircuitBreakerDetailsSchema,
  ).and(
    type('unknown').describe(
      'Determines whether a service deployment fails if a service cannot reach a steady state.',
    ),
  ),
  'MaximumPercent?': type(IntegerSchema).and(
    type('unknown').describe(
      '<p>For a service that uses the rolling update (<code>ECS</code>) deployment type, the maximum number of tasks in a service that are allowed in the <code>RUNNING</code> or <code>PENDING</code> state during a deployment, and for tasks that use the EC2 launch type, when any container instances are in the <code>DRAINING</code> state. Provided as a percentage of the desired number of tasks. The default value is 200%.</p> <p>For a service that uses the blue/green (<code>CODE_DEPLOY</code>) or <code>EXTERNAL</code> deployment types, and tasks that use the EC2 launch type, the maximum number of tasks in the service that remain in the <code>RUNNING</code> state while the container instances are in the <code>DRAINING</code> state.</p> <p>For the Fargate launch type, the maximum percent value is not used.</p>',
    ),
  ),
  'MinimumHealthyPercent?': type(IntegerSchema).and(
    type('unknown').describe(
      '<p>For a service that uses the rolling update (<code>ECS</code>) deployment type, the minimum number of tasks in a service that must remain in the <code>RUNNING</code> state during a deployment, and while any container instances are in the <code>DRAINING</code> state if the service contains tasks using the EC2 launch type. Expressed as a percentage of the desired number of tasks. The default value is 100%.</p> <p>For a service that uses the blue/green (<code>CODE_DEPLOY</code>) or <code>EXTERNAL</code> deployment types and tasks that use the EC2 launch type, the minimum number of the tasks in the service that remain in the <code>RUNNING</code> state while the container instances are in the <code>DRAINING</code> state.</p> <p>For the Fargate launch type, the minimum healthy percent value is not used.</p>',
    ),
  ),
}).describe('Optional deployment parameters for the service.')

export type AwsEcsServiceDeploymentConfigurationDetails =
  typeof AwsEcsServiceDeploymentConfigurationDetailsSchema.infer

export const AwsEcsServiceDeploymentControllerDetailsSchema = type({
  'Type?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The rolling update (<code>ECS</code>) deployment type replaces the current running version of the container with the latest version.</p> <p>The blue/green (<code>CODE_DEPLOY</code>) deployment type uses the blue/green deployment model that is powered by CodeDeploy. This deployment model a new deployment of a service can be verified before production traffic is sent to it.</p> <p>The external (<code>EXTERNAL</code>) deployment type allows the use of any third-party deployment controller for full control over the deployment process for an Amazon ECS service.</p> <p>Valid values: <code>ECS</code> | <code>CODE_DEPLOY</code> | <code>EXTERNAL</code> </p>',
    ),
  ),
}).describe('Information about the deployment controller type that the service uses.')

export type AwsEcsServiceDeploymentControllerDetails =
  typeof AwsEcsServiceDeploymentControllerDetailsSchema.infer

export const AwsEcsServiceLoadBalancersDetailsSchema = type({
  'ContainerName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the container to associate with the load balancer.'),
  ),
  'ContainerPort?': type(IntegerSchema).and(
    type('unknown').describe(
      'The port on the container to associate with the load balancer. This port must correspond to a <code>containerPort</code> in the task definition the tasks in the service are using. For tasks that use the EC2 launch type, the container instance they are launched on must allow ingress traffic on the <code>hostPort</code> of the port mapping.',
    ),
  ),
  'LoadBalancerName?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The name of the load balancer to associate with the Amazon ECS service or task set.</p> <p>Only specified when using a Classic Load Balancer. For an Application Load Balancer or a Network Load Balancer, the load balancer name is omitted.</p>',
    ),
  ),
  'TargetGroupArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The ARN of the Elastic Load Balancing target group or groups associated with a service or task set.</p> <p>Only specified when using an Application Load Balancer or a Network Load Balancer. For a Classic Load Balancer, the target group ARN is omitted.</p>',
    ),
  ),
}).describe('Information about a load balancer that the service uses.')

export type AwsEcsServiceLoadBalancersDetails = typeof AwsEcsServiceLoadBalancersDetailsSchema.infer

export const AwsEcsServiceLoadBalancersListSchema = type(
  AwsEcsServiceLoadBalancersDetailsSchema,
).array()

export type AwsEcsServiceLoadBalancersList = typeof AwsEcsServiceLoadBalancersListSchema.infer

export const AwsEcsServiceNetworkConfigurationAwsVpcConfigurationDetailsSchema = type({
  'AssignPublicIp?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      "<p>Whether the task's elastic network interface receives a public IP address. The default value is <code>DISABLED</code>.</p> <p>Valid values: <code>ENABLED</code> | <code>DISABLED</code> </p>",
    ),
  ),
  'SecurityGroups?': type(NonEmptyStringListSchema).and(
    type('unknown').describe(
      '<p>The IDs of the security groups associated with the task or service.</p> <p>You can provide up to five security groups.</p>',
    ),
  ),
  'Subnets?': type(NonEmptyStringListSchema).and(
    type('unknown').describe(
      '<p>The IDs of the subnets associated with the task or service.</p> <p>You can provide up to 16 subnets.</p>',
    ),
  ),
}).describe(
  'For tasks that use the <code>awsvpc</code> networking mode, the VPC subnet and security group configuration.',
)

export type AwsEcsServiceNetworkConfigurationAwsVpcConfigurationDetails =
  typeof AwsEcsServiceNetworkConfigurationAwsVpcConfigurationDetailsSchema.infer

export const AwsEcsServiceNetworkConfigurationDetailsSchema = type({
  'AwsVpcConfiguration?': type(
    AwsEcsServiceNetworkConfigurationAwsVpcConfigurationDetailsSchema,
  ).and(type('unknown').describe('The VPC subnet and security group configuration.')),
}).describe(
  'For tasks that use the <code>awsvpc</code> networking mode, the VPC subnet and security group configuration.',
)

export type AwsEcsServiceNetworkConfigurationDetails =
  typeof AwsEcsServiceNetworkConfigurationDetailsSchema.infer

export const AwsEcsServicePlacementConstraintsDetailsSchema = type({
  'Expression?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'A cluster query language expression to apply to the constraint. You cannot specify an expression if the constraint type is <code>distinctInstance</code>.',
    ),
  ),
  'Type?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The type of constraint. Use <code>distinctInstance</code> to run each task in a particular group on a different container instance. Use <code>memberOf</code> to restrict the selection to a group of valid candidates.</p> <p>Valid values: <code>distinctInstance</code> | <code>memberOf</code> </p>',
    ),
  ),
}).describe('A placement constraint for the tasks in the service.')

export type AwsEcsServicePlacementConstraintsDetails =
  typeof AwsEcsServicePlacementConstraintsDetailsSchema.infer

export const AwsEcsServicePlacementConstraintsListSchema = type(
  AwsEcsServicePlacementConstraintsDetailsSchema,
).array()

export type AwsEcsServicePlacementConstraintsList =
  typeof AwsEcsServicePlacementConstraintsListSchema.infer

export const AwsEcsServicePlacementStrategiesDetailsSchema = type({
  'Field?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The field to apply the placement strategy against.</p> <p>For the <code>spread</code> placement strategy, valid values are <code>instanceId</code> (or <code>host</code>, which has the same effect), or any platform or custom attribute that is applied to a container instance, such as <code>attribute:ecs.availability-zone</code>.</p> <p>For the <code>binpack</code> placement strategy, valid values are <code>cpu</code> and <code>memory</code>.</p> <p>For the <code>random</code> placement strategy, this attribute is not used.</p>',
    ),
  ),
  'Type?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The type of placement strategy.</p> <p>The <code>random</code> placement strategy randomly places tasks on available candidates.</p> <p>The <code>spread</code> placement strategy spreads placement across available candidates evenly based on the value of <code>Field</code>.</p> <p>The <code>binpack</code> strategy places tasks on available candidates that have the least available amount of the resource that is specified in <code>Field</code>.</p> <p>Valid values: <code>random</code> | <code>spread</code> | <code>binpack</code> </p>',
    ),
  ),
}).describe('A placement strategy that determines how to place the tasks for the service.')

export type AwsEcsServicePlacementStrategiesDetails =
  typeof AwsEcsServicePlacementStrategiesDetailsSchema.infer

export const AwsEcsServicePlacementStrategiesListSchema = type(
  AwsEcsServicePlacementStrategiesDetailsSchema,
).array()

export type AwsEcsServicePlacementStrategiesList =
  typeof AwsEcsServicePlacementStrategiesListSchema.infer

export const AwsEcsServiceServiceRegistriesDetailsSchema = type({
  'ContainerName?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The container name value to use for the service discovery service.</p> <p>If the task definition uses the <code>bridge</code> or <code>host</code> network mode, you must specify <code>ContainerName</code> and <code>ContainerPort</code>.</p> <p>If the task definition uses the <code>awsvpc</code> network mode and a type SRV DNS record, you must specify either <code>ContainerName</code> and <code>ContainerPort</code>, or <code>Port</code> , but not both.</p>',
    ),
  ),
  'ContainerPort?': type(IntegerSchema).and(
    type('unknown').describe(
      '<p>The port value to use for the service discovery service.</p> <p>If the task definition uses the <code>bridge</code> or <code>host</code> network mode, you must specify <code>ContainerName</code> and <code>ContainerPort</code>.</p> <p>If the task definition uses the <code>awsvpc</code> network mode and a type SRV DNS record, you must specify either <code>ContainerName</code> and <code>ContainerPort</code>, or <code>Port</code> , but not both.</p>',
    ),
  ),
  'Port?': type(IntegerSchema).and(
    type('unknown').describe(
      'The port value to use for a service discovery service that specifies an SRV record. This field can be used if both the <code>awsvpc</code>awsvpc network mode and SRV records are used.',
    ),
  ),
  'RegistryArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ARN of the service registry.'),
  ),
}).describe('Information about a service discovery registry to assign to the service.')

export type AwsEcsServiceServiceRegistriesDetails =
  typeof AwsEcsServiceServiceRegistriesDetailsSchema.infer

export const AwsEcsServiceServiceRegistriesListSchema = type(
  AwsEcsServiceServiceRegistriesDetailsSchema,
).array()

export type AwsEcsServiceServiceRegistriesList =
  typeof AwsEcsServiceServiceRegistriesListSchema.infer

export const AwsEcsServiceDetailsSchema = type({
  'CapacityProviderStrategy?': type(AwsEcsServiceCapacityProviderStrategyListSchema).and(
    type('unknown').describe('The capacity provider strategy that the service uses.'),
  ),
  'Cluster?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ARN of the cluster that hosts the service.'),
  ),
  'DeploymentConfiguration?': type(AwsEcsServiceDeploymentConfigurationDetailsSchema).and(
    type('unknown').describe(
      'Deployment parameters for the service. Includes the number of tasks that run and the order in which to start and stop tasks.',
    ),
  ),
  'DeploymentController?': type(AwsEcsServiceDeploymentControllerDetailsSchema).and(
    type('unknown').describe('Contains the deployment controller type that the service uses.'),
  ),
  'DesiredCount?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of instantiations of the task definition to run on the service.',
    ),
  ),
  'EnableEcsManagedTags?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether to enable Amazon ECS managed tags for the tasks in the service.',
    ),
  ),
  'EnableExecuteCommand?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether the execute command functionality is enabled for the service.',
    ),
  ),
  'HealthCheckGracePeriodSeconds?': type(IntegerSchema).and(
    type('unknown').describe(
      'After a task starts, the amount of time in seconds that the Amazon ECS service scheduler ignores unhealthy Elastic Load Balancing target health checks.',
    ),
  ),
  'LaunchType?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The launch type that the service uses.</p> <p>Valid values: <code>EC2</code> | <code>FARGATE</code> | <code>EXTERNAL</code> </p>',
    ),
  ),
  'LoadBalancers?': type(AwsEcsServiceLoadBalancersListSchema).and(
    type('unknown').describe('Information about the load balancers that the service uses.'),
  ),
  'Name?': type(NonEmptyStringSchema).and(type('unknown').describe('The name of the service.')),
  'NetworkConfiguration?': type(AwsEcsServiceNetworkConfigurationDetailsSchema).and(
    type('unknown').describe(
      'For tasks that use the <code>awsvpc</code> networking mode, the VPC subnet and security group configuration.',
    ),
  ),
  'PlacementConstraints?': type(AwsEcsServicePlacementConstraintsListSchema).and(
    type('unknown').describe('The placement constraints for the tasks in the service.'),
  ),
  'PlacementStrategies?': type(AwsEcsServicePlacementStrategiesListSchema).and(
    type('unknown').describe('Information about how tasks for the service are placed.'),
  ),
  'PlatformVersion?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The platform version on which to run the service. Only specified for tasks that are hosted on Fargate. If a platform version is not specified, the <code>LATEST</code> platform version is used by default.',
    ),
  ),
  'PropagateTags?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>Indicates whether to propagate the tags from the task definition to the task or from the service to the task. If no value is provided, then tags are not propagated.</p> <p>Valid values: <code>TASK_DEFINITION</code> | <code>SERVICE</code> </p>',
    ),
  ),
  'Role?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The ARN of the IAM role that is associated with the service. The role allows the Amazon ECS container agent to register container instances with an Elastic Load Balancing load balancer.',
    ),
  ),
  'SchedulingStrategy?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The scheduling strategy to use for the service.</p> <p>The <code>REPLICA</code> scheduling strategy places and maintains the desired number of tasks across the cluster. By default, the service scheduler spreads tasks across Availability Zones. Task placement strategies and constraints are used to customize task placement decisions.</p> <p>The <code>DAEMON</code> scheduling strategy deploys exactly one task on each active container instance that meets all of the task placement constraints that are specified in the cluster. The service scheduler also evaluates the task placement constraints for running tasks and stops tasks that do not meet the placement constraints.</p> <p>Valid values: <code>REPLICA</code> | <code>DAEMON</code> </p>',
    ),
  ),
  'ServiceArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ARN of the service.'),
  ),
  'ServiceName?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The name of the service.</p> <p>The name can contain up to 255 characters. It can use letters, numbers, underscores, and hyphens.</p>',
    ),
  ),
  'ServiceRegistries?': type(AwsEcsServiceServiceRegistriesListSchema).and(
    type('unknown').describe(
      'Information about the service discovery registries to assign to the service.',
    ),
  ),
  'TaskDefinition?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The task definition to use for tasks in the service.'),
  ),
}).describe('Provides details about a service within an ECS cluster.')

export type AwsEcsServiceDetails = typeof AwsEcsServiceDetailsSchema.infer

export const AwsAutoScalingLaunchConfigurationBlockDeviceMappingsEbsDetailsSchema = type({
  'DeleteOnTermination?': type(BooleanSchema).and(
    type('unknown').describe('Whether to delete the volume when the instance is terminated.'),
  ),
  'Encrypted?': type(BooleanSchema).and(type('unknown').describe('Whether to encrypt the volume.')),
  'Iops?': type(IntegerSchema).and(
    type('unknown').describe(
      '<p>The number of input/output (I/O) operations per second (IOPS) to provision for the volume.</p> <p>Only supported for <code>gp3</code> or <code>io1</code> volumes. Required for <code>io1</code> volumes. Not used with <code>standard</code>, <code>gp2</code>, <code>st1</code>, or <code>sc1</code> volumes.</p>',
    ),
  ),
  'SnapshotId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The snapshot ID of the volume to use.</p> <p>You must specify either <code>VolumeSize</code> or <code>SnapshotId</code>.</p>',
    ),
  ),
  'VolumeSize?': type(IntegerSchema).and(
    type('unknown').describe(
      '<p>The volume size, in GiBs. The following are the supported volumes sizes for each volume type:</p> <ul> <li> <p>gp2 and gp3: 1-16,384</p> </li> <li> <p>io1: 4-16,384</p> </li> <li> <p>st1 and sc1: 125-16,384</p> </li> <li> <p>standard: 1-1,024</p> </li> </ul> <p>You must specify either <code>SnapshotId</code> or <code>VolumeSize</code>. If you specify both <code>SnapshotId</code> and <code>VolumeSize</code>, the volume size must be equal or greater than the size of the snapshot.</p>',
    ),
  ),
  'VolumeType?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The volume type. Valid values are as follows:</p> <ul> <li> <p> <code>gp2</code> </p> </li> <li> <p> <code>gp3</code> </p> </li> <li> <p> <code>io1</code> </p> </li> <li> <p> <code>sc1</code> </p> </li> <li> <p> <code>st1</code> </p> </li> <li> <p> <code>standard</code> </p> </li> </ul>',
    ),
  ),
}).describe(
  'Parameters that are used to automatically set up EBS volumes when an instance is launched.',
)

export type AwsAutoScalingLaunchConfigurationBlockDeviceMappingsEbsDetails =
  typeof AwsAutoScalingLaunchConfigurationBlockDeviceMappingsEbsDetailsSchema.infer

export const AwsAutoScalingLaunchConfigurationBlockDeviceMappingsDetailsSchema = type({
  'DeviceName?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The device name that is exposed to the EC2 instance. For example, <code>/dev/sdh</code> or <code>xvdh</code>.',
    ),
  ),
  'Ebs?': type(AwsAutoScalingLaunchConfigurationBlockDeviceMappingsEbsDetailsSchema).and(
    type('unknown').describe(
      'Parameters that are used to automatically set up Amazon EBS volumes when an instance is launched.',
    ),
  ),
  'NoDevice?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Whether to suppress the device that is included in the block device mapping of the Amazon Machine Image (AMI).</p> <p>If <code>NoDevice</code> is <code>true</code>, then you cannot specify <code>Ebs</code>.&gt;</p>',
    ),
  ),
  'VirtualName?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The name of the virtual device (for example, <code>ephemeral0</code>).</p> <p>You can provide either <code>VirtualName</code> or <code>Ebs</code>, but not both.</p>',
    ),
  ),
}).describe('A block device for the instance.')

export type AwsAutoScalingLaunchConfigurationBlockDeviceMappingsDetails =
  typeof AwsAutoScalingLaunchConfigurationBlockDeviceMappingsDetailsSchema.infer

export const AwsAutoScalingLaunchConfigurationBlockDeviceMappingsListSchema = type(
  AwsAutoScalingLaunchConfigurationBlockDeviceMappingsDetailsSchema,
).array()

export type AwsAutoScalingLaunchConfigurationBlockDeviceMappingsList =
  typeof AwsAutoScalingLaunchConfigurationBlockDeviceMappingsListSchema.infer

export const AwsAutoScalingLaunchConfigurationInstanceMonitoringDetailsSchema = type({
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>If set to <code>true</code>, then instances in the group launch with detailed monitoring.</p> <p>If set to <code>false</code>, then instances in the group launch with basic monitoring.</p>',
    ),
  ),
}).describe('Information about the type of monitoring for instances in the group.')

export type AwsAutoScalingLaunchConfigurationInstanceMonitoringDetails =
  typeof AwsAutoScalingLaunchConfigurationInstanceMonitoringDetailsSchema.infer

export const AwsAutoScalingLaunchConfigurationMetadataOptionsSchema = type({
  'HttpEndpoint?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'Enables or disables the HTTP metadata endpoint on your instances. By default, the metadata endpoint is enabled.',
    ),
  ),
  'HttpPutResponseHopLimit?': type(IntegerSchema).and(
    type('unknown').describe(
      'The HTTP <code>PUT</code> response hop limit for instance metadata requests. The larger the number, the further instance metadata requests can travel.',
    ),
  ),
  'HttpTokens?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'Indicates whether token usage is <code>required</code> or <code>optional</code> for metadata requests. By default, token usage is <code>optional</code>.',
    ),
  ),
}).describe('The metadata options for the instances.')

export type AwsAutoScalingLaunchConfigurationMetadataOptions =
  typeof AwsAutoScalingLaunchConfigurationMetadataOptionsSchema.infer

export const AwsAutoScalingLaunchConfigurationDetailsSchema = type({
  'AssociatePublicIpAddress?': type(BooleanSchema).and(
    type('unknown').describe(
      "For Auto Scaling groups that run in a VPC, specifies whether to assign a public IP address to the group's instances.",
    ),
  ),
  'BlockDeviceMappings?': type(AwsAutoScalingLaunchConfigurationBlockDeviceMappingsListSchema).and(
    type('unknown').describe('Specifies the block devices for the instance.'),
  ),
  'ClassicLinkVpcId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The identifier of a ClassicLink-enabled VPC that EC2-Classic instances are linked to.',
    ),
  ),
  'ClassicLinkVpcSecurityGroups?': type(NonEmptyStringListSchema).and(
    type('unknown').describe(
      'The identifiers of one or more security groups for the VPC that is specified in <code>ClassicLinkVPCId</code>.',
    ),
  ),
  'CreatedTime?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The creation date and time for the launch configuration.</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
  'EbsOptimized?': type(BooleanSchema).and(
    type('unknown').describe('Whether the launch configuration is optimized for Amazon EBS I/O.'),
  ),
  'IamInstanceProfile?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The name or the ARN of the instance profile associated with the IAM role for the instance. The instance profile contains the IAM role.',
    ),
  ),
  'ImageId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The identifier of the Amazon Machine Image (AMI) that is used to launch EC2 instances.',
    ),
  ),
  'InstanceMonitoring?': type(AwsAutoScalingLaunchConfigurationInstanceMonitoringDetailsSchema).and(
    type('unknown').describe('Indicates the type of monitoring for instances in the group.'),
  ),
  'InstanceType?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The instance type for the instances.'),
  ),
  'KernelId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The identifier of the kernel associated with the AMI.'),
  ),
  'KeyName?': type(NonEmptyStringSchema).and(type('unknown').describe('The name of the key pair.')),
  'LaunchConfigurationName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the launch configuration.'),
  ),
  'PlacementTenancy?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The tenancy of the instance. An instance with <code>dedicated</code> tenancy runs on isolated, single-tenant hardware and can only be launched into a VPC.',
    ),
  ),
  'RamdiskId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The identifier of the RAM disk associated with the AMI.'),
  ),
  'SecurityGroups?': type(NonEmptyStringListSchema).and(
    type('unknown').describe(
      'The security groups to assign to the instances in the Auto Scaling group.',
    ),
  ),
  'SpotPrice?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The maximum hourly price to be paid for any Spot Instance that is launched to fulfill the request.',
    ),
  ),
  'UserData?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The user data to make available to the launched EC2 instances. Must be base64-encoded text.',
    ),
  ),
  'MetadataOptions?': type(AwsAutoScalingLaunchConfigurationMetadataOptionsSchema).and(
    type('unknown').describe('The metadata options for the instances.'),
  ),
}).describe('Details about a launch configuration.')

export type AwsAutoScalingLaunchConfigurationDetails =
  typeof AwsAutoScalingLaunchConfigurationDetailsSchema.infer

export const AwsEc2VpnConnectionVgwTelemetryDetailsSchema = type({
  'AcceptedRouteCount?': type(IntegerSchema).and(
    type('unknown').describe('The number of accepted routes.'),
  ),
  'CertificateArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ARN of the VPN tunnel endpoint certificate.'),
  ),
  'LastStatusChange?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The date and time of the last change in status.</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
  'OutsideIpAddress?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      "The Internet-routable IP address of the virtual private gateway's outside interface.",
    ),
  ),
  'Status?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The status of the VPN tunnel. Valid values are <code>DOWN</code> or <code>UP</code>.',
    ),
  ),
  'StatusMessage?': type(NonEmptyStringSchema).and(
    type('unknown').describe('If an error occurs, a description of the error.'),
  ),
}).describe('Information about the VPN tunnel.')

export type AwsEc2VpnConnectionVgwTelemetryDetails =
  typeof AwsEc2VpnConnectionVgwTelemetryDetailsSchema.infer

export const AwsEc2VpnConnectionVgwTelemetryListSchema = type(
  AwsEc2VpnConnectionVgwTelemetryDetailsSchema,
).array()

export type AwsEc2VpnConnectionVgwTelemetryList =
  typeof AwsEc2VpnConnectionVgwTelemetryListSchema.infer

export const IntegerListSchema = type(IntegerSchema).array()

export type IntegerList = typeof IntegerListSchema.infer

export const AwsEc2VpnConnectionOptionsTunnelOptionsDetailsSchema = type({
  'DpdTimeoutSeconds?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of seconds after which a Dead Peer Detection (DPD) timeout occurs.',
    ),
  ),
  'IkeVersions?': type(NonEmptyStringListSchema).and(
    type('unknown').describe(
      'The Internet Key Exchange (IKE) versions that are permitted for the VPN tunnel.',
    ),
  ),
  'OutsideIpAddress?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The external IP address of the VPN tunnel.'),
  ),
  'Phase1DhGroupNumbers?': type(IntegerListSchema).and(
    type('unknown').describe(
      'The permitted Diffie-Hellman group numbers for the VPN tunnel for phase 1 IKE negotiations.',
    ),
  ),
  'Phase1EncryptionAlgorithms?': type(NonEmptyStringListSchema).and(
    type('unknown').describe(
      'The permitted encryption algorithms for the VPN tunnel for phase 1 IKE negotiations.',
    ),
  ),
  'Phase1IntegrityAlgorithms?': type(NonEmptyStringListSchema).and(
    type('unknown').describe(
      'The permitted integrity algorithms for the VPN tunnel for phase 1 IKE negotiations.',
    ),
  ),
  'Phase1LifetimeSeconds?': type(IntegerSchema).and(
    type('unknown').describe('The lifetime for phase 1 of the IKE negotiation, in seconds.'),
  ),
  'Phase2DhGroupNumbers?': type(IntegerListSchema).and(
    type('unknown').describe(
      'The permitted Diffie-Hellman group numbers for the VPN tunnel for phase 2 IKE negotiations.',
    ),
  ),
  'Phase2EncryptionAlgorithms?': type(NonEmptyStringListSchema).and(
    type('unknown').describe(
      'The permitted encryption algorithms for the VPN tunnel for phase 2 IKE negotiations.',
    ),
  ),
  'Phase2IntegrityAlgorithms?': type(NonEmptyStringListSchema).and(
    type('unknown').describe(
      'The permitted integrity algorithms for the VPN tunnel for phase 2 IKE negotiations.',
    ),
  ),
  'Phase2LifetimeSeconds?': type(IntegerSchema).and(
    type('unknown').describe('The lifetime for phase 2 of the IKE negotiation, in seconds.'),
  ),
  'PreSharedKey?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The preshared key to establish initial authentication between the virtual private gateway and the customer gateway.',
    ),
  ),
  'RekeyFuzzPercentage?': type(IntegerSchema).and(
    type('unknown').describe(
      'The percentage of the rekey window, which is determined by <code>RekeyMarginTimeSeconds</code> during which the rekey time is randomly selected.',
    ),
  ),
  'RekeyMarginTimeSeconds?': type(IntegerSchema).and(
    type('unknown').describe(
      'The margin time, in seconds, before the phase 2 lifetime expires, during which the Amazon Web Services side of the VPN connection performs an IKE rekey.',
    ),
  ),
  'ReplayWindowSize?': type(IntegerSchema).and(
    type('unknown').describe('The number of packets in an IKE replay window.'),
  ),
  'TunnelInsideCidr?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The range of inside IPv4 addresses for the tunnel.'),
  ),
}).describe('The VPN tunnel options.')

export type AwsEc2VpnConnectionOptionsTunnelOptionsDetails =
  typeof AwsEc2VpnConnectionOptionsTunnelOptionsDetailsSchema.infer

export const AwsEc2VpnConnectionOptionsTunnelOptionsListSchema = type(
  AwsEc2VpnConnectionOptionsTunnelOptionsDetailsSchema,
).array()

export type AwsEc2VpnConnectionOptionsTunnelOptionsList =
  typeof AwsEc2VpnConnectionOptionsTunnelOptionsListSchema.infer

export const AwsEc2VpnConnectionOptionsDetailsSchema = type({
  'StaticRoutesOnly?': type(BooleanSchema).and(
    type('unknown').describe('Whether the VPN connection uses static routes only.'),
  ),
  'TunnelOptions?': type(AwsEc2VpnConnectionOptionsTunnelOptionsListSchema).and(
    type('unknown').describe('The VPN tunnel options.'),
  ),
}).describe('VPN connection options.')

export type AwsEc2VpnConnectionOptionsDetails = typeof AwsEc2VpnConnectionOptionsDetailsSchema.infer

export const AwsEc2VpnConnectionRoutesDetailsSchema = type({
  'DestinationCidrBlock?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The CIDR block associated with the local subnet of the customer data center.',
    ),
  ),
  'State?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The current state of the static route.'),
  ),
}).describe('A static routes associated with the VPN connection.')

export type AwsEc2VpnConnectionRoutesDetails = typeof AwsEc2VpnConnectionRoutesDetailsSchema.infer

export const AwsEc2VpnConnectionRoutesListSchema = type(
  AwsEc2VpnConnectionRoutesDetailsSchema,
).array()

export type AwsEc2VpnConnectionRoutesList = typeof AwsEc2VpnConnectionRoutesListSchema.infer

export const AwsEc2VpnConnectionDetailsSchema = type({
  'VpnConnectionId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The identifier of the VPN connection.'),
  ),
  'State?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The current state of the VPN connection. Valid values are as follows:</p> <ul> <li> <p> <code>available</code> </p> </li> <li> <p> <code>deleted</code> </p> </li> <li> <p> <code>deleting</code> </p> </li> <li> <p> <code>pending</code> </p> </li> </ul>',
    ),
  ),
  'CustomerGatewayId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The identifier of the customer gateway that is at your end of the VPN connection.',
    ),
  ),
  'CustomerGatewayConfiguration?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      "The configuration information for the VPN connection's customer gateway, in the native XML format.",
    ),
  ),
  'Type?': type(NonEmptyStringSchema).and(type('unknown').describe('The type of VPN connection.')),
  'VpnGatewayId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The identifier of the virtual private gateway that is at the Amazon Web Services side of the VPN connection.',
    ),
  ),
  'Category?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The category of the VPN connection. <code>VPN</code> indicates an Amazon Web Services VPN connection. <code>VPN-Classic</code> indicates an Amazon Web Services Classic VPN connection.',
    ),
  ),
  'VgwTelemetry?': type(AwsEc2VpnConnectionVgwTelemetryListSchema).and(
    type('unknown').describe('Information about the VPN tunnel.'),
  ),
  'Options?': type(AwsEc2VpnConnectionOptionsDetailsSchema).and(
    type('unknown').describe('The VPN connection options.'),
  ),
  'Routes?': type(AwsEc2VpnConnectionRoutesListSchema).and(
    type('unknown').describe('The static routes that are associated with the VPN connection.'),
  ),
  'TransitGatewayId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The identifier of the transit gateway that is associated with the VPN connection.',
    ),
  ),
}).describe('Details about an Amazon EC2 VPN connection.')

export type AwsEc2VpnConnectionDetails = typeof AwsEc2VpnConnectionDetailsSchema.infer

export const AwsEcrContainerImageDetailsSchema = type({
  'RegistryId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account identifier that is associated with the registry that the image belongs to.',
    ),
  ),
  'RepositoryName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the repository that the image belongs to.'),
  ),
  'Architecture?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The architecture of the image. Valid values are as follows:</p> <ul> <li> <p> <code>arm64</code> </p> </li> <li> <p> <code>i386</code> </p> </li> <li> <p> <code>x86_64</code> </p> </li> </ul>',
    ),
  ),
  'ImageDigest?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The sha256 digest of the image manifest.'),
  ),
  'ImageTags?': type(NonEmptyStringListSchema).and(
    type('unknown').describe('The list of tags that are associated with the image.'),
  ),
  'ImagePublishedAt?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The date and time when the image was pushed to the repository.</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
}).describe('Information about an Amazon ECR image.')

export type AwsEcrContainerImageDetails = typeof AwsEcrContainerImageDetailsSchema.infer

export const AwsOpenSearchServiceDomainEncryptionAtRestOptionsDetailsSchema = type({
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe('Whether encryption at rest is enabled.'),
  ),
  'KmsKeyId?': type(NonEmptyStringSchema).and(type('unknown').describe('The KMS key ID.')),
}).describe('Details about the configuration for encryption at rest for the OpenSearch domain.')

export type AwsOpenSearchServiceDomainEncryptionAtRestOptionsDetails =
  typeof AwsOpenSearchServiceDomainEncryptionAtRestOptionsDetailsSchema.infer

export const AwsOpenSearchServiceDomainNodeToNodeEncryptionOptionsDetailsSchema = type({
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe('Whether node-to-node encryption is enabled.'),
  ),
}).describe('Provides details about the configuration for node-to-node encryption.')

export type AwsOpenSearchServiceDomainNodeToNodeEncryptionOptionsDetails =
  typeof AwsOpenSearchServiceDomainNodeToNodeEncryptionOptionsDetailsSchema.infer

export const AwsOpenSearchServiceDomainServiceSoftwareOptionsDetailsSchema = type({
  'AutomatedUpdateDate?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The epoch time when the deployment window closes for required updates. After this time, OpenSearch Service schedules the software upgrade automatically.',
    ),
  ),
  'Cancellable?': type(BooleanSchema).and(
    type('unknown').describe('Whether a request to update the domain can be canceled.'),
  ),
  'CurrentVersion?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The version of the service software that is currently installed on the domain.',
    ),
  ),
  'Description?': type(NonEmptyStringSchema).and(
    type('unknown').describe('A more detailed description of the service software status.'),
  ),
  'NewVersion?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The most recent version of the service software.'),
  ),
  'UpdateAvailable?': type(BooleanSchema).and(
    type('unknown').describe('Whether a service software update is available for the domain.'),
  ),
  'UpdateStatus?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The status of the service software update. Valid values are as follows:</p> <ul> <li> <p> <code>COMPLETED</code> </p> </li> <li> <p> <code>ELIGIBLE</code> </p> </li> <li> <p> <code>IN_PROGRESS</code> </p> </li> <li> <p> <code>NOT_ELIGIBLE</code> </p> </li> <li> <p> <code>PENDING_UPDATE</code> </p> </li> </ul>',
    ),
  ),
  'OptionalDeployment?': type(BooleanSchema).and(
    type('unknown').describe('Whether the service software update is optional.'),
  ),
}).describe(
  'Provides information about the state of the domain relative to the latest service software.',
)

export type AwsOpenSearchServiceDomainServiceSoftwareOptionsDetails =
  typeof AwsOpenSearchServiceDomainServiceSoftwareOptionsDetailsSchema.infer

export const AwsOpenSearchServiceDomainClusterConfigZoneAwarenessConfigDetailsSchema = type({
  'AvailabilityZoneCount?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of Availability Zones that the domain uses. Valid values are <code>2</code> or <code>3</code>. The default is <code>2</code>.',
    ),
  ),
}).describe('Configuration options for zone awareness.')

export type AwsOpenSearchServiceDomainClusterConfigZoneAwarenessConfigDetails =
  typeof AwsOpenSearchServiceDomainClusterConfigZoneAwarenessConfigDetailsSchema.infer

export const AwsOpenSearchServiceDomainClusterConfigDetailsSchema = type({
  'InstanceCount?': type(IntegerSchema).and(
    type('unknown').describe('The number of data nodes to use in the OpenSearch domain.'),
  ),
  'WarmEnabled?': type(BooleanSchema).and(
    type('unknown').describe('Whether UltraWarm is enabled.'),
  ),
  'WarmCount?': type(IntegerSchema).and(
    type('unknown').describe('The number of UltraWarm instances.'),
  ),
  'DedicatedMasterEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether to use a dedicated master node for the OpenSearch domain. A dedicated master node performs cluster management tasks, but does not hold data or respond to data upload requests.',
    ),
  ),
  'ZoneAwarenessConfig?': type(
    AwsOpenSearchServiceDomainClusterConfigZoneAwarenessConfigDetailsSchema,
  ).and(
    type('unknown').describe(
      'Configuration options for zone awareness. Provided if <code>ZoneAwarenessEnabled</code> is <code>true</code>.',
    ),
  ),
  'DedicatedMasterCount?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of instances to use for the master node. If this attribute is specified, then <code>DedicatedMasterEnabled</code> must be <code>true</code>.',
    ),
  ),
  'InstanceType?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The instance type for your data nodes.</p> <p>For a list of valid values, see <a href="https://docs.aws.amazon.com/opensearch-service/latest/developerguide/supported-instance-types.html">Supported instance types in Amazon OpenSearch Service</a> in the <i>Amazon OpenSearch Service Developer Guide</i>.</p>',
    ),
  ),
  'WarmType?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The type of UltraWarm instance.'),
  ),
  'ZoneAwarenessEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      "Whether to enable zone awareness for the OpenSearch domain. When zone awareness is enabled, OpenSearch Service allocates the cluster's nodes and replica index shards across Availability Zones (AZs) in the same Region. This prevents data loss and minimizes downtime if a node or data center fails.",
    ),
  ),
  'DedicatedMasterType?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The hardware configuration of the computer that hosts the dedicated master node.</p> <p>If this attribute is specified, then <code>DedicatedMasterEnabled</code> must be <code>true</code>. </p>',
    ),
  ),
}).describe('Details about the configuration of an OpenSearch cluster.')

export type AwsOpenSearchServiceDomainClusterConfigDetails =
  typeof AwsOpenSearchServiceDomainClusterConfigDetailsSchema.infer

export const AwsOpenSearchServiceDomainDomainEndpointOptionsDetailsSchema = type({
  'CustomEndpointCertificateArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The ARN for the security certificate. The certificate is managed in ACM.',
    ),
  ),
  'CustomEndpointEnabled?': type(BooleanSchema).and(
    type('unknown').describe('Whether to enable a custom endpoint for the domain.'),
  ),
  'EnforceHTTPS?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether to require that all traffic to the domain arrive over HTTPS.',
    ),
  ),
  'CustomEndpoint?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The fully qualified URL for the custom endpoint.'),
  ),
  'TLSSecurityPolicy?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The TLS security policy to apply to the HTTPS endpoint of the OpenSearch domain.',
    ),
  ),
}).describe('Information about additional options for the domain endpoint.')

export type AwsOpenSearchServiceDomainDomainEndpointOptionsDetails =
  typeof AwsOpenSearchServiceDomainDomainEndpointOptionsDetailsSchema.infer

export const AwsOpenSearchServiceDomainVpcOptionsDetailsSchema = type({
  'SecurityGroupIds?': type(NonEmptyStringListSchema).and(
    type('unknown').describe(
      'The list of security group IDs that are associated with the VPC endpoints for the domain.',
    ),
  ),
  'SubnetIds?': type(NonEmptyStringListSchema).and(
    type('unknown').describe(
      'A list of subnet IDs that are associated with the VPC endpoints for the domain.',
    ),
  ),
}).describe(
  'Contains information that OpenSearch Service derives based on the <code>VPCOptions</code> for the domain.',
)

export type AwsOpenSearchServiceDomainVpcOptionsDetails =
  typeof AwsOpenSearchServiceDomainVpcOptionsDetailsSchema.infer

export const AwsOpenSearchServiceDomainLogPublishingOptionSchema = type({
  'CloudWatchLogsLogGroupArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ARN of the CloudWatch Logs group to publish the logs to.'),
  ),
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe('Whether the log publishing is enabled.'),
  ),
}).describe('Configuration details for a log publishing option.')

export type AwsOpenSearchServiceDomainLogPublishingOption =
  typeof AwsOpenSearchServiceDomainLogPublishingOptionSchema.infer

export const AwsOpenSearchServiceDomainLogPublishingOptionsDetailsSchema = type({
  'IndexSlowLogs?': type(AwsOpenSearchServiceDomainLogPublishingOptionSchema).and(
    type('unknown').describe('Configures the OpenSearch index logs publishing.'),
  ),
  'SearchSlowLogs?': type(AwsOpenSearchServiceDomainLogPublishingOptionSchema).and(
    type('unknown').describe('Configures the OpenSearch search slow log publishing.'),
  ),
  'AuditLogs?': type(AwsOpenSearchServiceDomainLogPublishingOptionSchema).and(
    type('unknown').describe('Configures the OpenSearch audit logs publishing.'),
  ),
}).describe('Configures the CloudWatch Logs to publish for the OpenSearch domain.')

export type AwsOpenSearchServiceDomainLogPublishingOptionsDetails =
  typeof AwsOpenSearchServiceDomainLogPublishingOptionsDetailsSchema.infer

export const AwsOpenSearchServiceDomainMasterUserOptionsDetailsSchema = type({
  'MasterUserArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the master user. '),
  ),
  'MasterUserName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The username for the master user. '),
  ),
  'MasterUserPassword?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The password for the master user. '),
  ),
}).describe('Specifies information about the master user of the domain. ')

export type AwsOpenSearchServiceDomainMasterUserOptionsDetails =
  typeof AwsOpenSearchServiceDomainMasterUserOptionsDetailsSchema.infer

export const AwsOpenSearchServiceDomainAdvancedSecurityOptionsDetailsSchema = type({
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe('Enables fine-grained access control. '),
  ),
  'InternalUserDatabaseEnabled?': type(BooleanSchema).and(
    type('unknown').describe('Enables the internal user database. '),
  ),
  'MasterUserOptions?': type(AwsOpenSearchServiceDomainMasterUserOptionsDetailsSchema).and(
    type('unknown').describe('Specifies information about the master user of the domain. '),
  ),
}).describe('Provides information about domain access control options. ')

export type AwsOpenSearchServiceDomainAdvancedSecurityOptionsDetails =
  typeof AwsOpenSearchServiceDomainAdvancedSecurityOptionsDetailsSchema.infer

export const AwsOpenSearchServiceDomainDetailsSchema = type({
  'Arn?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ARN of the OpenSearch Service domain.'),
  ),
  'AccessPolicies?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'IAM policy document that specifies the access policies for the OpenSearch Service domain.',
    ),
  ),
  'DomainName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the endpoint.'),
  ),
  'Id?': type(NonEmptyStringSchema).and(type('unknown').describe('The identifier of the domain.')),
  'DomainEndpoint?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The domain endpoint.'),
  ),
  'EngineVersion?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The version of the domain engine.'),
  ),
  'EncryptionAtRestOptions?': type(
    AwsOpenSearchServiceDomainEncryptionAtRestOptionsDetailsSchema,
  ).and(type('unknown').describe('Details about the configuration for encryption at rest.')),
  'NodeToNodeEncryptionOptions?': type(
    AwsOpenSearchServiceDomainNodeToNodeEncryptionOptionsDetailsSchema,
  ).and(type('unknown').describe('Details about the configuration for node-to-node encryption.')),
  'ServiceSoftwareOptions?': type(
    AwsOpenSearchServiceDomainServiceSoftwareOptionsDetailsSchema,
  ).and(
    type('unknown').describe(
      'Information about the status of a domain relative to the latest service software.',
    ),
  ),
  'ClusterConfig?': type(AwsOpenSearchServiceDomainClusterConfigDetailsSchema).and(
    type('unknown').describe('Details about the configuration of an OpenSearch cluster.'),
  ),
  'DomainEndpointOptions?': type(AwsOpenSearchServiceDomainDomainEndpointOptionsDetailsSchema).and(
    type('unknown').describe('Additional options for the domain endpoint.'),
  ),
  'VpcOptions?': type(AwsOpenSearchServiceDomainVpcOptionsDetailsSchema).and(
    type('unknown').describe(
      'Information that OpenSearch Service derives based on <code>VPCOptions</code> for the domain.',
    ),
  ),
  'LogPublishingOptions?': type(AwsOpenSearchServiceDomainLogPublishingOptionsDetailsSchema).and(
    type('unknown').describe(
      'Configures the CloudWatch Logs to publish for the OpenSearch domain.',
    ),
  ),
  'DomainEndpoints?': type(FieldMapSchema).and(
    type('unknown').describe(
      '<p>The domain endpoints. Used if the OpenSearch domain resides in a VPC.</p> <p>This is a map of key-value pairs. The key is always <code>vpc</code>. The value is the endpoint.</p>',
    ),
  ),
  'AdvancedSecurityOptions?': type(
    AwsOpenSearchServiceDomainAdvancedSecurityOptionsDetailsSchema,
  ).and(type('unknown').describe('Specifies options for fine-grained access control. ')),
}).describe('Information about an Amazon OpenSearch Service domain.')

export type AwsOpenSearchServiceDomainDetails = typeof AwsOpenSearchServiceDomainDetailsSchema.infer

export const AwsEc2VpcEndpointServiceServiceTypeDetailsSchema = type({
  'ServiceType?': type(NonEmptyStringSchema).and(type('unknown').describe('The type of service.')),
}).describe('The service type information for a VPC endpoint service.')

export type AwsEc2VpcEndpointServiceServiceTypeDetails =
  typeof AwsEc2VpcEndpointServiceServiceTypeDetailsSchema.infer

export const AwsEc2VpcEndpointServiceServiceTypeListSchema = type(
  AwsEc2VpcEndpointServiceServiceTypeDetailsSchema,
).array()

export type AwsEc2VpcEndpointServiceServiceTypeList =
  typeof AwsEc2VpcEndpointServiceServiceTypeListSchema.infer

export const AwsEc2VpcEndpointServiceDetailsSchema = type({
  'AcceptanceRequired?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether requests from other Amazon Web Services accounts to create an endpoint to the service must first be accepted.',
    ),
  ),
  'AvailabilityZones?': type(NonEmptyStringListSchema).and(
    type('unknown').describe('The Availability Zones where the service is available.'),
  ),
  'BaseEndpointDnsNames?': type(NonEmptyStringListSchema).and(
    type('unknown').describe('The DNS names for the service.'),
  ),
  'ManagesVpcEndpoints?': type(BooleanSchema).and(
    type('unknown').describe('Whether the service manages its VPC endpoints.'),
  ),
  'GatewayLoadBalancerArns?': type(NonEmptyStringListSchema).and(
    type('unknown').describe('The ARNs of the Gateway Load Balancers for the service.'),
  ),
  'NetworkLoadBalancerArns?': type(NonEmptyStringListSchema).and(
    type('unknown').describe('The ARNs of the Network Load Balancers for the service.'),
  ),
  'PrivateDnsName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The private DNS name for the service.'),
  ),
  'ServiceId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The identifier of the service.'),
  ),
  'ServiceName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the service.'),
  ),
  'ServiceState?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The current state of the service. Valid values are as follows:</p> <ul> <li> <p> <code>Available</code> </p> </li> <li> <p> <code>Deleted</code> </p> </li> <li> <p> <code>Deleting</code> </p> </li> <li> <p> <code>Failed</code> </p> </li> <li> <p> <code>Pending</code> </p> </li> </ul>',
    ),
  ),
  'ServiceType?': type(AwsEc2VpcEndpointServiceServiceTypeListSchema).and(
    type('unknown').describe('The types for the service.'),
  ),
}).describe('Contains details about the service configuration for a VPC endpoint service.')

export type AwsEc2VpcEndpointServiceDetails = typeof AwsEc2VpcEndpointServiceDetailsSchema.infer

export const AwsXrayEncryptionConfigDetailsSchema = type({
  'KeyId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The identifier of the KMS key that is used for encryption. Provided if <code>Type</code> is <code>KMS</code>.',
    ),
  ),
  'Status?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The current status of the encryption configuration. Valid values are <code>ACTIVE</code> or <code>UPDATING</code>.</p> <p>When <code>Status</code> is equal to <code>UPDATING</code>, X-Ray might use both the old and new encryption.</p>',
    ),
  ),
  'Type?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The type of encryption. <code>KMS</code> indicates that the encryption uses KMS keys. <code>NONE</code> indicates the default encryption.',
    ),
  ),
}).describe('Information about the encryption configuration for X-Ray.')

export type AwsXrayEncryptionConfigDetails = typeof AwsXrayEncryptionConfigDetailsSchema.infer

export const AwsWafRateBasedRuleMatchPredicateSchema = type({
  'DataId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The unique identifier for the predicate.'),
  ),
  'Negated?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>If set to <code>true</code>, then the rule actions are performed on requests that match the predicate settings.</p> <p>If set to <code>false</code>, then the rule actions are performed on all requests except those that match the predicate settings. </p>',
    ),
  ),
  'Type?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The type of predicate. Valid values are as follows:</p> <ul> <li> <p> <code>ByteMatch</code> </p> </li> <li> <p> <code>GeoMatch</code> </p> </li> <li> <p> <code>IPMatch</code> </p> </li> <li> <p> <code>RegexMatch</code> </p> </li> <li> <p> <code>SizeConstraint</code> </p> </li> <li> <p> <code>SqlInjectionMatch</code> </p> </li> <li> <p> <code>XssMatch</code> </p> </li> </ul>',
    ),
  ),
}).describe(
  'A match predicate. A predicate might look for characteristics such as specific IP addresses, geographic locations, or sizes.',
)

export type AwsWafRateBasedRuleMatchPredicate = typeof AwsWafRateBasedRuleMatchPredicateSchema.infer

export const AwsWafRateBasedRuleMatchPredicateListSchema = type(
  AwsWafRateBasedRuleMatchPredicateSchema,
).array()

export type AwsWafRateBasedRuleMatchPredicateList =
  typeof AwsWafRateBasedRuleMatchPredicateListSchema.infer

export const AwsWafRateBasedRuleDetailsSchema = type({
  'MetricName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the metrics for the rate-based rule.'),
  ),
  'Name?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the rate-based rule.'),
  ),
  'RateKey?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The field that WAF uses to determine whether requests are likely arriving from single source and are subject to rate monitoring.',
    ),
  ),
  'RateLimit?': type(LongSchema).and(
    type('unknown').describe(
      'The maximum number of requests that have an identical value for the field specified in <code>RateKey</code> that are allowed within a five-minute period. If the number of requests exceeds <code>RateLimit</code> and the other predicates specified in the rule are met, WAF triggers the action for the rule.',
    ),
  ),
  'RuleId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The unique identifier for the rate-based rule.'),
  ),
  'MatchPredicates?': type(AwsWafRateBasedRuleMatchPredicateListSchema).and(
    type('unknown').describe('The predicates to include in the rate-based rule.'),
  ),
}).describe(
  'Details about a rate-based rule for global resources. A rate-based rule provides settings to indicate when to allow, block, or count a request. Rate-based rules include the number of requests that arrive over a specified period of time.',
)

export type AwsWafRateBasedRuleDetails = typeof AwsWafRateBasedRuleDetailsSchema.infer

export const AwsWafRegionalRateBasedRuleMatchPredicateSchema = type({
  'DataId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The unique identifier for the predicate.'),
  ),
  'Negated?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>If set to <code>true</code>, then the rule actions are performed on requests that match the predicate settings.</p> <p>If set to <code>false</code>, then the rule actions are performed on all requests except those that match the predicate settings.</p>',
    ),
  ),
  'Type?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The type of predicate. Valid values are as follows:</p> <ul> <li> <p> <code>ByteMatch</code> </p> </li> <li> <p> <code>GeoMatch</code> </p> </li> <li> <p> <code>IPMatch</code> </p> </li> <li> <p> <code>RegexMatch</code> </p> </li> <li> <p> <code>SizeConstraint</code> </p> </li> <li> <p> <code>SqlInjectionMatch</code> </p> </li> <li> <p> <code>XssMatch</code> </p> </li> </ul>',
    ),
  ),
}).describe(
  'Details for a match predicate. A predicate might look for characteristics such as specific IP addresses, geographic locations, or sizes.',
)

export type AwsWafRegionalRateBasedRuleMatchPredicate =
  typeof AwsWafRegionalRateBasedRuleMatchPredicateSchema.infer

export const AwsWafRegionalRateBasedRuleMatchPredicateListSchema = type(
  AwsWafRegionalRateBasedRuleMatchPredicateSchema,
).array()

export type AwsWafRegionalRateBasedRuleMatchPredicateList =
  typeof AwsWafRegionalRateBasedRuleMatchPredicateListSchema.infer

export const AwsWafRegionalRateBasedRuleDetailsSchema = type({
  'MetricName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the metrics for the rate-based rule.'),
  ),
  'Name?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the rate-based rule.'),
  ),
  'RateKey?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The field that WAF uses to determine whether requests are likely arriving from single source and are subject to rate monitoring.',
    ),
  ),
  'RateLimit?': type(LongSchema).and(
    type('unknown').describe(
      'The maximum number of requests that have an identical value for the field specified in <code>RateKey</code> that are allowed within a five-minute period. If the number of requests exceeds <code>RateLimit</code> and the other predicates specified in the rule are met, WAF triggers the action for the rule.',
    ),
  ),
  'RuleId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The unique identifier for the rate-based rule.'),
  ),
  'MatchPredicates?': type(AwsWafRegionalRateBasedRuleMatchPredicateListSchema).and(
    type('unknown').describe('The predicates to include in the rate-based rule.'),
  ),
}).describe(
  'contains details about a rate-based rule for Regional resources. A rate-based rule provides settings to indicate when to allow, block, or count a request. Rate-based rules include the number of requests that arrive over a specified period of time.',
)

export type AwsWafRegionalRateBasedRuleDetails =
  typeof AwsWafRegionalRateBasedRuleDetailsSchema.infer

export const AwsEcrRepositoryImageScanningConfigurationDetailsSchema = type({
  'ScanOnPush?': type(BooleanSchema).and(
    type('unknown').describe('Whether to scan images after they are pushed to a repository.'),
  ),
}).describe('The image scanning configuration for a repository.')

export type AwsEcrRepositoryImageScanningConfigurationDetails =
  typeof AwsEcrRepositoryImageScanningConfigurationDetailsSchema.infer

export const AwsEcrRepositoryLifecyclePolicyDetailsSchema = type({
  'LifecyclePolicyText?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The text of the lifecycle policy.'),
  ),
  'RegistryId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account identifier that is associated with the registry that contains the repository.',
    ),
  ),
}).describe('Information about the lifecycle policy for the repository.')

export type AwsEcrRepositoryLifecyclePolicyDetails =
  typeof AwsEcrRepositoryLifecyclePolicyDetailsSchema.infer

export const AwsEcrRepositoryDetailsSchema = type({
  'Arn?': type(NonEmptyStringSchema).and(type('unknown').describe('The ARN of the repository.')),
  'ImageScanningConfiguration?': type(AwsEcrRepositoryImageScanningConfigurationDetailsSchema).and(
    type('unknown').describe('The image scanning configuration for a repository.'),
  ),
  'ImageTagMutability?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The tag mutability setting for the repository. Valid values are <code>IMMUTABLE</code> or <code>MUTABLE</code>.',
    ),
  ),
  'LifecyclePolicy?': type(AwsEcrRepositoryLifecyclePolicyDetailsSchema).and(
    type('unknown').describe('Information about the lifecycle policy for the repository.'),
  ),
  'RepositoryName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the repository.'),
  ),
  'RepositoryPolicyText?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The text of the repository policy.'),
  ),
}).describe('Provides information about an Amazon Elastic Container Registry repository.')

export type AwsEcrRepositoryDetails = typeof AwsEcrRepositoryDetailsSchema.infer

export const AwsEksClusterResourcesVpcConfigDetailsSchema = type({
  'SecurityGroupIds?': type(NonEmptyStringListSchema).and(
    type('unknown').describe(
      'The security groups that are associated with the cross-account elastic network interfaces that are used to allow communication between your nodes and the Amazon EKS control plane.',
    ),
  ),
  'SubnetIds?': type(NonEmptyStringListSchema).and(
    type('unknown').describe('The subnets that are associated with the cluster.'),
  ),
  'EndpointPublicAccess?': type(BooleanSchema).and(
    type('unknown').describe(
      " Indicates whether the Amazon EKS public API server endpoint is turned on. If the Amazon EKS public API server endpoint is turned off, your cluster's Kubernetes API server can only receive requests that originate from within the cluster VPC. ",
    ),
  ),
}).describe('Information about the VPC configuration used by the cluster control plane.')

export type AwsEksClusterResourcesVpcConfigDetails =
  typeof AwsEksClusterResourcesVpcConfigDetailsSchema.infer

export const AwsEksClusterLoggingClusterLoggingDetailsSchema = type({
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether the logging types that are listed in <code>Types</code> are enabled.',
    ),
  ),
  'Types?': type(NonEmptyStringListSchema).and(
    type('unknown').describe(
      '<p>A list of logging types. Valid values are as follows:</p> <ul> <li> <p> <code>api</code> </p> </li> <li> <p> <code>audit</code> </p> </li> <li> <p> <code>authenticator</code> </p> </li> <li> <p> <code>controllerManager</code> </p> </li> <li> <p> <code>scheduler</code> </p> </li> </ul>',
    ),
  ),
}).describe('Details for a cluster logging configuration.')

export type AwsEksClusterLoggingClusterLoggingDetails =
  typeof AwsEksClusterLoggingClusterLoggingDetailsSchema.infer

export const AwsEksClusterLoggingClusterLoggingListSchema = type(
  AwsEksClusterLoggingClusterLoggingDetailsSchema,
).array()

export type AwsEksClusterLoggingClusterLoggingList =
  typeof AwsEksClusterLoggingClusterLoggingListSchema.infer

export const AwsEksClusterLoggingDetailsSchema = type({
  'ClusterLogging?': type(AwsEksClusterLoggingClusterLoggingListSchema).and(
    type('unknown').describe('Cluster logging configurations.'),
  ),
}).describe('The logging configuration for an Amazon EKS cluster.')

export type AwsEksClusterLoggingDetails = typeof AwsEksClusterLoggingDetailsSchema.infer

export const AwsEksClusterDetailsSchema = type({
  'Arn?': type(NonEmptyStringSchema).and(type('unknown').describe('The ARN of the cluster.')),
  'CertificateAuthorityData?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The certificate authority data for the cluster.'),
  ),
  'ClusterStatus?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The status of the cluster. Valid values are as follows:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATING</code> </p> </li> <li> <p> <code>DELETING</code> </p> </li> <li> <p> <code>FAILED</code> </p> </li> <li> <p> <code>PENDING</code> </p> </li> <li> <p> <code>UPDATING</code> </p> </li> </ul>',
    ),
  ),
  'Endpoint?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The endpoint for the Amazon EKS API server.'),
  ),
  'Name?': type(NonEmptyStringSchema).and(type('unknown').describe('The name of the cluster.')),
  'ResourcesVpcConfig?': type(AwsEksClusterResourcesVpcConfigDetailsSchema).and(
    type('unknown').describe('The VPC configuration used by the cluster control plane.'),
  ),
  'RoleArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The ARN of the IAM role that provides permissions for the Amazon EKS control plane to make calls to Amazon Web Services API operations on your behalf.',
    ),
  ),
  'Version?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The Amazon EKS server version for the cluster.'),
  ),
  'Logging?': type(AwsEksClusterLoggingDetailsSchema).and(
    type('unknown').describe('The logging configuration for the cluster.'),
  ),
}).describe('Provides details about an Amazon EKS cluster.')

export type AwsEksClusterDetails = typeof AwsEksClusterDetailsSchema.infer

export const FirewallPolicyStatefulRuleGroupReferencesDetailsSchema = type({
  'ResourceArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ARN of the stateful rule group.'),
  ),
}).describe('A stateful rule group that is used by the firewall policy.')

export type FirewallPolicyStatefulRuleGroupReferencesDetails =
  typeof FirewallPolicyStatefulRuleGroupReferencesDetailsSchema.infer

export const FirewallPolicyStatefulRuleGroupReferencesListSchema = type(
  FirewallPolicyStatefulRuleGroupReferencesDetailsSchema,
).array()

export type FirewallPolicyStatefulRuleGroupReferencesList =
  typeof FirewallPolicyStatefulRuleGroupReferencesListSchema.infer

export const StatelessCustomPublishMetricActionDimensionSchema = type({
  'Value?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The value to use for the custom metric dimension.'),
  ),
}).describe('Defines a CloudWatch dimension value to publish.')

export type StatelessCustomPublishMetricActionDimension =
  typeof StatelessCustomPublishMetricActionDimensionSchema.infer

export const StatelessCustomPublishMetricActionDimensionsListSchema = type(
  StatelessCustomPublishMetricActionDimensionSchema,
).array()

export type StatelessCustomPublishMetricActionDimensionsList =
  typeof StatelessCustomPublishMetricActionDimensionsListSchema.infer

export const StatelessCustomPublishMetricActionSchema = type({
  'Dimensions?': type(StatelessCustomPublishMetricActionDimensionsListSchema).and(
    type('unknown').describe('Defines CloudWatch dimension values to publish.'),
  ),
}).describe('Information about metrics to publish to CloudWatch.')

export type StatelessCustomPublishMetricAction =
  typeof StatelessCustomPublishMetricActionSchema.infer

export const StatelessCustomActionDefinitionSchema = type({
  'PublishMetricAction?': type(StatelessCustomPublishMetricActionSchema).and(
    type('unknown').describe('Information about metrics to publish to CloudWatch.'),
  ),
}).describe('The definition of a custom action that can be used for stateless packet handling.')

export type StatelessCustomActionDefinition = typeof StatelessCustomActionDefinitionSchema.infer

export const FirewallPolicyStatelessCustomActionsDetailsSchema = type({
  'ActionDefinition?': type(StatelessCustomActionDefinitionSchema).and(
    type('unknown').describe('The definition of the custom action.'),
  ),
  'ActionName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the custom action.'),
  ),
}).describe('A custom action that can be used for stateless packet handling.')

export type FirewallPolicyStatelessCustomActionsDetails =
  typeof FirewallPolicyStatelessCustomActionsDetailsSchema.infer

export const FirewallPolicyStatelessCustomActionsListSchema = type(
  FirewallPolicyStatelessCustomActionsDetailsSchema,
).array()

export type FirewallPolicyStatelessCustomActionsList =
  typeof FirewallPolicyStatelessCustomActionsListSchema.infer

export const FirewallPolicyStatelessRuleGroupReferencesDetailsSchema = type({
  'Priority?': type(IntegerSchema).and(
    type('unknown').describe('The order in which to run the stateless rule group.'),
  ),
  'ResourceArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ARN of the stateless rule group.'),
  ),
}).describe('A stateless rule group that is used by the firewall policy.')

export type FirewallPolicyStatelessRuleGroupReferencesDetails =
  typeof FirewallPolicyStatelessRuleGroupReferencesDetailsSchema.infer

export const FirewallPolicyStatelessRuleGroupReferencesListSchema = type(
  FirewallPolicyStatelessRuleGroupReferencesDetailsSchema,
).array()

export type FirewallPolicyStatelessRuleGroupReferencesList =
  typeof FirewallPolicyStatelessRuleGroupReferencesListSchema.infer

export const FirewallPolicyDetailsSchema = type({
  'StatefulRuleGroupReferences?': type(FirewallPolicyStatefulRuleGroupReferencesListSchema).and(
    type('unknown').describe('The stateful rule groups that are used in the firewall policy.'),
  ),
  'StatelessCustomActions?': type(FirewallPolicyStatelessCustomActionsListSchema).and(
    type('unknown').describe(
      "The custom action definitions that are available to use in the firewall policy's <code>StatelessDefaultActions</code> setting.",
    ),
  ),
  'StatelessDefaultActions?': type(NonEmptyStringListSchema).and(
    type('unknown').describe(
      "<p>The actions to take on a packet if it doesn't match any of the stateless rules in the policy.</p> <p>You must specify a standard action (<code>aws:pass</code>, <code>aws:drop</code>, <code>aws:forward_to_sfe</code>), and can optionally include a custom action from <code>StatelessCustomActions</code>. </p>",
    ),
  ),
  'StatelessFragmentDefaultActions?': type(NonEmptyStringListSchema).and(
    type('unknown').describe(
      "<p>The actions to take on a fragmented UDP packet if it doesn't match any of the stateless rules in the policy.</p> <p>You must specify a standard action (<code>aws:pass</code>, <code>aws:drop</code>, <code>aws:forward_to_sfe</code>), and can optionally include a custom action from <code>StatelessCustomActions</code>. </p>",
    ),
  ),
  'StatelessRuleGroupReferences?': type(FirewallPolicyStatelessRuleGroupReferencesListSchema).and(
    type('unknown').describe('The stateless rule groups that are used in the firewall policy.'),
  ),
}).describe('Defines the behavior of the firewall.')

export type FirewallPolicyDetails = typeof FirewallPolicyDetailsSchema.infer

export const AwsNetworkFirewallFirewallPolicyDetailsSchema = type({
  'FirewallPolicy?': type(FirewallPolicyDetailsSchema).and(
    type('unknown').describe('The firewall policy configuration.'),
  ),
  'FirewallPolicyArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ARN of the firewall policy.'),
  ),
  'FirewallPolicyId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The identifier of the firewall policy.'),
  ),
  'FirewallPolicyName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the firewall policy.'),
  ),
  'Description?': type(NonEmptyStringSchema).and(
    type('unknown').describe('A description of the firewall policy.'),
  ),
}).describe(
  'Details about a firewall policy. A firewall policy defines the behavior of a network firewall.',
)

export type AwsNetworkFirewallFirewallPolicyDetails =
  typeof AwsNetworkFirewallFirewallPolicyDetailsSchema.infer

export const AwsNetworkFirewallFirewallSubnetMappingsDetailsSchema = type({
  'SubnetId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The identifier of the subnet'),
  ),
}).describe('A public subnet that Network Firewall uses for the firewall.')

export type AwsNetworkFirewallFirewallSubnetMappingsDetails =
  typeof AwsNetworkFirewallFirewallSubnetMappingsDetailsSchema.infer

export const AwsNetworkFirewallFirewallSubnetMappingsListSchema = type(
  AwsNetworkFirewallFirewallSubnetMappingsDetailsSchema,
).array()

export type AwsNetworkFirewallFirewallSubnetMappingsList =
  typeof AwsNetworkFirewallFirewallSubnetMappingsListSchema.infer

export const AwsNetworkFirewallFirewallDetailsSchema = type({
  'DeleteProtection?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether the firewall is protected from deletion. If set to <code>true</code>, then the firewall cannot be deleted.',
    ),
  ),
  'Description?': type(NonEmptyStringSchema).and(
    type('unknown').describe('A description of the firewall.'),
  ),
  'FirewallArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ARN of the firewall.'),
  ),
  'FirewallId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The identifier of the firewall.'),
  ),
  'FirewallName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('A descriptive name of the firewall.'),
  ),
  'FirewallPolicyArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ARN of the firewall policy.'),
  ),
  'FirewallPolicyChangeProtection?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether the firewall is protected from a change to the firewall policy. If set to <code>true</code>, you cannot associate a different policy with the firewall.',
    ),
  ),
  'SubnetChangeProtection?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether the firewall is protected from a change to the subnet associations. If set to <code>true</code>, you cannot map different subnets to the firewall.',
    ),
  ),
  'SubnetMappings?': type(AwsNetworkFirewallFirewallSubnetMappingsListSchema).and(
    type('unknown').describe(
      'The public subnets that Network Firewall uses for the firewall. Each subnet must belong to a different Availability Zone.',
    ),
  ),
  'VpcId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The identifier of the VPC where the firewall is used.'),
  ),
}).describe('Details about an Network Firewall firewall.')

export type AwsNetworkFirewallFirewallDetails = typeof AwsNetworkFirewallFirewallDetailsSchema.infer

export const RuleGroupVariablesIpSetsDetailsSchema = type({
  'Definition?': type(NonEmptyStringListSchema).and(
    type('unknown').describe('The list of IP addresses and ranges.'),
  ),
}).describe('A list of IP addresses and address ranges, in CIDR notation.')

export type RuleGroupVariablesIpSetsDetails = typeof RuleGroupVariablesIpSetsDetailsSchema.infer

export const RuleGroupVariablesPortSetsDetailsSchema = type({
  'Definition?': type(NonEmptyStringListSchema).and(
    type('unknown').describe('The list of port ranges.'),
  ),
}).describe('A list of port ranges.')

export type RuleGroupVariablesPortSetsDetails = typeof RuleGroupVariablesPortSetsDetailsSchema.infer

export const RuleGroupVariablesSchema = type({
  'IpSets?': type(RuleGroupVariablesIpSetsDetailsSchema).and(
    type('unknown').describe('A list of IP addresses and address ranges, in CIDR notation.'),
  ),
  'PortSets?': type(RuleGroupVariablesPortSetsDetailsSchema).and(
    type('unknown').describe('A list of port ranges.'),
  ),
}).describe('Additional settings to use in the specified rules.')

export type RuleGroupVariables = typeof RuleGroupVariablesSchema.infer

export const RuleGroupSourceListDetailsSchema = type({
  'GeneratedRulesType?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'Indicates whether to allow or deny access to the domains listed in <code>Targets</code>.',
    ),
  ),
  'TargetTypes?': type(NonEmptyStringListSchema).and(
    type('unknown').describe(
      'The protocols that you want to inspect. Specify <code>LS_SNI</code> for HTTPS. Specify <code>HTTP_HOST</code> for HTTP. You can specify either or both.',
    ),
  ),
  'Targets?': type(NonEmptyStringListSchema).and(
    type('unknown').describe(
      "The domains that you want to inspect for in your traffic flows. You can provide full domain names, or use the '.' prefix as a wildcard. For example, <code>.example.com</code> matches all domains that end with <code>example.com</code>.",
    ),
  ),
}).describe('Stateful inspection criteria for a domain list rule group.')

export type RuleGroupSourceListDetails = typeof RuleGroupSourceListDetailsSchema.infer

export const RuleGroupSourceStatefulRulesHeaderDetailsSchema = type({
  'Destination?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The destination IP address or address range to inspect for, in CIDR notation. To match with any address, specify <code>ANY</code>.',
    ),
  ),
  'DestinationPort?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The destination port to inspect for. You can specify an individual port, such as <code>1994</code>. You also can specify a port range, such as <code>1990:1994</code>. To match with any port, specify <code>ANY</code>.',
    ),
  ),
  'Direction?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The direction of traffic flow to inspect. If set to <code>ANY</code>, the inspection matches bidirectional traffic, both from the source to the destination and from the destination to the source. If set to <code>FORWARD</code>, the inspection only matches traffic going from the source to the destination.',
    ),
  ),
  'Protocol?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The protocol to inspect for. To inspector for all protocols, use <code>IP</code>.',
    ),
  ),
  'Source?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The source IP address or address range to inspect for, in CIDR notation. To match with any address, specify <code>ANY</code>.',
    ),
  ),
  'SourcePort?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The source port to inspect for. You can specify an individual port, such as <code>1994</code>. You also can specify a port range, such as <code>1990:1994</code>. To match with any port, specify <code>ANY</code>.',
    ),
  ),
}).describe('The inspection criteria for a stateful rule.')

export type RuleGroupSourceStatefulRulesHeaderDetails =
  typeof RuleGroupSourceStatefulRulesHeaderDetailsSchema.infer

export const RuleGroupSourceStatefulRulesRuleOptionsSettingsListSchema =
  type(NonEmptyStringSchema).array()

export type RuleGroupSourceStatefulRulesRuleOptionsSettingsList =
  typeof RuleGroupSourceStatefulRulesRuleOptionsSettingsListSchema.infer

export const RuleGroupSourceStatefulRulesOptionsDetailsSchema = type({
  'Keyword?': type(NonEmptyStringSchema).and(type('unknown').describe('A keyword to look for.')),
  'Settings?': type(RuleGroupSourceStatefulRulesRuleOptionsSettingsListSchema).and(
    type('unknown').describe('A list of settings.'),
  ),
}).describe('A rule option for a stateful rule.')

export type RuleGroupSourceStatefulRulesOptionsDetails =
  typeof RuleGroupSourceStatefulRulesOptionsDetailsSchema.infer

export const RuleGroupSourceStatefulRulesOptionsListSchema = type(
  RuleGroupSourceStatefulRulesOptionsDetailsSchema,
).array()

export type RuleGroupSourceStatefulRulesOptionsList =
  typeof RuleGroupSourceStatefulRulesOptionsListSchema.infer

export const RuleGroupSourceStatefulRulesDetailsSchema = type({
  'Action?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'Defines what Network Firewall should do with the packets in a traffic flow when the flow matches the stateful rule criteria.',
    ),
  ),
  'Header?': type(RuleGroupSourceStatefulRulesHeaderDetailsSchema).and(
    type('unknown').describe('The stateful inspection criteria for the rule.'),
  ),
  'RuleOptions?': type(RuleGroupSourceStatefulRulesOptionsListSchema).and(
    type('unknown').describe('Additional options for the rule.'),
  ),
}).describe('A Suricata rule specification.')

export type RuleGroupSourceStatefulRulesDetails =
  typeof RuleGroupSourceStatefulRulesDetailsSchema.infer

export const RuleGroupSourceStatefulRulesListSchema = type(
  RuleGroupSourceStatefulRulesDetailsSchema,
).array()

export type RuleGroupSourceStatefulRulesList = typeof RuleGroupSourceStatefulRulesListSchema.infer

export const RuleGroupSourceCustomActionsDetailsSchema = type({
  'ActionDefinition?': type(StatelessCustomActionDefinitionSchema).and(
    type('unknown').describe('The definition of a custom action.'),
  ),
  'ActionName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('A descriptive name of the custom action.'),
  ),
}).describe(
  'A custom action definition. A custom action is an optional, non-standard action to use for stateless packet handling.',
)

export type RuleGroupSourceCustomActionsDetails =
  typeof RuleGroupSourceCustomActionsDetailsSchema.infer

export const RuleGroupSourceCustomActionsListSchema = type(
  RuleGroupSourceCustomActionsDetailsSchema,
).array()

export type RuleGroupSourceCustomActionsList = typeof RuleGroupSourceCustomActionsListSchema.infer

export const RuleGroupSourceStatelessRuleMatchAttributesDestinationPortsSchema = type({
  'FromPort?': type(IntegerSchema).and(
    type('unknown').describe('The starting port value for the port range.'),
  ),
  'ToPort?': type(IntegerSchema).and(
    type('unknown').describe('The ending port value for the port range.'),
  ),
}).describe('A port range to specify the destination ports to inspect for.')

export type RuleGroupSourceStatelessRuleMatchAttributesDestinationPorts =
  typeof RuleGroupSourceStatelessRuleMatchAttributesDestinationPortsSchema.infer

export const RuleGroupSourceStatelessRuleMatchAttributesDestinationPortsListSchema = type(
  RuleGroupSourceStatelessRuleMatchAttributesDestinationPortsSchema,
).array()

export type RuleGroupSourceStatelessRuleMatchAttributesDestinationPortsList =
  typeof RuleGroupSourceStatelessRuleMatchAttributesDestinationPortsListSchema.infer

export const RuleGroupSourceStatelessRuleMatchAttributesDestinationsSchema = type({
  'AddressDefinition?': type(NonEmptyStringSchema).and(
    type('unknown').describe('An IP address or a block of IP addresses.'),
  ),
}).describe('A destination IP address or range.')

export type RuleGroupSourceStatelessRuleMatchAttributesDestinations =
  typeof RuleGroupSourceStatelessRuleMatchAttributesDestinationsSchema.infer

export const RuleGroupSourceStatelessRuleMatchAttributesDestinationsListSchema = type(
  RuleGroupSourceStatelessRuleMatchAttributesDestinationsSchema,
).array()

export type RuleGroupSourceStatelessRuleMatchAttributesDestinationsList =
  typeof RuleGroupSourceStatelessRuleMatchAttributesDestinationsListSchema.infer

export const RuleGroupSourceStatelessRuleMatchAttributesProtocolsListSchema =
  type(IntegerSchema).array()

export type RuleGroupSourceStatelessRuleMatchAttributesProtocolsList =
  typeof RuleGroupSourceStatelessRuleMatchAttributesProtocolsListSchema.infer

export const RuleGroupSourceStatelessRuleMatchAttributesSourcePortsSchema = type({
  'FromPort?': type(IntegerSchema).and(
    type('unknown').describe('The starting port value for the port range.'),
  ),
  'ToPort?': type(IntegerSchema).and(
    type('unknown').describe('The ending port value for the port range.'),
  ),
}).describe('A port range to specify the source ports to inspect for.')

export type RuleGroupSourceStatelessRuleMatchAttributesSourcePorts =
  typeof RuleGroupSourceStatelessRuleMatchAttributesSourcePortsSchema.infer

export const RuleGroupSourceStatelessRuleMatchAttributesSourcePortsListSchema = type(
  RuleGroupSourceStatelessRuleMatchAttributesSourcePortsSchema,
).array()

export type RuleGroupSourceStatelessRuleMatchAttributesSourcePortsList =
  typeof RuleGroupSourceStatelessRuleMatchAttributesSourcePortsListSchema.infer

export const RuleGroupSourceStatelessRuleMatchAttributesSourcesSchema = type({
  'AddressDefinition?': type(NonEmptyStringSchema).and(
    type('unknown').describe('An IP address or a block of IP addresses.'),
  ),
}).describe('A source IP addresses and address range to inspect for.')

export type RuleGroupSourceStatelessRuleMatchAttributesSources =
  typeof RuleGroupSourceStatelessRuleMatchAttributesSourcesSchema.infer

export const RuleGroupSourceStatelessRuleMatchAttributesSourcesListSchema = type(
  RuleGroupSourceStatelessRuleMatchAttributesSourcesSchema,
).array()

export type RuleGroupSourceStatelessRuleMatchAttributesSourcesList =
  typeof RuleGroupSourceStatelessRuleMatchAttributesSourcesListSchema.infer

export const RuleGroupSourceStatelessRuleMatchAttributesTcpFlagsSchema = type({
  'Flags?': type(NonEmptyStringListSchema).and(
    type('unknown').describe(
      'Defines the flags from the <code>Masks</code> setting that must be set in order for the packet to match. Flags that are listed must be set. Flags that are not listed must not be set.',
    ),
  ),
  'Masks?': type(NonEmptyStringListSchema).and(
    type('unknown').describe(
      'The set of flags to consider in the inspection. If not specified, then all flags are inspected.',
    ),
  ),
}).describe('A set of TCP flags and masks to inspect for.')

export type RuleGroupSourceStatelessRuleMatchAttributesTcpFlags =
  typeof RuleGroupSourceStatelessRuleMatchAttributesTcpFlagsSchema.infer

export const RuleGroupSourceStatelessRuleMatchAttributesTcpFlagsListSchema = type(
  RuleGroupSourceStatelessRuleMatchAttributesTcpFlagsSchema,
).array()

export type RuleGroupSourceStatelessRuleMatchAttributesTcpFlagsList =
  typeof RuleGroupSourceStatelessRuleMatchAttributesTcpFlagsListSchema.infer

export const RuleGroupSourceStatelessRuleMatchAttributesSchema = type({
  'DestinationPorts?': type(
    RuleGroupSourceStatelessRuleMatchAttributesDestinationPortsListSchema,
  ).and(
    type('unknown').describe(
      'A list of port ranges to specify the destination ports to inspect for.',
    ),
  ),
  'Destinations?': type(RuleGroupSourceStatelessRuleMatchAttributesDestinationsListSchema).and(
    type('unknown').describe(
      'The destination IP addresses and address ranges to inspect for, in CIDR notation.',
    ),
  ),
  'Protocols?': type(RuleGroupSourceStatelessRuleMatchAttributesProtocolsListSchema).and(
    type('unknown').describe('The protocols to inspect for.'),
  ),
  'SourcePorts?': type(RuleGroupSourceStatelessRuleMatchAttributesSourcePortsListSchema).and(
    type('unknown').describe('A list of port ranges to specify the source ports to inspect for.'),
  ),
  'Sources?': type(RuleGroupSourceStatelessRuleMatchAttributesSourcesListSchema).and(
    type('unknown').describe(
      'The source IP addresses and address ranges to inspect for, in CIDR notation.',
    ),
  ),
  'TcpFlags?': type(RuleGroupSourceStatelessRuleMatchAttributesTcpFlagsListSchema).and(
    type('unknown').describe('The TCP flags and masks to inspect for.'),
  ),
}).describe('Criteria for the stateless rule.')

export type RuleGroupSourceStatelessRuleMatchAttributes =
  typeof RuleGroupSourceStatelessRuleMatchAttributesSchema.infer

export const RuleGroupSourceStatelessRuleDefinitionSchema = type({
  'Actions?': type(NonEmptyStringListSchema).and(
    type('unknown').describe(
      "The actions to take on a packet that matches one of the stateless rule definition's match attributes. You must specify a standard action (<code>aws:pass</code>, <code>aws:drop</code>, or <code>aws:forward_to_sfe</code>). You can then add custom actions.",
    ),
  ),
  'MatchAttributes?': type(RuleGroupSourceStatelessRuleMatchAttributesSchema).and(
    type('unknown').describe(
      'The criteria for Network Firewall to use to inspect an individual packet in a stateless rule inspection.',
    ),
  ),
}).describe('The definition of the stateless rule.')

export type RuleGroupSourceStatelessRuleDefinition =
  typeof RuleGroupSourceStatelessRuleDefinitionSchema.infer

export const RuleGroupSourceStatelessRulesDetailsSchema = type({
  'Priority?': type(IntegerSchema).and(
    type('unknown').describe(
      'Indicates the order in which to run this rule relative to all of the rules in the stateless rule group.',
    ),
  ),
  'RuleDefinition?': type(RuleGroupSourceStatelessRuleDefinitionSchema).and(
    type('unknown').describe('Provides the definition of the stateless rule.'),
  ),
}).describe('A stateless rule in the rule group.')

export type RuleGroupSourceStatelessRulesDetails =
  typeof RuleGroupSourceStatelessRulesDetailsSchema.infer

export const RuleGroupSourceStatelessRulesListSchema = type(
  RuleGroupSourceStatelessRulesDetailsSchema,
).array()

export type RuleGroupSourceStatelessRulesList = typeof RuleGroupSourceStatelessRulesListSchema.infer

export const RuleGroupSourceStatelessRulesAndCustomActionsDetailsSchema = type({
  'CustomActions?': type(RuleGroupSourceCustomActionsListSchema).and(
    type('unknown').describe('Custom actions for the rule group.'),
  ),
  'StatelessRules?': type(RuleGroupSourceStatelessRulesListSchema).and(
    type('unknown').describe('Stateless rules for the rule group.'),
  ),
}).describe('Stateless rules and custom actions for a stateless rule group.')

export type RuleGroupSourceStatelessRulesAndCustomActionsDetails =
  typeof RuleGroupSourceStatelessRulesAndCustomActionsDetailsSchema.infer

export const RuleGroupSourceSchema = type({
  'RulesSourceList?': type(RuleGroupSourceListDetailsSchema).and(
    type('unknown').describe(
      'Stateful inspection criteria for a domain list rule group. A domain list rule group determines access by specific protocols to specific domains.',
    ),
  ),
  'RulesString?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'Stateful inspection criteria, provided in Suricata compatible intrusion prevention system (IPS) rules.',
    ),
  ),
  'StatefulRules?': type(RuleGroupSourceStatefulRulesListSchema).and(
    type('unknown').describe('Suricata rule specifications.'),
  ),
  'StatelessRulesAndCustomActions?': type(
    RuleGroupSourceStatelessRulesAndCustomActionsDetailsSchema,
  ).and(
    type('unknown').describe(
      'The stateless rules and custom actions used by a stateless rule group.',
    ),
  ),
}).describe('The rules and actions for the rule group.')

export type RuleGroupSource = typeof RuleGroupSourceSchema.infer

export const RuleGroupDetailsSchema = type({
  'RuleVariables?': type(RuleGroupVariablesSchema).and(
    type('unknown').describe('Additional settings to use in the specified rules.'),
  ),
  'RulesSource?': type(RuleGroupSourceSchema).and(
    type('unknown').describe(
      '<p>The rules and actions for the rule group.</p> <p>For stateful rule groups, can contain <code>RulesString</code>, <code>RulesSourceList</code>, or <code>StatefulRules</code>.</p> <p>For stateless rule groups, contains <code>StatelessRulesAndCustomActions</code>.</p>',
    ),
  ),
}).describe('Details about the rule group.')

export type RuleGroupDetails = typeof RuleGroupDetailsSchema.infer

export const AwsNetworkFirewallRuleGroupDetailsSchema = type({
  'Capacity?': type(IntegerSchema).and(
    type('unknown').describe(
      'The maximum number of operating resources that this rule group can use.',
    ),
  ),
  'Description?': type(NonEmptyStringSchema).and(
    type('unknown').describe('A description of the rule group.'),
  ),
  'RuleGroup?': type(RuleGroupDetailsSchema).and(
    type('unknown').describe('Details about the rule group.'),
  ),
  'RuleGroupArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ARN of the rule group.'),
  ),
  'RuleGroupId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The identifier of the rule group.'),
  ),
  'RuleGroupName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The descriptive name of the rule group.'),
  ),
  'Type?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The type of rule group. A rule group can be stateful or stateless.'),
  ),
}).describe(
  '<p>Details about an Network Firewall rule group. Rule groups are used to inspect and control network traffic. Stateless rule groups apply to individual packets. Stateful rule groups apply to packets in the context of their traffic flow.</p> <p>Rule groups are referenced in firewall policies. </p>',
)

export type AwsNetworkFirewallRuleGroupDetails =
  typeof AwsNetworkFirewallRuleGroupDetailsSchema.infer

export const AwsRdsDbSecurityGroupEc2SecurityGroupSchema = type({
  'Ec2SecurityGroupId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('Specifies the ID for the EC2 security group.'),
  ),
  'Ec2SecurityGroupName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('Specifies the name of the EC2 security group.'),
  ),
  'Ec2SecurityGroupOwnerId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'Provides the Amazon Web Services ID of the owner of the EC2 security group.',
    ),
  ),
  'Status?': type(NonEmptyStringSchema).and(
    type('unknown').describe('Provides the status of the EC2 security group.'),
  ),
}).describe('EC2 security group information for an RDS DB security group.')

export type AwsRdsDbSecurityGroupEc2SecurityGroup =
  typeof AwsRdsDbSecurityGroupEc2SecurityGroupSchema.infer

export const AwsRdsDbSecurityGroupEc2SecurityGroupsSchema = type(
  AwsRdsDbSecurityGroupEc2SecurityGroupSchema,
).array()

export type AwsRdsDbSecurityGroupEc2SecurityGroups =
  typeof AwsRdsDbSecurityGroupEc2SecurityGroupsSchema.infer

export const AwsRdsDbSecurityGroupIpRangeSchema = type({
  'CidrIp?': type(NonEmptyStringSchema).and(type('unknown').describe('Specifies the IP range.')),
  'Status?': type(NonEmptyStringSchema).and(
    type('unknown').describe('Specifies the status of the IP range.'),
  ),
}).describe('IP range information for an RDS DB security group.')

export type AwsRdsDbSecurityGroupIpRange = typeof AwsRdsDbSecurityGroupIpRangeSchema.infer

export const AwsRdsDbSecurityGroupIpRangesSchema = type(AwsRdsDbSecurityGroupIpRangeSchema).array()

export type AwsRdsDbSecurityGroupIpRanges = typeof AwsRdsDbSecurityGroupIpRangesSchema.infer

export const AwsRdsDbSecurityGroupDetailsSchema = type({
  'DbSecurityGroupArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ARN for the DB security group.'),
  ),
  'DbSecurityGroupDescription?': type(NonEmptyStringSchema).and(
    type('unknown').describe('Provides the description of the DB security group.'),
  ),
  'DbSecurityGroupName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('Specifies the name of the DB security group.'),
  ),
  'Ec2SecurityGroups?': type(AwsRdsDbSecurityGroupEc2SecurityGroupsSchema).and(
    type('unknown').describe('Contains a list of EC2 security groups.'),
  ),
  'IpRanges?': type(AwsRdsDbSecurityGroupIpRangesSchema).and(
    type('unknown').describe('Contains a list of IP ranges.'),
  ),
  'OwnerId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'Provides the Amazon Web Services ID of the owner of a specific DB security group.',
    ),
  ),
  'VpcId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('Provides VPC ID associated with the DB security group. '),
  ),
}).describe('Provides information about an Amazon RDS DB security group.')

export type AwsRdsDbSecurityGroupDetails = typeof AwsRdsDbSecurityGroupDetailsSchema.infer

export const AwsKinesisStreamStreamEncryptionDetailsSchema = type({
  'EncryptionType?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The encryption type to use. '),
  ),
  'KeyId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The globally unique identifier for the customer-managed KMS key to use for encryption. ',
    ),
  ),
}).describe('Provides information about stream encryption. ')

export type AwsKinesisStreamStreamEncryptionDetails =
  typeof AwsKinesisStreamStreamEncryptionDetailsSchema.infer

export const AwsKinesisStreamDetailsSchema = type({
  'Name?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      "The name of the Kinesis stream. If you don't specify a name, CloudFront generates a unique physical ID and uses that ID for the stream name. ",
    ),
  ),
  'Arn?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the Kinesis data stream. '),
  ),
  'StreamEncryption?': type(AwsKinesisStreamStreamEncryptionDetailsSchema).and(
    type('unknown').describe(
      'When specified, enables or updates server-side encryption using an KMS key for a specified stream. Removing this property from your stack template and updating your stack disables encryption. ',
    ),
  ),
  'ShardCount?': type(IntegerSchema).and(
    type('unknown').describe('The number of shards that the stream uses. '),
  ),
  'RetentionPeriodHours?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of hours for the data records that are stored in shards to remain accessible. ',
    ),
  ),
}).describe('Provides information about an Amazon Kinesis data stream. ')

export type AwsKinesisStreamDetails = typeof AwsKinesisStreamDetailsSchema.infer

export const AwsEc2TransitGatewayDetailsSchema = type({
  'Id?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ID of the transit gateway. '),
  ),
  'Description?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The description of the transit gateway. '),
  ),
  'DefaultRouteTablePropagation?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'Turn on or turn off automatic propagation of routes to the default propagation route table. ',
    ),
  ),
  'AutoAcceptSharedAttachments?': type(NonEmptyStringSchema).and(
    type('unknown').describe('Turn on or turn off automatic acceptance of attachment requests. '),
  ),
  'DefaultRouteTableAssociation?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'Turn on or turn off automatic association with the default association route table. ',
    ),
  ),
  'TransitGatewayCidrBlocks?': type(NonEmptyStringListSchema).and(
    type('unknown').describe('The transit gateway Classless Inter-Domain Routing (CIDR) blocks. '),
  ),
  'AssociationDefaultRouteTableId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ID of the default association route table. '),
  ),
  'PropagationDefaultRouteTableId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ID of the default propagation route table. '),
  ),
  'VpnEcmpSupport?': type(NonEmptyStringSchema).and(
    type('unknown').describe('Turn on or turn off Equal Cost Multipath Protocol (ECMP) support. '),
  ),
  'DnsSupport?': type(NonEmptyStringSchema).and(
    type('unknown').describe('Turn on or turn off DNS support. '),
  ),
  'MulticastSupport?': type(NonEmptyStringSchema).and(
    type('unknown').describe('Indicates whether multicast is supported on the transit gateway. '),
  ),
  'AmazonSideAsn?': type(IntegerSchema).and(
    type('unknown').describe(
      'A private Autonomous System Number (ASN) for the Amazon side of a BGP session. ',
    ),
  ),
}).describe(
  'Information about an Amazon Web Services Amazon EC2 Transit Gateway that interconnects virtual private clouds (VPCs) and on-premises networks. ',
)

export type AwsEc2TransitGatewayDetails = typeof AwsEc2TransitGatewayDetailsSchema.infer

export const AwsEfsAccessPointPosixUserDetailsSchema = type({
  'Gid?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The POSIX group ID used for all file system operations using this access point. ',
    ),
  ),
  'SecondaryGids?': type(NonEmptyStringListSchema).and(
    type('unknown').describe(
      'Secondary POSIX group IDs used for all file system operations using this access point. ',
    ),
  ),
  'Uid?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The POSIX user ID used for all file system operations using this access point. ',
    ),
  ),
}).describe('Provides details for all file system operations using this Amazon EFS access point. ')

export type AwsEfsAccessPointPosixUserDetails = typeof AwsEfsAccessPointPosixUserDetailsSchema.infer

export const AwsEfsAccessPointRootDirectoryCreationInfoDetailsSchema = type({
  'OwnerGid?': type(NonEmptyStringSchema).and(
    type('unknown').describe('Specifies the POSIX group ID to apply to the root directory. '),
  ),
  'OwnerUid?': type(NonEmptyStringSchema).and(
    type('unknown').describe('Specifies the POSIX user ID to apply to the root directory. '),
  ),
  'Permissions?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      "Specifies the POSIX permissions to apply to the root directory, in the format of an octal number representing the file's mode bits. ",
    ),
  ),
}).describe(
  'Provides information about the settings that Amazon EFS uses to create the root directory when a client connects to an access point. ',
)

export type AwsEfsAccessPointRootDirectoryCreationInfoDetails =
  typeof AwsEfsAccessPointRootDirectoryCreationInfoDetailsSchema.infer

export const AwsEfsAccessPointRootDirectoryDetailsSchema = type({
  'CreationInfo?': type(AwsEfsAccessPointRootDirectoryCreationInfoDetailsSchema).and(
    type('unknown').describe(
      "Specifies the POSIX IDs and permissions to apply to the access point's root directory. ",
    ),
  ),
  'Path?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'Specifies the path on the Amazon EFS file system to expose as the root directory to NFS clients using the access point to access the EFS file system. A path can have up to four subdirectories. If the specified path does not exist, you are required to provide <code>CreationInfo</code>. ',
    ),
  ),
}).describe(
  'Provides information about the directory on the Amazon EFS file system that the access point exposes as the root directory to NFS clients using the access point. ',
)

export type AwsEfsAccessPointRootDirectoryDetails =
  typeof AwsEfsAccessPointRootDirectoryDetailsSchema.infer

export const AwsEfsAccessPointDetailsSchema = type({
  'AccessPointId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ID of the Amazon EFS access point. '),
  ),
  'Arn?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the Amazon EFS access point. '),
  ),
  'ClientToken?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The opaque string specified in the request to ensure idempotent creation. ',
    ),
  ),
  'FileSystemId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The ID of the Amazon EFS file system that the access point applies to. ',
    ),
  ),
  'PosixUser?': type(AwsEfsAccessPointPosixUserDetailsSchema).and(
    type('unknown').describe(
      'The full POSIX identity, including the user ID, group ID, and secondary group IDs on the access point, that is used for all file operations by NFS clients using the access point. ',
    ),
  ),
  'RootDirectory?': type(AwsEfsAccessPointRootDirectoryDetailsSchema).and(
    type('unknown').describe(
      'The directory on the Amazon EFS file system that the access point exposes as the root directory to NFS clients using the access point. ',
    ),
  ),
}).describe('Provides information about an Amazon EFS access point. ')

export type AwsEfsAccessPointDetails = typeof AwsEfsAccessPointDetailsSchema.infer

export const AwsCloudFormationStackDriftInformationDetailsSchema = type({
  'StackDriftStatus?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      "Status of the stack's actual configuration compared to its expected template configuration. ",
    ),
  ),
}).describe(
  "Provides information about the stack's conformity to its expected template configuration. ",
)

export type AwsCloudFormationStackDriftInformationDetails =
  typeof AwsCloudFormationStackDriftInformationDetailsSchema.infer

export const AwsCloudFormationStackOutputsDetailsSchema = type({
  'Description?': type(NonEmptyStringSchema).and(
    type('unknown').describe('A user-defined description associated with the output. '),
  ),
  'OutputKey?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The key associated with the output. '),
  ),
  'OutputValue?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The value associated with the output. '),
  ),
}).describe('Provides information about the CloudFormation stack output. ')

export type AwsCloudFormationStackOutputsDetails =
  typeof AwsCloudFormationStackOutputsDetailsSchema.infer

export const AwsCloudFormationStackOutputsListSchema = type(
  AwsCloudFormationStackOutputsDetailsSchema,
).array()

export type AwsCloudFormationStackOutputsList = typeof AwsCloudFormationStackOutputsListSchema.infer

export const AwsCloudFormationStackDetailsSchema = type({
  'Capabilities?': type(NonEmptyStringListSchema).and(
    type('unknown').describe('The capabilities allowed in the stack. '),
  ),
  'CreationTime?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The time at which the stack was created. '),
  ),
  'Description?': type(NonEmptyStringSchema).and(
    type('unknown').describe('A user-defined description associated with the stack. '),
  ),
  'DisableRollback?': type(BooleanSchema).and(
    type('unknown').describe('Boolean to enable or disable rollback on stack creation failures. '),
  ),
  'DriftInformation?': type(AwsCloudFormationStackDriftInformationDetailsSchema).and(
    type('unknown').describe(
      "Information about whether a stack's actual configuration differs, or has drifted, from its expected configuration, as defined in the stack template and any values specified as template parameters. ",
    ),
  ),
  'EnableTerminationProtection?': type(BooleanSchema).and(
    type('unknown').describe('Whether termination protection is enabled for the stack. '),
  ),
  'LastUpdatedTime?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The time the nested stack was last updated. This field will only be returned if the stack has been updated at least once.',
    ),
  ),
  'NotificationArns?': type(NonEmptyStringListSchema).and(
    type('unknown').describe(
      'The Amazon Resource Names (ARNs) of the Amazon SNS topic to which stack-related events are published. ',
    ),
  ),
  'Outputs?': type(AwsCloudFormationStackOutputsListSchema).and(
    type('unknown').describe('A list of output structures. '),
  ),
  'RoleArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe("The ARN of an IAM role that's associated with the stack. "),
  ),
  'StackId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('Unique identifier of the stack. '),
  ),
  'StackName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name associated with the stack. '),
  ),
  'StackStatus?': type(NonEmptyStringSchema).and(
    type('unknown').describe('Current status of the stack. '),
  ),
  'StackStatusReason?': type(NonEmptyStringSchema).and(
    type('unknown').describe('Success or failure message associated with the stack status. '),
  ),
  'TimeoutInMinutes?': type(IntegerSchema).and(
    type('unknown').describe(
      'The length of time, in minutes, that CloudFormation waits for the nested stack to reach the <code>CREATE_COMPLETE</code> state. ',
    ),
  ),
}).describe(
  'Nests a stack as a resource in a top-level template. Nested stacks are stacks created as resources for another stack.',
)

export type AwsCloudFormationStackDetails = typeof AwsCloudFormationStackDetailsSchema.infer

export const AwsCloudWatchAlarmDimensionsDetailsSchema = type({
  'Name?': type(NonEmptyStringSchema).and(type('unknown').describe('The name of a dimension. ')),
  'Value?': type(NonEmptyStringSchema).and(type('unknown').describe('The value of a dimension. ')),
}).describe('Details about the dimensions for the metric associated with the alarm. ')

export type AwsCloudWatchAlarmDimensionsDetails =
  typeof AwsCloudWatchAlarmDimensionsDetailsSchema.infer

export const AwsCloudWatchAlarmDimensionsListSchema = type(
  AwsCloudWatchAlarmDimensionsDetailsSchema,
).array()

export type AwsCloudWatchAlarmDimensionsList = typeof AwsCloudWatchAlarmDimensionsListSchema.infer

export const AwsCloudWatchAlarmDetailsSchema = type({
  'ActionsEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether actions should be executed during any changes to the alarm state. ',
    ),
  ),
  'AlarmActions?': type(NonEmptyStringListSchema).and(
    type('unknown').describe(
      'The list of actions, specified as Amazon Resource Names (ARNs) to execute when this alarm transitions into an <code>ALARM</code> state from any other state. ',
    ),
  ),
  'AlarmArn?': type(NonEmptyStringSchema).and(type('unknown').describe('The ARN of the alarm. ')),
  'AlarmConfigurationUpdatedTimestamp?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The time stamp of the last update to the alarm configuration. '),
  ),
  'AlarmDescription?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The description of the alarm. '),
  ),
  'AlarmName?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      "The name of the alarm. If you don't specify a name, CloudFront generates a unique physical ID and uses that ID for the alarm name. ",
    ),
  ),
  'ComparisonOperator?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The arithmetic operation to use when comparing the specified statistic and threshold. The specified statistic value is used as the first operand. ',
    ),
  ),
  'DatapointsToAlarm?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of datapoints that must be breaching to trigger the alarm. ',
    ),
  ),
  'Dimensions?': type(AwsCloudWatchAlarmDimensionsListSchema).and(
    type('unknown').describe('The dimensions for the metric associated with the alarm. '),
  ),
  'EvaluateLowSampleCountPercentile?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'Used only for alarms based on percentiles. If <code>ignore</code>, the alarm state does not change during periods with too few data points to be statistically significant. If <code>evaluate</code> or this parameter is not used, the alarm is always evaluated and possibly changes state no matter how many data points are available. ',
    ),
  ),
  'EvaluationPeriods?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of periods over which data is compared to the specified threshold. ',
    ),
  ),
  'ExtendedStatistic?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The percentile statistic for the metric associated with the alarm. '),
  ),
  'InsufficientDataActions?': type(NonEmptyStringListSchema).and(
    type('unknown').describe(
      'The actions to execute when this alarm transitions to the <code>INSUFFICIENT_DATA</code> state from any other state. Each action is specified as an ARN. ',
    ),
  ),
  'MetricName?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      "The name of the metric associated with the alarm. This is required for an alarm based on a metric. For an alarm based on a math expression, you use <code>Metrics</code> instead and you can't specify <code>MetricName</code>. ",
    ),
  ),
  'Namespace?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      "The namespace of the metric associated with the alarm. This is required for an alarm based on a metric. For an alarm based on a math expression, you can't specify <code>Namespace</code> and you use <code>Metrics</code> instead. ",
    ),
  ),
  'OkActions?': type(NonEmptyStringListSchema).and(
    type('unknown').describe(
      'The actions to execute when this alarm transitions to the <code>OK</code> state from any other state. Each action is specified as an ARN. ',
    ),
  ),
  'Period?': type(IntegerSchema).and(
    type('unknown').describe(
      'The period, in seconds, over which the statistic is applied. This is required for an alarm based on a metric. ',
    ),
  ),
  'Statistic?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      "<p>The statistic for the metric associated with the alarm, other than percentile. For percentile statistics, use <code>ExtendedStatistic</code>.</p> <p>For an alarm based on a metric, you must specify either <code>Statistic</code> or <code>ExtendedStatistic</code> but not both.</p> <p>For an alarm based on a math expression, you can't specify <code>Statistic</code>. Instead, you use <code>Metrics</code>.</p>",
    ),
  ),
  'Threshold?': type(DoubleSchema).and(
    type('unknown').describe('The value to compare with the specified statistic. '),
  ),
  'ThresholdMetricId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'n an alarm based on an anomaly detection model, this is the ID of the <code>ANOMALY_DETECTION_BAND</code> function used as the threshold for the alarm. ',
    ),
  ),
  'TreatMissingData?': type(NonEmptyStringSchema).and(
    type('unknown').describe('Sets how this alarm is to handle missing data points. '),
  ),
  'Unit?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The unit of the metric associated with the alarm. '),
  ),
}).describe(
  'Specifies an alarm and associates it with the specified metric or metric math expression. ',
)

export type AwsCloudWatchAlarmDetails = typeof AwsCloudWatchAlarmDetailsSchema.infer

export const VpcInfoCidrBlockSetDetailsSchema = type({
  'CidrBlock?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The IPv4 CIDR block for the VPC. '),
  ),
}).describe('Provides details about the IPv4 CIDR blocks for the VPC. ')

export type VpcInfoCidrBlockSetDetails = typeof VpcInfoCidrBlockSetDetailsSchema.infer

export const VpcInfoCidrBlockSetListSchema = type(VpcInfoCidrBlockSetDetailsSchema).array()

export type VpcInfoCidrBlockSetList = typeof VpcInfoCidrBlockSetListSchema.infer

export const VpcInfoIpv6CidrBlockSetDetailsSchema = type({
  'Ipv6CidrBlock?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The IPv6 CIDR block for the VPC. '),
  ),
}).describe('Provides details about the IPv6 CIDR blocks for the VPC. ')

export type VpcInfoIpv6CidrBlockSetDetails = typeof VpcInfoIpv6CidrBlockSetDetailsSchema.infer

export const VpcInfoIpv6CidrBlockSetListSchema = type(VpcInfoIpv6CidrBlockSetDetailsSchema).array()

export type VpcInfoIpv6CidrBlockSetList = typeof VpcInfoIpv6CidrBlockSetListSchema.infer

export const VpcInfoPeeringOptionsDetailsSchema = type({
  'AllowDnsResolutionFromRemoteVpc?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether a local VPC can resolve public DNS hostnames to private IP addresses when queried from instances in a peer VPC. ',
    ),
  ),
  'AllowEgressFromLocalClassicLinkToRemoteVpc?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether a local ClassicLink connection can communicate with the peer VPC over the VPC peering connection. ',
    ),
  ),
  'AllowEgressFromLocalVpcToRemoteClassicLink?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether a local VPC can communicate with a ClassicLink connection in the peer VPC over the VPC peering connection. ',
    ),
  ),
}).describe(
  'Provides information about the VPC peering connection options for the accepter or requester VPC. ',
)

export type VpcInfoPeeringOptionsDetails = typeof VpcInfoPeeringOptionsDetailsSchema.infer

export const AwsEc2VpcPeeringConnectionVpcInfoDetailsSchema = type({
  'CidrBlock?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The IPv4 CIDR block for the VPC. '),
  ),
  'CidrBlockSet?': type(VpcInfoCidrBlockSetListSchema).and(
    type('unknown').describe('Information about the IPv4 CIDR blocks for the VPC. '),
  ),
  'Ipv6CidrBlockSet?': type(VpcInfoIpv6CidrBlockSetListSchema).and(
    type('unknown').describe('The IPv6 CIDR block for the VPC. '),
  ),
  'OwnerId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ID of the Amazon Web Services account that owns the VPC. '),
  ),
  'PeeringOptions?': type(VpcInfoPeeringOptionsDetailsSchema).and(
    type('unknown').describe(
      'Information about the VPC peering connection options for the accepter or requester VPC. ',
    ),
  ),
  'Region?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The Amazon Web Services Region in which the VPC is located. '),
  ),
  'VpcId?': type(NonEmptyStringSchema).and(type('unknown').describe('The ID of the VPC. ')),
}).describe('Describes a VPC in a VPC peering connection. ')

export type AwsEc2VpcPeeringConnectionVpcInfoDetails =
  typeof AwsEc2VpcPeeringConnectionVpcInfoDetailsSchema.infer

export const AwsEc2VpcPeeringConnectionStatusDetailsSchema = type({
  'Code?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The status of the VPC peering connection. '),
  ),
  'Message?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'A message that provides more information about the status, if applicable. ',
    ),
  ),
}).describe('Details about the status of the VPC peering connection. ')

export type AwsEc2VpcPeeringConnectionStatusDetails =
  typeof AwsEc2VpcPeeringConnectionStatusDetailsSchema.infer

export const AwsEc2VpcPeeringConnectionDetailsSchema = type({
  'AccepterVpcInfo?': type(AwsEc2VpcPeeringConnectionVpcInfoDetailsSchema).and(
    type('unknown').describe('Information about the accepter VPC. '),
  ),
  'ExpirationTime?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The time at which an unaccepted VPC peering connection will expire. ',
    ),
  ),
  'RequesterVpcInfo?': type(AwsEc2VpcPeeringConnectionVpcInfoDetailsSchema).and(
    type('unknown').describe('Information about the requester VPC. '),
  ),
  'Status?': type(AwsEc2VpcPeeringConnectionStatusDetailsSchema).and(
    type('unknown').describe('The status of the VPC peering connection. '),
  ),
  'VpcPeeringConnectionId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ID of the VPC peering connection. '),
  ),
}).describe(
  'Provides information about a VPC peering connection between two VPCs: a requester VPC that you own and an accepter VPC with which to create the connection. ',
)

export type AwsEc2VpcPeeringConnectionDetails = typeof AwsEc2VpcPeeringConnectionDetailsSchema.infer

export const AwsWafRegionalRuleGroupRulesActionDetailsSchema = type({
  'Type?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'Specifies the <code>ByteMatchSet</code>, <code>IPSet</code>, <code>SqlInjectionMatchSet</code>, <code>XssMatchSet</code>, <code>RegexMatchSet</code>, <code>GeoMatchSet</code>, and <code>SizeConstraintSet</code> objects that you want to add to a rule and, for each object, indicates whether you want to negate the settings.',
    ),
  ),
}).describe(
  'Describes the action that WAF should take on a web request when it matches the criteria defined in the rule. ',
)

export type AwsWafRegionalRuleGroupRulesActionDetails =
  typeof AwsWafRegionalRuleGroupRulesActionDetailsSchema.infer

export const AwsWafRegionalRuleGroupRulesDetailsSchema = type({
  'Action?': type(AwsWafRegionalRuleGroupRulesActionDetailsSchema).and(
    type('unknown').describe(
      'The action that WAF should take on a web request when it matches the criteria defined in the rule. ',
    ),
  ),
  'Priority?': type(IntegerSchema).and(
    type('unknown').describe(
      'If you define more than one rule in a web ACL, WAF evaluates each request against the rules in order based on the value of <code>Priority</code>. ',
    ),
  ),
  'RuleId?': type(NonEmptyStringSchema).and(type('unknown').describe('The ID for a rule. ')),
  'Type?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The type of rule in the rule group. '),
  ),
}).describe('Provides information about the rules attached to a rule group ')

export type AwsWafRegionalRuleGroupRulesDetails =
  typeof AwsWafRegionalRuleGroupRulesDetailsSchema.infer

export const AwsWafRegionalRuleGroupRulesListSchema = type(
  AwsWafRegionalRuleGroupRulesDetailsSchema,
).array()

export type AwsWafRegionalRuleGroupRulesList = typeof AwsWafRegionalRuleGroupRulesListSchema.infer

export const AwsWafRegionalRuleGroupDetailsSchema = type({
  'MetricName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('A name for the metrics for this rule group. '),
  ),
  'Name?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The descriptive name of the rule group. '),
  ),
  'RuleGroupId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ID of the rule group. '),
  ),
  'Rules?': type(AwsWafRegionalRuleGroupRulesListSchema).and(
    type('unknown').describe(
      'Provides information about the rule statements used to identify the web requests that you want to allow, block, or count. ',
    ),
  ),
}).describe(
  'Provides information about an WAF Regional rule group. The rule group is a collection of rules for inspecting and controlling web requests. ',
)

export type AwsWafRegionalRuleGroupDetails = typeof AwsWafRegionalRuleGroupDetailsSchema.infer

export const AwsWafRegionalRulePredicateListDetailsSchema = type({
  'DataId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'A unique identifier for a predicate in a rule, such as <code>ByteMatchSetId</code> or <code>IPSetId</code>. ',
    ),
  ),
  'Negated?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies if you want WAF to allow, block, or count requests based on the settings in the <code>ByteMatchSet</code>, <code>IPSet</code>, <code>SqlInjectionMatchSet</code>, <code>XssMatchSet</code>, <code>RegexMatchSet</code>, <code>GeoMatchSet</code>, or <code>SizeConstraintSet</code>. ',
    ),
  ),
  'Type?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The type of predicate in a rule, such as <code>ByteMatch</code> or <code>IPSet</code>. ',
    ),
  ),
}).describe(
  'Provides details about the <code>ByteMatchSet</code>, <code>IPSet</code>, <code>SqlInjectionMatchSet</code>, <code>XssMatchSet</code>, <code>RegexMatchSet</code>, <code>GeoMatchSet</code>, and <code>SizeConstraintSet</code> objects that you want to add to a rule and, for each object, indicates whether you want to negate the settings. ',
)

export type AwsWafRegionalRulePredicateListDetails =
  typeof AwsWafRegionalRulePredicateListDetailsSchema.infer

export const AwsWafRegionalRulePredicateListSchema = type(
  AwsWafRegionalRulePredicateListDetailsSchema,
).array()

export type AwsWafRegionalRulePredicateList = typeof AwsWafRegionalRulePredicateListSchema.infer

export const AwsWafRegionalRuleDetailsSchema = type({
  'MetricName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('A name for the metrics for the rule. '),
  ),
  'Name?': type(NonEmptyStringSchema).and(
    type('unknown').describe('A descriptive name for the rule. '),
  ),
  'PredicateList?': type(AwsWafRegionalRulePredicateListSchema).and(
    type('unknown').describe(
      'Specifies the <code>ByteMatchSet</code>, <code>IPSet</code>, <code>SqlInjectionMatchSet</code>, <code>XssMatchSet</code>, <code>RegexMatchSet</code>, <code>GeoMatchSet</code>, and <code>SizeConstraintSet</code> objects that you want to add to a rule and, for each object, indicates whether you want to negate the settings. ',
    ),
  ),
  'RuleId?': type(NonEmptyStringSchema).and(type('unknown').describe('The ID of the rule. ')),
}).describe(
  'Provides information about an WAF Regional rule. This rule identifies the web requests that you want to allow, block, or count. ',
)

export type AwsWafRegionalRuleDetails = typeof AwsWafRegionalRuleDetailsSchema.infer

export const AwsWafRegionalWebAclRulesListActionDetailsSchema = type({
  'Type?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'For actions that are associated with a rule, the action that WAF takes when a web request matches all conditions in a rule. ',
    ),
  ),
}).describe(
  'The action that WAF takes when a web request matches all conditions in the rule, such as allow, block, or count the request. ',
)

export type AwsWafRegionalWebAclRulesListActionDetails =
  typeof AwsWafRegionalWebAclRulesListActionDetailsSchema.infer

export const AwsWafRegionalWebAclRulesListOverrideActionDetailsSchema = type({
  'Type?': type(NonEmptyStringSchema).and(
    type('unknown').describe('Overrides the rule evaluation result in the rule group. '),
  ),
}).describe(
  'Provides details about the action to use in the place of the action that results from the rule group evaluation. ',
)

export type AwsWafRegionalWebAclRulesListOverrideActionDetails =
  typeof AwsWafRegionalWebAclRulesListOverrideActionDetailsSchema.infer

export const AwsWafRegionalWebAclRulesListDetailsSchema = type({
  'Action?': type(AwsWafRegionalWebAclRulesListActionDetailsSchema).and(
    type('unknown').describe(
      'The action that WAF takes when a web request matches all conditions in the rule, such as allow, block, or count the request. ',
    ),
  ),
  'OverrideAction?': type(AwsWafRegionalWebAclRulesListOverrideActionDetailsSchema).and(
    type('unknown').describe('Overrides the rule evaluation result in the rule group. '),
  ),
  'Priority?': type(IntegerSchema).and(
    type('unknown').describe('The order in which WAF evaluates the rules in a web ACL. '),
  ),
  'RuleId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ID of an WAF Regional rule to associate with a web ACL. '),
  ),
  'Type?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'For actions that are associated with a rule, the action that WAF takes when a web request matches all conditions in a rule. ',
    ),
  ),
}).describe(
  'A combination of <code>ByteMatchSet</code>, <code>IPSet</code>, and/or <code>SqlInjectionMatchSet</code> objects that identify the web requests that you want to allow, block, or count. ',
)

export type AwsWafRegionalWebAclRulesListDetails =
  typeof AwsWafRegionalWebAclRulesListDetailsSchema.infer

export const AwsWafRegionalWebAclRulesListSchema = type(
  AwsWafRegionalWebAclRulesListDetailsSchema,
).array()

export type AwsWafRegionalWebAclRulesList = typeof AwsWafRegionalWebAclRulesListSchema.infer

export const AwsWafRegionalWebAclDetailsSchema = type({
  'DefaultAction?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The action to perform if none of the rules contained in the web ACL match. ',
    ),
  ),
  'MetricName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('A name for the metrics for this web ACL. '),
  ),
  'Name?': type(NonEmptyStringSchema).and(
    type('unknown').describe('A descriptive name for the web ACL. '),
  ),
  'RulesList?': type(AwsWafRegionalWebAclRulesListSchema).and(
    type('unknown').describe(
      'An array that contains the action for each rule in a web ACL, the priority of the rule, and the ID of the rule. ',
    ),
  ),
  'WebAclId?': type(NonEmptyStringSchema).and(type('unknown').describe('The ID of the web ACL. ')),
}).describe(
  'Provides information about the web access control list (web ACL). The web ACL contains the rules that identify the requests that you want to allow, block, or count. ',
)

export type AwsWafRegionalWebAclDetails = typeof AwsWafRegionalWebAclDetailsSchema.infer

export const AwsWafRulePredicateListDetailsSchema = type({
  'DataId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'A unique identifier for a predicate in a rule, such as <code>ByteMatchSetId</code> or <code>IPSetId</code>. ',
    ),
  ),
  'Negated?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies if you want WAF to allow, block, or count requests based on the settings in the <code>ByteMatchSet</code>, <code>IPSet</code>, <code>SqlInjectionMatchSet</code>, <code>XssMatchSet</code>, <code>RegexMatchSet</code>, <code>GeoMatchSet</code>, or <code>SizeConstraintSet</code>. ',
    ),
  ),
  'Type?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The type of predicate in a rule, such as <code>ByteMatch</code> or <code>IPSet</code>. ',
    ),
  ),
}).describe(
  'Provides details about the <code>ByteMatchSet</code>, <code>IPSet</code>, <code>SqlInjectionMatchSet</code>, <code>XssMatchSet</code>, <code>RegexMatchSet</code>, <code>GeoMatchSet</code>, and <code>SizeConstraintSet</code> objects that you want to add to a rule and, for each object, indicates whether you want to negate the settings. ',
)

export type AwsWafRulePredicateListDetails = typeof AwsWafRulePredicateListDetailsSchema.infer

export const AwsWafRulePredicateListSchema = type(AwsWafRulePredicateListDetailsSchema).array()

export type AwsWafRulePredicateList = typeof AwsWafRulePredicateListSchema.infer

export const AwsWafRuleDetailsSchema = type({
  'MetricName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the metrics for this rule. '),
  ),
  'Name?': type(NonEmptyStringSchema).and(
    type('unknown').describe('A descriptive name for the rule. '),
  ),
  'PredicateList?': type(AwsWafRulePredicateListSchema).and(
    type('unknown').describe(
      'Specifies the <code>ByteMatchSet</code>, <code>IPSet</code>, <code>SqlInjectionMatchSet</code>, <code>XssMatchSet</code>, <code>RegexMatchSet</code>, <code>GeoMatchSet</code>, and <code>SizeConstraintSet</code> objects that you want to add to a rule and, for each object, indicates whether you want to negate the settings. ',
    ),
  ),
  'RuleId?': type(NonEmptyStringSchema).and(type('unknown').describe('The ID of the WAF rule. ')),
}).describe(
  'Provides information about a WAF rule. This rule specifies the web requests that you want to allow, block, or count. ',
)

export type AwsWafRuleDetails = typeof AwsWafRuleDetailsSchema.infer

export const AwsWafRuleGroupRulesActionDetailsSchema = type({
  'Type?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      "The action that WAF should take on a web request when it matches the rule's statement.",
    ),
  ),
}).describe(
  'Provides information about what action WAF should take on a web request when it matches the criteria defined in the rule. ',
)

export type AwsWafRuleGroupRulesActionDetails = typeof AwsWafRuleGroupRulesActionDetailsSchema.infer

export const AwsWafRuleGroupRulesDetailsSchema = type({
  'Action?': type(AwsWafRuleGroupRulesActionDetailsSchema).and(
    type('unknown').describe(
      'Provides information about what action WAF should take on a web request when it matches the criteria defined in the rule. ',
    ),
  ),
  'Priority?': type(IntegerSchema).and(
    type('unknown').describe(
      'If you define more than one rule in a web ACL, WAF evaluates each request against the rules in order based on the value of <code>Priority</code>.',
    ),
  ),
  'RuleId?': type(NonEmptyStringSchema).and(type('unknown').describe('The rule ID for a rule. ')),
  'Type?': type(NonEmptyStringSchema).and(type('unknown').describe('The type of rule. ')),
}).describe(
  'Provides information about the rules attached to the rule group. These rules identify the web requests that you want to allow, block, or count. ',
)

export type AwsWafRuleGroupRulesDetails = typeof AwsWafRuleGroupRulesDetailsSchema.infer

export const AwsWafRuleGroupRulesListSchema = type(AwsWafRuleGroupRulesDetailsSchema).array()

export type AwsWafRuleGroupRulesList = typeof AwsWafRuleGroupRulesListSchema.infer

export const AwsWafRuleGroupDetailsSchema = type({
  'MetricName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the metrics for this rule group. '),
  ),
  'Name?': type(NonEmptyStringSchema).and(type('unknown').describe('The name of the rule group. ')),
  'RuleGroupId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ID of the rule group. '),
  ),
  'Rules?': type(AwsWafRuleGroupRulesListSchema).and(
    type('unknown').describe(
      'Provides information about the rules attached to the rule group. These rules identify the web requests that you want to allow, block, or count. ',
    ),
  ),
}).describe(
  'Provides information about an WAF rule group. A rule group is a collection of rules for inspecting and controlling web requests. ',
)

export type AwsWafRuleGroupDetails = typeof AwsWafRuleGroupDetailsSchema.infer

export const AwsEcsTaskVolumeHostDetailsSchema = type({
  'SourcePath?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      "When the <code>host</code> parameter is used, specify a <code>sourcePath</code> to declare the path on the host container instance that's presented to the container. ",
    ),
  ),
}).describe('Provides details on a container instance bind mount host volume. ')

export type AwsEcsTaskVolumeHostDetails = typeof AwsEcsTaskVolumeHostDetailsSchema.infer

export const AwsEcsTaskVolumeDetailsSchema = type({
  'Name?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The name of the volume. Up to 255 letters (uppercase and lowercase), numbers, underscores, and hyphens are allowed. This name is referenced in the <code>sourceVolume</code> parameter of container definition <code>mountPoints</code>. ',
    ),
  ),
  'Host?': type(AwsEcsTaskVolumeHostDetailsSchema).and(
    type('unknown').describe(
      "This parameter is specified when you use bind mount host volumes. The contents of the <code>host</code> parameter determine whether your bind mount host volume persists on the host container instance and where it's stored. ",
    ),
  ),
}).describe("Provides information about a data volume that's used in a task definition. ")

export type AwsEcsTaskVolumeDetails = typeof AwsEcsTaskVolumeDetailsSchema.infer

export const AwsEcsTaskVolumeDetailsListSchema = type(AwsEcsTaskVolumeDetailsSchema).array()

export type AwsEcsTaskVolumeDetailsList = typeof AwsEcsTaskVolumeDetailsListSchema.infer

export const AwsEcsContainerDetailsListSchema = type(AwsEcsContainerDetailsSchema).array()

export type AwsEcsContainerDetailsList = typeof AwsEcsContainerDetailsListSchema.infer

export const AwsEcsTaskDetailsSchema = type({
  'ClusterArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the cluster that hosts the task. '),
  ),
  'TaskDefinitionArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ARN of the task definition that creates the task. '),
  ),
  'Version?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The version counter for the task. '),
  ),
  'CreatedAt?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      "The Unix timestamp for the time when the task was created. More specifically, it's for the time when the task entered the <code>PENDING</code> state. ",
    ),
  ),
  'StartedAt?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      "The Unix timestamp for the time when the task started. More specifically, it's for the time when the task transitioned from the <code>PENDING</code> state to the <code>RUNNING</code> state. ",
    ),
  ),
  'StartedBy?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The tag specified when a task is started. If an Amazon ECS service started the task, the <code>startedBy</code> parameter contains the deployment ID of that service. ',
    ),
  ),
  'Group?': type(NonEmptyStringSchema).and(
    type('unknown').describe("The name of the task group that's associated with the task. "),
  ),
  'Volumes?': type(AwsEcsTaskVolumeDetailsListSchema).and(
    type('unknown').describe('Details about the data volume that is used in a task definition. '),
  ),
  'Containers?': type(AwsEcsContainerDetailsListSchema).and(
    type('unknown').describe('The containers that are associated with the task. '),
  ),
}).describe('Provides details about a task in a cluster. ')

export type AwsEcsTaskDetails = typeof AwsEcsTaskDetailsSchema.infer

export const AwsBackupBackupVaultNotificationsDetailsSchema = type({
  'BackupVaultEvents?': type(NonEmptyStringListSchema).and(
    type('unknown').describe(
      '<p>An array of events that indicate the status of jobs to back up resources to the backup vault. The following events are supported:</p> <ul> <li> <p> <code>BACKUP_JOB_STARTED | BACKUP_JOB_COMPLETED</code> </p> </li> <li> <p> <code>COPY_JOB_STARTED | COPY_JOB_SUCCESSFUL | COPY_JOB_FAILED</code> </p> </li> <li> <p> <code>RESTORE_JOB_STARTED | RESTORE_JOB_COMPLETED | RECOVERY_POINT_MODIFIED</code> </p> </li> <li> <p> <code>S3_BACKUP_OBJECT_FAILED | S3_RESTORE_OBJECT_FAILED</code> </p> </li> </ul>',
    ),
  ),
  'SnsTopicArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      "The Amazon Resource Name (ARN) that uniquely identifies the Amazon SNS topic for a backup vault's events. ",
    ),
  ),
}).describe(
  'Provides details about the Amazon SNS event notifications for the specified backup vault. ',
)

export type AwsBackupBackupVaultNotificationsDetails =
  typeof AwsBackupBackupVaultNotificationsDetailsSchema.infer

export const AwsBackupBackupVaultDetailsSchema = type({
  'BackupVaultArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'An Amazon Resource Name (ARN) that uniquely identifies a backup vault. ',
    ),
  ),
  'BackupVaultName?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The name of a logical container where backups are stored. Backup vaults are identified by names that are unique to the Amazon Web Services account used to create them and the Amazon Web Services Region where they are created. They consist of lowercase letters, numbers, and hyphens. ',
    ),
  ),
  'EncryptionKeyArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The unique ARN associated with the server-side encryption key. You can specify a key to encrypt your backups from services that support full Backup management. If you do not specify a key, Backup creates an KMS key for you by default. ',
    ),
  ),
  'Notifications?': type(AwsBackupBackupVaultNotificationsDetailsSchema).and(
    type('unknown').describe('The Amazon SNS event notifications for the specified backup vault. '),
  ),
  'AccessPolicy?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'A resource-based policy that is used to manage access permissions on the target backup vault. ',
    ),
  ),
}).describe(
  'Provides details about an Backup backup vault. In Backup, a backup vault is a container that stores and organizes your backups. ',
)

export type AwsBackupBackupVaultDetails = typeof AwsBackupBackupVaultDetailsSchema.infer

export const AwsBackupBackupPlanAdvancedBackupSettingsDetailsSchema = type({
  'BackupOptions?': type(FieldMapSchema).and(
    type('unknown').describe(
      '<p>Specifies the backup option for a selected resource. This option is only available for Windows Volume Shadow Copy Service (VSS) backup jobs. Valid values are as follows:</p> <ul> <li> <p>Set to <code>WindowsVSS: enabled</code> to enable the WindowsVSS backup option and create a Windows VSS backup.</p> </li> <li> <p>Set to <code>WindowsVSS: disabled</code> to create a regular backup. The <code>WindowsVSS</code> option is not enabled by default.</p> </li> </ul>',
    ),
  ),
  'ResourceType?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The name of a resource type. The only supported resource type is Amazon EC2 instances with Windows VSS.</p> <p>The only valid value is <code>EC2</code>.</p>',
    ),
  ),
}).describe('Provides a list of backup options for each resource type. ')

export type AwsBackupBackupPlanAdvancedBackupSettingsDetails =
  typeof AwsBackupBackupPlanAdvancedBackupSettingsDetailsSchema.infer

export const AwsBackupBackupPlanAdvancedBackupSettingsListSchema = type(
  AwsBackupBackupPlanAdvancedBackupSettingsDetailsSchema,
).array()

export type AwsBackupBackupPlanAdvancedBackupSettingsList =
  typeof AwsBackupBackupPlanAdvancedBackupSettingsListSchema.infer

export const AwsBackupBackupPlanLifecycleDetailsSchema = type({
  'DeleteAfterDays?': type(LongSchema).and(
    type('unknown').describe(
      'Specifies the number of days after creation that a recovery point is deleted. Must be greater than 90 days plus <code>MoveToColdStorageAfterDays</code>. ',
    ),
  ),
  'MoveToColdStorageAfterDays?': type(LongSchema).and(
    type('unknown').describe(
      'Specifies the number of days after creation that a recovery point is moved to cold storage. ',
    ),
  ),
}).describe(
  'Provides lifecycle details for the backup plan. A lifecycle defines when a backup is transitioned to cold storage and when it expires. ',
)

export type AwsBackupBackupPlanLifecycleDetails =
  typeof AwsBackupBackupPlanLifecycleDetailsSchema.infer

export const AwsBackupBackupPlanRuleCopyActionsDetailsSchema = type({
  'DestinationBackupVaultArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'An Amazon Resource Name (ARN) that uniquely identifies the destination backup vault for the copied backup. ',
    ),
  ),
  'Lifecycle?': type(AwsBackupBackupPlanLifecycleDetailsSchema).and(
    type('unknown').describe(
      '<p>Defines when a protected resource is transitioned to cold storage and when it expires. Backup transitions and expires backups automatically according to the lifecycle that you define. If you do not specify a lifecycle, Backup applies the lifecycle policy of the source backup to the destination backup.</p> <p>Backups transitioned to cold storage must be stored in cold storage for a minimum of 90 days.</p>',
    ),
  ),
}).describe(
  'An array of <code>CopyAction</code> objects, each of which contains details of the copy operation. ',
)

export type AwsBackupBackupPlanRuleCopyActionsDetails =
  typeof AwsBackupBackupPlanRuleCopyActionsDetailsSchema.infer

export const AwsBackupBackupPlanRuleCopyActionsListSchema = type(
  AwsBackupBackupPlanRuleCopyActionsDetailsSchema,
).array()

export type AwsBackupBackupPlanRuleCopyActionsList =
  typeof AwsBackupBackupPlanRuleCopyActionsListSchema.infer

export const AwsBackupBackupPlanRuleDetailsSchema = type({
  'TargetBackupVault?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The name of a logical container where backups are stored. Backup vaults are identified by names that are unique to the Amazon Web Services account used to create them and the Amazon Web Services Region where they are created. They consist of letters, numbers, and hyphens. ',
    ),
  ),
  'StartWindowMinutes?': type(LongSchema).and(
    type('unknown').describe(
      "A value in minutes after a backup is scheduled before a job will be canceled if it doesn't start successfully. ",
    ),
  ),
  'ScheduleExpression?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'A cron expression in UTC specifying when Backup initiates a backup job. ',
    ),
  ),
  'RuleName?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      "A display name for a backup rule. Must contain 1 to 50 alphanumeric or '-_.' characters. ",
    ),
  ),
  'RuleId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'Uniquely identifies a rule that is used to schedule the backup of a selection of resources. ',
    ),
  ),
  'EnableContinuousBackup?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether Backup creates continuous backups capable of point-in-time restore (PITR). ',
    ),
  ),
  'CompletionWindowMinutes?': type(LongSchema).and(
    type('unknown').describe(
      'A value in minutes after a backup job is successfully started before it must be completed, or it is canceled by Backup. ',
    ),
  ),
  'CopyActions?': type(AwsBackupBackupPlanRuleCopyActionsListSchema).and(
    type('unknown').describe(
      'An array of <code>CopyAction</code> objects, each of which contains details of the copy operation. ',
    ),
  ),
  'Lifecycle?': type(AwsBackupBackupPlanLifecycleDetailsSchema).and(
    type('unknown').describe(
      '<p>Defines when a protected resource is transitioned to cold storage and when it expires. Backup transitions and expires backups automatically according to the lifecycle that you define. If you do not specify a lifecycle, Backup applies the lifecycle policy of the source backup to the destination backup.</p> <p>Backups transitioned to cold storage must be stored in cold storage for a minimum of 90 days.</p>',
    ),
  ),
}).describe(
  'Provides details about an array of <code>BackupRule</code> objects, each of which specifies a scheduled task that is used to back up a selection of resources. ',
)

export type AwsBackupBackupPlanRuleDetails = typeof AwsBackupBackupPlanRuleDetailsSchema.infer

export const AwsBackupBackupPlanRuleListSchema = type(AwsBackupBackupPlanRuleDetailsSchema).array()

export type AwsBackupBackupPlanRuleList = typeof AwsBackupBackupPlanRuleListSchema.infer

export const AwsBackupBackupPlanBackupPlanDetailsSchema = type({
  'BackupPlanName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The display name of a backup plan. '),
  ),
  'AdvancedBackupSettings?': type(AwsBackupBackupPlanAdvancedBackupSettingsListSchema).and(
    type('unknown').describe('A list of backup options for each resource type. '),
  ),
  'BackupPlanRule?': type(AwsBackupBackupPlanRuleListSchema).and(
    type('unknown').describe(
      'An array of <code>BackupRule</code> objects, each of which specifies a scheduled task that is used to back up a selection of resources. ',
    ),
  ),
}).describe(
  'Provides details about an Backup backup plan and an array of <code>BackupRule</code> objects, each of which specifies a backup rule. ',
)

export type AwsBackupBackupPlanBackupPlanDetails =
  typeof AwsBackupBackupPlanBackupPlanDetailsSchema.infer

export const AwsBackupBackupPlanDetailsSchema = type({
  'BackupPlan?': type(AwsBackupBackupPlanBackupPlanDetailsSchema).and(
    type('unknown').describe(
      'Uniquely identifies the backup plan to be associated with the selection of resources. ',
    ),
  ),
  'BackupPlanArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'An Amazon Resource Name (ARN) that uniquely identifies the backup plan. ',
    ),
  ),
  'BackupPlanId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('A unique ID for the backup plan. '),
  ),
  'VersionId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'Unique, randomly generated, Unicode, UTF-8 encoded strings. Version IDs cannot be edited. ',
    ),
  ),
}).describe(
  'Provides details about an Backup backup plan and an array of <code>BackupRule</code> objects, each of which specifies a backup rule. ',
)

export type AwsBackupBackupPlanDetails = typeof AwsBackupBackupPlanDetailsSchema.infer

export const AwsBackupRecoveryPointCalculatedLifecycleDetailsSchema = type({
  'DeleteAt?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'Specifies the number of days after creation that a recovery point is deleted. Must be greater than 90 days plus <code>MoveToColdStorageAfterDays</code>. ',
    ),
  ),
  'MoveToColdStorageAt?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'Specifies the number of days after creation that a recovery point is moved to cold storage. ',
    ),
  ),
}).describe(
  'Specifies how long in days before a recovery point transitions to cold storage or is deleted. ',
)

export type AwsBackupRecoveryPointCalculatedLifecycleDetails =
  typeof AwsBackupRecoveryPointCalculatedLifecycleDetailsSchema.infer

export const AwsBackupRecoveryPointCreatedByDetailsSchema = type({
  'BackupPlanArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'An Amazon Resource Name (ARN) that uniquely identifies a backup plan. ',
    ),
  ),
  'BackupPlanId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('Uniquely identifies a backup plan. '),
  ),
  'BackupPlanVersion?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'Unique, randomly generated, Unicode, UTF-8 encoded strings that are at most 1,024 bytes long. Version IDs cannot be edited. ',
    ),
  ),
  'BackupRuleId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'Uniquely identifies a rule used to schedule the backup of a selection of resources. ',
    ),
  ),
}).describe(
  'Contains information about the backup plan and rule that Backup used to initiate the recovery point backup. ',
)

export type AwsBackupRecoveryPointCreatedByDetails =
  typeof AwsBackupRecoveryPointCreatedByDetailsSchema.infer

export const AwsBackupRecoveryPointLifecycleDetailsSchema = type({
  'DeleteAfterDays?': type(LongSchema).and(
    type('unknown').describe(
      'Specifies the number of days after creation that a recovery point is deleted. Must be greater than 90 days plus <code>MoveToColdStorageAfterDays</code>. ',
    ),
  ),
  'MoveToColdStorageAfterDays?': type(LongSchema).and(
    type('unknown').describe(
      'Specifies the number of days after creation that a recovery point is moved to cold storage. ',
    ),
  ),
}).describe(
  'Contains an array of Transition objects specifying how long in days before a recovery point transitions to cold storage or is deleted. ',
)

export type AwsBackupRecoveryPointLifecycleDetails =
  typeof AwsBackupRecoveryPointLifecycleDetailsSchema.infer

export const AwsBackupRecoveryPointDetailsSchema = type({
  'BackupSizeInBytes?': type(LongSchema).and(
    type('unknown').describe('The size, in bytes, of a backup. '),
  ),
  'BackupVaultArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'An Amazon Resource Name (ARN) that uniquely identifies a backup vault. ',
    ),
  ),
  'BackupVaultName?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The name of a logical container where backups are stored. Backup vaults are identified by names that are unique to the Amazon Web Services account used to create them and the Amazon Web Services Region where they are created. They consist of lowercase letters, numbers, and hyphens. ',
    ),
  ),
  'CalculatedLifecycle?': type(AwsBackupRecoveryPointCalculatedLifecycleDetailsSchema).and(
    type('unknown').describe(
      'A <code>CalculatedLifecycle</code> object containing <code>DeleteAt</code> and <code>MoveToColdStorageAt</code> timestamps. ',
    ),
  ),
  'CompletionDate?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The date and time that a job to create a recovery point is completed, in Unix format and UTC. The value of <code>CompletionDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM. ',
    ),
  ),
  'CreatedBy?': type(AwsBackupRecoveryPointCreatedByDetailsSchema).and(
    type('unknown').describe(
      'Contains identifying information about the creation of a recovery point, including the <code>BackupPlanArn</code>, <code>BackupPlanId</code>, <code>BackupPlanVersion</code>, and <code>BackupRuleId</code> of the backup plan that is used to create it. ',
    ),
  ),
  'CreationDate?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The date and time a recovery point is created, in Unix format and UTC. The value of <code>CreationDate</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM. ',
    ),
  ),
  'EncryptionKeyArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The ARN for the server-side encryption key that is used to protect your backups. ',
    ),
  ),
  'IamRoleArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'Specifies the IAM role ARN used to create the target recovery point ',
    ),
  ),
  'IsEncrypted?': type(BooleanSchema).and(
    type('unknown').describe(
      'A Boolean value that is returned as <code>TRUE</code> if the specified recovery point is encrypted, or <code>FALSE</code> if the recovery point is not encrypted. ',
    ),
  ),
  'LastRestoreTime?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The date and time that a recovery point was last restored, in Unix format and UTC. The value of <code>LastRestoreTime</code> is accurate to milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM. ',
    ),
  ),
  'Lifecycle?': type(AwsBackupRecoveryPointLifecycleDetailsSchema).and(
    type('unknown').describe(
      'The lifecycle defines when a protected resource is transitioned to cold storage and when it expires. Backup transitions and expires backups automatically according to the lifecycle that you define ',
    ),
  ),
  'RecoveryPointArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe('An ARN that uniquely identifies a recovery point. '),
  ),
  'ResourceArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'An ARN that uniquely identifies a resource. The format of the ARN depends on the resource type. ',
    ),
  ),
  'ResourceType?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The type of Amazon Web Services resource saved as a recovery point, such as an Amazon EBS volume or an Amazon RDS database. ',
    ),
  ),
  'SourceBackupVaultArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The ARN for the backup vault where the recovery point was originally copied from. If the recovery point is restored to the same account, this value will be null. ',
    ),
  ),
  'Status?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>A status code specifying the state of the recovery point. Valid values are as follows:</p> <ul> <li> <p> <code>COMPLETED</code> </p> </li> <li> <p> <code>DELETING</code> </p> </li> <li> <p> <code>EXPIRED</code> </p> </li> <li> <p> <code>PARTIAL</code> </p> </li> </ul>',
    ),
  ),
  'StatusMessage?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'A message explaining the reason of the recovery point deletion failure. ',
    ),
  ),
  'StorageClass?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>Specifies the storage class of the recovery point. Valid values are as follows:</p> <ul> <li> <p> <code>COLD</code> </p> </li> <li> <p> <code>DELETED</code> </p> </li> <li> <p> <code>WARM</code> </p> </li> </ul>',
    ),
  ),
}).describe(
  'Contains detailed information about the recovery points stored in an Backup backup vault. A backup, or recovery point, represents the content of a resource at a specified time. ',
)

export type AwsBackupRecoveryPointDetails = typeof AwsBackupRecoveryPointDetailsSchema.infer

export const AwsEc2LaunchTemplateDataBlockDeviceMappingSetEbsDetailsSchema = type({
  'DeleteOnTermination?': type(BooleanSchema).and(
    type('unknown').describe(
      ' Indicates whether the EBS volume is deleted on instance termination. ',
    ),
  ),
  'Encrypted?': type(BooleanSchema).and(
    type('unknown').describe(
      " Indicates whether the EBS volume is encrypted. Encrypted volumes can only be attached to instances that support Amazon EBS encryption. If you're creating a volume from a snapshot, you can't specify an encryption value. ",
    ),
  ),
  'Iops?': type(IntegerSchema).and(
    type('unknown').describe(' The number of I/O operations per second (IOPS). '),
  ),
  'KmsKeyId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Name (ARN) of the symmetric Key Management Service (KMS) customer managed key used for encryption. ',
    ),
  ),
  'SnapshotId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' The ID of the EBS snapshot. '),
  ),
  'Throughput?': type(IntegerSchema).and(
    type('unknown').describe(
      ' The throughput to provision for a gp3 volume, with a maximum of 1,000 MiB/s. ',
    ),
  ),
  'VolumeSize?': type(IntegerSchema).and(
    type('unknown').describe(
      ' The size of the volume, in GiBs. You must specify either a snapshot ID or a volume size. ',
    ),
  ),
  'VolumeType?': type(NonEmptyStringSchema).and(type('unknown').describe(' The volume type. ')),
}).describe(
  ' Parameters for a block device for an Amazon Elastic Block Store (Amazon EBS) volume in an Amazon EC2 launch template. ',
)

export type AwsEc2LaunchTemplateDataBlockDeviceMappingSetEbsDetails =
  typeof AwsEc2LaunchTemplateDataBlockDeviceMappingSetEbsDetailsSchema.infer

export const AwsEc2LaunchTemplateDataBlockDeviceMappingSetDetailsSchema = type({
  'DeviceName?': type(NonEmptyStringSchema).and(type('unknown').describe(' The device name. ')),
  'Ebs?': type(AwsEc2LaunchTemplateDataBlockDeviceMappingSetEbsDetailsSchema).and(
    type('unknown').describe(
      ' Parameters used to automatically set up Amazon EBS volumes when the instance is launched. ',
    ),
  ),
  'NoDevice?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      ' Omits the device from the block device mapping when an empty string is specified. ',
    ),
  ),
  'VirtualName?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      ' The virtual device name (ephemeralN). Instance store volumes are numbered starting from 0. An instance type with 2 available instance store volumes can specify mappings for <code>ephemeral0</code> and <code>ephemeral1</code>. The number of available instance store volumes depends on the instance type. ',
    ),
  ),
}).describe(
  ' Information about a block device mapping for an Amazon Elastic Compute Cloud (Amazon EC2) launch template. ',
)

export type AwsEc2LaunchTemplateDataBlockDeviceMappingSetDetails =
  typeof AwsEc2LaunchTemplateDataBlockDeviceMappingSetDetailsSchema.infer

export const AwsEc2LaunchTemplateDataBlockDeviceMappingSetListSchema = type(
  AwsEc2LaunchTemplateDataBlockDeviceMappingSetDetailsSchema,
).array()

export type AwsEc2LaunchTemplateDataBlockDeviceMappingSetList =
  typeof AwsEc2LaunchTemplateDataBlockDeviceMappingSetListSchema.infer

export const AwsEc2LaunchTemplateDataCapacityReservationSpecificationCapacityReservationTargetDetailsSchema =
  type({
    'CapacityReservationId?': type(NonEmptyStringSchema).and(
      type('unknown').describe(
        ' The ID of the Capacity Reservation in which to run the instance. ',
      ),
    ),
    'CapacityReservationResourceGroupArn?': type(NonEmptyStringSchema).and(
      type('unknown').describe(
        ' The Amazon Resource Name (ARN) of the Capacity Reservation resource group in which to run the instance. ',
      ),
    ),
  }).describe(
    ' Information about the target Capacity Reservation or Capacity Reservation group in which to run an Amazon EC2 instance. ',
  )

export type AwsEc2LaunchTemplateDataCapacityReservationSpecificationCapacityReservationTargetDetails =
  typeof AwsEc2LaunchTemplateDataCapacityReservationSpecificationCapacityReservationTargetDetailsSchema.infer

export const AwsEc2LaunchTemplateDataCapacityReservationSpecificationDetailsSchema = type({
  'CapacityReservationPreference?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      " Indicates the instance's Capacity Reservation preferences. If equal to <code>open</code>, the instance can run in any open Capacity Reservation that has matching attributes (instance type, platform, Availability Zone). If equal to <code>none</code>, the instance avoids running in a Capacity Reservation even if one is available. The instance runs in On-Demand capacity. ",
    ),
  ),
  'CapacityReservationTarget?': type(
    AwsEc2LaunchTemplateDataCapacityReservationSpecificationCapacityReservationTargetDetailsSchema,
  ).and(type('unknown').describe(' Specifies a target Capacity Reservation. ')),
}).describe(' Specifies the Capacity Reservation targeting option of an Amazon EC2 instance. ')

export type AwsEc2LaunchTemplateDataCapacityReservationSpecificationDetails =
  typeof AwsEc2LaunchTemplateDataCapacityReservationSpecificationDetailsSchema.infer

export const AwsEc2LaunchTemplateDataCpuOptionsDetailsSchema = type({
  'CoreCount?': type(IntegerSchema).and(
    type('unknown').describe(' The number of CPU cores for the instance. '),
  ),
  'ThreadsPerCore?': type(IntegerSchema).and(
    type('unknown').describe(
      ' The number of threads per CPU core. A value of <code>1</code> disables multithreading for the instance, The default value is <code>2</code>. ',
    ),
  ),
}).describe(
  ' Specifies the CPU options for an Amazon EC2 instance. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-optimize-cpu.html">Optimize CPU options</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>. ',
)

export type AwsEc2LaunchTemplateDataCpuOptionsDetails =
  typeof AwsEc2LaunchTemplateDataCpuOptionsDetailsSchema.infer

export const AwsEc2LaunchTemplateDataCreditSpecificationDetailsSchema = type({
  'CpuCredits?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' The credit option for CPU usage of a T instance. '),
  ),
}).describe(' Specifies the credit option for CPU usage of a T2, T3, or T3a Amazon EC2 instance. ')

export type AwsEc2LaunchTemplateDataCreditSpecificationDetails =
  typeof AwsEc2LaunchTemplateDataCreditSpecificationDetailsSchema.infer

export const AwsEc2LaunchTemplateDataElasticGpuSpecificationSetDetailsSchema = type({
  'Type?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' The type of Elastic Graphics accelerator. '),
  ),
}).describe(
  ' Provides details about an Elastic Graphics specification for an Amazon EC2 launch template. ',
)

export type AwsEc2LaunchTemplateDataElasticGpuSpecificationSetDetails =
  typeof AwsEc2LaunchTemplateDataElasticGpuSpecificationSetDetailsSchema.infer

export const AwsEc2LaunchTemplateDataElasticGpuSpecificationSetListSchema = type(
  AwsEc2LaunchTemplateDataElasticGpuSpecificationSetDetailsSchema,
).array()

export type AwsEc2LaunchTemplateDataElasticGpuSpecificationSetList =
  typeof AwsEc2LaunchTemplateDataElasticGpuSpecificationSetListSchema.infer

export const AwsEc2LaunchTemplateDataElasticInferenceAcceleratorSetDetailsSchema = type({
  'Count?': type(IntegerSchema).and(
    type('unknown').describe(
      ' The number of Elastic Inference accelerators to attach to the instance. ',
    ),
  ),
  'Type?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' The type of Elastic Inference accelerator. '),
  ),
}).describe(' Provides details for an Amazon Elastic Inference accelerator. ')

export type AwsEc2LaunchTemplateDataElasticInferenceAcceleratorSetDetails =
  typeof AwsEc2LaunchTemplateDataElasticInferenceAcceleratorSetDetailsSchema.infer

export const AwsEc2LaunchTemplateDataElasticInferenceAcceleratorSetListSchema = type(
  AwsEc2LaunchTemplateDataElasticInferenceAcceleratorSetDetailsSchema,
).array()

export type AwsEc2LaunchTemplateDataElasticInferenceAcceleratorSetList =
  typeof AwsEc2LaunchTemplateDataElasticInferenceAcceleratorSetListSchema.infer

export const AwsEc2LaunchTemplateDataEnclaveOptionsDetailsSchema = type({
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe(
      ' If this parameter is set to <code>true</code>, the instance is enabled for Amazon Web Services Nitro Enclaves. ',
    ),
  ),
}).describe(' Indicates whether the instance is enabled for Amazon Web Services Nitro Enclaves. ')

export type AwsEc2LaunchTemplateDataEnclaveOptionsDetails =
  typeof AwsEc2LaunchTemplateDataEnclaveOptionsDetailsSchema.infer

export const AwsEc2LaunchTemplateDataHibernationOptionsDetailsSchema = type({
  'Configured?': type(BooleanSchema).and(
    type('unknown').describe(
      ' If you set this parameter to <code>true</code>, the instance is enabled for hibernation. ',
    ),
  ),
}).describe(' Specifies whether your Amazon EC2 instance is configured for hibernation. ')

export type AwsEc2LaunchTemplateDataHibernationOptionsDetails =
  typeof AwsEc2LaunchTemplateDataHibernationOptionsDetailsSchema.infer

export const AwsEc2LaunchTemplateDataIamInstanceProfileDetailsSchema = type({
  'Arn?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' The Amazon Resource Name (ARN) of the instance profile. '),
  ),
  'Name?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' The name of the instance profile. '),
  ),
}).describe(
  ' Provides details for an Identity and Access Management (IAM) instance profile, which is a container for an IAM role for your instance. ',
)

export type AwsEc2LaunchTemplateDataIamInstanceProfileDetails =
  typeof AwsEc2LaunchTemplateDataIamInstanceProfileDetailsSchema.infer

export const AwsEc2LaunchTemplateDataInstanceMarketOptionsSpotOptionsDetailsSchema = type({
  'BlockDurationMinutes?': type(IntegerSchema).and(type('unknown').describe(' Deprecated. ')),
  'InstanceInterruptionBehavior?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' The behavior when a Spot Instance is interrupted. '),
  ),
  'MaxPrice?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      " The maximum hourly price you're willing to pay for the Spot Instances. ",
    ),
  ),
  'SpotInstanceType?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' The Spot Instance request type. '),
  ),
  'ValidUntil?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      ' The end date of the request, in UTC format (YYYY-MM-DDTHH:MM:SSZ), for persistent requests. ',
    ),
  ),
}).describe(' Provides details about the market (purchasing) options for Spot Instances. ')

export type AwsEc2LaunchTemplateDataInstanceMarketOptionsSpotOptionsDetails =
  typeof AwsEc2LaunchTemplateDataInstanceMarketOptionsSpotOptionsDetailsSchema.infer

export const AwsEc2LaunchTemplateDataInstanceMarketOptionsDetailsSchema = type({
  'MarketType?': type(NonEmptyStringSchema).and(type('unknown').describe(' The market type. ')),
  'SpotOptions?': type(AwsEc2LaunchTemplateDataInstanceMarketOptionsSpotOptionsDetailsSchema).and(
    type('unknown').describe(' The options for Spot Instances. '),
  ),
}).describe(' Provides details about the market (purchasing) option for an Amazon EC2 instance. ')

export type AwsEc2LaunchTemplateDataInstanceMarketOptionsDetails =
  typeof AwsEc2LaunchTemplateDataInstanceMarketOptionsDetailsSchema.infer

export const AwsEc2LaunchTemplateDataInstanceRequirementsAcceleratorCountDetailsSchema = type({
  'Max?': type(IntegerSchema).and(
    type('unknown').describe(
      " The maximum number of accelerators. If this parameter isn't specified, there's no maximum limit. To exclude accelerator-enabled instance types, set <code>Max</code> to <code>0</code>. ",
    ),
  ),
  'Min?': type(IntegerSchema).and(
    type('unknown').describe(
      " The minimum number of accelerators. If this parameter isn't specified, there's no minimum limit. ",
    ),
  ),
}).describe(
  ' The minimum and maximum number of accelerators (GPUs, FPGAs, or Amazon Web Services Inferentia chips) on an Amazon EC2 instance. ',
)

export type AwsEc2LaunchTemplateDataInstanceRequirementsAcceleratorCountDetails =
  typeof AwsEc2LaunchTemplateDataInstanceRequirementsAcceleratorCountDetailsSchema.infer

export const AwsEc2LaunchTemplateDataInstanceRequirementsAcceleratorTotalMemoryMiBDetailsSchema =
  type({
    'Max?': type(IntegerSchema).and(
      type('unknown').describe(
        " The maximum amount of memory, in MiB. If this parameter isn't specified, there's no maximum limit. ",
      ),
    ),
    'Min?': type(IntegerSchema).and(
      type('unknown').describe(
        " The minimum amount of memory, in MiB. If <code>0</code> is specified, there's no maximum limit. ",
      ),
    ),
  }).describe(
    ' The minimum and maximum amount of memory, in MiB, for the accelerators on an Amazon EC2 instance. ',
  )

export type AwsEc2LaunchTemplateDataInstanceRequirementsAcceleratorTotalMemoryMiBDetails =
  typeof AwsEc2LaunchTemplateDataInstanceRequirementsAcceleratorTotalMemoryMiBDetailsSchema.infer

export const AwsEc2LaunchTemplateDataInstanceRequirementsBaselineEbsBandwidthMbpsDetailsSchema =
  type({
    'Max?': type(IntegerSchema).and(
      type('unknown').describe(
        " The maximum baseline bandwidth, in Mbps. If this parameter is omitted, there's no maximum limit. ",
      ),
    ),
    'Min?': type(IntegerSchema).and(
      type('unknown').describe(
        " The minimum baseline bandwidth, in Mbps. If this parameter is omitted, there's no minimum limit. ",
      ),
    ),
  }).describe(
    ' The minimum and maximum baseline bandwidth to Amazon Elastic Block Store (Amazon EBS), in Mbps. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-optimized.html">Amazon EBS–optimized instances </a> in the <i>Amazon EC2 User Guide</i>. ',
  )

export type AwsEc2LaunchTemplateDataInstanceRequirementsBaselineEbsBandwidthMbpsDetails =
  typeof AwsEc2LaunchTemplateDataInstanceRequirementsBaselineEbsBandwidthMbpsDetailsSchema.infer

export const AwsEc2LaunchTemplateDataInstanceRequirementsMemoryGiBPerVCpuDetailsSchema = type({
  'Max?': type(DoubleSchema).and(
    type('unknown').describe(
      " The maximum amount of memory per vCPU, in GiB. If this parameter is omitted, there's no maximum limit. ",
    ),
  ),
  'Min?': type(DoubleSchema).and(
    type('unknown').describe(
      " The minimum amount of memory per vCPU, in GiB. If this parameter is omitted, there's no maximum limit. ",
    ),
  ),
}).describe(' The minimum and maximum amount of memory per vCPU, in GiB. ')

export type AwsEc2LaunchTemplateDataInstanceRequirementsMemoryGiBPerVCpuDetails =
  typeof AwsEc2LaunchTemplateDataInstanceRequirementsMemoryGiBPerVCpuDetailsSchema.infer

export const AwsEc2LaunchTemplateDataInstanceRequirementsMemoryMiBDetailsSchema = type({
  'Max?': type(IntegerSchema).and(
    type('unknown').describe(' The maximum amount of memory, in MiB. '),
  ),
  'Min?': type(IntegerSchema).and(
    type('unknown').describe(' The minimum amount of memory, in MiB. '),
  ),
}).describe(' The minimum and maximum amount of memory, in MiB, for an Amazon EC2 instance. ')

export type AwsEc2LaunchTemplateDataInstanceRequirementsMemoryMiBDetails =
  typeof AwsEc2LaunchTemplateDataInstanceRequirementsMemoryMiBDetailsSchema.infer

export const AwsEc2LaunchTemplateDataInstanceRequirementsNetworkInterfaceCountDetailsSchema = type({
  'Max?': type(IntegerSchema).and(
    type('unknown').describe(' The maximum number of network interfaces. '),
  ),
  'Min?': type(IntegerSchema).and(
    type('unknown').describe(' The minimum number of network interfaces. '),
  ),
}).describe(
  ' The minimum and maximum number of network interfaces to be attached to an Amazon EC2 instance. ',
)

export type AwsEc2LaunchTemplateDataInstanceRequirementsNetworkInterfaceCountDetails =
  typeof AwsEc2LaunchTemplateDataInstanceRequirementsNetworkInterfaceCountDetailsSchema.infer

export const AwsEc2LaunchTemplateDataInstanceRequirementsTotalLocalStorageGBDetailsSchema = type({
  'Max?': type(DoubleSchema).and(
    type('unknown').describe(' The maximum amount of total local storage, in GB. '),
  ),
  'Min?': type(DoubleSchema).and(
    type('unknown').describe(' The minimum amount of total local storage, in GB. '),
  ),
}).describe(
  ' The minimum and maximum amount of total local storage, in GB, that an Amazon EC2 instance uses. ',
)

export type AwsEc2LaunchTemplateDataInstanceRequirementsTotalLocalStorageGBDetails =
  typeof AwsEc2LaunchTemplateDataInstanceRequirementsTotalLocalStorageGBDetailsSchema.infer

export const AwsEc2LaunchTemplateDataInstanceRequirementsVCpuCountDetailsSchema = type({
  'Max?': type(IntegerSchema).and(type('unknown').describe(' The maximum number of vCPUs. ')),
  'Min?': type(IntegerSchema).and(type('unknown').describe(' The minimum number of vCPUs. ')),
}).describe(' The minimum and maximum number of vCPUs for an Amazon EC2 instance. ')

export type AwsEc2LaunchTemplateDataInstanceRequirementsVCpuCountDetails =
  typeof AwsEc2LaunchTemplateDataInstanceRequirementsVCpuCountDetailsSchema.infer

export const AwsEc2LaunchTemplateDataInstanceRequirementsDetailsSchema = type({
  'AcceleratorCount?': type(
    AwsEc2LaunchTemplateDataInstanceRequirementsAcceleratorCountDetailsSchema,
  ).and(
    type('unknown').describe(
      ' The minimum and maximum number of accelerators (GPUs, FPGAs, or Amazon Web Services Inferentia chips) on an instance. ',
    ),
  ),
  'AcceleratorManufacturers?': type(NonEmptyStringListSchema).and(
    type('unknown').describe(
      'Indicates whether instance types must have accelerators by specific manufacturers. ',
    ),
  ),
  'AcceleratorNames?': type(NonEmptyStringListSchema).and(
    type('unknown').describe(' The accelerators that must be on the instance type. '),
  ),
  'AcceleratorTotalMemoryMiB?': type(
    AwsEc2LaunchTemplateDataInstanceRequirementsAcceleratorTotalMemoryMiBDetailsSchema,
  ).and(
    type('unknown').describe(
      ' The minimum and maximum amount of total accelerator memory, in MiB. ',
    ),
  ),
  'AcceleratorTypes?': type(NonEmptyStringListSchema).and(
    type('unknown').describe('The accelerator types that must be on the instance type. '),
  ),
  'BareMetal?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'Indicates whether bare metal instance types must be included, excluded, or required. ',
    ),
  ),
  'BaselineEbsBandwidthMbps?': type(
    AwsEc2LaunchTemplateDataInstanceRequirementsBaselineEbsBandwidthMbpsDetailsSchema,
  ).and(
    type('unknown').describe(
      ' The minimum and maximum baseline bandwidth to Amazon EBS, in Mbps. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-optimized.html">Amazon EBS optimized instances</a> in the <i>Amazon EC2 User Guide</i>. ',
    ),
  ),
  'BurstablePerformance?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      ' Indicates whether burstable performance T instance types are included, excluded, or required. For more information, <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/burstable-performance-instances.html">Burstable performance instances</a> in the <i>Amazon EC2 User Guide</i>. ',
    ),
  ),
  'CpuManufacturers?': type(NonEmptyStringListSchema).and(
    type('unknown').describe(' The CPU manufacturers to include. '),
  ),
  'ExcludedInstanceTypes?': type(NonEmptyStringListSchema).and(
    type('unknown').describe(' The instance types to exclude. '),
  ),
  'InstanceGenerations?': type(NonEmptyStringListSchema).and(
    type('unknown').describe(
      ' Indicates whether current or previous generation instance types are included. ',
    ),
  ),
  'LocalStorage?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      ' Indicates whether instance types with instance store volumes are included, excluded, or required. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/InstanceStorage.html">Amazon EC2 instance store</a> in the <i>Amazon EC2 User Guide</i>. ',
    ),
  ),
  'LocalStorageTypes?': type(NonEmptyStringListSchema).and(
    type('unknown').describe(' The type of local storage that is required. '),
  ),
  'MemoryGiBPerVCpu?': type(
    AwsEc2LaunchTemplateDataInstanceRequirementsMemoryGiBPerVCpuDetailsSchema,
  ).and(type('unknown').describe(' The minimum and maximum amount of memory per vCPU, in GiB. ')),
  'MemoryMiB?': type(AwsEc2LaunchTemplateDataInstanceRequirementsMemoryMiBDetailsSchema).and(
    type('unknown').describe(' The minimum and maximum amount of memory, in MiB. '),
  ),
  'NetworkInterfaceCount?': type(
    AwsEc2LaunchTemplateDataInstanceRequirementsNetworkInterfaceCountDetailsSchema,
  ).and(type('unknown').describe(' The minimum and maximum number of network interfaces. ')),
  'OnDemandMaxPricePercentageOverLowestPrice?': type(IntegerSchema).and(
    type('unknown').describe(
      "<p> The price protection threshold for On-Demand Instances. This is the maximum you'll pay for an On-Demand Instance, expressed as a percentage above the least expensive current generation M, C, or R instance type with your specified attributes. When Amazon EC2 selects instance types with your attributes, it excludes instance types priced above your threshold.</p> <p>The parameter accepts an integer, which Amazon EC2 interprets as a percentage.</p> <p>A high value, such as <code>999999</code>, turns off price protection.</p>",
    ),
  ),
  'RequireHibernateSupport?': type(BooleanSchema).and(
    type('unknown').describe(
      ' Indicates whether instance types must support hibernation for On-Demand Instances. ',
    ),
  ),
  'SpotMaxPricePercentageOverLowestPrice?': type(IntegerSchema).and(
    type('unknown').describe(
      "<p> The price protection threshold for Spot Instances. This is the maximum you'll pay for a Spot Instance, expressed as a percentage above the least expensive current generation M, C, or R instance type with your specified attributes. When Amazon EC2 selects instance types with your attributes, it excludes instance types priced above your threshold. </p> <p>The parameter accepts an integer, which Amazon EC2 interprets as a percentage.</p> <p>A high value, such as <code>999999</code>, turns off price protection.</p>",
    ),
  ),
  'TotalLocalStorageGB?': type(
    AwsEc2LaunchTemplateDataInstanceRequirementsTotalLocalStorageGBDetailsSchema,
  ).and(
    type('unknown').describe(' The minimum and maximum amount of total local storage, in GB. '),
  ),
  'VCpuCount?': type(AwsEc2LaunchTemplateDataInstanceRequirementsVCpuCountDetailsSchema).and(
    type('unknown').describe(' The minimum and maximum number of vCPUs. '),
  ),
}).describe(' The attributes for the Amazon EC2 instance types. ')

export type AwsEc2LaunchTemplateDataInstanceRequirementsDetails =
  typeof AwsEc2LaunchTemplateDataInstanceRequirementsDetailsSchema.infer

export const AwsEc2LaunchTemplateDataLicenseSetDetailsSchema = type({
  'LicenseConfigurationArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' The Amazon Resource Name (ARN) of the license configuration. '),
  ),
}).describe(' Provides details about the license configuration for an Amazon EC2 instance. ')

export type AwsEc2LaunchTemplateDataLicenseSetDetails =
  typeof AwsEc2LaunchTemplateDataLicenseSetDetailsSchema.infer

export const AwsEc2LaunchTemplateDataLicenseSetListSchema = type(
  AwsEc2LaunchTemplateDataLicenseSetDetailsSchema,
).array()

export type AwsEc2LaunchTemplateDataLicenseSetList =
  typeof AwsEc2LaunchTemplateDataLicenseSetListSchema.infer

export const AwsEc2LaunchTemplateDataMaintenanceOptionsDetailsSchema = type({
  'AutoRecovery?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      ' Disables the automatic recovery behavior of your instance or sets it to default. ',
    ),
  ),
}).describe(' The maintenance options of an Amazon EC2 instance. ')

export type AwsEc2LaunchTemplateDataMaintenanceOptionsDetails =
  typeof AwsEc2LaunchTemplateDataMaintenanceOptionsDetailsSchema.infer

export const AwsEc2LaunchTemplateDataMetadataOptionsDetailsSchema = type({
  'HttpEndpoint?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      " Enables or disables the HTTP metadata endpoint on your instances. If the parameter is not specified, the default state is enabled, and you won't be able to access your instance metadata. ",
    ),
  ),
  'HttpProtocolIpv6?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      ' Enables or disables the IPv6 endpoint for the instance metadata service. ',
    ),
  ),
  'HttpTokens?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' The state of token usage for your instance metadata requests. '),
  ),
  'HttpPutResponseHopLimit?': type(IntegerSchema).and(
    type('unknown').describe(
      ' The desired HTTP PUT response hop limit for instance metadata requests. The larger the number, the further instance metadata requests can travel. ',
    ),
  ),
  'InstanceMetadataTags?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      ' When set to <code>enabled</code>, this parameter allows access to instance tags from the instance metadata. When set to <code>disabled</code>, it turns off access to instance tags from the instance metadata. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Using_Tags.html#work-with-tags-in-IMDS">Work with instance tags in instance metadata</a> in the <i>Amazon EC2 User Guide</i>. ',
    ),
  ),
}).describe(' Specifies the metadata options for an Amazon EC2 instance. ')

export type AwsEc2LaunchTemplateDataMetadataOptionsDetails =
  typeof AwsEc2LaunchTemplateDataMetadataOptionsDetailsSchema.infer

export const AwsEc2LaunchTemplateDataMonitoringDetailsSchema = type({
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe(
      ' Enables detailed monitoring when <code>true</code> is specified. Otherwise, basic monitoring is enabled. For more information about detailed monitoring, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-cloudwatch-new.html">Enable or turn off detailed monitoring for your instances</a> in the <i>Amazon EC2 User Guide</i>. ',
    ),
  ),
}).describe(' The monitoring for an Amazon EC2 instance. ')

export type AwsEc2LaunchTemplateDataMonitoringDetails =
  typeof AwsEc2LaunchTemplateDataMonitoringDetailsSchema.infer

export const AwsEc2LaunchTemplateDataNetworkInterfaceSetIpv4PrefixesDetailsSchema = type({
  'Ipv4Prefix?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      ' The IPv4 prefix. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-prefix-eni.html">Assigning prefixes to Amazon EC2 network interfaces</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>. ',
    ),
  ),
}).describe(' Provides details on one or more IPv4 prefixes for a network interface. ')

export type AwsEc2LaunchTemplateDataNetworkInterfaceSetIpv4PrefixesDetails =
  typeof AwsEc2LaunchTemplateDataNetworkInterfaceSetIpv4PrefixesDetailsSchema.infer

export const AwsEc2LaunchTemplateDataNetworkInterfaceSetIpv4PrefixesListSchema = type(
  AwsEc2LaunchTemplateDataNetworkInterfaceSetIpv4PrefixesDetailsSchema,
).array()

export type AwsEc2LaunchTemplateDataNetworkInterfaceSetIpv4PrefixesList =
  typeof AwsEc2LaunchTemplateDataNetworkInterfaceSetIpv4PrefixesListSchema.infer

export const AwsEc2LaunchTemplateDataNetworkInterfaceSetIpv6AddressesDetailsSchema = type({
  'Ipv6Address?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      ' One or more specific IPv6 addresses from the IPv6 CIDR block range of your subnet. ',
    ),
  ),
}).describe(' Specifies an IPv6 address in an Amazon EC2 launch template. ')

export type AwsEc2LaunchTemplateDataNetworkInterfaceSetIpv6AddressesDetails =
  typeof AwsEc2LaunchTemplateDataNetworkInterfaceSetIpv6AddressesDetailsSchema.infer

export const AwsEc2LaunchTemplateDataNetworkInterfaceSetIpv6AddressesListSchema = type(
  AwsEc2LaunchTemplateDataNetworkInterfaceSetIpv6AddressesDetailsSchema,
).array()

export type AwsEc2LaunchTemplateDataNetworkInterfaceSetIpv6AddressesList =
  typeof AwsEc2LaunchTemplateDataNetworkInterfaceSetIpv6AddressesListSchema.infer

export const AwsEc2LaunchTemplateDataNetworkInterfaceSetIpv6PrefixesDetailsSchema = type({
  'Ipv6Prefix?': type(NonEmptyStringSchema).and(type('unknown').describe(' The IPv6 prefix. ')),
}).describe(
  ' Provides details on one or more IPv6 prefixes to be assigned to the network interface. ',
)

export type AwsEc2LaunchTemplateDataNetworkInterfaceSetIpv6PrefixesDetails =
  typeof AwsEc2LaunchTemplateDataNetworkInterfaceSetIpv6PrefixesDetailsSchema.infer

export const AwsEc2LaunchTemplateDataNetworkInterfaceSetIpv6PrefixesListSchema = type(
  AwsEc2LaunchTemplateDataNetworkInterfaceSetIpv6PrefixesDetailsSchema,
).array()

export type AwsEc2LaunchTemplateDataNetworkInterfaceSetIpv6PrefixesList =
  typeof AwsEc2LaunchTemplateDataNetworkInterfaceSetIpv6PrefixesListSchema.infer

export const AwsEc2LaunchTemplateDataNetworkInterfaceSetPrivateIpAddressesDetailsSchema = type({
  'Primary?': type(BooleanSchema).and(
    type('unknown').describe(
      ' Indicates whether the private IPv4 address is the primary private IPv4 address. Only one IPv4 address can be designated as primary. ',
    ),
  ),
  'PrivateIpAddress?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' The private IPv4 address. '),
  ),
}).describe(' One or more private IPv4 addresses. ')

export type AwsEc2LaunchTemplateDataNetworkInterfaceSetPrivateIpAddressesDetails =
  typeof AwsEc2LaunchTemplateDataNetworkInterfaceSetPrivateIpAddressesDetailsSchema.infer

export const AwsEc2LaunchTemplateDataNetworkInterfaceSetPrivateIpAddressesListSchema = type(
  AwsEc2LaunchTemplateDataNetworkInterfaceSetPrivateIpAddressesDetailsSchema,
).array()

export type AwsEc2LaunchTemplateDataNetworkInterfaceSetPrivateIpAddressesList =
  typeof AwsEc2LaunchTemplateDataNetworkInterfaceSetPrivateIpAddressesListSchema.infer

export const AwsEc2LaunchTemplateDataNetworkInterfaceSetDetailsSchema = type({
  'AssociateCarrierIpAddress?': type(BooleanSchema).and(
    type('unknown').describe(
      ' Indicates whether to associate a Carrier IP address with eth0 for a new network interface. You use this option when you launch an instance in a Wavelength Zone and want to associate a Carrier IP address with the network interface. For more information, see <a href="https://docs.aws.amazon.com/wavelength/latest/developerguide/how-wavelengths-work.html#provider-owned-ip">Carrier IP address</a> in the <i>Wavelength Developer Guide</i>. ',
    ),
  ),
  'AssociatePublicIpAddress?': type(BooleanSchema).and(
    type('unknown').describe(
      ' Associates a public IPv4 address with eth0 for a new network interface. ',
    ),
  ),
  'DeleteOnTermination?': type(BooleanSchema).and(
    type('unknown').describe(
      ' Indicates whether the network interface is deleted when the instance is terminated. ',
    ),
  ),
  'Description?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' A description for the network interface. '),
  ),
  'DeviceIndex?': type(IntegerSchema).and(
    type('unknown').describe(' The device index for the network interface attachment. '),
  ),
  'Groups?': type(NonEmptyStringListSchema).and(
    type('unknown').describe(' The IDs of one or more security groups. '),
  ),
  'InterfaceType?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' The type of network interface. '),
  ),
  'Ipv4PrefixCount?': type(IntegerSchema).and(
    type('unknown').describe(
      ' The number of IPv4 prefixes to be automatically assigned to the network interface. You cannot use this option if you use the <code>Ipv4Prefixes</code> option. ',
    ),
  ),
  'Ipv4Prefixes?': type(AwsEc2LaunchTemplateDataNetworkInterfaceSetIpv4PrefixesListSchema).and(
    type('unknown').describe(
      ' One or more IPv4 prefixes to be assigned to the network interface. You cannot use this option if you use the <code>Ipv4PrefixCount</code> option. ',
    ),
  ),
  'Ipv6AddressCount?': type(IntegerSchema).and(
    type('unknown').describe(
      " The number of IPv6 addresses to assign to a network interface. Amazon EC2 automatically selects the IPv6 addresses from the subnet range. You can't use this option if you use <code>Ipv6Addresses</code>. ",
    ),
  ),
  'Ipv6Addresses?': type(AwsEc2LaunchTemplateDataNetworkInterfaceSetIpv6AddressesListSchema).and(
    type('unknown').describe(
      " One or more specific IPv6 addresses from the IPv6 CIDR block range of your subnet. You can't use this option if you use <code>Ipv6AddressCount</code>. ",
    ),
  ),
  'Ipv6PrefixCount?': type(IntegerSchema).and(
    type('unknown').describe(
      ' The number of IPv6 prefixes to be automatically assigned to the network interface. You cannot use this option if you use the <code>Ipv6Prefix</code> option. ',
    ),
  ),
  'Ipv6Prefixes?': type(AwsEc2LaunchTemplateDataNetworkInterfaceSetIpv6PrefixesListSchema).and(
    type('unknown').describe(
      ' One or more IPv6 prefixes to be assigned to the network interface. You cannot use this option if you use the <code>Ipv6PrefixCount</code> option. ',
    ),
  ),
  'NetworkCardIndex?': type(IntegerSchema).and(
    type('unknown').describe(
      ' The index of the network card. Some instance types support multiple network cards. The primary network interface must be assigned to network card index <code>0</code>. The default is network card index <code>0</code>. ',
    ),
  ),
  'NetworkInterfaceId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' The ID of the network interface. '),
  ),
  'PrivateIpAddress?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' The primary private IPv4 address of the network interface. '),
  ),
  'PrivateIpAddresses?': type(
    AwsEc2LaunchTemplateDataNetworkInterfaceSetPrivateIpAddressesListSchema,
  ).and(type('unknown').describe(' One or more private IPv4 addresses. ')),
  'SecondaryPrivateIpAddressCount?': type(IntegerSchema).and(
    type('unknown').describe(
      ' The number of secondary private IPv4 addresses to assign to a network interface. ',
    ),
  ),
  'SubnetId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' The ID of the subnet for the network interface. '),
  ),
}).describe(
  ' One or more network interfaces to attach to an Amazon EC2 instance. If you specify a network interface, you must specify security groups and subnets as part of the network interface. ',
)

export type AwsEc2LaunchTemplateDataNetworkInterfaceSetDetails =
  typeof AwsEc2LaunchTemplateDataNetworkInterfaceSetDetailsSchema.infer

export const AwsEc2LaunchTemplateDataNetworkInterfaceSetListSchema = type(
  AwsEc2LaunchTemplateDataNetworkInterfaceSetDetailsSchema,
).array()

export type AwsEc2LaunchTemplateDataNetworkInterfaceSetList =
  typeof AwsEc2LaunchTemplateDataNetworkInterfaceSetListSchema.infer

export const AwsEc2LaunchTemplateDataPlacementDetailsSchema = type({
  'Affinity?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' The affinity setting for an instance on an EC2 Dedicated Host. '),
  ),
  'AvailabilityZone?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' The Availability Zone for the instance. '),
  ),
  'GroupName?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' The name of the placement group for the instance. '),
  ),
  'HostId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' The ID of the Dedicated Host for the instance. '),
  ),
  'HostResourceGroupArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Name (ARN) of the host resource group in which to launch the instances. ',
    ),
  ),
  'PartitionNumber?': type(IntegerSchema).and(
    type('unknown').describe(' The number of the partition the instance should launch in. '),
  ),
  'SpreadDomain?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' Reserved for future use. '),
  ),
  'Tenancy?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      ' The tenancy of the instance (if the instance is running in a VPC). An instance with a tenancy of dedicated runs on single-tenant hardware. ',
    ),
  ),
}).describe(' Provides details about the placement of an Amazon EC2 instance. ')

export type AwsEc2LaunchTemplateDataPlacementDetails =
  typeof AwsEc2LaunchTemplateDataPlacementDetailsSchema.infer

export const AwsEc2LaunchTemplateDataPrivateDnsNameOptionsDetailsSchema = type({
  'EnableResourceNameDnsAAAARecord?': type(BooleanSchema).and(
    type('unknown').describe(
      ' Indicates whether to respond to DNS queries for instance hostnames with DNS AAAA records. ',
    ),
  ),
  'EnableResourceNameDnsARecord?': type(BooleanSchema).and(
    type('unknown').describe(
      ' Indicates whether to respond to DNS queries for instance hostnames with DNS A records. ',
    ),
  ),
  'HostnameType?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' The type of hostname for EC2 instances. '),
  ),
}).describe(' Describes the options for Amazon EC2 instance hostnames. ')

export type AwsEc2LaunchTemplateDataPrivateDnsNameOptionsDetails =
  typeof AwsEc2LaunchTemplateDataPrivateDnsNameOptionsDetailsSchema.infer

export const AwsEc2LaunchTemplateDataDetailsSchema = type({
  'BlockDeviceMappingSet?': type(AwsEc2LaunchTemplateDataBlockDeviceMappingSetListSchema).and(
    type('unknown').describe(
      ' Information about a block device mapping for an Amazon EC2 launch template. ',
    ),
  ),
  'CapacityReservationSpecification?': type(
    AwsEc2LaunchTemplateDataCapacityReservationSpecificationDetailsSchema,
  ).and(
    type('unknown').describe(
      " Specifies an instance's Capacity Reservation targeting option. You can specify only one option at a time. ",
    ),
  ),
  'CpuOptions?': type(AwsEc2LaunchTemplateDataCpuOptionsDetailsSchema).and(
    type('unknown').describe(
      ' Specifies the CPU options for an instance. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-optimize-cpu.html">Optimize CPU options</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>. ',
    ),
  ),
  'CreditSpecification?': type(AwsEc2LaunchTemplateDataCreditSpecificationDetailsSchema).and(
    type('unknown').describe(
      ' Specifies the credit option for CPU usage of a T2, T3, or T3a instance. ',
    ),
  ),
  'DisableApiStop?': type(BooleanSchema).and(
    type('unknown').describe(
      ' Indicates whether to enable the instance for stop protection. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Stop_Start.html#Using_StopProtection">Enable stop protection</a> in the <i>Amazon EC2 User Guide</i>. ',
    ),
  ),
  'DisableApiTermination?': type(BooleanSchema).and(
    type('unknown').describe(
      " If you set this parameter to <code>true</code>, you can't terminate the instance using the Amazon EC2 console, CLI, or API. If set to <code>true</code>, you can. ",
    ),
  ),
  'EbsOptimized?': type(BooleanSchema).and(
    type('unknown').describe(' Indicates whether the instance is optimized for Amazon EBS I/O. '),
  ),
  'ElasticGpuSpecificationSet?': type(
    AwsEc2LaunchTemplateDataElasticGpuSpecificationSetListSchema,
  ).and(
    type('unknown').describe(
      ' Provides details about Elastic Graphics accelerators to associate with the instance. ',
    ),
  ),
  'ElasticInferenceAcceleratorSet?': type(
    AwsEc2LaunchTemplateDataElasticInferenceAcceleratorSetListSchema,
  ).and(type('unknown').describe(' The Amazon Elastic Inference accelerator for the instance. ')),
  'EnclaveOptions?': type(AwsEc2LaunchTemplateDataEnclaveOptionsDetailsSchema).and(
    type('unknown').describe(
      ' Indicates whether the Amazon EC2 instance is enabled for Amazon Web Services Nitro Enclaves. ',
    ),
  ),
  'HibernationOptions?': type(AwsEc2LaunchTemplateDataHibernationOptionsDetailsSchema).and(
    type('unknown').describe(
      ' Specifies whether your Amazon EC2 instance is configured for hibernation. ',
    ),
  ),
  'IamInstanceProfile?': type(AwsEc2LaunchTemplateDataIamInstanceProfileDetailsSchema).and(
    type('unknown').describe(
      ' The name or Amazon Resource Name (ARN) of an IAM instance profile. ',
    ),
  ),
  'ImageId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' The ID of the Amazon Machine Image (AMI). '),
  ),
  'InstanceInitiatedShutdownBehavior?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      ' Provides the options for specifying the instance initiated shutdown behavior. ',
    ),
  ),
  'InstanceMarketOptions?': type(AwsEc2LaunchTemplateDataInstanceMarketOptionsDetailsSchema).and(
    type('unknown').describe(' Specifies the market (purchasing) option for an instance. '),
  ),
  'InstanceRequirements?': type(AwsEc2LaunchTemplateDataInstanceRequirementsDetailsSchema).and(
    type('unknown').describe(
      " The attributes for the instance types. When you specify instance attributes, Amazon EC2 will identify instance types with these attributes. If you specify <code>InstanceRequirements</code>, you can't specify <code>InstanceType</code>. ",
    ),
  ),
  'InstanceType?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      ' The instance type. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html">Instance types</a> in the <i>Amazon EC2 User Guide</i>. If you specify <code>InstanceType</code>, you can\'t specify <code>InstanceRequirements</code>. ',
    ),
  ),
  'KernelId?': type(NonEmptyStringSchema).and(type('unknown').describe(' The ID of the kernel. ')),
  'KeyName?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      ' The name of the key pair that allows users to connect to the instance. ',
    ),
  ),
  'LicenseSet?': type(AwsEc2LaunchTemplateDataLicenseSetListSchema).and(
    type('unknown').describe(' Specifies a license configuration for an instance. '),
  ),
  'MaintenanceOptions?': type(AwsEc2LaunchTemplateDataMaintenanceOptionsDetailsSchema).and(
    type('unknown').describe(' The maintenance options of your instance. '),
  ),
  'MetadataOptions?': type(AwsEc2LaunchTemplateDataMetadataOptionsDetailsSchema).and(
    type('unknown').describe(
      ' The metadata options for the instance. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-metadata.html">Instance metadata and user data</a> in the <i>Amazon EC2 User Guide</i>. ',
    ),
  ),
  'Monitoring?': type(AwsEc2LaunchTemplateDataMonitoringDetailsSchema).and(
    type('unknown').describe(' The monitoring for the instance. '),
  ),
  'NetworkInterfaceSet?': type(AwsEc2LaunchTemplateDataNetworkInterfaceSetListSchema).and(
    type('unknown').describe(
      ' Specifies the parameters for a network interface that is attached to the instance. ',
    ),
  ),
  'Placement?': type(AwsEc2LaunchTemplateDataPlacementDetailsSchema).and(
    type('unknown').describe(' Specifies the placement of an instance. '),
  ),
  'PrivateDnsNameOptions?': type(AwsEc2LaunchTemplateDataPrivateDnsNameOptionsDetailsSchema).and(
    type('unknown').describe(' The options for the instance hostname. '),
  ),
  'RamDiskId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' The ID of the RAM disk. '),
  ),
  'SecurityGroupIdSet?': type(NonEmptyStringListSchema).and(
    type('unknown').describe(' One or more security group IDs. '),
  ),
  'SecurityGroupSet?': type(NonEmptyStringListSchema).and(
    type('unknown').describe(
      ' One or more security group names. For a nondefault VPC, you must use security group IDs instead. You cannot specify both a security group ID and security name in the same request. ',
    ),
  ),
  'UserData?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' The user data to make available to the instance. '),
  ),
}).describe(
  ' The information to include in an Amazon Elastic Compute Cloud (Amazon EC2) launch template. ',
)

export type AwsEc2LaunchTemplateDataDetails = typeof AwsEc2LaunchTemplateDataDetailsSchema.infer

export const AwsEc2LaunchTemplateDetailsSchema = type({
  'LaunchTemplateName?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' A name for the launch template. '),
  ),
  'Id?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' An ID for the launch template. '),
  ),
  'LaunchTemplateData?': type(AwsEc2LaunchTemplateDataDetailsSchema).and(
    type('unknown').describe(' The information to include in the launch template. '),
  ),
  'DefaultVersionNumber?': type(LongSchema).and(
    type('unknown').describe(' The default version of the launch template. '),
  ),
  'LatestVersionNumber?': type(LongSchema).and(
    type('unknown').describe(' The latest version of the launch template. '),
  ),
}).describe(
  ' Specifies the properties for creating an Amazon Elastic Compute Cloud (Amazon EC2) launch template. ',
)

export type AwsEc2LaunchTemplateDetails = typeof AwsEc2LaunchTemplateDetailsSchema.infer

export const AwsSageMakerNotebookInstanceMetadataServiceConfigurationDetailsSchema = type({
  'MinimumInstanceMetadataServiceVersion?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      ' Indicates the minimum IMDS version that the notebook instance supports. ',
    ),
  ),
}).describe(
  ' Information on the instance metadata service (IMDS) configuration of the notebook instance. ',
)

export type AwsSageMakerNotebookInstanceMetadataServiceConfigurationDetails =
  typeof AwsSageMakerNotebookInstanceMetadataServiceConfigurationDetailsSchema.infer

export const AwsSageMakerNotebookInstanceDetailsSchema = type({
  'AcceleratorTypes?': type(NonEmptyStringListSchema).and(
    type('unknown').describe(
      ' A list of Amazon Elastic Inference instance types to associate with the notebook instance. Currently, only one instance type can be associated with a notebook instance. ',
    ),
  ),
  'AdditionalCodeRepositories?': type(NonEmptyStringListSchema).and(
    type('unknown').describe(
      ' An array of up to three Git repositories associated with the notebook instance. These can be either the names of Git repositories stored as resources in your account, or the URL of Git repositories in <a href="https://docs.aws.amazon.com/codecommit/latest/userguide/welcome.html">CodeCommit</a> or in any other Git repository. These repositories are cloned at the same level as the default repository of your notebook instance. For more information, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/nbi-git-repo.html">Associating Git repositories with SageMaker notebook instances</a> in the <i>Amazon SageMaker Developer Guide</i>. ',
    ),
  ),
  'DefaultCodeRepository?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      ' The Git repository associated with the notebook instance as its default code repository. This can be either the name of a Git repository stored as a resource in your account, or the URL of a Git repository in <a href="https://docs.aws.amazon.com/codecommit/latest/userguide/welcome.html">CodeCommit</a> or in any other Git repository. When you open a notebook instance, it opens in the directory that contains this repository. For more information, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/nbi-git-repo.html">Associating Git repositories with SageMaker notebook instances</a> in the <i>Amazon SageMaker Developer Guide</i>. ',
    ),
  ),
  'DirectInternetAccess?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      ' Sets whether SageMaker provides internet access to the notebook instance. If you set this to <code>Disabled</code>, this notebook instance is able to access resources only in your VPC, and is not be able to connect to SageMaker training and endpoint services unless you configure a Network Address Translation (NAT) Gateway in your VPC. ',
    ),
  ),
  'FailureReason?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      ' If status of the instance is <code>Failed</code>, the reason it failed. ',
    ),
  ),
  'InstanceMetadataServiceConfiguration?': type(
    AwsSageMakerNotebookInstanceMetadataServiceConfigurationDetailsSchema,
  ).and(
    type('unknown').describe(' Information on the IMDS configuration of the notebook instance. '),
  ),
  'InstanceType?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      ' The type of machine learning (ML) compute instance to launch for the notebook instance. ',
    ),
  ),
  'KmsKeyId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Name (ARN) of an Key Management Service (KMS) key that SageMaker uses to encrypt data on the storage volume attached to your notebook instance. The KMS key you provide must be enabled. For information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/enabling-keys.html">Enabling and disabling keys</a> in the <i>Key Management Service Developer Guide</i>. ',
    ),
  ),
  'NetworkInterfaceId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      ' The network interface ID that SageMaker created when the instance was created. ',
    ),
  ),
  'NotebookInstanceArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' The Amazon Resource Name (ARN) of the notebook instance. '),
  ),
  'NotebookInstanceLifecycleConfigName?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' The name of a notebook instance lifecycle configuration. '),
  ),
  'NotebookInstanceName?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' The name of the new notebook instance. '),
  ),
  'NotebookInstanceStatus?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' The status of the notebook instance. '),
  ),
  'PlatformIdentifier?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      ' The platform identifier of the notebook instance runtime environment. ',
    ),
  ),
  'RoleArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Name (ARN) of the IAM role associated with the instance. ',
    ),
  ),
  'RootAccess?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      ' Whether root access is enabled or disabled for users of the notebook instance. ',
    ),
  ),
  'SecurityGroups?': type(NonEmptyStringListSchema).and(
    type('unknown').describe(' The VPC security group IDs. '),
  ),
  'SubnetId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      ' The ID of the VPC subnet to which you have a connectivity from your ML compute instance. ',
    ),
  ),
  'Url?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      ' The URL that you use to connect to the Jupyter notebook that is running in your notebook instance. ',
    ),
  ),
  'VolumeSizeInGB?': type(IntegerSchema).and(
    type('unknown').describe(
      ' The size, in GB, of the ML storage volume to attach to the notebook instance. ',
    ),
  ),
}).describe(' Provides details about an Amazon SageMaker notebook instance. ')

export type AwsSageMakerNotebookInstanceDetails =
  typeof AwsSageMakerNotebookInstanceDetailsSchema.infer

export const AwsWafv2WebAclCaptchaConfigImmunityTimePropertyDetailsSchema = type({
  'ImmunityTime?': type(LongSchema).and(
    type('unknown').describe(
      ' The amount of time, in seconds, that a CAPTCHA or challenge timestamp is considered valid by WAF. ',
    ),
  ),
}).describe(
  ' Used for CAPTCHA and challenge token settings. Determines how long a CAPTCHA or challenge timestamp remains valid after WAF updates it for a successful CAPTCHA or challenge response. ',
)

export type AwsWafv2WebAclCaptchaConfigImmunityTimePropertyDetails =
  typeof AwsWafv2WebAclCaptchaConfigImmunityTimePropertyDetailsSchema.infer

export const AwsWafv2WebAclCaptchaConfigDetailsSchema = type({
  'ImmunityTimeProperty?': type(AwsWafv2WebAclCaptchaConfigImmunityTimePropertyDetailsSchema).and(
    type('unknown').describe(
      ' Determines how long a CAPTCHA timestamp in the token remains valid after the client successfully solves a CAPTCHA puzzle. ',
    ),
  ),
}).describe(
  " Specifies how WAF should handle CAPTCHA evaluations for rules that don't have their own <code>CaptchaConfig</code> settings. ",
)

export type AwsWafv2WebAclCaptchaConfigDetails =
  typeof AwsWafv2WebAclCaptchaConfigDetailsSchema.infer

export const AwsWafv2CustomHttpHeaderSchema = type({
  'Name?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' The name of the custom header. '),
  ),
  'Value?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' The value of the custom header. '),
  ),
}).describe(' A custom header for custom request and response handling. ')

export type AwsWafv2CustomHttpHeader = typeof AwsWafv2CustomHttpHeaderSchema.infer

export const AwsWafv2InsertHeadersListSchema = type(AwsWafv2CustomHttpHeaderSchema).array()

export type AwsWafv2InsertHeadersList = typeof AwsWafv2InsertHeadersListSchema.infer

export const AwsWafv2CustomRequestHandlingDetailsSchema = type({
  'InsertHeaders?': type(AwsWafv2InsertHeadersListSchema).and(
    type('unknown').describe(' The HTTP headers to insert into the request. '),
  ),
}).describe(
  " Custom request handling behavior that inserts custom headers into a web request. WAF uses custom request handling when the rule action doesn't block the request. ",
)

export type AwsWafv2CustomRequestHandlingDetails =
  typeof AwsWafv2CustomRequestHandlingDetailsSchema.infer

export const AwsWafv2ActionAllowDetailsSchema = type({
  'CustomRequestHandling?': type(AwsWafv2CustomRequestHandlingDetailsSchema).and(
    type('unknown').describe(
      ' Defines custom handling for the web request. For information about customizing web requests and responses, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-custom-request-response.html">Customizing web requests and responses in WAF</a> in the <i>WAF Developer Guide.</i>. ',
    ),
  ),
}).describe(
  ' Specifies that WAF should allow the request and optionally defines additional custom handling for the request. ',
)

export type AwsWafv2ActionAllowDetails = typeof AwsWafv2ActionAllowDetailsSchema.infer

export const AwsWafv2CustomResponseDetailsSchema = type({
  'CustomResponseBodyKey?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      ' References the response body that you want WAF to return to the web request client. You can define a custom response for a rule action or a default web ACL action that is set to block. ',
    ),
  ),
  'ResponseCode?': type(IntegerSchema).and(
    type('unknown').describe(
      ' The HTTP status code to return to the client. For a list of status codes that you can use in your custom responses, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/customizing-the-response-status-codes.html">Supported status codes for custom response</a> in the <i>WAF Developer Guide.</i> ',
    ),
  ),
  'ResponseHeaders?': type(AwsWafv2InsertHeadersListSchema).and(
    type('unknown').describe(' The HTTP headers to use in the response. '),
  ),
}).describe(
  ' A custom response to send to the client. You can define a custom response for rule actions and default web ACL actions that are set to block. ',
)

export type AwsWafv2CustomResponseDetails = typeof AwsWafv2CustomResponseDetailsSchema.infer

export const AwsWafv2ActionBlockDetailsSchema = type({
  'CustomResponse?': type(AwsWafv2CustomResponseDetailsSchema).and(
    type('unknown').describe(
      ' Defines a custom response for the web request. For information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-custom-request-response.html">Customizing web requests and responses in WAF</a> in the <i>WAF Developer Guide.</i>. ',
    ),
  ),
}).describe(
  ' Specifies that WAF should block the request and optionally defines additional custom handling for the response to the web request. ',
)

export type AwsWafv2ActionBlockDetails = typeof AwsWafv2ActionBlockDetailsSchema.infer

export const AwsWafv2WebAclActionDetailsSchema = type({
  'Allow?': type(AwsWafv2ActionAllowDetailsSchema).and(
    type('unknown').describe(' Specifies that WAF should allow requests by default. '),
  ),
  'Block?': type(AwsWafv2ActionBlockDetailsSchema).and(
    type('unknown').describe(' Specifies that WAF should block requests by default. '),
  ),
}).describe(
  ' Specifies the action that Amazon CloudFront or WAF takes when a web request matches the conditions in the rule. ',
)

export type AwsWafv2WebAclActionDetails = typeof AwsWafv2WebAclActionDetailsSchema.infer

export const AwsWafv2RulesActionCaptchaDetailsSchema = type({
  'CustomRequestHandling?': type(AwsWafv2CustomRequestHandlingDetailsSchema).and(
    type('unknown').describe(
      ' Defines custom handling for the web request, used when the CAPTCHA inspection determines that the request\'s token is valid and unexpired. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-custom-request-response.html">Customizing web requests and responses in WAF</a> in the <i>WAF Developer Guide.</i>. ',
    ),
  ),
}).describe(' Specifies that WAF should run a CAPTCHA check against the request. ')

export type AwsWafv2RulesActionCaptchaDetails = typeof AwsWafv2RulesActionCaptchaDetailsSchema.infer

export const AwsWafv2RulesActionCountDetailsSchema = type({
  'CustomRequestHandling?': type(AwsWafv2CustomRequestHandlingDetailsSchema).and(
    type('unknown').describe(
      ' Defines custom handling for the web request. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-custom-request-response.html">Customizing web requests and responses in WAF</a> in the <i>WAF Developer Guide.</i>. ',
    ),
  ),
}).describe(' Specifies that WAF should count the request. ')

export type AwsWafv2RulesActionCountDetails = typeof AwsWafv2RulesActionCountDetailsSchema.infer

export const AwsWafv2RulesActionDetailsSchema = type({
  'Allow?': type(AwsWafv2ActionAllowDetailsSchema).and(
    type('unknown').describe(' Instructs WAF to allow the web request. '),
  ),
  'Block?': type(AwsWafv2ActionBlockDetailsSchema).and(
    type('unknown').describe(' Instructs WAF to block the web request. '),
  ),
  'Captcha?': type(AwsWafv2RulesActionCaptchaDetailsSchema).and(
    type('unknown').describe(' Instructs WAF to run a CAPTCHA check against the web request. '),
  ),
  'Count?': type(AwsWafv2RulesActionCountDetailsSchema).and(
    type('unknown').describe(
      ' Instructs WAF to count the web request and then continue evaluating the request using the remaining rules in the web ACL. ',
    ),
  ),
}).describe(
  " The action that WAF should take on a web request when it matches a rule's statement. Settings at the web ACL level can override the rule action setting. ",
)

export type AwsWafv2RulesActionDetails = typeof AwsWafv2RulesActionDetailsSchema.infer

export const AwsWafv2VisibilityConfigDetailsSchema = type({
  'CloudWatchMetricsEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      ' A boolean indicating whether the associated resource sends metrics to Amazon CloudWatch. For the list of available metrics, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/monitoring-cloudwatch.html#waf-metrics">WAF metrics and dimensions</a> in the <i>WAF Developer Guide</i>. ',
    ),
  ),
  'MetricName?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' A name of the Amazon CloudWatch metric. '),
  ),
  'SampledRequestsEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      ' A boolean indicating whether WAF should store a sampling of the web requests that match the rules. You can view the sampled requests through the WAF console. ',
    ),
  ),
}).describe(' Defines and enables Amazon CloudWatch metrics and web request sample collection. ')

export type AwsWafv2VisibilityConfigDetails = typeof AwsWafv2VisibilityConfigDetailsSchema.infer

export const AwsWafv2RulesDetailsSchema = type({
  'Action?': type(AwsWafv2RulesActionDetailsSchema).and(
    type('unknown').describe(
      ' The action that WAF should take on a web request when it matches the rule statement. Settings at the web ACL level can override the rule action setting. ',
    ),
  ),
  'Name?': type(NonEmptyStringSchema).and(type('unknown').describe(' The name of the rule. ')),
  'OverrideAction?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      ' The action to use in the place of the action that results from the rule group evaluation. ',
    ),
  ),
  'Priority?': type(IntegerSchema).and(
    type('unknown').describe(
      " If you define more than one Rule in a WebACL, WAF evaluates each request against the Rules in order based on the value of <code>Priority</code>. WAF processes rules with lower priority first. The priorities don't need to be consecutive, but they must all be different. ",
    ),
  ),
  'VisibilityConfig?': type(AwsWafv2VisibilityConfigDetailsSchema).and(
    type('unknown').describe(
      ' Defines and enables Amazon CloudWatch metrics and web request sample collection. ',
    ),
  ),
}).describe(
  ' Provides details about rules in a rule group. A rule identifies web requests that you want to allow, block, or count. Each rule includes one top-level Statement that WAF uses to identify matching web requests, and parameters that govern how WAF handles them. ',
)

export type AwsWafv2RulesDetails = typeof AwsWafv2RulesDetailsSchema.infer

export const AwsWafv2RulesListSchema = type(AwsWafv2RulesDetailsSchema).array()

export type AwsWafv2RulesList = typeof AwsWafv2RulesListSchema.infer

export const AwsWafv2WebAclDetailsSchema = type({
  'Name?': type(NonEmptyStringSchema).and(type('unknown').describe(' The name of the web ACL. ')),
  'Arn?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Name (ARN) of the web ACL that you want to associate with the resource. ',
    ),
  ),
  'ManagedbyFirewallManager?': type(BooleanSchema).and(
    type('unknown').describe(' Indicates whether this web ACL is managed by Firewall Manager. '),
  ),
  'Id?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' A unique identifier for the web ACL. '),
  ),
  'Capacity?': type(LongSchema).and(
    type('unknown').describe(
      ' The web ACL capacity units (WCUs) currently being used by this web ACL. ',
    ),
  ),
  'CaptchaConfig?': type(AwsWafv2WebAclCaptchaConfigDetailsSchema).and(
    type('unknown').describe(
      " Specifies how WAF should handle CAPTCHA evaluations for rules that don't have their own <code>CaptchaConfig</code> settings. ",
    ),
  ),
  'DefaultAction?': type(AwsWafv2WebAclActionDetailsSchema).and(
    type('unknown').describe(
      ' The action to perform if none of the Rules contained in the web ACL match. ',
    ),
  ),
  'Description?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' A description of the web ACL that helps with identification. '),
  ),
  'Rules?': type(AwsWafv2RulesListSchema).and(
    type('unknown').describe(
      ' The Rule statements used to identify the web requests that you want to allow, block, or count. Each rule includes one top-level statement that WAF uses to identify matching web requests, and parameters that govern how WAF handles them. ',
    ),
  ),
  'VisibilityConfig?': type(AwsWafv2VisibilityConfigDetailsSchema).and(
    type('unknown').describe(
      ' Defines and enables Amazon CloudWatch metrics and web request sample collection. ',
    ),
  ),
}).describe(' Details about an WAFv2 web Access Control List (ACL). ')

export type AwsWafv2WebAclDetails = typeof AwsWafv2WebAclDetailsSchema.infer

export const AwsWafv2RuleGroupDetailsSchema = type({
  'Capacity?': type(LongSchema).and(
    type('unknown').describe(' The web ACL capacity units (WCUs) required for this rule group. '),
  ),
  'Description?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' A description of the rule group that helps with identification. '),
  ),
  'Id?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' A unique identifier for the rule group. '),
  ),
  'Name?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      ' The name of the rule group. You cannot change the name of a rule group after you create it. ',
    ),
  ),
  'Arn?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' The Amazon Resource Name (ARN) of the entity. '),
  ),
  'Rules?': type(AwsWafv2RulesListSchema).and(
    type('unknown').describe(
      ' The Rule statements used to identify the web requests that you want to allow, block, or count. Each rule includes one top-level statement that WAF uses to identify matching web requests, and parameters that govern how WAF handles them. ',
    ),
  ),
  'Scope?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      ' Specifies whether the rule group is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, or an Amazon Cognito user pool. ',
    ),
  ),
  'VisibilityConfig?': type(AwsWafv2VisibilityConfigDetailsSchema).and(
    type('unknown').describe(
      ' Defines and enables Amazon CloudWatch metrics and web request sample collection. ',
    ),
  ),
}).describe(' Details about an WAFv2 rule group. ')

export type AwsWafv2RuleGroupDetails = typeof AwsWafv2RuleGroupDetailsSchema.infer

export const AssociationStateDetailsSchema = type({
  'State?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' The state of the association. '),
  ),
  'StatusMessage?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' The status message, if applicable. '),
  ),
}).describe(
  ' Describes the state of an association between a route table and a subnet or gateway. ',
)

export type AssociationStateDetails = typeof AssociationStateDetailsSchema.infer

export const AssociationSetDetailsSchema = type({
  'AssociationState?': type(AssociationStateDetailsSchema).and(
    type('unknown').describe(
      ' The state of the association between a route table and a subnet or gateway. ',
    ),
  ),
  'GatewayId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' The ID of the internet gateway or virtual private gateway. '),
  ),
  'Main?': type(BooleanSchema).and(
    type('unknown').describe(' Indicates whether this is the main route table. '),
  ),
  'RouteTableAssociationId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' The ID of the association. '),
  ),
  'RouteTableId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' The ID of the route table. '),
  ),
  'SubnetId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      ' The ID of the subnet. A subnet ID is not returned for an implicit association. ',
    ),
  ),
}).describe(' The associations between a route table and one or more subnets or a gateway. ')

export type AssociationSetDetails = typeof AssociationSetDetailsSchema.infer

export const AssociationSetListSchema = type(AssociationSetDetailsSchema).array()

export type AssociationSetList = typeof AssociationSetListSchema.infer

export const PropagatingVgwSetDetailsSchema = type({
  'GatewayId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' The ID of the virtual private gateway. '),
  ),
}).describe(' Describes a virtual private gateway propagating route. ')

export type PropagatingVgwSetDetails = typeof PropagatingVgwSetDetailsSchema.infer

export const PropagatingVgwSetListSchema = type(PropagatingVgwSetDetailsSchema).array()

export type PropagatingVgwSetList = typeof PropagatingVgwSetListSchema.infer

export const RouteSetDetailsSchema = type({
  'CarrierGatewayId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' The ID of the carrier gateway. '),
  ),
  'CoreNetworkArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' The Amazon Resource Name (ARN) of the core network. '),
  ),
  'DestinationCidrBlock?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' The IPv4 CIDR block used for the destination match. '),
  ),
  'DestinationIpv6CidrBlock?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' The IPv6 CIDR block used for the destination match. '),
  ),
  'DestinationPrefixListId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' The prefix of the destination Amazon Web Service. '),
  ),
  'EgressOnlyInternetGatewayId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' The ID of the egress-only internet gateway. '),
  ),
  'GatewayId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' The ID of a gateway attached to your VPC. '),
  ),
  'InstanceId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' The ID of a NAT instance in your VPC. '),
  ),
  'InstanceOwnerId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' The ID of the Amazon Web Services account that owns the instance. '),
  ),
  'LocalGatewayId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' The ID of the local gateway. '),
  ),
  'NatGatewayId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' The ID of a NAT gateway. '),
  ),
  'NetworkInterfaceId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' The ID of the network interface. '),
  ),
  'Origin?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' Describes how the route was created. '),
  ),
  'State?': type(NonEmptyStringSchema).and(type('unknown').describe(' The state of the route. ')),
  'TransitGatewayId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' The ID of a transit gateway. '),
  ),
  'VpcPeeringConnectionId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' The ID of a VPC peering connection. '),
  ),
}).describe(' Provides details about the routes in the route table. ')

export type RouteSetDetails = typeof RouteSetDetailsSchema.infer

export const RouteSetListSchema = type(RouteSetDetailsSchema).array()

export type RouteSetList = typeof RouteSetListSchema.infer

export const AwsEc2RouteTableDetailsSchema = type({
  'AssociationSet?': type(AssociationSetListSchema).and(
    type('unknown').describe(
      ' The associations between a route table and one or more subnets or a gateway. ',
    ),
  ),
  'OwnerId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      ' The ID of the Amazon Web Services account that owns the route table. ',
    ),
  ),
  'PropagatingVgwSet?': type(PropagatingVgwSetListSchema).and(
    type('unknown').describe(' Describes a virtual private gateway propagating route. '),
  ),
  'RouteTableId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' The ID of the route table. '),
  ),
  'RouteSet?': type(RouteSetListSchema).and(
    type('unknown').describe(' The routes in the route table. '),
  ),
  'VpcId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' The ID of the virtual private cloud (VPC). '),
  ),
}).describe(' Provides details about a route table for the specified VPC. ')

export type AwsEc2RouteTableDetails = typeof AwsEc2RouteTableDetailsSchema.infer

export const ResourceDetailsSchema = type({
  'AwsAutoScalingAutoScalingGroup?': type(AwsAutoScalingAutoScalingGroupDetailsSchema).and(
    type('unknown').describe('Details for an autoscaling group.'),
  ),
  'AwsCodeBuildProject?': type(AwsCodeBuildProjectDetailsSchema).and(
    type('unknown').describe('Details for an CodeBuild project.'),
  ),
  'AwsCloudFrontDistribution?': type(AwsCloudFrontDistributionDetailsSchema).and(
    type('unknown').describe('Details about a CloudFront distribution.'),
  ),
  'AwsEc2Instance?': type(AwsEc2InstanceDetailsSchema).and(
    type('unknown').describe('Details about an EC2 instance related to a finding.'),
  ),
  'AwsEc2NetworkInterface?': type(AwsEc2NetworkInterfaceDetailsSchema).and(
    type('unknown').describe('Details for an EC2 network interface.'),
  ),
  'AwsEc2SecurityGroup?': type(AwsEc2SecurityGroupDetailsSchema).and(
    type('unknown').describe('Details for an EC2 security group.'),
  ),
  'AwsEc2Volume?': type(AwsEc2VolumeDetailsSchema).and(
    type('unknown').describe('Details for an Amazon EC2 volume.'),
  ),
  'AwsEc2Vpc?': type(AwsEc2VpcDetailsSchema).and(
    type('unknown').describe('Details for an Amazon EC2 VPC.'),
  ),
  'AwsEc2Eip?': type(AwsEc2EipDetailsSchema).and(
    type('unknown').describe('Details about an Elastic IP address.'),
  ),
  'AwsEc2Subnet?': type(AwsEc2SubnetDetailsSchema).and(
    type('unknown').describe('Details about a subnet in Amazon EC2.'),
  ),
  'AwsEc2NetworkAcl?': type(AwsEc2NetworkAclDetailsSchema).and(
    type('unknown').describe('Details about an EC2 network access control list (ACL).'),
  ),
  'AwsElbv2LoadBalancer?': type(AwsElbv2LoadBalancerDetailsSchema).and(
    type('unknown').describe('Details about a load balancer.'),
  ),
  'AwsElasticBeanstalkEnvironment?': type(AwsElasticBeanstalkEnvironmentDetailsSchema).and(
    type('unknown').describe('Details about an Elastic Beanstalk environment.'),
  ),
  'AwsElasticsearchDomain?': type(AwsElasticsearchDomainDetailsSchema).and(
    type('unknown').describe('Details for an Elasticsearch domain.'),
  ),
  'AwsS3Bucket?': type(AwsS3BucketDetailsSchema).and(
    type('unknown').describe('Details about an S3 bucket related to a finding.'),
  ),
  'AwsS3AccountPublicAccessBlock?': type(AwsS3AccountPublicAccessBlockDetailsSchema).and(
    type('unknown').describe(
      'Details about the Amazon S3 Public Access Block configuration for an account.',
    ),
  ),
  'AwsS3Object?': type(AwsS3ObjectDetailsSchema).and(
    type('unknown').describe('Details about an S3 object related to a finding.'),
  ),
  'AwsSecretsManagerSecret?': type(AwsSecretsManagerSecretDetailsSchema).and(
    type('unknown').describe('Details about a Secrets Manager secret.'),
  ),
  'AwsIamAccessKey?': type(AwsIamAccessKeyDetailsSchema).and(
    type('unknown').describe('Details about an IAM access key related to a finding.'),
  ),
  'AwsIamUser?': type(AwsIamUserDetailsSchema).and(
    type('unknown').describe('Details about an IAM user.'),
  ),
  'AwsIamPolicy?': type(AwsIamPolicyDetailsSchema).and(
    type('unknown').describe('Details about an IAM permissions policy.'),
  ),
  'AwsApiGatewayV2Stage?': type(AwsApiGatewayV2StageDetailsSchema).and(
    type('unknown').describe(
      'Provides information about a version 2 stage for Amazon API Gateway.',
    ),
  ),
  'AwsApiGatewayV2Api?': type(AwsApiGatewayV2ApiDetailsSchema).and(
    type('unknown').describe('Provides information about a version 2 API in Amazon API Gateway.'),
  ),
  'AwsDynamoDbTable?': type(AwsDynamoDbTableDetailsSchema).and(
    type('unknown').describe('Details about a DynamoDB table.'),
  ),
  'AwsApiGatewayStage?': type(AwsApiGatewayStageDetailsSchema).and(
    type('unknown').describe('Provides information about a version 1 Amazon API Gateway stage.'),
  ),
  'AwsApiGatewayRestApi?': type(AwsApiGatewayRestApiDetailsSchema).and(
    type('unknown').describe(
      'Provides information about a REST API in version 1 of Amazon API Gateway.',
    ),
  ),
  'AwsCloudTrailTrail?': type(AwsCloudTrailTrailDetailsSchema).and(
    type('unknown').describe('Provides details about a CloudTrail trail.'),
  ),
  'AwsSsmPatchCompliance?': type(AwsSsmPatchComplianceDetailsSchema).and(
    type('unknown').describe(
      'Provides information about the state of a patch on an instance based on the patch baseline that was used to patch the instance.',
    ),
  ),
  'AwsCertificateManagerCertificate?': type(AwsCertificateManagerCertificateDetailsSchema).and(
    type('unknown').describe('Provides details about an Certificate Manager certificate.'),
  ),
  'AwsRedshiftCluster?': type(AwsRedshiftClusterDetailsSchema).and(
    type('unknown').describe('Contains details about an Amazon Redshift cluster.'),
  ),
  'AwsElbLoadBalancer?': type(AwsElbLoadBalancerDetailsSchema).and(
    type('unknown').describe('Contains details about a Classic Load Balancer.'),
  ),
  'AwsIamGroup?': type(AwsIamGroupDetailsSchema).and(
    type('unknown').describe('Contains details about an IAM group.'),
  ),
  'AwsIamRole?': type(AwsIamRoleDetailsSchema).and(
    type('unknown').describe('Details about an IAM role.'),
  ),
  'AwsKmsKey?': type(AwsKmsKeyDetailsSchema).and(
    type('unknown').describe('Details about an KMS key.'),
  ),
  'AwsLambdaFunction?': type(AwsLambdaFunctionDetailsSchema).and(
    type('unknown').describe('Details about a Lambda function.'),
  ),
  'AwsLambdaLayerVersion?': type(AwsLambdaLayerVersionDetailsSchema).and(
    type('unknown').describe('Details for a Lambda layer version.'),
  ),
  'AwsRdsDbInstance?': type(AwsRdsDbInstanceDetailsSchema).and(
    type('unknown').describe('Details about an Amazon RDS database instance.'),
  ),
  'AwsSnsTopic?': type(AwsSnsTopicDetailsSchema).and(
    type('unknown').describe('Details about an SNS topic.'),
  ),
  'AwsSqsQueue?': type(AwsSqsQueueDetailsSchema).and(
    type('unknown').describe('Details about an SQS queue.'),
  ),
  'AwsWafWebAcl?': type(AwsWafWebAclDetailsSchema).and(
    type('unknown').describe('Details for an WAF web ACL.'),
  ),
  'AwsRdsDbSnapshot?': type(AwsRdsDbSnapshotDetailsSchema).and(
    type('unknown').describe('Details about an Amazon RDS database snapshot.'),
  ),
  'AwsRdsDbClusterSnapshot?': type(AwsRdsDbClusterSnapshotDetailsSchema).and(
    type('unknown').describe('Details about an Amazon RDS database cluster snapshot.'),
  ),
  'AwsRdsDbCluster?': type(AwsRdsDbClusterDetailsSchema).and(
    type('unknown').describe('Details about an Amazon RDS database cluster.'),
  ),
  'AwsEcsCluster?': type(AwsEcsClusterDetailsSchema).and(
    type('unknown').describe('Details about an Amazon ECS cluster.'),
  ),
  'AwsEcsContainer?': type(AwsEcsContainerDetailsSchema).and(
    type('unknown').describe(
      "Provides information about a Docker container that's part of a task. ",
    ),
  ),
  'AwsEcsTaskDefinition?': type(AwsEcsTaskDefinitionDetailsSchema).and(
    type('unknown').describe(
      'Details about a task definition. A task definition describes the container and volume definitions of an Amazon Elastic Container Service task.',
    ),
  ),
  'Container?': type(ContainerDetailsSchema).and(
    type('unknown').describe('Details about a container resource related to a finding.'),
  ),
  'Other?': type(FieldMapSchema).and(
    type('unknown').describe(
      '<p>Details about a resource that are not available in a type-specific details object. Use the <code>Other</code> object in the following cases.</p> <ul> <li> <p>The type-specific object does not contain all of the fields that you want to populate. In this case, first use the type-specific object to populate those fields. Use the <code>Other</code> object to populate the fields that are missing from the type-specific object.</p> </li> <li> <p>The resource type does not have a corresponding object. This includes resources for which the type is <code>Other</code>. </p> </li> </ul>',
    ),
  ),
  'AwsRdsEventSubscription?': type(AwsRdsEventSubscriptionDetailsSchema).and(
    type('unknown').describe('Details about an RDS event notification subscription.'),
  ),
  'AwsEcsService?': type(AwsEcsServiceDetailsSchema).and(
    type('unknown').describe('Details about a service within an ECS cluster.'),
  ),
  'AwsAutoScalingLaunchConfiguration?': type(AwsAutoScalingLaunchConfigurationDetailsSchema).and(
    type('unknown').describe('Provides details about a launch configuration.'),
  ),
  'AwsEc2VpnConnection?': type(AwsEc2VpnConnectionDetailsSchema).and(
    type('unknown').describe('Details about an Amazon EC2 VPN connection.'),
  ),
  'AwsEcrContainerImage?': type(AwsEcrContainerImageDetailsSchema).and(
    type('unknown').describe('Information about an Amazon ECR image.'),
  ),
  'AwsOpenSearchServiceDomain?': type(AwsOpenSearchServiceDomainDetailsSchema).and(
    type('unknown').describe('Details about an Amazon OpenSearch Service domain.'),
  ),
  'AwsEc2VpcEndpointService?': type(AwsEc2VpcEndpointServiceDetailsSchema).and(
    type('unknown').describe('Details about the service configuration for a VPC endpoint service.'),
  ),
  'AwsXrayEncryptionConfig?': type(AwsXrayEncryptionConfigDetailsSchema).and(
    type('unknown').describe('Information about the encryption configuration for X-Ray.'),
  ),
  'AwsWafRateBasedRule?': type(AwsWafRateBasedRuleDetailsSchema).and(
    type('unknown').describe('Details about a rate-based rule for global resources.'),
  ),
  'AwsWafRegionalRateBasedRule?': type(AwsWafRegionalRateBasedRuleDetailsSchema).and(
    type('unknown').describe('Details about a rate-based rule for Regional resources.'),
  ),
  'AwsEcrRepository?': type(AwsEcrRepositoryDetailsSchema).and(
    type('unknown').describe('Information about an Amazon Elastic Container Registry repository.'),
  ),
  'AwsEksCluster?': type(AwsEksClusterDetailsSchema).and(
    type('unknown').describe('Details about an Amazon EKS cluster.'),
  ),
  'AwsNetworkFirewallFirewallPolicy?': type(AwsNetworkFirewallFirewallPolicyDetailsSchema).and(
    type('unknown').describe('Details about an Network Firewall firewall policy.'),
  ),
  'AwsNetworkFirewallFirewall?': type(AwsNetworkFirewallFirewallDetailsSchema).and(
    type('unknown').describe('Details about an Network Firewall firewall.'),
  ),
  'AwsNetworkFirewallRuleGroup?': type(AwsNetworkFirewallRuleGroupDetailsSchema).and(
    type('unknown').describe('Details about an Network Firewall rule group.'),
  ),
  'AwsRdsDbSecurityGroup?': type(AwsRdsDbSecurityGroupDetailsSchema).and(
    type('unknown').describe('Details about an Amazon RDS DB security group.'),
  ),
  'AwsKinesisStream?': type(AwsKinesisStreamDetailsSchema).and(
    type('unknown').describe('Details about an Amazon Kinesis data stream.'),
  ),
  'AwsEc2TransitGateway?': type(AwsEc2TransitGatewayDetailsSchema).and(
    type('unknown').describe(
      'Details about an Amazon EC2 transit gateway that interconnects your virtual private clouds (VPC) and on-premises networks.',
    ),
  ),
  'AwsEfsAccessPoint?': type(AwsEfsAccessPointDetailsSchema).and(
    type('unknown').describe(
      'Details about an Amazon EFS access point. An access point is an application-specific view into an EFS file system that applies an operating system user and group, and a file system path, to any file system request made through the access point. ',
    ),
  ),
  'AwsCloudFormationStack?': type(AwsCloudFormationStackDetailsSchema).and(
    type('unknown').describe(
      'Details about an CloudFormation stack. A stack is a collection of Amazon Web Services resources that you can manage as a single unit.',
    ),
  ),
  'AwsCloudWatchAlarm?': type(AwsCloudWatchAlarmDetailsSchema).and(
    type('unknown').describe(
      'Details about an Amazon CloudWatch alarm. An alarm allows you to monitor and receive alerts about your Amazon Web Services resources and applications across multiple Regions.',
    ),
  ),
  'AwsEc2VpcPeeringConnection?': type(AwsEc2VpcPeeringConnectionDetailsSchema).and(
    type('unknown').describe(
      'Details about an Amazon EC2 VPC peering connection. A VPC peering connection is a networking connection between two VPCs that enables you to route traffic between them privately. ',
    ),
  ),
  'AwsWafRegionalRuleGroup?': type(AwsWafRegionalRuleGroupDetailsSchema).and(
    type('unknown').describe('Details about an WAF rule group for Regional resources. '),
  ),
  'AwsWafRegionalRule?': type(AwsWafRegionalRuleDetailsSchema).and(
    type('unknown').describe('Details about an WAF rule for Regional resources. '),
  ),
  'AwsWafRegionalWebAcl?': type(AwsWafRegionalWebAclDetailsSchema).and(
    type('unknown').describe(
      'Details about an WAF web access control list (web ACL) for Regional resources. ',
    ),
  ),
  'AwsWafRule?': type(AwsWafRuleDetailsSchema).and(
    type('unknown').describe('Details about an WAF rule for global resources. '),
  ),
  'AwsWafRuleGroup?': type(AwsWafRuleGroupDetailsSchema).and(
    type('unknown').describe('Details about an WAF rule group for global resources. '),
  ),
  'AwsEcsTask?': type(AwsEcsTaskDetailsSchema).and(
    type('unknown').describe('Details about a task in a cluster. '),
  ),
  'AwsBackupBackupVault?': type(AwsBackupBackupVaultDetailsSchema).and(
    type('unknown').describe('Provides details about an Backup backup vault. '),
  ),
  'AwsBackupBackupPlan?': type(AwsBackupBackupPlanDetailsSchema).and(
    type('unknown').describe('Provides details about an Backup backup plan. '),
  ),
  'AwsBackupRecoveryPoint?': type(AwsBackupRecoveryPointDetailsSchema).and(
    type('unknown').describe('Provides details about an Backup backup, or recovery point. '),
  ),
  'AwsEc2LaunchTemplate?': AwsEc2LaunchTemplateDetailsSchema,
  'AwsSageMakerNotebookInstance?': AwsSageMakerNotebookInstanceDetailsSchema,
  'AwsWafv2WebAcl?': AwsWafv2WebAclDetailsSchema,
  'AwsWafv2RuleGroup?': AwsWafv2RuleGroupDetailsSchema,
  'AwsEc2RouteTable?': type(AwsEc2RouteTableDetailsSchema).and(
    type('unknown').describe(
      ' Provides details about a route table. A route table contains a set of rules, called routes, that determine where to direct network traffic from your subnet or gateway. ',
    ),
  ),
}).describe(
  '<p>Additional details about a resource related to a finding.</p> <p>To provide the details, use the object that corresponds to the resource type. For example, if the resource type is <code>AwsEc2Instance</code>, then you use the <code>AwsEc2Instance</code> object to provide the details.</p> <p>If the type-specific object does not contain all of the fields you want to populate, then you use the <code>Other</code> object to populate those additional fields.</p> <p>You also use the <code>Other</code> object to populate the details when the selected type does not have a corresponding object.</p>',
)

export type ResourceDetails = typeof ResourceDetailsSchema.infer

export const ResourceSchema = type({
  Type: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The type of the resource that details are provided for. If possible, set <code>Type</code> to one of the supported resource types. For example, if the resource is an EC2 instance, then set <code>Type</code> to <code>AwsEc2Instance</code>.</p> <p>If the resource does not match any of the provided types, then set <code>Type</code> to <code>Other</code>. </p>',
    ),
  ),
  Id: type(NonEmptyStringSchema).and(
    type('unknown').describe('The canonical identifier for the given resource type.'),
  ),
  'Partition?': type(PartitionSchema).and(
    type('unknown').describe(
      'The canonical Amazon Web Services partition name that the Region is assigned to.',
    ),
  ),
  'Region?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The canonical Amazon Web Services external Region name where this resource is located.',
    ),
  ),
  'ResourceRole?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'Identifies the role of the resource in the finding. A resource is either the actor or target of the finding activity,',
    ),
  ),
  'Tags?': type(FieldMapSchema).and(
    type('unknown').describe(
      'A list of Amazon Web Services tags associated with a resource at the time the finding was processed.',
    ),
  ),
  'DataClassification?': type(DataClassificationDetailsSchema).and(
    type('unknown').describe(
      'Contains information about sensitive data that was detected on the resource.',
    ),
  ),
  'Details?': type(ResourceDetailsSchema).and(
    type('unknown').describe('Additional details about the resource related to a finding.'),
  ),
}).describe('A resource related to a finding.')

export type Resource = typeof ResourceSchema.infer

export const ResourceListSchema = type(ResourceSchema).array()

export type ResourceList = typeof ResourceListSchema.infer

export const ComplianceStatusSchema = type("'PASSED' | 'WARNING' | 'FAILED' | 'NOT_AVAILABLE'")

export type ComplianceStatus = typeof ComplianceStatusSchema.infer

export const StatusReasonSchema = type({
  ReasonCode: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'A code that represents a reason for the control status. For the list of status reason codes and their meanings, see <a href="https://docs.aws.amazon.com/securityhub/latest/userguide/securityhub-standards-results.html#securityhub-standards-results-asff">Standards-related information in the ASFF</a> in the <i>Security Hub User Guide</i>. ',
    ),
  ),
  'Description?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The corresponding description for the status reason code.'),
  ),
}).describe('Provides additional context for the value of <code>Compliance.Status</code>.')

export type StatusReason = typeof StatusReasonSchema.infer

export const StatusReasonsListSchema = type(StatusReasonSchema).array()

export type StatusReasonsList = typeof StatusReasonsListSchema.infer

export const AssociatedStandardSchema = type({
  'StandardsId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The unique identifier of a standard in which a control is enabled. This field consists of the resource portion of the Amazon Resource Name (ARN) returned for a standard in the <a href="https://docs.aws.amazon.com/securityhub/1.0/APIReference/API_DescribeStandards.html">DescribeStandards</a> API response. ',
    ),
  ),
}).describe(
  ' Information about an enabled security standard in which a security control is enabled. ',
)

export type AssociatedStandard = typeof AssociatedStandardSchema.infer

export const AssociatedStandardsListSchema = type(AssociatedStandardSchema).array()

export type AssociatedStandardsList = typeof AssociatedStandardsListSchema.infer

export const ComplianceSchema = type({
  'Status?': type(ComplianceStatusSchema).and(
    type('unknown').describe(
      '<p>The result of a standards check.</p> <p>The valid values for <code>Status</code> are as follows.</p> <ul> <li> <ul> <li> <p> <code>PASSED</code> - Standards check passed for all evaluated resources.</p> </li> <li> <p> <code>WARNING</code> - Some information is missing or this check is not supported for your configuration.</p> </li> <li> <p> <code>FAILED</code> - Standards check failed for at least one evaluated resource.</p> </li> <li> <p> <code>NOT_AVAILABLE</code> - Check could not be performed due to a service outage, API error, or because the result of the Config evaluation was <code>NOT_APPLICABLE</code>. If the Config evaluation result was <code>NOT_APPLICABLE</code>, then after 3 days, Security Hub automatically archives the finding.</p> </li> </ul> </li> </ul>',
    ),
  ),
  'RelatedRequirements?': type(RelatedRequirementsListSchema).and(
    type('unknown').describe(
      'For a control, the industry or regulatory framework requirements that are related to the control. The check for that control is aligned with these requirements.',
    ),
  ),
  'StatusReasons?': type(StatusReasonsListSchema).and(
    type('unknown').describe(
      'For findings generated from controls, a list of reasons behind the value of <code>Status</code>. For the list of status reason codes and their meanings, see <a href="https://docs.aws.amazon.com/securityhub/latest/userguide/securityhub-standards-results.html#securityhub-standards-results-asff">Standards-related information in the ASFF</a> in the <i>Security Hub User Guide</i>. ',
    ),
  ),
  'SecurityControlId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      ' The unique identifier of a control across standards. Values for this field typically consist of an Amazon Web Service and a number, such as APIGateway.5. ',
    ),
  ),
  'AssociatedStandards?': type(AssociatedStandardsListSchema).and(
    type('unknown').describe(
      'The enabled security standards in which a security control is currently enabled. ',
    ),
  ),
}).describe(
  'Contains finding details that are specific to control-based findings. Only returned for findings generated from controls.',
)

export type Compliance = typeof ComplianceSchema.infer

export const VerificationStateSchema = type(
  "'UNKNOWN' | 'TRUE_POSITIVE' | 'FALSE_POSITIVE' | 'BENIGN_POSITIVE'",
)

export type VerificationState = typeof VerificationStateSchema.infer

export const WorkflowStateSchema = type(
  "'NEW' | 'ASSIGNED' | 'IN_PROGRESS' | 'DEFERRED' | 'RESOLVED'",
).describe(
  'This filter is deprecated. Instead, use SeverityLabel or FindingProviderFieldsSeverityLabel.',
)

export type WorkflowState = typeof WorkflowStateSchema.infer

export const WorkflowStatusSchema = type("'NEW' | 'NOTIFIED' | 'RESOLVED' | 'SUPPRESSED'")

export type WorkflowStatus = typeof WorkflowStatusSchema.infer

export const WorkflowSchema = type({
  'Status?': type(WorkflowStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the investigation into the finding. The workflow status is specific to an individual finding. It does not affect the generation of new findings. For example, setting the workflow status to <code>SUPPRESSED</code> or <code>RESOLVED</code> does not prevent a new finding for the same issue.</p> <p>The allowed values are the following.</p> <ul> <li> <p> <code>NEW</code> - The initial state of a finding, before it is reviewed.</p> <p>Security Hub also resets the workflow status from <code>NOTIFIED</code> or <code>RESOLVED</code> to <code>NEW</code> in the following cases:</p> <ul> <li> <p> <code>RecordState</code> changes from <code>ARCHIVED</code> to <code>ACTIVE</code>.</p> </li> <li> <p> <code>ComplianceStatus</code> changes from <code>PASSED</code> to either <code>WARNING</code>, <code>FAILED</code>, or <code>NOT_AVAILABLE</code>.</p> </li> </ul> </li> <li> <p> <code>NOTIFIED</code> - Indicates that you notified the resource owner about the security issue. Used when the initial reviewer is not the resource owner, and needs intervention from the resource owner.</p> </li> <li> <p> <code>SUPPRESSED</code> - Indicates that you reviewed the finding and do not believe that any action is needed. The finding is no longer updated.</p> </li> <li> <p> <code>RESOLVED</code> - The finding was reviewed and remediated and is now considered resolved. </p> </li> </ul>',
    ),
  ),
}).describe('Provides information about the status of the investigation into a finding.')

export type Workflow = typeof WorkflowSchema.infer

export const RecordStateSchema = type("'ACTIVE' | 'ARCHIVED'")

export type RecordState = typeof RecordStateSchema.infer

export const RelatedFindingSchema = type({
  ProductArn: type(NonEmptyStringSchema).and(
    type('unknown').describe('The ARN of the product that generated a related finding.'),
  ),
  Id: type(NonEmptyStringSchema).and(
    type('unknown').describe('The product-generated identifier for a related finding.'),
  ),
}).describe('Details about a related finding.')

export type RelatedFinding = typeof RelatedFindingSchema.infer

export const RelatedFindingListSchema = type(RelatedFindingSchema).array()

export type RelatedFindingList = typeof RelatedFindingListSchema.infer

export const NoteSchema = type({
  Text: type(NonEmptyStringSchema).and(type('unknown').describe('The text of a note.')),
  UpdatedBy: type(NonEmptyStringSchema).and(
    type('unknown').describe('The principal that created a note.'),
  ),
  UpdatedAt: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The timestamp of when the note was updated.</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
}).describe('A user-defined note added to a finding.')

export type Note = typeof NoteSchema.infer

export const SoftwarePackageSchema = type({
  'Name?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the software package.'),
  ),
  'Version?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The version of the software package.'),
  ),
  'Epoch?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The epoch of the software package.'),
  ),
  'Release?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The release of the software package.'),
  ),
  'Architecture?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The architecture used for the software package.'),
  ),
  'PackageManager?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The source of the package.'),
  ),
  'FilePath?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The file system path to the package manager inventory file.'),
  ),
  'FixedInVersion?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The version of the software package in which the vulnerability has been resolved. ',
    ),
  ),
  'Remediation?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'Describes the actions a customer can take to resolve the vulnerability in the software package. ',
    ),
  ),
  'SourceLayerHash?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The source layer hash of the vulnerable package. '),
  ),
  'SourceLayerArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the source layer. '),
  ),
}).describe('Information about a software package.')

export type SoftwarePackage = typeof SoftwarePackageSchema.infer

export const SoftwarePackageListSchema = type(SoftwarePackageSchema).array()

export type SoftwarePackageList = typeof SoftwarePackageListSchema.infer

export const AdjustmentSchema = type({
  'Metric?': type(NonEmptyStringSchema).and(type('unknown').describe('The metric to adjust.')),
  'Reason?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The reason for the adjustment.'),
  ),
}).describe('An adjustment to the CVSS metric.')

export type Adjustment = typeof AdjustmentSchema.infer

export const AdjustmentListSchema = type(AdjustmentSchema).array()

export type AdjustmentList = typeof AdjustmentListSchema.infer

export const CvssSchema = type({
  'Version?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The version of CVSS for the CVSS score.'),
  ),
  'BaseScore?': type(DoubleSchema).and(type('unknown').describe('The base CVSS score.')),
  'BaseVector?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The base scoring vector for the CVSS score.'),
  ),
  'Source?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The origin of the original CVSS score and vector.'),
  ),
  'Adjustments?': type(AdjustmentListSchema).and(
    type('unknown').describe('Adjustments to the CVSS metrics.'),
  ),
}).describe('CVSS scores from the advisory related to the vulnerability.')

export type Cvss = typeof CvssSchema.infer

export const CvssListSchema = type(CvssSchema).array()

export type CvssList = typeof CvssListSchema.infer

export const VulnerabilityVendorSchema = type({
  Name: type(NonEmptyStringSchema).and(type('unknown').describe('The name of the vendor.')),
  'Url?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The URL of the vulnerability advisory.'),
  ),
  'VendorSeverity?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The severity that the vendor assigned to the vulnerability.'),
  ),
  'VendorCreatedAt?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>Indicates when the vulnerability advisory was created.</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
  'VendorUpdatedAt?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>Indicates when the vulnerability advisory was last updated.</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
}).describe('A vendor that generates a vulnerability report.')

export type VulnerabilityVendor = typeof VulnerabilityVendorSchema.infer

export const VulnerabilityFixAvailableSchema = type("'YES' | 'NO' | 'PARTIAL'")

export type VulnerabilityFixAvailable = typeof VulnerabilityFixAvailableSchema.infer

export const VulnerabilitySchema = type({
  Id: type(NonEmptyStringSchema).and(
    type('unknown').describe('The identifier of the vulnerability.'),
  ),
  'VulnerablePackages?': type(SoftwarePackageListSchema).and(
    type('unknown').describe('List of software packages that have the vulnerability.'),
  ),
  'Cvss?': type(CvssListSchema).and(
    type('unknown').describe('CVSS scores from the advisory related to the vulnerability.'),
  ),
  'RelatedVulnerabilities?': type(StringListSchema).and(
    type('unknown').describe('List of vulnerabilities that are related to this vulnerability.'),
  ),
  'Vendor?': type(VulnerabilityVendorSchema).and(
    type('unknown').describe(
      'Information about the vendor that generates the vulnerability report.',
    ),
  ),
  'ReferenceUrls?': type(StringListSchema).and(
    type('unknown').describe(
      'A list of URLs that provide additional information about the vulnerability.',
    ),
  ),
  'FixAvailable?': type(VulnerabilityFixAvailableSchema).and(
    type('unknown').describe(
      '<p>Specifies if all vulnerable packages in a finding have a value for <code>FixedInVersion</code> and <code>Remediation</code>. This field is evaluated for each vulnerability <code>Id</code> based on the number of vulnerable packages that have a value for both <code>FixedInVersion</code> and <code>Remediation</code>. Valid values are as follows:</p> <ul> <li> <p> <code>YES</code> if all vulnerable packages have a value for both <code>FixedInVersion</code> and <code>Remediation</code> </p> </li> <li> <p> <code>NO</code> if no vulnerable packages have a value for <code>FixedInVersion</code> and <code>Remediation</code> </p> </li> <li> <p> <code>PARTIAL</code> otherwise</p> </li> </ul>',
    ),
  ),
}).describe('A vulnerability associated with a finding.')

export type Vulnerability = typeof VulnerabilitySchema.infer

export const VulnerabilityListSchema = type(VulnerabilitySchema).array()

export type VulnerabilityList = typeof VulnerabilityListSchema.infer

export const PatchSummarySchema = type({
  Id: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The identifier of the compliance standard that was used to determine the patch compliance status.',
    ),
  ),
  'InstalledCount?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of patches from the compliance standard that were installed successfully.',
    ),
  ),
  'MissingCount?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of patches that are part of the compliance standard but are not installed. The count includes patches that failed to install.',
    ),
  ),
  'FailedCount?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of patches from the compliance standard that failed to install.',
    ),
  ),
  'InstalledOtherCount?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of installed patches that are not part of the compliance standard.',
    ),
  ),
  'InstalledRejectedCount?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of patches that are installed but are also on a list of patches that the customer rejected.',
    ),
  ),
  'InstalledPendingReboot?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of patches that were applied, but that require the instance to be rebooted in order to be marked as installed.',
    ),
  ),
  'OperationStartTime?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>Indicates when the operation started.</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
  'OperationEndTime?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>Indicates when the operation completed.</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
  'RebootOption?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The reboot option specified for the instance.'),
  ),
  'Operation?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The type of patch operation performed. For Patch Manager, the values are <code>SCAN</code> and <code>INSTALL</code>. ',
    ),
  ),
}).describe(
  'Provides an overview of the patch compliance status for an instance against a selected compliance standard.',
)

export type PatchSummary = typeof PatchSummarySchema.infer

export const IpOrganizationDetailsSchema = type({
  'Asn?': type(IntegerSchema).and(
    type('unknown').describe('The Autonomous System Number (ASN) of the internet provider'),
  ),
  'AsnOrg?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the organization that registered the ASN.'),
  ),
  'Isp?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ISP information for the internet provider.'),
  ),
  'Org?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the internet provider.'),
  ),
}).describe('Provides information about an internet provider.')

export type IpOrganizationDetails = typeof IpOrganizationDetailsSchema.infer

export const CountrySchema = type({
  'CountryCode?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The 2-letter ISO 3166 country code for the country.'),
  ),
  'CountryName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the country.'),
  ),
}).describe('Information about a country.')

export type Country = typeof CountrySchema.infer

export const CitySchema = type({
  'CityName?': type(NonEmptyStringSchema).and(type('unknown').describe('The name of the city.')),
}).describe('Information about a city.')

export type City = typeof CitySchema.infer

export const GeoLocationSchema = type({
  'Lon?': type(DoubleSchema).and(type('unknown').describe('The longitude of the location.')),
  'Lat?': type(DoubleSchema).and(type('unknown').describe('The latitude of the location.')),
}).describe('Provides the latitude and longitude coordinates of a location.')

export type GeoLocation = typeof GeoLocationSchema.infer

export const ActionRemoteIpDetailsSchema = type({
  'IpAddressV4?': type(NonEmptyStringSchema).and(type('unknown').describe('The IP address.')),
  'Organization?': type(IpOrganizationDetailsSchema).and(
    type('unknown').describe(
      'The internet service provider (ISP) organization associated with the remote IP address.',
    ),
  ),
  'Country?': type(CountrySchema).and(
    type('unknown').describe('The country where the remote IP address is located.'),
  ),
  'City?': type(CitySchema).and(
    type('unknown').describe('The city where the remote IP address is located.'),
  ),
  'GeoLocation?': type(GeoLocationSchema).and(
    type('unknown').describe('The coordinates of the location of the remote IP address.'),
  ),
}).describe(
  'For <code>AwsApiAction</code>, <code>NetworkConnectionAction</code>, and <code>PortProbeAction</code>, <code>RemoteIpDetails</code> provides information about the remote IP address that was involved in the action.',
)

export type ActionRemoteIpDetails = typeof ActionRemoteIpDetailsSchema.infer

export const ActionRemotePortDetailsSchema = type({
  'Port?': type(IntegerSchema).and(type('unknown').describe('The number of the port.')),
  'PortName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The port name of the remote connection.'),
  ),
}).describe(
  'Provides information about the remote port that was involved in an attempted network connection.',
)

export type ActionRemotePortDetails = typeof ActionRemotePortDetailsSchema.infer

export const ActionLocalPortDetailsSchema = type({
  'Port?': type(IntegerSchema).and(type('unknown').describe('The number of the port.')),
  'PortName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The port name of the local connection.'),
  ),
}).describe(
  'For <code>NetworkConnectionAction</code> and <code>PortProbeDetails</code>, <code>LocalPortDetails</code> provides information about the local port that was involved in the action.',
)

export type ActionLocalPortDetails = typeof ActionLocalPortDetailsSchema.infer

export const NetworkConnectionActionSchema = type({
  'ConnectionDirection?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The direction of the network connection request (<code>IN</code> or <code>OUT</code>).',
    ),
  ),
  'RemoteIpDetails?': type(ActionRemoteIpDetailsSchema).and(
    type('unknown').describe(
      'Information about the remote IP address that issued the network connection request.',
    ),
  ),
  'RemotePortDetails?': type(ActionRemotePortDetailsSchema).and(
    type('unknown').describe('Information about the port on the remote IP address.'),
  ),
  'LocalPortDetails?': type(ActionLocalPortDetailsSchema).and(
    type('unknown').describe('Information about the port on the EC2 instance.'),
  ),
  'Protocol?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The protocol used to make the network connection request.'),
  ),
  'Blocked?': type(BooleanSchema).and(
    type('unknown').describe('Indicates whether the network connection attempt was blocked.'),
  ),
}).describe(
  'Provided if <code>ActionType</code> is <code>NETWORK_CONNECTION</code>. It provides details about the attempted network connection that was detected.',
)

export type NetworkConnectionAction = typeof NetworkConnectionActionSchema.infer

export const AwsApiCallActionDomainDetailsSchema = type({
  'Domain?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the DNS domain that issued the API call.'),
  ),
}).describe(
  'Provided if <code>CallerType</code> is <code>domain</code>. It provides information about the DNS domain that issued the API call.',
)

export type AwsApiCallActionDomainDetails = typeof AwsApiCallActionDomainDetailsSchema.infer

export const AwsApiCallActionSchema = type({
  'Api?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the API method that was issued.'),
  ),
  'ServiceName?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The name of the Amazon Web Services service that the API method belongs to.',
    ),
  ),
  'CallerType?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'Indicates whether the API call originated from a remote IP address (<code>remoteip</code>) or from a DNS domain (<code>domain</code>).',
    ),
  ),
  'RemoteIpDetails?': type(ActionRemoteIpDetailsSchema).and(
    type('unknown').describe(
      'Provided if <code>CallerType</code> is <code>remoteIp</code>. Provides information about the remote IP address that the API call originated from.',
    ),
  ),
  'DomainDetails?': type(AwsApiCallActionDomainDetailsSchema).and(
    type('unknown').describe(
      'Provided if <code>CallerType</code> is <code>domain</code>. Provides information about the DNS domain that the API call originated from.',
    ),
  ),
  'AffectedResources?': type(FieldMapSchema).and(
    type('unknown').describe('Identifies the resources that were affected by the API call.'),
  ),
  'FirstSeen?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>An ISO8601-formatted timestamp that indicates when the API call was first observed.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
    ),
  ),
  'LastSeen?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>An ISO8601-formatted timestamp that indicates when the API call was most recently observed.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
    ),
  ),
}).describe(
  'Provided if <code>ActionType</code> is <code>AWS_API_CALL</code>. It provides details about the API call that was detected.',
)

export type AwsApiCallAction = typeof AwsApiCallActionSchema.infer

export const DnsRequestActionSchema = type({
  'Domain?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The DNS domain that is associated with the DNS request.'),
  ),
  'Protocol?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The protocol that was used for the DNS request.'),
  ),
  'Blocked?': type(BooleanSchema).and(
    type('unknown').describe('Indicates whether the DNS request was blocked.'),
  ),
}).describe(
  'Provided if <code>ActionType</code> is <code>DNS_REQUEST</code>. It provides details about the DNS request that was detected.',
)

export type DnsRequestAction = typeof DnsRequestActionSchema.infer

export const ActionLocalIpDetailsSchema = type({
  'IpAddressV4?': type(NonEmptyStringSchema).and(type('unknown').describe('The IP address.')),
}).describe('Provides information about the IP address where the scanned port is located.')

export type ActionLocalIpDetails = typeof ActionLocalIpDetailsSchema.infer

export const PortProbeDetailSchema = type({
  'LocalPortDetails?': type(ActionLocalPortDetailsSchema).and(
    type('unknown').describe('Provides information about the port that was scanned.'),
  ),
  'LocalIpDetails?': type(ActionLocalIpDetailsSchema).and(
    type('unknown').describe(
      'Provides information about the IP address where the scanned port is located.',
    ),
  ),
  'RemoteIpDetails?': type(ActionRemoteIpDetailsSchema).and(
    type('unknown').describe(
      'Provides information about the remote IP address that performed the scan.',
    ),
  ),
}).describe(
  'A port scan that was part of the port probe. For each scan, PortProbeDetails provides information about the local IP address and port that were scanned, and the remote IP address that the scan originated from.',
)

export type PortProbeDetail = typeof PortProbeDetailSchema.infer

export const PortProbeDetailListSchema = type(PortProbeDetailSchema).array()

export type PortProbeDetailList = typeof PortProbeDetailListSchema.infer

export const PortProbeActionSchema = type({
  'PortProbeDetails?': type(PortProbeDetailListSchema).and(
    type('unknown').describe('Information about the ports affected by the port probe.'),
  ),
  'Blocked?': type(BooleanSchema).and(
    type('unknown').describe('Indicates whether the port probe was blocked.'),
  ),
}).describe(
  'Provided if <code>ActionType</code> is <code>PORT_PROBE</code>. It provides details about the attempted port probe that was detected.',
)

export type PortProbeAction = typeof PortProbeActionSchema.infer

export const ActionSchema = type({
  'ActionType?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The type of action that was detected. The possible action types are:</p> <ul> <li> <p> <code>NETWORK_CONNECTION</code> </p> </li> <li> <p> <code>AWS_API_CALL</code> </p> </li> <li> <p> <code>DNS_REQUEST</code> </p> </li> <li> <p> <code>PORT_PROBE</code> </p> </li> </ul>',
    ),
  ),
  'NetworkConnectionAction?': type(NetworkConnectionActionSchema).and(
    type('unknown').describe(
      'Included if <code>ActionType</code> is <code>NETWORK_CONNECTION</code>. Provides details about the network connection that was detected.',
    ),
  ),
  'AwsApiCallAction?': type(AwsApiCallActionSchema).and(
    type('unknown').describe(
      'Included if <code>ActionType</code> is <code>AWS_API_CALL</code>. Provides details about the API call that was detected. ',
    ),
  ),
  'DnsRequestAction?': type(DnsRequestActionSchema).and(
    type('unknown').describe(
      'Included if <code>ActionType</code> is <code>DNS_REQUEST</code>. Provides details about the DNS request that was detected. ',
    ),
  ),
  'PortProbeAction?': type(PortProbeActionSchema).and(
    type('unknown').describe(
      'Included if <code>ActionType</code> is <code>PORT_PROBE</code>. Provides details about the port probe that was detected. ',
    ),
  ),
}).describe(
  '<p>Provides details about one of the following actions that affects or that was taken on a resource:</p> <ul> <li> <p>A remote IP address issued an Amazon Web Services API call</p> </li> <li> <p>A DNS request was received</p> </li> <li> <p>A remote IP address attempted to connect to an EC2 instance</p> </li> <li> <p>A remote IP address attempted a port probe on an EC2 instance</p> </li> </ul>',
)

export type Action = typeof ActionSchema.infer

export const RatioScaleSchema = type('number.integer >= 0 & number.integer <= 100')

export type RatioScale = typeof RatioScaleSchema.infer

export const FindingProviderSeveritySchema = type({
  'Label?': type(SeverityLabelSchema).and(
    type('unknown').describe('The severity label assigned to the finding by the finding provider.'),
  ),
  'Original?': type(NonEmptyStringSchema).and(
    type('unknown').describe("The finding provider's original value for the severity."),
  ),
}).describe('The severity assigned to the finding by the finding provider.')

export type FindingProviderSeverity = typeof FindingProviderSeveritySchema.infer

export const FindingProviderFieldsSchema = type({
  'Confidence?': type(RatioScaleSchema).and(
    type('unknown').describe(
      "<p>A finding's confidence. Confidence is defined as the likelihood that a finding accurately identifies the behavior or issue that it was intended to identify.</p> <p>Confidence is scored on a 0-100 basis using a ratio scale, where 0 means zero percent confidence and 100 means 100 percent confidence.</p>",
    ),
  ),
  'Criticality?': type(RatioScaleSchema).and(
    type('unknown').describe(
      '<p>The level of importance assigned to the resources associated with the finding.</p> <p>A score of 0 means that the underlying resources have no criticality, and a score of 100 is reserved for the most critical resources.</p>',
    ),
  ),
  'RelatedFindings?': type(RelatedFindingListSchema).and(
    type('unknown').describe('A list of findings that are related to the current finding.'),
  ),
  'Severity?': type(FindingProviderSeveritySchema).and(
    type('unknown').describe('The severity of a finding.'),
  ),
  'Types?': type(TypeListSchema).and(
    type('unknown').describe(
      '<p>One or more finding types in the format of <code>namespace/category/classifier</code> that classify a finding.</p> <p>Valid namespace values are: Software and Configuration Checks | TTPs | Effects | Unusual Behaviors | Sensitive Data Identifications</p>',
    ),
  ),
}).describe(
  'In a <code>BatchImportFindings</code> request, finding providers use <code>FindingProviderFields</code> to provide and update values for confidence, criticality, related findings, severity, and types.',
)

export type FindingProviderFields = typeof FindingProviderFieldsSchema.infer

export const AwsSecurityFindingSchema = type({
  SchemaVersion: type(NonEmptyStringSchema).and(
    type('unknown').describe('The schema version that a finding is formatted for.'),
  ),
  Id: type(NonEmptyStringSchema).and(
    type('unknown').describe('The security findings provider-specific identifier for a finding.'),
  ),
  ProductArn: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The ARN generated by Security Hub that uniquely identifies a product that generates findings. This can be the ARN for a third-party product that is integrated with Security Hub, or the ARN for a custom integration.',
    ),
  ),
  'ProductName?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The name of the product that generated the finding.</p> <p>Security Hub populates this attribute automatically for each finding. You cannot update this attribute with <code>BatchImportFindings</code> or <code>BatchUpdateFindings</code>. The exception to this is a custom integration.</p> <p>When you use the Security Hub console or API to filter findings by product name, you use this attribute.</p>',
    ),
  ),
  'CompanyName?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The name of the company for the product that generated the finding.</p> <p>Security Hub populates this attribute automatically for each finding. You cannot update this attribute with <code>BatchImportFindings</code> or <code>BatchUpdateFindings</code>. The exception to this is a custom integration.</p> <p>When you use the Security Hub console or API to filter findings by company name, you use this attribute.</p>',
    ),
  ),
  'Region?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The Region from which the finding was generated.</p> <p>Security Hub populates this attribute automatically for each finding. You cannot update it using <code>BatchImportFindings</code> or <code>BatchUpdateFindings</code>.</p>',
    ),
  ),
  GeneratorId: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      "The identifier for the solution-specific component (a discrete unit of logic) that generated a finding. In various security-findings providers' solutions, this generator can be called a rule, a check, a detector, a plugin, etc. ",
    ),
  ),
  AwsAccountId: type(NonEmptyStringSchema).and(
    type('unknown').describe('The Amazon Web Services account ID that a finding is generated in.'),
  ),
  'Types?': type(TypeListSchema).and(
    type('unknown').describe(
      '<p>One or more finding types in the format of <code>namespace/category/classifier</code> that classify a finding.</p> <p>Valid namespace values are: Software and Configuration Checks | TTPs | Effects | Unusual Behaviors | Sensitive Data Identifications</p>',
    ),
  ),
  'FirstObservedAt?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>Indicates when the security-findings provider first observed the potential security issue that a finding captured.</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
  'LastObservedAt?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>Indicates when the security-findings provider most recently observed the potential security issue that a finding captured.</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
  CreatedAt: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>Indicates when the security-findings provider created the potential security issue that a finding captured.</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
  UpdatedAt: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>Indicates when the security-findings provider last updated the finding record.</p> <p>Uses the <code>date-time</code> format specified in <a href="https://tools.ietf.org/html/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For example, <code>2020-03-22T13:22:13.933Z</code>.</p>',
    ),
  ),
  'Severity?': type(SeveritySchema).and(type('unknown').describe("A finding's severity.")),
  'Confidence?': type(IntegerSchema).and(
    type('unknown').describe(
      "<p>A finding's confidence. Confidence is defined as the likelihood that a finding accurately identifies the behavior or issue that it was intended to identify.</p> <p>Confidence is scored on a 0-100 basis using a ratio scale, where 0 means zero percent confidence and 100 means 100 percent confidence.</p>",
    ),
  ),
  'Criticality?': type(IntegerSchema).and(
    type('unknown').describe(
      '<p>The level of importance assigned to the resources associated with the finding.</p> <p>A score of 0 means that the underlying resources have no criticality, and a score of 100 is reserved for the most critical resources.</p>',
    ),
  ),
  Title: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      "<p>A finding's title.</p> <note> <p>In this release, <code>Title</code> is a required property.</p> </note>",
    ),
  ),
  Description: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      "<p>A finding's description.</p> <note> <p>In this release, <code>Description</code> is a required property.</p> </note>",
    ),
  ),
  'Remediation?': type(RemediationSchema).and(
    type('unknown').describe('A data type that describes the remediation options for a finding.'),
  ),
  'SourceUrl?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      "A URL that links to a page about the current finding in the security-findings provider's solution.",
    ),
  ),
  'ProductFields?': type(FieldMapSchema).and(
    type('unknown').describe(
      "<p>A data type where security-findings providers can include additional solution-specific details that aren't part of the defined <code>AwsSecurityFinding</code> format.</p> <p>Can contain up to 50 key-value pairs. For each key-value pair, the key can contain up to 128 characters, and the value can contain up to 2048 characters.</p>",
    ),
  ),
  'UserDefinedFields?': type(FieldMapSchema).and(
    type('unknown').describe(
      'A list of name/value string pairs associated with the finding. These are custom, user-defined fields added to a finding. ',
    ),
  ),
  'Malware?': type(MalwareListSchema).and(
    type('unknown').describe('A list of malware related to a finding.'),
  ),
  'Network?': type(NetworkSchema).and(
    type('unknown').describe('The details of network-related information about a finding.'),
  ),
  'NetworkPath?': type(NetworkPathListSchema).and(
    type('unknown').describe(
      'Provides information about a network path that is relevant to a finding. Each entry under <code>NetworkPath</code> represents a component of that path.',
    ),
  ),
  'Process?': type(ProcessDetailsSchema).and(
    type('unknown').describe('The details of process-related information about a finding.'),
  ),
  'Threats?': type(ThreatListSchema).and(
    type('unknown').describe(
      'Details about the threat detected in a security finding and the file paths that were affected by the threat. ',
    ),
  ),
  'ThreatIntelIndicators?': type(ThreatIntelIndicatorListSchema).and(
    type('unknown').describe('Threat intelligence details related to a finding.'),
  ),
  Resources: type(ResourceListSchema).and(
    type('unknown').describe(
      'A set of resource data types that describe the resources that the finding refers to.',
    ),
  ),
  'Compliance?': type(ComplianceSchema).and(
    type('unknown').describe(
      'This data type is exclusive to findings that are generated as the result of a check run against a specific rule in a supported security standard, such as CIS Amazon Web Services Foundations. Contains security standard-related finding details.',
    ),
  ),
  'VerificationState?': type(VerificationStateSchema).and(
    type('unknown').describe('Indicates the veracity of a finding. '),
  ),
  'WorkflowState?': type(WorkflowStateSchema).and(
    type('unknown').describe('The workflow state of a finding. '),
  ),
  'Workflow?': type(WorkflowSchema).and(
    type('unknown').describe(
      'Provides information about the status of the investigation into a finding.',
    ),
  ),
  'RecordState?': type(RecordStateSchema).and(
    type('unknown').describe('The record state of a finding.'),
  ),
  'RelatedFindings?': type(RelatedFindingListSchema).and(
    type('unknown').describe('A list of related findings.'),
  ),
  'Note?': type(NoteSchema).and(
    type('unknown').describe('A user-defined note added to a finding.'),
  ),
  'Vulnerabilities?': type(VulnerabilityListSchema).and(
    type('unknown').describe('Provides a list of vulnerabilities associated with the findings.'),
  ),
  'PatchSummary?': type(PatchSummarySchema).and(
    type('unknown').describe(
      'Provides an overview of the patch compliance status for an instance against a selected compliance standard.',
    ),
  ),
  'Action?': type(ActionSchema).and(
    type('unknown').describe(
      'Provides details about an action that affects or that was taken on a resource.',
    ),
  ),
  'FindingProviderFields?': type(FindingProviderFieldsSchema).and(
    type('unknown').describe(
      'In a <code>BatchImportFindings</code> request, finding providers use <code>FindingProviderFields</code> to provide and update their own values for confidence, criticality, related findings, severity, and types.',
    ),
  ),
  'Sample?': type(BooleanSchema).and(
    type('unknown').describe('Indicates whether the finding is a sample finding.'),
  ),
}).describe(
  '<p>Provides a consistent format for Security Hub findings. <code>AwsSecurityFinding</code> format allows you to share findings between Amazon Web Services security services and third-party solutions.</p> <note> <p>A finding is a potential security issue generated either by Amazon Web Services services or by the integrated third-party solutions and standards checks.</p> </note>',
)

export type AwsSecurityFinding = typeof AwsSecurityFindingSchema.infer

export const AwsSecurityFindingIdentifierSchema = type({
  Id: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The identifier of the finding that was specified by the finding provider.',
    ),
  ),
  ProductArn: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The ARN generated by Security Hub that uniquely identifies a product that generates findings. This can be the ARN for a third-party product that is integrated with Security Hub, or the ARN for a custom integration.',
    ),
  ),
}).describe('Identifies a finding to update using <code>BatchUpdateFindings</code>.')

export type AwsSecurityFindingIdentifier = typeof AwsSecurityFindingIdentifierSchema.infer

export const AwsSecurityFindingIdentifierListSchema = type(
  AwsSecurityFindingIdentifierSchema,
).array()

export type AwsSecurityFindingIdentifierList = typeof AwsSecurityFindingIdentifierListSchema.infer

export const BatchUpdateFindingsUnprocessedFindingSchema = type({
  FindingIdentifier: type(AwsSecurityFindingIdentifierSchema).and(
    type('unknown').describe('The identifier of the finding that was not updated.'),
  ),
  ErrorCode: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The code associated with the error. Possible values are:</p> <ul> <li> <p> <code>ConcurrentUpdateError</code> - Another request attempted to update the finding while this request was being processed. This error may also occur if you call <a href="https://docs.aws.amazon.com/securityhub/1.0/APIReference/API_BatchUpdateFindings.html"> <code>BatchUpdateFindings</code> </a> and <a href="https://docs.aws.amazon.com/securityhub/1.0/APIReference/API_BatchImportFindings.html"> <code>BatchImportFindings</code> </a> at the same time.</p> </li> <li> <p> <code>DuplicatedFindingIdentifier</code> - The request included two or more findings with the same <code>FindingIdentifier</code>.</p> </li> <li> <p> <code>FindingNotFound</code> - The <code>FindingIdentifier</code> included in the request did not match an existing finding.</p> </li> <li> <p> <code>FindingSizeExceeded</code> - The finding size was greater than the permissible value of 240 KB.</p> </li> <li> <p> <code>InternalFailure</code> - An internal service failure occurred when updating the finding.</p> </li> <li> <p> <code>InvalidInput</code> - The finding update contained an invalid value that did not satisfy the <a href="https://docs.aws.amazon.com/securityhub/latest/userguide/securityhub-findings-format.html">Amazon Web Services Security Finding Format</a> syntax.</p> </li> </ul>',
    ),
  ),
  ErrorMessage: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The message associated with the error. Possible values are:</p> <ul> <li> <p> <code>Concurrent finding updates detected</code> </p> </li> <li> <p> <code>Finding Identifier is duplicated</code> </p> </li> <li> <p> <code>Finding Not Found</code> </p> </li> <li> <p> <code>Finding size exceeded 240 KB</code> </p> </li> <li> <p> <code>Internal service failure</code> </p> </li> <li> <p> <code>Invalid Input</code> </p> </li> </ul>',
    ),
  ),
}).describe(
  'A finding from a <code>BatchUpdateFindings</code> request that Security Hub was unable to update.',
)

export type BatchUpdateFindingsUnprocessedFinding =
  typeof BatchUpdateFindingsUnprocessedFindingSchema.infer

export const BatchUpdateFindingsUnprocessedFindingsListSchema = type(
  BatchUpdateFindingsUnprocessedFindingSchema,
).array()

export type BatchUpdateFindingsUnprocessedFindingsList =
  typeof BatchUpdateFindingsUnprocessedFindingsListSchema.infer

export const BatchUpdateFindingsResponseSchema = type({
  ProcessedFindings: type(AwsSecurityFindingIdentifierListSchema).and(
    type('unknown').describe('The list of findings that were updated successfully.'),
  ),
  UnprocessedFindings: type(BatchUpdateFindingsUnprocessedFindingsListSchema).and(
    type('unknown').describe('The list of findings that were not updated.'),
  ),
})

export type BatchUpdateFindingsResponse = typeof BatchUpdateFindingsResponseSchema.infer

export const StandardsControlAssociationUpdateSchema = type({
  StandardsArn: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      "The Amazon Resource Name (ARN) of the standard in which you want to update the control's enablement status.",
    ),
  ),
  SecurityControlId: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The unique identifier for the security control whose enablement status you want to update.',
    ),
  ),
  AssociationStatus: type(AssociationStatusSchema).and(
    type('unknown').describe('The desired enablement status of the control in the standard.'),
  ),
  'UpdatedReason?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      "The reason for updating the control's enablement status in the standard.",
    ),
  ),
}).describe(
  'An array of requested updates to the enablement status of controls in specified standards. The objects in the array include a security control ID, the Amazon Resource Name (ARN) of the standard, the requested enablement status, and the reason for updating the enablement status.',
)

export type StandardsControlAssociationUpdate = typeof StandardsControlAssociationUpdateSchema.infer

export const UnprocessedStandardsControlAssociationUpdateSchema = type({
  StandardsControlAssociationUpdate: type(StandardsControlAssociationUpdateSchema).and(
    type('unknown').describe(
      'An array of control and standard associations for which an update failed when calling <a href="https://docs.aws.amazon.com/securityhub/1.0/APIReference/API_BatchUpdateStandardsControlAssociations.html">BatchUpdateStandardsControlAssociations</a>. ',
    ),
  ),
  ErrorCode: type(UnprocessedErrorCodeSchema).and(
    type('unknown').describe(
      "The error code for the unprocessed update of the control's enablement status in the specified standard.",
    ),
  ),
  'ErrorReason?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      "The reason why a control's enablement status in the specified standard couldn't be updated. ",
    ),
  ),
}).describe(
  'Provides details about which control\'s enablement status could not be updated in a specified standard when calling the <a href="https://docs.aws.amazon.com/securityhub/1.0/APIReference/API_BatchUpdateStandardsControlAssociations.html">BatchUpdateStandardsControlAssociations</a> API. This parameter also provides details about why the request was unprocessed. ',
)

export type UnprocessedStandardsControlAssociationUpdate =
  typeof UnprocessedStandardsControlAssociationUpdateSchema.infer

export const UnprocessedStandardsControlAssociationUpdatesSchema = type(
  UnprocessedStandardsControlAssociationUpdateSchema,
).array()

export type UnprocessedStandardsControlAssociationUpdates =
  typeof UnprocessedStandardsControlAssociationUpdatesSchema.infer

export const BatchUpdateStandardsControlAssociationsResponseSchema = type({
  'UnprocessedAssociationUpdates?': type(UnprocessedStandardsControlAssociationUpdatesSchema).and(
    type('unknown').describe(
      " A security control (identified with <code>SecurityControlId</code>, <code>SecurityControlArn</code>, or a mix of both parameters) whose enablement status in a specified standard couldn't be updated. ",
    ),
  ),
})

export type BatchUpdateStandardsControlAssociationsResponse =
  typeof BatchUpdateStandardsControlAssociationsResponseSchema.infer

export const CreateActionTargetResponseSchema = type({
  ActionTargetArn: type(NonEmptyStringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the custom action target.'),
  ),
})

export type CreateActionTargetResponse = typeof CreateActionTargetResponseSchema.infer

export const ResourceConflictExceptionSchema = type('unknown')

export type ResourceConflictException = typeof ResourceConflictExceptionSchema.infer

export const CreateFindingAggregatorResponseSchema = type({
  'FindingAggregatorArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The ARN of the finding aggregator. You use the finding aggregator ARN to retrieve details for, update, and stop finding aggregation.',
    ),
  ),
  'FindingAggregationRegion?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The aggregation Region.'),
  ),
  'RegionLinkingMode?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'Indicates whether to link all Regions, all Regions except for a list of excluded Regions, or a list of included Regions.',
    ),
  ),
  'Regions?': type(StringListSchema).and(
    type('unknown').describe('The list of excluded Regions or included Regions.'),
  ),
})

export type CreateFindingAggregatorResponse = typeof CreateFindingAggregatorResponseSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const CreateInsightResponseSchema = type({
  InsightArn: type(NonEmptyStringSchema).and(
    type('unknown').describe('The ARN of the insight created.'),
  ),
})

export type CreateInsightResponse = typeof CreateInsightResponseSchema.infer

export const StringFilterComparisonSchema = type(
  "'EQUALS' | 'PREFIX' | 'NOT_EQUALS' | 'PREFIX_NOT_EQUALS'",
)

export type StringFilterComparison = typeof StringFilterComparisonSchema.infer

export const StringFilterSchema = type({
  'Value?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The string filter value. Filter values are case sensitive. For example, the product name for control-based findings is <code>Security Hub</code>. If you provide <code>security hub</code> as the filter text, then there is no match.',
    ),
  ),
  'Comparison?': type(StringFilterComparisonSchema).and(
    type('unknown').describe(
      '<p>The condition to apply to a string value when querying for findings. To search for values that contain the filter criteria value, use one of the following comparison operators:</p> <ul> <li> <p>To search for values that exactly match the filter value, use <code>EQUALS</code>.</p> <p>For example, the filter <code>ResourceType EQUALS AwsEc2SecurityGroup</code> only matches findings that have a resource type of <code>AwsEc2SecurityGroup</code>.</p> </li> <li> <p>To search for values that start with the filter value, use <code>PREFIX</code>.</p> <p>For example, the filter <code>ResourceType PREFIX AwsIam</code> matches findings that have a resource type that starts with <code>AwsIam</code>. Findings with a resource type of <code>AwsIamPolicy</code>, <code>AwsIamRole</code>, or <code>AwsIamUser</code> would all match.</p> </li> </ul> <p> <code>EQUALS</code> and <code>PREFIX</code> filters on the same field are joined by <code>OR</code>. A finding matches if it matches any one of those filters.</p> <p>To search for values that do not contain the filter criteria value, use one of the following comparison operators:</p> <ul> <li> <p>To search for values that do not exactly match the filter value, use <code>NOT_EQUALS</code>.</p> <p>For example, the filter <code>ResourceType NOT_EQUALS AwsIamPolicy</code> matches findings that have a resource type other than <code>AwsIamPolicy</code>.</p> </li> <li> <p>To search for values that do not start with the filter value, use <code>PREFIX_NOT_EQUALS</code>.</p> <p>For example, the filter <code>ResourceType PREFIX_NOT_EQUALS AwsIam</code> matches findings that have a resource type that does not start with <code>AwsIam</code>. Findings with a resource type of <code>AwsIamPolicy</code>, <code>AwsIamRole</code>, or <code>AwsIamUser</code> would all be excluded from the results.</p> </li> </ul> <p> <code>NOT_EQUALS</code> and <code>PREFIX_NOT_EQUALS</code> filters on the same field are joined by <code>AND</code>. A finding matches only if it matches all of those filters.</p> <p>For filters on the same field, you cannot provide both an <code>EQUALS</code> filter and a <code>NOT_EQUALS</code> or <code>PREFIX_NOT_EQUALS</code> filter. Combining filters in this way always returns an error, even if the provided filter values would return valid results.</p> <p>You can combine <code>PREFIX</code> filters with <code>NOT_EQUALS</code> or <code>PREFIX_NOT_EQUALS</code> filters for the same field. Security Hub first processes the <code>PREFIX</code> filters, then the <code>NOT_EQUALS</code> or <code>PREFIX_NOT_EQUALS</code> filters.</p> <p> For example, for the following filter, Security Hub first identifies findings that have resource types that start with either <code>AwsIAM</code> or <code>AwsEc2</code>. It then excludes findings that have a resource type of <code>AwsIamPolicy</code> and findings that have a resource type of <code>AwsEc2NetworkInterface</code>.</p> <ul> <li> <p> <code>ResourceType PREFIX AwsIam</code> </p> </li> <li> <p> <code>ResourceType PREFIX AwsEc2</code> </p> </li> <li> <p> <code>ResourceType NOT_EQUALS AwsIamPolicy</code> </p> </li> <li> <p> <code>ResourceType NOT_EQUALS AwsEc2NetworkInterface</code> </p> </li> </ul>',
    ),
  ),
}).describe('A string filter for querying findings.')

export type StringFilter = typeof StringFilterSchema.infer

export const StringFilterListSchema = type(StringFilterSchema).array()

export type StringFilterList = typeof StringFilterListSchema.infer

export const DateRangeUnitSchema = type("'DAYS'")

export type DateRangeUnit = typeof DateRangeUnitSchema.infer

export const DateRangeSchema = type({
  'Value?': type(IntegerSchema).and(
    type('unknown').describe('A date range value for the date filter.'),
  ),
  'Unit?': type(DateRangeUnitSchema).and(
    type('unknown').describe('A date range unit for the date filter.'),
  ),
}).describe('A date range for the date filter.')

export type DateRange = typeof DateRangeSchema.infer

export const DateFilterSchema = type({
  'Start?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>A timestamp that provides the start date for the date filter.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
    ),
  ),
  'End?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>A timestamp that provides the end date for the date filter.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
    ),
  ),
  'DateRange?': type(DateRangeSchema).and(
    type('unknown').describe('A date range for the date filter.'),
  ),
}).describe('A date filter for querying findings.')

export type DateFilter = typeof DateFilterSchema.infer

export const DateFilterListSchema = type(DateFilterSchema).array()

export type DateFilterList = typeof DateFilterListSchema.infer

export const NumberFilterSchema = type({
  'Gte?': type(DoubleSchema).and(
    type('unknown').describe(
      'The greater-than-equal condition to be applied to a single field when querying for findings. ',
    ),
  ),
  'Lte?': type(DoubleSchema).and(
    type('unknown').describe(
      'The less-than-equal condition to be applied to a single field when querying for findings. ',
    ),
  ),
  'Eq?': type(DoubleSchema).and(
    type('unknown').describe(
      'The equal-to condition to be applied to a single field when querying for findings.',
    ),
  ),
}).describe('A number filter for querying findings.')

export type NumberFilter = typeof NumberFilterSchema.infer

export const NumberFilterListSchema = type(NumberFilterSchema).array()

export type NumberFilterList = typeof NumberFilterListSchema.infer

export const MapFilterComparisonSchema = type("'EQUALS' | 'NOT_EQUALS'")

export type MapFilterComparison = typeof MapFilterComparisonSchema.infer

export const MapFilterSchema = type({
  'Key?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The key of the map filter. For example, for <code>ResourceTags</code>, <code>Key</code> identifies the name of the tag. For <code>UserDefinedFields</code>, <code>Key</code> is the name of the field.',
    ),
  ),
  'Value?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The value for the key in the map filter. Filter values are case sensitive. For example, one of the values for a tag called <code>Department</code> might be <code>Security</code>. If you provide <code>security</code> as the filter value, then there is no match.',
    ),
  ),
  'Comparison?': type(MapFilterComparisonSchema).and(
    type('unknown').describe(
      '<p>The condition to apply to the key value when querying for findings with a map filter.</p> <p>To search for values that exactly match the filter value, use <code>EQUALS</code>. For example, for the <code>ResourceTags</code> field, the filter <code>Department EQUALS Security</code> matches findings that have the value <code>Security</code> for the tag <code>Department</code>.</p> <p>To search for values other than the filter value, use <code>NOT_EQUALS</code>. For example, for the <code>ResourceTags</code> field, the filter <code>Department NOT_EQUALS Finance</code> matches findings that do not have the value <code>Finance</code> for the tag <code>Department</code>.</p> <p> <code>EQUALS</code> filters on the same field are joined by <code>OR</code>. A finding matches if it matches any one of those filters.</p> <p> <code>NOT_EQUALS</code> filters on the same field are joined by <code>AND</code>. A finding matches only if it matches all of those filters.</p> <p>You cannot have both an <code>EQUALS</code> filter and a <code>NOT_EQUALS</code> filter on the same field.</p>',
    ),
  ),
}).describe(
  'A map filter for querying findings. Each map filter provides the field to check, the value to look for, and the comparison operator.',
)

export type MapFilter = typeof MapFilterSchema.infer

export const MapFilterListSchema = type(MapFilterSchema).array()

export type MapFilterList = typeof MapFilterListSchema.infer

export const IpFilterSchema = type({
  'Cidr?': type(NonEmptyStringSchema).and(type('unknown').describe("A finding's CIDR value.")),
}).describe('The IP filter for querying findings.')

export type IpFilter = typeof IpFilterSchema.infer

export const IpFilterListSchema = type(IpFilterSchema).array()

export type IpFilterList = typeof IpFilterListSchema.infer

export const KeywordFilterSchema = type({
  'Value?': type(NonEmptyStringSchema).and(type('unknown').describe('A value for the keyword.')),
}).describe('A keyword filter for querying findings.')

export type KeywordFilter = typeof KeywordFilterSchema.infer

export const KeywordFilterListSchema = type(KeywordFilterSchema).array()

export type KeywordFilterList = typeof KeywordFilterListSchema.infer

export const BooleanFilterSchema = type({
  'Value?': type(BooleanSchema).and(type('unknown').describe('The value of the boolean.')),
}).describe('Boolean filter for querying findings.')

export type BooleanFilter = typeof BooleanFilterSchema.infer

export const BooleanFilterListSchema = type(BooleanFilterSchema).array()

export type BooleanFilterList = typeof BooleanFilterListSchema.infer

export const AccountIdSchema = type('string')

export type AccountId = typeof AccountIdSchema.infer

export const ResultSchema = type({
  'AccountId?': type(AccountIdSchema).and(
    type('unknown').describe(
      'An Amazon Web Services account ID of the account that was not processed.',
    ),
  ),
  'ProcessingResult?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The reason that the account was not processed.'),
  ),
}).describe('Details about the account that was not processed.')

export type Result = typeof ResultSchema.infer

export const ResultListSchema = type(ResultSchema).array()

export type ResultList = typeof ResultListSchema.infer

export const CreateMembersResponseSchema = type({
  'UnprocessedAccounts?': type(ResultListSchema).and(
    type('unknown').describe(
      'The list of Amazon Web Services accounts that were not processed. For each account, the list includes the account ID and the email address.',
    ),
  ),
})

export type CreateMembersResponse = typeof CreateMembersResponseSchema.infer

export const AccountDetailsSchema = type({
  AccountId: type(AccountIdSchema).and(
    type('unknown').describe('The ID of an Amazon Web Services account.'),
  ),
  'Email?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The email of an Amazon Web Services account.'),
  ),
}).describe('The details of an Amazon Web Services account.')

export type AccountDetails = typeof AccountDetailsSchema.infer

export const DeclineInvitationsResponseSchema = type({
  'UnprocessedAccounts?': type(ResultListSchema).and(
    type('unknown').describe(
      'The list of Amazon Web Services accounts that were not processed. For each account, the list includes the account ID and the email address.',
    ),
  ),
})

export type DeclineInvitationsResponse = typeof DeclineInvitationsResponseSchema.infer

export const DeleteActionTargetResponseSchema = type({
  ActionTargetArn: type(NonEmptyStringSchema).and(
    type('unknown').describe('The ARN of the custom action target that was deleted.'),
  ),
})

export type DeleteActionTargetResponse = typeof DeleteActionTargetResponseSchema.infer

export const DeleteFindingAggregatorResponseSchema = type({})

export type DeleteFindingAggregatorResponse = typeof DeleteFindingAggregatorResponseSchema.infer

export const DeleteInsightResponseSchema = type({
  InsightArn: type(NonEmptyStringSchema).and(
    type('unknown').describe('The ARN of the insight that was deleted.'),
  ),
})

export type DeleteInsightResponse = typeof DeleteInsightResponseSchema.infer

export const DeleteInvitationsResponseSchema = type({
  'UnprocessedAccounts?': type(ResultListSchema).and(
    type('unknown').describe(
      'The list of Amazon Web Services accounts for which the invitations were not deleted. For each account, the list includes the account ID and the email address.',
    ),
  ),
})

export type DeleteInvitationsResponse = typeof DeleteInvitationsResponseSchema.infer

export const DeleteMembersResponseSchema = type({
  'UnprocessedAccounts?': type(ResultListSchema).and(
    type('unknown').describe(
      'The list of Amazon Web Services accounts that were not deleted. For each account, the list includes the account ID and the email address.',
    ),
  ),
})

export type DeleteMembersResponse = typeof DeleteMembersResponseSchema.infer

export const ActionTargetSchema = type({
  ActionTargetArn: type(NonEmptyStringSchema).and(
    type('unknown').describe('The ARN for the target action.'),
  ),
  Name: type(NonEmptyStringSchema).and(type('unknown').describe('The name of the action target.')),
  Description: type(NonEmptyStringSchema).and(
    type('unknown').describe('The description of the target action.'),
  ),
}).describe('An <code>ActionTarget</code> object.')

export type ActionTarget = typeof ActionTargetSchema.infer

export const ActionTargetListSchema = type(ActionTargetSchema).array()

export type ActionTargetList = typeof ActionTargetListSchema.infer

export const NextTokenSchema = type('string')

export type NextToken = typeof NextTokenSchema.infer

export const DescribeActionTargetsResponseSchema = type({
  ActionTargets: type(ActionTargetListSchema).and(
    type('unknown').describe(
      'A list of <code>ActionTarget</code> objects. Each object includes the <code>ActionTargetArn</code>, <code>Description</code>, and <code>Name</code> of a custom action target available in Security Hub.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The pagination token to use to request the next page of results.'),
  ),
})

export type DescribeActionTargetsResponse = typeof DescribeActionTargetsResponseSchema.infer

export const ControlFindingGeneratorSchema = type("'STANDARD_CONTROL' | 'SECURITY_CONTROL'")

export type ControlFindingGenerator = typeof ControlFindingGeneratorSchema.infer

export const DescribeHubResponseSchema = type({
  'HubArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ARN of the Hub resource that was retrieved.'),
  ),
  'SubscribedAt?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The date and time when Security Hub was enabled in the account.'),
  ),
  'AutoEnableControls?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Whether to automatically enable new controls when they are added to standards that are enabled.</p> <p>If set to <code>true</code>, then new controls for enabled standards are enabled automatically. If set to <code>false</code>, then new controls are not enabled.</p>',
    ),
  ),
  'ControlFindingGenerator?': type(ControlFindingGeneratorSchema).and(
    type('unknown').describe(
      "<p>Specifies whether the calling account has consolidated control findings turned on. If the value for this field is set to <code>SECURITY_CONTROL</code>, Security Hub generates a single finding for a control check even when the check applies to multiple enabled standards.</p> <p>If the value for this field is set to <code>STANDARD_CONTROL</code>, Security Hub generates separate findings for a control check when the check applies to multiple enabled standards.</p> <p>The value for this field in a member account matches the value in the administrator account. For accounts that aren't part of an organization, the default value of this field is <code>SECURITY_CONTROL</code> if you enabled Security Hub on or after February 23, 2023.</p>",
    ),
  ),
})

export type DescribeHubResponse = typeof DescribeHubResponseSchema.infer

export const AutoEnableStandardsSchema = type("'NONE' | 'DEFAULT'")

export type AutoEnableStandards = typeof AutoEnableStandardsSchema.infer

export const DescribeOrganizationConfigurationResponseSchema = type({
  'AutoEnable?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Whether to automatically enable Security Hub for new accounts in the organization.</p> <p>If set to <code>true</code>, then Security Hub is enabled for new accounts. If set to false, then new accounts are not added automatically.</p>',
    ),
  ),
  'MemberAccountLimitReached?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether the maximum number of allowed member accounts are already associated with the Security Hub administrator account.',
    ),
  ),
  'AutoEnableStandards?': type(AutoEnableStandardsSchema).and(
    type('unknown').describe(
      '<p>Whether to automatically enable Security Hub <a href="https://docs.aws.amazon.com/securityhub/latest/userguide/securityhub-standards-enable-disable.html">default standards</a> for new member accounts in the organization.</p> <p>The default value of this parameter is equal to <code>DEFAULT</code>.</p> <p>If equal to <code>DEFAULT</code>, then Security Hub default standards are automatically enabled for new member accounts. If equal to <code>NONE</code>, then default standards are not automatically enabled for new member accounts.</p>',
    ),
  ),
})

export type DescribeOrganizationConfigurationResponse =
  typeof DescribeOrganizationConfigurationResponseSchema.infer

export const CategoryListSchema = type(NonEmptyStringSchema).array()

export type CategoryList = typeof CategoryListSchema.infer

export const IntegrationTypeSchema = type(
  "'SEND_FINDINGS_TO_SECURITY_HUB' | 'RECEIVE_FINDINGS_FROM_SECURITY_HUB' | 'UPDATE_FINDINGS_IN_SECURITY_HUB'",
)

export type IntegrationType = typeof IntegrationTypeSchema.infer

export const IntegrationTypeListSchema = type(IntegrationTypeSchema).array()

export type IntegrationTypeList = typeof IntegrationTypeListSchema.infer

export const ProductSchema = type({
  ProductArn: type(NonEmptyStringSchema).and(
    type('unknown').describe('The ARN assigned to the product.'),
  ),
  'ProductName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the product.'),
  ),
  'CompanyName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the company that provides the product.'),
  ),
  'Description?': type(NonEmptyStringSchema).and(
    type('unknown').describe('A description of the product.'),
  ),
  'Categories?': type(CategoryListSchema).and(
    type('unknown').describe('The categories assigned to the product.'),
  ),
  'IntegrationTypes?': type(IntegrationTypeListSchema).and(
    type('unknown').describe(
      '<p>The types of integration that the product supports. Available values are the following.</p> <ul> <li> <p> <code>SEND_FINDINGS_TO_SECURITY_HUB</code> - The integration sends findings to Security Hub.</p> </li> <li> <p> <code>RECEIVE_FINDINGS_FROM_SECURITY_HUB</code> - The integration receives findings from Security Hub.</p> </li> <li> <p> <code>UPDATE_FINDINGS_IN_SECURITY_HUB</code> - The integration does not send new findings to Security Hub, but does make updates to the findings that it receives from Security Hub.</p> </li> </ul>',
    ),
  ),
  'MarketplaceUrl?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>For integrations with Amazon Web Services services, the Amazon Web Services Console URL from which to activate the service.</p> <p>For integrations with third-party products, the Amazon Web Services Marketplace URL from which to subscribe to or purchase the product.</p>',
    ),
  ),
  'ActivationUrl?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The URL to the service or product documentation about the integration with Security Hub, including how to activate the integration.',
    ),
  ),
  'ProductSubscriptionResourcePolicy?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The resource policy associated with the product.'),
  ),
}).describe('Contains details about a product.')

export type Product = typeof ProductSchema.infer

export const ProductsListSchema = type(ProductSchema).array()

export type ProductsList = typeof ProductsListSchema.infer

export const DescribeProductsResponseSchema = type({
  Products: type(ProductsListSchema).and(
    type('unknown').describe('A list of products, including details for each product.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The pagination token to use to request the next page of results.'),
  ),
})

export type DescribeProductsResponse = typeof DescribeProductsResponseSchema.infer

export const StandardsManagedBySchema = type({
  'Company?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'An identifier for the company that manages a specific security standard. For existing standards, the value is equal to <code>Amazon Web Services</code>.',
    ),
  ),
  'Product?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'An identifier for the product that manages a specific security standard. For existing standards, the value is equal to the Amazon Web Services service that manages the standard.',
    ),
  ),
}).describe('Provides details about the management of a security standard.')

export type StandardsManagedBy = typeof StandardsManagedBySchema.infer

export const StandardSchema = type({
  'StandardsArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ARN of a standard.'),
  ),
  'Name?': type(NonEmptyStringSchema).and(type('unknown').describe('The name of the standard.')),
  'Description?': type(NonEmptyStringSchema).and(
    type('unknown').describe('A description of the standard.'),
  ),
  'EnabledByDefault?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Whether the standard is enabled by default. When Security Hub is enabled from the console, if a standard is enabled by default, the check box for that standard is selected by default.</p> <p>When Security Hub is enabled using the <code>EnableSecurityHub</code> API operation, the standard is enabled by default unless <code>EnableDefaultStandards</code> is set to <code>false</code>.</p>',
    ),
  ),
  'StandardsManagedBy?': type(StandardsManagedBySchema).and(
    type('unknown').describe('Provides details about the management of a standard. '),
  ),
}).describe('Provides information about a specific security standard.')

export type Standard = typeof StandardSchema.infer

export const StandardsSchema = type(StandardSchema).array()

export type Standards = typeof StandardsSchema.infer

export const DescribeStandardsResponseSchema = type({
  'Standards?': type(StandardsSchema).and(
    type('unknown').describe('A list of available standards.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The pagination token to use to request the next page of results.'),
  ),
})

export type DescribeStandardsResponse = typeof DescribeStandardsResponseSchema.infer

export const StandardsControlSchema = type({
  'StandardsControlArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ARN of the security standard control.'),
  ),
  'ControlStatus?': type(ControlStatusSchema).and(
    type('unknown').describe(
      'The current status of the security standard control. Indicates whether the control is enabled or disabled. Security Hub does not check against disabled controls.',
    ),
  ),
  'DisabledReason?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The reason provided for the most recent change in status for the control.',
    ),
  ),
  'ControlStatusUpdatedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that the status of the security standard control was most recently updated.',
    ),
  ),
  'ControlId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The identifier of the security standard control.'),
  ),
  'Title?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The title of the security standard control.'),
  ),
  'Description?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The longer description of the security standard control. Provides information about what the control is checking for.',
    ),
  ),
  'RemediationUrl?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'A link to remediation information for the control in the Security Hub user documentation.',
    ),
  ),
  'SeverityRating?': type(SeverityRatingSchema).and(
    type('unknown').describe(
      '<p>The severity of findings generated from this security standard control.</p> <p>The finding severity is based on an assessment of how easy it would be to compromise Amazon Web Services resources if the issue is detected.</p>',
    ),
  ),
  'RelatedRequirements?': type(RelatedRequirementsListSchema).and(
    type('unknown').describe('The list of requirements that are related to this control.'),
  ),
}).describe('Details for an individual security standard control.')

export type StandardsControl = typeof StandardsControlSchema.infer

export const StandardsControlsSchema = type(StandardsControlSchema).array()

export type StandardsControls = typeof StandardsControlsSchema.infer

export const DescribeStandardsControlsResponseSchema = type({
  'Controls?': type(StandardsControlsSchema).and(
    type('unknown').describe('A list of security standards controls.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The pagination token to use to request the next page of results.'),
  ),
})

export type DescribeStandardsControlsResponse = typeof DescribeStandardsControlsResponseSchema.infer

export const DisableImportFindingsForProductResponseSchema = type({})

export type DisableImportFindingsForProductResponse =
  typeof DisableImportFindingsForProductResponseSchema.infer

export const DisableOrganizationAdminAccountResponseSchema = type({})

export type DisableOrganizationAdminAccountResponse =
  typeof DisableOrganizationAdminAccountResponseSchema.infer

export const DisableSecurityHubResponseSchema = type({})

export type DisableSecurityHubResponse = typeof DisableSecurityHubResponseSchema.infer

export const DisassociateFromAdministratorAccountResponseSchema = type({})

export type DisassociateFromAdministratorAccountResponse =
  typeof DisassociateFromAdministratorAccountResponseSchema.infer

export const DisassociateFromMasterAccountResponseSchema = type({})

export type DisassociateFromMasterAccountResponse =
  typeof DisassociateFromMasterAccountResponseSchema.infer

export const DisassociateMembersResponseSchema = type({})

export type DisassociateMembersResponse = typeof DisassociateMembersResponseSchema.infer

export const EnableImportFindingsForProductResponseSchema = type({
  'ProductSubscriptionArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The ARN of your subscription to the product to enable integrations for.',
    ),
  ),
})

export type EnableImportFindingsForProductResponse =
  typeof EnableImportFindingsForProductResponseSchema.infer

export const EnableOrganizationAdminAccountResponseSchema = type({})

export type EnableOrganizationAdminAccountResponse =
  typeof EnableOrganizationAdminAccountResponseSchema.infer

export const EnableSecurityHubResponseSchema = type({})

export type EnableSecurityHubResponse = typeof EnableSecurityHubResponseSchema.infer

export const TagValueSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
)

export type TagValue = typeof TagValueSchema.infer

export const InvitationSchema = type({
  'AccountId?': type(AccountIdSchema).and(
    type('unknown').describe(
      'The account ID of the Security Hub administrator account that the invitation was sent from.',
    ),
  ),
  'InvitationId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ID of the invitation sent to the member account.'),
  ),
  'InvitedAt?': type(TimestampSchema).and(
    type('unknown').describe('The timestamp of when the invitation was sent.'),
  ),
  'MemberStatus?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The current status of the association between the member and administrator accounts.',
    ),
  ),
}).describe('Details about an invitation.')

export type Invitation = typeof InvitationSchema.infer

export const GetAdministratorAccountResponseSchema = type({ 'Administrator?': InvitationSchema })

export type GetAdministratorAccountResponse = typeof GetAdministratorAccountResponseSchema.infer

export const GetEnabledStandardsResponseSchema = type({
  'StandardsSubscriptions?': type(StandardsSubscriptionsSchema).and(
    type('unknown').describe(
      'The list of <code>StandardsSubscriptions</code> objects that include information about the enabled standards.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The pagination token to use to request the next page of results.'),
  ),
})

export type GetEnabledStandardsResponse = typeof GetEnabledStandardsResponseSchema.infer

export const GetFindingAggregatorResponseSchema = type({
  'FindingAggregatorArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ARN of the finding aggregator.'),
  ),
  'FindingAggregationRegion?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The aggregation Region.'),
  ),
  'RegionLinkingMode?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'Indicates whether to link all Regions, all Regions except for a list of excluded Regions, or a list of included Regions.',
    ),
  ),
  'Regions?': type(StringListSchema).and(
    type('unknown').describe('The list of excluded Regions or included Regions.'),
  ),
})

export type GetFindingAggregatorResponse = typeof GetFindingAggregatorResponseSchema.infer

export const AwsSecurityFindingListSchema = type(AwsSecurityFindingSchema).array()

export type AwsSecurityFindingList = typeof AwsSecurityFindingListSchema.infer

export const GetFindingsResponseSchema = type({
  Findings: type(AwsSecurityFindingListSchema).and(
    type('unknown').describe('The findings that matched the filters specified in the request.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The pagination token to use to request the next page of results.'),
  ),
})

export type GetFindingsResponse = typeof GetFindingsResponseSchema.infer

export const SortOrderSchema = type("'asc' | 'desc'")

export type SortOrder = typeof SortOrderSchema.infer

export const SortCriterionSchema = type({
  'Field?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The finding attribute used to sort findings.'),
  ),
  'SortOrder?': type(SortOrderSchema).and(
    type('unknown').describe('The order used to sort findings.'),
  ),
}).describe('A collection of finding attributes used to sort findings.')

export type SortCriterion = typeof SortCriterionSchema.infer

export const InsightResultValueSchema = type({
  GroupByAttributeValue: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The value of the attribute that the findings are grouped by for the insight whose results are returned by the <code>GetInsightResults</code> operation.',
    ),
  ),
  Count: type(IntegerSchema).and(
    type('unknown').describe(
      'The number of findings returned for each <code>GroupByAttributeValue</code>.',
    ),
  ),
}).describe('The insight result values returned by the <code>GetInsightResults</code> operation.')

export type InsightResultValue = typeof InsightResultValueSchema.infer

export const InsightResultValueListSchema = type(InsightResultValueSchema).array()

export type InsightResultValueList = typeof InsightResultValueListSchema.infer

export const InsightResultsSchema = type({
  InsightArn: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The ARN of the insight whose results are returned by the <code>GetInsightResults</code> operation.',
    ),
  ),
  GroupByAttribute: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The attribute that the findings are grouped by for the insight whose results are returned by the <code>GetInsightResults</code> operation.',
    ),
  ),
  ResultValues: type(InsightResultValueListSchema).and(
    type('unknown').describe(
      'The list of insight result values returned by the <code>GetInsightResults</code> operation.',
    ),
  ),
}).describe('The insight results returned by the <code>GetInsightResults</code> operation.')

export type InsightResults = typeof InsightResultsSchema.infer

export const GetInsightResultsResponseSchema = type({
  InsightResults: type(InsightResultsSchema).and(
    type('unknown').describe('The insight results returned by the operation.'),
  ),
})

export type GetInsightResultsResponse = typeof GetInsightResultsResponseSchema.infer

export const AwsSecurityFindingFiltersSchema = type({
  'ProductArn?': type(StringFilterListSchema).and(
    type('unknown').describe(
      "The ARN generated by Security Hub that uniquely identifies a third-party company (security findings provider) after this provider's product (solution that generates findings) is registered with Security Hub.",
    ),
  ),
  'AwsAccountId?': type(StringFilterListSchema).and(
    type('unknown').describe('The Amazon Web Services account ID that a finding is generated in.'),
  ),
  'Id?': type(StringFilterListSchema).and(
    type('unknown').describe('The security findings provider-specific identifier for a finding.'),
  ),
  'GeneratorId?': type(StringFilterListSchema).and(
    type('unknown').describe(
      "The identifier for the solution-specific component (a discrete unit of logic) that generated a finding. In various security-findings providers' solutions, this generator can be called a rule, a check, a detector, a plugin, etc.",
    ),
  ),
  'Region?': type(StringFilterListSchema).and(
    type('unknown').describe('The Region from which the finding was generated.'),
  ),
  'Type?': type(StringFilterListSchema).and(
    type('unknown').describe(
      'A finding type in the format of <code>namespace/category/classifier</code> that classifies a finding.',
    ),
  ),
  'FirstObservedAt?': type(DateFilterListSchema).and(
    type('unknown').describe(
      '<p>An ISO8601-formatted timestamp that indicates when the security-findings provider first observed the potential security issue that a finding captured.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
    ),
  ),
  'LastObservedAt?': type(DateFilterListSchema).and(
    type('unknown').describe(
      '<p>An ISO8601-formatted timestamp that indicates when the security-findings provider most recently observed the potential security issue that a finding captured.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
    ),
  ),
  'CreatedAt?': type(DateFilterListSchema).and(
    type('unknown').describe(
      '<p>An ISO8601-formatted timestamp that indicates when the security-findings provider captured the potential security issue that a finding captured.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
    ),
  ),
  'UpdatedAt?': type(DateFilterListSchema).and(
    type('unknown').describe(
      '<p>An ISO8601-formatted timestamp that indicates when the security-findings provider last updated the finding record. </p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
    ),
  ),
  'SeverityProduct?': type(NumberFilterListSchema).and(
    type('unknown').describe(
      "The native severity as defined by the security-findings provider's solution that generated the finding.This filter is deprecated. Instead, use FindingProviderSeverityOriginal.",
    ),
  ),
  'SeverityNormalized?': type(NumberFilterListSchema).and(
    type('unknown').describe(
      'The normalized severity of a finding.This filter is deprecated. Instead, use SeverityLabel or FindingProviderFieldsSeverityLabel.',
    ),
  ),
  'SeverityLabel?': type(StringFilterListSchema).and(
    type('unknown').describe("The label of a finding's severity."),
  ),
  'Confidence?': type(NumberFilterListSchema).and(
    type('unknown').describe(
      "<p>A finding's confidence. Confidence is defined as the likelihood that a finding accurately identifies the behavior or issue that it was intended to identify.</p> <p>Confidence is scored on a 0-100 basis using a ratio scale, where 0 means zero percent confidence and 100 means 100 percent confidence.</p>",
    ),
  ),
  'Criticality?': type(NumberFilterListSchema).and(
    type('unknown').describe(
      '<p>The level of importance assigned to the resources associated with the finding.</p> <p>A score of 0 means that the underlying resources have no criticality, and a score of 100 is reserved for the most critical resources.</p>',
    ),
  ),
  'Title?': type(StringFilterListSchema).and(type('unknown').describe("A finding's title.")),
  'Description?': type(StringFilterListSchema).and(
    type('unknown').describe("A finding's description."),
  ),
  'RecommendationText?': type(StringFilterListSchema).and(
    type('unknown').describe(
      'The recommendation of what to do about the issue described in a finding.',
    ),
  ),
  'SourceUrl?': type(StringFilterListSchema).and(
    type('unknown').describe(
      "A URL that links to a page about the current finding in the security-findings provider's solution.",
    ),
  ),
  'ProductFields?': type(MapFilterListSchema).and(
    type('unknown').describe(
      "A data type where security-findings providers can include additional solution-specific details that aren't part of the defined <code>AwsSecurityFinding</code> format.",
    ),
  ),
  'ProductName?': type(StringFilterListSchema).and(
    type('unknown').describe('The name of the solution (product) that generates findings.'),
  ),
  'CompanyName?': type(StringFilterListSchema).and(
    type('unknown').describe(
      'The name of the findings provider (company) that owns the solution (product) that generates findings.',
    ),
  ),
  'UserDefinedFields?': type(MapFilterListSchema).and(
    type('unknown').describe(
      'A list of name/value string pairs associated with the finding. These are custom, user-defined fields added to a finding. ',
    ),
  ),
  'MalwareName?': type(StringFilterListSchema).and(
    type('unknown').describe('The name of the malware that was observed.'),
  ),
  'MalwareType?': type(StringFilterListSchema).and(
    type('unknown').describe('The type of the malware that was observed.'),
  ),
  'MalwarePath?': type(StringFilterListSchema).and(
    type('unknown').describe('The filesystem path of the malware that was observed.'),
  ),
  'MalwareState?': type(StringFilterListSchema).and(
    type('unknown').describe('The state of the malware that was observed.'),
  ),
  'NetworkDirection?': type(StringFilterListSchema).and(
    type('unknown').describe(
      'Indicates the direction of network traffic associated with a finding.',
    ),
  ),
  'NetworkProtocol?': type(StringFilterListSchema).and(
    type('unknown').describe('The protocol of network-related information about a finding.'),
  ),
  'NetworkSourceIpV4?': type(IpFilterListSchema).and(
    type('unknown').describe(
      'The source IPv4 address of network-related information about a finding.',
    ),
  ),
  'NetworkSourceIpV6?': type(IpFilterListSchema).and(
    type('unknown').describe(
      'The source IPv6 address of network-related information about a finding.',
    ),
  ),
  'NetworkSourcePort?': type(NumberFilterListSchema).and(
    type('unknown').describe('The source port of network-related information about a finding.'),
  ),
  'NetworkSourceDomain?': type(StringFilterListSchema).and(
    type('unknown').describe('The source domain of network-related information about a finding.'),
  ),
  'NetworkSourceMac?': type(StringFilterListSchema).and(
    type('unknown').describe(
      'The source media access control (MAC) address of network-related information about a finding.',
    ),
  ),
  'NetworkDestinationIpV4?': type(IpFilterListSchema).and(
    type('unknown').describe(
      'The destination IPv4 address of network-related information about a finding.',
    ),
  ),
  'NetworkDestinationIpV6?': type(IpFilterListSchema).and(
    type('unknown').describe(
      'The destination IPv6 address of network-related information about a finding.',
    ),
  ),
  'NetworkDestinationPort?': type(NumberFilterListSchema).and(
    type('unknown').describe(
      'The destination port of network-related information about a finding.',
    ),
  ),
  'NetworkDestinationDomain?': type(StringFilterListSchema).and(
    type('unknown').describe(
      'The destination domain of network-related information about a finding.',
    ),
  ),
  'ProcessName?': type(StringFilterListSchema).and(
    type('unknown').describe('The name of the process.'),
  ),
  'ProcessPath?': type(StringFilterListSchema).and(
    type('unknown').describe('The path to the process executable.'),
  ),
  'ProcessPid?': type(NumberFilterListSchema).and(type('unknown').describe('The process ID.')),
  'ProcessParentPid?': type(NumberFilterListSchema).and(
    type('unknown').describe(
      'The parent process ID. This field accepts positive integers between <code>O</code> and <code>2147483647</code>.',
    ),
  ),
  'ProcessLaunchedAt?': type(DateFilterListSchema).and(
    type('unknown').describe(
      '<p>A timestamp that identifies when the process was launched.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
    ),
  ),
  'ProcessTerminatedAt?': type(DateFilterListSchema).and(
    type('unknown').describe(
      '<p>A timestamp that identifies when the process was terminated.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
    ),
  ),
  'ThreatIntelIndicatorType?': type(StringFilterListSchema).and(
    type('unknown').describe('The type of a threat intelligence indicator.'),
  ),
  'ThreatIntelIndicatorValue?': type(StringFilterListSchema).and(
    type('unknown').describe('The value of a threat intelligence indicator.'),
  ),
  'ThreatIntelIndicatorCategory?': type(StringFilterListSchema).and(
    type('unknown').describe('The category of a threat intelligence indicator.'),
  ),
  'ThreatIntelIndicatorLastObservedAt?': type(DateFilterListSchema).and(
    type('unknown').describe(
      'A timestamp that identifies the last observation of a threat intelligence indicator.',
    ),
  ),
  'ThreatIntelIndicatorSource?': type(StringFilterListSchema).and(
    type('unknown').describe('The source of the threat intelligence.'),
  ),
  'ThreatIntelIndicatorSourceUrl?': type(StringFilterListSchema).and(
    type('unknown').describe(
      'The URL for more details from the source of the threat intelligence.',
    ),
  ),
  'ResourceType?': type(StringFilterListSchema).and(
    type('unknown').describe('Specifies the type of the resource that details are provided for.'),
  ),
  'ResourceId?': type(StringFilterListSchema).and(
    type('unknown').describe('The canonical identifier for the given resource type.'),
  ),
  'ResourcePartition?': type(StringFilterListSchema).and(
    type('unknown').describe(
      'The canonical Amazon Web Services partition name that the Region is assigned to.',
    ),
  ),
  'ResourceRegion?': type(StringFilterListSchema).and(
    type('unknown').describe(
      'The canonical Amazon Web Services external Region name where this resource is located.',
    ),
  ),
  'ResourceTags?': type(MapFilterListSchema).and(
    type('unknown').describe(
      'A list of Amazon Web Services tags associated with a resource at the time the finding was processed.',
    ),
  ),
  'ResourceAwsEc2InstanceType?': type(StringFilterListSchema).and(
    type('unknown').describe('The instance type of the instance.'),
  ),
  'ResourceAwsEc2InstanceImageId?': type(StringFilterListSchema).and(
    type('unknown').describe('The Amazon Machine Image (AMI) ID of the instance.'),
  ),
  'ResourceAwsEc2InstanceIpV4Addresses?': type(IpFilterListSchema).and(
    type('unknown').describe('The IPv4 addresses associated with the instance.'),
  ),
  'ResourceAwsEc2InstanceIpV6Addresses?': type(IpFilterListSchema).and(
    type('unknown').describe('The IPv6 addresses associated with the instance.'),
  ),
  'ResourceAwsEc2InstanceKeyName?': type(StringFilterListSchema).and(
    type('unknown').describe('The key name associated with the instance.'),
  ),
  'ResourceAwsEc2InstanceIamInstanceProfileArn?': type(StringFilterListSchema).and(
    type('unknown').describe('The IAM profile ARN of the instance.'),
  ),
  'ResourceAwsEc2InstanceVpcId?': type(StringFilterListSchema).and(
    type('unknown').describe('The identifier of the VPC that the instance was launched in.'),
  ),
  'ResourceAwsEc2InstanceSubnetId?': type(StringFilterListSchema).and(
    type('unknown').describe('The identifier of the subnet that the instance was launched in.'),
  ),
  'ResourceAwsEc2InstanceLaunchedAt?': type(DateFilterListSchema).and(
    type('unknown').describe('The date and time the instance was launched.'),
  ),
  'ResourceAwsS3BucketOwnerId?': type(StringFilterListSchema).and(
    type('unknown').describe('The canonical user ID of the owner of the S3 bucket.'),
  ),
  'ResourceAwsS3BucketOwnerName?': type(StringFilterListSchema).and(
    type('unknown').describe('The display name of the owner of the S3 bucket.'),
  ),
  'ResourceAwsIamAccessKeyUserName?': type(StringFilterListSchema).and(
    type('unknown').describe(
      'The user associated with the IAM access key related to a finding.This filter is deprecated. Instead, use ResourceAwsIamAccessKeyPrincipalName.',
    ),
  ),
  'ResourceAwsIamAccessKeyPrincipalName?': type(StringFilterListSchema).and(
    type('unknown').describe(
      'The name of the principal that is associated with an IAM access key.',
    ),
  ),
  'ResourceAwsIamAccessKeyStatus?': type(StringFilterListSchema).and(
    type('unknown').describe('The status of the IAM access key related to a finding.'),
  ),
  'ResourceAwsIamAccessKeyCreatedAt?': type(DateFilterListSchema).and(
    type('unknown').describe('The creation date/time of the IAM access key related to a finding.'),
  ),
  'ResourceAwsIamUserUserName?': type(StringFilterListSchema).and(
    type('unknown').describe('The name of an IAM user.'),
  ),
  'ResourceContainerName?': type(StringFilterListSchema).and(
    type('unknown').describe('The name of the container related to a finding.'),
  ),
  'ResourceContainerImageId?': type(StringFilterListSchema).and(
    type('unknown').describe('The identifier of the image related to a finding.'),
  ),
  'ResourceContainerImageName?': type(StringFilterListSchema).and(
    type('unknown').describe('The name of the image related to a finding.'),
  ),
  'ResourceContainerLaunchedAt?': type(DateFilterListSchema).and(
    type('unknown').describe(
      '<p>A timestamp that identifies when the container was started.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
    ),
  ),
  'ResourceDetailsOther?': type(MapFilterListSchema).and(
    type('unknown').describe(
      "The details of a resource that doesn't have a specific subfield for the resource type defined.",
    ),
  ),
  'ComplianceStatus?': type(StringFilterListSchema).and(
    type('unknown').describe(
      'Exclusive to findings that are generated as the result of a check run against a specific rule in a supported standard, such as CIS Amazon Web Services Foundations. Contains security standard-related finding details.',
    ),
  ),
  'VerificationState?': type(StringFilterListSchema).and(
    type('unknown').describe('The veracity of a finding.'),
  ),
  'WorkflowState?': type(StringFilterListSchema).and(
    type('unknown').describe(
      '<p>The workflow state of a finding.</p> <p>Note that this field is deprecated. To search for a finding based on its workflow status, use <code>WorkflowStatus</code>.</p>',
    ),
  ),
  'WorkflowStatus?': type(StringFilterListSchema).and(
    type('unknown').describe(
      '<p>The status of the investigation into a finding. Allowed values are the following.</p> <ul> <li> <p> <code>NEW</code> - The initial state of a finding, before it is reviewed.</p> <p>Security Hub also resets the workflow status from <code>NOTIFIED</code> or <code>RESOLVED</code> to <code>NEW</code> in the following cases:</p> <ul> <li> <p> <code>RecordState</code> changes from <code>ARCHIVED</code> to <code>ACTIVE</code>.</p> </li> <li> <p> <code>Compliance.Status</code> changes from <code>PASSED</code> to either <code>WARNING</code>, <code>FAILED</code>, or <code>NOT_AVAILABLE</code>.</p> </li> </ul> </li> <li> <p> <code>NOTIFIED</code> - Indicates that the resource owner has been notified about the security issue. Used when the initial reviewer is not the resource owner, and needs intervention from the resource owner.</p> <p>If one of the following occurs, the workflow status is changed automatically from <code>NOTIFIED</code> to <code>NEW</code>:</p> <ul> <li> <p> <code>RecordState</code> changes from <code>ARCHIVED</code> to <code>ACTIVE</code>.</p> </li> <li> <p> <code>Compliance.Status</code> changes from <code>PASSED</code> to <code>FAILED</code>, <code>WARNING</code>, or <code>NOT_AVAILABLE</code>.</p> </li> </ul> </li> <li> <p> <code>SUPPRESSED</code> - Indicates that you reviewed the finding and do not believe that any action is needed.</p> <p>The workflow status of a <code>SUPPRESSED</code> finding does not change if <code>RecordState</code> changes from <code>ARCHIVED</code> to <code>ACTIVE</code>.</p> </li> <li> <p> <code>RESOLVED</code> - The finding was reviewed and remediated and is now considered resolved. </p> <p>The finding remains <code>RESOLVED</code> unless one of the following occurs:</p> <ul> <li> <p> <code>RecordState</code> changes from <code>ARCHIVED</code> to <code>ACTIVE</code>.</p> </li> <li> <p> <code>Compliance.Status</code> changes from <code>PASSED</code> to <code>FAILED</code>, <code>WARNING</code>, or <code>NOT_AVAILABLE</code>.</p> </li> </ul> <p>In those cases, the workflow status is automatically reset to <code>NEW</code>.</p> <p>For findings from controls, if <code>Compliance.Status</code> is <code>PASSED</code>, then Security Hub automatically sets the workflow status to <code>RESOLVED</code>.</p> </li> </ul>',
    ),
  ),
  'RecordState?': type(StringFilterListSchema).and(
    type('unknown').describe('The updated record state for the finding.'),
  ),
  'RelatedFindingsProductArn?': type(StringFilterListSchema).and(
    type('unknown').describe('The ARN of the solution that generated a related finding.'),
  ),
  'RelatedFindingsId?': type(StringFilterListSchema).and(
    type('unknown').describe('The solution-generated identifier for a related finding.'),
  ),
  'NoteText?': type(StringFilterListSchema).and(type('unknown').describe('The text of a note.')),
  'NoteUpdatedAt?': type(DateFilterListSchema).and(
    type('unknown').describe('The timestamp of when the note was updated.'),
  ),
  'NoteUpdatedBy?': type(StringFilterListSchema).and(
    type('unknown').describe('The principal that created a note.'),
  ),
  'Keyword?': type(KeywordFilterListSchema).and(
    type('unknown').describe('A keyword for a finding.The Keyword property is deprecated.'),
  ),
  'FindingProviderFieldsConfidence?': type(NumberFilterListSchema).and(
    type('unknown').describe(
      '<p>The finding provider value for the finding confidence. Confidence is defined as the likelihood that a finding accurately identifies the behavior or issue that it was intended to identify.</p> <p>Confidence is scored on a 0-100 basis using a ratio scale, where 0 means zero percent confidence and 100 means 100 percent confidence.</p>',
    ),
  ),
  'FindingProviderFieldsCriticality?': type(NumberFilterListSchema).and(
    type('unknown').describe(
      '<p>The finding provider value for the level of importance assigned to the resources associated with the findings.</p> <p>A score of 0 means that the underlying resources have no criticality, and a score of 100 is reserved for the most critical resources. </p>',
    ),
  ),
  'FindingProviderFieldsRelatedFindingsId?': type(StringFilterListSchema).and(
    type('unknown').describe(
      'The finding identifier of a related finding that is identified by the finding provider.',
    ),
  ),
  'FindingProviderFieldsRelatedFindingsProductArn?': type(StringFilterListSchema).and(
    type('unknown').describe(
      'The ARN of the solution that generated a related finding that is identified by the finding provider.',
    ),
  ),
  'FindingProviderFieldsSeverityLabel?': type(StringFilterListSchema).and(
    type('unknown').describe('The finding provider value for the severity label.'),
  ),
  'FindingProviderFieldsSeverityOriginal?': type(StringFilterListSchema).and(
    type('unknown').describe("The finding provider's original value for the severity."),
  ),
  'FindingProviderFieldsTypes?': type(StringFilterListSchema).and(
    type('unknown').describe(
      '<p>One or more finding types that the finding provider assigned to the finding. Uses the format of <code>namespace/category/classifier</code> that classify a finding.</p> <p>Valid namespace values are: Software and Configuration Checks | TTPs | Effects | Unusual Behaviors | Sensitive Data Identifications</p>',
    ),
  ),
  'Sample?': type(BooleanFilterListSchema).and(
    type('unknown').describe(
      'Indicates whether or not sample findings are included in the filter results.',
    ),
  ),
  'ComplianceSecurityControlId?': type(StringFilterListSchema).and(
    type('unknown').describe(
      ' The unique identifier of a control across standards. Values for this field typically consist of an Amazon Web Service and a number, such as APIGateway.5. ',
    ),
  ),
  'ComplianceAssociatedStandardsId?': type(StringFilterListSchema).and(
    type('unknown').describe(
      ' The unique identifier of a standard in which a control is enabled. This field consists of the resource portion of the Amazon Resource Name (ARN) returned for a standard in the <a href="https://docs.aws.amazon.com/securityhub/1.0/APIReference/API_DescribeStandards.html">DescribeStandards</a> API response. ',
    ),
  ),
}).describe(
  '<p>A collection of attributes that are applied to all active Security Hub-aggregated findings and that result in a subset of findings that are included in this insight.</p> <p>You can filter by up to 10 finding attributes. For each attribute, you can provide up to 20 filter values.</p>',
)

export type AwsSecurityFindingFilters = typeof AwsSecurityFindingFiltersSchema.infer

export const InsightSchema = type({
  InsightArn: type(NonEmptyStringSchema).and(
    type('unknown').describe('The ARN of a Security Hub insight.'),
  ),
  Name: type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of a Security Hub insight.'),
  ),
  Filters: type(AwsSecurityFindingFiltersSchema).and(
    type('unknown').describe(
      'One or more attributes used to filter the findings included in the insight. The insight only includes findings that match the criteria defined in the filters.',
    ),
  ),
  GroupByAttribute: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      "The grouping attribute for the insight's findings. Indicates how to group the matching findings, and identifies the type of item that the insight applies to. For example, if an insight is grouped by resource identifier, then the insight produces a list of resource identifiers.",
    ),
  ),
}).describe('Contains information about a Security Hub insight.')

export type Insight = typeof InsightSchema.infer

export const InsightListSchema = type(InsightSchema).array()

export type InsightList = typeof InsightListSchema.infer

export const GetInsightsResponseSchema = type({
  Insights: type(InsightListSchema).and(
    type('unknown').describe('The insights returned by the operation.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The pagination token to use to request the next page of results.'),
  ),
})

export type GetInsightsResponse = typeof GetInsightsResponseSchema.infer

export const GetInvitationsCountResponseSchema = type({
  'InvitationsCount?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of all membership invitations sent to this Security Hub member account, not including the currently accepted invitation.',
    ),
  ),
})

export type GetInvitationsCountResponse = typeof GetInvitationsCountResponseSchema.infer

export const GetMasterAccountResponseSchema = type({
  'Master?': type(InvitationSchema).and(
    type('unknown').describe(
      'A list of details about the Security Hub administrator account for the current member account. ',
    ),
  ),
})

export type GetMasterAccountResponse = typeof GetMasterAccountResponseSchema.infer

export const MemberSchema = type({
  'AccountId?': type(AccountIdSchema).and(
    type('unknown').describe('The Amazon Web Services account ID of the member account.'),
  ),
  'Email?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The email address of the member account.'),
  ),
  'MasterId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>This is replaced by <code>AdministratorID</code>.</p> <p>The Amazon Web Services account ID of the Security Hub administrator account associated with this member account.</p>This field is deprecated, use AdministratorId instead.',
    ),
  ),
  'AdministratorId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account ID of the Security Hub administrator account associated with this member account.',
    ),
  ),
  'MemberStatus?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The status of the relationship between the member account and its administrator account. </p> <p>The status can have one of the following values:</p> <ul> <li> <p> <code>Created</code> - Indicates that the administrator account added the member account, but has not yet invited the member account.</p> </li> <li> <p> <code>Invited</code> - Indicates that the administrator account invited the member account. The member account has not yet responded to the invitation.</p> </li> <li> <p> <code>Enabled</code> - Indicates that the member account is currently active. For manually invited member accounts, indicates that the member account accepted the invitation.</p> </li> <li> <p> <code>Removed</code> - Indicates that the administrator account disassociated the member account.</p> </li> <li> <p> <code>Resigned</code> - Indicates that the member account disassociated themselves from the administrator account.</p> </li> <li> <p> <code>Deleted</code> - Indicates that the administrator account deleted the member account.</p> </li> <li> <p> <code>AccountSuspended</code> - Indicates that an organization account was suspended from Amazon Web Services at the same time that the administrator account tried to enable the organization account as a member account.</p> </li> </ul>',
    ),
  ),
  'InvitedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'A timestamp for the date and time when the invitation was sent to the member account.',
    ),
  ),
  'UpdatedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamp for the date and time when the member account was updated.',
    ),
  ),
}).describe('The details about a member account.')

export type Member = typeof MemberSchema.infer

export const MemberListSchema = type(MemberSchema).array()

export type MemberList = typeof MemberListSchema.infer

export const GetMembersResponseSchema = type({
  'Members?': type(MemberListSchema).and(
    type('unknown').describe('The list of details about the Security Hub member accounts.'),
  ),
  'UnprocessedAccounts?': type(ResultListSchema).and(
    type('unknown').describe(
      'The list of Amazon Web Services accounts that could not be processed. For each account, the list includes the account ID and the email address.',
    ),
  ),
})

export type GetMembersResponse = typeof GetMembersResponseSchema.infer

export const InviteMembersResponseSchema = type({
  'UnprocessedAccounts?': type(ResultListSchema).and(
    type('unknown').describe(
      'The list of Amazon Web Services accounts that could not be processed. For each account, the list includes the account ID and the email address.',
    ),
  ),
})

export type InviteMembersResponse = typeof InviteMembersResponseSchema.infer

export const ProductSubscriptionArnListSchema = type(NonEmptyStringSchema).array()

export type ProductSubscriptionArnList = typeof ProductSubscriptionArnListSchema.infer

export const ListEnabledProductsForImportResponseSchema = type({
  'ProductSubscriptions?': type(ProductSubscriptionArnListSchema).and(
    type('unknown').describe(
      'The list of ARNs for the resources that represent your subscriptions to products. ',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The pagination token to use to request the next page of results.'),
  ),
})

export type ListEnabledProductsForImportResponse =
  typeof ListEnabledProductsForImportResponseSchema.infer

export const FindingAggregatorSchema = type({
  'FindingAggregatorArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The ARN of the finding aggregator. You use the finding aggregator ARN to retrieve details for, update, and delete the finding aggregator.',
    ),
  ),
}).describe(
  'A finding aggregator. A finding aggregator contains the configuration for finding aggregation.',
)

export type FindingAggregator = typeof FindingAggregatorSchema.infer

export const FindingAggregatorListSchema = type(FindingAggregatorSchema).array()

export type FindingAggregatorList = typeof FindingAggregatorListSchema.infer

export const ListFindingAggregatorsResponseSchema = type({
  'FindingAggregators?': type(FindingAggregatorListSchema).and(
    type('unknown').describe(
      'The list of finding aggregators. This operation currently only returns a single result.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      '<p>If there are more results, this is the token to provide in the next call to <code>ListFindingAggregators</code>.</p> <p>This operation currently only returns a single result. </p>',
    ),
  ),
})

export type ListFindingAggregatorsResponse = typeof ListFindingAggregatorsResponseSchema.infer

export const InvitationListSchema = type(InvitationSchema).array()

export type InvitationList = typeof InvitationListSchema.infer

export const ListInvitationsResponseSchema = type({
  'Invitations?': type(InvitationListSchema).and(
    type('unknown').describe('The details of the invitations returned by the operation.'),
  ),
  'NextToken?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The pagination token to use to request the next page of results.'),
  ),
})

export type ListInvitationsResponse = typeof ListInvitationsResponseSchema.infer

export const ListMembersResponseSchema = type({
  'Members?': type(MemberListSchema).and(
    type('unknown').describe('Member details returned by the operation.'),
  ),
  'NextToken?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The pagination token to use to request the next page of results.'),
  ),
})

export type ListMembersResponse = typeof ListMembersResponseSchema.infer

export const AdminStatusSchema = type("'ENABLED' | 'DISABLE_IN_PROGRESS'")

export type AdminStatus = typeof AdminStatusSchema.infer

export const AdminAccountSchema = type({
  'AccountId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account identifier of the Security Hub administrator account.',
    ),
  ),
  'Status?': type(AdminStatusSchema).and(
    type('unknown').describe(
      'The current status of the Security Hub administrator account. Indicates whether the account is currently enabled as a Security Hub administrator.',
    ),
  ),
}).describe(
  'Represents a Security Hub administrator account designated by an organization management account.',
)

export type AdminAccount = typeof AdminAccountSchema.infer

export const AdminAccountsSchema = type(AdminAccountSchema).array()

export type AdminAccounts = typeof AdminAccountsSchema.infer

export const ListOrganizationAdminAccountsResponseSchema = type({
  'AdminAccounts?': type(AdminAccountsSchema).and(
    type('unknown').describe('The list of Security Hub administrator accounts.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The pagination token to use to request the next page of results.'),
  ),
})

export type ListOrganizationAdminAccountsResponse =
  typeof ListOrganizationAdminAccountsResponseSchema.infer

export const RegionAvailabilityStatusSchema = type("'AVAILABLE' | 'UNAVAILABLE'")

export type RegionAvailabilityStatus = typeof RegionAvailabilityStatusSchema.infer

export const SecurityControlDefinitionSchema = type({
  SecurityControlId: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      ' The unique identifier of a security control across standards. Values for this field typically consist of an Amazon Web Service name and a number (for example, APIGateway.3). This parameter differs from <code>SecurityControlArn</code>, which is a unique Amazon Resource Name (ARN) assigned to a control. The ARN references the security control ID (for example, arn:aws:securityhub:eu-central-1:123456789012:security-control/APIGateway.3). ',
    ),
  ),
  Title: type(NonEmptyStringSchema).and(
    type('unknown').describe(' The title of a security control. '),
  ),
  Description: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      " The description of a security control across standards. This typically summarizes how Security Hub evaluates the control and the conditions under which it produces a failed finding. This parameter doesn't reference a specific standard. ",
    ),
  ),
  RemediationUrl: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      ' A link to Security Hub documentation that explains how to remediate a failed finding for a security control. ',
    ),
  ),
  SeverityRating: type(SeverityRatingSchema).and(
    type('unknown').describe(
      ' The severity of a security control. For more information about how Security Hub determines control severity, see <a href="https://docs.aws.amazon.com/securityhub/latest/userguide/controls-findings-create-update.html#control-findings-severity">Assigning severity to control findings</a> in the <i>Security Hub User Guide</i>. ',
    ),
  ),
  CurrentRegionAvailability: type(RegionAvailabilityStatusSchema).and(
    type('unknown').describe(
      ' Specifies whether a security control is available in the current Amazon Web Services Region. ',
    ),
  ),
}).describe(
  ' Provides metadata for a security control, including its unique standard-agnostic identifier, title, description, severity, availability in Amazon Web Services Regions, and a link to remediation steps. ',
)

export type SecurityControlDefinition = typeof SecurityControlDefinitionSchema.infer

export const SecurityControlDefinitionsSchema = type(SecurityControlDefinitionSchema).array()

export type SecurityControlDefinitions = typeof SecurityControlDefinitionsSchema.infer

export const ListSecurityControlDefinitionsResponseSchema = type({
  SecurityControlDefinitions: type(SecurityControlDefinitionsSchema).and(
    type('unknown').describe(' An array of controls that apply to the specified standard. '),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      " A pagination parameter that's included in the response only if it was included in the request. ",
    ),
  ),
})

export type ListSecurityControlDefinitionsResponse =
  typeof ListSecurityControlDefinitionsResponseSchema.infer

export const StandardsControlAssociationSummarySchema = type({
  StandardsArn: type(NonEmptyStringSchema).and(
    type('unknown').describe(' The Amazon Resource Name (ARN) of a standard. '),
  ),
  SecurityControlId: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      " A unique standard-agnostic identifier for a control. Values for this field typically consist of an Amazon Web Service and a number, such as APIGateway.5. This field doesn't reference a specific standard. ",
    ),
  ),
  SecurityControlArn: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      " The ARN of a control, such as <code>arn:aws:securityhub:eu-central-1:123456789012:security-control/S3.1</code>. This parameter doesn't mention a specific standard. ",
    ),
  ),
  AssociationStatus: type(AssociationStatusSchema).and(
    type('unknown').describe(' The enablement status of a control in a specific standard. '),
  ),
  'RelatedRequirements?': type(RelatedRequirementsListSchema).and(
    type('unknown').describe(
      ' The requirement that underlies this control in the compliance framework related to the standard. ',
    ),
  ),
  'UpdatedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      " The last time that a control's enablement status in a specified standard was updated. ",
    ),
  ),
  'UpdatedReason?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      " The reason for updating the control's enablement status in a specified standard. ",
    ),
  ),
  'StandardsControlTitle?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' The title of a control. '),
  ),
  'StandardsControlDescription?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      ' The description of a control. This typically summarizes how Security Hub evaluates the control and the conditions under which it produces a failed finding. The parameter may reference a specific standard. ',
    ),
  ),
}).describe(
  ' An array that provides the enablement status and other details for each control that applies to each enabled standard. ',
)

export type StandardsControlAssociationSummary =
  typeof StandardsControlAssociationSummarySchema.infer

export const StandardsControlAssociationSummariesSchema = type(
  StandardsControlAssociationSummarySchema,
).array()

export type StandardsControlAssociationSummaries =
  typeof StandardsControlAssociationSummariesSchema.infer

export const ListStandardsControlAssociationsResponseSchema = type({
  StandardsControlAssociationSummaries: type(StandardsControlAssociationSummariesSchema).and(
    type('unknown').describe(
      ' An array that provides the enablement status and other details for each security control that applies to each enabled standard. ',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      " A pagination parameter that's included in the response only if it was included in the request. ",
    ),
  ),
})

export type ListStandardsControlAssociationsResponse =
  typeof ListStandardsControlAssociationsResponseSchema.infer

export const TagMapSchema = type({ '[string]': TagValueSchema })

export type TagMap = typeof TagMapSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'Tags?': type(TagMapSchema).and(type('unknown').describe('The tags associated with a resource.')),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeySchema = type('string')
  .and(/^(?!aws:)[a-zA-Z+-=._:\/]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const UpdateActionTargetResponseSchema = type({})

export type UpdateActionTargetResponse = typeof UpdateActionTargetResponseSchema.infer

export const UpdateFindingAggregatorResponseSchema = type({
  'FindingAggregatorArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ARN of the finding aggregator.'),
  ),
  'FindingAggregationRegion?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The aggregation Region.'),
  ),
  'RegionLinkingMode?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'Indicates whether to link all Regions, all Regions except for a list of excluded Regions, or a list of included Regions.',
    ),
  ),
  'Regions?': type(StringListSchema).and(
    type('unknown').describe('The list of excluded Regions or included Regions.'),
  ),
})

export type UpdateFindingAggregatorResponse = typeof UpdateFindingAggregatorResponseSchema.infer

export const UpdateFindingsResponseSchema = type({})

export type UpdateFindingsResponse = typeof UpdateFindingsResponseSchema.infer

export const UpdateInsightResponseSchema = type({})

export type UpdateInsightResponse = typeof UpdateInsightResponseSchema.infer

export const UpdateOrganizationConfigurationResponseSchema = type({})

export type UpdateOrganizationConfigurationResponse =
  typeof UpdateOrganizationConfigurationResponseSchema.infer

export const UpdateSecurityHubConfigurationResponseSchema = type({})

export type UpdateSecurityHubConfigurationResponse =
  typeof UpdateSecurityHubConfigurationResponseSchema.infer

export const UpdateStandardsControlResponseSchema = type({})

export type UpdateStandardsControlResponse = typeof UpdateStandardsControlResponseSchema.infer

export const AcceptAdministratorInvitationRequestSchema = type({
  AdministratorId: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The account ID of the Security Hub administrator account that sent the invitation.',
    ),
  ),
  InvitationId: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The identifier of the invitation sent from the Security Hub administrator account.',
    ),
  ),
})

export type AcceptAdministratorInvitationRequest =
  typeof AcceptAdministratorInvitationRequestSchema.infer

export const AcceptInvitationRequestSchema = type({
  MasterId: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The account ID of the Security Hub administrator account that sent the invitation.',
    ),
  ),
  InvitationId: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The identifier of the invitation sent from the Security Hub administrator account.',
    ),
  ),
})

export type AcceptInvitationRequest = typeof AcceptInvitationRequestSchema.infer

export const AccountDetailsListSchema = type(AccountDetailsSchema).array()

export type AccountDetailsList = typeof AccountDetailsListSchema.infer

export const AccountIdListSchema = type(NonEmptyStringSchema).array()

export type AccountIdList = typeof AccountIdListSchema.infer

export const AdminsMaxResultsSchema = type('number.integer >= 1 & number.integer <= 10')

export type AdminsMaxResults = typeof AdminsMaxResultsSchema.infer

export const ArnListSchema = type(NonEmptyStringSchema).array()

export type ArnList = typeof ArnListSchema.infer

export const StandardsSubscriptionArnsSchema = type(type(NonEmptyStringSchema).array()).and(
  type('1 <= unknown[] <= 25'),
)

export type StandardsSubscriptionArns = typeof StandardsSubscriptionArnsSchema.infer

export const BatchDisableStandardsRequestSchema = type({
  StandardsSubscriptionArns: type(StandardsSubscriptionArnsSchema).and(
    type('unknown').describe('The ARNs of the standards subscriptions to disable.'),
  ),
})

export type BatchDisableStandardsRequest = typeof BatchDisableStandardsRequestSchema.infer

export const StandardsSubscriptionRequestsSchema = type(
  type(StandardsSubscriptionRequestSchema).array(),
).and(type('1 <= unknown[] <= 25'))

export type StandardsSubscriptionRequests = typeof StandardsSubscriptionRequestsSchema.infer

export const BatchEnableStandardsRequestSchema = type({
  StandardsSubscriptionRequests: type(StandardsSubscriptionRequestsSchema).and(
    type('unknown').describe('The list of standards checks to enable.'),
  ),
})

export type BatchEnableStandardsRequest = typeof BatchEnableStandardsRequestSchema.infer

export const BatchGetSecurityControlsRequestSchema = type({
  SecurityControlIds: type(StringListSchema).and(
    type('unknown').describe(
      ' A list of security controls (identified with <code>SecurityControlId</code>, <code>SecurityControlArn</code>, or a mix of both parameters). The security control ID or Amazon Resource Name (ARN) is the same across standards. ',
    ),
  ),
})

export type BatchGetSecurityControlsRequest = typeof BatchGetSecurityControlsRequestSchema.infer

export const StandardsControlAssociationIdsSchema = type(
  StandardsControlAssociationIdSchema,
).array()

export type StandardsControlAssociationIds = typeof StandardsControlAssociationIdsSchema.infer

export const BatchGetStandardsControlAssociationsRequestSchema = type({
  StandardsControlAssociationIds: type(StandardsControlAssociationIdsSchema).and(
    type('unknown').describe(
      ' An array with one or more objects that includes a security control (identified with <code>SecurityControlId</code>, <code>SecurityControlArn</code>, or a mix of both parameters) and the Amazon Resource Name (ARN) of a standard. This field is used to query the enablement status of a control in a specified standard. The security control ID or ARN is the same across standards. ',
    ),
  ),
})

export type BatchGetStandardsControlAssociationsRequest =
  typeof BatchGetStandardsControlAssociationsRequestSchema.infer

export const BatchImportFindingsRequestFindingListSchema = type(
  type(AwsSecurityFindingSchema).array(),
).and(type('1 <= unknown[] <= 100'))

export type BatchImportFindingsRequestFindingList =
  typeof BatchImportFindingsRequestFindingListSchema.infer

export const BatchImportFindingsRequestSchema = type({
  Findings: type(BatchImportFindingsRequestFindingListSchema).and(
    type('unknown').describe(
      'A list of findings to import. To successfully import a finding, it must follow the <a href="https://docs.aws.amazon.com/securityhub/latest/userguide/securityhub-findings-format.html">Amazon Web Services Security Finding Format</a>. Maximum of 100 findings per request.',
    ),
  ),
})

export type BatchImportFindingsRequest = typeof BatchImportFindingsRequestSchema.infer

export const NoteUpdateSchema = type({
  Text: type(NonEmptyStringSchema).and(type('unknown').describe('The updated note text.')),
  UpdatedBy: type(NonEmptyStringSchema).and(
    type('unknown').describe('The principal that updated the note.'),
  ),
}).describe('The updated note.')

export type NoteUpdate = typeof NoteUpdateSchema.infer

export const SeverityUpdateSchema = type({
  'Normalized?': type(RatioScaleSchema).and(
    type('unknown').describe(
      '<p>The normalized severity for the finding. This attribute is to be deprecated in favor of <code>Label</code>.</p> <p>If you provide <code>Normalized</code> and do not provide <code>Label</code>, <code>Label</code> is set automatically as follows.</p> <ul> <li> <p>0 - <code>INFORMATIONAL</code> </p> </li> <li> <p>1–39 - <code>LOW</code> </p> </li> <li> <p>40–69 - <code>MEDIUM</code> </p> </li> <li> <p>70–89 - <code>HIGH</code> </p> </li> <li> <p>90–100 - <code>CRITICAL</code> </p> </li> </ul>',
    ),
  ),
  'Product?': type(DoubleSchema).and(
    type('unknown').describe(
      'The native severity as defined by the Amazon Web Services service or integrated partner product that generated the finding.',
    ),
  ),
  'Label?': type(SeverityLabelSchema).and(
    type('unknown').describe(
      '<p>The severity value of the finding. The allowed values are the following.</p> <ul> <li> <p> <code>INFORMATIONAL</code> - No issue was found.</p> </li> <li> <p> <code>LOW</code> - The issue does not require action on its own.</p> </li> <li> <p> <code>MEDIUM</code> - The issue must be addressed but not urgently.</p> </li> <li> <p> <code>HIGH</code> - The issue must be addressed as a priority.</p> </li> <li> <p> <code>CRITICAL</code> - The issue must be remediated immediately to avoid it escalating.</p> </li> </ul>',
    ),
  ),
}).describe('Updates to the severity information for a finding.')

export type SeverityUpdate = typeof SeverityUpdateSchema.infer

export const WorkflowUpdateSchema = type({
  'Status?': type(WorkflowStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the investigation into the finding. The workflow status is specific to an individual finding. It does not affect the generation of new findings. For example, setting the workflow status to <code>SUPPRESSED</code> or <code>RESOLVED</code> does not prevent a new finding for the same issue.</p> <p>The allowed values are the following.</p> <ul> <li> <p> <code>NEW</code> - The initial state of a finding, before it is reviewed.</p> <p>Security Hub also resets <code>WorkFlowStatus</code> from <code>NOTIFIED</code> or <code>RESOLVED</code> to <code>NEW</code> in the following cases:</p> <ul> <li> <p>The record state changes from <code>ARCHIVED</code> to <code>ACTIVE</code>.</p> </li> <li> <p>The compliance status changes from <code>PASSED</code> to either <code>WARNING</code>, <code>FAILED</code>, or <code>NOT_AVAILABLE</code>.</p> </li> </ul> </li> <li> <p> <code>NOTIFIED</code> - Indicates that you notified the resource owner about the security issue. Used when the initial reviewer is not the resource owner, and needs intervention from the resource owner.</p> </li> <li> <p> <code>RESOLVED</code> - The finding was reviewed and remediated and is now considered resolved.</p> </li> <li> <p> <code>SUPPRESSED</code> - Indicates that you reviewed the finding and do not believe that any action is needed. The finding is no longer updated.</p> </li> </ul>',
    ),
  ),
}).describe('Used to update information about the investigation into the finding.')

export type WorkflowUpdate = typeof WorkflowUpdateSchema.infer

export const BatchUpdateFindingsRequestSchema = type({
  FindingIdentifiers: type(AwsSecurityFindingIdentifierListSchema).and(
    type('unknown').describe(
      '<p>The list of findings to update. <code>BatchUpdateFindings</code> can be used to update up to 100 findings at a time.</p> <p>For each finding, the list provides the finding identifier and the ARN of the finding provider.</p>',
    ),
  ),
  'Note?': NoteUpdateSchema,
  'Severity?': type(SeverityUpdateSchema).and(
    type('unknown').describe('Used to update the finding severity.'),
  ),
  'VerificationState?': type(VerificationStateSchema).and(
    type('unknown').describe(
      "<p>Indicates the veracity of a finding.</p> <p>The available values for <code>VerificationState</code> are as follows.</p> <ul> <li> <p> <code>UNKNOWN</code> – The default disposition of a security finding</p> </li> <li> <p> <code>TRUE_POSITIVE</code> – The security finding is confirmed</p> </li> <li> <p> <code>FALSE_POSITIVE</code> – The security finding was determined to be a false alarm</p> </li> <li> <p> <code>BENIGN_POSITIVE</code> – A special case of <code>TRUE_POSITIVE</code> where the finding doesn't pose any threat, is expected, or both</p> </li> </ul>",
    ),
  ),
  'Confidence?': type(RatioScaleSchema).and(
    type('unknown').describe(
      '<p>The updated value for the finding confidence. Confidence is defined as the likelihood that a finding accurately identifies the behavior or issue that it was intended to identify.</p> <p>Confidence is scored on a 0-100 basis using a ratio scale, where 0 means zero percent confidence and 100 means 100 percent confidence.</p>',
    ),
  ),
  'Criticality?': type(RatioScaleSchema).and(
    type('unknown').describe(
      '<p>The updated value for the level of importance assigned to the resources associated with the findings.</p> <p>A score of 0 means that the underlying resources have no criticality, and a score of 100 is reserved for the most critical resources. </p>',
    ),
  ),
  'Types?': type(TypeListSchema).and(
    type('unknown').describe(
      '<p>One or more finding types in the format of namespace/category/classifier that classify a finding.</p> <p>Valid namespace values are as follows.</p> <ul> <li> <p>Software and Configuration Checks</p> </li> <li> <p>TTPs</p> </li> <li> <p>Effects</p> </li> <li> <p>Unusual Behaviors</p> </li> <li> <p>Sensitive Data Identifications </p> </li> </ul>',
    ),
  ),
  'UserDefinedFields?': type(FieldMapSchema).and(
    type('unknown').describe(
      'A list of name/value string pairs associated with the finding. These are custom, user-defined fields added to a finding.',
    ),
  ),
  'Workflow?': type(WorkflowUpdateSchema).and(
    type('unknown').describe(
      '<p>Used to update the workflow status of a finding.</p> <p>The workflow status indicates the progress of the investigation into the finding. </p>',
    ),
  ),
  'RelatedFindings?': type(RelatedFindingListSchema).and(
    type('unknown').describe('A list of findings that are related to the updated findings.'),
  ),
})

export type BatchUpdateFindingsRequest = typeof BatchUpdateFindingsRequestSchema.infer

export const StandardsControlAssociationUpdatesSchema = type(
  StandardsControlAssociationUpdateSchema,
).array()

export type StandardsControlAssociationUpdates =
  typeof StandardsControlAssociationUpdatesSchema.infer

export const BatchUpdateStandardsControlAssociationsRequestSchema = type({
  StandardsControlAssociationUpdates: type(StandardsControlAssociationUpdatesSchema).and(
    type('unknown').describe(
      ' Updates the enablement status of a security control in a specified standard. ',
    ),
  ),
})

export type BatchUpdateStandardsControlAssociationsRequest =
  typeof BatchUpdateStandardsControlAssociationsRequestSchema.infer

export const CreateActionTargetRequestSchema = type({
  Name: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The name of the custom action target. Can contain up to 20 characters.',
    ),
  ),
  Description: type(NonEmptyStringSchema).and(
    type('unknown').describe('The description for the custom action target.'),
  ),
  Id: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The ID for the custom action target. Can contain up to 20 alphanumeric characters.',
    ),
  ),
})

export type CreateActionTargetRequest = typeof CreateActionTargetRequestSchema.infer

export const CreateFindingAggregatorRequestSchema = type({
  RegionLinkingMode: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>Indicates whether to aggregate findings from all of the available Regions in the current partition. Also determines whether to automatically aggregate findings from new Regions as Security Hub supports them and you opt into them.</p> <p>The selected option also determines how to use the Regions provided in the Regions list.</p> <p>The options are as follows:</p> <ul> <li> <p> <code>ALL_REGIONS</code> - Indicates to aggregate findings from all of the Regions where Security Hub is enabled. When you choose this option, Security Hub also automatically aggregates findings from new Regions as Security Hub supports them and you opt into them. </p> </li> <li> <p> <code>ALL_REGIONS_EXCEPT_SPECIFIED</code> - Indicates to aggregate findings from all of the Regions where Security Hub is enabled, except for the Regions listed in the <code>Regions</code> parameter. When you choose this option, Security Hub also automatically aggregates findings from new Regions as Security Hub supports them and you opt into them. </p> </li> <li> <p> <code>SPECIFIED_REGIONS</code> - Indicates to aggregate findings only from the Regions listed in the <code>Regions</code> parameter. Security Hub does not automatically aggregate findings from new Regions. </p> </li> </ul>',
    ),
  ),
  'Regions?': type(StringListSchema).and(
    type('unknown').describe(
      '<p>If <code>RegionLinkingMode</code> is <code>ALL_REGIONS_EXCEPT_SPECIFIED</code>, then this is a space-separated list of Regions that do not aggregate findings to the aggregation Region.</p> <p>If <code>RegionLinkingMode</code> is <code>SPECIFIED_REGIONS</code>, then this is a space-separated list of Regions that do aggregate findings to the aggregation Region. </p>',
    ),
  ),
})

export type CreateFindingAggregatorRequest = typeof CreateFindingAggregatorRequestSchema.infer

export const CreateInsightRequestSchema = type({
  Name: type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the custom insight to create.'),
  ),
  Filters: type(AwsSecurityFindingFiltersSchema).and(
    type('unknown').describe(
      'One or more attributes used to filter the findings included in the insight. The insight only includes findings that match the criteria defined in the filters.',
    ),
  ),
  GroupByAttribute: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The attribute used to group the findings for the insight. The grouping attribute identifies the type of item that the insight applies to. For example, if an insight is grouped by resource identifier, then the insight produces a list of resource identifiers.',
    ),
  ),
})

export type CreateInsightRequest = typeof CreateInsightRequestSchema.infer

export const CreateMembersRequestSchema = type({
  AccountDetails: type(AccountDetailsListSchema).and(
    type('unknown').describe(
      'The list of accounts to associate with the Security Hub administrator account. For each account, the list includes the account ID and optionally the email address.',
    ),
  ),
})

export type CreateMembersRequest = typeof CreateMembersRequestSchema.infer

export const CrossAccountMaxResultsSchema = type('number.integer >= 1 & number.integer <= 50')

export type CrossAccountMaxResults = typeof CrossAccountMaxResultsSchema.infer

export const DeclineInvitationsRequestSchema = type({
  AccountIds: type(AccountIdListSchema).and(
    type('unknown').describe(
      'The list of prospective member account IDs for which to decline an invitation.',
    ),
  ),
})

export type DeclineInvitationsRequest = typeof DeclineInvitationsRequestSchema.infer

export const DeleteActionTargetRequestSchema = type({})

export type DeleteActionTargetRequest = typeof DeleteActionTargetRequestSchema.infer

export const DeleteFindingAggregatorRequestSchema = type({})

export type DeleteFindingAggregatorRequest = typeof DeleteFindingAggregatorRequestSchema.infer

export const DeleteInsightRequestSchema = type({})

export type DeleteInsightRequest = typeof DeleteInsightRequestSchema.infer

export const DeleteInvitationsRequestSchema = type({
  AccountIds: type(AccountIdListSchema).and(
    type('unknown').describe(
      'The list of member account IDs that received the invitations you want to delete.',
    ),
  ),
})

export type DeleteInvitationsRequest = typeof DeleteInvitationsRequestSchema.infer

export const DeleteMembersRequestSchema = type({
  AccountIds: type(AccountIdListSchema).and(
    type('unknown').describe('The list of account IDs for the member accounts to delete.'),
  ),
})

export type DeleteMembersRequest = typeof DeleteMembersRequestSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 100')

export type MaxResults = typeof MaxResultsSchema.infer

export const DescribeActionTargetsRequestSchema = type({
  'ActionTargetArns?': type(ArnListSchema).and(
    type('unknown').describe(
      'A list of custom action target ARNs for the custom action targets to retrieve.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      '<p>The token that is required for pagination. On your first call to the <code>DescribeActionTargets</code> operation, set the value of this parameter to <code>NULL</code>.</p> <p>For subsequent calls to the operation, to continue listing data, set the value of this parameter to the value returned from the previous response.</p>',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to return.'),
  ),
})

export type DescribeActionTargetsRequest = typeof DescribeActionTargetsRequestSchema.infer

export const DescribeHubRequestSchema = type({})

export type DescribeHubRequest = typeof DescribeHubRequestSchema.infer

export const DescribeOrganizationConfigurationRequestSchema = type({})

export type DescribeOrganizationConfigurationRequest =
  typeof DescribeOrganizationConfigurationRequestSchema.infer

export const DescribeProductsRequestSchema = type({})

export type DescribeProductsRequest = typeof DescribeProductsRequestSchema.infer

export const DescribeStandardsControlsRequestSchema = type({})

export type DescribeStandardsControlsRequest = typeof DescribeStandardsControlsRequestSchema.infer

export const DescribeStandardsRequestSchema = type({})

export type DescribeStandardsRequest = typeof DescribeStandardsRequestSchema.infer

export const DisableImportFindingsForProductRequestSchema = type({})

export type DisableImportFindingsForProductRequest =
  typeof DisableImportFindingsForProductRequestSchema.infer

export const DisableOrganizationAdminAccountRequestSchema = type({
  AdminAccountId: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account identifier of the Security Hub administrator account.',
    ),
  ),
})

export type DisableOrganizationAdminAccountRequest =
  typeof DisableOrganizationAdminAccountRequestSchema.infer

export const DisableSecurityHubRequestSchema = type({})

export type DisableSecurityHubRequest = typeof DisableSecurityHubRequestSchema.infer

export const DisassociateFromAdministratorAccountRequestSchema = type({})

export type DisassociateFromAdministratorAccountRequest =
  typeof DisassociateFromAdministratorAccountRequestSchema.infer

export const DisassociateFromMasterAccountRequestSchema = type({})

export type DisassociateFromMasterAccountRequest =
  typeof DisassociateFromMasterAccountRequestSchema.infer

export const DisassociateMembersRequestSchema = type({
  AccountIds: type(AccountIdListSchema).and(
    type('unknown').describe(
      'The account IDs of the member accounts to disassociate from the administrator account.',
    ),
  ),
})

export type DisassociateMembersRequest = typeof DisassociateMembersRequestSchema.infer

export const EnableImportFindingsForProductRequestSchema = type({
  ProductArn: type(NonEmptyStringSchema).and(
    type('unknown').describe('The ARN of the product to enable the integration for.'),
  ),
})

export type EnableImportFindingsForProductRequest =
  typeof EnableImportFindingsForProductRequestSchema.infer

export const EnableOrganizationAdminAccountRequestSchema = type({
  AdminAccountId: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account identifier of the account to designate as the Security Hub administrator account.',
    ),
  ),
})

export type EnableOrganizationAdminAccountRequest =
  typeof EnableOrganizationAdminAccountRequestSchema.infer

export const EnableSecurityHubRequestSchema = type({
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe('The tags to add to the hub resource when you enable Security Hub.'),
  ),
  'EnableDefaultStandards?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether to enable the security standards that Security Hub has designated as automatically enabled. If you do not provide a value for <code>EnableDefaultStandards</code>, it is set to <code>true</code>. To not enable the automatically enabled standards, set <code>EnableDefaultStandards</code> to <code>false</code>.',
    ),
  ),
  'ControlFindingGenerator?': type(ControlFindingGeneratorSchema).and(
    type('unknown').describe(
      "<p>This field, used when enabling Security Hub, specifies whether the calling account has consolidated control findings turned on. If the value for this field is set to <code>SECURITY_CONTROL</code>, Security Hub generates a single finding for a control check even when the check applies to multiple enabled standards.</p> <p>If the value for this field is set to <code>STANDARD_CONTROL</code>, Security Hub generates separate findings for a control check when the check applies to multiple enabled standards.</p> <p>The value for this field in a member account matches the value in the administrator account. For accounts that aren't part of an organization, the default value of this field is <code>SECURITY_CONTROL</code> if you enabled Security Hub on or after February 23, 2023.</p>",
    ),
  ),
})

export type EnableSecurityHubRequest = typeof EnableSecurityHubRequestSchema.infer

export const GetAdministratorAccountRequestSchema = type({})

export type GetAdministratorAccountRequest = typeof GetAdministratorAccountRequestSchema.infer

export const GetEnabledStandardsRequestSchema = type({
  'StandardsSubscriptionArns?': type(StandardsSubscriptionArnsSchema).and(
    type('unknown').describe(
      'The list of the standards subscription ARNs for the standards to retrieve.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      '<p>The token that is required for pagination. On your first call to the <code>GetEnabledStandards</code> operation, set the value of this parameter to <code>NULL</code>.</p> <p>For subsequent calls to the operation, to continue listing data, set the value of this parameter to the value returned from the previous response.</p>',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to return in the response.'),
  ),
})

export type GetEnabledStandardsRequest = typeof GetEnabledStandardsRequestSchema.infer

export const GetFindingAggregatorRequestSchema = type({})

export type GetFindingAggregatorRequest = typeof GetFindingAggregatorRequestSchema.infer

export const SortCriteriaSchema = type(SortCriterionSchema).array()

export type SortCriteria = typeof SortCriteriaSchema.infer

export const GetFindingsRequestSchema = type({
  'Filters?': type(AwsSecurityFindingFiltersSchema).and(
    type('unknown').describe(
      '<p>The finding attributes used to define a condition to filter the returned findings.</p> <p>You can filter by up to 10 finding attributes. For each attribute, you can provide up to 20 filter values.</p> <p>Note that in the available filter fields, <code>WorkflowState</code> is deprecated. To search for a finding based on its workflow status, use <code>WorkflowStatus</code>.</p>',
    ),
  ),
  'SortCriteria?': type(SortCriteriaSchema).and(
    type('unknown').describe('The finding attributes used to sort the list of returned findings.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      '<p>The token that is required for pagination. On your first call to the <code>GetFindings</code> operation, set the value of this parameter to <code>NULL</code>.</p> <p>For subsequent calls to the operation, to continue listing data, set the value of this parameter to the value returned from the previous response.</p>',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of findings to return.'),
  ),
})

export type GetFindingsRequest = typeof GetFindingsRequestSchema.infer

export const GetInsightResultsRequestSchema = type({})

export type GetInsightResultsRequest = typeof GetInsightResultsRequestSchema.infer

export const GetInsightsRequestSchema = type({
  'InsightArns?': type(ArnListSchema).and(
    type('unknown').describe(
      'The ARNs of the insights to describe. If you do not provide any insight ARNs, then <code>GetInsights</code> returns all of your custom insights. It does not return any managed insights.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      '<p>The token that is required for pagination. On your first call to the <code>GetInsights</code> operation, set the value of this parameter to <code>NULL</code>.</p> <p>For subsequent calls to the operation, to continue listing data, set the value of this parameter to the value returned from the previous response.</p>',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of items to return in the response.'),
  ),
})

export type GetInsightsRequest = typeof GetInsightsRequestSchema.infer

export const GetInvitationsCountRequestSchema = type({})

export type GetInvitationsCountRequest = typeof GetInvitationsCountRequestSchema.infer

export const GetMasterAccountRequestSchema = type({})

export type GetMasterAccountRequest = typeof GetMasterAccountRequestSchema.infer

export const GetMembersRequestSchema = type({
  AccountIds: type(AccountIdListSchema).and(
    type('unknown').describe(
      'The list of account IDs for the Security Hub member accounts to return the details for. ',
    ),
  ),
})

export type GetMembersRequest = typeof GetMembersRequestSchema.infer

export const InviteMembersRequestSchema = type({
  AccountIds: type(AccountIdListSchema).and(
    type('unknown').describe(
      'The list of account IDs of the Amazon Web Services accounts to invite to Security Hub as members. ',
    ),
  ),
})

export type InviteMembersRequest = typeof InviteMembersRequestSchema.infer

export const ListEnabledProductsForImportRequestSchema = type({})

export type ListEnabledProductsForImportRequest =
  typeof ListEnabledProductsForImportRequestSchema.infer

export const ListFindingAggregatorsRequestSchema = type({})

export type ListFindingAggregatorsRequest = typeof ListFindingAggregatorsRequestSchema.infer

export const ListInvitationsRequestSchema = type({})

export type ListInvitationsRequest = typeof ListInvitationsRequestSchema.infer

export const ListMembersRequestSchema = type({})

export type ListMembersRequest = typeof ListMembersRequestSchema.infer

export const ListOrganizationAdminAccountsRequestSchema = type({})

export type ListOrganizationAdminAccountsRequest =
  typeof ListOrganizationAdminAccountsRequestSchema.infer

export const ListSecurityControlDefinitionsRequestSchema = type({})

export type ListSecurityControlDefinitionsRequest =
  typeof ListSecurityControlDefinitionsRequestSchema.infer

export const ListStandardsControlAssociationsRequestSchema = type({})

export type ListStandardsControlAssociationsRequest =
  typeof ListStandardsControlAssociationsRequestSchema.infer

export const ResourceArnSchema = type('string').and(/^arn:aws:securityhub:.*/)

export type ResourceArn = typeof ResourceArnSchema.infer

export const ListTagsForResourceRequestSchema = type({})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('1 <= unknown[] <= 50'))

export type TagKeyList = typeof TagKeyListSchema.infer

export const TagResourceRequestSchema = type({
  Tags: type(TagMapSchema).and(
    type('unknown').describe(
      'The tags to add to the resource. You can add up to 50 tags at a time. The tag keys can be no longer than 128 characters. The tag values can be no longer than 256 characters.',
    ),
  ),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceRequestSchema = type({})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateActionTargetRequestSchema = type({
  'Name?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The updated name of the custom action target.'),
  ),
  'Description?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The updated description for the custom action target.'),
  ),
})

export type UpdateActionTargetRequest = typeof UpdateActionTargetRequestSchema.infer

export const UpdateFindingAggregatorRequestSchema = type({
  FindingAggregatorArn: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The ARN of the finding aggregator. To obtain the ARN, use <code>ListFindingAggregators</code>.',
    ),
  ),
  RegionLinkingMode: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>Indicates whether to aggregate findings from all of the available Regions in the current partition. Also determines whether to automatically aggregate findings from new Regions as Security Hub supports them and you opt into them.</p> <p>The selected option also determines how to use the Regions provided in the Regions list.</p> <p>The options are as follows:</p> <ul> <li> <p> <code>ALL_REGIONS</code> - Indicates to aggregate findings from all of the Regions where Security Hub is enabled. When you choose this option, Security Hub also automatically aggregates findings from new Regions as Security Hub supports them and you opt into them. </p> </li> <li> <p> <code>ALL_REGIONS_EXCEPT_SPECIFIED</code> - Indicates to aggregate findings from all of the Regions where Security Hub is enabled, except for the Regions listed in the <code>Regions</code> parameter. When you choose this option, Security Hub also automatically aggregates findings from new Regions as Security Hub supports them and you opt into them. </p> </li> <li> <p> <code>SPECIFIED_REGIONS</code> - Indicates to aggregate findings only from the Regions listed in the <code>Regions</code> parameter. Security Hub does not automatically aggregate findings from new Regions. </p> </li> </ul>',
    ),
  ),
  'Regions?': type(StringListSchema).and(
    type('unknown').describe(
      '<p>If <code>RegionLinkingMode</code> is <code>ALL_REGIONS_EXCEPT_SPECIFIED</code>, then this is a space-separated list of Regions that do not aggregate findings to the aggregation Region.</p> <p>If <code>RegionLinkingMode</code> is <code>SPECIFIED_REGIONS</code>, then this is a space-separated list of Regions that do aggregate findings to the aggregation Region.</p>',
    ),
  ),
})

export type UpdateFindingAggregatorRequest = typeof UpdateFindingAggregatorRequestSchema.infer

export const UpdateFindingsRequestSchema = type({
  Filters: type(AwsSecurityFindingFiltersSchema).and(
    type('unknown').describe(
      'A collection of attributes that specify which findings you want to update.',
    ),
  ),
  'Note?': type(NoteUpdateSchema).and(
    type('unknown').describe('The updated note for the finding.'),
  ),
  'RecordState?': type(RecordStateSchema).and(
    type('unknown').describe('The updated record state for the finding.'),
  ),
})

export type UpdateFindingsRequest = typeof UpdateFindingsRequestSchema.infer

export const UpdateInsightRequestSchema = type({
  'Name?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The updated name for the insight.'),
  ),
  'Filters?': type(AwsSecurityFindingFiltersSchema).and(
    type('unknown').describe('The updated filters that define this insight.'),
  ),
  'GroupByAttribute?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The updated <code>GroupBy</code> attribute that defines this insight.',
    ),
  ),
})

export type UpdateInsightRequest = typeof UpdateInsightRequestSchema.infer

export const UpdateOrganizationConfigurationRequestSchema = type({
  AutoEnable: type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Whether to automatically enable Security Hub for new accounts in the organization.</p> <p>By default, this is <code>false</code>, and new accounts are not added automatically.</p> <p>To automatically enable Security Hub for new accounts, set this to <code>true</code>.</p>',
    ),
  ),
  'AutoEnableStandards?': type(AutoEnableStandardsSchema).and(
    type('unknown').describe(
      '<p>Whether to automatically enable Security Hub <a href="https://docs.aws.amazon.com/securityhub/latest/userguide/securityhub-standards-enable-disable.html">default standards</a> for new member accounts in the organization.</p> <p>By default, this parameter is equal to <code>DEFAULT</code>, and new member accounts are automatically enabled with default Security Hub standards.</p> <p>To opt out of enabling default standards for new member accounts, set this parameter equal to <code>NONE</code>.</p>',
    ),
  ),
})

export type UpdateOrganizationConfigurationRequest =
  typeof UpdateOrganizationConfigurationRequestSchema.infer

export const UpdateSecurityHubConfigurationRequestSchema = type({
  'AutoEnableControls?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Whether to automatically enable new controls when they are added to standards that are enabled.</p> <p>By default, this is set to <code>true</code>, and new controls are enabled automatically. To not automatically enable new controls, set this to <code>false</code>. </p>',
    ),
  ),
  'ControlFindingGenerator?': type(ControlFindingGeneratorSchema).and(
    type('unknown').describe(
      '<p>Updates whether the calling account has consolidated control findings turned on. If the value for this field is set to <code>SECURITY_CONTROL</code>, Security Hub generates a single finding for a control check even when the check applies to multiple enabled standards.</p> <p>If the value for this field is set to <code>STANDARD_CONTROL</code>, Security Hub generates separate findings for a control check when the check applies to multiple enabled standards.</p> <p>For accounts that are part of an organization, this value can only be updated in the administrator account.</p>',
    ),
  ),
})

export type UpdateSecurityHubConfigurationRequest =
  typeof UpdateSecurityHubConfigurationRequestSchema.infer

export const UpdateStandardsControlRequestSchema = type({
  'ControlStatus?': type(ControlStatusSchema).and(
    type('unknown').describe('The updated status of the security standard control.'),
  ),
  'DisabledReason?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'A description of the reason why you are disabling a security standard control. If you are disabling a control, then this is required.',
    ),
  ),
})

export type UpdateStandardsControlRequest = typeof UpdateStandardsControlRequestSchema.infer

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

export const getAdministratorHandler = defineHandler({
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
  response: { '~standard': GetAdministratorAccountResponseSchema['~standard'] },
})

export const postAdministratorHandler = defineHandler({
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
      AdministratorId: type('string')
        .and(/.*\S.*/)
        .describe(
          'The account ID of the Security Hub administrator account that sent the invitation.',
        ),
      InvitationId: type('string')
        .and(/.*\S.*/)
        .describe(
          'The identifier of the invitation sent from the Security Hub administrator account.',
        ),
    })['~standard'],
  },
  response: { '~standard': AcceptAdministratorInvitationResponseSchema['~standard'] },
})

export const postAdministratorDisassociateHandler = defineHandler({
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
  response: { '~standard': DisassociateFromAdministratorAccountResponseSchema['~standard'] },
})

export const getMasterHandler = defineHandler({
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
  response: { '~standard': GetMasterAccountResponseSchema['~standard'] },
})

export const postMasterHandler = defineHandler({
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
      MasterId: type('string')
        .and(/.*\S.*/)
        .describe(
          'The account ID of the Security Hub administrator account that sent the invitation.',
        ),
      InvitationId: type('string')
        .and(/.*\S.*/)
        .describe(
          'The identifier of the invitation sent from the Security Hub administrator account.',
        ),
    })['~standard'],
  },
  response: { '~standard': AcceptInvitationResponseSchema['~standard'] },
})

export const postMasterDisassociateHandler = defineHandler({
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
  response: { '~standard': DisassociateFromMasterAccountResponseSchema['~standard'] },
})

export const postStandardsDeregisterHandler = defineHandler({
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
      StandardsSubscriptionArns: type(type(NonEmptyStringSchema).array())
        .and(type('1 <= unknown[] <= 25'))
        .describe('The ARNs of the standards subscriptions to disable.'),
    })['~standard'],
  },
  response: { '~standard': BatchDisableStandardsResponseSchema['~standard'] },
})

export const postStandardsRegisterHandler = defineHandler({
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
      StandardsSubscriptionRequests: type(type(StandardsSubscriptionRequestSchema).array())
        .and(type('1 <= unknown[] <= 25'))
        .describe('The list of standards checks to enable.'),
    })['~standard'],
  },
  response: { '~standard': BatchEnableStandardsResponseSchema['~standard'] },
})

export const getStandardsHandler = defineHandler({
  query: {
    '~standard': type({
      'NextToken?': 'string',
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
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
  response: { '~standard': DescribeStandardsResponseSchema['~standard'] },
})

export const getStandardsControlsStandardsSubscriptionArnHandler = defineHandler({
  param: {
    '~standard': type({ StandardsSubscriptionArn: type('string').and(/.*\S.*/) })['~standard'],
  },
  query: {
    '~standard': type({
      'NextToken?': 'string',
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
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
  response: { '~standard': DescribeStandardsControlsResponseSchema['~standard'] },
})

export const postStandardsGetHandler = defineHandler({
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
      'StandardsSubscriptionArns?': type(type(NonEmptyStringSchema).array())
        .and(type('1 <= unknown[] <= 25'))
        .describe('The list of the standards subscription ARNs for the standards to retrieve.'),
      'NextToken?': type('string').describe(
        '<p>The token that is required for pagination. On your first call to the <code>GetEnabledStandards</code> operation, set the value of this parameter to <code>NULL</code>.</p> <p>For subsequent calls to the operation, to continue listing data, set the value of this parameter to the value returned from the previous response.</p>',
      ),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 100').describe(
        'The maximum number of results to return in the response.',
      ),
    })['~standard'],
  },
  response: { '~standard': GetEnabledStandardsResponseSchema['~standard'] },
})

export const patchStandardsControlStandardsControlArnHandler = defineHandler({
  param: { '~standard': type({ StandardsControlArn: type('string').and(/.*\S.*/) })['~standard'] },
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
      'ControlStatus?': type("'ENABLED' | 'DISABLED'").describe(
        'The updated status of the security standard control.',
      ),
      'DisabledReason?': type('string')
        .and(/.*\S.*/)
        .describe(
          'A description of the reason why you are disabling a security standard control. If you are disabling a control, then this is required.',
        ),
    })['~standard'],
  },
  response: { '~standard': UpdateStandardsControlResponseSchema['~standard'] },
})

export const postSecurityControlsBatchGetHandler = defineHandler({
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
      SecurityControlIds: type(NonEmptyStringSchema)
        .array()
        .describe(
          ' A list of security controls (identified with <code>SecurityControlId</code>, <code>SecurityControlArn</code>, or a mix of both parameters). The security control ID or Amazon Resource Name (ARN) is the same across standards. ',
        ),
    })['~standard'],
  },
  response: { '~standard': BatchGetSecurityControlsResponseSchema['~standard'] },
})

export const getSecurityControlsDefinitionsHandler = defineHandler({
  query: {
    '~standard': type({
      'StandardsArn?': type('string').and(/.*\S.*/),
      'NextToken?': 'string',
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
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
  response: { '~standard': ListSecurityControlDefinitionsResponseSchema['~standard'] },
})

export const postAssociationsBatchGetHandler = defineHandler({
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
      StandardsControlAssociationIds: type(StandardsControlAssociationIdSchema)
        .array()
        .describe(
          ' An array with one or more objects that includes a security control (identified with <code>SecurityControlId</code>, <code>SecurityControlArn</code>, or a mix of both parameters) and the Amazon Resource Name (ARN) of a standard. This field is used to query the enablement status of a control in a specified standard. The security control ID or ARN is the same across standards. ',
        ),
    })['~standard'],
  },
  response: { '~standard': BatchGetStandardsControlAssociationsResponseSchema['~standard'] },
})

export const patchAssociationsHandler = defineHandler({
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
      StandardsControlAssociationUpdates: type(StandardsControlAssociationUpdateSchema)
        .array()
        .describe(' Updates the enablement status of a security control in a specified standard. '),
    })['~standard'],
  },
  response: { '~standard': BatchUpdateStandardsControlAssociationsResponseSchema['~standard'] },
})

export const postFindingsImportHandler = defineHandler({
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
      Findings: type(type(AwsSecurityFindingSchema).array())
        .and(type('1 <= unknown[] <= 100'))
        .describe(
          'A list of findings to import. To successfully import a finding, it must follow the <a href="https://docs.aws.amazon.com/securityhub/latest/userguide/securityhub-findings-format.html">Amazon Web Services Security Finding Format</a>. Maximum of 100 findings per request.',
        ),
    })['~standard'],
  },
  response: { '~standard': BatchImportFindingsResponseSchema['~standard'] },
})

export const patchFindingsBatchupdateHandler = defineHandler({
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
      FindingIdentifiers: type(AwsSecurityFindingIdentifierSchema)
        .array()
        .describe(
          '<p>The list of findings to update. <code>BatchUpdateFindings</code> can be used to update up to 100 findings at a time.</p> <p>For each finding, the list provides the finding identifier and the ARN of the finding provider.</p>',
        ),
      'Note?': type({
        'Text?': type(NonEmptyStringSchema).and(type('unknown').describe('The updated note text.')),
        'UpdatedBy?': type(NonEmptyStringSchema).and(
          type('unknown').describe('The principal that updated the note.'),
        ),
      }).describe('The updated note.'),
      'Severity?': type({
        'Normalized?': type(RatioScaleSchema).and(
          type('unknown').describe(
            '<p>The normalized severity for the finding. This attribute is to be deprecated in favor of <code>Label</code>.</p> <p>If you provide <code>Normalized</code> and do not provide <code>Label</code>, <code>Label</code> is set automatically as follows.</p> <ul> <li> <p>0 - <code>INFORMATIONAL</code> </p> </li> <li> <p>1–39 - <code>LOW</code> </p> </li> <li> <p>40–69 - <code>MEDIUM</code> </p> </li> <li> <p>70–89 - <code>HIGH</code> </p> </li> <li> <p>90–100 - <code>CRITICAL</code> </p> </li> </ul>',
          ),
        ),
        'Product?': type(DoubleSchema).and(
          type('unknown').describe(
            'The native severity as defined by the Amazon Web Services service or integrated partner product that generated the finding.',
          ),
        ),
        'Label?': type(SeverityLabelSchema).and(
          type('unknown').describe(
            '<p>The severity value of the finding. The allowed values are the following.</p> <ul> <li> <p> <code>INFORMATIONAL</code> - No issue was found.</p> </li> <li> <p> <code>LOW</code> - The issue does not require action on its own.</p> </li> <li> <p> <code>MEDIUM</code> - The issue must be addressed but not urgently.</p> </li> <li> <p> <code>HIGH</code> - The issue must be addressed as a priority.</p> </li> <li> <p> <code>CRITICAL</code> - The issue must be remediated immediately to avoid it escalating.</p> </li> </ul>',
          ),
        ),
      }).describe('Updates to the severity information for a finding.'),
      'VerificationState?': type(
        "'UNKNOWN' | 'TRUE_POSITIVE' | 'FALSE_POSITIVE' | 'BENIGN_POSITIVE'",
      ).describe(
        "<p>Indicates the veracity of a finding.</p> <p>The available values for <code>VerificationState</code> are as follows.</p> <ul> <li> <p> <code>UNKNOWN</code> – The default disposition of a security finding</p> </li> <li> <p> <code>TRUE_POSITIVE</code> – The security finding is confirmed</p> </li> <li> <p> <code>FALSE_POSITIVE</code> – The security finding was determined to be a false alarm</p> </li> <li> <p> <code>BENIGN_POSITIVE</code> – A special case of <code>TRUE_POSITIVE</code> where the finding doesn't pose any threat, is expected, or both</p> </li> </ul>",
      ),
      'Confidence?': type('number.integer >= 0 & number.integer <= 100').describe(
        '<p>The updated value for the finding confidence. Confidence is defined as the likelihood that a finding accurately identifies the behavior or issue that it was intended to identify.</p> <p>Confidence is scored on a 0-100 basis using a ratio scale, where 0 means zero percent confidence and 100 means 100 percent confidence.</p>',
      ),
      'Criticality?': type('number.integer >= 0 & number.integer <= 100').describe(
        '<p>The updated value for the level of importance assigned to the resources associated with the findings.</p> <p>A score of 0 means that the underlying resources have no criticality, and a score of 100 is reserved for the most critical resources. </p>',
      ),
      'Types?': type(NonEmptyStringSchema)
        .array()
        .describe(
          '<p>One or more finding types in the format of namespace/category/classifier that classify a finding.</p> <p>Valid namespace values are as follows.</p> <ul> <li> <p>Software and Configuration Checks</p> </li> <li> <p>TTPs</p> </li> <li> <p>Effects</p> </li> <li> <p>Unusual Behaviors</p> </li> <li> <p>Sensitive Data Identifications </p> </li> </ul>',
        ),
      'UserDefinedFields?': type({ '[string]': NonEmptyStringSchema }).describe(
        'A list of name/value string pairs associated with the finding. These are custom, user-defined fields added to a finding.',
      ),
      'Workflow?': type({
        'Status?': type(WorkflowStatusSchema).and(
          type('unknown').describe(
            '<p>The status of the investigation into the finding. The workflow status is specific to an individual finding. It does not affect the generation of new findings. For example, setting the workflow status to <code>SUPPRESSED</code> or <code>RESOLVED</code> does not prevent a new finding for the same issue.</p> <p>The allowed values are the following.</p> <ul> <li> <p> <code>NEW</code> - The initial state of a finding, before it is reviewed.</p> <p>Security Hub also resets <code>WorkFlowStatus</code> from <code>NOTIFIED</code> or <code>RESOLVED</code> to <code>NEW</code> in the following cases:</p> <ul> <li> <p>The record state changes from <code>ARCHIVED</code> to <code>ACTIVE</code>.</p> </li> <li> <p>The compliance status changes from <code>PASSED</code> to either <code>WARNING</code>, <code>FAILED</code>, or <code>NOT_AVAILABLE</code>.</p> </li> </ul> </li> <li> <p> <code>NOTIFIED</code> - Indicates that you notified the resource owner about the security issue. Used when the initial reviewer is not the resource owner, and needs intervention from the resource owner.</p> </li> <li> <p> <code>RESOLVED</code> - The finding was reviewed and remediated and is now considered resolved.</p> </li> <li> <p> <code>SUPPRESSED</code> - Indicates that you reviewed the finding and do not believe that any action is needed. The finding is no longer updated.</p> </li> </ul>',
          ),
        ),
      }).describe('Used to update information about the investigation into the finding.'),
      'RelatedFindings?': type(RelatedFindingSchema)
        .array()
        .describe('A list of findings that are related to the updated findings.'),
    })['~standard'],
  },
  response: { '~standard': BatchUpdateFindingsResponseSchema['~standard'] },
})

export const postFindingsHandler = defineHandler({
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
      'Filters?': type({
        'ProductArn?': type(StringFilterListSchema).and(
          type('unknown').describe(
            "The ARN generated by Security Hub that uniquely identifies a third-party company (security findings provider) after this provider's product (solution that generates findings) is registered with Security Hub.",
          ),
        ),
        'AwsAccountId?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'The Amazon Web Services account ID that a finding is generated in.',
          ),
        ),
        'Id?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'The security findings provider-specific identifier for a finding.',
          ),
        ),
        'GeneratorId?': type(StringFilterListSchema).and(
          type('unknown').describe(
            "The identifier for the solution-specific component (a discrete unit of logic) that generated a finding. In various security-findings providers' solutions, this generator can be called a rule, a check, a detector, a plugin, etc.",
          ),
        ),
        'Region?': type(StringFilterListSchema).and(
          type('unknown').describe('The Region from which the finding was generated.'),
        ),
        'Type?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'A finding type in the format of <code>namespace/category/classifier</code> that classifies a finding.',
          ),
        ),
        'FirstObservedAt?': type(DateFilterListSchema).and(
          type('unknown').describe(
            '<p>An ISO8601-formatted timestamp that indicates when the security-findings provider first observed the potential security issue that a finding captured.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
          ),
        ),
        'LastObservedAt?': type(DateFilterListSchema).and(
          type('unknown').describe(
            '<p>An ISO8601-formatted timestamp that indicates when the security-findings provider most recently observed the potential security issue that a finding captured.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
          ),
        ),
        'CreatedAt?': type(DateFilterListSchema).and(
          type('unknown').describe(
            '<p>An ISO8601-formatted timestamp that indicates when the security-findings provider captured the potential security issue that a finding captured.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
          ),
        ),
        'UpdatedAt?': type(DateFilterListSchema).and(
          type('unknown').describe(
            '<p>An ISO8601-formatted timestamp that indicates when the security-findings provider last updated the finding record. </p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
          ),
        ),
        'SeverityProduct?': type(NumberFilterListSchema).and(
          type('unknown').describe(
            "The native severity as defined by the security-findings provider's solution that generated the finding.This filter is deprecated. Instead, use FindingProviderSeverityOriginal.",
          ),
        ),
        'SeverityNormalized?': type(NumberFilterListSchema).and(
          type('unknown').describe(
            'The normalized severity of a finding.This filter is deprecated. Instead, use SeverityLabel or FindingProviderFieldsSeverityLabel.',
          ),
        ),
        'SeverityLabel?': type(StringFilterListSchema).and(
          type('unknown').describe("The label of a finding's severity."),
        ),
        'Confidence?': type(NumberFilterListSchema).and(
          type('unknown').describe(
            "<p>A finding's confidence. Confidence is defined as the likelihood that a finding accurately identifies the behavior or issue that it was intended to identify.</p> <p>Confidence is scored on a 0-100 basis using a ratio scale, where 0 means zero percent confidence and 100 means 100 percent confidence.</p>",
          ),
        ),
        'Criticality?': type(NumberFilterListSchema).and(
          type('unknown').describe(
            '<p>The level of importance assigned to the resources associated with the finding.</p> <p>A score of 0 means that the underlying resources have no criticality, and a score of 100 is reserved for the most critical resources.</p>',
          ),
        ),
        'Title?': type(StringFilterListSchema).and(type('unknown').describe("A finding's title.")),
        'Description?': type(StringFilterListSchema).and(
          type('unknown').describe("A finding's description."),
        ),
        'RecommendationText?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'The recommendation of what to do about the issue described in a finding.',
          ),
        ),
        'SourceUrl?': type(StringFilterListSchema).and(
          type('unknown').describe(
            "A URL that links to a page about the current finding in the security-findings provider's solution.",
          ),
        ),
        'ProductFields?': type(MapFilterListSchema).and(
          type('unknown').describe(
            "A data type where security-findings providers can include additional solution-specific details that aren't part of the defined <code>AwsSecurityFinding</code> format.",
          ),
        ),
        'ProductName?': type(StringFilterListSchema).and(
          type('unknown').describe('The name of the solution (product) that generates findings.'),
        ),
        'CompanyName?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'The name of the findings provider (company) that owns the solution (product) that generates findings.',
          ),
        ),
        'UserDefinedFields?': type(MapFilterListSchema).and(
          type('unknown').describe(
            'A list of name/value string pairs associated with the finding. These are custom, user-defined fields added to a finding. ',
          ),
        ),
        'MalwareName?': type(StringFilterListSchema).and(
          type('unknown').describe('The name of the malware that was observed.'),
        ),
        'MalwareType?': type(StringFilterListSchema).and(
          type('unknown').describe('The type of the malware that was observed.'),
        ),
        'MalwarePath?': type(StringFilterListSchema).and(
          type('unknown').describe('The filesystem path of the malware that was observed.'),
        ),
        'MalwareState?': type(StringFilterListSchema).and(
          type('unknown').describe('The state of the malware that was observed.'),
        ),
        'NetworkDirection?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'Indicates the direction of network traffic associated with a finding.',
          ),
        ),
        'NetworkProtocol?': type(StringFilterListSchema).and(
          type('unknown').describe('The protocol of network-related information about a finding.'),
        ),
        'NetworkSourceIpV4?': type(IpFilterListSchema).and(
          type('unknown').describe(
            'The source IPv4 address of network-related information about a finding.',
          ),
        ),
        'NetworkSourceIpV6?': type(IpFilterListSchema).and(
          type('unknown').describe(
            'The source IPv6 address of network-related information about a finding.',
          ),
        ),
        'NetworkSourcePort?': type(NumberFilterListSchema).and(
          type('unknown').describe(
            'The source port of network-related information about a finding.',
          ),
        ),
        'NetworkSourceDomain?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'The source domain of network-related information about a finding.',
          ),
        ),
        'NetworkSourceMac?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'The source media access control (MAC) address of network-related information about a finding.',
          ),
        ),
        'NetworkDestinationIpV4?': type(IpFilterListSchema).and(
          type('unknown').describe(
            'The destination IPv4 address of network-related information about a finding.',
          ),
        ),
        'NetworkDestinationIpV6?': type(IpFilterListSchema).and(
          type('unknown').describe(
            'The destination IPv6 address of network-related information about a finding.',
          ),
        ),
        'NetworkDestinationPort?': type(NumberFilterListSchema).and(
          type('unknown').describe(
            'The destination port of network-related information about a finding.',
          ),
        ),
        'NetworkDestinationDomain?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'The destination domain of network-related information about a finding.',
          ),
        ),
        'ProcessName?': type(StringFilterListSchema).and(
          type('unknown').describe('The name of the process.'),
        ),
        'ProcessPath?': type(StringFilterListSchema).and(
          type('unknown').describe('The path to the process executable.'),
        ),
        'ProcessPid?': type(NumberFilterListSchema).and(
          type('unknown').describe('The process ID.'),
        ),
        'ProcessParentPid?': type(NumberFilterListSchema).and(
          type('unknown').describe(
            'The parent process ID. This field accepts positive integers between <code>O</code> and <code>2147483647</code>.',
          ),
        ),
        'ProcessLaunchedAt?': type(DateFilterListSchema).and(
          type('unknown').describe(
            '<p>A timestamp that identifies when the process was launched.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
          ),
        ),
        'ProcessTerminatedAt?': type(DateFilterListSchema).and(
          type('unknown').describe(
            '<p>A timestamp that identifies when the process was terminated.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
          ),
        ),
        'ThreatIntelIndicatorType?': type(StringFilterListSchema).and(
          type('unknown').describe('The type of a threat intelligence indicator.'),
        ),
        'ThreatIntelIndicatorValue?': type(StringFilterListSchema).and(
          type('unknown').describe('The value of a threat intelligence indicator.'),
        ),
        'ThreatIntelIndicatorCategory?': type(StringFilterListSchema).and(
          type('unknown').describe('The category of a threat intelligence indicator.'),
        ),
        'ThreatIntelIndicatorLastObservedAt?': type(DateFilterListSchema).and(
          type('unknown').describe(
            'A timestamp that identifies the last observation of a threat intelligence indicator.',
          ),
        ),
        'ThreatIntelIndicatorSource?': type(StringFilterListSchema).and(
          type('unknown').describe('The source of the threat intelligence.'),
        ),
        'ThreatIntelIndicatorSourceUrl?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'The URL for more details from the source of the threat intelligence.',
          ),
        ),
        'ResourceType?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'Specifies the type of the resource that details are provided for.',
          ),
        ),
        'ResourceId?': type(StringFilterListSchema).and(
          type('unknown').describe('The canonical identifier for the given resource type.'),
        ),
        'ResourcePartition?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'The canonical Amazon Web Services partition name that the Region is assigned to.',
          ),
        ),
        'ResourceRegion?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'The canonical Amazon Web Services external Region name where this resource is located.',
          ),
        ),
        'ResourceTags?': type(MapFilterListSchema).and(
          type('unknown').describe(
            'A list of Amazon Web Services tags associated with a resource at the time the finding was processed.',
          ),
        ),
        'ResourceAwsEc2InstanceType?': type(StringFilterListSchema).and(
          type('unknown').describe('The instance type of the instance.'),
        ),
        'ResourceAwsEc2InstanceImageId?': type(StringFilterListSchema).and(
          type('unknown').describe('The Amazon Machine Image (AMI) ID of the instance.'),
        ),
        'ResourceAwsEc2InstanceIpV4Addresses?': type(IpFilterListSchema).and(
          type('unknown').describe('The IPv4 addresses associated with the instance.'),
        ),
        'ResourceAwsEc2InstanceIpV6Addresses?': type(IpFilterListSchema).and(
          type('unknown').describe('The IPv6 addresses associated with the instance.'),
        ),
        'ResourceAwsEc2InstanceKeyName?': type(StringFilterListSchema).and(
          type('unknown').describe('The key name associated with the instance.'),
        ),
        'ResourceAwsEc2InstanceIamInstanceProfileArn?': type(StringFilterListSchema).and(
          type('unknown').describe('The IAM profile ARN of the instance.'),
        ),
        'ResourceAwsEc2InstanceVpcId?': type(StringFilterListSchema).and(
          type('unknown').describe('The identifier of the VPC that the instance was launched in.'),
        ),
        'ResourceAwsEc2InstanceSubnetId?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'The identifier of the subnet that the instance was launched in.',
          ),
        ),
        'ResourceAwsEc2InstanceLaunchedAt?': type(DateFilterListSchema).and(
          type('unknown').describe('The date and time the instance was launched.'),
        ),
        'ResourceAwsS3BucketOwnerId?': type(StringFilterListSchema).and(
          type('unknown').describe('The canonical user ID of the owner of the S3 bucket.'),
        ),
        'ResourceAwsS3BucketOwnerName?': type(StringFilterListSchema).and(
          type('unknown').describe('The display name of the owner of the S3 bucket.'),
        ),
        'ResourceAwsIamAccessKeyUserName?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'The user associated with the IAM access key related to a finding.This filter is deprecated. Instead, use ResourceAwsIamAccessKeyPrincipalName.',
          ),
        ),
        'ResourceAwsIamAccessKeyPrincipalName?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'The name of the principal that is associated with an IAM access key.',
          ),
        ),
        'ResourceAwsIamAccessKeyStatus?': type(StringFilterListSchema).and(
          type('unknown').describe('The status of the IAM access key related to a finding.'),
        ),
        'ResourceAwsIamAccessKeyCreatedAt?': type(DateFilterListSchema).and(
          type('unknown').describe(
            'The creation date/time of the IAM access key related to a finding.',
          ),
        ),
        'ResourceAwsIamUserUserName?': type(StringFilterListSchema).and(
          type('unknown').describe('The name of an IAM user.'),
        ),
        'ResourceContainerName?': type(StringFilterListSchema).and(
          type('unknown').describe('The name of the container related to a finding.'),
        ),
        'ResourceContainerImageId?': type(StringFilterListSchema).and(
          type('unknown').describe('The identifier of the image related to a finding.'),
        ),
        'ResourceContainerImageName?': type(StringFilterListSchema).and(
          type('unknown').describe('The name of the image related to a finding.'),
        ),
        'ResourceContainerLaunchedAt?': type(DateFilterListSchema).and(
          type('unknown').describe(
            '<p>A timestamp that identifies when the container was started.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
          ),
        ),
        'ResourceDetailsOther?': type(MapFilterListSchema).and(
          type('unknown').describe(
            "The details of a resource that doesn't have a specific subfield for the resource type defined.",
          ),
        ),
        'ComplianceStatus?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'Exclusive to findings that are generated as the result of a check run against a specific rule in a supported standard, such as CIS Amazon Web Services Foundations. Contains security standard-related finding details.',
          ),
        ),
        'VerificationState?': type(StringFilterListSchema).and(
          type('unknown').describe('The veracity of a finding.'),
        ),
        'WorkflowState?': type(StringFilterListSchema).and(
          type('unknown').describe(
            '<p>The workflow state of a finding.</p> <p>Note that this field is deprecated. To search for a finding based on its workflow status, use <code>WorkflowStatus</code>.</p>',
          ),
        ),
        'WorkflowStatus?': type(StringFilterListSchema).and(
          type('unknown').describe(
            '<p>The status of the investigation into a finding. Allowed values are the following.</p> <ul> <li> <p> <code>NEW</code> - The initial state of a finding, before it is reviewed.</p> <p>Security Hub also resets the workflow status from <code>NOTIFIED</code> or <code>RESOLVED</code> to <code>NEW</code> in the following cases:</p> <ul> <li> <p> <code>RecordState</code> changes from <code>ARCHIVED</code> to <code>ACTIVE</code>.</p> </li> <li> <p> <code>Compliance.Status</code> changes from <code>PASSED</code> to either <code>WARNING</code>, <code>FAILED</code>, or <code>NOT_AVAILABLE</code>.</p> </li> </ul> </li> <li> <p> <code>NOTIFIED</code> - Indicates that the resource owner has been notified about the security issue. Used when the initial reviewer is not the resource owner, and needs intervention from the resource owner.</p> <p>If one of the following occurs, the workflow status is changed automatically from <code>NOTIFIED</code> to <code>NEW</code>:</p> <ul> <li> <p> <code>RecordState</code> changes from <code>ARCHIVED</code> to <code>ACTIVE</code>.</p> </li> <li> <p> <code>Compliance.Status</code> changes from <code>PASSED</code> to <code>FAILED</code>, <code>WARNING</code>, or <code>NOT_AVAILABLE</code>.</p> </li> </ul> </li> <li> <p> <code>SUPPRESSED</code> - Indicates that you reviewed the finding and do not believe that any action is needed.</p> <p>The workflow status of a <code>SUPPRESSED</code> finding does not change if <code>RecordState</code> changes from <code>ARCHIVED</code> to <code>ACTIVE</code>.</p> </li> <li> <p> <code>RESOLVED</code> - The finding was reviewed and remediated and is now considered resolved. </p> <p>The finding remains <code>RESOLVED</code> unless one of the following occurs:</p> <ul> <li> <p> <code>RecordState</code> changes from <code>ARCHIVED</code> to <code>ACTIVE</code>.</p> </li> <li> <p> <code>Compliance.Status</code> changes from <code>PASSED</code> to <code>FAILED</code>, <code>WARNING</code>, or <code>NOT_AVAILABLE</code>.</p> </li> </ul> <p>In those cases, the workflow status is automatically reset to <code>NEW</code>.</p> <p>For findings from controls, if <code>Compliance.Status</code> is <code>PASSED</code>, then Security Hub automatically sets the workflow status to <code>RESOLVED</code>.</p> </li> </ul>',
          ),
        ),
        'RecordState?': type(StringFilterListSchema).and(
          type('unknown').describe('The updated record state for the finding.'),
        ),
        'RelatedFindingsProductArn?': type(StringFilterListSchema).and(
          type('unknown').describe('The ARN of the solution that generated a related finding.'),
        ),
        'RelatedFindingsId?': type(StringFilterListSchema).and(
          type('unknown').describe('The solution-generated identifier for a related finding.'),
        ),
        'NoteText?': type(StringFilterListSchema).and(
          type('unknown').describe('The text of a note.'),
        ),
        'NoteUpdatedAt?': type(DateFilterListSchema).and(
          type('unknown').describe('The timestamp of when the note was updated.'),
        ),
        'NoteUpdatedBy?': type(StringFilterListSchema).and(
          type('unknown').describe('The principal that created a note.'),
        ),
        'Keyword?': type(KeywordFilterListSchema).and(
          type('unknown').describe('A keyword for a finding.The Keyword property is deprecated.'),
        ),
        'FindingProviderFieldsConfidence?': type(NumberFilterListSchema).and(
          type('unknown').describe(
            '<p>The finding provider value for the finding confidence. Confidence is defined as the likelihood that a finding accurately identifies the behavior or issue that it was intended to identify.</p> <p>Confidence is scored on a 0-100 basis using a ratio scale, where 0 means zero percent confidence and 100 means 100 percent confidence.</p>',
          ),
        ),
        'FindingProviderFieldsCriticality?': type(NumberFilterListSchema).and(
          type('unknown').describe(
            '<p>The finding provider value for the level of importance assigned to the resources associated with the findings.</p> <p>A score of 0 means that the underlying resources have no criticality, and a score of 100 is reserved for the most critical resources. </p>',
          ),
        ),
        'FindingProviderFieldsRelatedFindingsId?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'The finding identifier of a related finding that is identified by the finding provider.',
          ),
        ),
        'FindingProviderFieldsRelatedFindingsProductArn?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'The ARN of the solution that generated a related finding that is identified by the finding provider.',
          ),
        ),
        'FindingProviderFieldsSeverityLabel?': type(StringFilterListSchema).and(
          type('unknown').describe('The finding provider value for the severity label.'),
        ),
        'FindingProviderFieldsSeverityOriginal?': type(StringFilterListSchema).and(
          type('unknown').describe("The finding provider's original value for the severity."),
        ),
        'FindingProviderFieldsTypes?': type(StringFilterListSchema).and(
          type('unknown').describe(
            '<p>One or more finding types that the finding provider assigned to the finding. Uses the format of <code>namespace/category/classifier</code> that classify a finding.</p> <p>Valid namespace values are: Software and Configuration Checks | TTPs | Effects | Unusual Behaviors | Sensitive Data Identifications</p>',
          ),
        ),
        'Sample?': type(BooleanFilterListSchema).and(
          type('unknown').describe(
            'Indicates whether or not sample findings are included in the filter results.',
          ),
        ),
        'ComplianceSecurityControlId?': type(StringFilterListSchema).and(
          type('unknown').describe(
            ' The unique identifier of a control across standards. Values for this field typically consist of an Amazon Web Service and a number, such as APIGateway.5. ',
          ),
        ),
        'ComplianceAssociatedStandardsId?': type(StringFilterListSchema).and(
          type('unknown').describe(
            ' The unique identifier of a standard in which a control is enabled. This field consists of the resource portion of the Amazon Resource Name (ARN) returned for a standard in the <a href="https://docs.aws.amazon.com/securityhub/1.0/APIReference/API_DescribeStandards.html">DescribeStandards</a> API response. ',
          ),
        ),
      }).describe(
        '<p>A collection of attributes that are applied to all active Security Hub-aggregated findings and that result in a subset of findings that are included in this insight.</p> <p>You can filter by up to 10 finding attributes. For each attribute, you can provide up to 20 filter values.</p>',
      ),
      'SortCriteria?': type(SortCriterionSchema)
        .array()
        .describe('The finding attributes used to sort the list of returned findings.'),
      'NextToken?': type('string').describe(
        '<p>The token that is required for pagination. On your first call to the <code>GetFindings</code> operation, set the value of this parameter to <code>NULL</code>.</p> <p>For subsequent calls to the operation, to continue listing data, set the value of this parameter to the value returned from the previous response.</p>',
      ),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 100').describe(
        'The maximum number of findings to return.',
      ),
    })['~standard'],
  },
  response: { '~standard': GetFindingsResponseSchema['~standard'] },
})

export const patchFindingsHandler = defineHandler({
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
      Filters: type({
        'ProductArn?': type(StringFilterListSchema).and(
          type('unknown').describe(
            "The ARN generated by Security Hub that uniquely identifies a third-party company (security findings provider) after this provider's product (solution that generates findings) is registered with Security Hub.",
          ),
        ),
        'AwsAccountId?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'The Amazon Web Services account ID that a finding is generated in.',
          ),
        ),
        'Id?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'The security findings provider-specific identifier for a finding.',
          ),
        ),
        'GeneratorId?': type(StringFilterListSchema).and(
          type('unknown').describe(
            "The identifier for the solution-specific component (a discrete unit of logic) that generated a finding. In various security-findings providers' solutions, this generator can be called a rule, a check, a detector, a plugin, etc.",
          ),
        ),
        'Region?': type(StringFilterListSchema).and(
          type('unknown').describe('The Region from which the finding was generated.'),
        ),
        'Type?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'A finding type in the format of <code>namespace/category/classifier</code> that classifies a finding.',
          ),
        ),
        'FirstObservedAt?': type(DateFilterListSchema).and(
          type('unknown').describe(
            '<p>An ISO8601-formatted timestamp that indicates when the security-findings provider first observed the potential security issue that a finding captured.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
          ),
        ),
        'LastObservedAt?': type(DateFilterListSchema).and(
          type('unknown').describe(
            '<p>An ISO8601-formatted timestamp that indicates when the security-findings provider most recently observed the potential security issue that a finding captured.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
          ),
        ),
        'CreatedAt?': type(DateFilterListSchema).and(
          type('unknown').describe(
            '<p>An ISO8601-formatted timestamp that indicates when the security-findings provider captured the potential security issue that a finding captured.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
          ),
        ),
        'UpdatedAt?': type(DateFilterListSchema).and(
          type('unknown').describe(
            '<p>An ISO8601-formatted timestamp that indicates when the security-findings provider last updated the finding record. </p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
          ),
        ),
        'SeverityProduct?': type(NumberFilterListSchema).and(
          type('unknown').describe(
            "The native severity as defined by the security-findings provider's solution that generated the finding.This filter is deprecated. Instead, use FindingProviderSeverityOriginal.",
          ),
        ),
        'SeverityNormalized?': type(NumberFilterListSchema).and(
          type('unknown').describe(
            'The normalized severity of a finding.This filter is deprecated. Instead, use SeverityLabel or FindingProviderFieldsSeverityLabel.',
          ),
        ),
        'SeverityLabel?': type(StringFilterListSchema).and(
          type('unknown').describe("The label of a finding's severity."),
        ),
        'Confidence?': type(NumberFilterListSchema).and(
          type('unknown').describe(
            "<p>A finding's confidence. Confidence is defined as the likelihood that a finding accurately identifies the behavior or issue that it was intended to identify.</p> <p>Confidence is scored on a 0-100 basis using a ratio scale, where 0 means zero percent confidence and 100 means 100 percent confidence.</p>",
          ),
        ),
        'Criticality?': type(NumberFilterListSchema).and(
          type('unknown').describe(
            '<p>The level of importance assigned to the resources associated with the finding.</p> <p>A score of 0 means that the underlying resources have no criticality, and a score of 100 is reserved for the most critical resources.</p>',
          ),
        ),
        'Title?': type(StringFilterListSchema).and(type('unknown').describe("A finding's title.")),
        'Description?': type(StringFilterListSchema).and(
          type('unknown').describe("A finding's description."),
        ),
        'RecommendationText?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'The recommendation of what to do about the issue described in a finding.',
          ),
        ),
        'SourceUrl?': type(StringFilterListSchema).and(
          type('unknown').describe(
            "A URL that links to a page about the current finding in the security-findings provider's solution.",
          ),
        ),
        'ProductFields?': type(MapFilterListSchema).and(
          type('unknown').describe(
            "A data type where security-findings providers can include additional solution-specific details that aren't part of the defined <code>AwsSecurityFinding</code> format.",
          ),
        ),
        'ProductName?': type(StringFilterListSchema).and(
          type('unknown').describe('The name of the solution (product) that generates findings.'),
        ),
        'CompanyName?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'The name of the findings provider (company) that owns the solution (product) that generates findings.',
          ),
        ),
        'UserDefinedFields?': type(MapFilterListSchema).and(
          type('unknown').describe(
            'A list of name/value string pairs associated with the finding. These are custom, user-defined fields added to a finding. ',
          ),
        ),
        'MalwareName?': type(StringFilterListSchema).and(
          type('unknown').describe('The name of the malware that was observed.'),
        ),
        'MalwareType?': type(StringFilterListSchema).and(
          type('unknown').describe('The type of the malware that was observed.'),
        ),
        'MalwarePath?': type(StringFilterListSchema).and(
          type('unknown').describe('The filesystem path of the malware that was observed.'),
        ),
        'MalwareState?': type(StringFilterListSchema).and(
          type('unknown').describe('The state of the malware that was observed.'),
        ),
        'NetworkDirection?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'Indicates the direction of network traffic associated with a finding.',
          ),
        ),
        'NetworkProtocol?': type(StringFilterListSchema).and(
          type('unknown').describe('The protocol of network-related information about a finding.'),
        ),
        'NetworkSourceIpV4?': type(IpFilterListSchema).and(
          type('unknown').describe(
            'The source IPv4 address of network-related information about a finding.',
          ),
        ),
        'NetworkSourceIpV6?': type(IpFilterListSchema).and(
          type('unknown').describe(
            'The source IPv6 address of network-related information about a finding.',
          ),
        ),
        'NetworkSourcePort?': type(NumberFilterListSchema).and(
          type('unknown').describe(
            'The source port of network-related information about a finding.',
          ),
        ),
        'NetworkSourceDomain?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'The source domain of network-related information about a finding.',
          ),
        ),
        'NetworkSourceMac?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'The source media access control (MAC) address of network-related information about a finding.',
          ),
        ),
        'NetworkDestinationIpV4?': type(IpFilterListSchema).and(
          type('unknown').describe(
            'The destination IPv4 address of network-related information about a finding.',
          ),
        ),
        'NetworkDestinationIpV6?': type(IpFilterListSchema).and(
          type('unknown').describe(
            'The destination IPv6 address of network-related information about a finding.',
          ),
        ),
        'NetworkDestinationPort?': type(NumberFilterListSchema).and(
          type('unknown').describe(
            'The destination port of network-related information about a finding.',
          ),
        ),
        'NetworkDestinationDomain?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'The destination domain of network-related information about a finding.',
          ),
        ),
        'ProcessName?': type(StringFilterListSchema).and(
          type('unknown').describe('The name of the process.'),
        ),
        'ProcessPath?': type(StringFilterListSchema).and(
          type('unknown').describe('The path to the process executable.'),
        ),
        'ProcessPid?': type(NumberFilterListSchema).and(
          type('unknown').describe('The process ID.'),
        ),
        'ProcessParentPid?': type(NumberFilterListSchema).and(
          type('unknown').describe(
            'The parent process ID. This field accepts positive integers between <code>O</code> and <code>2147483647</code>.',
          ),
        ),
        'ProcessLaunchedAt?': type(DateFilterListSchema).and(
          type('unknown').describe(
            '<p>A timestamp that identifies when the process was launched.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
          ),
        ),
        'ProcessTerminatedAt?': type(DateFilterListSchema).and(
          type('unknown').describe(
            '<p>A timestamp that identifies when the process was terminated.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
          ),
        ),
        'ThreatIntelIndicatorType?': type(StringFilterListSchema).and(
          type('unknown').describe('The type of a threat intelligence indicator.'),
        ),
        'ThreatIntelIndicatorValue?': type(StringFilterListSchema).and(
          type('unknown').describe('The value of a threat intelligence indicator.'),
        ),
        'ThreatIntelIndicatorCategory?': type(StringFilterListSchema).and(
          type('unknown').describe('The category of a threat intelligence indicator.'),
        ),
        'ThreatIntelIndicatorLastObservedAt?': type(DateFilterListSchema).and(
          type('unknown').describe(
            'A timestamp that identifies the last observation of a threat intelligence indicator.',
          ),
        ),
        'ThreatIntelIndicatorSource?': type(StringFilterListSchema).and(
          type('unknown').describe('The source of the threat intelligence.'),
        ),
        'ThreatIntelIndicatorSourceUrl?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'The URL for more details from the source of the threat intelligence.',
          ),
        ),
        'ResourceType?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'Specifies the type of the resource that details are provided for.',
          ),
        ),
        'ResourceId?': type(StringFilterListSchema).and(
          type('unknown').describe('The canonical identifier for the given resource type.'),
        ),
        'ResourcePartition?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'The canonical Amazon Web Services partition name that the Region is assigned to.',
          ),
        ),
        'ResourceRegion?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'The canonical Amazon Web Services external Region name where this resource is located.',
          ),
        ),
        'ResourceTags?': type(MapFilterListSchema).and(
          type('unknown').describe(
            'A list of Amazon Web Services tags associated with a resource at the time the finding was processed.',
          ),
        ),
        'ResourceAwsEc2InstanceType?': type(StringFilterListSchema).and(
          type('unknown').describe('The instance type of the instance.'),
        ),
        'ResourceAwsEc2InstanceImageId?': type(StringFilterListSchema).and(
          type('unknown').describe('The Amazon Machine Image (AMI) ID of the instance.'),
        ),
        'ResourceAwsEc2InstanceIpV4Addresses?': type(IpFilterListSchema).and(
          type('unknown').describe('The IPv4 addresses associated with the instance.'),
        ),
        'ResourceAwsEc2InstanceIpV6Addresses?': type(IpFilterListSchema).and(
          type('unknown').describe('The IPv6 addresses associated with the instance.'),
        ),
        'ResourceAwsEc2InstanceKeyName?': type(StringFilterListSchema).and(
          type('unknown').describe('The key name associated with the instance.'),
        ),
        'ResourceAwsEc2InstanceIamInstanceProfileArn?': type(StringFilterListSchema).and(
          type('unknown').describe('The IAM profile ARN of the instance.'),
        ),
        'ResourceAwsEc2InstanceVpcId?': type(StringFilterListSchema).and(
          type('unknown').describe('The identifier of the VPC that the instance was launched in.'),
        ),
        'ResourceAwsEc2InstanceSubnetId?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'The identifier of the subnet that the instance was launched in.',
          ),
        ),
        'ResourceAwsEc2InstanceLaunchedAt?': type(DateFilterListSchema).and(
          type('unknown').describe('The date and time the instance was launched.'),
        ),
        'ResourceAwsS3BucketOwnerId?': type(StringFilterListSchema).and(
          type('unknown').describe('The canonical user ID of the owner of the S3 bucket.'),
        ),
        'ResourceAwsS3BucketOwnerName?': type(StringFilterListSchema).and(
          type('unknown').describe('The display name of the owner of the S3 bucket.'),
        ),
        'ResourceAwsIamAccessKeyUserName?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'The user associated with the IAM access key related to a finding.This filter is deprecated. Instead, use ResourceAwsIamAccessKeyPrincipalName.',
          ),
        ),
        'ResourceAwsIamAccessKeyPrincipalName?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'The name of the principal that is associated with an IAM access key.',
          ),
        ),
        'ResourceAwsIamAccessKeyStatus?': type(StringFilterListSchema).and(
          type('unknown').describe('The status of the IAM access key related to a finding.'),
        ),
        'ResourceAwsIamAccessKeyCreatedAt?': type(DateFilterListSchema).and(
          type('unknown').describe(
            'The creation date/time of the IAM access key related to a finding.',
          ),
        ),
        'ResourceAwsIamUserUserName?': type(StringFilterListSchema).and(
          type('unknown').describe('The name of an IAM user.'),
        ),
        'ResourceContainerName?': type(StringFilterListSchema).and(
          type('unknown').describe('The name of the container related to a finding.'),
        ),
        'ResourceContainerImageId?': type(StringFilterListSchema).and(
          type('unknown').describe('The identifier of the image related to a finding.'),
        ),
        'ResourceContainerImageName?': type(StringFilterListSchema).and(
          type('unknown').describe('The name of the image related to a finding.'),
        ),
        'ResourceContainerLaunchedAt?': type(DateFilterListSchema).and(
          type('unknown').describe(
            '<p>A timestamp that identifies when the container was started.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
          ),
        ),
        'ResourceDetailsOther?': type(MapFilterListSchema).and(
          type('unknown').describe(
            "The details of a resource that doesn't have a specific subfield for the resource type defined.",
          ),
        ),
        'ComplianceStatus?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'Exclusive to findings that are generated as the result of a check run against a specific rule in a supported standard, such as CIS Amazon Web Services Foundations. Contains security standard-related finding details.',
          ),
        ),
        'VerificationState?': type(StringFilterListSchema).and(
          type('unknown').describe('The veracity of a finding.'),
        ),
        'WorkflowState?': type(StringFilterListSchema).and(
          type('unknown').describe(
            '<p>The workflow state of a finding.</p> <p>Note that this field is deprecated. To search for a finding based on its workflow status, use <code>WorkflowStatus</code>.</p>',
          ),
        ),
        'WorkflowStatus?': type(StringFilterListSchema).and(
          type('unknown').describe(
            '<p>The status of the investigation into a finding. Allowed values are the following.</p> <ul> <li> <p> <code>NEW</code> - The initial state of a finding, before it is reviewed.</p> <p>Security Hub also resets the workflow status from <code>NOTIFIED</code> or <code>RESOLVED</code> to <code>NEW</code> in the following cases:</p> <ul> <li> <p> <code>RecordState</code> changes from <code>ARCHIVED</code> to <code>ACTIVE</code>.</p> </li> <li> <p> <code>Compliance.Status</code> changes from <code>PASSED</code> to either <code>WARNING</code>, <code>FAILED</code>, or <code>NOT_AVAILABLE</code>.</p> </li> </ul> </li> <li> <p> <code>NOTIFIED</code> - Indicates that the resource owner has been notified about the security issue. Used when the initial reviewer is not the resource owner, and needs intervention from the resource owner.</p> <p>If one of the following occurs, the workflow status is changed automatically from <code>NOTIFIED</code> to <code>NEW</code>:</p> <ul> <li> <p> <code>RecordState</code> changes from <code>ARCHIVED</code> to <code>ACTIVE</code>.</p> </li> <li> <p> <code>Compliance.Status</code> changes from <code>PASSED</code> to <code>FAILED</code>, <code>WARNING</code>, or <code>NOT_AVAILABLE</code>.</p> </li> </ul> </li> <li> <p> <code>SUPPRESSED</code> - Indicates that you reviewed the finding and do not believe that any action is needed.</p> <p>The workflow status of a <code>SUPPRESSED</code> finding does not change if <code>RecordState</code> changes from <code>ARCHIVED</code> to <code>ACTIVE</code>.</p> </li> <li> <p> <code>RESOLVED</code> - The finding was reviewed and remediated and is now considered resolved. </p> <p>The finding remains <code>RESOLVED</code> unless one of the following occurs:</p> <ul> <li> <p> <code>RecordState</code> changes from <code>ARCHIVED</code> to <code>ACTIVE</code>.</p> </li> <li> <p> <code>Compliance.Status</code> changes from <code>PASSED</code> to <code>FAILED</code>, <code>WARNING</code>, or <code>NOT_AVAILABLE</code>.</p> </li> </ul> <p>In those cases, the workflow status is automatically reset to <code>NEW</code>.</p> <p>For findings from controls, if <code>Compliance.Status</code> is <code>PASSED</code>, then Security Hub automatically sets the workflow status to <code>RESOLVED</code>.</p> </li> </ul>',
          ),
        ),
        'RecordState?': type(StringFilterListSchema).and(
          type('unknown').describe('The updated record state for the finding.'),
        ),
        'RelatedFindingsProductArn?': type(StringFilterListSchema).and(
          type('unknown').describe('The ARN of the solution that generated a related finding.'),
        ),
        'RelatedFindingsId?': type(StringFilterListSchema).and(
          type('unknown').describe('The solution-generated identifier for a related finding.'),
        ),
        'NoteText?': type(StringFilterListSchema).and(
          type('unknown').describe('The text of a note.'),
        ),
        'NoteUpdatedAt?': type(DateFilterListSchema).and(
          type('unknown').describe('The timestamp of when the note was updated.'),
        ),
        'NoteUpdatedBy?': type(StringFilterListSchema).and(
          type('unknown').describe('The principal that created a note.'),
        ),
        'Keyword?': type(KeywordFilterListSchema).and(
          type('unknown').describe('A keyword for a finding.The Keyword property is deprecated.'),
        ),
        'FindingProviderFieldsConfidence?': type(NumberFilterListSchema).and(
          type('unknown').describe(
            '<p>The finding provider value for the finding confidence. Confidence is defined as the likelihood that a finding accurately identifies the behavior or issue that it was intended to identify.</p> <p>Confidence is scored on a 0-100 basis using a ratio scale, where 0 means zero percent confidence and 100 means 100 percent confidence.</p>',
          ),
        ),
        'FindingProviderFieldsCriticality?': type(NumberFilterListSchema).and(
          type('unknown').describe(
            '<p>The finding provider value for the level of importance assigned to the resources associated with the findings.</p> <p>A score of 0 means that the underlying resources have no criticality, and a score of 100 is reserved for the most critical resources. </p>',
          ),
        ),
        'FindingProviderFieldsRelatedFindingsId?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'The finding identifier of a related finding that is identified by the finding provider.',
          ),
        ),
        'FindingProviderFieldsRelatedFindingsProductArn?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'The ARN of the solution that generated a related finding that is identified by the finding provider.',
          ),
        ),
        'FindingProviderFieldsSeverityLabel?': type(StringFilterListSchema).and(
          type('unknown').describe('The finding provider value for the severity label.'),
        ),
        'FindingProviderFieldsSeverityOriginal?': type(StringFilterListSchema).and(
          type('unknown').describe("The finding provider's original value for the severity."),
        ),
        'FindingProviderFieldsTypes?': type(StringFilterListSchema).and(
          type('unknown').describe(
            '<p>One or more finding types that the finding provider assigned to the finding. Uses the format of <code>namespace/category/classifier</code> that classify a finding.</p> <p>Valid namespace values are: Software and Configuration Checks | TTPs | Effects | Unusual Behaviors | Sensitive Data Identifications</p>',
          ),
        ),
        'Sample?': type(BooleanFilterListSchema).and(
          type('unknown').describe(
            'Indicates whether or not sample findings are included in the filter results.',
          ),
        ),
        'ComplianceSecurityControlId?': type(StringFilterListSchema).and(
          type('unknown').describe(
            ' The unique identifier of a control across standards. Values for this field typically consist of an Amazon Web Service and a number, such as APIGateway.5. ',
          ),
        ),
        'ComplianceAssociatedStandardsId?': type(StringFilterListSchema).and(
          type('unknown').describe(
            ' The unique identifier of a standard in which a control is enabled. This field consists of the resource portion of the Amazon Resource Name (ARN) returned for a standard in the <a href="https://docs.aws.amazon.com/securityhub/1.0/APIReference/API_DescribeStandards.html">DescribeStandards</a> API response. ',
          ),
        ),
      }).describe(
        '<p>A collection of attributes that are applied to all active Security Hub-aggregated findings and that result in a subset of findings that are included in this insight.</p> <p>You can filter by up to 10 finding attributes. For each attribute, you can provide up to 20 filter values.</p>',
      ),
      'Note?': type({
        'Text?': type(NonEmptyStringSchema).and(type('unknown').describe('The updated note text.')),
        'UpdatedBy?': type(NonEmptyStringSchema).and(
          type('unknown').describe('The principal that updated the note.'),
        ),
      }).describe('The updated note.'),
      'RecordState?': type("'ACTIVE' | 'ARCHIVED'").describe(
        'The updated record state for the finding.',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateFindingsResponseSchema['~standard'] },
})

export const postActionTargetsHandler = defineHandler({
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
      Name: type('string')
        .and(/.*\S.*/)
        .describe('The name of the custom action target. Can contain up to 20 characters.'),
      Description: type('string')
        .and(/.*\S.*/)
        .describe('The description for the custom action target.'),
      Id: type('string')
        .and(/.*\S.*/)
        .describe(
          'The ID for the custom action target. Can contain up to 20 alphanumeric characters.',
        ),
    })['~standard'],
  },
  response: { '~standard': CreateActionTargetResponseSchema['~standard'] },
})

export const deleteActionTargetsActionTargetArnHandler = defineHandler({
  param: { '~standard': type({ ActionTargetArn: type('string').and(/.*\S.*/) })['~standard'] },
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
  response: { '~standard': DeleteActionTargetResponseSchema['~standard'] },
})

export const patchActionTargetsActionTargetArnHandler = defineHandler({
  param: { '~standard': type({ ActionTargetArn: type('string').and(/.*\S.*/) })['~standard'] },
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
      'Name?': type('string')
        .and(/.*\S.*/)
        .describe('The updated name of the custom action target.'),
      'Description?': type('string')
        .and(/.*\S.*/)
        .describe('The updated description for the custom action target.'),
    })['~standard'],
  },
  response: { '~standard': UpdateActionTargetResponseSchema['~standard'] },
})

export const postActionTargetsGetHandler = defineHandler({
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
      'ActionTargetArns?': type(NonEmptyStringSchema)
        .array()
        .describe('A list of custom action target ARNs for the custom action targets to retrieve.'),
      'NextToken?': type('string').describe(
        '<p>The token that is required for pagination. On your first call to the <code>DescribeActionTargets</code> operation, set the value of this parameter to <code>NULL</code>.</p> <p>For subsequent calls to the operation, to continue listing data, set the value of this parameter to the value returned from the previous response.</p>',
      ),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 100').describe(
        'The maximum number of results to return.',
      ),
    })['~standard'],
  },
  response: { '~standard': DescribeActionTargetsResponseSchema['~standard'] },
})

export const postFindingAggregatorCreateHandler = defineHandler({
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
      RegionLinkingMode: type('string')
        .and(/.*\S.*/)
        .describe(
          '<p>Indicates whether to aggregate findings from all of the available Regions in the current partition. Also determines whether to automatically aggregate findings from new Regions as Security Hub supports them and you opt into them.</p> <p>The selected option also determines how to use the Regions provided in the Regions list.</p> <p>The options are as follows:</p> <ul> <li> <p> <code>ALL_REGIONS</code> - Indicates to aggregate findings from all of the Regions where Security Hub is enabled. When you choose this option, Security Hub also automatically aggregates findings from new Regions as Security Hub supports them and you opt into them. </p> </li> <li> <p> <code>ALL_REGIONS_EXCEPT_SPECIFIED</code> - Indicates to aggregate findings from all of the Regions where Security Hub is enabled, except for the Regions listed in the <code>Regions</code> parameter. When you choose this option, Security Hub also automatically aggregates findings from new Regions as Security Hub supports them and you opt into them. </p> </li> <li> <p> <code>SPECIFIED_REGIONS</code> - Indicates to aggregate findings only from the Regions listed in the <code>Regions</code> parameter. Security Hub does not automatically aggregate findings from new Regions. </p> </li> </ul>',
        ),
      'Regions?': type(NonEmptyStringSchema)
        .array()
        .describe(
          '<p>If <code>RegionLinkingMode</code> is <code>ALL_REGIONS_EXCEPT_SPECIFIED</code>, then this is a space-separated list of Regions that do not aggregate findings to the aggregation Region.</p> <p>If <code>RegionLinkingMode</code> is <code>SPECIFIED_REGIONS</code>, then this is a space-separated list of Regions that do aggregate findings to the aggregation Region. </p>',
        ),
    })['~standard'],
  },
  response: { '~standard': CreateFindingAggregatorResponseSchema['~standard'] },
})

export const deleteFindingAggregatorDeleteFindingAggregatorArnHandler = defineHandler({
  param: { '~standard': type({ FindingAggregatorArn: type('string').and(/.*\S.*/) })['~standard'] },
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
  response: { '~standard': DeleteFindingAggregatorResponseSchema['~standard'] },
})

export const getFindingAggregatorGetFindingAggregatorArnHandler = defineHandler({
  param: { '~standard': type({ FindingAggregatorArn: type('string').and(/.*\S.*/) })['~standard'] },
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
  response: { '~standard': GetFindingAggregatorResponseSchema['~standard'] },
})

export const getFindingAggregatorListHandler = defineHandler({
  query: {
    '~standard': type({
      'NextToken?': 'string',
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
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
  response: { '~standard': ListFindingAggregatorsResponseSchema['~standard'] },
})

export const patchFindingAggregatorUpdateHandler = defineHandler({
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
      FindingAggregatorArn: type('string')
        .and(/.*\S.*/)
        .describe(
          'The ARN of the finding aggregator. To obtain the ARN, use <code>ListFindingAggregators</code>.',
        ),
      RegionLinkingMode: type('string')
        .and(/.*\S.*/)
        .describe(
          '<p>Indicates whether to aggregate findings from all of the available Regions in the current partition. Also determines whether to automatically aggregate findings from new Regions as Security Hub supports them and you opt into them.</p> <p>The selected option also determines how to use the Regions provided in the Regions list.</p> <p>The options are as follows:</p> <ul> <li> <p> <code>ALL_REGIONS</code> - Indicates to aggregate findings from all of the Regions where Security Hub is enabled. When you choose this option, Security Hub also automatically aggregates findings from new Regions as Security Hub supports them and you opt into them. </p> </li> <li> <p> <code>ALL_REGIONS_EXCEPT_SPECIFIED</code> - Indicates to aggregate findings from all of the Regions where Security Hub is enabled, except for the Regions listed in the <code>Regions</code> parameter. When you choose this option, Security Hub also automatically aggregates findings from new Regions as Security Hub supports them and you opt into them. </p> </li> <li> <p> <code>SPECIFIED_REGIONS</code> - Indicates to aggregate findings only from the Regions listed in the <code>Regions</code> parameter. Security Hub does not automatically aggregate findings from new Regions. </p> </li> </ul>',
        ),
      'Regions?': type(NonEmptyStringSchema)
        .array()
        .describe(
          '<p>If <code>RegionLinkingMode</code> is <code>ALL_REGIONS_EXCEPT_SPECIFIED</code>, then this is a space-separated list of Regions that do not aggregate findings to the aggregation Region.</p> <p>If <code>RegionLinkingMode</code> is <code>SPECIFIED_REGIONS</code>, then this is a space-separated list of Regions that do aggregate findings to the aggregation Region.</p>',
        ),
    })['~standard'],
  },
  response: { '~standard': UpdateFindingAggregatorResponseSchema['~standard'] },
})

export const postInsightsHandler = defineHandler({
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
      Name: type('string')
        .and(/.*\S.*/)
        .describe('The name of the custom insight to create.'),
      Filters: type({
        'ProductArn?': type(StringFilterListSchema).and(
          type('unknown').describe(
            "The ARN generated by Security Hub that uniquely identifies a third-party company (security findings provider) after this provider's product (solution that generates findings) is registered with Security Hub.",
          ),
        ),
        'AwsAccountId?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'The Amazon Web Services account ID that a finding is generated in.',
          ),
        ),
        'Id?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'The security findings provider-specific identifier for a finding.',
          ),
        ),
        'GeneratorId?': type(StringFilterListSchema).and(
          type('unknown').describe(
            "The identifier for the solution-specific component (a discrete unit of logic) that generated a finding. In various security-findings providers' solutions, this generator can be called a rule, a check, a detector, a plugin, etc.",
          ),
        ),
        'Region?': type(StringFilterListSchema).and(
          type('unknown').describe('The Region from which the finding was generated.'),
        ),
        'Type?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'A finding type in the format of <code>namespace/category/classifier</code> that classifies a finding.',
          ),
        ),
        'FirstObservedAt?': type(DateFilterListSchema).and(
          type('unknown').describe(
            '<p>An ISO8601-formatted timestamp that indicates when the security-findings provider first observed the potential security issue that a finding captured.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
          ),
        ),
        'LastObservedAt?': type(DateFilterListSchema).and(
          type('unknown').describe(
            '<p>An ISO8601-formatted timestamp that indicates when the security-findings provider most recently observed the potential security issue that a finding captured.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
          ),
        ),
        'CreatedAt?': type(DateFilterListSchema).and(
          type('unknown').describe(
            '<p>An ISO8601-formatted timestamp that indicates when the security-findings provider captured the potential security issue that a finding captured.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
          ),
        ),
        'UpdatedAt?': type(DateFilterListSchema).and(
          type('unknown').describe(
            '<p>An ISO8601-formatted timestamp that indicates when the security-findings provider last updated the finding record. </p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
          ),
        ),
        'SeverityProduct?': type(NumberFilterListSchema).and(
          type('unknown').describe(
            "The native severity as defined by the security-findings provider's solution that generated the finding.This filter is deprecated. Instead, use FindingProviderSeverityOriginal.",
          ),
        ),
        'SeverityNormalized?': type(NumberFilterListSchema).and(
          type('unknown').describe(
            'The normalized severity of a finding.This filter is deprecated. Instead, use SeverityLabel or FindingProviderFieldsSeverityLabel.',
          ),
        ),
        'SeverityLabel?': type(StringFilterListSchema).and(
          type('unknown').describe("The label of a finding's severity."),
        ),
        'Confidence?': type(NumberFilterListSchema).and(
          type('unknown').describe(
            "<p>A finding's confidence. Confidence is defined as the likelihood that a finding accurately identifies the behavior or issue that it was intended to identify.</p> <p>Confidence is scored on a 0-100 basis using a ratio scale, where 0 means zero percent confidence and 100 means 100 percent confidence.</p>",
          ),
        ),
        'Criticality?': type(NumberFilterListSchema).and(
          type('unknown').describe(
            '<p>The level of importance assigned to the resources associated with the finding.</p> <p>A score of 0 means that the underlying resources have no criticality, and a score of 100 is reserved for the most critical resources.</p>',
          ),
        ),
        'Title?': type(StringFilterListSchema).and(type('unknown').describe("A finding's title.")),
        'Description?': type(StringFilterListSchema).and(
          type('unknown').describe("A finding's description."),
        ),
        'RecommendationText?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'The recommendation of what to do about the issue described in a finding.',
          ),
        ),
        'SourceUrl?': type(StringFilterListSchema).and(
          type('unknown').describe(
            "A URL that links to a page about the current finding in the security-findings provider's solution.",
          ),
        ),
        'ProductFields?': type(MapFilterListSchema).and(
          type('unknown').describe(
            "A data type where security-findings providers can include additional solution-specific details that aren't part of the defined <code>AwsSecurityFinding</code> format.",
          ),
        ),
        'ProductName?': type(StringFilterListSchema).and(
          type('unknown').describe('The name of the solution (product) that generates findings.'),
        ),
        'CompanyName?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'The name of the findings provider (company) that owns the solution (product) that generates findings.',
          ),
        ),
        'UserDefinedFields?': type(MapFilterListSchema).and(
          type('unknown').describe(
            'A list of name/value string pairs associated with the finding. These are custom, user-defined fields added to a finding. ',
          ),
        ),
        'MalwareName?': type(StringFilterListSchema).and(
          type('unknown').describe('The name of the malware that was observed.'),
        ),
        'MalwareType?': type(StringFilterListSchema).and(
          type('unknown').describe('The type of the malware that was observed.'),
        ),
        'MalwarePath?': type(StringFilterListSchema).and(
          type('unknown').describe('The filesystem path of the malware that was observed.'),
        ),
        'MalwareState?': type(StringFilterListSchema).and(
          type('unknown').describe('The state of the malware that was observed.'),
        ),
        'NetworkDirection?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'Indicates the direction of network traffic associated with a finding.',
          ),
        ),
        'NetworkProtocol?': type(StringFilterListSchema).and(
          type('unknown').describe('The protocol of network-related information about a finding.'),
        ),
        'NetworkSourceIpV4?': type(IpFilterListSchema).and(
          type('unknown').describe(
            'The source IPv4 address of network-related information about a finding.',
          ),
        ),
        'NetworkSourceIpV6?': type(IpFilterListSchema).and(
          type('unknown').describe(
            'The source IPv6 address of network-related information about a finding.',
          ),
        ),
        'NetworkSourcePort?': type(NumberFilterListSchema).and(
          type('unknown').describe(
            'The source port of network-related information about a finding.',
          ),
        ),
        'NetworkSourceDomain?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'The source domain of network-related information about a finding.',
          ),
        ),
        'NetworkSourceMac?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'The source media access control (MAC) address of network-related information about a finding.',
          ),
        ),
        'NetworkDestinationIpV4?': type(IpFilterListSchema).and(
          type('unknown').describe(
            'The destination IPv4 address of network-related information about a finding.',
          ),
        ),
        'NetworkDestinationIpV6?': type(IpFilterListSchema).and(
          type('unknown').describe(
            'The destination IPv6 address of network-related information about a finding.',
          ),
        ),
        'NetworkDestinationPort?': type(NumberFilterListSchema).and(
          type('unknown').describe(
            'The destination port of network-related information about a finding.',
          ),
        ),
        'NetworkDestinationDomain?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'The destination domain of network-related information about a finding.',
          ),
        ),
        'ProcessName?': type(StringFilterListSchema).and(
          type('unknown').describe('The name of the process.'),
        ),
        'ProcessPath?': type(StringFilterListSchema).and(
          type('unknown').describe('The path to the process executable.'),
        ),
        'ProcessPid?': type(NumberFilterListSchema).and(
          type('unknown').describe('The process ID.'),
        ),
        'ProcessParentPid?': type(NumberFilterListSchema).and(
          type('unknown').describe(
            'The parent process ID. This field accepts positive integers between <code>O</code> and <code>2147483647</code>.',
          ),
        ),
        'ProcessLaunchedAt?': type(DateFilterListSchema).and(
          type('unknown').describe(
            '<p>A timestamp that identifies when the process was launched.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
          ),
        ),
        'ProcessTerminatedAt?': type(DateFilterListSchema).and(
          type('unknown').describe(
            '<p>A timestamp that identifies when the process was terminated.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
          ),
        ),
        'ThreatIntelIndicatorType?': type(StringFilterListSchema).and(
          type('unknown').describe('The type of a threat intelligence indicator.'),
        ),
        'ThreatIntelIndicatorValue?': type(StringFilterListSchema).and(
          type('unknown').describe('The value of a threat intelligence indicator.'),
        ),
        'ThreatIntelIndicatorCategory?': type(StringFilterListSchema).and(
          type('unknown').describe('The category of a threat intelligence indicator.'),
        ),
        'ThreatIntelIndicatorLastObservedAt?': type(DateFilterListSchema).and(
          type('unknown').describe(
            'A timestamp that identifies the last observation of a threat intelligence indicator.',
          ),
        ),
        'ThreatIntelIndicatorSource?': type(StringFilterListSchema).and(
          type('unknown').describe('The source of the threat intelligence.'),
        ),
        'ThreatIntelIndicatorSourceUrl?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'The URL for more details from the source of the threat intelligence.',
          ),
        ),
        'ResourceType?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'Specifies the type of the resource that details are provided for.',
          ),
        ),
        'ResourceId?': type(StringFilterListSchema).and(
          type('unknown').describe('The canonical identifier for the given resource type.'),
        ),
        'ResourcePartition?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'The canonical Amazon Web Services partition name that the Region is assigned to.',
          ),
        ),
        'ResourceRegion?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'The canonical Amazon Web Services external Region name where this resource is located.',
          ),
        ),
        'ResourceTags?': type(MapFilterListSchema).and(
          type('unknown').describe(
            'A list of Amazon Web Services tags associated with a resource at the time the finding was processed.',
          ),
        ),
        'ResourceAwsEc2InstanceType?': type(StringFilterListSchema).and(
          type('unknown').describe('The instance type of the instance.'),
        ),
        'ResourceAwsEc2InstanceImageId?': type(StringFilterListSchema).and(
          type('unknown').describe('The Amazon Machine Image (AMI) ID of the instance.'),
        ),
        'ResourceAwsEc2InstanceIpV4Addresses?': type(IpFilterListSchema).and(
          type('unknown').describe('The IPv4 addresses associated with the instance.'),
        ),
        'ResourceAwsEc2InstanceIpV6Addresses?': type(IpFilterListSchema).and(
          type('unknown').describe('The IPv6 addresses associated with the instance.'),
        ),
        'ResourceAwsEc2InstanceKeyName?': type(StringFilterListSchema).and(
          type('unknown').describe('The key name associated with the instance.'),
        ),
        'ResourceAwsEc2InstanceIamInstanceProfileArn?': type(StringFilterListSchema).and(
          type('unknown').describe('The IAM profile ARN of the instance.'),
        ),
        'ResourceAwsEc2InstanceVpcId?': type(StringFilterListSchema).and(
          type('unknown').describe('The identifier of the VPC that the instance was launched in.'),
        ),
        'ResourceAwsEc2InstanceSubnetId?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'The identifier of the subnet that the instance was launched in.',
          ),
        ),
        'ResourceAwsEc2InstanceLaunchedAt?': type(DateFilterListSchema).and(
          type('unknown').describe('The date and time the instance was launched.'),
        ),
        'ResourceAwsS3BucketOwnerId?': type(StringFilterListSchema).and(
          type('unknown').describe('The canonical user ID of the owner of the S3 bucket.'),
        ),
        'ResourceAwsS3BucketOwnerName?': type(StringFilterListSchema).and(
          type('unknown').describe('The display name of the owner of the S3 bucket.'),
        ),
        'ResourceAwsIamAccessKeyUserName?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'The user associated with the IAM access key related to a finding.This filter is deprecated. Instead, use ResourceAwsIamAccessKeyPrincipalName.',
          ),
        ),
        'ResourceAwsIamAccessKeyPrincipalName?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'The name of the principal that is associated with an IAM access key.',
          ),
        ),
        'ResourceAwsIamAccessKeyStatus?': type(StringFilterListSchema).and(
          type('unknown').describe('The status of the IAM access key related to a finding.'),
        ),
        'ResourceAwsIamAccessKeyCreatedAt?': type(DateFilterListSchema).and(
          type('unknown').describe(
            'The creation date/time of the IAM access key related to a finding.',
          ),
        ),
        'ResourceAwsIamUserUserName?': type(StringFilterListSchema).and(
          type('unknown').describe('The name of an IAM user.'),
        ),
        'ResourceContainerName?': type(StringFilterListSchema).and(
          type('unknown').describe('The name of the container related to a finding.'),
        ),
        'ResourceContainerImageId?': type(StringFilterListSchema).and(
          type('unknown').describe('The identifier of the image related to a finding.'),
        ),
        'ResourceContainerImageName?': type(StringFilterListSchema).and(
          type('unknown').describe('The name of the image related to a finding.'),
        ),
        'ResourceContainerLaunchedAt?': type(DateFilterListSchema).and(
          type('unknown').describe(
            '<p>A timestamp that identifies when the container was started.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
          ),
        ),
        'ResourceDetailsOther?': type(MapFilterListSchema).and(
          type('unknown').describe(
            "The details of a resource that doesn't have a specific subfield for the resource type defined.",
          ),
        ),
        'ComplianceStatus?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'Exclusive to findings that are generated as the result of a check run against a specific rule in a supported standard, such as CIS Amazon Web Services Foundations. Contains security standard-related finding details.',
          ),
        ),
        'VerificationState?': type(StringFilterListSchema).and(
          type('unknown').describe('The veracity of a finding.'),
        ),
        'WorkflowState?': type(StringFilterListSchema).and(
          type('unknown').describe(
            '<p>The workflow state of a finding.</p> <p>Note that this field is deprecated. To search for a finding based on its workflow status, use <code>WorkflowStatus</code>.</p>',
          ),
        ),
        'WorkflowStatus?': type(StringFilterListSchema).and(
          type('unknown').describe(
            '<p>The status of the investigation into a finding. Allowed values are the following.</p> <ul> <li> <p> <code>NEW</code> - The initial state of a finding, before it is reviewed.</p> <p>Security Hub also resets the workflow status from <code>NOTIFIED</code> or <code>RESOLVED</code> to <code>NEW</code> in the following cases:</p> <ul> <li> <p> <code>RecordState</code> changes from <code>ARCHIVED</code> to <code>ACTIVE</code>.</p> </li> <li> <p> <code>Compliance.Status</code> changes from <code>PASSED</code> to either <code>WARNING</code>, <code>FAILED</code>, or <code>NOT_AVAILABLE</code>.</p> </li> </ul> </li> <li> <p> <code>NOTIFIED</code> - Indicates that the resource owner has been notified about the security issue. Used when the initial reviewer is not the resource owner, and needs intervention from the resource owner.</p> <p>If one of the following occurs, the workflow status is changed automatically from <code>NOTIFIED</code> to <code>NEW</code>:</p> <ul> <li> <p> <code>RecordState</code> changes from <code>ARCHIVED</code> to <code>ACTIVE</code>.</p> </li> <li> <p> <code>Compliance.Status</code> changes from <code>PASSED</code> to <code>FAILED</code>, <code>WARNING</code>, or <code>NOT_AVAILABLE</code>.</p> </li> </ul> </li> <li> <p> <code>SUPPRESSED</code> - Indicates that you reviewed the finding and do not believe that any action is needed.</p> <p>The workflow status of a <code>SUPPRESSED</code> finding does not change if <code>RecordState</code> changes from <code>ARCHIVED</code> to <code>ACTIVE</code>.</p> </li> <li> <p> <code>RESOLVED</code> - The finding was reviewed and remediated and is now considered resolved. </p> <p>The finding remains <code>RESOLVED</code> unless one of the following occurs:</p> <ul> <li> <p> <code>RecordState</code> changes from <code>ARCHIVED</code> to <code>ACTIVE</code>.</p> </li> <li> <p> <code>Compliance.Status</code> changes from <code>PASSED</code> to <code>FAILED</code>, <code>WARNING</code>, or <code>NOT_AVAILABLE</code>.</p> </li> </ul> <p>In those cases, the workflow status is automatically reset to <code>NEW</code>.</p> <p>For findings from controls, if <code>Compliance.Status</code> is <code>PASSED</code>, then Security Hub automatically sets the workflow status to <code>RESOLVED</code>.</p> </li> </ul>',
          ),
        ),
        'RecordState?': type(StringFilterListSchema).and(
          type('unknown').describe('The updated record state for the finding.'),
        ),
        'RelatedFindingsProductArn?': type(StringFilterListSchema).and(
          type('unknown').describe('The ARN of the solution that generated a related finding.'),
        ),
        'RelatedFindingsId?': type(StringFilterListSchema).and(
          type('unknown').describe('The solution-generated identifier for a related finding.'),
        ),
        'NoteText?': type(StringFilterListSchema).and(
          type('unknown').describe('The text of a note.'),
        ),
        'NoteUpdatedAt?': type(DateFilterListSchema).and(
          type('unknown').describe('The timestamp of when the note was updated.'),
        ),
        'NoteUpdatedBy?': type(StringFilterListSchema).and(
          type('unknown').describe('The principal that created a note.'),
        ),
        'Keyword?': type(KeywordFilterListSchema).and(
          type('unknown').describe('A keyword for a finding.The Keyword property is deprecated.'),
        ),
        'FindingProviderFieldsConfidence?': type(NumberFilterListSchema).and(
          type('unknown').describe(
            '<p>The finding provider value for the finding confidence. Confidence is defined as the likelihood that a finding accurately identifies the behavior or issue that it was intended to identify.</p> <p>Confidence is scored on a 0-100 basis using a ratio scale, where 0 means zero percent confidence and 100 means 100 percent confidence.</p>',
          ),
        ),
        'FindingProviderFieldsCriticality?': type(NumberFilterListSchema).and(
          type('unknown').describe(
            '<p>The finding provider value for the level of importance assigned to the resources associated with the findings.</p> <p>A score of 0 means that the underlying resources have no criticality, and a score of 100 is reserved for the most critical resources. </p>',
          ),
        ),
        'FindingProviderFieldsRelatedFindingsId?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'The finding identifier of a related finding that is identified by the finding provider.',
          ),
        ),
        'FindingProviderFieldsRelatedFindingsProductArn?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'The ARN of the solution that generated a related finding that is identified by the finding provider.',
          ),
        ),
        'FindingProviderFieldsSeverityLabel?': type(StringFilterListSchema).and(
          type('unknown').describe('The finding provider value for the severity label.'),
        ),
        'FindingProviderFieldsSeverityOriginal?': type(StringFilterListSchema).and(
          type('unknown').describe("The finding provider's original value for the severity."),
        ),
        'FindingProviderFieldsTypes?': type(StringFilterListSchema).and(
          type('unknown').describe(
            '<p>One or more finding types that the finding provider assigned to the finding. Uses the format of <code>namespace/category/classifier</code> that classify a finding.</p> <p>Valid namespace values are: Software and Configuration Checks | TTPs | Effects | Unusual Behaviors | Sensitive Data Identifications</p>',
          ),
        ),
        'Sample?': type(BooleanFilterListSchema).and(
          type('unknown').describe(
            'Indicates whether or not sample findings are included in the filter results.',
          ),
        ),
        'ComplianceSecurityControlId?': type(StringFilterListSchema).and(
          type('unknown').describe(
            ' The unique identifier of a control across standards. Values for this field typically consist of an Amazon Web Service and a number, such as APIGateway.5. ',
          ),
        ),
        'ComplianceAssociatedStandardsId?': type(StringFilterListSchema).and(
          type('unknown').describe(
            ' The unique identifier of a standard in which a control is enabled. This field consists of the resource portion of the Amazon Resource Name (ARN) returned for a standard in the <a href="https://docs.aws.amazon.com/securityhub/1.0/APIReference/API_DescribeStandards.html">DescribeStandards</a> API response. ',
          ),
        ),
      }).describe(
        '<p>A collection of attributes that are applied to all active Security Hub-aggregated findings and that result in a subset of findings that are included in this insight.</p> <p>You can filter by up to 10 finding attributes. For each attribute, you can provide up to 20 filter values.</p>',
      ),
      GroupByAttribute: type('string')
        .and(/.*\S.*/)
        .describe(
          'The attribute used to group the findings for the insight. The grouping attribute identifies the type of item that the insight applies to. For example, if an insight is grouped by resource identifier, then the insight produces a list of resource identifiers.',
        ),
    })['~standard'],
  },
  response: { '~standard': CreateInsightResponseSchema['~standard'] },
})

export const deleteInsightsInsightArnHandler = defineHandler({
  param: { '~standard': type({ InsightArn: type('string').and(/.*\S.*/) })['~standard'] },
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
  response: { '~standard': DeleteInsightResponseSchema['~standard'] },
})

export const patchInsightsInsightArnHandler = defineHandler({
  param: { '~standard': type({ InsightArn: type('string').and(/.*\S.*/) })['~standard'] },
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
      'Name?': type('string')
        .and(/.*\S.*/)
        .describe('The updated name for the insight.'),
      'Filters?': type({
        'ProductArn?': type(StringFilterListSchema).and(
          type('unknown').describe(
            "The ARN generated by Security Hub that uniquely identifies a third-party company (security findings provider) after this provider's product (solution that generates findings) is registered with Security Hub.",
          ),
        ),
        'AwsAccountId?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'The Amazon Web Services account ID that a finding is generated in.',
          ),
        ),
        'Id?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'The security findings provider-specific identifier for a finding.',
          ),
        ),
        'GeneratorId?': type(StringFilterListSchema).and(
          type('unknown').describe(
            "The identifier for the solution-specific component (a discrete unit of logic) that generated a finding. In various security-findings providers' solutions, this generator can be called a rule, a check, a detector, a plugin, etc.",
          ),
        ),
        'Region?': type(StringFilterListSchema).and(
          type('unknown').describe('The Region from which the finding was generated.'),
        ),
        'Type?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'A finding type in the format of <code>namespace/category/classifier</code> that classifies a finding.',
          ),
        ),
        'FirstObservedAt?': type(DateFilterListSchema).and(
          type('unknown').describe(
            '<p>An ISO8601-formatted timestamp that indicates when the security-findings provider first observed the potential security issue that a finding captured.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
          ),
        ),
        'LastObservedAt?': type(DateFilterListSchema).and(
          type('unknown').describe(
            '<p>An ISO8601-formatted timestamp that indicates when the security-findings provider most recently observed the potential security issue that a finding captured.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
          ),
        ),
        'CreatedAt?': type(DateFilterListSchema).and(
          type('unknown').describe(
            '<p>An ISO8601-formatted timestamp that indicates when the security-findings provider captured the potential security issue that a finding captured.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
          ),
        ),
        'UpdatedAt?': type(DateFilterListSchema).and(
          type('unknown').describe(
            '<p>An ISO8601-formatted timestamp that indicates when the security-findings provider last updated the finding record. </p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
          ),
        ),
        'SeverityProduct?': type(NumberFilterListSchema).and(
          type('unknown').describe(
            "The native severity as defined by the security-findings provider's solution that generated the finding.This filter is deprecated. Instead, use FindingProviderSeverityOriginal.",
          ),
        ),
        'SeverityNormalized?': type(NumberFilterListSchema).and(
          type('unknown').describe(
            'The normalized severity of a finding.This filter is deprecated. Instead, use SeverityLabel or FindingProviderFieldsSeverityLabel.',
          ),
        ),
        'SeverityLabel?': type(StringFilterListSchema).and(
          type('unknown').describe("The label of a finding's severity."),
        ),
        'Confidence?': type(NumberFilterListSchema).and(
          type('unknown').describe(
            "<p>A finding's confidence. Confidence is defined as the likelihood that a finding accurately identifies the behavior or issue that it was intended to identify.</p> <p>Confidence is scored on a 0-100 basis using a ratio scale, where 0 means zero percent confidence and 100 means 100 percent confidence.</p>",
          ),
        ),
        'Criticality?': type(NumberFilterListSchema).and(
          type('unknown').describe(
            '<p>The level of importance assigned to the resources associated with the finding.</p> <p>A score of 0 means that the underlying resources have no criticality, and a score of 100 is reserved for the most critical resources.</p>',
          ),
        ),
        'Title?': type(StringFilterListSchema).and(type('unknown').describe("A finding's title.")),
        'Description?': type(StringFilterListSchema).and(
          type('unknown').describe("A finding's description."),
        ),
        'RecommendationText?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'The recommendation of what to do about the issue described in a finding.',
          ),
        ),
        'SourceUrl?': type(StringFilterListSchema).and(
          type('unknown').describe(
            "A URL that links to a page about the current finding in the security-findings provider's solution.",
          ),
        ),
        'ProductFields?': type(MapFilterListSchema).and(
          type('unknown').describe(
            "A data type where security-findings providers can include additional solution-specific details that aren't part of the defined <code>AwsSecurityFinding</code> format.",
          ),
        ),
        'ProductName?': type(StringFilterListSchema).and(
          type('unknown').describe('The name of the solution (product) that generates findings.'),
        ),
        'CompanyName?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'The name of the findings provider (company) that owns the solution (product) that generates findings.',
          ),
        ),
        'UserDefinedFields?': type(MapFilterListSchema).and(
          type('unknown').describe(
            'A list of name/value string pairs associated with the finding. These are custom, user-defined fields added to a finding. ',
          ),
        ),
        'MalwareName?': type(StringFilterListSchema).and(
          type('unknown').describe('The name of the malware that was observed.'),
        ),
        'MalwareType?': type(StringFilterListSchema).and(
          type('unknown').describe('The type of the malware that was observed.'),
        ),
        'MalwarePath?': type(StringFilterListSchema).and(
          type('unknown').describe('The filesystem path of the malware that was observed.'),
        ),
        'MalwareState?': type(StringFilterListSchema).and(
          type('unknown').describe('The state of the malware that was observed.'),
        ),
        'NetworkDirection?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'Indicates the direction of network traffic associated with a finding.',
          ),
        ),
        'NetworkProtocol?': type(StringFilterListSchema).and(
          type('unknown').describe('The protocol of network-related information about a finding.'),
        ),
        'NetworkSourceIpV4?': type(IpFilterListSchema).and(
          type('unknown').describe(
            'The source IPv4 address of network-related information about a finding.',
          ),
        ),
        'NetworkSourceIpV6?': type(IpFilterListSchema).and(
          type('unknown').describe(
            'The source IPv6 address of network-related information about a finding.',
          ),
        ),
        'NetworkSourcePort?': type(NumberFilterListSchema).and(
          type('unknown').describe(
            'The source port of network-related information about a finding.',
          ),
        ),
        'NetworkSourceDomain?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'The source domain of network-related information about a finding.',
          ),
        ),
        'NetworkSourceMac?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'The source media access control (MAC) address of network-related information about a finding.',
          ),
        ),
        'NetworkDestinationIpV4?': type(IpFilterListSchema).and(
          type('unknown').describe(
            'The destination IPv4 address of network-related information about a finding.',
          ),
        ),
        'NetworkDestinationIpV6?': type(IpFilterListSchema).and(
          type('unknown').describe(
            'The destination IPv6 address of network-related information about a finding.',
          ),
        ),
        'NetworkDestinationPort?': type(NumberFilterListSchema).and(
          type('unknown').describe(
            'The destination port of network-related information about a finding.',
          ),
        ),
        'NetworkDestinationDomain?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'The destination domain of network-related information about a finding.',
          ),
        ),
        'ProcessName?': type(StringFilterListSchema).and(
          type('unknown').describe('The name of the process.'),
        ),
        'ProcessPath?': type(StringFilterListSchema).and(
          type('unknown').describe('The path to the process executable.'),
        ),
        'ProcessPid?': type(NumberFilterListSchema).and(
          type('unknown').describe('The process ID.'),
        ),
        'ProcessParentPid?': type(NumberFilterListSchema).and(
          type('unknown').describe(
            'The parent process ID. This field accepts positive integers between <code>O</code> and <code>2147483647</code>.',
          ),
        ),
        'ProcessLaunchedAt?': type(DateFilterListSchema).and(
          type('unknown').describe(
            '<p>A timestamp that identifies when the process was launched.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
          ),
        ),
        'ProcessTerminatedAt?': type(DateFilterListSchema).and(
          type('unknown').describe(
            '<p>A timestamp that identifies when the process was terminated.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
          ),
        ),
        'ThreatIntelIndicatorType?': type(StringFilterListSchema).and(
          type('unknown').describe('The type of a threat intelligence indicator.'),
        ),
        'ThreatIntelIndicatorValue?': type(StringFilterListSchema).and(
          type('unknown').describe('The value of a threat intelligence indicator.'),
        ),
        'ThreatIntelIndicatorCategory?': type(StringFilterListSchema).and(
          type('unknown').describe('The category of a threat intelligence indicator.'),
        ),
        'ThreatIntelIndicatorLastObservedAt?': type(DateFilterListSchema).and(
          type('unknown').describe(
            'A timestamp that identifies the last observation of a threat intelligence indicator.',
          ),
        ),
        'ThreatIntelIndicatorSource?': type(StringFilterListSchema).and(
          type('unknown').describe('The source of the threat intelligence.'),
        ),
        'ThreatIntelIndicatorSourceUrl?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'The URL for more details from the source of the threat intelligence.',
          ),
        ),
        'ResourceType?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'Specifies the type of the resource that details are provided for.',
          ),
        ),
        'ResourceId?': type(StringFilterListSchema).and(
          type('unknown').describe('The canonical identifier for the given resource type.'),
        ),
        'ResourcePartition?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'The canonical Amazon Web Services partition name that the Region is assigned to.',
          ),
        ),
        'ResourceRegion?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'The canonical Amazon Web Services external Region name where this resource is located.',
          ),
        ),
        'ResourceTags?': type(MapFilterListSchema).and(
          type('unknown').describe(
            'A list of Amazon Web Services tags associated with a resource at the time the finding was processed.',
          ),
        ),
        'ResourceAwsEc2InstanceType?': type(StringFilterListSchema).and(
          type('unknown').describe('The instance type of the instance.'),
        ),
        'ResourceAwsEc2InstanceImageId?': type(StringFilterListSchema).and(
          type('unknown').describe('The Amazon Machine Image (AMI) ID of the instance.'),
        ),
        'ResourceAwsEc2InstanceIpV4Addresses?': type(IpFilterListSchema).and(
          type('unknown').describe('The IPv4 addresses associated with the instance.'),
        ),
        'ResourceAwsEc2InstanceIpV6Addresses?': type(IpFilterListSchema).and(
          type('unknown').describe('The IPv6 addresses associated with the instance.'),
        ),
        'ResourceAwsEc2InstanceKeyName?': type(StringFilterListSchema).and(
          type('unknown').describe('The key name associated with the instance.'),
        ),
        'ResourceAwsEc2InstanceIamInstanceProfileArn?': type(StringFilterListSchema).and(
          type('unknown').describe('The IAM profile ARN of the instance.'),
        ),
        'ResourceAwsEc2InstanceVpcId?': type(StringFilterListSchema).and(
          type('unknown').describe('The identifier of the VPC that the instance was launched in.'),
        ),
        'ResourceAwsEc2InstanceSubnetId?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'The identifier of the subnet that the instance was launched in.',
          ),
        ),
        'ResourceAwsEc2InstanceLaunchedAt?': type(DateFilterListSchema).and(
          type('unknown').describe('The date and time the instance was launched.'),
        ),
        'ResourceAwsS3BucketOwnerId?': type(StringFilterListSchema).and(
          type('unknown').describe('The canonical user ID of the owner of the S3 bucket.'),
        ),
        'ResourceAwsS3BucketOwnerName?': type(StringFilterListSchema).and(
          type('unknown').describe('The display name of the owner of the S3 bucket.'),
        ),
        'ResourceAwsIamAccessKeyUserName?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'The user associated with the IAM access key related to a finding.This filter is deprecated. Instead, use ResourceAwsIamAccessKeyPrincipalName.',
          ),
        ),
        'ResourceAwsIamAccessKeyPrincipalName?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'The name of the principal that is associated with an IAM access key.',
          ),
        ),
        'ResourceAwsIamAccessKeyStatus?': type(StringFilterListSchema).and(
          type('unknown').describe('The status of the IAM access key related to a finding.'),
        ),
        'ResourceAwsIamAccessKeyCreatedAt?': type(DateFilterListSchema).and(
          type('unknown').describe(
            'The creation date/time of the IAM access key related to a finding.',
          ),
        ),
        'ResourceAwsIamUserUserName?': type(StringFilterListSchema).and(
          type('unknown').describe('The name of an IAM user.'),
        ),
        'ResourceContainerName?': type(StringFilterListSchema).and(
          type('unknown').describe('The name of the container related to a finding.'),
        ),
        'ResourceContainerImageId?': type(StringFilterListSchema).and(
          type('unknown').describe('The identifier of the image related to a finding.'),
        ),
        'ResourceContainerImageName?': type(StringFilterListSchema).and(
          type('unknown').describe('The name of the image related to a finding.'),
        ),
        'ResourceContainerLaunchedAt?': type(DateFilterListSchema).and(
          type('unknown').describe(
            '<p>A timestamp that identifies when the container was started.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
          ),
        ),
        'ResourceDetailsOther?': type(MapFilterListSchema).and(
          type('unknown').describe(
            "The details of a resource that doesn't have a specific subfield for the resource type defined.",
          ),
        ),
        'ComplianceStatus?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'Exclusive to findings that are generated as the result of a check run against a specific rule in a supported standard, such as CIS Amazon Web Services Foundations. Contains security standard-related finding details.',
          ),
        ),
        'VerificationState?': type(StringFilterListSchema).and(
          type('unknown').describe('The veracity of a finding.'),
        ),
        'WorkflowState?': type(StringFilterListSchema).and(
          type('unknown').describe(
            '<p>The workflow state of a finding.</p> <p>Note that this field is deprecated. To search for a finding based on its workflow status, use <code>WorkflowStatus</code>.</p>',
          ),
        ),
        'WorkflowStatus?': type(StringFilterListSchema).and(
          type('unknown').describe(
            '<p>The status of the investigation into a finding. Allowed values are the following.</p> <ul> <li> <p> <code>NEW</code> - The initial state of a finding, before it is reviewed.</p> <p>Security Hub also resets the workflow status from <code>NOTIFIED</code> or <code>RESOLVED</code> to <code>NEW</code> in the following cases:</p> <ul> <li> <p> <code>RecordState</code> changes from <code>ARCHIVED</code> to <code>ACTIVE</code>.</p> </li> <li> <p> <code>Compliance.Status</code> changes from <code>PASSED</code> to either <code>WARNING</code>, <code>FAILED</code>, or <code>NOT_AVAILABLE</code>.</p> </li> </ul> </li> <li> <p> <code>NOTIFIED</code> - Indicates that the resource owner has been notified about the security issue. Used when the initial reviewer is not the resource owner, and needs intervention from the resource owner.</p> <p>If one of the following occurs, the workflow status is changed automatically from <code>NOTIFIED</code> to <code>NEW</code>:</p> <ul> <li> <p> <code>RecordState</code> changes from <code>ARCHIVED</code> to <code>ACTIVE</code>.</p> </li> <li> <p> <code>Compliance.Status</code> changes from <code>PASSED</code> to <code>FAILED</code>, <code>WARNING</code>, or <code>NOT_AVAILABLE</code>.</p> </li> </ul> </li> <li> <p> <code>SUPPRESSED</code> - Indicates that you reviewed the finding and do not believe that any action is needed.</p> <p>The workflow status of a <code>SUPPRESSED</code> finding does not change if <code>RecordState</code> changes from <code>ARCHIVED</code> to <code>ACTIVE</code>.</p> </li> <li> <p> <code>RESOLVED</code> - The finding was reviewed and remediated and is now considered resolved. </p> <p>The finding remains <code>RESOLVED</code> unless one of the following occurs:</p> <ul> <li> <p> <code>RecordState</code> changes from <code>ARCHIVED</code> to <code>ACTIVE</code>.</p> </li> <li> <p> <code>Compliance.Status</code> changes from <code>PASSED</code> to <code>FAILED</code>, <code>WARNING</code>, or <code>NOT_AVAILABLE</code>.</p> </li> </ul> <p>In those cases, the workflow status is automatically reset to <code>NEW</code>.</p> <p>For findings from controls, if <code>Compliance.Status</code> is <code>PASSED</code>, then Security Hub automatically sets the workflow status to <code>RESOLVED</code>.</p> </li> </ul>',
          ),
        ),
        'RecordState?': type(StringFilterListSchema).and(
          type('unknown').describe('The updated record state for the finding.'),
        ),
        'RelatedFindingsProductArn?': type(StringFilterListSchema).and(
          type('unknown').describe('The ARN of the solution that generated a related finding.'),
        ),
        'RelatedFindingsId?': type(StringFilterListSchema).and(
          type('unknown').describe('The solution-generated identifier for a related finding.'),
        ),
        'NoteText?': type(StringFilterListSchema).and(
          type('unknown').describe('The text of a note.'),
        ),
        'NoteUpdatedAt?': type(DateFilterListSchema).and(
          type('unknown').describe('The timestamp of when the note was updated.'),
        ),
        'NoteUpdatedBy?': type(StringFilterListSchema).and(
          type('unknown').describe('The principal that created a note.'),
        ),
        'Keyword?': type(KeywordFilterListSchema).and(
          type('unknown').describe('A keyword for a finding.The Keyword property is deprecated.'),
        ),
        'FindingProviderFieldsConfidence?': type(NumberFilterListSchema).and(
          type('unknown').describe(
            '<p>The finding provider value for the finding confidence. Confidence is defined as the likelihood that a finding accurately identifies the behavior or issue that it was intended to identify.</p> <p>Confidence is scored on a 0-100 basis using a ratio scale, where 0 means zero percent confidence and 100 means 100 percent confidence.</p>',
          ),
        ),
        'FindingProviderFieldsCriticality?': type(NumberFilterListSchema).and(
          type('unknown').describe(
            '<p>The finding provider value for the level of importance assigned to the resources associated with the findings.</p> <p>A score of 0 means that the underlying resources have no criticality, and a score of 100 is reserved for the most critical resources. </p>',
          ),
        ),
        'FindingProviderFieldsRelatedFindingsId?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'The finding identifier of a related finding that is identified by the finding provider.',
          ),
        ),
        'FindingProviderFieldsRelatedFindingsProductArn?': type(StringFilterListSchema).and(
          type('unknown').describe(
            'The ARN of the solution that generated a related finding that is identified by the finding provider.',
          ),
        ),
        'FindingProviderFieldsSeverityLabel?': type(StringFilterListSchema).and(
          type('unknown').describe('The finding provider value for the severity label.'),
        ),
        'FindingProviderFieldsSeverityOriginal?': type(StringFilterListSchema).and(
          type('unknown').describe("The finding provider's original value for the severity."),
        ),
        'FindingProviderFieldsTypes?': type(StringFilterListSchema).and(
          type('unknown').describe(
            '<p>One or more finding types that the finding provider assigned to the finding. Uses the format of <code>namespace/category/classifier</code> that classify a finding.</p> <p>Valid namespace values are: Software and Configuration Checks | TTPs | Effects | Unusual Behaviors | Sensitive Data Identifications</p>',
          ),
        ),
        'Sample?': type(BooleanFilterListSchema).and(
          type('unknown').describe(
            'Indicates whether or not sample findings are included in the filter results.',
          ),
        ),
        'ComplianceSecurityControlId?': type(StringFilterListSchema).and(
          type('unknown').describe(
            ' The unique identifier of a control across standards. Values for this field typically consist of an Amazon Web Service and a number, such as APIGateway.5. ',
          ),
        ),
        'ComplianceAssociatedStandardsId?': type(StringFilterListSchema).and(
          type('unknown').describe(
            ' The unique identifier of a standard in which a control is enabled. This field consists of the resource portion of the Amazon Resource Name (ARN) returned for a standard in the <a href="https://docs.aws.amazon.com/securityhub/1.0/APIReference/API_DescribeStandards.html">DescribeStandards</a> API response. ',
          ),
        ),
      }).describe(
        '<p>A collection of attributes that are applied to all active Security Hub-aggregated findings and that result in a subset of findings that are included in this insight.</p> <p>You can filter by up to 10 finding attributes. For each attribute, you can provide up to 20 filter values.</p>',
      ),
      'GroupByAttribute?': type('string')
        .and(/.*\S.*/)
        .describe('The updated <code>GroupBy</code> attribute that defines this insight.'),
    })['~standard'],
  },
  response: { '~standard': UpdateInsightResponseSchema['~standard'] },
})

export const getInsightsResultsInsightArnHandler = defineHandler({
  param: { '~standard': type({ InsightArn: type('string').and(/.*\S.*/) })['~standard'] },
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
  response: { '~standard': GetInsightResultsResponseSchema['~standard'] },
})

export const postInsightsGetHandler = defineHandler({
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
      'InsightArns?': type(NonEmptyStringSchema)
        .array()
        .describe(
          'The ARNs of the insights to describe. If you do not provide any insight ARNs, then <code>GetInsights</code> returns all of your custom insights. It does not return any managed insights.',
        ),
      'NextToken?': type('string').describe(
        '<p>The token that is required for pagination. On your first call to the <code>GetInsights</code> operation, set the value of this parameter to <code>NULL</code>.</p> <p>For subsequent calls to the operation, to continue listing data, set the value of this parameter to the value returned from the previous response.</p>',
      ),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 100').describe(
        'The maximum number of items to return in the response.',
      ),
    })['~standard'],
  },
  response: { '~standard': GetInsightsResponseSchema['~standard'] },
})

export const getMembersHandler = defineHandler({
  query: {
    '~standard': type({
      'OnlyAssociated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
      'NextToken?': 'string',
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
  response: { '~standard': ListMembersResponseSchema['~standard'] },
})

export const postMembersHandler = defineHandler({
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
      AccountDetails: type(AccountDetailsSchema)
        .array()
        .describe(
          'The list of accounts to associate with the Security Hub administrator account. For each account, the list includes the account ID and optionally the email address.',
        ),
    })['~standard'],
  },
  response: { '~standard': CreateMembersResponseSchema['~standard'] },
})

export const postMembersDeleteHandler = defineHandler({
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
      AccountIds: type(NonEmptyStringSchema)
        .array()
        .describe('The list of account IDs for the member accounts to delete.'),
    })['~standard'],
  },
  response: { '~standard': DeleteMembersResponseSchema['~standard'] },
})

export const postMembersDisassociateHandler = defineHandler({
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
      AccountIds: type(NonEmptyStringSchema)
        .array()
        .describe(
          'The account IDs of the member accounts to disassociate from the administrator account.',
        ),
    })['~standard'],
  },
  response: { '~standard': DisassociateMembersResponseSchema['~standard'] },
})

export const postMembersGetHandler = defineHandler({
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
      AccountIds: type(NonEmptyStringSchema)
        .array()
        .describe(
          'The list of account IDs for the Security Hub member accounts to return the details for. ',
        ),
    })['~standard'],
  },
  response: { '~standard': GetMembersResponseSchema['~standard'] },
})

export const postMembersInviteHandler = defineHandler({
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
      AccountIds: type(NonEmptyStringSchema)
        .array()
        .describe(
          'The list of account IDs of the Amazon Web Services accounts to invite to Security Hub as members. ',
        ),
    })['~standard'],
  },
  response: { '~standard': InviteMembersResponseSchema['~standard'] },
})

export const postInvitationsDeclineHandler = defineHandler({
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
      AccountIds: type(NonEmptyStringSchema)
        .array()
        .describe('The list of prospective member account IDs for which to decline an invitation.'),
    })['~standard'],
  },
  response: { '~standard': DeclineInvitationsResponseSchema['~standard'] },
})

export const postInvitationsDeleteHandler = defineHandler({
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
      AccountIds: type(NonEmptyStringSchema)
        .array()
        .describe(
          'The list of member account IDs that received the invitations you want to delete.',
        ),
    })['~standard'],
  },
  response: { '~standard': DeleteInvitationsResponseSchema['~standard'] },
})

export const getInvitationsCountHandler = defineHandler({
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
  response: { '~standard': GetInvitationsCountResponseSchema['~standard'] },
})

export const getInvitationsHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
      'NextToken?': 'string',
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
  response: { '~standard': ListInvitationsResponseSchema['~standard'] },
})

export const getAccountsHandler = defineHandler({
  query: { '~standard': type({ 'HubArn?': type('string').and(/.*\S.*/) })['~standard'] },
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
  response: { '~standard': DescribeHubResponseSchema['~standard'] },
})

export const postAccountsHandler = defineHandler({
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
      'Tags?': type({ '[string]': TagValueSchema }).describe(
        'The tags to add to the hub resource when you enable Security Hub.',
      ),
      'EnableDefaultStandards?': type('boolean').describe(
        'Whether to enable the security standards that Security Hub has designated as automatically enabled. If you do not provide a value for <code>EnableDefaultStandards</code>, it is set to <code>true</code>. To not enable the automatically enabled standards, set <code>EnableDefaultStandards</code> to <code>false</code>.',
      ),
      'ControlFindingGenerator?': type("'STANDARD_CONTROL' | 'SECURITY_CONTROL'").describe(
        "<p>This field, used when enabling Security Hub, specifies whether the calling account has consolidated control findings turned on. If the value for this field is set to <code>SECURITY_CONTROL</code>, Security Hub generates a single finding for a control check even when the check applies to multiple enabled standards.</p> <p>If the value for this field is set to <code>STANDARD_CONTROL</code>, Security Hub generates separate findings for a control check when the check applies to multiple enabled standards.</p> <p>The value for this field in a member account matches the value in the administrator account. For accounts that aren't part of an organization, the default value of this field is <code>SECURITY_CONTROL</code> if you enabled Security Hub on or after February 23, 2023.</p>",
      ),
    })['~standard'],
  },
  response: { '~standard': EnableSecurityHubResponseSchema['~standard'] },
})

export const deleteAccountsHandler = defineHandler({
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
  response: { '~standard': DisableSecurityHubResponseSchema['~standard'] },
})

export const patchAccountsHandler = defineHandler({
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
      'AutoEnableControls?': type('boolean').describe(
        '<p>Whether to automatically enable new controls when they are added to standards that are enabled.</p> <p>By default, this is set to <code>true</code>, and new controls are enabled automatically. To not automatically enable new controls, set this to <code>false</code>. </p>',
      ),
      'ControlFindingGenerator?': type("'STANDARD_CONTROL' | 'SECURITY_CONTROL'").describe(
        '<p>Updates whether the calling account has consolidated control findings turned on. If the value for this field is set to <code>SECURITY_CONTROL</code>, Security Hub generates a single finding for a control check even when the check applies to multiple enabled standards.</p> <p>If the value for this field is set to <code>STANDARD_CONTROL</code>, Security Hub generates separate findings for a control check when the check applies to multiple enabled standards.</p> <p>For accounts that are part of an organization, this value can only be updated in the administrator account.</p>',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateSecurityHubConfigurationResponseSchema['~standard'] },
})

export const getOrganizationConfigurationHandler = defineHandler({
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
  response: { '~standard': DescribeOrganizationConfigurationResponseSchema['~standard'] },
})

export const postOrganizationConfigurationHandler = defineHandler({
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
      AutoEnable: type('boolean').describe(
        '<p>Whether to automatically enable Security Hub for new accounts in the organization.</p> <p>By default, this is <code>false</code>, and new accounts are not added automatically.</p> <p>To automatically enable Security Hub for new accounts, set this to <code>true</code>.</p>',
      ),
      'AutoEnableStandards?': type("'NONE' | 'DEFAULT'").describe(
        '<p>Whether to automatically enable Security Hub <a href="https://docs.aws.amazon.com/securityhub/latest/userguide/securityhub-standards-enable-disable.html">default standards</a> for new member accounts in the organization.</p> <p>By default, this parameter is equal to <code>DEFAULT</code>, and new member accounts are automatically enabled with default Security Hub standards.</p> <p>To opt out of enabling default standards for new member accounts, set this parameter equal to <code>NONE</code>.</p>',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateOrganizationConfigurationResponseSchema['~standard'] },
})

export const postOrganizationAdminDisableHandler = defineHandler({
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
      AdminAccountId: type('string')
        .and(/.*\S.*/)
        .describe(
          'The Amazon Web Services account identifier of the Security Hub administrator account.',
        ),
    })['~standard'],
  },
  response: { '~standard': DisableOrganizationAdminAccountResponseSchema['~standard'] },
})

export const postOrganizationAdminEnableHandler = defineHandler({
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
      AdminAccountId: type('string')
        .and(/.*\S.*/)
        .describe(
          'The Amazon Web Services account identifier of the account to designate as the Security Hub administrator account.',
        ),
    })['~standard'],
  },
  response: { '~standard': EnableOrganizationAdminAccountResponseSchema['~standard'] },
})

export const getOrganizationAdminHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 10'),
      'NextToken?': 'string',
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
  response: { '~standard': ListOrganizationAdminAccountsResponseSchema['~standard'] },
})

export const getProductsHandler = defineHandler({
  query: {
    '~standard': type({
      'NextToken?': 'string',
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'ProductArn?': type('string').and(/.*\S.*/),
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
  response: { '~standard': DescribeProductsResponseSchema['~standard'] },
})

export const deleteProductSubscriptionsProductSubscriptionArnHandler = defineHandler({
  param: {
    '~standard': type({ ProductSubscriptionArn: type('string').and(/.*\S.*/) })['~standard'],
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
  response: { '~standard': DisableImportFindingsForProductResponseSchema['~standard'] },
})

export const getProductSubscriptionsHandler = defineHandler({
  query: {
    '~standard': type({
      'NextToken?': 'string',
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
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
  response: { '~standard': ListEnabledProductsForImportResponseSchema['~standard'] },
})

export const postProductSubscriptionsHandler = defineHandler({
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
      ProductArn: type('string')
        .and(/.*\S.*/)
        .describe('The ARN of the product to enable the integration for.'),
    })['~standard'],
  },
  response: { '~standard': EnableImportFindingsForProductResponseSchema['~standard'] },
})

export const getAssociationsSecurityControlIdHandler = defineHandler({
  query: {
    '~standard': type({
      SecurityControlId: type('string').and(/.*\S.*/),
      'NextToken?': 'string',
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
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
  response: { '~standard': ListStandardsControlAssociationsResponseSchema['~standard'] },
})

export const getTagsResourceArnHandler = defineHandler({
  param: {
    '~standard': type({ ResourceArn: type('string').and(/^arn:aws:securityhub:.*/) })['~standard'],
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
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postTagsResourceArnHandler = defineHandler({
  param: {
    '~standard': type({ ResourceArn: type('string').and(/^arn:aws:securityhub:.*/) })['~standard'],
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
  json: {
    '~standard': type({
      Tags: type({ '[string]': TagValueSchema }).describe(
        'The tags to add to the resource. You can add up to 50 tags at a time. The tag keys can be no longer than 128 characters. The tag values can be no longer than 256 characters.',
      ),
    })['~standard'],
  },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: {
    '~standard': type({ ResourceArn: type('string').and(/^arn:aws:securityhub:.*/) })['~standard'],
  },
  query: {
    '~standard': type({
      tagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagKeySchema).array()).and(type('1 <= unknown[] <= 50')),
      ),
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
  response: { '~standard': UntagResourceResponseSchema['~standard'] },
})
