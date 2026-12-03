import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  NonEmptyStringSchema,
  AwsSecurityFindingSchema,
  AwsSecurityFindingIdentifierSchema,
  RatioScaleSchema,
  DoubleSchema,
  SeverityLabelSchema,
  WorkflowStatusSchema,
  RelatedFindingSchema,
  StringFilterListSchema,
  DateFilterListSchema,
  NumberFilterListSchema,
  MapFilterListSchema,
  IpFilterListSchema,
  KeywordFilterListSchema,
  BooleanFilterListSchema,
  SortCriterionSchema,
} from '../components'

export const findingsHandler = new Hono()
  .post(
    '/findings/import',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Findings: Type.Array(AwsSecurityFindingSchema, {
          minItems: 1,
          maxItems: 100,
          description:
            'A list of findings to import. To successfully import a finding, it must follow the <a href="https://docs.aws.amazon.com/securityhub/latest/userguide/securityhub-findings-format.html">Amazon Web Services Security Finding Format</a>. Maximum of 100 findings per request.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/findings/batchupdate',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        FindingIdentifiers: Type.Array(AwsSecurityFindingIdentifierSchema, {
          description:
            '<p>The list of findings to update. <code>BatchUpdateFindings</code> can be used to update up to 100 findings at a time.</p> <p>For each finding, the list provides the finding identifier and the ARN of the finding provider.</p>',
        }),
        Note: Type.Optional(
          Type.Object(
            {
              Text: Type.Optional(
                Type.Intersect([
                  NonEmptyStringSchema,
                  Type.Any({ description: 'The updated note text.' }),
                ]),
              ),
              UpdatedBy: Type.Optional(
                Type.Intersect([
                  NonEmptyStringSchema,
                  Type.Any({ description: 'The principal that updated the note.' }),
                ]),
              ),
            },
            { description: 'The updated note.' },
          ),
        ),
        Severity: Type.Optional(
          Type.Object(
            {
              Normalized: Type.Optional(
                Type.Intersect([
                  RatioScaleSchema,
                  Type.Any({
                    description:
                      '<p>The normalized severity for the finding. This attribute is to be deprecated in favor of <code>Label</code>.</p> <p>If you provide <code>Normalized</code> and do not provide <code>Label</code>, <code>Label</code> is set automatically as follows.</p> <ul> <li> <p>0 - <code>INFORMATIONAL</code> </p> </li> <li> <p>1–39 - <code>LOW</code> </p> </li> <li> <p>40–69 - <code>MEDIUM</code> </p> </li> <li> <p>70–89 - <code>HIGH</code> </p> </li> <li> <p>90–100 - <code>CRITICAL</code> </p> </li> </ul>',
                  }),
                ]),
              ),
              Product: Type.Optional(
                Type.Intersect([
                  DoubleSchema,
                  Type.Any({
                    description:
                      'The native severity as defined by the Amazon Web Services service or integrated partner product that generated the finding.',
                  }),
                ]),
              ),
              Label: Type.Optional(
                Type.Intersect([
                  SeverityLabelSchema,
                  Type.Any({
                    description:
                      '<p>The severity value of the finding. The allowed values are the following.</p> <ul> <li> <p> <code>INFORMATIONAL</code> - No issue was found.</p> </li> <li> <p> <code>LOW</code> - The issue does not require action on its own.</p> </li> <li> <p> <code>MEDIUM</code> - The issue must be addressed but not urgently.</p> </li> <li> <p> <code>HIGH</code> - The issue must be addressed as a priority.</p> </li> <li> <p> <code>CRITICAL</code> - The issue must be remediated immediately to avoid it escalating.</p> </li> </ul>',
                  }),
                ]),
              ),
            },
            { description: 'Updates to the severity information for a finding.' },
          ),
        ),
        VerificationState: Type.Optional(
          Type.Union(
            [
              Type.Literal('UNKNOWN'),
              Type.Literal('TRUE_POSITIVE'),
              Type.Literal('FALSE_POSITIVE'),
              Type.Literal('BENIGN_POSITIVE'),
            ],
            {
              description:
                "<p>Indicates the veracity of a finding.</p> <p>The available values for <code>VerificationState</code> are as follows.</p> <ul> <li> <p> <code>UNKNOWN</code> – The default disposition of a security finding</p> </li> <li> <p> <code>TRUE_POSITIVE</code> – The security finding is confirmed</p> </li> <li> <p> <code>FALSE_POSITIVE</code> – The security finding was determined to be a false alarm</p> </li> <li> <p> <code>BENIGN_POSITIVE</code> – A special case of <code>TRUE_POSITIVE</code> where the finding doesn't pose any threat, is expected, or both</p> </li> </ul>",
            },
          ),
        ),
        Confidence: Type.Optional(
          Type.Integer({
            minimum: 0,
            maximum: 100,
            description:
              '<p>The updated value for the finding confidence. Confidence is defined as the likelihood that a finding accurately identifies the behavior or issue that it was intended to identify.</p> <p>Confidence is scored on a 0-100 basis using a ratio scale, where 0 means zero percent confidence and 100 means 100 percent confidence.</p>',
          }),
        ),
        Criticality: Type.Optional(
          Type.Integer({
            minimum: 0,
            maximum: 100,
            description:
              '<p>The updated value for the level of importance assigned to the resources associated with the findings.</p> <p>A score of 0 means that the underlying resources have no criticality, and a score of 100 is reserved for the most critical resources. </p>',
          }),
        ),
        Types: Type.Optional(
          Type.Array(NonEmptyStringSchema, {
            description:
              '<p>One or more finding types in the format of namespace/category/classifier that classify a finding.</p> <p>Valid namespace values are as follows.</p> <ul> <li> <p>Software and Configuration Checks</p> </li> <li> <p>TTPs</p> </li> <li> <p>Effects</p> </li> <li> <p>Unusual Behaviors</p> </li> <li> <p>Sensitive Data Identifications </p> </li> </ul>',
          }),
        ),
        UserDefinedFields: Type.Optional(
          Type.Record(Type.String(), NonEmptyStringSchema, {
            description:
              'A list of name/value string pairs associated with the finding. These are custom, user-defined fields added to a finding.',
          }),
        ),
        Workflow: Type.Optional(
          Type.Object(
            {
              Status: Type.Optional(
                Type.Intersect([
                  WorkflowStatusSchema,
                  Type.Any({
                    description:
                      '<p>The status of the investigation into the finding. The workflow status is specific to an individual finding. It does not affect the generation of new findings. For example, setting the workflow status to <code>SUPPRESSED</code> or <code>RESOLVED</code> does not prevent a new finding for the same issue.</p> <p>The allowed values are the following.</p> <ul> <li> <p> <code>NEW</code> - The initial state of a finding, before it is reviewed.</p> <p>Security Hub also resets <code>WorkFlowStatus</code> from <code>NOTIFIED</code> or <code>RESOLVED</code> to <code>NEW</code> in the following cases:</p> <ul> <li> <p>The record state changes from <code>ARCHIVED</code> to <code>ACTIVE</code>.</p> </li> <li> <p>The compliance status changes from <code>PASSED</code> to either <code>WARNING</code>, <code>FAILED</code>, or <code>NOT_AVAILABLE</code>.</p> </li> </ul> </li> <li> <p> <code>NOTIFIED</code> - Indicates that you notified the resource owner about the security issue. Used when the initial reviewer is not the resource owner, and needs intervention from the resource owner.</p> </li> <li> <p> <code>RESOLVED</code> - The finding was reviewed and remediated and is now considered resolved.</p> </li> <li> <p> <code>SUPPRESSED</code> - Indicates that you reviewed the finding and do not believe that any action is needed. The finding is no longer updated.</p> </li> </ul>',
                  }),
                ]),
              ),
            },
            { description: 'Used to update information about the investigation into the finding.' },
          ),
        ),
        RelatedFindings: Type.Optional(
          Type.Array(RelatedFindingSchema, {
            description: 'A list of findings that are related to the updated findings.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/findings',
    tbValidator(
      'query',
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Filters: Type.Optional(
          Type.Object(
            {
              ProductArn: Type.Optional(
                Type.Intersect([
                  StringFilterListSchema,
                  Type.Any({
                    description:
                      "The ARN generated by Security Hub that uniquely identifies a third-party company (security findings provider) after this provider's product (solution that generates findings) is registered with Security Hub.",
                  }),
                ]),
              ),
              AwsAccountId: Type.Optional(
                Type.Intersect([
                  StringFilterListSchema,
                  Type.Any({
                    description:
                      'The Amazon Web Services account ID that a finding is generated in.',
                  }),
                ]),
              ),
              Id: Type.Optional(
                Type.Intersect([
                  StringFilterListSchema,
                  Type.Any({
                    description:
                      'The security findings provider-specific identifier for a finding.',
                  }),
                ]),
              ),
              GeneratorId: Type.Optional(
                Type.Intersect([
                  StringFilterListSchema,
                  Type.Any({
                    description:
                      "The identifier for the solution-specific component (a discrete unit of logic) that generated a finding. In various security-findings providers' solutions, this generator can be called a rule, a check, a detector, a plugin, etc.",
                  }),
                ]),
              ),
              Region: Type.Optional(
                Type.Intersect([
                  StringFilterListSchema,
                  Type.Any({ description: 'The Region from which the finding was generated.' }),
                ]),
              ),
              Type: Type.Optional(
                Type.Intersect([
                  StringFilterListSchema,
                  Type.Any({
                    description:
                      'A finding type in the format of <code>namespace/category/classifier</code> that classifies a finding.',
                  }),
                ]),
              ),
              FirstObservedAt: Type.Optional(
                Type.Intersect([
                  DateFilterListSchema,
                  Type.Any({
                    description:
                      '<p>An ISO8601-formatted timestamp that indicates when the security-findings provider first observed the potential security issue that a finding captured.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
                  }),
                ]),
              ),
              LastObservedAt: Type.Optional(
                Type.Intersect([
                  DateFilterListSchema,
                  Type.Any({
                    description:
                      '<p>An ISO8601-formatted timestamp that indicates when the security-findings provider most recently observed the potential security issue that a finding captured.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
                  }),
                ]),
              ),
              CreatedAt: Type.Optional(
                Type.Intersect([
                  DateFilterListSchema,
                  Type.Any({
                    description:
                      '<p>An ISO8601-formatted timestamp that indicates when the security-findings provider captured the potential security issue that a finding captured.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
                  }),
                ]),
              ),
              UpdatedAt: Type.Optional(
                Type.Intersect([
                  DateFilterListSchema,
                  Type.Any({
                    description:
                      '<p>An ISO8601-formatted timestamp that indicates when the security-findings provider last updated the finding record. </p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
                  }),
                ]),
              ),
              SeverityProduct: Type.Optional(
                Type.Intersect([
                  NumberFilterListSchema,
                  Type.Any({
                    description:
                      "The native severity as defined by the security-findings provider's solution that generated the finding.This filter is deprecated. Instead, use FindingProviderSeverityOriginal.",
                    deprecated: true,
                  }),
                ]),
              ),
              SeverityNormalized: Type.Optional(
                Type.Intersect([
                  NumberFilterListSchema,
                  Type.Any({
                    description:
                      'The normalized severity of a finding.This filter is deprecated. Instead, use SeverityLabel or FindingProviderFieldsSeverityLabel.',
                    deprecated: true,
                  }),
                ]),
              ),
              SeverityLabel: Type.Optional(
                Type.Intersect([
                  StringFilterListSchema,
                  Type.Any({ description: "The label of a finding's severity." }),
                ]),
              ),
              Confidence: Type.Optional(
                Type.Intersect([
                  NumberFilterListSchema,
                  Type.Any({
                    description:
                      "<p>A finding's confidence. Confidence is defined as the likelihood that a finding accurately identifies the behavior or issue that it was intended to identify.</p> <p>Confidence is scored on a 0-100 basis using a ratio scale, where 0 means zero percent confidence and 100 means 100 percent confidence.</p>",
                  }),
                ]),
              ),
              Criticality: Type.Optional(
                Type.Intersect([
                  NumberFilterListSchema,
                  Type.Any({
                    description:
                      '<p>The level of importance assigned to the resources associated with the finding.</p> <p>A score of 0 means that the underlying resources have no criticality, and a score of 100 is reserved for the most critical resources.</p>',
                  }),
                ]),
              ),
              Title: Type.Optional(
                Type.Intersect([
                  StringFilterListSchema,
                  Type.Any({ description: "A finding's title." }),
                ]),
              ),
              Description: Type.Optional(
                Type.Intersect([
                  StringFilterListSchema,
                  Type.Any({ description: "A finding's description." }),
                ]),
              ),
              RecommendationText: Type.Optional(
                Type.Intersect([
                  StringFilterListSchema,
                  Type.Any({
                    description:
                      'The recommendation of what to do about the issue described in a finding.',
                  }),
                ]),
              ),
              SourceUrl: Type.Optional(
                Type.Intersect([
                  StringFilterListSchema,
                  Type.Any({
                    description:
                      "A URL that links to a page about the current finding in the security-findings provider's solution.",
                  }),
                ]),
              ),
              ProductFields: Type.Optional(
                Type.Intersect([
                  MapFilterListSchema,
                  Type.Any({
                    description:
                      "A data type where security-findings providers can include additional solution-specific details that aren't part of the defined <code>AwsSecurityFinding</code> format.",
                  }),
                ]),
              ),
              ProductName: Type.Optional(
                Type.Intersect([
                  StringFilterListSchema,
                  Type.Any({
                    description: 'The name of the solution (product) that generates findings.',
                  }),
                ]),
              ),
              CompanyName: Type.Optional(
                Type.Intersect([
                  StringFilterListSchema,
                  Type.Any({
                    description:
                      'The name of the findings provider (company) that owns the solution (product) that generates findings.',
                  }),
                ]),
              ),
              UserDefinedFields: Type.Optional(
                Type.Intersect([
                  MapFilterListSchema,
                  Type.Any({
                    description:
                      'A list of name/value string pairs associated with the finding. These are custom, user-defined fields added to a finding. ',
                  }),
                ]),
              ),
              MalwareName: Type.Optional(
                Type.Intersect([
                  StringFilterListSchema,
                  Type.Any({ description: 'The name of the malware that was observed.' }),
                ]),
              ),
              MalwareType: Type.Optional(
                Type.Intersect([
                  StringFilterListSchema,
                  Type.Any({ description: 'The type of the malware that was observed.' }),
                ]),
              ),
              MalwarePath: Type.Optional(
                Type.Intersect([
                  StringFilterListSchema,
                  Type.Any({
                    description: 'The filesystem path of the malware that was observed.',
                  }),
                ]),
              ),
              MalwareState: Type.Optional(
                Type.Intersect([
                  StringFilterListSchema,
                  Type.Any({ description: 'The state of the malware that was observed.' }),
                ]),
              ),
              NetworkDirection: Type.Optional(
                Type.Intersect([
                  StringFilterListSchema,
                  Type.Any({
                    description:
                      'Indicates the direction of network traffic associated with a finding.',
                  }),
                ]),
              ),
              NetworkProtocol: Type.Optional(
                Type.Intersect([
                  StringFilterListSchema,
                  Type.Any({
                    description: 'The protocol of network-related information about a finding.',
                  }),
                ]),
              ),
              NetworkSourceIpV4: Type.Optional(
                Type.Intersect([
                  IpFilterListSchema,
                  Type.Any({
                    description:
                      'The source IPv4 address of network-related information about a finding.',
                  }),
                ]),
              ),
              NetworkSourceIpV6: Type.Optional(
                Type.Intersect([
                  IpFilterListSchema,
                  Type.Any({
                    description:
                      'The source IPv6 address of network-related information about a finding.',
                  }),
                ]),
              ),
              NetworkSourcePort: Type.Optional(
                Type.Intersect([
                  NumberFilterListSchema,
                  Type.Any({
                    description: 'The source port of network-related information about a finding.',
                  }),
                ]),
              ),
              NetworkSourceDomain: Type.Optional(
                Type.Intersect([
                  StringFilterListSchema,
                  Type.Any({
                    description:
                      'The source domain of network-related information about a finding.',
                  }),
                ]),
              ),
              NetworkSourceMac: Type.Optional(
                Type.Intersect([
                  StringFilterListSchema,
                  Type.Any({
                    description:
                      'The source media access control (MAC) address of network-related information about a finding.',
                  }),
                ]),
              ),
              NetworkDestinationIpV4: Type.Optional(
                Type.Intersect([
                  IpFilterListSchema,
                  Type.Any({
                    description:
                      'The destination IPv4 address of network-related information about a finding.',
                  }),
                ]),
              ),
              NetworkDestinationIpV6: Type.Optional(
                Type.Intersect([
                  IpFilterListSchema,
                  Type.Any({
                    description:
                      'The destination IPv6 address of network-related information about a finding.',
                  }),
                ]),
              ),
              NetworkDestinationPort: Type.Optional(
                Type.Intersect([
                  NumberFilterListSchema,
                  Type.Any({
                    description:
                      'The destination port of network-related information about a finding.',
                  }),
                ]),
              ),
              NetworkDestinationDomain: Type.Optional(
                Type.Intersect([
                  StringFilterListSchema,
                  Type.Any({
                    description:
                      'The destination domain of network-related information about a finding.',
                  }),
                ]),
              ),
              ProcessName: Type.Optional(
                Type.Intersect([
                  StringFilterListSchema,
                  Type.Any({ description: 'The name of the process.' }),
                ]),
              ),
              ProcessPath: Type.Optional(
                Type.Intersect([
                  StringFilterListSchema,
                  Type.Any({ description: 'The path to the process executable.' }),
                ]),
              ),
              ProcessPid: Type.Optional(
                Type.Intersect([
                  NumberFilterListSchema,
                  Type.Any({ description: 'The process ID.' }),
                ]),
              ),
              ProcessParentPid: Type.Optional(
                Type.Intersect([
                  NumberFilterListSchema,
                  Type.Any({
                    description:
                      'The parent process ID. This field accepts positive integers between <code>O</code> and <code>2147483647</code>.',
                  }),
                ]),
              ),
              ProcessLaunchedAt: Type.Optional(
                Type.Intersect([
                  DateFilterListSchema,
                  Type.Any({
                    description:
                      '<p>A timestamp that identifies when the process was launched.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
                  }),
                ]),
              ),
              ProcessTerminatedAt: Type.Optional(
                Type.Intersect([
                  DateFilterListSchema,
                  Type.Any({
                    description:
                      '<p>A timestamp that identifies when the process was terminated.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
                  }),
                ]),
              ),
              ThreatIntelIndicatorType: Type.Optional(
                Type.Intersect([
                  StringFilterListSchema,
                  Type.Any({ description: 'The type of a threat intelligence indicator.' }),
                ]),
              ),
              ThreatIntelIndicatorValue: Type.Optional(
                Type.Intersect([
                  StringFilterListSchema,
                  Type.Any({ description: 'The value of a threat intelligence indicator.' }),
                ]),
              ),
              ThreatIntelIndicatorCategory: Type.Optional(
                Type.Intersect([
                  StringFilterListSchema,
                  Type.Any({ description: 'The category of a threat intelligence indicator.' }),
                ]),
              ),
              ThreatIntelIndicatorLastObservedAt: Type.Optional(
                Type.Intersect([
                  DateFilterListSchema,
                  Type.Any({
                    description:
                      'A timestamp that identifies the last observation of a threat intelligence indicator.',
                  }),
                ]),
              ),
              ThreatIntelIndicatorSource: Type.Optional(
                Type.Intersect([
                  StringFilterListSchema,
                  Type.Any({ description: 'The source of the threat intelligence.' }),
                ]),
              ),
              ThreatIntelIndicatorSourceUrl: Type.Optional(
                Type.Intersect([
                  StringFilterListSchema,
                  Type.Any({
                    description:
                      'The URL for more details from the source of the threat intelligence.',
                  }),
                ]),
              ),
              ResourceType: Type.Optional(
                Type.Intersect([
                  StringFilterListSchema,
                  Type.Any({
                    description:
                      'Specifies the type of the resource that details are provided for.',
                  }),
                ]),
              ),
              ResourceId: Type.Optional(
                Type.Intersect([
                  StringFilterListSchema,
                  Type.Any({
                    description: 'The canonical identifier for the given resource type.',
                  }),
                ]),
              ),
              ResourcePartition: Type.Optional(
                Type.Intersect([
                  StringFilterListSchema,
                  Type.Any({
                    description:
                      'The canonical Amazon Web Services partition name that the Region is assigned to.',
                  }),
                ]),
              ),
              ResourceRegion: Type.Optional(
                Type.Intersect([
                  StringFilterListSchema,
                  Type.Any({
                    description:
                      'The canonical Amazon Web Services external Region name where this resource is located.',
                  }),
                ]),
              ),
              ResourceTags: Type.Optional(
                Type.Intersect([
                  MapFilterListSchema,
                  Type.Any({
                    description:
                      'A list of Amazon Web Services tags associated with a resource at the time the finding was processed.',
                  }),
                ]),
              ),
              ResourceAwsEc2InstanceType: Type.Optional(
                Type.Intersect([
                  StringFilterListSchema,
                  Type.Any({ description: 'The instance type of the instance.' }),
                ]),
              ),
              ResourceAwsEc2InstanceImageId: Type.Optional(
                Type.Intersect([
                  StringFilterListSchema,
                  Type.Any({ description: 'The Amazon Machine Image (AMI) ID of the instance.' }),
                ]),
              ),
              ResourceAwsEc2InstanceIpV4Addresses: Type.Optional(
                Type.Intersect([
                  IpFilterListSchema,
                  Type.Any({ description: 'The IPv4 addresses associated with the instance.' }),
                ]),
              ),
              ResourceAwsEc2InstanceIpV6Addresses: Type.Optional(
                Type.Intersect([
                  IpFilterListSchema,
                  Type.Any({ description: 'The IPv6 addresses associated with the instance.' }),
                ]),
              ),
              ResourceAwsEc2InstanceKeyName: Type.Optional(
                Type.Intersect([
                  StringFilterListSchema,
                  Type.Any({ description: 'The key name associated with the instance.' }),
                ]),
              ),
              ResourceAwsEc2InstanceIamInstanceProfileArn: Type.Optional(
                Type.Intersect([
                  StringFilterListSchema,
                  Type.Any({ description: 'The IAM profile ARN of the instance.' }),
                ]),
              ),
              ResourceAwsEc2InstanceVpcId: Type.Optional(
                Type.Intersect([
                  StringFilterListSchema,
                  Type.Any({
                    description: 'The identifier of the VPC that the instance was launched in.',
                  }),
                ]),
              ),
              ResourceAwsEc2InstanceSubnetId: Type.Optional(
                Type.Intersect([
                  StringFilterListSchema,
                  Type.Any({
                    description: 'The identifier of the subnet that the instance was launched in.',
                  }),
                ]),
              ),
              ResourceAwsEc2InstanceLaunchedAt: Type.Optional(
                Type.Intersect([
                  DateFilterListSchema,
                  Type.Any({ description: 'The date and time the instance was launched.' }),
                ]),
              ),
              ResourceAwsS3BucketOwnerId: Type.Optional(
                Type.Intersect([
                  StringFilterListSchema,
                  Type.Any({ description: 'The canonical user ID of the owner of the S3 bucket.' }),
                ]),
              ),
              ResourceAwsS3BucketOwnerName: Type.Optional(
                Type.Intersect([
                  StringFilterListSchema,
                  Type.Any({ description: 'The display name of the owner of the S3 bucket.' }),
                ]),
              ),
              ResourceAwsIamAccessKeyUserName: Type.Optional(
                Type.Intersect([
                  StringFilterListSchema,
                  Type.Any({
                    description:
                      'The user associated with the IAM access key related to a finding.This filter is deprecated. Instead, use ResourceAwsIamAccessKeyPrincipalName.',
                    deprecated: true,
                  }),
                ]),
              ),
              ResourceAwsIamAccessKeyPrincipalName: Type.Optional(
                Type.Intersect([
                  StringFilterListSchema,
                  Type.Any({
                    description:
                      'The name of the principal that is associated with an IAM access key.',
                  }),
                ]),
              ),
              ResourceAwsIamAccessKeyStatus: Type.Optional(
                Type.Intersect([
                  StringFilterListSchema,
                  Type.Any({
                    description: 'The status of the IAM access key related to a finding.',
                  }),
                ]),
              ),
              ResourceAwsIamAccessKeyCreatedAt: Type.Optional(
                Type.Intersect([
                  DateFilterListSchema,
                  Type.Any({
                    description:
                      'The creation date/time of the IAM access key related to a finding.',
                  }),
                ]),
              ),
              ResourceAwsIamUserUserName: Type.Optional(
                Type.Intersect([
                  StringFilterListSchema,
                  Type.Any({ description: 'The name of an IAM user.' }),
                ]),
              ),
              ResourceContainerName: Type.Optional(
                Type.Intersect([
                  StringFilterListSchema,
                  Type.Any({ description: 'The name of the container related to a finding.' }),
                ]),
              ),
              ResourceContainerImageId: Type.Optional(
                Type.Intersect([
                  StringFilterListSchema,
                  Type.Any({ description: 'The identifier of the image related to a finding.' }),
                ]),
              ),
              ResourceContainerImageName: Type.Optional(
                Type.Intersect([
                  StringFilterListSchema,
                  Type.Any({ description: 'The name of the image related to a finding.' }),
                ]),
              ),
              ResourceContainerLaunchedAt: Type.Optional(
                Type.Intersect([
                  DateFilterListSchema,
                  Type.Any({
                    description:
                      '<p>A timestamp that identifies when the container was started.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
                  }),
                ]),
              ),
              ResourceDetailsOther: Type.Optional(
                Type.Intersect([
                  MapFilterListSchema,
                  Type.Any({
                    description:
                      "The details of a resource that doesn't have a specific subfield for the resource type defined.",
                  }),
                ]),
              ),
              ComplianceStatus: Type.Optional(
                Type.Intersect([
                  StringFilterListSchema,
                  Type.Any({
                    description:
                      'Exclusive to findings that are generated as the result of a check run against a specific rule in a supported standard, such as CIS Amazon Web Services Foundations. Contains security standard-related finding details.',
                  }),
                ]),
              ),
              VerificationState: Type.Optional(
                Type.Intersect([
                  StringFilterListSchema,
                  Type.Any({ description: 'The veracity of a finding.' }),
                ]),
              ),
              WorkflowState: Type.Optional(
                Type.Intersect([
                  StringFilterListSchema,
                  Type.Any({
                    description:
                      '<p>The workflow state of a finding.</p> <p>Note that this field is deprecated. To search for a finding based on its workflow status, use <code>WorkflowStatus</code>.</p>',
                  }),
                ]),
              ),
              WorkflowStatus: Type.Optional(
                Type.Intersect([
                  StringFilterListSchema,
                  Type.Any({
                    description:
                      '<p>The status of the investigation into a finding. Allowed values are the following.</p> <ul> <li> <p> <code>NEW</code> - The initial state of a finding, before it is reviewed.</p> <p>Security Hub also resets the workflow status from <code>NOTIFIED</code> or <code>RESOLVED</code> to <code>NEW</code> in the following cases:</p> <ul> <li> <p> <code>RecordState</code> changes from <code>ARCHIVED</code> to <code>ACTIVE</code>.</p> </li> <li> <p> <code>Compliance.Status</code> changes from <code>PASSED</code> to either <code>WARNING</code>, <code>FAILED</code>, or <code>NOT_AVAILABLE</code>.</p> </li> </ul> </li> <li> <p> <code>NOTIFIED</code> - Indicates that the resource owner has been notified about the security issue. Used when the initial reviewer is not the resource owner, and needs intervention from the resource owner.</p> <p>If one of the following occurs, the workflow status is changed automatically from <code>NOTIFIED</code> to <code>NEW</code>:</p> <ul> <li> <p> <code>RecordState</code> changes from <code>ARCHIVED</code> to <code>ACTIVE</code>.</p> </li> <li> <p> <code>Compliance.Status</code> changes from <code>PASSED</code> to <code>FAILED</code>, <code>WARNING</code>, or <code>NOT_AVAILABLE</code>.</p> </li> </ul> </li> <li> <p> <code>SUPPRESSED</code> - Indicates that you reviewed the finding and do not believe that any action is needed.</p> <p>The workflow status of a <code>SUPPRESSED</code> finding does not change if <code>RecordState</code> changes from <code>ARCHIVED</code> to <code>ACTIVE</code>.</p> </li> <li> <p> <code>RESOLVED</code> - The finding was reviewed and remediated and is now considered resolved. </p> <p>The finding remains <code>RESOLVED</code> unless one of the following occurs:</p> <ul> <li> <p> <code>RecordState</code> changes from <code>ARCHIVED</code> to <code>ACTIVE</code>.</p> </li> <li> <p> <code>Compliance.Status</code> changes from <code>PASSED</code> to <code>FAILED</code>, <code>WARNING</code>, or <code>NOT_AVAILABLE</code>.</p> </li> </ul> <p>In those cases, the workflow status is automatically reset to <code>NEW</code>.</p> <p>For findings from controls, if <code>Compliance.Status</code> is <code>PASSED</code>, then Security Hub automatically sets the workflow status to <code>RESOLVED</code>.</p> </li> </ul>',
                  }),
                ]),
              ),
              RecordState: Type.Optional(
                Type.Intersect([
                  StringFilterListSchema,
                  Type.Any({ description: 'The updated record state for the finding.' }),
                ]),
              ),
              RelatedFindingsProductArn: Type.Optional(
                Type.Intersect([
                  StringFilterListSchema,
                  Type.Any({
                    description: 'The ARN of the solution that generated a related finding.',
                  }),
                ]),
              ),
              RelatedFindingsId: Type.Optional(
                Type.Intersect([
                  StringFilterListSchema,
                  Type.Any({
                    description: 'The solution-generated identifier for a related finding.',
                  }),
                ]),
              ),
              NoteText: Type.Optional(
                Type.Intersect([
                  StringFilterListSchema,
                  Type.Any({ description: 'The text of a note.' }),
                ]),
              ),
              NoteUpdatedAt: Type.Optional(
                Type.Intersect([
                  DateFilterListSchema,
                  Type.Any({ description: 'The timestamp of when the note was updated.' }),
                ]),
              ),
              NoteUpdatedBy: Type.Optional(
                Type.Intersect([
                  StringFilterListSchema,
                  Type.Any({ description: 'The principal that created a note.' }),
                ]),
              ),
              Keyword: Type.Optional(
                Type.Intersect([
                  KeywordFilterListSchema,
                  Type.Any({
                    description: 'A keyword for a finding.The Keyword property is deprecated.',
                    deprecated: true,
                  }),
                ]),
              ),
              FindingProviderFieldsConfidence: Type.Optional(
                Type.Intersect([
                  NumberFilterListSchema,
                  Type.Any({
                    description:
                      '<p>The finding provider value for the finding confidence. Confidence is defined as the likelihood that a finding accurately identifies the behavior or issue that it was intended to identify.</p> <p>Confidence is scored on a 0-100 basis using a ratio scale, where 0 means zero percent confidence and 100 means 100 percent confidence.</p>',
                  }),
                ]),
              ),
              FindingProviderFieldsCriticality: Type.Optional(
                Type.Intersect([
                  NumberFilterListSchema,
                  Type.Any({
                    description:
                      '<p>The finding provider value for the level of importance assigned to the resources associated with the findings.</p> <p>A score of 0 means that the underlying resources have no criticality, and a score of 100 is reserved for the most critical resources. </p>',
                  }),
                ]),
              ),
              FindingProviderFieldsRelatedFindingsId: Type.Optional(
                Type.Intersect([
                  StringFilterListSchema,
                  Type.Any({
                    description:
                      'The finding identifier of a related finding that is identified by the finding provider.',
                  }),
                ]),
              ),
              FindingProviderFieldsRelatedFindingsProductArn: Type.Optional(
                Type.Intersect([
                  StringFilterListSchema,
                  Type.Any({
                    description:
                      'The ARN of the solution that generated a related finding that is identified by the finding provider.',
                  }),
                ]),
              ),
              FindingProviderFieldsSeverityLabel: Type.Optional(
                Type.Intersect([
                  StringFilterListSchema,
                  Type.Any({ description: 'The finding provider value for the severity label.' }),
                ]),
              ),
              FindingProviderFieldsSeverityOriginal: Type.Optional(
                Type.Intersect([
                  StringFilterListSchema,
                  Type.Any({
                    description: "The finding provider's original value for the severity.",
                  }),
                ]),
              ),
              FindingProviderFieldsTypes: Type.Optional(
                Type.Intersect([
                  StringFilterListSchema,
                  Type.Any({
                    description:
                      '<p>One or more finding types that the finding provider assigned to the finding. Uses the format of <code>namespace/category/classifier</code> that classify a finding.</p> <p>Valid namespace values are: Software and Configuration Checks | TTPs | Effects | Unusual Behaviors | Sensitive Data Identifications</p>',
                  }),
                ]),
              ),
              Sample: Type.Optional(
                Type.Intersect([
                  BooleanFilterListSchema,
                  Type.Any({
                    description:
                      'Indicates whether or not sample findings are included in the filter results.',
                  }),
                ]),
              ),
              ComplianceSecurityControlId: Type.Optional(
                Type.Intersect([
                  StringFilterListSchema,
                  Type.Any({
                    description:
                      ' The unique identifier of a control across standards. Values for this field typically consist of an Amazon Web Service and a number, such as APIGateway.5. ',
                  }),
                ]),
              ),
              ComplianceAssociatedStandardsId: Type.Optional(
                Type.Intersect([
                  StringFilterListSchema,
                  Type.Any({
                    description:
                      ' The unique identifier of a standard in which a control is enabled. This field consists of the resource portion of the Amazon Resource Name (ARN) returned for a standard in the <a href="https://docs.aws.amazon.com/securityhub/1.0/APIReference/API_DescribeStandards.html">DescribeStandards</a> API response. ',
                  }),
                ]),
              ),
            },
            {
              description:
                '<p>A collection of attributes that are applied to all active Security Hub-aggregated findings and that result in a subset of findings that are included in this insight.</p> <p>You can filter by up to 10 finding attributes. For each attribute, you can provide up to 20 filter values.</p>',
            },
          ),
        ),
        SortCriteria: Type.Optional(
          Type.Array(SortCriterionSchema, {
            description: 'The finding attributes used to sort the list of returned findings.',
          }),
        ),
        NextToken: Type.Optional(
          Type.String({
            description:
              '<p>The token that is required for pagination. On your first call to the <code>GetFindings</code> operation, set the value of this parameter to <code>NULL</code>.</p> <p>For subsequent calls to the operation, to continue listing data, set the value of this parameter to the value returned from the previous response.</p>',
          }),
        ),
        MaxResults: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 100,
            description: 'The maximum number of findings to return.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/findings',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Filters: Type.Object(
          {
            ProductArn: Type.Optional(
              Type.Intersect([
                StringFilterListSchema,
                Type.Any({
                  description:
                    "The ARN generated by Security Hub that uniquely identifies a third-party company (security findings provider) after this provider's product (solution that generates findings) is registered with Security Hub.",
                }),
              ]),
            ),
            AwsAccountId: Type.Optional(
              Type.Intersect([
                StringFilterListSchema,
                Type.Any({
                  description: 'The Amazon Web Services account ID that a finding is generated in.',
                }),
              ]),
            ),
            Id: Type.Optional(
              Type.Intersect([
                StringFilterListSchema,
                Type.Any({
                  description: 'The security findings provider-specific identifier for a finding.',
                }),
              ]),
            ),
            GeneratorId: Type.Optional(
              Type.Intersect([
                StringFilterListSchema,
                Type.Any({
                  description:
                    "The identifier for the solution-specific component (a discrete unit of logic) that generated a finding. In various security-findings providers' solutions, this generator can be called a rule, a check, a detector, a plugin, etc.",
                }),
              ]),
            ),
            Region: Type.Optional(
              Type.Intersect([
                StringFilterListSchema,
                Type.Any({ description: 'The Region from which the finding was generated.' }),
              ]),
            ),
            Type: Type.Optional(
              Type.Intersect([
                StringFilterListSchema,
                Type.Any({
                  description:
                    'A finding type in the format of <code>namespace/category/classifier</code> that classifies a finding.',
                }),
              ]),
            ),
            FirstObservedAt: Type.Optional(
              Type.Intersect([
                DateFilterListSchema,
                Type.Any({
                  description:
                    '<p>An ISO8601-formatted timestamp that indicates when the security-findings provider first observed the potential security issue that a finding captured.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
                }),
              ]),
            ),
            LastObservedAt: Type.Optional(
              Type.Intersect([
                DateFilterListSchema,
                Type.Any({
                  description:
                    '<p>An ISO8601-formatted timestamp that indicates when the security-findings provider most recently observed the potential security issue that a finding captured.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
                }),
              ]),
            ),
            CreatedAt: Type.Optional(
              Type.Intersect([
                DateFilterListSchema,
                Type.Any({
                  description:
                    '<p>An ISO8601-formatted timestamp that indicates when the security-findings provider captured the potential security issue that a finding captured.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
                }),
              ]),
            ),
            UpdatedAt: Type.Optional(
              Type.Intersect([
                DateFilterListSchema,
                Type.Any({
                  description:
                    '<p>An ISO8601-formatted timestamp that indicates when the security-findings provider last updated the finding record. </p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
                }),
              ]),
            ),
            SeverityProduct: Type.Optional(
              Type.Intersect([
                NumberFilterListSchema,
                Type.Any({
                  description:
                    "The native severity as defined by the security-findings provider's solution that generated the finding.This filter is deprecated. Instead, use FindingProviderSeverityOriginal.",
                  deprecated: true,
                }),
              ]),
            ),
            SeverityNormalized: Type.Optional(
              Type.Intersect([
                NumberFilterListSchema,
                Type.Any({
                  description:
                    'The normalized severity of a finding.This filter is deprecated. Instead, use SeverityLabel or FindingProviderFieldsSeverityLabel.',
                  deprecated: true,
                }),
              ]),
            ),
            SeverityLabel: Type.Optional(
              Type.Intersect([
                StringFilterListSchema,
                Type.Any({ description: "The label of a finding's severity." }),
              ]),
            ),
            Confidence: Type.Optional(
              Type.Intersect([
                NumberFilterListSchema,
                Type.Any({
                  description:
                    "<p>A finding's confidence. Confidence is defined as the likelihood that a finding accurately identifies the behavior or issue that it was intended to identify.</p> <p>Confidence is scored on a 0-100 basis using a ratio scale, where 0 means zero percent confidence and 100 means 100 percent confidence.</p>",
                }),
              ]),
            ),
            Criticality: Type.Optional(
              Type.Intersect([
                NumberFilterListSchema,
                Type.Any({
                  description:
                    '<p>The level of importance assigned to the resources associated with the finding.</p> <p>A score of 0 means that the underlying resources have no criticality, and a score of 100 is reserved for the most critical resources.</p>',
                }),
              ]),
            ),
            Title: Type.Optional(
              Type.Intersect([
                StringFilterListSchema,
                Type.Any({ description: "A finding's title." }),
              ]),
            ),
            Description: Type.Optional(
              Type.Intersect([
                StringFilterListSchema,
                Type.Any({ description: "A finding's description." }),
              ]),
            ),
            RecommendationText: Type.Optional(
              Type.Intersect([
                StringFilterListSchema,
                Type.Any({
                  description:
                    'The recommendation of what to do about the issue described in a finding.',
                }),
              ]),
            ),
            SourceUrl: Type.Optional(
              Type.Intersect([
                StringFilterListSchema,
                Type.Any({
                  description:
                    "A URL that links to a page about the current finding in the security-findings provider's solution.",
                }),
              ]),
            ),
            ProductFields: Type.Optional(
              Type.Intersect([
                MapFilterListSchema,
                Type.Any({
                  description:
                    "A data type where security-findings providers can include additional solution-specific details that aren't part of the defined <code>AwsSecurityFinding</code> format.",
                }),
              ]),
            ),
            ProductName: Type.Optional(
              Type.Intersect([
                StringFilterListSchema,
                Type.Any({
                  description: 'The name of the solution (product) that generates findings.',
                }),
              ]),
            ),
            CompanyName: Type.Optional(
              Type.Intersect([
                StringFilterListSchema,
                Type.Any({
                  description:
                    'The name of the findings provider (company) that owns the solution (product) that generates findings.',
                }),
              ]),
            ),
            UserDefinedFields: Type.Optional(
              Type.Intersect([
                MapFilterListSchema,
                Type.Any({
                  description:
                    'A list of name/value string pairs associated with the finding. These are custom, user-defined fields added to a finding. ',
                }),
              ]),
            ),
            MalwareName: Type.Optional(
              Type.Intersect([
                StringFilterListSchema,
                Type.Any({ description: 'The name of the malware that was observed.' }),
              ]),
            ),
            MalwareType: Type.Optional(
              Type.Intersect([
                StringFilterListSchema,
                Type.Any({ description: 'The type of the malware that was observed.' }),
              ]),
            ),
            MalwarePath: Type.Optional(
              Type.Intersect([
                StringFilterListSchema,
                Type.Any({ description: 'The filesystem path of the malware that was observed.' }),
              ]),
            ),
            MalwareState: Type.Optional(
              Type.Intersect([
                StringFilterListSchema,
                Type.Any({ description: 'The state of the malware that was observed.' }),
              ]),
            ),
            NetworkDirection: Type.Optional(
              Type.Intersect([
                StringFilterListSchema,
                Type.Any({
                  description:
                    'Indicates the direction of network traffic associated with a finding.',
                }),
              ]),
            ),
            NetworkProtocol: Type.Optional(
              Type.Intersect([
                StringFilterListSchema,
                Type.Any({
                  description: 'The protocol of network-related information about a finding.',
                }),
              ]),
            ),
            NetworkSourceIpV4: Type.Optional(
              Type.Intersect([
                IpFilterListSchema,
                Type.Any({
                  description:
                    'The source IPv4 address of network-related information about a finding.',
                }),
              ]),
            ),
            NetworkSourceIpV6: Type.Optional(
              Type.Intersect([
                IpFilterListSchema,
                Type.Any({
                  description:
                    'The source IPv6 address of network-related information about a finding.',
                }),
              ]),
            ),
            NetworkSourcePort: Type.Optional(
              Type.Intersect([
                NumberFilterListSchema,
                Type.Any({
                  description: 'The source port of network-related information about a finding.',
                }),
              ]),
            ),
            NetworkSourceDomain: Type.Optional(
              Type.Intersect([
                StringFilterListSchema,
                Type.Any({
                  description: 'The source domain of network-related information about a finding.',
                }),
              ]),
            ),
            NetworkSourceMac: Type.Optional(
              Type.Intersect([
                StringFilterListSchema,
                Type.Any({
                  description:
                    'The source media access control (MAC) address of network-related information about a finding.',
                }),
              ]),
            ),
            NetworkDestinationIpV4: Type.Optional(
              Type.Intersect([
                IpFilterListSchema,
                Type.Any({
                  description:
                    'The destination IPv4 address of network-related information about a finding.',
                }),
              ]),
            ),
            NetworkDestinationIpV6: Type.Optional(
              Type.Intersect([
                IpFilterListSchema,
                Type.Any({
                  description:
                    'The destination IPv6 address of network-related information about a finding.',
                }),
              ]),
            ),
            NetworkDestinationPort: Type.Optional(
              Type.Intersect([
                NumberFilterListSchema,
                Type.Any({
                  description:
                    'The destination port of network-related information about a finding.',
                }),
              ]),
            ),
            NetworkDestinationDomain: Type.Optional(
              Type.Intersect([
                StringFilterListSchema,
                Type.Any({
                  description:
                    'The destination domain of network-related information about a finding.',
                }),
              ]),
            ),
            ProcessName: Type.Optional(
              Type.Intersect([
                StringFilterListSchema,
                Type.Any({ description: 'The name of the process.' }),
              ]),
            ),
            ProcessPath: Type.Optional(
              Type.Intersect([
                StringFilterListSchema,
                Type.Any({ description: 'The path to the process executable.' }),
              ]),
            ),
            ProcessPid: Type.Optional(
              Type.Intersect([
                NumberFilterListSchema,
                Type.Any({ description: 'The process ID.' }),
              ]),
            ),
            ProcessParentPid: Type.Optional(
              Type.Intersect([
                NumberFilterListSchema,
                Type.Any({
                  description:
                    'The parent process ID. This field accepts positive integers between <code>O</code> and <code>2147483647</code>.',
                }),
              ]),
            ),
            ProcessLaunchedAt: Type.Optional(
              Type.Intersect([
                DateFilterListSchema,
                Type.Any({
                  description:
                    '<p>A timestamp that identifies when the process was launched.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
                }),
              ]),
            ),
            ProcessTerminatedAt: Type.Optional(
              Type.Intersect([
                DateFilterListSchema,
                Type.Any({
                  description:
                    '<p>A timestamp that identifies when the process was terminated.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
                }),
              ]),
            ),
            ThreatIntelIndicatorType: Type.Optional(
              Type.Intersect([
                StringFilterListSchema,
                Type.Any({ description: 'The type of a threat intelligence indicator.' }),
              ]),
            ),
            ThreatIntelIndicatorValue: Type.Optional(
              Type.Intersect([
                StringFilterListSchema,
                Type.Any({ description: 'The value of a threat intelligence indicator.' }),
              ]),
            ),
            ThreatIntelIndicatorCategory: Type.Optional(
              Type.Intersect([
                StringFilterListSchema,
                Type.Any({ description: 'The category of a threat intelligence indicator.' }),
              ]),
            ),
            ThreatIntelIndicatorLastObservedAt: Type.Optional(
              Type.Intersect([
                DateFilterListSchema,
                Type.Any({
                  description:
                    'A timestamp that identifies the last observation of a threat intelligence indicator.',
                }),
              ]),
            ),
            ThreatIntelIndicatorSource: Type.Optional(
              Type.Intersect([
                StringFilterListSchema,
                Type.Any({ description: 'The source of the threat intelligence.' }),
              ]),
            ),
            ThreatIntelIndicatorSourceUrl: Type.Optional(
              Type.Intersect([
                StringFilterListSchema,
                Type.Any({
                  description:
                    'The URL for more details from the source of the threat intelligence.',
                }),
              ]),
            ),
            ResourceType: Type.Optional(
              Type.Intersect([
                StringFilterListSchema,
                Type.Any({
                  description: 'Specifies the type of the resource that details are provided for.',
                }),
              ]),
            ),
            ResourceId: Type.Optional(
              Type.Intersect([
                StringFilterListSchema,
                Type.Any({ description: 'The canonical identifier for the given resource type.' }),
              ]),
            ),
            ResourcePartition: Type.Optional(
              Type.Intersect([
                StringFilterListSchema,
                Type.Any({
                  description:
                    'The canonical Amazon Web Services partition name that the Region is assigned to.',
                }),
              ]),
            ),
            ResourceRegion: Type.Optional(
              Type.Intersect([
                StringFilterListSchema,
                Type.Any({
                  description:
                    'The canonical Amazon Web Services external Region name where this resource is located.',
                }),
              ]),
            ),
            ResourceTags: Type.Optional(
              Type.Intersect([
                MapFilterListSchema,
                Type.Any({
                  description:
                    'A list of Amazon Web Services tags associated with a resource at the time the finding was processed.',
                }),
              ]),
            ),
            ResourceAwsEc2InstanceType: Type.Optional(
              Type.Intersect([
                StringFilterListSchema,
                Type.Any({ description: 'The instance type of the instance.' }),
              ]),
            ),
            ResourceAwsEc2InstanceImageId: Type.Optional(
              Type.Intersect([
                StringFilterListSchema,
                Type.Any({ description: 'The Amazon Machine Image (AMI) ID of the instance.' }),
              ]),
            ),
            ResourceAwsEc2InstanceIpV4Addresses: Type.Optional(
              Type.Intersect([
                IpFilterListSchema,
                Type.Any({ description: 'The IPv4 addresses associated with the instance.' }),
              ]),
            ),
            ResourceAwsEc2InstanceIpV6Addresses: Type.Optional(
              Type.Intersect([
                IpFilterListSchema,
                Type.Any({ description: 'The IPv6 addresses associated with the instance.' }),
              ]),
            ),
            ResourceAwsEc2InstanceKeyName: Type.Optional(
              Type.Intersect([
                StringFilterListSchema,
                Type.Any({ description: 'The key name associated with the instance.' }),
              ]),
            ),
            ResourceAwsEc2InstanceIamInstanceProfileArn: Type.Optional(
              Type.Intersect([
                StringFilterListSchema,
                Type.Any({ description: 'The IAM profile ARN of the instance.' }),
              ]),
            ),
            ResourceAwsEc2InstanceVpcId: Type.Optional(
              Type.Intersect([
                StringFilterListSchema,
                Type.Any({
                  description: 'The identifier of the VPC that the instance was launched in.',
                }),
              ]),
            ),
            ResourceAwsEc2InstanceSubnetId: Type.Optional(
              Type.Intersect([
                StringFilterListSchema,
                Type.Any({
                  description: 'The identifier of the subnet that the instance was launched in.',
                }),
              ]),
            ),
            ResourceAwsEc2InstanceLaunchedAt: Type.Optional(
              Type.Intersect([
                DateFilterListSchema,
                Type.Any({ description: 'The date and time the instance was launched.' }),
              ]),
            ),
            ResourceAwsS3BucketOwnerId: Type.Optional(
              Type.Intersect([
                StringFilterListSchema,
                Type.Any({ description: 'The canonical user ID of the owner of the S3 bucket.' }),
              ]),
            ),
            ResourceAwsS3BucketOwnerName: Type.Optional(
              Type.Intersect([
                StringFilterListSchema,
                Type.Any({ description: 'The display name of the owner of the S3 bucket.' }),
              ]),
            ),
            ResourceAwsIamAccessKeyUserName: Type.Optional(
              Type.Intersect([
                StringFilterListSchema,
                Type.Any({
                  description:
                    'The user associated with the IAM access key related to a finding.This filter is deprecated. Instead, use ResourceAwsIamAccessKeyPrincipalName.',
                  deprecated: true,
                }),
              ]),
            ),
            ResourceAwsIamAccessKeyPrincipalName: Type.Optional(
              Type.Intersect([
                StringFilterListSchema,
                Type.Any({
                  description:
                    'The name of the principal that is associated with an IAM access key.',
                }),
              ]),
            ),
            ResourceAwsIamAccessKeyStatus: Type.Optional(
              Type.Intersect([
                StringFilterListSchema,
                Type.Any({ description: 'The status of the IAM access key related to a finding.' }),
              ]),
            ),
            ResourceAwsIamAccessKeyCreatedAt: Type.Optional(
              Type.Intersect([
                DateFilterListSchema,
                Type.Any({
                  description: 'The creation date/time of the IAM access key related to a finding.',
                }),
              ]),
            ),
            ResourceAwsIamUserUserName: Type.Optional(
              Type.Intersect([
                StringFilterListSchema,
                Type.Any({ description: 'The name of an IAM user.' }),
              ]),
            ),
            ResourceContainerName: Type.Optional(
              Type.Intersect([
                StringFilterListSchema,
                Type.Any({ description: 'The name of the container related to a finding.' }),
              ]),
            ),
            ResourceContainerImageId: Type.Optional(
              Type.Intersect([
                StringFilterListSchema,
                Type.Any({ description: 'The identifier of the image related to a finding.' }),
              ]),
            ),
            ResourceContainerImageName: Type.Optional(
              Type.Intersect([
                StringFilterListSchema,
                Type.Any({ description: 'The name of the image related to a finding.' }),
              ]),
            ),
            ResourceContainerLaunchedAt: Type.Optional(
              Type.Intersect([
                DateFilterListSchema,
                Type.Any({
                  description:
                    '<p>A timestamp that identifies when the container was started.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
                }),
              ]),
            ),
            ResourceDetailsOther: Type.Optional(
              Type.Intersect([
                MapFilterListSchema,
                Type.Any({
                  description:
                    "The details of a resource that doesn't have a specific subfield for the resource type defined.",
                }),
              ]),
            ),
            ComplianceStatus: Type.Optional(
              Type.Intersect([
                StringFilterListSchema,
                Type.Any({
                  description:
                    'Exclusive to findings that are generated as the result of a check run against a specific rule in a supported standard, such as CIS Amazon Web Services Foundations. Contains security standard-related finding details.',
                }),
              ]),
            ),
            VerificationState: Type.Optional(
              Type.Intersect([
                StringFilterListSchema,
                Type.Any({ description: 'The veracity of a finding.' }),
              ]),
            ),
            WorkflowState: Type.Optional(
              Type.Intersect([
                StringFilterListSchema,
                Type.Any({
                  description:
                    '<p>The workflow state of a finding.</p> <p>Note that this field is deprecated. To search for a finding based on its workflow status, use <code>WorkflowStatus</code>.</p>',
                }),
              ]),
            ),
            WorkflowStatus: Type.Optional(
              Type.Intersect([
                StringFilterListSchema,
                Type.Any({
                  description:
                    '<p>The status of the investigation into a finding. Allowed values are the following.</p> <ul> <li> <p> <code>NEW</code> - The initial state of a finding, before it is reviewed.</p> <p>Security Hub also resets the workflow status from <code>NOTIFIED</code> or <code>RESOLVED</code> to <code>NEW</code> in the following cases:</p> <ul> <li> <p> <code>RecordState</code> changes from <code>ARCHIVED</code> to <code>ACTIVE</code>.</p> </li> <li> <p> <code>Compliance.Status</code> changes from <code>PASSED</code> to either <code>WARNING</code>, <code>FAILED</code>, or <code>NOT_AVAILABLE</code>.</p> </li> </ul> </li> <li> <p> <code>NOTIFIED</code> - Indicates that the resource owner has been notified about the security issue. Used when the initial reviewer is not the resource owner, and needs intervention from the resource owner.</p> <p>If one of the following occurs, the workflow status is changed automatically from <code>NOTIFIED</code> to <code>NEW</code>:</p> <ul> <li> <p> <code>RecordState</code> changes from <code>ARCHIVED</code> to <code>ACTIVE</code>.</p> </li> <li> <p> <code>Compliance.Status</code> changes from <code>PASSED</code> to <code>FAILED</code>, <code>WARNING</code>, or <code>NOT_AVAILABLE</code>.</p> </li> </ul> </li> <li> <p> <code>SUPPRESSED</code> - Indicates that you reviewed the finding and do not believe that any action is needed.</p> <p>The workflow status of a <code>SUPPRESSED</code> finding does not change if <code>RecordState</code> changes from <code>ARCHIVED</code> to <code>ACTIVE</code>.</p> </li> <li> <p> <code>RESOLVED</code> - The finding was reviewed and remediated and is now considered resolved. </p> <p>The finding remains <code>RESOLVED</code> unless one of the following occurs:</p> <ul> <li> <p> <code>RecordState</code> changes from <code>ARCHIVED</code> to <code>ACTIVE</code>.</p> </li> <li> <p> <code>Compliance.Status</code> changes from <code>PASSED</code> to <code>FAILED</code>, <code>WARNING</code>, or <code>NOT_AVAILABLE</code>.</p> </li> </ul> <p>In those cases, the workflow status is automatically reset to <code>NEW</code>.</p> <p>For findings from controls, if <code>Compliance.Status</code> is <code>PASSED</code>, then Security Hub automatically sets the workflow status to <code>RESOLVED</code>.</p> </li> </ul>',
                }),
              ]),
            ),
            RecordState: Type.Optional(
              Type.Intersect([
                StringFilterListSchema,
                Type.Any({ description: 'The updated record state for the finding.' }),
              ]),
            ),
            RelatedFindingsProductArn: Type.Optional(
              Type.Intersect([
                StringFilterListSchema,
                Type.Any({
                  description: 'The ARN of the solution that generated a related finding.',
                }),
              ]),
            ),
            RelatedFindingsId: Type.Optional(
              Type.Intersect([
                StringFilterListSchema,
                Type.Any({
                  description: 'The solution-generated identifier for a related finding.',
                }),
              ]),
            ),
            NoteText: Type.Optional(
              Type.Intersect([
                StringFilterListSchema,
                Type.Any({ description: 'The text of a note.' }),
              ]),
            ),
            NoteUpdatedAt: Type.Optional(
              Type.Intersect([
                DateFilterListSchema,
                Type.Any({ description: 'The timestamp of when the note was updated.' }),
              ]),
            ),
            NoteUpdatedBy: Type.Optional(
              Type.Intersect([
                StringFilterListSchema,
                Type.Any({ description: 'The principal that created a note.' }),
              ]),
            ),
            Keyword: Type.Optional(
              Type.Intersect([
                KeywordFilterListSchema,
                Type.Any({
                  description: 'A keyword for a finding.The Keyword property is deprecated.',
                  deprecated: true,
                }),
              ]),
            ),
            FindingProviderFieldsConfidence: Type.Optional(
              Type.Intersect([
                NumberFilterListSchema,
                Type.Any({
                  description:
                    '<p>The finding provider value for the finding confidence. Confidence is defined as the likelihood that a finding accurately identifies the behavior or issue that it was intended to identify.</p> <p>Confidence is scored on a 0-100 basis using a ratio scale, where 0 means zero percent confidence and 100 means 100 percent confidence.</p>',
                }),
              ]),
            ),
            FindingProviderFieldsCriticality: Type.Optional(
              Type.Intersect([
                NumberFilterListSchema,
                Type.Any({
                  description:
                    '<p>The finding provider value for the level of importance assigned to the resources associated with the findings.</p> <p>A score of 0 means that the underlying resources have no criticality, and a score of 100 is reserved for the most critical resources. </p>',
                }),
              ]),
            ),
            FindingProviderFieldsRelatedFindingsId: Type.Optional(
              Type.Intersect([
                StringFilterListSchema,
                Type.Any({
                  description:
                    'The finding identifier of a related finding that is identified by the finding provider.',
                }),
              ]),
            ),
            FindingProviderFieldsRelatedFindingsProductArn: Type.Optional(
              Type.Intersect([
                StringFilterListSchema,
                Type.Any({
                  description:
                    'The ARN of the solution that generated a related finding that is identified by the finding provider.',
                }),
              ]),
            ),
            FindingProviderFieldsSeverityLabel: Type.Optional(
              Type.Intersect([
                StringFilterListSchema,
                Type.Any({ description: 'The finding provider value for the severity label.' }),
              ]),
            ),
            FindingProviderFieldsSeverityOriginal: Type.Optional(
              Type.Intersect([
                StringFilterListSchema,
                Type.Any({
                  description: "The finding provider's original value for the severity.",
                }),
              ]),
            ),
            FindingProviderFieldsTypes: Type.Optional(
              Type.Intersect([
                StringFilterListSchema,
                Type.Any({
                  description:
                    '<p>One or more finding types that the finding provider assigned to the finding. Uses the format of <code>namespace/category/classifier</code> that classify a finding.</p> <p>Valid namespace values are: Software and Configuration Checks | TTPs | Effects | Unusual Behaviors | Sensitive Data Identifications</p>',
                }),
              ]),
            ),
            Sample: Type.Optional(
              Type.Intersect([
                BooleanFilterListSchema,
                Type.Any({
                  description:
                    'Indicates whether or not sample findings are included in the filter results.',
                }),
              ]),
            ),
            ComplianceSecurityControlId: Type.Optional(
              Type.Intersect([
                StringFilterListSchema,
                Type.Any({
                  description:
                    ' The unique identifier of a control across standards. Values for this field typically consist of an Amazon Web Service and a number, such as APIGateway.5. ',
                }),
              ]),
            ),
            ComplianceAssociatedStandardsId: Type.Optional(
              Type.Intersect([
                StringFilterListSchema,
                Type.Any({
                  description:
                    ' The unique identifier of a standard in which a control is enabled. This field consists of the resource portion of the Amazon Resource Name (ARN) returned for a standard in the <a href="https://docs.aws.amazon.com/securityhub/1.0/APIReference/API_DescribeStandards.html">DescribeStandards</a> API response. ',
                }),
              ]),
            ),
          },
          {
            description:
              '<p>A collection of attributes that are applied to all active Security Hub-aggregated findings and that result in a subset of findings that are included in this insight.</p> <p>You can filter by up to 10 finding attributes. For each attribute, you can provide up to 20 filter values.</p>',
          },
        ),
        Note: Type.Optional(
          Type.Object(
            {
              Text: Type.Optional(
                Type.Intersect([
                  NonEmptyStringSchema,
                  Type.Any({ description: 'The updated note text.' }),
                ]),
              ),
              UpdatedBy: Type.Optional(
                Type.Intersect([
                  NonEmptyStringSchema,
                  Type.Any({ description: 'The principal that updated the note.' }),
                ]),
              ),
            },
            { description: 'The updated note.' },
          ),
        ),
        RecordState: Type.Optional(
          Type.Union([Type.Literal('ACTIVE'), Type.Literal('ARCHIVED')], {
            description: 'The updated record state for the finding.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
