import { t, type UnwrapSchema } from 'elysia'
import {
  ARNSchema,
  AutoTuneDesiredStateSchema,
  AutoTuneMaintenanceScheduleListSchema,
  BooleanSchema,
  ColdStorageOptionsSchema,
  DescribePackagesFilterSchema,
  DomainNameSchema,
  DomainNameFqdnSchema,
  ESPartitionInstanceTypeSchema,
  ESWarmPartitionInstanceTypeSchema,
  FilterSchema,
  IdentityPoolIdSchema,
  IntegerClassSchema,
  KmsKeyIdSchema,
  LogPublishingOptionSchema,
  MasterUserOptionsSchema,
  OwnerIdSchema,
  RegionSchema,
  RoleArnSchema,
  RollbackOnDisableSchema,
  S3BucketNameSchema,
  S3KeySchema,
  SAMLOptionsInputSchema,
  StringSchema,
  StringListSchema,
  TLSSecurityPolicySchema,
  TagSchema,
  UserPoolIdSchema,
  VolumeTypeSchema,
  VpcEndpointIdSchema,
  ZoneAwarenessConfigSchema,
} from '../../components/schemas'

export const _20150101Model = {
  AcceptInboundCrossClusterSearchConnectionParams: t.Object({ ConnectionId: t.String() }),
  AcceptInboundCrossClusterSearchConnectionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AddTagsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AddTagsBody: t.Object({
    ARN: t.String({
      description:
        'The Amazon Resource Name (ARN) of the Elasticsearch domain. See <a href="http://docs.aws.amazon.com/IAM/latest/UserGuide/index.html?Using_Identifiers.html" target="_blank">Identifiers for IAM Entities</a> in <i>Using AWS Identity and Access Management</i> for more information.',
    }),
    TagList: t.Array(TagSchema, { description: 'A list of <code>Tag</code> ' }),
  }),
  AssociatePackageParams: t.Object({
    PackageID: t.String(),
    DomainName: t.String({
      pattern: '[a-z][a-z0-9\\-]+',
      minLength: 3,
      maxLength: 28,
      description:
        'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
    }),
  }),
  AssociatePackageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AuthorizeVpcEndpointAccessParams: t.Object({
    DomainName: t.String({
      pattern: '[a-z][a-z0-9\\-]+',
      minLength: 3,
      maxLength: 28,
      description:
        'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
    }),
  }),
  AuthorizeVpcEndpointAccessHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AuthorizeVpcEndpointAccessBody: t.Object({
    Account: t.String({ pattern: '^[0-9]+$', description: 'The account ID to grant access to.' }),
  }),
  CancelElasticsearchServiceSoftwareUpdateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CancelElasticsearchServiceSoftwareUpdateBody: t.Object({
    DomainName: t.String({
      pattern: '[a-z][a-z0-9\\-]+',
      minLength: 3,
      maxLength: 28,
      description:
        'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
    }),
  }),
  CreateElasticsearchDomainHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateElasticsearchDomainBody: t.Object({
    DomainName: t.String({
      pattern: '[a-z][a-z0-9\\-]+',
      minLength: 3,
      maxLength: 28,
      description:
        'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
    }),
    ElasticsearchVersion: t.Optional(
      t.String({
        pattern: '^[0-9]{1}\\.[0-9]{1,2}$|^OpenSearch_[0-9]{1,2}\\.[0-9]{1,2}$',
        description:
          'String of format X.Y to specify version for the Elasticsearch domain eg. "1.5" or "2.3". For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomains" target="_blank">Creating Elasticsearch Domains</a> in the <i>Amazon Elasticsearch Service Developer Guide</i>.',
      }),
    ),
    ElasticsearchClusterConfig: t.Optional(
      t.Object(
        {
          InstanceType: t.Optional(t.Intersect([ESPartitionInstanceTypeSchema, t.Unknown()])),
          InstanceCount: t.Optional(t.Intersect([IntegerClassSchema, t.Unknown()])),
          DedicatedMasterEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          ZoneAwarenessEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          ZoneAwarenessConfig: t.Optional(t.Intersect([ZoneAwarenessConfigSchema, t.Unknown()])),
          DedicatedMasterType: t.Optional(
            t.Intersect([ESPartitionInstanceTypeSchema, t.Unknown()]),
          ),
          DedicatedMasterCount: t.Optional(t.Intersect([IntegerClassSchema, t.Unknown()])),
          WarmEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          WarmType: t.Optional(t.Intersect([ESWarmPartitionInstanceTypeSchema, t.Unknown()])),
          WarmCount: t.Optional(t.Intersect([IntegerClassSchema, t.Unknown()])),
          ColdStorageOptions: t.Optional(t.Intersect([ColdStorageOptionsSchema, t.Unknown()])),
        },
        {
          description:
            'Specifies the configuration for the domain cluster, such as the type and number of instances.',
        },
      ),
    ),
    EBSOptions: t.Optional(
      t.Object(
        {
          EBSEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          VolumeType: t.Optional(t.Intersect([VolumeTypeSchema, t.Unknown()])),
          VolumeSize: t.Optional(t.Intersect([IntegerClassSchema, t.Unknown()])),
          Iops: t.Optional(t.Intersect([IntegerClassSchema, t.Unknown()])),
          Throughput: t.Optional(t.Intersect([IntegerClassSchema, t.Unknown()])),
        },
        {
          description:
            'Options to enable, disable, and specify the properties of EBS storage volumes. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-ebs" target="_blank"> Configuring EBS-based Storage</a>.',
        },
      ),
    ),
    AccessPolicies: t.Optional(
      t.String({
        description:
          'Access policy rules for an Elasticsearch domain service endpoints. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-access-policies" target="_blank">Configuring Access Policies</a> in the <i>Amazon Elasticsearch Service Developer Guide</i>. The maximum size of a policy document is 100 KB.',
      }),
    ),
    SnapshotOptions: t.Optional(
      t.Object(
        { AutomatedSnapshotStartHour: t.Optional(t.Intersect([IntegerClassSchema, t.Unknown()])) },
        {
          description:
            'Specifies the time, in UTC format, when the service takes a daily automated snapshot of the specified Elasticsearch domain. Default value is <code>0</code> hours.',
        },
      ),
    ),
    VPCOptions: t.Optional(
      t.Object(
        {
          SubnetIds: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
          SecurityGroupIds: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
        },
        {
          description:
            'Options to specify the subnets and security groups for VPC endpoint. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html" target="_blank"> VPC Endpoints for Amazon Elasticsearch Service Domains</a>.',
        },
      ),
    ),
    CognitoOptions: t.Optional(
      t.Object(
        {
          Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          UserPoolId: t.Optional(t.Intersect([UserPoolIdSchema, t.Unknown()])),
          IdentityPoolId: t.Optional(t.Intersect([IdentityPoolIdSchema, t.Unknown()])),
          RoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
        },
        {
          description:
            'Options to specify the Cognito user and identity pools for Kibana authentication. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-cognito-auth.html" target="_blank">Amazon Cognito Authentication for Kibana</a>.',
        },
      ),
    ),
    EncryptionAtRestOptions: t.Optional(
      t.Object(
        {
          Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          KmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
        },
        { description: 'Specifies the Encryption At Rest Options.' },
      ),
    ),
    NodeToNodeEncryptionOptions: t.Optional(
      t.Object(
        { Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
        { description: 'Specifies the node-to-node encryption options.' },
      ),
    ),
    AdvancedOptions: t.Optional(
      t.Record(t.String(), StringSchema, {
        description:
          '<p> Exposes select native Elasticsearch configuration values from <code>elasticsearch.yml</code>. Currently, the following advanced options are available:</p> <ul> <li>Option to allow references to indices in an HTTP request body. Must be <code>false</code> when configuring access to individual sub-resources. By default, the value is <code>true</code>. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options" target="_blank">Configuration Advanced Options</a> for more information.</li> <li>Option to specify the percentage of heap space that is allocated to field data. By default, this setting is unbounded.</li> </ul> <p>For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options">Configuring Advanced Options</a>.</p>',
      }),
    ),
    LogPublishingOptions: t.Optional(
      t.Record(t.String(), LogPublishingOptionSchema, {
        description:
          'Map of <code>LogType</code> and <code>LogPublishingOption</code>, each containing options to publish a given type of Elasticsearch log.',
      }),
    ),
    DomainEndpointOptions: t.Optional(
      t.Object(
        {
          EnforceHTTPS: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          TLSSecurityPolicy: t.Optional(t.Intersect([TLSSecurityPolicySchema, t.Unknown()])),
          CustomEndpointEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          CustomEndpoint: t.Optional(t.Intersect([DomainNameFqdnSchema, t.Unknown()])),
          CustomEndpointCertificateArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
        },
        { description: 'Options to configure endpoint for the Elasticsearch domain.' },
      ),
    ),
    AdvancedSecurityOptions: t.Optional(
      t.Object(
        {
          Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          InternalUserDatabaseEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          MasterUserOptions: t.Optional(t.Intersect([MasterUserOptionsSchema, t.Unknown()])),
          SAMLOptions: t.Optional(t.Intersect([SAMLOptionsInputSchema, t.Unknown()])),
          AnonymousAuthEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
        },
        {
          description:
            'Specifies the advanced security configuration: whether advanced security is enabled, whether the internal database option is enabled, master username and password (if internal database is enabled), and master user ARN (if IAM is enabled).',
        },
      ),
    ),
    AutoTuneOptions: t.Optional(
      t.Object(
        {
          DesiredState: t.Optional(t.Intersect([AutoTuneDesiredStateSchema, t.Unknown()])),
          MaintenanceSchedules: t.Optional(
            t.Intersect([AutoTuneMaintenanceScheduleListSchema, t.Unknown()]),
          ),
        },
        {
          description:
            'Specifies the Auto-Tune options: the Auto-Tune desired state for the domain and list of maintenance schedules.',
        },
      ),
    ),
    TagList: t.Optional(t.Array(TagSchema, { description: 'A list of <code>Tag</code> ' })),
  }),
  CreateOutboundCrossClusterSearchConnectionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateOutboundCrossClusterSearchConnectionBody: t.Object({
    SourceDomainInfo: t.Object(
      {
        OwnerId: t.Optional(OwnerIdSchema),
        DomainName: t.Optional(DomainNameSchema),
        Region: t.Optional(RegionSchema),
      },
      {
        description:
          'Specifies the <code><a>DomainInformation</a></code> for the source Elasticsearch domain.',
      },
    ),
    DestinationDomainInfo: t.Object(
      {
        OwnerId: t.Optional(OwnerIdSchema),
        DomainName: t.Optional(DomainNameSchema),
        Region: t.Optional(RegionSchema),
      },
      {
        description:
          'Specifies the <code><a>DomainInformation</a></code> for the destination Elasticsearch domain.',
      },
    ),
    ConnectionAlias: t.String({
      maxLength: 20,
      description:
        'Specifies the connection alias that will be used by the customer for this connection.',
    }),
  }),
  CreatePackageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreatePackageBody: t.Object({
    PackageName: t.String({
      pattern: '[a-z][a-z0-9\\-]+',
      minLength: 3,
      maxLength: 28,
      description: 'Unique identifier for the package.',
    }),
    PackageType: t.Literal('TXT-DICTIONARY', {
      description: 'Type of package. Currently supports only TXT-DICTIONARY.',
    }),
    PackageDescription: t.Optional(
      t.String({ maxLength: 1024, description: 'Description of the package.' }),
    ),
    PackageSource: t.Object(
      {
        S3BucketName: t.Optional(t.Intersect([S3BucketNameSchema, t.Unknown()])),
        S3Key: t.Optional(t.Intersect([S3KeySchema, t.Unknown()])),
      },
      {
        description:
          'The S3 location for importing the package specified as <code>S3BucketName</code> and <code>S3Key</code>',
      },
    ),
  }),
  ListVpcEndpointsQuery: t.Object({
    nextToken: t.Optional(
      t.String({
        description:
          ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
      }),
    ),
  }),
  ListVpcEndpointsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateVpcEndpointHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateVpcEndpointBody: t.Object({
    DomainArn: t.String({
      pattern: 'arn:aws[a-z\\-]*:[a-z]+:[a-z0-9\\-]+:[0-9]+:domain\\/[a-z0-9\\-]+',
      minLength: 1,
      maxLength: 512,
      description: 'The Amazon Resource Name (ARN) of the domain to grant access to.',
    }),
    VpcOptions: t.Object(
      {
        SubnetIds: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
        SecurityGroupIds: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
      },
      {
        description:
          'Options to specify the subnets and security groups for VPC endpoint. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html" target="_blank"> VPC Endpoints for Amazon Elasticsearch Service Domains</a>.',
      },
    ),
    ClientToken: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 64,
        description: 'Unique, case-sensitive identifier to ensure idempotency of the request.',
      }),
    ),
  }),
  DescribeElasticsearchDomainParams: t.Object({
    DomainName: t.String({
      pattern: '[a-z][a-z0-9\\-]+',
      minLength: 3,
      maxLength: 28,
      description:
        'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
    }),
  }),
  DescribeElasticsearchDomainHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteElasticsearchDomainParams: t.Object({
    DomainName: t.String({
      pattern: '[a-z][a-z0-9\\-]+',
      minLength: 3,
      maxLength: 28,
      description:
        'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
    }),
  }),
  DeleteElasticsearchDomainHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteElasticsearchServiceRoleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteInboundCrossClusterSearchConnectionParams: t.Object({ ConnectionId: t.String() }),
  DeleteInboundCrossClusterSearchConnectionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteOutboundCrossClusterSearchConnectionParams: t.Object({ ConnectionId: t.String() }),
  DeleteOutboundCrossClusterSearchConnectionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeletePackageParams: t.Object({ PackageID: t.String() }),
  DeletePackageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteVpcEndpointParams: t.Object({
    VpcEndpointId: t.String({ pattern: '^aos-[a-zA-Z0-9]*$', minLength: 5, maxLength: 256 }),
  }),
  DeleteVpcEndpointHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeDomainAutoTunesParams: t.Object({
    DomainName: t.String({
      pattern: '[a-z][a-z0-9\\-]+',
      minLength: 3,
      maxLength: 28,
      description:
        'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
    }),
  }),
  DescribeDomainAutoTunesQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  DescribeDomainAutoTunesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeDomainAutoTunesBody: t.Object({
    MaxResults: t.Optional(
      t.Integer({
        maximum: 100,
        description: ' Set this value to limit the number of results returned. ',
      }),
    ),
    NextToken: t.Optional(
      t.String({
        description:
          ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
      }),
    ),
  }),
  DescribeDomainChangeProgressParams: t.Object({
    DomainName: t.String({
      pattern: '[a-z][a-z0-9\\-]+',
      minLength: 3,
      maxLength: 28,
      description:
        'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
    }),
  }),
  DescribeDomainChangeProgressQuery: t.Object({
    changeid: t.Optional(
      t.String({
        pattern: '\\p{XDigit}{8}-\\p{XDigit}{4}-\\p{XDigit}{4}-\\p{XDigit}{4}-\\p{XDigit}{12}',
      }),
    ),
  }),
  DescribeDomainChangeProgressHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeElasticsearchDomainConfigParams: t.Object({
    DomainName: t.String({
      pattern: '[a-z][a-z0-9\\-]+',
      minLength: 3,
      maxLength: 28,
      description:
        'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
    }),
  }),
  DescribeElasticsearchDomainConfigHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateElasticsearchDomainConfigParams: t.Object({
    DomainName: t.String({
      pattern: '[a-z][a-z0-9\\-]+',
      minLength: 3,
      maxLength: 28,
      description:
        'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
    }),
  }),
  UpdateElasticsearchDomainConfigHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateElasticsearchDomainConfigBody: t.Object({
    ElasticsearchClusterConfig: t.Optional(
      t.Object(
        {
          InstanceType: t.Optional(t.Intersect([ESPartitionInstanceTypeSchema, t.Unknown()])),
          InstanceCount: t.Optional(t.Intersect([IntegerClassSchema, t.Unknown()])),
          DedicatedMasterEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          ZoneAwarenessEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          ZoneAwarenessConfig: t.Optional(t.Intersect([ZoneAwarenessConfigSchema, t.Unknown()])),
          DedicatedMasterType: t.Optional(
            t.Intersect([ESPartitionInstanceTypeSchema, t.Unknown()]),
          ),
          DedicatedMasterCount: t.Optional(t.Intersect([IntegerClassSchema, t.Unknown()])),
          WarmEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          WarmType: t.Optional(t.Intersect([ESWarmPartitionInstanceTypeSchema, t.Unknown()])),
          WarmCount: t.Optional(t.Intersect([IntegerClassSchema, t.Unknown()])),
          ColdStorageOptions: t.Optional(t.Intersect([ColdStorageOptionsSchema, t.Unknown()])),
        },
        {
          description:
            'Specifies the configuration for the domain cluster, such as the type and number of instances.',
        },
      ),
    ),
    EBSOptions: t.Optional(
      t.Object(
        {
          EBSEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          VolumeType: t.Optional(t.Intersect([VolumeTypeSchema, t.Unknown()])),
          VolumeSize: t.Optional(t.Intersect([IntegerClassSchema, t.Unknown()])),
          Iops: t.Optional(t.Intersect([IntegerClassSchema, t.Unknown()])),
          Throughput: t.Optional(t.Intersect([IntegerClassSchema, t.Unknown()])),
        },
        {
          description:
            'Options to enable, disable, and specify the properties of EBS storage volumes. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-ebs" target="_blank"> Configuring EBS-based Storage</a>.',
        },
      ),
    ),
    SnapshotOptions: t.Optional(
      t.Object(
        { AutomatedSnapshotStartHour: t.Optional(t.Intersect([IntegerClassSchema, t.Unknown()])) },
        {
          description:
            'Specifies the time, in UTC format, when the service takes a daily automated snapshot of the specified Elasticsearch domain. Default value is <code>0</code> hours.',
        },
      ),
    ),
    VPCOptions: t.Optional(
      t.Object(
        {
          SubnetIds: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
          SecurityGroupIds: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
        },
        {
          description:
            'Options to specify the subnets and security groups for VPC endpoint. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html" target="_blank"> VPC Endpoints for Amazon Elasticsearch Service Domains</a>.',
        },
      ),
    ),
    CognitoOptions: t.Optional(
      t.Object(
        {
          Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          UserPoolId: t.Optional(t.Intersect([UserPoolIdSchema, t.Unknown()])),
          IdentityPoolId: t.Optional(t.Intersect([IdentityPoolIdSchema, t.Unknown()])),
          RoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
        },
        {
          description:
            'Options to specify the Cognito user and identity pools for Kibana authentication. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-cognito-auth.html" target="_blank">Amazon Cognito Authentication for Kibana</a>.',
        },
      ),
    ),
    AdvancedOptions: t.Optional(
      t.Record(t.String(), StringSchema, {
        description:
          '<p> Exposes select native Elasticsearch configuration values from <code>elasticsearch.yml</code>. Currently, the following advanced options are available:</p> <ul> <li>Option to allow references to indices in an HTTP request body. Must be <code>false</code> when configuring access to individual sub-resources. By default, the value is <code>true</code>. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options" target="_blank">Configuration Advanced Options</a> for more information.</li> <li>Option to specify the percentage of heap space that is allocated to field data. By default, this setting is unbounded.</li> </ul> <p>For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options">Configuring Advanced Options</a>.</p>',
      }),
    ),
    AccessPolicies: t.Optional(
      t.String({
        description:
          'Access policy rules for an Elasticsearch domain service endpoints. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-access-policies" target="_blank">Configuring Access Policies</a> in the <i>Amazon Elasticsearch Service Developer Guide</i>. The maximum size of a policy document is 100 KB.',
      }),
    ),
    LogPublishingOptions: t.Optional(
      t.Record(t.String(), LogPublishingOptionSchema, {
        description:
          'Map of <code>LogType</code> and <code>LogPublishingOption</code>, each containing options to publish a given type of Elasticsearch log.',
      }),
    ),
    DomainEndpointOptions: t.Optional(
      t.Object(
        {
          EnforceHTTPS: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          TLSSecurityPolicy: t.Optional(t.Intersect([TLSSecurityPolicySchema, t.Unknown()])),
          CustomEndpointEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          CustomEndpoint: t.Optional(t.Intersect([DomainNameFqdnSchema, t.Unknown()])),
          CustomEndpointCertificateArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
        },
        { description: 'Options to configure endpoint for the Elasticsearch domain.' },
      ),
    ),
    AdvancedSecurityOptions: t.Optional(
      t.Object(
        {
          Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          InternalUserDatabaseEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          MasterUserOptions: t.Optional(t.Intersect([MasterUserOptionsSchema, t.Unknown()])),
          SAMLOptions: t.Optional(t.Intersect([SAMLOptionsInputSchema, t.Unknown()])),
          AnonymousAuthEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
        },
        {
          description:
            'Specifies the advanced security configuration: whether advanced security is enabled, whether the internal database option is enabled, master username and password (if internal database is enabled), and master user ARN (if IAM is enabled).',
        },
      ),
    ),
    NodeToNodeEncryptionOptions: t.Optional(
      t.Object(
        { Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
        { description: 'Specifies the node-to-node encryption options.' },
      ),
    ),
    EncryptionAtRestOptions: t.Optional(
      t.Object(
        {
          Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          KmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
        },
        { description: 'Specifies the Encryption At Rest Options.' },
      ),
    ),
    AutoTuneOptions: t.Optional(
      t.Object(
        {
          DesiredState: t.Optional(t.Intersect([AutoTuneDesiredStateSchema, t.Unknown()])),
          RollbackOnDisable: t.Optional(t.Intersect([RollbackOnDisableSchema, t.Unknown()])),
          MaintenanceSchedules: t.Optional(
            t.Intersect([AutoTuneMaintenanceScheduleListSchema, t.Unknown()]),
          ),
        },
        {
          description:
            'Specifies the Auto-Tune options: the Auto-Tune desired state for the domain, rollback state when disabling Auto-Tune options and list of maintenance schedules.',
        },
      ),
    ),
    DryRun: t.Optional(
      t.Boolean({
        description:
          ' This flag, when set to True, specifies whether the <code>UpdateElasticsearchDomain</code> request should return the results of validation checks without actually applying the change. This flag, when set to True, specifies the deployment mechanism through which the update shall be applied on the domain. This will not actually perform the Update. ',
      }),
    ),
  }),
  DescribeElasticsearchDomainsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeElasticsearchDomainsBody: t.Object({
    DomainNames: t.Array(DomainNameSchema, {
      description: 'A list of Elasticsearch domain names.',
    }),
  }),
  DescribeElasticsearchInstanceTypeLimitsParams: t.Object({
    InstanceType: t.UnionEnum(
      [
        'm3.medium.elasticsearch',
        'm3.large.elasticsearch',
        'm3.xlarge.elasticsearch',
        'm3.2xlarge.elasticsearch',
        'm4.large.elasticsearch',
        'm4.xlarge.elasticsearch',
        'm4.2xlarge.elasticsearch',
        'm4.4xlarge.elasticsearch',
        'm4.10xlarge.elasticsearch',
        'm5.large.elasticsearch',
        'm5.xlarge.elasticsearch',
        'm5.2xlarge.elasticsearch',
        'm5.4xlarge.elasticsearch',
        'm5.12xlarge.elasticsearch',
        'r5.large.elasticsearch',
        'r5.xlarge.elasticsearch',
        'r5.2xlarge.elasticsearch',
        'r5.4xlarge.elasticsearch',
        'r5.12xlarge.elasticsearch',
        'c5.large.elasticsearch',
        'c5.xlarge.elasticsearch',
        'c5.2xlarge.elasticsearch',
        'c5.4xlarge.elasticsearch',
        'c5.9xlarge.elasticsearch',
        'c5.18xlarge.elasticsearch',
        'ultrawarm1.medium.elasticsearch',
        'ultrawarm1.large.elasticsearch',
        't2.micro.elasticsearch',
        't2.small.elasticsearch',
        't2.medium.elasticsearch',
        'r3.large.elasticsearch',
        'r3.xlarge.elasticsearch',
        'r3.2xlarge.elasticsearch',
        'r3.4xlarge.elasticsearch',
        'r3.8xlarge.elasticsearch',
        'i2.xlarge.elasticsearch',
        'i2.2xlarge.elasticsearch',
        'd2.xlarge.elasticsearch',
        'd2.2xlarge.elasticsearch',
        'd2.4xlarge.elasticsearch',
        'd2.8xlarge.elasticsearch',
        'c4.large.elasticsearch',
        'c4.xlarge.elasticsearch',
        'c4.2xlarge.elasticsearch',
        'c4.4xlarge.elasticsearch',
        'c4.8xlarge.elasticsearch',
        'r4.large.elasticsearch',
        'r4.xlarge.elasticsearch',
        'r4.2xlarge.elasticsearch',
        'r4.4xlarge.elasticsearch',
        'r4.8xlarge.elasticsearch',
        'r4.16xlarge.elasticsearch',
        'i3.large.elasticsearch',
        'i3.xlarge.elasticsearch',
        'i3.2xlarge.elasticsearch',
        'i3.4xlarge.elasticsearch',
        'i3.8xlarge.elasticsearch',
        'i3.16xlarge.elasticsearch',
      ],
      { default: undefined },
    ),
    ElasticsearchVersion: t.String({
      pattern: '^[0-9]{1}\\.[0-9]{1,2}$|^OpenSearch_[0-9]{1,2}\\.[0-9]{1,2}$',
    }),
  }),
  DescribeElasticsearchInstanceTypeLimitsQuery: t.Object({
    domainName: t.Optional(
      t.String({
        pattern: '[a-z][a-z0-9\\-]+',
        minLength: 3,
        maxLength: 28,
        description:
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      }),
    ),
  }),
  DescribeElasticsearchInstanceTypeLimitsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeInboundCrossClusterSearchConnectionsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  DescribeInboundCrossClusterSearchConnectionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeInboundCrossClusterSearchConnectionsBody: t.Object({
    Filters: t.Optional(
      t.Array(FilterSchema, {
        description:
          ' A list of filters used to match properties for inbound cross-cluster search connection. Available <code><a>Filter</a></code> names for this operation are: <ul> <li>cross-cluster-search-connection-id</li> <li>source-domain-info.domain-name</li> <li>source-domain-info.owner-id</li> <li>source-domain-info.region</li> <li>destination-domain-info.domain-name</li> </ul> ',
      }),
    ),
    MaxResults: t.Optional(
      t.Integer({
        maximum: 100,
        description: ' Set this value to limit the number of results returned. ',
      }),
    ),
    NextToken: t.Optional(
      t.String({
        description:
          ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
      }),
    ),
  }),
  DescribeOutboundCrossClusterSearchConnectionsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  DescribeOutboundCrossClusterSearchConnectionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeOutboundCrossClusterSearchConnectionsBody: t.Object({
    Filters: t.Optional(
      t.Array(FilterSchema, {
        description:
          ' A list of filters used to match properties for outbound cross-cluster search connection. Available <code><a>Filter</a></code> names for this operation are: <ul> <li>cross-cluster-search-connection-id</li> <li>destination-domain-info.domain-name</li> <li>destination-domain-info.owner-id</li> <li>destination-domain-info.region</li> <li>source-domain-info.domain-name</li> </ul> ',
      }),
    ),
    MaxResults: t.Optional(
      t.Integer({
        maximum: 100,
        description: ' Set this value to limit the number of results returned. ',
      }),
    ),
    NextToken: t.Optional(
      t.String({
        description:
          ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
      }),
    ),
  }),
  DescribePackagesQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  DescribePackagesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribePackagesBody: t.Object({
    Filters: t.Optional(
      t.Array(DescribePackagesFilterSchema, {
        description:
          'A list of <code>DescribePackagesFilter</code> to filter the packages included in a <code>DescribePackages</code> response.',
      }),
    ),
    MaxResults: t.Optional(
      t.Integer({
        maximum: 100,
        description: ' Set this value to limit the number of results returned. ',
      }),
    ),
    NextToken: t.Optional(
      t.String({
        description:
          ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
      }),
    ),
  }),
  DescribeReservedElasticsearchInstanceOfferingsQuery: t.Object({
    offeringId: t.Optional(
      t.String({
        pattern: '\\p{XDigit}{8}-\\p{XDigit}{4}-\\p{XDigit}{4}-\\p{XDigit}{4}-\\p{XDigit}{12}',
      }),
    ),
    maxResults: t.Optional(
      t.Integer({
        maximum: 100,
        description: ' Set this value to limit the number of results returned. ',
      }),
    ),
    nextToken: t.Optional(
      t.String({
        description:
          ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
      }),
    ),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  DescribeReservedElasticsearchInstanceOfferingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeReservedElasticsearchInstancesQuery: t.Object({
    reservationId: t.Optional(
      t.String({
        pattern: '\\p{XDigit}{8}-\\p{XDigit}{4}-\\p{XDigit}{4}-\\p{XDigit}{4}-\\p{XDigit}{12}',
      }),
    ),
    maxResults: t.Optional(
      t.Integer({
        maximum: 100,
        description: ' Set this value to limit the number of results returned. ',
      }),
    ),
    nextToken: t.Optional(
      t.String({
        description:
          ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
      }),
    ),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  DescribeReservedElasticsearchInstancesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeVpcEndpointsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeVpcEndpointsBody: t.Object({
    VpcEndpointIds: t.Array(VpcEndpointIdSchema, {
      description: 'The unique identifiers of the endpoints to get information about.',
    }),
  }),
  DissociatePackageParams: t.Object({
    PackageID: t.String(),
    DomainName: t.String({
      pattern: '[a-z][a-z0-9\\-]+',
      minLength: 3,
      maxLength: 28,
      description:
        'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
    }),
  }),
  DissociatePackageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetCompatibleElasticsearchVersionsQuery: t.Object({
    domainName: t.Optional(
      t.String({
        pattern: '[a-z][a-z0-9\\-]+',
        minLength: 3,
        maxLength: 28,
        description:
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      }),
    ),
  }),
  GetCompatibleElasticsearchVersionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetPackageVersionHistoryParams: t.Object({ PackageID: t.String() }),
  GetPackageVersionHistoryQuery: t.Object({
    maxResults: t.Optional(
      t.Integer({
        maximum: 100,
        description: ' Set this value to limit the number of results returned. ',
      }),
    ),
    nextToken: t.Optional(
      t.String({
        description:
          ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
      }),
    ),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  GetPackageVersionHistoryHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetUpgradeHistoryParams: t.Object({
    DomainName: t.String({
      pattern: '[a-z][a-z0-9\\-]+',
      minLength: 3,
      maxLength: 28,
      description:
        'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
    }),
  }),
  GetUpgradeHistoryQuery: t.Object({
    maxResults: t.Optional(
      t.Integer({
        maximum: 100,
        description: ' Set this value to limit the number of results returned. ',
      }),
    ),
    nextToken: t.Optional(
      t.String({
        description:
          ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
      }),
    ),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  GetUpgradeHistoryHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetUpgradeStatusParams: t.Object({
    DomainName: t.String({
      pattern: '[a-z][a-z0-9\\-]+',
      minLength: 3,
      maxLength: 28,
      description:
        'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
    }),
  }),
  GetUpgradeStatusHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListDomainNamesQuery: t.Object({
    engineType: t.Optional(t.UnionEnum(['OpenSearch', 'Elasticsearch'], { default: undefined })),
  }),
  ListDomainNamesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListDomainsForPackageParams: t.Object({ PackageID: t.String() }),
  ListDomainsForPackageQuery: t.Object({
    maxResults: t.Optional(
      t.Integer({
        maximum: 100,
        description: ' Set this value to limit the number of results returned. ',
      }),
    ),
    nextToken: t.Optional(
      t.String({
        description:
          ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
      }),
    ),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListDomainsForPackageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListElasticsearchInstanceTypesParams: t.Object({
    ElasticsearchVersion: t.String({
      pattern: '^[0-9]{1}\\.[0-9]{1,2}$|^OpenSearch_[0-9]{1,2}\\.[0-9]{1,2}$',
    }),
  }),
  ListElasticsearchInstanceTypesQuery: t.Object({
    domainName: t.Optional(
      t.String({
        pattern: '[a-z][a-z0-9\\-]+',
        minLength: 3,
        maxLength: 28,
        description:
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      }),
    ),
    maxResults: t.Optional(
      t.Integer({
        maximum: 100,
        description: ' Set this value to limit the number of results returned. ',
      }),
    ),
    nextToken: t.Optional(
      t.String({
        description:
          ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
      }),
    ),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListElasticsearchInstanceTypesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListElasticsearchVersionsQuery: t.Object({
    maxResults: t.Optional(
      t.Integer({
        maximum: 100,
        description: ' Set this value to limit the number of results returned. ',
      }),
    ),
    nextToken: t.Optional(
      t.String({
        description:
          ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
      }),
    ),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListElasticsearchVersionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListPackagesForDomainParams: t.Object({
    DomainName: t.String({
      pattern: '[a-z][a-z0-9\\-]+',
      minLength: 3,
      maxLength: 28,
      description:
        'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
    }),
  }),
  ListPackagesForDomainQuery: t.Object({
    maxResults: t.Optional(
      t.Integer({
        maximum: 100,
        description: ' Set this value to limit the number of results returned. ',
      }),
    ),
    nextToken: t.Optional(
      t.String({
        description:
          ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
      }),
    ),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListPackagesForDomainHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListTagsQuery: t.Object({
    arn: t.String({
      description:
        'The Amazon Resource Name (ARN) of the Elasticsearch domain. See <a href="http://docs.aws.amazon.com/IAM/latest/UserGuide/index.html?Using_Identifiers.html" target="_blank">Identifiers for IAM Entities</a> in <i>Using AWS Identity and Access Management</i> for more information.',
    }),
  }),
  ListTagsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListVpcEndpointAccessParams: t.Object({
    DomainName: t.String({
      pattern: '[a-z][a-z0-9\\-]+',
      minLength: 3,
      maxLength: 28,
      description:
        'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
    }),
  }),
  ListVpcEndpointAccessQuery: t.Object({
    nextToken: t.Optional(
      t.String({
        description:
          ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
      }),
    ),
  }),
  ListVpcEndpointAccessHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListVpcEndpointsForDomainParams: t.Object({
    DomainName: t.String({
      pattern: '[a-z][a-z0-9\\-]+',
      minLength: 3,
      maxLength: 28,
      description:
        'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
    }),
  }),
  ListVpcEndpointsForDomainQuery: t.Object({
    nextToken: t.Optional(
      t.String({
        description:
          ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
      }),
    ),
  }),
  ListVpcEndpointsForDomainHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PurchaseReservedElasticsearchInstanceOfferingHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PurchaseReservedElasticsearchInstanceOfferingBody: t.Object({
    ReservedElasticsearchInstanceOfferingId: t.String({
      pattern: '\\p{XDigit}{8}-\\p{XDigit}{4}-\\p{XDigit}{4}-\\p{XDigit}{4}-\\p{XDigit}{12}',
      description: 'The ID of the reserved Elasticsearch instance offering to purchase.',
    }),
    ReservationName: t.String({
      minLength: 5,
      maxLength: 64,
      description: 'A customer-specified identifier to track this reservation.',
    }),
    InstanceCount: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description: 'Specifies the number of EC2 instances in the Elasticsearch domain.',
      }),
    ),
  }),
  RejectInboundCrossClusterSearchConnectionParams: t.Object({ ConnectionId: t.String() }),
  RejectInboundCrossClusterSearchConnectionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  RemoveTagsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  RemoveTagsBody: t.Object({
    ARN: t.String({
      description:
        'The Amazon Resource Name (ARN) of the Elasticsearch domain. See <a href="http://docs.aws.amazon.com/IAM/latest/UserGuide/index.html?Using_Identifiers.html" target="_blank">Identifiers for IAM Entities</a> in <i>Using AWS Identity and Access Management</i> for more information.',
    }),
    TagKeys: t.Array(StringSchema, {
      description:
        'Specifies the <code>TagKey</code> list which you want to remove from the Elasticsearch domain.',
    }),
  }),
  RevokeVpcEndpointAccessParams: t.Object({
    DomainName: t.String({
      pattern: '[a-z][a-z0-9\\-]+',
      minLength: 3,
      maxLength: 28,
      description:
        'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
    }),
  }),
  RevokeVpcEndpointAccessHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  RevokeVpcEndpointAccessBody: t.Object({
    Account: t.String({
      pattern: '^[0-9]+$',
      description: 'The account ID to revoke access from.',
    }),
  }),
  StartElasticsearchServiceSoftwareUpdateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartElasticsearchServiceSoftwareUpdateBody: t.Object({
    DomainName: t.String({
      pattern: '[a-z][a-z0-9\\-]+',
      minLength: 3,
      maxLength: 28,
      description:
        'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
    }),
  }),
  UpdatePackageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdatePackageBody: t.Object({
    PackageID: t.String({ description: 'Unique identifier for the package.' }),
    PackageSource: t.Object(
      {
        S3BucketName: t.Optional(t.Intersect([S3BucketNameSchema, t.Unknown()])),
        S3Key: t.Optional(t.Intersect([S3KeySchema, t.Unknown()])),
      },
      {
        description:
          'The S3 location for importing the package specified as <code>S3BucketName</code> and <code>S3Key</code>',
      },
    ),
    PackageDescription: t.Optional(
      t.String({ maxLength: 1024, description: 'New description of the package.' }),
    ),
    CommitMessage: t.Optional(
      t.String({
        maxLength: 160,
        description:
          'An info message for the new version which will be shown as part of <code>GetPackageVersionHistoryResponse</code>.',
      }),
    ),
  }),
  UpdateVpcEndpointHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateVpcEndpointBody: t.Object({
    VpcEndpointId: t.String({
      pattern: '^aos-[a-zA-Z0-9]*$',
      minLength: 5,
      maxLength: 256,
      description: 'Unique identifier of the VPC endpoint to be updated.',
    }),
    VpcOptions: t.Object(
      {
        SubnetIds: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
        SecurityGroupIds: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
      },
      {
        description:
          'Options to specify the subnets and security groups for VPC endpoint. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html" target="_blank"> VPC Endpoints for Amazon Elasticsearch Service Domains</a>.',
      },
    ),
  }),
  UpgradeElasticsearchDomainHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpgradeElasticsearchDomainBody: t.Object({
    DomainName: t.String({
      pattern: '[a-z][a-z0-9\\-]+',
      minLength: 3,
      maxLength: 28,
      description:
        'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
    }),
    TargetVersion: t.String({
      pattern: '^[0-9]{1}\\.[0-9]{1,2}$|^OpenSearch_[0-9]{1,2}\\.[0-9]{1,2}$',
      description: 'The version of Elasticsearch that you intend to upgrade the domain to.',
    }),
    PerformCheckOnly: t.Optional(
      t.Boolean({
        description:
          ' This flag, when set to True, indicates that an Upgrade Eligibility Check needs to be performed. This will not actually perform the Upgrade. ',
      }),
    ),
  }),
} as const

export type _20150101Model = {
  [k in keyof typeof _20150101Model]: UnwrapSchema<(typeof _20150101Model)[k]>
}
