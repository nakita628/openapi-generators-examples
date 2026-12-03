import { t, type UnwrapSchema } from 'elysia'
import {
  AwsSecurityFindingSchema,
  AwsSecurityFindingIdentifierSchema,
  BooleanFilterListSchema,
  DateFilterListSchema,
  DoubleSchema,
  IpFilterListSchema,
  KeywordFilterListSchema,
  MapFilterListSchema,
  NonEmptyStringSchema,
  NumberFilterListSchema,
  RatioScaleSchema,
  RelatedFindingSchema,
  SeverityLabelSchema,
  SortCriterionSchema,
  StringFilterListSchema,
  WorkflowStatusSchema,
} from '../../components/schemas'

export const FindingsModel = {
  BatchImportFindingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchImportFindingsBody: t.Object({
    Findings: t.Array(AwsSecurityFindingSchema, {
      minItems: 1,
      maxItems: 100,
      description:
        'A list of findings to import. To successfully import a finding, it must follow the <a href="https://docs.aws.amazon.com/securityhub/latest/userguide/securityhub-findings-format.html">Amazon Web Services Security Finding Format</a>. Maximum of 100 findings per request.',
    }),
  }),
  BatchUpdateFindingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchUpdateFindingsBody: t.Object({
    FindingIdentifiers: t.Array(AwsSecurityFindingIdentifierSchema, {
      description:
        '<p>The list of findings to update. <code>BatchUpdateFindings</code> can be used to update up to 100 findings at a time.</p> <p>For each finding, the list provides the finding identifier and the ARN of the finding provider.</p>',
    }),
    Note: t.Optional(
      t.Object(
        {
          Text: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
          UpdatedBy: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
        },
        { description: 'The updated note.' },
      ),
    ),
    Severity: t.Optional(
      t.Object(
        {
          Normalized: t.Optional(t.Intersect([RatioScaleSchema, t.Unknown()])),
          Product: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
          Label: t.Optional(t.Intersect([SeverityLabelSchema, t.Unknown()])),
        },
        { description: 'Updates to the severity information for a finding.' },
      ),
    ),
    VerificationState: t.Optional(
      t.UnionEnum(['UNKNOWN', 'TRUE_POSITIVE', 'FALSE_POSITIVE', 'BENIGN_POSITIVE'], {
        description:
          "<p>Indicates the veracity of a finding.</p> <p>The available values for <code>VerificationState</code> are as follows.</p> <ul> <li> <p> <code>UNKNOWN</code> – The default disposition of a security finding</p> </li> <li> <p> <code>TRUE_POSITIVE</code> – The security finding is confirmed</p> </li> <li> <p> <code>FALSE_POSITIVE</code> – The security finding was determined to be a false alarm</p> </li> <li> <p> <code>BENIGN_POSITIVE</code> – A special case of <code>TRUE_POSITIVE</code> where the finding doesn't pose any threat, is expected, or both</p> </li> </ul>",
        default: undefined,
      }),
    ),
    Confidence: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 100,
        description:
          '<p>The updated value for the finding confidence. Confidence is defined as the likelihood that a finding accurately identifies the behavior or issue that it was intended to identify.</p> <p>Confidence is scored on a 0-100 basis using a ratio scale, where 0 means zero percent confidence and 100 means 100 percent confidence.</p>',
      }),
    ),
    Criticality: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 100,
        description:
          '<p>The updated value for the level of importance assigned to the resources associated with the findings.</p> <p>A score of 0 means that the underlying resources have no criticality, and a score of 100 is reserved for the most critical resources. </p>',
      }),
    ),
    Types: t.Optional(
      t.Array(NonEmptyStringSchema, {
        description:
          '<p>One or more finding types in the format of namespace/category/classifier that classify a finding.</p> <p>Valid namespace values are as follows.</p> <ul> <li> <p>Software and Configuration Checks</p> </li> <li> <p>TTPs</p> </li> <li> <p>Effects</p> </li> <li> <p>Unusual Behaviors</p> </li> <li> <p>Sensitive Data Identifications </p> </li> </ul>',
      }),
    ),
    UserDefinedFields: t.Optional(
      t.Record(t.String(), NonEmptyStringSchema, {
        description:
          'A list of name/value string pairs associated with the finding. These are custom, user-defined fields added to a finding.',
      }),
    ),
    Workflow: t.Optional(
      t.Object(
        { Status: t.Optional(t.Intersect([WorkflowStatusSchema, t.Unknown()])) },
        { description: 'Used to update information about the investigation into the finding.' },
      ),
    ),
    RelatedFindings: t.Optional(
      t.Array(RelatedFindingSchema, {
        description: 'A list of findings that are related to the updated findings.',
      }),
    ),
  }),
  GetFindingsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  GetFindingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetFindingsBody: t.Object({
    Filters: t.Optional(
      t.Object(
        {
          ProductArn: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
          AwsAccountId: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
          Id: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
          GeneratorId: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
          Region: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
          Type: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
          FirstObservedAt: t.Optional(t.Intersect([DateFilterListSchema, t.Unknown()])),
          LastObservedAt: t.Optional(t.Intersect([DateFilterListSchema, t.Unknown()])),
          CreatedAt: t.Optional(t.Intersect([DateFilterListSchema, t.Unknown()])),
          UpdatedAt: t.Optional(t.Intersect([DateFilterListSchema, t.Unknown()])),
          SeverityProduct: t.Optional(t.Intersect([NumberFilterListSchema, t.Unknown()])),
          SeverityNormalized: t.Optional(t.Intersect([NumberFilterListSchema, t.Unknown()])),
          SeverityLabel: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
          Confidence: t.Optional(t.Intersect([NumberFilterListSchema, t.Unknown()])),
          Criticality: t.Optional(t.Intersect([NumberFilterListSchema, t.Unknown()])),
          Title: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
          Description: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
          RecommendationText: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
          SourceUrl: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
          ProductFields: t.Optional(t.Intersect([MapFilterListSchema, t.Unknown()])),
          ProductName: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
          CompanyName: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
          UserDefinedFields: t.Optional(t.Intersect([MapFilterListSchema, t.Unknown()])),
          MalwareName: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
          MalwareType: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
          MalwarePath: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
          MalwareState: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
          NetworkDirection: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
          NetworkProtocol: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
          NetworkSourceIpV4: t.Optional(t.Intersect([IpFilterListSchema, t.Unknown()])),
          NetworkSourceIpV6: t.Optional(t.Intersect([IpFilterListSchema, t.Unknown()])),
          NetworkSourcePort: t.Optional(t.Intersect([NumberFilterListSchema, t.Unknown()])),
          NetworkSourceDomain: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
          NetworkSourceMac: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
          NetworkDestinationIpV4: t.Optional(t.Intersect([IpFilterListSchema, t.Unknown()])),
          NetworkDestinationIpV6: t.Optional(t.Intersect([IpFilterListSchema, t.Unknown()])),
          NetworkDestinationPort: t.Optional(t.Intersect([NumberFilterListSchema, t.Unknown()])),
          NetworkDestinationDomain: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
          ProcessName: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
          ProcessPath: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
          ProcessPid: t.Optional(t.Intersect([NumberFilterListSchema, t.Unknown()])),
          ProcessParentPid: t.Optional(t.Intersect([NumberFilterListSchema, t.Unknown()])),
          ProcessLaunchedAt: t.Optional(t.Intersect([DateFilterListSchema, t.Unknown()])),
          ProcessTerminatedAt: t.Optional(t.Intersect([DateFilterListSchema, t.Unknown()])),
          ThreatIntelIndicatorType: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
          ThreatIntelIndicatorValue: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
          ThreatIntelIndicatorCategory: t.Optional(
            t.Intersect([StringFilterListSchema, t.Unknown()]),
          ),
          ThreatIntelIndicatorLastObservedAt: t.Optional(
            t.Intersect([DateFilterListSchema, t.Unknown()]),
          ),
          ThreatIntelIndicatorSource: t.Optional(
            t.Intersect([StringFilterListSchema, t.Unknown()]),
          ),
          ThreatIntelIndicatorSourceUrl: t.Optional(
            t.Intersect([StringFilterListSchema, t.Unknown()]),
          ),
          ResourceType: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
          ResourceId: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
          ResourcePartition: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
          ResourceRegion: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
          ResourceTags: t.Optional(t.Intersect([MapFilterListSchema, t.Unknown()])),
          ResourceAwsEc2InstanceType: t.Optional(
            t.Intersect([StringFilterListSchema, t.Unknown()]),
          ),
          ResourceAwsEc2InstanceImageId: t.Optional(
            t.Intersect([StringFilterListSchema, t.Unknown()]),
          ),
          ResourceAwsEc2InstanceIpV4Addresses: t.Optional(
            t.Intersect([IpFilterListSchema, t.Unknown()]),
          ),
          ResourceAwsEc2InstanceIpV6Addresses: t.Optional(
            t.Intersect([IpFilterListSchema, t.Unknown()]),
          ),
          ResourceAwsEc2InstanceKeyName: t.Optional(
            t.Intersect([StringFilterListSchema, t.Unknown()]),
          ),
          ResourceAwsEc2InstanceIamInstanceProfileArn: t.Optional(
            t.Intersect([StringFilterListSchema, t.Unknown()]),
          ),
          ResourceAwsEc2InstanceVpcId: t.Optional(
            t.Intersect([StringFilterListSchema, t.Unknown()]),
          ),
          ResourceAwsEc2InstanceSubnetId: t.Optional(
            t.Intersect([StringFilterListSchema, t.Unknown()]),
          ),
          ResourceAwsEc2InstanceLaunchedAt: t.Optional(
            t.Intersect([DateFilterListSchema, t.Unknown()]),
          ),
          ResourceAwsS3BucketOwnerId: t.Optional(
            t.Intersect([StringFilterListSchema, t.Unknown()]),
          ),
          ResourceAwsS3BucketOwnerName: t.Optional(
            t.Intersect([StringFilterListSchema, t.Unknown()]),
          ),
          ResourceAwsIamAccessKeyUserName: t.Optional(
            t.Intersect([StringFilterListSchema, t.Unknown()]),
          ),
          ResourceAwsIamAccessKeyPrincipalName: t.Optional(
            t.Intersect([StringFilterListSchema, t.Unknown()]),
          ),
          ResourceAwsIamAccessKeyStatus: t.Optional(
            t.Intersect([StringFilterListSchema, t.Unknown()]),
          ),
          ResourceAwsIamAccessKeyCreatedAt: t.Optional(
            t.Intersect([DateFilterListSchema, t.Unknown()]),
          ),
          ResourceAwsIamUserUserName: t.Optional(
            t.Intersect([StringFilterListSchema, t.Unknown()]),
          ),
          ResourceContainerName: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
          ResourceContainerImageId: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
          ResourceContainerImageName: t.Optional(
            t.Intersect([StringFilterListSchema, t.Unknown()]),
          ),
          ResourceContainerLaunchedAt: t.Optional(t.Intersect([DateFilterListSchema, t.Unknown()])),
          ResourceDetailsOther: t.Optional(t.Intersect([MapFilterListSchema, t.Unknown()])),
          ComplianceStatus: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
          VerificationState: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
          WorkflowState: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
          WorkflowStatus: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
          RecordState: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
          RelatedFindingsProductArn: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
          RelatedFindingsId: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
          NoteText: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
          NoteUpdatedAt: t.Optional(t.Intersect([DateFilterListSchema, t.Unknown()])),
          NoteUpdatedBy: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
          Keyword: t.Optional(t.Intersect([KeywordFilterListSchema, t.Unknown()])),
          FindingProviderFieldsConfidence: t.Optional(
            t.Intersect([NumberFilterListSchema, t.Unknown()]),
          ),
          FindingProviderFieldsCriticality: t.Optional(
            t.Intersect([NumberFilterListSchema, t.Unknown()]),
          ),
          FindingProviderFieldsRelatedFindingsId: t.Optional(
            t.Intersect([StringFilterListSchema, t.Unknown()]),
          ),
          FindingProviderFieldsRelatedFindingsProductArn: t.Optional(
            t.Intersect([StringFilterListSchema, t.Unknown()]),
          ),
          FindingProviderFieldsSeverityLabel: t.Optional(
            t.Intersect([StringFilterListSchema, t.Unknown()]),
          ),
          FindingProviderFieldsSeverityOriginal: t.Optional(
            t.Intersect([StringFilterListSchema, t.Unknown()]),
          ),
          FindingProviderFieldsTypes: t.Optional(
            t.Intersect([StringFilterListSchema, t.Unknown()]),
          ),
          Sample: t.Optional(t.Intersect([BooleanFilterListSchema, t.Unknown()])),
          ComplianceSecurityControlId: t.Optional(
            t.Intersect([StringFilterListSchema, t.Unknown()]),
          ),
          ComplianceAssociatedStandardsId: t.Optional(
            t.Intersect([StringFilterListSchema, t.Unknown()]),
          ),
        },
        {
          description:
            '<p>A collection of attributes that are applied to all active Security Hub-aggregated findings and that result in a subset of findings that are included in this insight.</p> <p>You can filter by up to 10 finding attributes. For each attribute, you can provide up to 20 filter values.</p>',
        },
      ),
    ),
    SortCriteria: t.Optional(
      t.Array(SortCriterionSchema, {
        description: 'The finding attributes used to sort the list of returned findings.',
      }),
    ),
    NextToken: t.Optional(
      t.String({
        description:
          '<p>The token that is required for pagination. On your first call to the <code>GetFindings</code> operation, set the value of this parameter to <code>NULL</code>.</p> <p>For subsequent calls to the operation, to continue listing data, set the value of this parameter to the value returned from the previous response.</p>',
      }),
    ),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description: 'The maximum number of findings to return.',
      }),
    ),
  }),
  UpdateFindingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateFindingsBody: t.Object({
    Filters: t.Object(
      {
        ProductArn: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
        AwsAccountId: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
        Id: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
        GeneratorId: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
        Region: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
        Type: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
        FirstObservedAt: t.Optional(t.Intersect([DateFilterListSchema, t.Unknown()])),
        LastObservedAt: t.Optional(t.Intersect([DateFilterListSchema, t.Unknown()])),
        CreatedAt: t.Optional(t.Intersect([DateFilterListSchema, t.Unknown()])),
        UpdatedAt: t.Optional(t.Intersect([DateFilterListSchema, t.Unknown()])),
        SeverityProduct: t.Optional(t.Intersect([NumberFilterListSchema, t.Unknown()])),
        SeverityNormalized: t.Optional(t.Intersect([NumberFilterListSchema, t.Unknown()])),
        SeverityLabel: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
        Confidence: t.Optional(t.Intersect([NumberFilterListSchema, t.Unknown()])),
        Criticality: t.Optional(t.Intersect([NumberFilterListSchema, t.Unknown()])),
        Title: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
        Description: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
        RecommendationText: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
        SourceUrl: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
        ProductFields: t.Optional(t.Intersect([MapFilterListSchema, t.Unknown()])),
        ProductName: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
        CompanyName: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
        UserDefinedFields: t.Optional(t.Intersect([MapFilterListSchema, t.Unknown()])),
        MalwareName: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
        MalwareType: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
        MalwarePath: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
        MalwareState: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
        NetworkDirection: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
        NetworkProtocol: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
        NetworkSourceIpV4: t.Optional(t.Intersect([IpFilterListSchema, t.Unknown()])),
        NetworkSourceIpV6: t.Optional(t.Intersect([IpFilterListSchema, t.Unknown()])),
        NetworkSourcePort: t.Optional(t.Intersect([NumberFilterListSchema, t.Unknown()])),
        NetworkSourceDomain: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
        NetworkSourceMac: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
        NetworkDestinationIpV4: t.Optional(t.Intersect([IpFilterListSchema, t.Unknown()])),
        NetworkDestinationIpV6: t.Optional(t.Intersect([IpFilterListSchema, t.Unknown()])),
        NetworkDestinationPort: t.Optional(t.Intersect([NumberFilterListSchema, t.Unknown()])),
        NetworkDestinationDomain: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
        ProcessName: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
        ProcessPath: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
        ProcessPid: t.Optional(t.Intersect([NumberFilterListSchema, t.Unknown()])),
        ProcessParentPid: t.Optional(t.Intersect([NumberFilterListSchema, t.Unknown()])),
        ProcessLaunchedAt: t.Optional(t.Intersect([DateFilterListSchema, t.Unknown()])),
        ProcessTerminatedAt: t.Optional(t.Intersect([DateFilterListSchema, t.Unknown()])),
        ThreatIntelIndicatorType: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
        ThreatIntelIndicatorValue: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
        ThreatIntelIndicatorCategory: t.Optional(
          t.Intersect([StringFilterListSchema, t.Unknown()]),
        ),
        ThreatIntelIndicatorLastObservedAt: t.Optional(
          t.Intersect([DateFilterListSchema, t.Unknown()]),
        ),
        ThreatIntelIndicatorSource: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
        ThreatIntelIndicatorSourceUrl: t.Optional(
          t.Intersect([StringFilterListSchema, t.Unknown()]),
        ),
        ResourceType: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
        ResourceId: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
        ResourcePartition: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
        ResourceRegion: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
        ResourceTags: t.Optional(t.Intersect([MapFilterListSchema, t.Unknown()])),
        ResourceAwsEc2InstanceType: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
        ResourceAwsEc2InstanceImageId: t.Optional(
          t.Intersect([StringFilterListSchema, t.Unknown()]),
        ),
        ResourceAwsEc2InstanceIpV4Addresses: t.Optional(
          t.Intersect([IpFilterListSchema, t.Unknown()]),
        ),
        ResourceAwsEc2InstanceIpV6Addresses: t.Optional(
          t.Intersect([IpFilterListSchema, t.Unknown()]),
        ),
        ResourceAwsEc2InstanceKeyName: t.Optional(
          t.Intersect([StringFilterListSchema, t.Unknown()]),
        ),
        ResourceAwsEc2InstanceIamInstanceProfileArn: t.Optional(
          t.Intersect([StringFilterListSchema, t.Unknown()]),
        ),
        ResourceAwsEc2InstanceVpcId: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
        ResourceAwsEc2InstanceSubnetId: t.Optional(
          t.Intersect([StringFilterListSchema, t.Unknown()]),
        ),
        ResourceAwsEc2InstanceLaunchedAt: t.Optional(
          t.Intersect([DateFilterListSchema, t.Unknown()]),
        ),
        ResourceAwsS3BucketOwnerId: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
        ResourceAwsS3BucketOwnerName: t.Optional(
          t.Intersect([StringFilterListSchema, t.Unknown()]),
        ),
        ResourceAwsIamAccessKeyUserName: t.Optional(
          t.Intersect([StringFilterListSchema, t.Unknown()]),
        ),
        ResourceAwsIamAccessKeyPrincipalName: t.Optional(
          t.Intersect([StringFilterListSchema, t.Unknown()]),
        ),
        ResourceAwsIamAccessKeyStatus: t.Optional(
          t.Intersect([StringFilterListSchema, t.Unknown()]),
        ),
        ResourceAwsIamAccessKeyCreatedAt: t.Optional(
          t.Intersect([DateFilterListSchema, t.Unknown()]),
        ),
        ResourceAwsIamUserUserName: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
        ResourceContainerName: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
        ResourceContainerImageId: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
        ResourceContainerImageName: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
        ResourceContainerLaunchedAt: t.Optional(t.Intersect([DateFilterListSchema, t.Unknown()])),
        ResourceDetailsOther: t.Optional(t.Intersect([MapFilterListSchema, t.Unknown()])),
        ComplianceStatus: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
        VerificationState: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
        WorkflowState: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
        WorkflowStatus: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
        RecordState: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
        RelatedFindingsProductArn: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
        RelatedFindingsId: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
        NoteText: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
        NoteUpdatedAt: t.Optional(t.Intersect([DateFilterListSchema, t.Unknown()])),
        NoteUpdatedBy: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
        Keyword: t.Optional(t.Intersect([KeywordFilterListSchema, t.Unknown()])),
        FindingProviderFieldsConfidence: t.Optional(
          t.Intersect([NumberFilterListSchema, t.Unknown()]),
        ),
        FindingProviderFieldsCriticality: t.Optional(
          t.Intersect([NumberFilterListSchema, t.Unknown()]),
        ),
        FindingProviderFieldsRelatedFindingsId: t.Optional(
          t.Intersect([StringFilterListSchema, t.Unknown()]),
        ),
        FindingProviderFieldsRelatedFindingsProductArn: t.Optional(
          t.Intersect([StringFilterListSchema, t.Unknown()]),
        ),
        FindingProviderFieldsSeverityLabel: t.Optional(
          t.Intersect([StringFilterListSchema, t.Unknown()]),
        ),
        FindingProviderFieldsSeverityOriginal: t.Optional(
          t.Intersect([StringFilterListSchema, t.Unknown()]),
        ),
        FindingProviderFieldsTypes: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
        Sample: t.Optional(t.Intersect([BooleanFilterListSchema, t.Unknown()])),
        ComplianceSecurityControlId: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
        ComplianceAssociatedStandardsId: t.Optional(
          t.Intersect([StringFilterListSchema, t.Unknown()]),
        ),
      },
      {
        description:
          '<p>A collection of attributes that are applied to all active Security Hub-aggregated findings and that result in a subset of findings that are included in this insight.</p> <p>You can filter by up to 10 finding attributes. For each attribute, you can provide up to 20 filter values.</p>',
      },
    ),
    Note: t.Optional(
      t.Object(
        {
          Text: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
          UpdatedBy: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
        },
        { description: 'The updated note.' },
      ),
    ),
    RecordState: t.Optional(
      t.UnionEnum(['ACTIVE', 'ARCHIVED'], {
        description: 'The updated record state for the finding.',
        default: undefined,
      }),
    ),
  }),
} as const

export type FindingsModel = {
  [k in keyof typeof FindingsModel]: UnwrapSchema<(typeof FindingsModel)[k]>
}
