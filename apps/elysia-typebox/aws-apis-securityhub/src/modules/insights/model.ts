import { t, type UnwrapSchema } from 'elysia'
import {
  BooleanFilterListSchema,
  DateFilterListSchema,
  IpFilterListSchema,
  KeywordFilterListSchema,
  MapFilterListSchema,
  NonEmptyStringSchema,
  NumberFilterListSchema,
  StringFilterListSchema,
} from '../../components/schemas'

export const InsightsModel = {
  CreateInsightHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateInsightBody: t.Object({
    Name: t.String({
      pattern: '.*\\S.*',
      description: 'The name of the custom insight to create.',
    }),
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
    GroupByAttribute: t.String({
      pattern: '.*\\S.*',
      description:
        'The attribute used to group the findings for the insight. The grouping attribute identifies the type of item that the insight applies to. For example, if an insight is grouped by resource identifier, then the insight produces a list of resource identifiers.',
    }),
  }),
  DeleteInsightParams: t.Object({ InsightArn: t.String({ pattern: '.*\\S.*' }) }),
  DeleteInsightHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateInsightParams: t.Object({ InsightArn: t.String({ pattern: '.*\\S.*' }) }),
  UpdateInsightHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateInsightBody: t.Object({
    Name: t.Optional(
      t.String({ pattern: '.*\\S.*', description: 'The updated name for the insight.' }),
    ),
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
    GroupByAttribute: t.Optional(
      t.String({
        pattern: '.*\\S.*',
        description: 'The updated <code>GroupBy</code> attribute that defines this insight.',
      }),
    ),
  }),
  GetInsightResultsParams: t.Object({ InsightArn: t.String({ pattern: '.*\\S.*' }) }),
  GetInsightResultsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetInsightsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  GetInsightsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetInsightsBody: t.Object({
    InsightArns: t.Optional(
      t.Array(NonEmptyStringSchema, {
        description:
          'The ARNs of the insights to describe. If you do not provide any insight ARNs, then <code>GetInsights</code> returns all of your custom insights. It does not return any managed insights.',
      }),
    ),
    NextToken: t.Optional(
      t.String({
        description:
          '<p>The token that is required for pagination. On your first call to the <code>GetInsights</code> operation, set the value of this parameter to <code>NULL</code>.</p> <p>For subsequent calls to the operation, to continue listing data, set the value of this parameter to the value returned from the previous response.</p>',
      }),
    ),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description: 'The maximum number of items to return in the response.',
      }),
    ),
  }),
} as const

export type InsightsModel = {
  [k in keyof typeof InsightsModel]: UnwrapSchema<(typeof InsightsModel)[k]>
}
