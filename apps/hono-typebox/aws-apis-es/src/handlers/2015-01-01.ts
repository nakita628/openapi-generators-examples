import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  TagSchema,
  ESPartitionInstanceTypeSchema,
  IntegerClassSchema,
  BooleanSchema,
  ZoneAwarenessConfigSchema,
  ESWarmPartitionInstanceTypeSchema,
  ColdStorageOptionsSchema,
  VolumeTypeSchema,
  StringListSchema,
  UserPoolIdSchema,
  IdentityPoolIdSchema,
  RoleArnSchema,
  KmsKeyIdSchema,
  StringSchema,
  LogPublishingOptionSchema,
  TLSSecurityPolicySchema,
  DomainNameFqdnSchema,
  ARNSchema,
  MasterUserOptionsSchema,
  SAMLOptionsInputSchema,
  AutoTuneDesiredStateSchema,
  AutoTuneMaintenanceScheduleListSchema,
  OwnerIdSchema,
  DomainNameSchema,
  RegionSchema,
  S3BucketNameSchema,
  S3KeySchema,
  FilterSchema,
  DescribePackagesFilterSchema,
  VpcEndpointIdSchema,
  RollbackOnDisableSchema,
} from '../components'

export const _20150101Handler = new Hono()
  .put(
    '/2015-01-01/es/ccs/inboundConnection/:ConnectionId/accept',
    tbValidator('param', Type.Object({ ConnectionId: Type.String() })),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/tags',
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
        ARN: Type.String({
          description:
            'The Amazon Resource Name (ARN) of the Elasticsearch domain. See <a href="http://docs.aws.amazon.com/IAM/latest/UserGuide/index.html?Using_Identifiers.html" target="_blank">Identifiers for IAM Entities</a> in <i>Using AWS Identity and Access Management</i> for more information.',
        }),
        TagList: Type.Array(TagSchema, { description: 'A list of <code>Tag</code> ' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/packages/associate/:PackageID/:DomainName',
    tbValidator(
      'param',
      Type.Object({
        PackageID: Type.String(),
        DomainName: Type.String({
          pattern: '[a-z][a-z0-9\\-]+',
          minLength: 3,
          maxLength: 28,
          description:
            'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/es/domain/:DomainName/authorizeVpcEndpointAccess',
    tbValidator(
      'param',
      Type.Object({
        DomainName: Type.String({
          pattern: '[a-z][a-z0-9\\-]+',
          minLength: 3,
          maxLength: 28,
          description:
            'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        }),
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
        Account: Type.String({
          pattern: '^[0-9]+$',
          description: 'The account ID to grant access to.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/es/serviceSoftwareUpdate/cancel',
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
        DomainName: Type.String({
          pattern: '[a-z][a-z0-9\\-]+',
          minLength: 3,
          maxLength: 28,
          description:
            'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/es/domain',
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
        DomainName: Type.String({
          pattern: '[a-z][a-z0-9\\-]+',
          minLength: 3,
          maxLength: 28,
          description:
            'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        }),
        ElasticsearchVersion: Type.Optional(
          Type.String({
            pattern: '^[0-9]{1}\\.[0-9]{1,2}$|^OpenSearch_[0-9]{1,2}\\.[0-9]{1,2}$',
            description:
              'String of format X.Y to specify version for the Elasticsearch domain eg. "1.5" or "2.3". For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomains" target="_blank">Creating Elasticsearch Domains</a> in the <i>Amazon Elasticsearch Service Developer Guide</i>.',
          }),
        ),
        ElasticsearchClusterConfig: Type.Optional(
          Type.Object(
            {
              InstanceType: Type.Optional(
                Type.Intersect([
                  ESPartitionInstanceTypeSchema,
                  Type.Any({
                    description:
                      'The instance type for an Elasticsearch cluster. UltraWarm instance types are not supported for data instances.',
                  }),
                ]),
              ),
              InstanceCount: Type.Optional(
                Type.Intersect([
                  IntegerClassSchema,
                  Type.Any({
                    description: 'The number of instances in the specified domain cluster.',
                  }),
                ]),
              ),
              DedicatedMasterEnabled: Type.Optional(
                Type.Intersect([
                  BooleanSchema,
                  Type.Any({
                    description:
                      'A boolean value to indicate whether a dedicated master node is enabled. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-managedomains.html#es-managedomains-dedicatedmasternodes" target="_blank">About Dedicated Master Nodes</a> for more information.',
                  }),
                ]),
              ),
              ZoneAwarenessEnabled: Type.Optional(
                Type.Intersect([
                  BooleanSchema,
                  Type.Any({
                    description:
                      'A boolean value to indicate whether zone awareness is enabled. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-managedomains.html#es-managedomains-zoneawareness" target="_blank">About Zone Awareness</a> for more information.',
                  }),
                ]),
              ),
              ZoneAwarenessConfig: Type.Optional(
                Type.Intersect([
                  ZoneAwarenessConfigSchema,
                  Type.Any({
                    description:
                      'Specifies the zone awareness configuration for a domain when zone awareness is enabled.',
                  }),
                ]),
              ),
              DedicatedMasterType: Type.Optional(
                Type.Intersect([
                  ESPartitionInstanceTypeSchema,
                  Type.Any({ description: 'The instance type for a dedicated master node.' }),
                ]),
              ),
              DedicatedMasterCount: Type.Optional(
                Type.Intersect([
                  IntegerClassSchema,
                  Type.Any({
                    description:
                      'Total number of dedicated master nodes, active and on standby, for the cluster.',
                  }),
                ]),
              ),
              WarmEnabled: Type.Optional(
                Type.Intersect([
                  BooleanSchema,
                  Type.Any({ description: 'True to enable warm storage.' }),
                ]),
              ),
              WarmType: Type.Optional(
                Type.Intersect([
                  ESWarmPartitionInstanceTypeSchema,
                  Type.Any({
                    description: "The instance type for the Elasticsearch cluster's warm nodes.",
                  }),
                ]),
              ),
              WarmCount: Type.Optional(
                Type.Intersect([
                  IntegerClassSchema,
                  Type.Any({ description: 'The number of warm nodes in the cluster.' }),
                ]),
              ),
              ColdStorageOptions: Type.Optional(
                Type.Intersect([
                  ColdStorageOptionsSchema,
                  Type.Any({
                    description:
                      'Specifies the <code>ColdStorageOptions</code> config for Elasticsearch Domain',
                  }),
                ]),
              ),
            },
            {
              description:
                'Specifies the configuration for the domain cluster, such as the type and number of instances.',
            },
          ),
        ),
        EBSOptions: Type.Optional(
          Type.Object(
            {
              EBSEnabled: Type.Optional(
                Type.Intersect([
                  BooleanSchema,
                  Type.Any({ description: 'Specifies whether EBS-based storage is enabled.' }),
                ]),
              ),
              VolumeType: Type.Optional(
                Type.Intersect([
                  VolumeTypeSchema,
                  Type.Any({ description: ' Specifies the volume type for EBS-based storage.' }),
                ]),
              ),
              VolumeSize: Type.Optional(
                Type.Intersect([
                  IntegerClassSchema,
                  Type.Any({ description: ' Integer to specify the size of an EBS volume.' }),
                ]),
              ),
              Iops: Type.Optional(
                Type.Intersect([
                  IntegerClassSchema,
                  Type.Any({
                    description:
                      'Specifies the IOPS for Provisioned IOPS And GP3 EBS volume (SSD).',
                  }),
                ]),
              ),
              Throughput: Type.Optional(
                Type.Intersect([
                  IntegerClassSchema,
                  Type.Any({ description: 'Specifies the Throughput for GP3 EBS volume (SSD).' }),
                ]),
              ),
            },
            {
              description:
                'Options to enable, disable, and specify the properties of EBS storage volumes. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-ebs" target="_blank"> Configuring EBS-based Storage</a>.',
            },
          ),
        ),
        AccessPolicies: Type.Optional(
          Type.String({
            description:
              'Access policy rules for an Elasticsearch domain service endpoints. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-access-policies" target="_blank">Configuring Access Policies</a> in the <i>Amazon Elasticsearch Service Developer Guide</i>. The maximum size of a policy document is 100 KB.',
          }),
        ),
        SnapshotOptions: Type.Optional(
          Type.Object(
            {
              AutomatedSnapshotStartHour: Type.Optional(
                Type.Intersect([
                  IntegerClassSchema,
                  Type.Any({
                    description:
                      'Specifies the time, in UTC format, when the service takes a daily automated snapshot of the specified Elasticsearch domain. Default value is <code>0</code> hours.',
                  }),
                ]),
              ),
            },
            {
              description:
                'Specifies the time, in UTC format, when the service takes a daily automated snapshot of the specified Elasticsearch domain. Default value is <code>0</code> hours.',
            },
          ),
        ),
        VPCOptions: Type.Optional(
          Type.Object(
            {
              SubnetIds: Type.Optional(
                Type.Intersect([
                  StringListSchema,
                  Type.Any({ description: 'Specifies the subnets for VPC endpoint.' }),
                ]),
              ),
              SecurityGroupIds: Type.Optional(
                Type.Intersect([
                  StringListSchema,
                  Type.Any({ description: 'Specifies the security groups for VPC endpoint.' }),
                ]),
              ),
            },
            {
              description:
                'Options to specify the subnets and security groups for VPC endpoint. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html" target="_blank"> VPC Endpoints for Amazon Elasticsearch Service Domains</a>.',
            },
          ),
        ),
        CognitoOptions: Type.Optional(
          Type.Object(
            {
              Enabled: Type.Optional(
                Type.Intersect([
                  BooleanSchema,
                  Type.Any({
                    description:
                      'Specifies the option to enable Cognito for Kibana authentication.',
                  }),
                ]),
              ),
              UserPoolId: Type.Optional(
                Type.Intersect([
                  UserPoolIdSchema,
                  Type.Any({
                    description: 'Specifies the Cognito user pool ID for Kibana authentication.',
                  }),
                ]),
              ),
              IdentityPoolId: Type.Optional(
                Type.Intersect([
                  IdentityPoolIdSchema,
                  Type.Any({
                    description:
                      'Specifies the Cognito identity pool ID for Kibana authentication.',
                  }),
                ]),
              ),
              RoleArn: Type.Optional(
                Type.Intersect([
                  RoleArnSchema,
                  Type.Any({
                    description:
                      'Specifies the role ARN that provides Elasticsearch permissions for accessing Cognito resources.',
                  }),
                ]),
              ),
            },
            {
              description:
                'Options to specify the Cognito user and identity pools for Kibana authentication. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-cognito-auth.html" target="_blank">Amazon Cognito Authentication for Kibana</a>.',
            },
          ),
        ),
        EncryptionAtRestOptions: Type.Optional(
          Type.Object(
            {
              Enabled: Type.Optional(
                Type.Intersect([
                  BooleanSchema,
                  Type.Any({ description: 'Specifies the option to enable Encryption At Rest.' }),
                ]),
              ),
              KmsKeyId: Type.Optional(
                Type.Intersect([
                  KmsKeyIdSchema,
                  Type.Any({
                    description: ' Specifies the KMS Key ID for Encryption At Rest options.',
                  }),
                ]),
              ),
            },
            { description: 'Specifies the Encryption At Rest Options.' },
          ),
        ),
        NodeToNodeEncryptionOptions: Type.Optional(
          Type.Object(
            {
              Enabled: Type.Optional(
                Type.Intersect([
                  BooleanSchema,
                  Type.Any({ description: 'Specify true to enable node-to-node encryption.' }),
                ]),
              ),
            },
            { description: 'Specifies the node-to-node encryption options.' },
          ),
        ),
        AdvancedOptions: Type.Optional(
          Type.Record(Type.String(), StringSchema, {
            description:
              '<p> Exposes select native Elasticsearch configuration values from <code>elasticsearch.yml</code>. Currently, the following advanced options are available:</p> <ul> <li>Option to allow references to indices in an HTTP request body. Must be <code>false</code> when configuring access to individual sub-resources. By default, the value is <code>true</code>. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options" target="_blank">Configuration Advanced Options</a> for more information.</li> <li>Option to specify the percentage of heap space that is allocated to field data. By default, this setting is unbounded.</li> </ul> <p>For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options">Configuring Advanced Options</a>.</p>',
          }),
        ),
        LogPublishingOptions: Type.Optional(
          Type.Record(Type.String(), LogPublishingOptionSchema, {
            description:
              'Map of <code>LogType</code> and <code>LogPublishingOption</code>, each containing options to publish a given type of Elasticsearch log.',
          }),
        ),
        DomainEndpointOptions: Type.Optional(
          Type.Object(
            {
              EnforceHTTPS: Type.Optional(
                Type.Intersect([
                  BooleanSchema,
                  Type.Any({
                    description:
                      'Specify if only HTTPS endpoint should be enabled for the Elasticsearch domain.',
                  }),
                ]),
              ),
              TLSSecurityPolicy: Type.Optional(
                Type.Intersect([
                  TLSSecurityPolicySchema,
                  Type.Any({
                    description:
                      'Specify the TLS security policy that needs to be applied to the HTTPS endpoint of Elasticsearch domain. <br/> It can be one of the following values: <ul> <li><b>Policy-Min-TLS-1-0-2019-07: </b> TLS security policy which supports TLSv1.0 and higher.</li> <li><b>Policy-Min-TLS-1-2-2019-07: </b> TLS security policy which supports only TLSv1.2</li> </ul> ',
                  }),
                ]),
              ),
              CustomEndpointEnabled: Type.Optional(
                Type.Intersect([
                  BooleanSchema,
                  Type.Any({
                    description:
                      'Specify if custom endpoint should be enabled for the Elasticsearch domain.',
                  }),
                ]),
              ),
              CustomEndpoint: Type.Optional(
                Type.Intersect([
                  DomainNameFqdnSchema,
                  Type.Any({
                    description: 'Specify the fully qualified domain for your custom endpoint.',
                  }),
                ]),
              ),
              CustomEndpointCertificateArn: Type.Optional(
                Type.Intersect([
                  ARNSchema,
                  Type.Any({
                    description: 'Specify ACM certificate ARN for your custom endpoint.',
                  }),
                ]),
              ),
            },
            { description: 'Options to configure endpoint for the Elasticsearch domain.' },
          ),
        ),
        AdvancedSecurityOptions: Type.Optional(
          Type.Object(
            {
              Enabled: Type.Optional(
                Type.Intersect([
                  BooleanSchema,
                  Type.Any({ description: 'True if advanced security is enabled.' }),
                ]),
              ),
              InternalUserDatabaseEnabled: Type.Optional(
                Type.Intersect([
                  BooleanSchema,
                  Type.Any({ description: 'True if the internal user database is enabled.' }),
                ]),
              ),
              MasterUserOptions: Type.Optional(
                Type.Intersect([
                  MasterUserOptionsSchema,
                  Type.Any({
                    description:
                      'Credentials for the master user: username and password, ARN, or both.',
                  }),
                ]),
              ),
              SAMLOptions: Type.Optional(
                Type.Intersect([
                  SAMLOptionsInputSchema,
                  Type.Any({
                    description: 'Specifies the SAML application configuration for the domain.',
                  }),
                ]),
              ),
              AnonymousAuthEnabled: Type.Optional(
                Type.Intersect([
                  BooleanSchema,
                  Type.Any({
                    description:
                      'True if Anonymous auth is enabled. Anonymous auth can be enabled only when AdvancedSecurity is enabled on existing domains.',
                  }),
                ]),
              ),
            },
            {
              description:
                'Specifies the advanced security configuration: whether advanced security is enabled, whether the internal database option is enabled, master username and password (if internal database is enabled), and master user ARN (if IAM is enabled).',
            },
          ),
        ),
        AutoTuneOptions: Type.Optional(
          Type.Object(
            {
              DesiredState: Type.Optional(
                Type.Intersect([
                  AutoTuneDesiredStateSchema,
                  Type.Any({
                    description:
                      'Specifies the Auto-Tune desired state. Valid values are ENABLED, DISABLED. ',
                  }),
                ]),
              ),
              MaintenanceSchedules: Type.Optional(
                Type.Intersect([
                  AutoTuneMaintenanceScheduleListSchema,
                  Type.Any({
                    description:
                      'Specifies list of maitenance schedules. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information.',
                  }),
                ]),
              ),
            },
            {
              description:
                'Specifies the Auto-Tune options: the Auto-Tune desired state for the domain and list of maintenance schedules.',
            },
          ),
        ),
        TagList: Type.Optional(
          Type.Array(TagSchema, { description: 'A list of <code>Tag</code> ' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/es/ccs/outboundConnection',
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
        SourceDomainInfo: Type.Object(
          {
            OwnerId: Type.Optional(OwnerIdSchema),
            DomainName: Type.Optional(DomainNameSchema),
            Region: Type.Optional(RegionSchema),
          },
          {
            description:
              'Specifies the <code><a>DomainInformation</a></code> for the source Elasticsearch domain.',
          },
        ),
        DestinationDomainInfo: Type.Object(
          {
            OwnerId: Type.Optional(OwnerIdSchema),
            DomainName: Type.Optional(DomainNameSchema),
            Region: Type.Optional(RegionSchema),
          },
          {
            description:
              'Specifies the <code><a>DomainInformation</a></code> for the destination Elasticsearch domain.',
          },
        ),
        ConnectionAlias: Type.String({
          maxLength: 20,
          description:
            'Specifies the connection alias that will be used by the customer for this connection.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/packages',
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
        PackageName: Type.String({
          pattern: '[a-z][a-z0-9\\-]+',
          minLength: 3,
          maxLength: 28,
          description: 'Unique identifier for the package.',
        }),
        PackageType: Type.Literal('TXT-DICTIONARY', {
          description: 'Type of package. Currently supports only TXT-DICTIONARY.',
        }),
        PackageDescription: Type.Optional(
          Type.String({ maxLength: 1024, description: 'Description of the package.' }),
        ),
        PackageSource: Type.Object(
          {
            S3BucketName: Type.Optional(
              Type.Intersect([
                S3BucketNameSchema,
                Type.Any({ description: 'Name of the bucket containing the package.' }),
              ]),
            ),
            S3Key: Type.Optional(
              Type.Intersect([
                S3KeySchema,
                Type.Any({ description: 'Key (file name) of the package.' }),
              ]),
            ),
          },
          {
            description:
              'The S3 location for importing the package specified as <code>S3BucketName</code> and <code>S3Key</code>',
          },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/es/vpcEndpoints',
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(
          Type.String({
            description:
              ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
          }),
        ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/es/vpcEndpoints',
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
        DomainArn: Type.String({
          pattern: 'arn:aws[a-z\\-]*:[a-z]+:[a-z0-9\\-]+:[0-9]+:domain\\/[a-z0-9\\-]+',
          minLength: 1,
          maxLength: 512,
          description: 'The Amazon Resource Name (ARN) of the domain to grant access to.',
        }),
        VpcOptions: Type.Object(
          {
            SubnetIds: Type.Optional(
              Type.Intersect([
                StringListSchema,
                Type.Any({ description: 'Specifies the subnets for VPC endpoint.' }),
              ]),
            ),
            SecurityGroupIds: Type.Optional(
              Type.Intersect([
                StringListSchema,
                Type.Any({ description: 'Specifies the security groups for VPC endpoint.' }),
              ]),
            ),
          },
          {
            description:
              'Options to specify the subnets and security groups for VPC endpoint. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html" target="_blank"> VPC Endpoints for Amazon Elasticsearch Service Domains</a>.',
          },
        ),
        ClientToken: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 64,
            description: 'Unique, case-sensitive identifier to ensure idempotency of the request.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/es/domain/:DomainName',
    tbValidator(
      'param',
      Type.Object({
        DomainName: Type.String({
          pattern: '[a-z][a-z0-9\\-]+',
          minLength: 3,
          maxLength: 28,
          description:
            'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2015-01-01/es/domain/:DomainName',
    tbValidator(
      'param',
      Type.Object({
        DomainName: Type.String({
          pattern: '[a-z][a-z0-9\\-]+',
          minLength: 3,
          maxLength: 28,
          description:
            'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2015-01-01/es/role',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2015-01-01/es/ccs/inboundConnection/:ConnectionId',
    tbValidator('param', Type.Object({ ConnectionId: Type.String() })),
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2015-01-01/es/ccs/outboundConnection/:ConnectionId',
    tbValidator('param', Type.Object({ ConnectionId: Type.String() })),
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2015-01-01/packages/:PackageID',
    tbValidator('param', Type.Object({ PackageID: Type.String() })),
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2015-01-01/es/vpcEndpoints/:VpcEndpointId',
    tbValidator(
      'param',
      Type.Object({
        VpcEndpointId: Type.String({ pattern: '^aos-[a-zA-Z0-9]*$', minLength: 5, maxLength: 256 }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/es/domain/:DomainName/autoTunes',
    tbValidator(
      'param',
      Type.Object({
        DomainName: Type.String({
          pattern: '[a-z][a-z0-9\\-]+',
          minLength: 3,
          maxLength: 28,
          description:
            'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        }),
      }),
    ),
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
        MaxResults: Type.Optional(
          Type.Integer({
            maximum: 100,
            description: ' Set this value to limit the number of results returned. ',
          }),
        ),
        NextToken: Type.Optional(
          Type.String({
            description:
              ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/es/domain/:DomainName/progress',
    tbValidator(
      'param',
      Type.Object({
        DomainName: Type.String({
          pattern: '[a-z][a-z0-9\\-]+',
          minLength: 3,
          maxLength: 28,
          description:
            'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        changeid: Type.Optional(
          Type.String({
            pattern: '\\p{XDigit}{8}-\\p{XDigit}{4}-\\p{XDigit}{4}-\\p{XDigit}{4}-\\p{XDigit}{12}',
          }),
        ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/es/domain/:DomainName/config',
    tbValidator(
      'param',
      Type.Object({
        DomainName: Type.String({
          pattern: '[a-z][a-z0-9\\-]+',
          minLength: 3,
          maxLength: 28,
          description:
            'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/es/domain/:DomainName/config',
    tbValidator(
      'param',
      Type.Object({
        DomainName: Type.String({
          pattern: '[a-z][a-z0-9\\-]+',
          minLength: 3,
          maxLength: 28,
          description:
            'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        }),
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
        ElasticsearchClusterConfig: Type.Optional(
          Type.Object(
            {
              InstanceType: Type.Optional(
                Type.Intersect([
                  ESPartitionInstanceTypeSchema,
                  Type.Any({
                    description:
                      'The instance type for an Elasticsearch cluster. UltraWarm instance types are not supported for data instances.',
                  }),
                ]),
              ),
              InstanceCount: Type.Optional(
                Type.Intersect([
                  IntegerClassSchema,
                  Type.Any({
                    description: 'The number of instances in the specified domain cluster.',
                  }),
                ]),
              ),
              DedicatedMasterEnabled: Type.Optional(
                Type.Intersect([
                  BooleanSchema,
                  Type.Any({
                    description:
                      'A boolean value to indicate whether a dedicated master node is enabled. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-managedomains.html#es-managedomains-dedicatedmasternodes" target="_blank">About Dedicated Master Nodes</a> for more information.',
                  }),
                ]),
              ),
              ZoneAwarenessEnabled: Type.Optional(
                Type.Intersect([
                  BooleanSchema,
                  Type.Any({
                    description:
                      'A boolean value to indicate whether zone awareness is enabled. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-managedomains.html#es-managedomains-zoneawareness" target="_blank">About Zone Awareness</a> for more information.',
                  }),
                ]),
              ),
              ZoneAwarenessConfig: Type.Optional(
                Type.Intersect([
                  ZoneAwarenessConfigSchema,
                  Type.Any({
                    description:
                      'Specifies the zone awareness configuration for a domain when zone awareness is enabled.',
                  }),
                ]),
              ),
              DedicatedMasterType: Type.Optional(
                Type.Intersect([
                  ESPartitionInstanceTypeSchema,
                  Type.Any({ description: 'The instance type for a dedicated master node.' }),
                ]),
              ),
              DedicatedMasterCount: Type.Optional(
                Type.Intersect([
                  IntegerClassSchema,
                  Type.Any({
                    description:
                      'Total number of dedicated master nodes, active and on standby, for the cluster.',
                  }),
                ]),
              ),
              WarmEnabled: Type.Optional(
                Type.Intersect([
                  BooleanSchema,
                  Type.Any({ description: 'True to enable warm storage.' }),
                ]),
              ),
              WarmType: Type.Optional(
                Type.Intersect([
                  ESWarmPartitionInstanceTypeSchema,
                  Type.Any({
                    description: "The instance type for the Elasticsearch cluster's warm nodes.",
                  }),
                ]),
              ),
              WarmCount: Type.Optional(
                Type.Intersect([
                  IntegerClassSchema,
                  Type.Any({ description: 'The number of warm nodes in the cluster.' }),
                ]),
              ),
              ColdStorageOptions: Type.Optional(
                Type.Intersect([
                  ColdStorageOptionsSchema,
                  Type.Any({
                    description:
                      'Specifies the <code>ColdStorageOptions</code> config for Elasticsearch Domain',
                  }),
                ]),
              ),
            },
            {
              description:
                'Specifies the configuration for the domain cluster, such as the type and number of instances.',
            },
          ),
        ),
        EBSOptions: Type.Optional(
          Type.Object(
            {
              EBSEnabled: Type.Optional(
                Type.Intersect([
                  BooleanSchema,
                  Type.Any({ description: 'Specifies whether EBS-based storage is enabled.' }),
                ]),
              ),
              VolumeType: Type.Optional(
                Type.Intersect([
                  VolumeTypeSchema,
                  Type.Any({ description: ' Specifies the volume type for EBS-based storage.' }),
                ]),
              ),
              VolumeSize: Type.Optional(
                Type.Intersect([
                  IntegerClassSchema,
                  Type.Any({ description: ' Integer to specify the size of an EBS volume.' }),
                ]),
              ),
              Iops: Type.Optional(
                Type.Intersect([
                  IntegerClassSchema,
                  Type.Any({
                    description:
                      'Specifies the IOPS for Provisioned IOPS And GP3 EBS volume (SSD).',
                  }),
                ]),
              ),
              Throughput: Type.Optional(
                Type.Intersect([
                  IntegerClassSchema,
                  Type.Any({ description: 'Specifies the Throughput for GP3 EBS volume (SSD).' }),
                ]),
              ),
            },
            {
              description:
                'Options to enable, disable, and specify the properties of EBS storage volumes. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-ebs" target="_blank"> Configuring EBS-based Storage</a>.',
            },
          ),
        ),
        SnapshotOptions: Type.Optional(
          Type.Object(
            {
              AutomatedSnapshotStartHour: Type.Optional(
                Type.Intersect([
                  IntegerClassSchema,
                  Type.Any({
                    description:
                      'Specifies the time, in UTC format, when the service takes a daily automated snapshot of the specified Elasticsearch domain. Default value is <code>0</code> hours.',
                  }),
                ]),
              ),
            },
            {
              description:
                'Specifies the time, in UTC format, when the service takes a daily automated snapshot of the specified Elasticsearch domain. Default value is <code>0</code> hours.',
            },
          ),
        ),
        VPCOptions: Type.Optional(
          Type.Object(
            {
              SubnetIds: Type.Optional(
                Type.Intersect([
                  StringListSchema,
                  Type.Any({ description: 'Specifies the subnets for VPC endpoint.' }),
                ]),
              ),
              SecurityGroupIds: Type.Optional(
                Type.Intersect([
                  StringListSchema,
                  Type.Any({ description: 'Specifies the security groups for VPC endpoint.' }),
                ]),
              ),
            },
            {
              description:
                'Options to specify the subnets and security groups for VPC endpoint. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html" target="_blank"> VPC Endpoints for Amazon Elasticsearch Service Domains</a>.',
            },
          ),
        ),
        CognitoOptions: Type.Optional(
          Type.Object(
            {
              Enabled: Type.Optional(
                Type.Intersect([
                  BooleanSchema,
                  Type.Any({
                    description:
                      'Specifies the option to enable Cognito for Kibana authentication.',
                  }),
                ]),
              ),
              UserPoolId: Type.Optional(
                Type.Intersect([
                  UserPoolIdSchema,
                  Type.Any({
                    description: 'Specifies the Cognito user pool ID for Kibana authentication.',
                  }),
                ]),
              ),
              IdentityPoolId: Type.Optional(
                Type.Intersect([
                  IdentityPoolIdSchema,
                  Type.Any({
                    description:
                      'Specifies the Cognito identity pool ID for Kibana authentication.',
                  }),
                ]),
              ),
              RoleArn: Type.Optional(
                Type.Intersect([
                  RoleArnSchema,
                  Type.Any({
                    description:
                      'Specifies the role ARN that provides Elasticsearch permissions for accessing Cognito resources.',
                  }),
                ]),
              ),
            },
            {
              description:
                'Options to specify the Cognito user and identity pools for Kibana authentication. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-cognito-auth.html" target="_blank">Amazon Cognito Authentication for Kibana</a>.',
            },
          ),
        ),
        AdvancedOptions: Type.Optional(
          Type.Record(Type.String(), StringSchema, {
            description:
              '<p> Exposes select native Elasticsearch configuration values from <code>elasticsearch.yml</code>. Currently, the following advanced options are available:</p> <ul> <li>Option to allow references to indices in an HTTP request body. Must be <code>false</code> when configuring access to individual sub-resources. By default, the value is <code>true</code>. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options" target="_blank">Configuration Advanced Options</a> for more information.</li> <li>Option to specify the percentage of heap space that is allocated to field data. By default, this setting is unbounded.</li> </ul> <p>For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options">Configuring Advanced Options</a>.</p>',
          }),
        ),
        AccessPolicies: Type.Optional(
          Type.String({
            description:
              'Access policy rules for an Elasticsearch domain service endpoints. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-access-policies" target="_blank">Configuring Access Policies</a> in the <i>Amazon Elasticsearch Service Developer Guide</i>. The maximum size of a policy document is 100 KB.',
          }),
        ),
        LogPublishingOptions: Type.Optional(
          Type.Record(Type.String(), LogPublishingOptionSchema, {
            description:
              'Map of <code>LogType</code> and <code>LogPublishingOption</code>, each containing options to publish a given type of Elasticsearch log.',
          }),
        ),
        DomainEndpointOptions: Type.Optional(
          Type.Object(
            {
              EnforceHTTPS: Type.Optional(
                Type.Intersect([
                  BooleanSchema,
                  Type.Any({
                    description:
                      'Specify if only HTTPS endpoint should be enabled for the Elasticsearch domain.',
                  }),
                ]),
              ),
              TLSSecurityPolicy: Type.Optional(
                Type.Intersect([
                  TLSSecurityPolicySchema,
                  Type.Any({
                    description:
                      'Specify the TLS security policy that needs to be applied to the HTTPS endpoint of Elasticsearch domain. <br/> It can be one of the following values: <ul> <li><b>Policy-Min-TLS-1-0-2019-07: </b> TLS security policy which supports TLSv1.0 and higher.</li> <li><b>Policy-Min-TLS-1-2-2019-07: </b> TLS security policy which supports only TLSv1.2</li> </ul> ',
                  }),
                ]),
              ),
              CustomEndpointEnabled: Type.Optional(
                Type.Intersect([
                  BooleanSchema,
                  Type.Any({
                    description:
                      'Specify if custom endpoint should be enabled for the Elasticsearch domain.',
                  }),
                ]),
              ),
              CustomEndpoint: Type.Optional(
                Type.Intersect([
                  DomainNameFqdnSchema,
                  Type.Any({
                    description: 'Specify the fully qualified domain for your custom endpoint.',
                  }),
                ]),
              ),
              CustomEndpointCertificateArn: Type.Optional(
                Type.Intersect([
                  ARNSchema,
                  Type.Any({
                    description: 'Specify ACM certificate ARN for your custom endpoint.',
                  }),
                ]),
              ),
            },
            { description: 'Options to configure endpoint for the Elasticsearch domain.' },
          ),
        ),
        AdvancedSecurityOptions: Type.Optional(
          Type.Object(
            {
              Enabled: Type.Optional(
                Type.Intersect([
                  BooleanSchema,
                  Type.Any({ description: 'True if advanced security is enabled.' }),
                ]),
              ),
              InternalUserDatabaseEnabled: Type.Optional(
                Type.Intersect([
                  BooleanSchema,
                  Type.Any({ description: 'True if the internal user database is enabled.' }),
                ]),
              ),
              MasterUserOptions: Type.Optional(
                Type.Intersect([
                  MasterUserOptionsSchema,
                  Type.Any({
                    description:
                      'Credentials for the master user: username and password, ARN, or both.',
                  }),
                ]),
              ),
              SAMLOptions: Type.Optional(
                Type.Intersect([
                  SAMLOptionsInputSchema,
                  Type.Any({
                    description: 'Specifies the SAML application configuration for the domain.',
                  }),
                ]),
              ),
              AnonymousAuthEnabled: Type.Optional(
                Type.Intersect([
                  BooleanSchema,
                  Type.Any({
                    description:
                      'True if Anonymous auth is enabled. Anonymous auth can be enabled only when AdvancedSecurity is enabled on existing domains.',
                  }),
                ]),
              ),
            },
            {
              description:
                'Specifies the advanced security configuration: whether advanced security is enabled, whether the internal database option is enabled, master username and password (if internal database is enabled), and master user ARN (if IAM is enabled).',
            },
          ),
        ),
        NodeToNodeEncryptionOptions: Type.Optional(
          Type.Object(
            {
              Enabled: Type.Optional(
                Type.Intersect([
                  BooleanSchema,
                  Type.Any({ description: 'Specify true to enable node-to-node encryption.' }),
                ]),
              ),
            },
            { description: 'Specifies the node-to-node encryption options.' },
          ),
        ),
        EncryptionAtRestOptions: Type.Optional(
          Type.Object(
            {
              Enabled: Type.Optional(
                Type.Intersect([
                  BooleanSchema,
                  Type.Any({ description: 'Specifies the option to enable Encryption At Rest.' }),
                ]),
              ),
              KmsKeyId: Type.Optional(
                Type.Intersect([
                  KmsKeyIdSchema,
                  Type.Any({
                    description: ' Specifies the KMS Key ID for Encryption At Rest options.',
                  }),
                ]),
              ),
            },
            { description: 'Specifies the Encryption At Rest Options.' },
          ),
        ),
        AutoTuneOptions: Type.Optional(
          Type.Object(
            {
              DesiredState: Type.Optional(
                Type.Intersect([
                  AutoTuneDesiredStateSchema,
                  Type.Any({
                    description:
                      'Specifies the Auto-Tune desired state. Valid values are ENABLED, DISABLED. ',
                  }),
                ]),
              ),
              RollbackOnDisable: Type.Optional(
                Type.Intersect([
                  RollbackOnDisableSchema,
                  Type.Any({
                    description:
                      'Specifies the rollback state while disabling Auto-Tune for the domain. Valid values are NO_ROLLBACK, DEFAULT_ROLLBACK. ',
                  }),
                ]),
              ),
              MaintenanceSchedules: Type.Optional(
                Type.Intersect([
                  AutoTuneMaintenanceScheduleListSchema,
                  Type.Any({
                    description:
                      'Specifies list of maitenance schedules. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information.',
                  }),
                ]),
              ),
            },
            {
              description:
                'Specifies the Auto-Tune options: the Auto-Tune desired state for the domain, rollback state when disabling Auto-Tune options and list of maintenance schedules.',
            },
          ),
        ),
        DryRun: Type.Optional(
          Type.Boolean({
            description:
              ' This flag, when set to True, specifies whether the <code>UpdateElasticsearchDomain</code> request should return the results of validation checks without actually applying the change. This flag, when set to True, specifies the deployment mechanism through which the update shall be applied on the domain. This will not actually perform the Update. ',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/es/domain-info',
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
        DomainNames: Type.Array(DomainNameSchema, {
          description: 'A list of Elasticsearch domain names.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/es/instanceTypeLimits/:ElasticsearchVersion/:InstanceType',
    tbValidator(
      'param',
      Type.Object({
        InstanceType: Type.Union([
          Type.Literal('m3.medium.elasticsearch'),
          Type.Literal('m3.large.elasticsearch'),
          Type.Literal('m3.xlarge.elasticsearch'),
          Type.Literal('m3.2xlarge.elasticsearch'),
          Type.Literal('m4.large.elasticsearch'),
          Type.Literal('m4.xlarge.elasticsearch'),
          Type.Literal('m4.2xlarge.elasticsearch'),
          Type.Literal('m4.4xlarge.elasticsearch'),
          Type.Literal('m4.10xlarge.elasticsearch'),
          Type.Literal('m5.large.elasticsearch'),
          Type.Literal('m5.xlarge.elasticsearch'),
          Type.Literal('m5.2xlarge.elasticsearch'),
          Type.Literal('m5.4xlarge.elasticsearch'),
          Type.Literal('m5.12xlarge.elasticsearch'),
          Type.Literal('r5.large.elasticsearch'),
          Type.Literal('r5.xlarge.elasticsearch'),
          Type.Literal('r5.2xlarge.elasticsearch'),
          Type.Literal('r5.4xlarge.elasticsearch'),
          Type.Literal('r5.12xlarge.elasticsearch'),
          Type.Literal('c5.large.elasticsearch'),
          Type.Literal('c5.xlarge.elasticsearch'),
          Type.Literal('c5.2xlarge.elasticsearch'),
          Type.Literal('c5.4xlarge.elasticsearch'),
          Type.Literal('c5.9xlarge.elasticsearch'),
          Type.Literal('c5.18xlarge.elasticsearch'),
          Type.Literal('ultrawarm1.medium.elasticsearch'),
          Type.Literal('ultrawarm1.large.elasticsearch'),
          Type.Literal('t2.micro.elasticsearch'),
          Type.Literal('t2.small.elasticsearch'),
          Type.Literal('t2.medium.elasticsearch'),
          Type.Literal('r3.large.elasticsearch'),
          Type.Literal('r3.xlarge.elasticsearch'),
          Type.Literal('r3.2xlarge.elasticsearch'),
          Type.Literal('r3.4xlarge.elasticsearch'),
          Type.Literal('r3.8xlarge.elasticsearch'),
          Type.Literal('i2.xlarge.elasticsearch'),
          Type.Literal('i2.2xlarge.elasticsearch'),
          Type.Literal('d2.xlarge.elasticsearch'),
          Type.Literal('d2.2xlarge.elasticsearch'),
          Type.Literal('d2.4xlarge.elasticsearch'),
          Type.Literal('d2.8xlarge.elasticsearch'),
          Type.Literal('c4.large.elasticsearch'),
          Type.Literal('c4.xlarge.elasticsearch'),
          Type.Literal('c4.2xlarge.elasticsearch'),
          Type.Literal('c4.4xlarge.elasticsearch'),
          Type.Literal('c4.8xlarge.elasticsearch'),
          Type.Literal('r4.large.elasticsearch'),
          Type.Literal('r4.xlarge.elasticsearch'),
          Type.Literal('r4.2xlarge.elasticsearch'),
          Type.Literal('r4.4xlarge.elasticsearch'),
          Type.Literal('r4.8xlarge.elasticsearch'),
          Type.Literal('r4.16xlarge.elasticsearch'),
          Type.Literal('i3.large.elasticsearch'),
          Type.Literal('i3.xlarge.elasticsearch'),
          Type.Literal('i3.2xlarge.elasticsearch'),
          Type.Literal('i3.4xlarge.elasticsearch'),
          Type.Literal('i3.8xlarge.elasticsearch'),
          Type.Literal('i3.16xlarge.elasticsearch'),
        ]),
        ElasticsearchVersion: Type.String({
          pattern: '^[0-9]{1}\\.[0-9]{1,2}$|^OpenSearch_[0-9]{1,2}\\.[0-9]{1,2}$',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        domainName: Type.Optional(
          Type.String({
            pattern: '[a-z][a-z0-9\\-]+',
            minLength: 3,
            maxLength: 28,
            description:
              'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
        ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/es/ccs/inboundConnection/search',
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
          Type.Array(FilterSchema, {
            description:
              ' A list of filters used to match properties for inbound cross-cluster search connection. Available <code><a>Filter</a></code> names for this operation are: <ul> <li>cross-cluster-search-connection-id</li> <li>source-domain-info.domain-name</li> <li>source-domain-info.owner-id</li> <li>source-domain-info.region</li> <li>destination-domain-info.domain-name</li> </ul> ',
          }),
        ),
        MaxResults: Type.Optional(
          Type.Integer({
            maximum: 100,
            description: ' Set this value to limit the number of results returned. ',
          }),
        ),
        NextToken: Type.Optional(
          Type.String({
            description:
              ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/es/ccs/outboundConnection/search',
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
          Type.Array(FilterSchema, {
            description:
              ' A list of filters used to match properties for outbound cross-cluster search connection. Available <code><a>Filter</a></code> names for this operation are: <ul> <li>cross-cluster-search-connection-id</li> <li>destination-domain-info.domain-name</li> <li>destination-domain-info.owner-id</li> <li>destination-domain-info.region</li> <li>source-domain-info.domain-name</li> </ul> ',
          }),
        ),
        MaxResults: Type.Optional(
          Type.Integer({
            maximum: 100,
            description: ' Set this value to limit the number of results returned. ',
          }),
        ),
        NextToken: Type.Optional(
          Type.String({
            description:
              ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/packages/describe',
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
          Type.Array(DescribePackagesFilterSchema, {
            description:
              'A list of <code>DescribePackagesFilter</code> to filter the packages included in a <code>DescribePackages</code> response.',
          }),
        ),
        MaxResults: Type.Optional(
          Type.Integer({
            maximum: 100,
            description: ' Set this value to limit the number of results returned. ',
          }),
        ),
        NextToken: Type.Optional(
          Type.String({
            description:
              ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/es/reservedInstanceOfferings',
    tbValidator(
      'query',
      Type.Object({
        offeringId: Type.Optional(
          Type.String({
            pattern: '\\p{XDigit}{8}-\\p{XDigit}{4}-\\p{XDigit}{4}-\\p{XDigit}{4}-\\p{XDigit}{12}',
          }),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(
          Type.String({
            description:
              ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
          }),
        ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/es/reservedInstances',
    tbValidator(
      'query',
      Type.Object({
        reservationId: Type.Optional(
          Type.String({
            pattern: '\\p{XDigit}{8}-\\p{XDigit}{4}-\\p{XDigit}{4}-\\p{XDigit}{4}-\\p{XDigit}{12}',
          }),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(
          Type.String({
            description:
              ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
          }),
        ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/es/vpcEndpoints/describe',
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
        VpcEndpointIds: Type.Array(VpcEndpointIdSchema, {
          description: 'The unique identifiers of the endpoints to get information about.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/packages/dissociate/:PackageID/:DomainName',
    tbValidator(
      'param',
      Type.Object({
        PackageID: Type.String(),
        DomainName: Type.String({
          pattern: '[a-z][a-z0-9\\-]+',
          minLength: 3,
          maxLength: 28,
          description:
            'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/es/compatibleVersions',
    tbValidator(
      'query',
      Type.Object({
        domainName: Type.Optional(
          Type.String({
            pattern: '[a-z][a-z0-9\\-]+',
            minLength: 3,
            maxLength: 28,
            description:
              'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
        ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/packages/:PackageID/history',
    tbValidator('param', Type.Object({ PackageID: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(
          Type.String({
            description:
              ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
          }),
        ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/es/upgradeDomain/:DomainName/history',
    tbValidator(
      'param',
      Type.Object({
        DomainName: Type.String({
          pattern: '[a-z][a-z0-9\\-]+',
          minLength: 3,
          maxLength: 28,
          description:
            'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(
          Type.String({
            description:
              ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
          }),
        ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/es/upgradeDomain/:DomainName/status',
    tbValidator(
      'param',
      Type.Object({
        DomainName: Type.String({
          pattern: '[a-z][a-z0-9\\-]+',
          minLength: 3,
          maxLength: 28,
          description:
            'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/domain',
    tbValidator(
      'query',
      Type.Object({
        engineType: Type.Optional(
          Type.Union([Type.Literal('OpenSearch'), Type.Literal('Elasticsearch')]),
        ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/packages/:PackageID/domains',
    tbValidator('param', Type.Object({ PackageID: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(
          Type.String({
            description:
              ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
          }),
        ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/es/instanceTypes/:ElasticsearchVersion',
    tbValidator(
      'param',
      Type.Object({
        ElasticsearchVersion: Type.String({
          pattern: '^[0-9]{1}\\.[0-9]{1,2}$|^OpenSearch_[0-9]{1,2}\\.[0-9]{1,2}$',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        domainName: Type.Optional(
          Type.String({
            pattern: '[a-z][a-z0-9\\-]+',
            minLength: 3,
            maxLength: 28,
            description:
              'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(
          Type.String({
            description:
              ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
          }),
        ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/es/versions',
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(
          Type.String({
            description:
              ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
          }),
        ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/domain/:DomainName/packages',
    tbValidator(
      'param',
      Type.Object({
        DomainName: Type.String({
          pattern: '[a-z][a-z0-9\\-]+',
          minLength: 3,
          maxLength: 28,
          description:
            'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(
          Type.String({
            description:
              ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
          }),
        ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/tags/#arn',
    tbValidator(
      'query',
      Type.Object({
        arn: Type.String({
          description:
            'The Amazon Resource Name (ARN) of the Elasticsearch domain. See <a href="http://docs.aws.amazon.com/IAM/latest/UserGuide/index.html?Using_Identifiers.html" target="_blank">Identifiers for IAM Entities</a> in <i>Using AWS Identity and Access Management</i> for more information.',
        }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/es/domain/:DomainName/listVpcEndpointAccess',
    tbValidator(
      'param',
      Type.Object({
        DomainName: Type.String({
          pattern: '[a-z][a-z0-9\\-]+',
          minLength: 3,
          maxLength: 28,
          description:
            'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(
          Type.String({
            description:
              ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
          }),
        ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/es/domain/:DomainName/vpcEndpoints',
    tbValidator(
      'param',
      Type.Object({
        DomainName: Type.String({
          pattern: '[a-z][a-z0-9\\-]+',
          minLength: 3,
          maxLength: 28,
          description:
            'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(
          Type.String({
            description:
              ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
          }),
        ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/es/purchaseReservedInstanceOffering',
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
        ReservedElasticsearchInstanceOfferingId: Type.String({
          pattern: '\\p{XDigit}{8}-\\p{XDigit}{4}-\\p{XDigit}{4}-\\p{XDigit}{4}-\\p{XDigit}{12}',
          description: 'The ID of the reserved Elasticsearch instance offering to purchase.',
        }),
        ReservationName: Type.String({
          minLength: 5,
          maxLength: 64,
          description: 'A customer-specified identifier to track this reservation.',
        }),
        InstanceCount: Type.Optional(
          Type.Integer({
            minimum: 1,
            description: 'Specifies the number of EC2 instances in the Elasticsearch domain.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2015-01-01/es/ccs/inboundConnection/:ConnectionId/reject',
    tbValidator('param', Type.Object({ ConnectionId: Type.String() })),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/tags-removal',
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
        ARN: Type.String({
          description:
            'The Amazon Resource Name (ARN) of the Elasticsearch domain. See <a href="http://docs.aws.amazon.com/IAM/latest/UserGuide/index.html?Using_Identifiers.html" target="_blank">Identifiers for IAM Entities</a> in <i>Using AWS Identity and Access Management</i> for more information.',
        }),
        TagKeys: Type.Array(StringSchema, {
          description:
            'Specifies the <code>TagKey</code> list which you want to remove from the Elasticsearch domain.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/es/domain/:DomainName/revokeVpcEndpointAccess',
    tbValidator(
      'param',
      Type.Object({
        DomainName: Type.String({
          pattern: '[a-z][a-z0-9\\-]+',
          minLength: 3,
          maxLength: 28,
          description:
            'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        }),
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
        Account: Type.String({
          pattern: '^[0-9]+$',
          description: 'The account ID to revoke access from.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/es/serviceSoftwareUpdate/start',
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
        DomainName: Type.String({
          pattern: '[a-z][a-z0-9\\-]+',
          minLength: 3,
          maxLength: 28,
          description:
            'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/packages/update',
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
        PackageID: Type.String({ description: 'Unique identifier for the package.' }),
        PackageSource: Type.Object(
          {
            S3BucketName: Type.Optional(
              Type.Intersect([
                S3BucketNameSchema,
                Type.Any({ description: 'Name of the bucket containing the package.' }),
              ]),
            ),
            S3Key: Type.Optional(
              Type.Intersect([
                S3KeySchema,
                Type.Any({ description: 'Key (file name) of the package.' }),
              ]),
            ),
          },
          {
            description:
              'The S3 location for importing the package specified as <code>S3BucketName</code> and <code>S3Key</code>',
          },
        ),
        PackageDescription: Type.Optional(
          Type.String({ maxLength: 1024, description: 'New description of the package.' }),
        ),
        CommitMessage: Type.Optional(
          Type.String({
            maxLength: 160,
            description:
              'An info message for the new version which will be shown as part of <code>GetPackageVersionHistoryResponse</code>.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/es/vpcEndpoints/update',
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
        VpcEndpointId: Type.String({
          pattern: '^aos-[a-zA-Z0-9]*$',
          minLength: 5,
          maxLength: 256,
          description: 'Unique identifier of the VPC endpoint to be updated.',
        }),
        VpcOptions: Type.Object(
          {
            SubnetIds: Type.Optional(
              Type.Intersect([
                StringListSchema,
                Type.Any({ description: 'Specifies the subnets for VPC endpoint.' }),
              ]),
            ),
            SecurityGroupIds: Type.Optional(
              Type.Intersect([
                StringListSchema,
                Type.Any({ description: 'Specifies the security groups for VPC endpoint.' }),
              ]),
            ),
          },
          {
            description:
              'Options to specify the subnets and security groups for VPC endpoint. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html" target="_blank"> VPC Endpoints for Amazon Elasticsearch Service Domains</a>.',
          },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/es/upgradeDomain',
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
        DomainName: Type.String({
          pattern: '[a-z][a-z0-9\\-]+',
          minLength: 3,
          maxLength: 28,
          description:
            'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        }),
        TargetVersion: Type.String({
          pattern: '^[0-9]{1}\\.[0-9]{1,2}$|^OpenSearch_[0-9]{1,2}\\.[0-9]{1,2}$',
          description: 'The version of Elasticsearch that you intend to upgrade the domain to.',
        }),
        PerformCheckOnly: Type.Optional(
          Type.Boolean({
            description:
              ' This flag, when set to True, indicates that an Upgrade Eligibility Check needs to be performed. This will not actually perform the Upgrade. ',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
