import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        Findings: z
          .array(AwsSecurityFindingSchema)
          .min(1)
          .max(100)
          .meta({
            description:
              'A list of findings to import. To successfully import a finding, it must follow the <a href="https://docs.aws.amazon.com/securityhub/latest/userguide/securityhub-findings-format.html">Amazon Web Services Security Finding Format</a>. Maximum of 100 findings per request.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/findings/batchupdate',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        FindingIdentifiers: z
          .array(AwsSecurityFindingIdentifierSchema)
          .meta({
            description:
              '<p>The list of findings to update. <code>BatchUpdateFindings</code> can be used to update up to 100 findings at a time.</p> <p>For each finding, the list provides the finding identifier and the ARN of the finding provider.</p>',
          }),
        Note: z
          .object({
            Text: z
              .intersection(
                NonEmptyStringSchema,
                z.any().meta({ description: 'The updated note text.' }),
              )
              .exactOptional(),
            UpdatedBy: z
              .intersection(
                NonEmptyStringSchema,
                z.any().meta({ description: 'The principal that updated the note.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The updated note.' })
          .exactOptional(),
        Severity: z
          .object({
            Normalized: z
              .intersection(
                RatioScaleSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The normalized severity for the finding. This attribute is to be deprecated in favor of <code>Label</code>.</p> <p>If you provide <code>Normalized</code> and do not provide <code>Label</code>, <code>Label</code> is set automatically as follows.</p> <ul> <li> <p>0 - <code>INFORMATIONAL</code> </p> </li> <li> <p>1–39 - <code>LOW</code> </p> </li> <li> <p>40–69 - <code>MEDIUM</code> </p> </li> <li> <p>70–89 - <code>HIGH</code> </p> </li> <li> <p>90–100 - <code>CRITICAL</code> </p> </li> </ul>',
                  }),
              )
              .exactOptional(),
            Product: z
              .intersection(
                DoubleSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The native severity as defined by the Amazon Web Services service or integrated partner product that generated the finding.',
                  }),
              )
              .exactOptional(),
            Label: z
              .intersection(
                SeverityLabelSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The severity value of the finding. The allowed values are the following.</p> <ul> <li> <p> <code>INFORMATIONAL</code> - No issue was found.</p> </li> <li> <p> <code>LOW</code> - The issue does not require action on its own.</p> </li> <li> <p> <code>MEDIUM</code> - The issue must be addressed but not urgently.</p> </li> <li> <p> <code>HIGH</code> - The issue must be addressed as a priority.</p> </li> <li> <p> <code>CRITICAL</code> - The issue must be remediated immediately to avoid it escalating.</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Updates to the severity information for a finding.' })
          .exactOptional(),
        VerificationState: z
          .enum(['UNKNOWN', 'TRUE_POSITIVE', 'FALSE_POSITIVE', 'BENIGN_POSITIVE'])
          .meta({
            description:
              "<p>Indicates the veracity of a finding.</p> <p>The available values for <code>VerificationState</code> are as follows.</p> <ul> <li> <p> <code>UNKNOWN</code> – The default disposition of a security finding</p> </li> <li> <p> <code>TRUE_POSITIVE</code> – The security finding is confirmed</p> </li> <li> <p> <code>FALSE_POSITIVE</code> – The security finding was determined to be a false alarm</p> </li> <li> <p> <code>BENIGN_POSITIVE</code> – A special case of <code>TRUE_POSITIVE</code> where the finding doesn't pose any threat, is expected, or both</p> </li> </ul>",
          })
          .exactOptional(),
        Confidence: z
          .int()
          .min(0)
          .max(100)
          .meta({
            description:
              '<p>The updated value for the finding confidence. Confidence is defined as the likelihood that a finding accurately identifies the behavior or issue that it was intended to identify.</p> <p>Confidence is scored on a 0-100 basis using a ratio scale, where 0 means zero percent confidence and 100 means 100 percent confidence.</p>',
          })
          .exactOptional(),
        Criticality: z
          .int()
          .min(0)
          .max(100)
          .meta({
            description:
              '<p>The updated value for the level of importance assigned to the resources associated with the findings.</p> <p>A score of 0 means that the underlying resources have no criticality, and a score of 100 is reserved for the most critical resources. </p>',
          })
          .exactOptional(),
        Types: z
          .array(NonEmptyStringSchema)
          .meta({
            description:
              '<p>One or more finding types in the format of namespace/category/classifier that classify a finding.</p> <p>Valid namespace values are as follows.</p> <ul> <li> <p>Software and Configuration Checks</p> </li> <li> <p>TTPs</p> </li> <li> <p>Effects</p> </li> <li> <p>Unusual Behaviors</p> </li> <li> <p>Sensitive Data Identifications </p> </li> </ul>',
          })
          .exactOptional(),
        UserDefinedFields: z
          .record(z.string(), NonEmptyStringSchema)
          .meta({
            description:
              'A list of name/value string pairs associated with the finding. These are custom, user-defined fields added to a finding.',
          })
          .exactOptional(),
        Workflow: z
          .object({
            Status: z
              .intersection(
                WorkflowStatusSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The status of the investigation into the finding. The workflow status is specific to an individual finding. It does not affect the generation of new findings. For example, setting the workflow status to <code>SUPPRESSED</code> or <code>RESOLVED</code> does not prevent a new finding for the same issue.</p> <p>The allowed values are the following.</p> <ul> <li> <p> <code>NEW</code> - The initial state of a finding, before it is reviewed.</p> <p>Security Hub also resets <code>WorkFlowStatus</code> from <code>NOTIFIED</code> or <code>RESOLVED</code> to <code>NEW</code> in the following cases:</p> <ul> <li> <p>The record state changes from <code>ARCHIVED</code> to <code>ACTIVE</code>.</p> </li> <li> <p>The compliance status changes from <code>PASSED</code> to either <code>WARNING</code>, <code>FAILED</code>, or <code>NOT_AVAILABLE</code>.</p> </li> </ul> </li> <li> <p> <code>NOTIFIED</code> - Indicates that you notified the resource owner about the security issue. Used when the initial reviewer is not the resource owner, and needs intervention from the resource owner.</p> </li> <li> <p> <code>RESOLVED</code> - The finding was reviewed and remediated and is now considered resolved.</p> </li> <li> <p> <code>SUPPRESSED</code> - Indicates that you reviewed the finding and do not believe that any action is needed. The finding is no longer updated.</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Used to update information about the investigation into the finding.',
          })
          .exactOptional(),
        RelatedFindings: z
          .array(RelatedFindingSchema)
          .meta({ description: 'A list of findings that are related to the updated findings.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/findings',
    sValidator(
      'query',
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        Filters: z
          .object({
            ProductArn: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The ARN generated by Security Hub that uniquely identifies a third-party company (security findings provider) after this provider's product (solution that generates findings) is registered with Security Hub.",
                  }),
              )
              .exactOptional(),
            AwsAccountId: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon Web Services account ID that a finding is generated in.',
                  }),
              )
              .exactOptional(),
            Id: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The security findings provider-specific identifier for a finding.',
                  }),
              )
              .exactOptional(),
            GeneratorId: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The identifier for the solution-specific component (a discrete unit of logic) that generated a finding. In various security-findings providers' solutions, this generator can be called a rule, a check, a detector, a plugin, etc.",
                  }),
              )
              .exactOptional(),
            Region: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The Region from which the finding was generated.' }),
              )
              .exactOptional(),
            Type: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A finding type in the format of <code>namespace/category/classifier</code> that classifies a finding.',
                  }),
              )
              .exactOptional(),
            FirstObservedAt: z
              .intersection(
                DateFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>An ISO8601-formatted timestamp that indicates when the security-findings provider first observed the potential security issue that a finding captured.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
                  }),
              )
              .exactOptional(),
            LastObservedAt: z
              .intersection(
                DateFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>An ISO8601-formatted timestamp that indicates when the security-findings provider most recently observed the potential security issue that a finding captured.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
                  }),
              )
              .exactOptional(),
            CreatedAt: z
              .intersection(
                DateFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>An ISO8601-formatted timestamp that indicates when the security-findings provider captured the potential security issue that a finding captured.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
                  }),
              )
              .exactOptional(),
            UpdatedAt: z
              .intersection(
                DateFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>An ISO8601-formatted timestamp that indicates when the security-findings provider last updated the finding record. </p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
                  }),
              )
              .exactOptional(),
            SeverityProduct: z
              .intersection(
                NumberFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The native severity as defined by the security-findings provider's solution that generated the finding.This filter is deprecated. Instead, use FindingProviderSeverityOriginal.",
                    deprecated: true,
                  }),
              )
              .exactOptional(),
            SeverityNormalized: z
              .intersection(
                NumberFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The normalized severity of a finding.This filter is deprecated. Instead, use SeverityLabel or FindingProviderFieldsSeverityLabel.',
                    deprecated: true,
                  }),
              )
              .exactOptional(),
            SeverityLabel: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: "The label of a finding's severity." }),
              )
              .exactOptional(),
            Confidence: z
              .intersection(
                NumberFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      "<p>A finding's confidence. Confidence is defined as the likelihood that a finding accurately identifies the behavior or issue that it was intended to identify.</p> <p>Confidence is scored on a 0-100 basis using a ratio scale, where 0 means zero percent confidence and 100 means 100 percent confidence.</p>",
                  }),
              )
              .exactOptional(),
            Criticality: z
              .intersection(
                NumberFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The level of importance assigned to the resources associated with the finding.</p> <p>A score of 0 means that the underlying resources have no criticality, and a score of 100 is reserved for the most critical resources.</p>',
                  }),
              )
              .exactOptional(),
            Title: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: "A finding's title." }),
              )
              .exactOptional(),
            Description: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: "A finding's description." }),
              )
              .exactOptional(),
            RecommendationText: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The recommendation of what to do about the issue described in a finding.',
                  }),
              )
              .exactOptional(),
            SourceUrl: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      "A URL that links to a page about the current finding in the security-findings provider's solution.",
                  }),
              )
              .exactOptional(),
            ProductFields: z
              .intersection(
                MapFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      "A data type where security-findings providers can include additional solution-specific details that aren't part of the defined <code>AwsSecurityFinding</code> format.",
                  }),
              )
              .exactOptional(),
            ProductName: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description: 'The name of the solution (product) that generates findings.',
                  }),
              )
              .exactOptional(),
            CompanyName: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The name of the findings provider (company) that owns the solution (product) that generates findings.',
                  }),
              )
              .exactOptional(),
            UserDefinedFields: z
              .intersection(
                MapFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A list of name/value string pairs associated with the finding. These are custom, user-defined fields added to a finding. ',
                  }),
              )
              .exactOptional(),
            MalwareName: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The name of the malware that was observed.' }),
              )
              .exactOptional(),
            MalwareType: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The type of the malware that was observed.' }),
              )
              .exactOptional(),
            MalwarePath: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({ description: 'The filesystem path of the malware that was observed.' }),
              )
              .exactOptional(),
            MalwareState: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The state of the malware that was observed.' }),
              )
              .exactOptional(),
            NetworkDirection: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Indicates the direction of network traffic associated with a finding.',
                  }),
              )
              .exactOptional(),
            NetworkProtocol: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description: 'The protocol of network-related information about a finding.',
                  }),
              )
              .exactOptional(),
            NetworkSourceIpV4: z
              .intersection(
                IpFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The source IPv4 address of network-related information about a finding.',
                  }),
              )
              .exactOptional(),
            NetworkSourceIpV6: z
              .intersection(
                IpFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The source IPv6 address of network-related information about a finding.',
                  }),
              )
              .exactOptional(),
            NetworkSourcePort: z
              .intersection(
                NumberFilterListSchema,
                z
                  .any()
                  .meta({
                    description: 'The source port of network-related information about a finding.',
                  }),
              )
              .exactOptional(),
            NetworkSourceDomain: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The source domain of network-related information about a finding.',
                  }),
              )
              .exactOptional(),
            NetworkSourceMac: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The source media access control (MAC) address of network-related information about a finding.',
                  }),
              )
              .exactOptional(),
            NetworkDestinationIpV4: z
              .intersection(
                IpFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The destination IPv4 address of network-related information about a finding.',
                  }),
              )
              .exactOptional(),
            NetworkDestinationIpV6: z
              .intersection(
                IpFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The destination IPv6 address of network-related information about a finding.',
                  }),
              )
              .exactOptional(),
            NetworkDestinationPort: z
              .intersection(
                NumberFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The destination port of network-related information about a finding.',
                  }),
              )
              .exactOptional(),
            NetworkDestinationDomain: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The destination domain of network-related information about a finding.',
                  }),
              )
              .exactOptional(),
            ProcessName: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The name of the process.' }),
              )
              .exactOptional(),
            ProcessPath: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The path to the process executable.' }),
              )
              .exactOptional(),
            ProcessPid: z
              .intersection(
                NumberFilterListSchema,
                z.any().meta({ description: 'The process ID.' }),
              )
              .exactOptional(),
            ProcessParentPid: z
              .intersection(
                NumberFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The parent process ID. This field accepts positive integers between <code>O</code> and <code>2147483647</code>.',
                  }),
              )
              .exactOptional(),
            ProcessLaunchedAt: z
              .intersection(
                DateFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A timestamp that identifies when the process was launched.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
                  }),
              )
              .exactOptional(),
            ProcessTerminatedAt: z
              .intersection(
                DateFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A timestamp that identifies when the process was terminated.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
                  }),
              )
              .exactOptional(),
            ThreatIntelIndicatorType: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The type of a threat intelligence indicator.' }),
              )
              .exactOptional(),
            ThreatIntelIndicatorValue: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The value of a threat intelligence indicator.' }),
              )
              .exactOptional(),
            ThreatIntelIndicatorCategory: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The category of a threat intelligence indicator.' }),
              )
              .exactOptional(),
            ThreatIntelIndicatorLastObservedAt: z
              .intersection(
                DateFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A timestamp that identifies the last observation of a threat intelligence indicator.',
                  }),
              )
              .exactOptional(),
            ThreatIntelIndicatorSource: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The source of the threat intelligence.' }),
              )
              .exactOptional(),
            ThreatIntelIndicatorSourceUrl: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The URL for more details from the source of the threat intelligence.',
                  }),
              )
              .exactOptional(),
            ResourceType: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies the type of the resource that details are provided for.',
                  }),
              )
              .exactOptional(),
            ResourceId: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({ description: 'The canonical identifier for the given resource type.' }),
              )
              .exactOptional(),
            ResourcePartition: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The canonical Amazon Web Services partition name that the Region is assigned to.',
                  }),
              )
              .exactOptional(),
            ResourceRegion: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The canonical Amazon Web Services external Region name where this resource is located.',
                  }),
              )
              .exactOptional(),
            ResourceTags: z
              .intersection(
                MapFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A list of Amazon Web Services tags associated with a resource at the time the finding was processed.',
                  }),
              )
              .exactOptional(),
            ResourceAwsEc2InstanceType: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The instance type of the instance.' }),
              )
              .exactOptional(),
            ResourceAwsEc2InstanceImageId: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The Amazon Machine Image (AMI) ID of the instance.' }),
              )
              .exactOptional(),
            ResourceAwsEc2InstanceIpV4Addresses: z
              .intersection(
                IpFilterListSchema,
                z.any().meta({ description: 'The IPv4 addresses associated with the instance.' }),
              )
              .exactOptional(),
            ResourceAwsEc2InstanceIpV6Addresses: z
              .intersection(
                IpFilterListSchema,
                z.any().meta({ description: 'The IPv6 addresses associated with the instance.' }),
              )
              .exactOptional(),
            ResourceAwsEc2InstanceKeyName: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The key name associated with the instance.' }),
              )
              .exactOptional(),
            ResourceAwsEc2InstanceIamInstanceProfileArn: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The IAM profile ARN of the instance.' }),
              )
              .exactOptional(),
            ResourceAwsEc2InstanceVpcId: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description: 'The identifier of the VPC that the instance was launched in.',
                  }),
              )
              .exactOptional(),
            ResourceAwsEc2InstanceSubnetId: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description: 'The identifier of the subnet that the instance was launched in.',
                  }),
              )
              .exactOptional(),
            ResourceAwsEc2InstanceLaunchedAt: z
              .intersection(
                DateFilterListSchema,
                z.any().meta({ description: 'The date and time the instance was launched.' }),
              )
              .exactOptional(),
            ResourceAwsS3BucketOwnerId: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({ description: 'The canonical user ID of the owner of the S3 bucket.' }),
              )
              .exactOptional(),
            ResourceAwsS3BucketOwnerName: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The display name of the owner of the S3 bucket.' }),
              )
              .exactOptional(),
            ResourceAwsIamAccessKeyUserName: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The user associated with the IAM access key related to a finding.This filter is deprecated. Instead, use ResourceAwsIamAccessKeyPrincipalName.',
                    deprecated: true,
                  }),
              )
              .exactOptional(),
            ResourceAwsIamAccessKeyPrincipalName: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The name of the principal that is associated with an IAM access key.',
                  }),
              )
              .exactOptional(),
            ResourceAwsIamAccessKeyStatus: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({ description: 'The status of the IAM access key related to a finding.' }),
              )
              .exactOptional(),
            ResourceAwsIamAccessKeyCreatedAt: z
              .intersection(
                DateFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The creation date/time of the IAM access key related to a finding.',
                  }),
              )
              .exactOptional(),
            ResourceAwsIamUserUserName: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The name of an IAM user.' }),
              )
              .exactOptional(),
            ResourceContainerName: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The name of the container related to a finding.' }),
              )
              .exactOptional(),
            ResourceContainerImageId: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The identifier of the image related to a finding.' }),
              )
              .exactOptional(),
            ResourceContainerImageName: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The name of the image related to a finding.' }),
              )
              .exactOptional(),
            ResourceContainerLaunchedAt: z
              .intersection(
                DateFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A timestamp that identifies when the container was started.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
                  }),
              )
              .exactOptional(),
            ResourceDetailsOther: z
              .intersection(
                MapFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The details of a resource that doesn't have a specific subfield for the resource type defined.",
                  }),
              )
              .exactOptional(),
            ComplianceStatus: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Exclusive to findings that are generated as the result of a check run against a specific rule in a supported standard, such as CIS Amazon Web Services Foundations. Contains security standard-related finding details.',
                  }),
              )
              .exactOptional(),
            VerificationState: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The veracity of a finding.' }),
              )
              .exactOptional(),
            WorkflowState: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The workflow state of a finding.</p> <p>Note that this field is deprecated. To search for a finding based on its workflow status, use <code>WorkflowStatus</code>.</p>',
                  }),
              )
              .exactOptional(),
            WorkflowStatus: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The status of the investigation into a finding. Allowed values are the following.</p> <ul> <li> <p> <code>NEW</code> - The initial state of a finding, before it is reviewed.</p> <p>Security Hub also resets the workflow status from <code>NOTIFIED</code> or <code>RESOLVED</code> to <code>NEW</code> in the following cases:</p> <ul> <li> <p> <code>RecordState</code> changes from <code>ARCHIVED</code> to <code>ACTIVE</code>.</p> </li> <li> <p> <code>Compliance.Status</code> changes from <code>PASSED</code> to either <code>WARNING</code>, <code>FAILED</code>, or <code>NOT_AVAILABLE</code>.</p> </li> </ul> </li> <li> <p> <code>NOTIFIED</code> - Indicates that the resource owner has been notified about the security issue. Used when the initial reviewer is not the resource owner, and needs intervention from the resource owner.</p> <p>If one of the following occurs, the workflow status is changed automatically from <code>NOTIFIED</code> to <code>NEW</code>:</p> <ul> <li> <p> <code>RecordState</code> changes from <code>ARCHIVED</code> to <code>ACTIVE</code>.</p> </li> <li> <p> <code>Compliance.Status</code> changes from <code>PASSED</code> to <code>FAILED</code>, <code>WARNING</code>, or <code>NOT_AVAILABLE</code>.</p> </li> </ul> </li> <li> <p> <code>SUPPRESSED</code> - Indicates that you reviewed the finding and do not believe that any action is needed.</p> <p>The workflow status of a <code>SUPPRESSED</code> finding does not change if <code>RecordState</code> changes from <code>ARCHIVED</code> to <code>ACTIVE</code>.</p> </li> <li> <p> <code>RESOLVED</code> - The finding was reviewed and remediated and is now considered resolved. </p> <p>The finding remains <code>RESOLVED</code> unless one of the following occurs:</p> <ul> <li> <p> <code>RecordState</code> changes from <code>ARCHIVED</code> to <code>ACTIVE</code>.</p> </li> <li> <p> <code>Compliance.Status</code> changes from <code>PASSED</code> to <code>FAILED</code>, <code>WARNING</code>, or <code>NOT_AVAILABLE</code>.</p> </li> </ul> <p>In those cases, the workflow status is automatically reset to <code>NEW</code>.</p> <p>For findings from controls, if <code>Compliance.Status</code> is <code>PASSED</code>, then Security Hub automatically sets the workflow status to <code>RESOLVED</code>.</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
            RecordState: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The updated record state for the finding.' }),
              )
              .exactOptional(),
            RelatedFindingsProductArn: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description: 'The ARN of the solution that generated a related finding.',
                  }),
              )
              .exactOptional(),
            RelatedFindingsId: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description: 'The solution-generated identifier for a related finding.',
                  }),
              )
              .exactOptional(),
            NoteText: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The text of a note.' }),
              )
              .exactOptional(),
            NoteUpdatedAt: z
              .intersection(
                DateFilterListSchema,
                z.any().meta({ description: 'The timestamp of when the note was updated.' }),
              )
              .exactOptional(),
            NoteUpdatedBy: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The principal that created a note.' }),
              )
              .exactOptional(),
            Keyword: z
              .intersection(
                KeywordFilterListSchema,
                z
                  .any()
                  .meta({
                    description: 'A keyword for a finding.The Keyword property is deprecated.',
                    deprecated: true,
                  }),
              )
              .exactOptional(),
            FindingProviderFieldsConfidence: z
              .intersection(
                NumberFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The finding provider value for the finding confidence. Confidence is defined as the likelihood that a finding accurately identifies the behavior or issue that it was intended to identify.</p> <p>Confidence is scored on a 0-100 basis using a ratio scale, where 0 means zero percent confidence and 100 means 100 percent confidence.</p>',
                  }),
              )
              .exactOptional(),
            FindingProviderFieldsCriticality: z
              .intersection(
                NumberFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The finding provider value for the level of importance assigned to the resources associated with the findings.</p> <p>A score of 0 means that the underlying resources have no criticality, and a score of 100 is reserved for the most critical resources. </p>',
                  }),
              )
              .exactOptional(),
            FindingProviderFieldsRelatedFindingsId: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The finding identifier of a related finding that is identified by the finding provider.',
                  }),
              )
              .exactOptional(),
            FindingProviderFieldsRelatedFindingsProductArn: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The ARN of the solution that generated a related finding that is identified by the finding provider.',
                  }),
              )
              .exactOptional(),
            FindingProviderFieldsSeverityLabel: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The finding provider value for the severity label.' }),
              )
              .exactOptional(),
            FindingProviderFieldsSeverityOriginal: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({ description: "The finding provider's original value for the severity." }),
              )
              .exactOptional(),
            FindingProviderFieldsTypes: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>One or more finding types that the finding provider assigned to the finding. Uses the format of <code>namespace/category/classifier</code> that classify a finding.</p> <p>Valid namespace values are: Software and Configuration Checks | TTPs | Effects | Unusual Behaviors | Sensitive Data Identifications</p>',
                  }),
              )
              .exactOptional(),
            Sample: z
              .intersection(
                BooleanFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Indicates whether or not sample findings are included in the filter results.',
                  }),
              )
              .exactOptional(),
            ComplianceSecurityControlId: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      ' The unique identifier of a control across standards. Values for this field typically consist of an Amazon Web Service and a number, such as APIGateway.5. ',
                  }),
              )
              .exactOptional(),
            ComplianceAssociatedStandardsId: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      ' The unique identifier of a standard in which a control is enabled. This field consists of the resource portion of the Amazon Resource Name (ARN) returned for a standard in the <a href="https://docs.aws.amazon.com/securityhub/1.0/APIReference/API_DescribeStandards.html">DescribeStandards</a> API response. ',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p>A collection of attributes that are applied to all active Security Hub-aggregated findings and that result in a subset of findings that are included in this insight.</p> <p>You can filter by up to 10 finding attributes. For each attribute, you can provide up to 20 filter values.</p>',
          })
          .exactOptional(),
        SortCriteria: z
          .array(SortCriterionSchema)
          .meta({
            description: 'The finding attributes used to sort the list of returned findings.',
          })
          .exactOptional(),
        NextToken: z
          .string()
          .meta({
            description:
              '<p>The token that is required for pagination. On your first call to the <code>GetFindings</code> operation, set the value of this parameter to <code>NULL</code>.</p> <p>For subsequent calls to the operation, to continue listing data, set the value of this parameter to the value returned from the previous response.</p>',
          })
          .exactOptional(),
        MaxResults: z
          .int()
          .min(1)
          .max(100)
          .meta({ description: 'The maximum number of findings to return.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/findings',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        Filters: z
          .object({
            ProductArn: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The ARN generated by Security Hub that uniquely identifies a third-party company (security findings provider) after this provider's product (solution that generates findings) is registered with Security Hub.",
                  }),
              )
              .exactOptional(),
            AwsAccountId: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon Web Services account ID that a finding is generated in.',
                  }),
              )
              .exactOptional(),
            Id: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The security findings provider-specific identifier for a finding.',
                  }),
              )
              .exactOptional(),
            GeneratorId: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The identifier for the solution-specific component (a discrete unit of logic) that generated a finding. In various security-findings providers' solutions, this generator can be called a rule, a check, a detector, a plugin, etc.",
                  }),
              )
              .exactOptional(),
            Region: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The Region from which the finding was generated.' }),
              )
              .exactOptional(),
            Type: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A finding type in the format of <code>namespace/category/classifier</code> that classifies a finding.',
                  }),
              )
              .exactOptional(),
            FirstObservedAt: z
              .intersection(
                DateFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>An ISO8601-formatted timestamp that indicates when the security-findings provider first observed the potential security issue that a finding captured.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
                  }),
              )
              .exactOptional(),
            LastObservedAt: z
              .intersection(
                DateFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>An ISO8601-formatted timestamp that indicates when the security-findings provider most recently observed the potential security issue that a finding captured.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
                  }),
              )
              .exactOptional(),
            CreatedAt: z
              .intersection(
                DateFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>An ISO8601-formatted timestamp that indicates when the security-findings provider captured the potential security issue that a finding captured.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
                  }),
              )
              .exactOptional(),
            UpdatedAt: z
              .intersection(
                DateFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>An ISO8601-formatted timestamp that indicates when the security-findings provider last updated the finding record. </p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
                  }),
              )
              .exactOptional(),
            SeverityProduct: z
              .intersection(
                NumberFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The native severity as defined by the security-findings provider's solution that generated the finding.This filter is deprecated. Instead, use FindingProviderSeverityOriginal.",
                    deprecated: true,
                  }),
              )
              .exactOptional(),
            SeverityNormalized: z
              .intersection(
                NumberFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The normalized severity of a finding.This filter is deprecated. Instead, use SeverityLabel or FindingProviderFieldsSeverityLabel.',
                    deprecated: true,
                  }),
              )
              .exactOptional(),
            SeverityLabel: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: "The label of a finding's severity." }),
              )
              .exactOptional(),
            Confidence: z
              .intersection(
                NumberFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      "<p>A finding's confidence. Confidence is defined as the likelihood that a finding accurately identifies the behavior or issue that it was intended to identify.</p> <p>Confidence is scored on a 0-100 basis using a ratio scale, where 0 means zero percent confidence and 100 means 100 percent confidence.</p>",
                  }),
              )
              .exactOptional(),
            Criticality: z
              .intersection(
                NumberFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The level of importance assigned to the resources associated with the finding.</p> <p>A score of 0 means that the underlying resources have no criticality, and a score of 100 is reserved for the most critical resources.</p>',
                  }),
              )
              .exactOptional(),
            Title: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: "A finding's title." }),
              )
              .exactOptional(),
            Description: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: "A finding's description." }),
              )
              .exactOptional(),
            RecommendationText: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The recommendation of what to do about the issue described in a finding.',
                  }),
              )
              .exactOptional(),
            SourceUrl: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      "A URL that links to a page about the current finding in the security-findings provider's solution.",
                  }),
              )
              .exactOptional(),
            ProductFields: z
              .intersection(
                MapFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      "A data type where security-findings providers can include additional solution-specific details that aren't part of the defined <code>AwsSecurityFinding</code> format.",
                  }),
              )
              .exactOptional(),
            ProductName: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description: 'The name of the solution (product) that generates findings.',
                  }),
              )
              .exactOptional(),
            CompanyName: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The name of the findings provider (company) that owns the solution (product) that generates findings.',
                  }),
              )
              .exactOptional(),
            UserDefinedFields: z
              .intersection(
                MapFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A list of name/value string pairs associated with the finding. These are custom, user-defined fields added to a finding. ',
                  }),
              )
              .exactOptional(),
            MalwareName: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The name of the malware that was observed.' }),
              )
              .exactOptional(),
            MalwareType: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The type of the malware that was observed.' }),
              )
              .exactOptional(),
            MalwarePath: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({ description: 'The filesystem path of the malware that was observed.' }),
              )
              .exactOptional(),
            MalwareState: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The state of the malware that was observed.' }),
              )
              .exactOptional(),
            NetworkDirection: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Indicates the direction of network traffic associated with a finding.',
                  }),
              )
              .exactOptional(),
            NetworkProtocol: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description: 'The protocol of network-related information about a finding.',
                  }),
              )
              .exactOptional(),
            NetworkSourceIpV4: z
              .intersection(
                IpFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The source IPv4 address of network-related information about a finding.',
                  }),
              )
              .exactOptional(),
            NetworkSourceIpV6: z
              .intersection(
                IpFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The source IPv6 address of network-related information about a finding.',
                  }),
              )
              .exactOptional(),
            NetworkSourcePort: z
              .intersection(
                NumberFilterListSchema,
                z
                  .any()
                  .meta({
                    description: 'The source port of network-related information about a finding.',
                  }),
              )
              .exactOptional(),
            NetworkSourceDomain: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The source domain of network-related information about a finding.',
                  }),
              )
              .exactOptional(),
            NetworkSourceMac: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The source media access control (MAC) address of network-related information about a finding.',
                  }),
              )
              .exactOptional(),
            NetworkDestinationIpV4: z
              .intersection(
                IpFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The destination IPv4 address of network-related information about a finding.',
                  }),
              )
              .exactOptional(),
            NetworkDestinationIpV6: z
              .intersection(
                IpFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The destination IPv6 address of network-related information about a finding.',
                  }),
              )
              .exactOptional(),
            NetworkDestinationPort: z
              .intersection(
                NumberFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The destination port of network-related information about a finding.',
                  }),
              )
              .exactOptional(),
            NetworkDestinationDomain: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The destination domain of network-related information about a finding.',
                  }),
              )
              .exactOptional(),
            ProcessName: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The name of the process.' }),
              )
              .exactOptional(),
            ProcessPath: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The path to the process executable.' }),
              )
              .exactOptional(),
            ProcessPid: z
              .intersection(
                NumberFilterListSchema,
                z.any().meta({ description: 'The process ID.' }),
              )
              .exactOptional(),
            ProcessParentPid: z
              .intersection(
                NumberFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The parent process ID. This field accepts positive integers between <code>O</code> and <code>2147483647</code>.',
                  }),
              )
              .exactOptional(),
            ProcessLaunchedAt: z
              .intersection(
                DateFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A timestamp that identifies when the process was launched.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
                  }),
              )
              .exactOptional(),
            ProcessTerminatedAt: z
              .intersection(
                DateFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A timestamp that identifies when the process was terminated.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
                  }),
              )
              .exactOptional(),
            ThreatIntelIndicatorType: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The type of a threat intelligence indicator.' }),
              )
              .exactOptional(),
            ThreatIntelIndicatorValue: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The value of a threat intelligence indicator.' }),
              )
              .exactOptional(),
            ThreatIntelIndicatorCategory: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The category of a threat intelligence indicator.' }),
              )
              .exactOptional(),
            ThreatIntelIndicatorLastObservedAt: z
              .intersection(
                DateFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A timestamp that identifies the last observation of a threat intelligence indicator.',
                  }),
              )
              .exactOptional(),
            ThreatIntelIndicatorSource: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The source of the threat intelligence.' }),
              )
              .exactOptional(),
            ThreatIntelIndicatorSourceUrl: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The URL for more details from the source of the threat intelligence.',
                  }),
              )
              .exactOptional(),
            ResourceType: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies the type of the resource that details are provided for.',
                  }),
              )
              .exactOptional(),
            ResourceId: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({ description: 'The canonical identifier for the given resource type.' }),
              )
              .exactOptional(),
            ResourcePartition: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The canonical Amazon Web Services partition name that the Region is assigned to.',
                  }),
              )
              .exactOptional(),
            ResourceRegion: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The canonical Amazon Web Services external Region name where this resource is located.',
                  }),
              )
              .exactOptional(),
            ResourceTags: z
              .intersection(
                MapFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A list of Amazon Web Services tags associated with a resource at the time the finding was processed.',
                  }),
              )
              .exactOptional(),
            ResourceAwsEc2InstanceType: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The instance type of the instance.' }),
              )
              .exactOptional(),
            ResourceAwsEc2InstanceImageId: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The Amazon Machine Image (AMI) ID of the instance.' }),
              )
              .exactOptional(),
            ResourceAwsEc2InstanceIpV4Addresses: z
              .intersection(
                IpFilterListSchema,
                z.any().meta({ description: 'The IPv4 addresses associated with the instance.' }),
              )
              .exactOptional(),
            ResourceAwsEc2InstanceIpV6Addresses: z
              .intersection(
                IpFilterListSchema,
                z.any().meta({ description: 'The IPv6 addresses associated with the instance.' }),
              )
              .exactOptional(),
            ResourceAwsEc2InstanceKeyName: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The key name associated with the instance.' }),
              )
              .exactOptional(),
            ResourceAwsEc2InstanceIamInstanceProfileArn: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The IAM profile ARN of the instance.' }),
              )
              .exactOptional(),
            ResourceAwsEc2InstanceVpcId: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description: 'The identifier of the VPC that the instance was launched in.',
                  }),
              )
              .exactOptional(),
            ResourceAwsEc2InstanceSubnetId: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description: 'The identifier of the subnet that the instance was launched in.',
                  }),
              )
              .exactOptional(),
            ResourceAwsEc2InstanceLaunchedAt: z
              .intersection(
                DateFilterListSchema,
                z.any().meta({ description: 'The date and time the instance was launched.' }),
              )
              .exactOptional(),
            ResourceAwsS3BucketOwnerId: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({ description: 'The canonical user ID of the owner of the S3 bucket.' }),
              )
              .exactOptional(),
            ResourceAwsS3BucketOwnerName: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The display name of the owner of the S3 bucket.' }),
              )
              .exactOptional(),
            ResourceAwsIamAccessKeyUserName: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The user associated with the IAM access key related to a finding.This filter is deprecated. Instead, use ResourceAwsIamAccessKeyPrincipalName.',
                    deprecated: true,
                  }),
              )
              .exactOptional(),
            ResourceAwsIamAccessKeyPrincipalName: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The name of the principal that is associated with an IAM access key.',
                  }),
              )
              .exactOptional(),
            ResourceAwsIamAccessKeyStatus: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({ description: 'The status of the IAM access key related to a finding.' }),
              )
              .exactOptional(),
            ResourceAwsIamAccessKeyCreatedAt: z
              .intersection(
                DateFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The creation date/time of the IAM access key related to a finding.',
                  }),
              )
              .exactOptional(),
            ResourceAwsIamUserUserName: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The name of an IAM user.' }),
              )
              .exactOptional(),
            ResourceContainerName: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The name of the container related to a finding.' }),
              )
              .exactOptional(),
            ResourceContainerImageId: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The identifier of the image related to a finding.' }),
              )
              .exactOptional(),
            ResourceContainerImageName: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The name of the image related to a finding.' }),
              )
              .exactOptional(),
            ResourceContainerLaunchedAt: z
              .intersection(
                DateFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A timestamp that identifies when the container was started.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
                  }),
              )
              .exactOptional(),
            ResourceDetailsOther: z
              .intersection(
                MapFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The details of a resource that doesn't have a specific subfield for the resource type defined.",
                  }),
              )
              .exactOptional(),
            ComplianceStatus: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Exclusive to findings that are generated as the result of a check run against a specific rule in a supported standard, such as CIS Amazon Web Services Foundations. Contains security standard-related finding details.',
                  }),
              )
              .exactOptional(),
            VerificationState: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The veracity of a finding.' }),
              )
              .exactOptional(),
            WorkflowState: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The workflow state of a finding.</p> <p>Note that this field is deprecated. To search for a finding based on its workflow status, use <code>WorkflowStatus</code>.</p>',
                  }),
              )
              .exactOptional(),
            WorkflowStatus: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The status of the investigation into a finding. Allowed values are the following.</p> <ul> <li> <p> <code>NEW</code> - The initial state of a finding, before it is reviewed.</p> <p>Security Hub also resets the workflow status from <code>NOTIFIED</code> or <code>RESOLVED</code> to <code>NEW</code> in the following cases:</p> <ul> <li> <p> <code>RecordState</code> changes from <code>ARCHIVED</code> to <code>ACTIVE</code>.</p> </li> <li> <p> <code>Compliance.Status</code> changes from <code>PASSED</code> to either <code>WARNING</code>, <code>FAILED</code>, or <code>NOT_AVAILABLE</code>.</p> </li> </ul> </li> <li> <p> <code>NOTIFIED</code> - Indicates that the resource owner has been notified about the security issue. Used when the initial reviewer is not the resource owner, and needs intervention from the resource owner.</p> <p>If one of the following occurs, the workflow status is changed automatically from <code>NOTIFIED</code> to <code>NEW</code>:</p> <ul> <li> <p> <code>RecordState</code> changes from <code>ARCHIVED</code> to <code>ACTIVE</code>.</p> </li> <li> <p> <code>Compliance.Status</code> changes from <code>PASSED</code> to <code>FAILED</code>, <code>WARNING</code>, or <code>NOT_AVAILABLE</code>.</p> </li> </ul> </li> <li> <p> <code>SUPPRESSED</code> - Indicates that you reviewed the finding and do not believe that any action is needed.</p> <p>The workflow status of a <code>SUPPRESSED</code> finding does not change if <code>RecordState</code> changes from <code>ARCHIVED</code> to <code>ACTIVE</code>.</p> </li> <li> <p> <code>RESOLVED</code> - The finding was reviewed and remediated and is now considered resolved. </p> <p>The finding remains <code>RESOLVED</code> unless one of the following occurs:</p> <ul> <li> <p> <code>RecordState</code> changes from <code>ARCHIVED</code> to <code>ACTIVE</code>.</p> </li> <li> <p> <code>Compliance.Status</code> changes from <code>PASSED</code> to <code>FAILED</code>, <code>WARNING</code>, or <code>NOT_AVAILABLE</code>.</p> </li> </ul> <p>In those cases, the workflow status is automatically reset to <code>NEW</code>.</p> <p>For findings from controls, if <code>Compliance.Status</code> is <code>PASSED</code>, then Security Hub automatically sets the workflow status to <code>RESOLVED</code>.</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
            RecordState: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The updated record state for the finding.' }),
              )
              .exactOptional(),
            RelatedFindingsProductArn: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description: 'The ARN of the solution that generated a related finding.',
                  }),
              )
              .exactOptional(),
            RelatedFindingsId: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description: 'The solution-generated identifier for a related finding.',
                  }),
              )
              .exactOptional(),
            NoteText: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The text of a note.' }),
              )
              .exactOptional(),
            NoteUpdatedAt: z
              .intersection(
                DateFilterListSchema,
                z.any().meta({ description: 'The timestamp of when the note was updated.' }),
              )
              .exactOptional(),
            NoteUpdatedBy: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The principal that created a note.' }),
              )
              .exactOptional(),
            Keyword: z
              .intersection(
                KeywordFilterListSchema,
                z
                  .any()
                  .meta({
                    description: 'A keyword for a finding.The Keyword property is deprecated.',
                    deprecated: true,
                  }),
              )
              .exactOptional(),
            FindingProviderFieldsConfidence: z
              .intersection(
                NumberFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The finding provider value for the finding confidence. Confidence is defined as the likelihood that a finding accurately identifies the behavior or issue that it was intended to identify.</p> <p>Confidence is scored on a 0-100 basis using a ratio scale, where 0 means zero percent confidence and 100 means 100 percent confidence.</p>',
                  }),
              )
              .exactOptional(),
            FindingProviderFieldsCriticality: z
              .intersection(
                NumberFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The finding provider value for the level of importance assigned to the resources associated with the findings.</p> <p>A score of 0 means that the underlying resources have no criticality, and a score of 100 is reserved for the most critical resources. </p>',
                  }),
              )
              .exactOptional(),
            FindingProviderFieldsRelatedFindingsId: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The finding identifier of a related finding that is identified by the finding provider.',
                  }),
              )
              .exactOptional(),
            FindingProviderFieldsRelatedFindingsProductArn: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The ARN of the solution that generated a related finding that is identified by the finding provider.',
                  }),
              )
              .exactOptional(),
            FindingProviderFieldsSeverityLabel: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The finding provider value for the severity label.' }),
              )
              .exactOptional(),
            FindingProviderFieldsSeverityOriginal: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({ description: "The finding provider's original value for the severity." }),
              )
              .exactOptional(),
            FindingProviderFieldsTypes: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>One or more finding types that the finding provider assigned to the finding. Uses the format of <code>namespace/category/classifier</code> that classify a finding.</p> <p>Valid namespace values are: Software and Configuration Checks | TTPs | Effects | Unusual Behaviors | Sensitive Data Identifications</p>',
                  }),
              )
              .exactOptional(),
            Sample: z
              .intersection(
                BooleanFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Indicates whether or not sample findings are included in the filter results.',
                  }),
              )
              .exactOptional(),
            ComplianceSecurityControlId: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      ' The unique identifier of a control across standards. Values for this field typically consist of an Amazon Web Service and a number, such as APIGateway.5. ',
                  }),
              )
              .exactOptional(),
            ComplianceAssociatedStandardsId: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      ' The unique identifier of a standard in which a control is enabled. This field consists of the resource portion of the Amazon Resource Name (ARN) returned for a standard in the <a href="https://docs.aws.amazon.com/securityhub/1.0/APIReference/API_DescribeStandards.html">DescribeStandards</a> API response. ',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p>A collection of attributes that are applied to all active Security Hub-aggregated findings and that result in a subset of findings that are included in this insight.</p> <p>You can filter by up to 10 finding attributes. For each attribute, you can provide up to 20 filter values.</p>',
          }),
        Note: z
          .object({
            Text: z
              .intersection(
                NonEmptyStringSchema,
                z.any().meta({ description: 'The updated note text.' }),
              )
              .exactOptional(),
            UpdatedBy: z
              .intersection(
                NonEmptyStringSchema,
                z.any().meta({ description: 'The principal that updated the note.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The updated note.' })
          .exactOptional(),
        RecordState: z
          .enum(['ACTIVE', 'ARCHIVED'])
          .meta({ description: 'The updated record state for the finding.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
