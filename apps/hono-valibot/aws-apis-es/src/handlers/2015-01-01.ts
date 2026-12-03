import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('param', v.object({ ConnectionId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/tags',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        ARN: v.pipe(
          v.string(),
          v.description(
            'The Amazon Resource Name (ARN) of the Elasticsearch domain. See <a href="http://docs.aws.amazon.com/IAM/latest/UserGuide/index.html?Using_Identifiers.html" target="_blank">Identifiers for IAM Entities</a> in <i>Using AWS Identity and Access Management</i> for more information.',
          ),
        ),
        TagList: v.pipe(v.array(TagSchema), v.description('A list of <code>Tag</code> ')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/packages/associate/:PackageID/:DomainName',
    sValidator(
      'param',
      v.object({
        PackageID: v.string(),
        DomainName: v.pipe(
          v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
          v.description(
            'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/es/domain/:DomainName/authorizeVpcEndpointAccess',
    sValidator(
      'param',
      v.object({
        DomainName: v.pipe(
          v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
          v.description(
            'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        Account: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]+$/)),
          v.description('The account ID to grant access to.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/es/serviceSoftwareUpdate/cancel',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        DomainName: v.pipe(
          v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
          v.description(
            'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/es/domain',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        DomainName: v.pipe(
          v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
          v.description(
            'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          ),
        ),
        ElasticsearchVersion: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[0-9]{1}\.[0-9]{1,2}$|^OpenSearch_[0-9]{1,2}\.[0-9]{1,2}$/),
            ),
            v.description(
              'String of format X.Y to specify version for the Elasticsearch domain eg. "1.5" or "2.3". For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomains" target="_blank">Creating Elasticsearch Domains</a> in the <i>Amazon Elasticsearch Service Developer Guide</i>.',
            ),
          ),
        ),
        ElasticsearchClusterConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                InstanceType: v.intersect([
                  ESPartitionInstanceTypeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The instance type for an Elasticsearch cluster. UltraWarm instance types are not supported for data instances.',
                    ),
                  ),
                ]),
                InstanceCount: v.intersect([
                  IntegerClassSchema,
                  v.pipe(
                    v.any(),
                    v.description('The number of instances in the specified domain cluster.'),
                  ),
                ]),
                DedicatedMasterEnabled: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A boolean value to indicate whether a dedicated master node is enabled. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-managedomains.html#es-managedomains-dedicatedmasternodes" target="_blank">About Dedicated Master Nodes</a> for more information.',
                    ),
                  ),
                ]),
                ZoneAwarenessEnabled: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A boolean value to indicate whether zone awareness is enabled. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-managedomains.html#es-managedomains-zoneawareness" target="_blank">About Zone Awareness</a> for more information.',
                    ),
                  ),
                ]),
                ZoneAwarenessConfig: v.intersect([
                  ZoneAwarenessConfigSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Specifies the zone awareness configuration for a domain when zone awareness is enabled.',
                    ),
                  ),
                ]),
                DedicatedMasterType: v.intersect([
                  ESPartitionInstanceTypeSchema,
                  v.pipe(v.any(), v.description('The instance type for a dedicated master node.')),
                ]),
                DedicatedMasterCount: v.intersect([
                  IntegerClassSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Total number of dedicated master nodes, active and on standby, for the cluster.',
                    ),
                  ),
                ]),
                WarmEnabled: v.intersect([
                  BooleanSchema,
                  v.pipe(v.any(), v.description('True to enable warm storage.')),
                ]),
                WarmType: v.intersect([
                  ESWarmPartitionInstanceTypeSchema,
                  v.pipe(
                    v.any(),
                    v.description("The instance type for the Elasticsearch cluster's warm nodes."),
                  ),
                ]),
                WarmCount: v.intersect([
                  IntegerClassSchema,
                  v.pipe(v.any(), v.description('The number of warm nodes in the cluster.')),
                ]),
                ColdStorageOptions: v.intersect([
                  ColdStorageOptionsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Specifies the <code>ColdStorageOptions</code> config for Elasticsearch Domain',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Specifies the configuration for the domain cluster, such as the type and number of instances.',
            ),
          ),
        ),
        EBSOptions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                EBSEnabled: v.intersect([
                  BooleanSchema,
                  v.pipe(v.any(), v.description('Specifies whether EBS-based storage is enabled.')),
                ]),
                VolumeType: v.intersect([
                  VolumeTypeSchema,
                  v.pipe(
                    v.any(),
                    v.description(' Specifies the volume type for EBS-based storage.'),
                  ),
                ]),
                VolumeSize: v.intersect([
                  IntegerClassSchema,
                  v.pipe(v.any(), v.description(' Integer to specify the size of an EBS volume.')),
                ]),
                Iops: v.intersect([
                  IntegerClassSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Specifies the IOPS for Provisioned IOPS And GP3 EBS volume (SSD).',
                    ),
                  ),
                ]),
                Throughput: v.intersect([
                  IntegerClassSchema,
                  v.pipe(
                    v.any(),
                    v.description('Specifies the Throughput for GP3 EBS volume (SSD).'),
                  ),
                ]),
              }),
            ),
            v.description(
              'Options to enable, disable, and specify the properties of EBS storage volumes. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-ebs" target="_blank"> Configuring EBS-based Storage</a>.',
            ),
          ),
        ),
        AccessPolicies: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Access policy rules for an Elasticsearch domain service endpoints. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-access-policies" target="_blank">Configuring Access Policies</a> in the <i>Amazon Elasticsearch Service Developer Guide</i>. The maximum size of a policy document is 100 KB.',
            ),
          ),
        ),
        SnapshotOptions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                AutomatedSnapshotStartHour: v.intersect([
                  IntegerClassSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Specifies the time, in UTC format, when the service takes a daily automated snapshot of the specified Elasticsearch domain. Default value is <code>0</code> hours.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Specifies the time, in UTC format, when the service takes a daily automated snapshot of the specified Elasticsearch domain. Default value is <code>0</code> hours.',
            ),
          ),
        ),
        VPCOptions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                SubnetIds: v.intersect([
                  StringListSchema,
                  v.pipe(v.any(), v.description('Specifies the subnets for VPC endpoint.')),
                ]),
                SecurityGroupIds: v.intersect([
                  StringListSchema,
                  v.pipe(v.any(), v.description('Specifies the security groups for VPC endpoint.')),
                ]),
              }),
            ),
            v.description(
              'Options to specify the subnets and security groups for VPC endpoint. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html" target="_blank"> VPC Endpoints for Amazon Elasticsearch Service Domains</a>.',
            ),
          ),
        ),
        CognitoOptions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Enabled: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Specifies the option to enable Cognito for Kibana authentication.',
                    ),
                  ),
                ]),
                UserPoolId: v.intersect([
                  UserPoolIdSchema,
                  v.pipe(
                    v.any(),
                    v.description('Specifies the Cognito user pool ID for Kibana authentication.'),
                  ),
                ]),
                IdentityPoolId: v.intersect([
                  IdentityPoolIdSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Specifies the Cognito identity pool ID for Kibana authentication.',
                    ),
                  ),
                ]),
                RoleArn: v.intersect([
                  RoleArnSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Specifies the role ARN that provides Elasticsearch permissions for accessing Cognito resources.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Options to specify the Cognito user and identity pools for Kibana authentication. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-cognito-auth.html" target="_blank">Amazon Cognito Authentication for Kibana</a>.',
            ),
          ),
        ),
        EncryptionAtRestOptions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Enabled: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description('Specifies the option to enable Encryption At Rest.'),
                  ),
                ]),
                KmsKeyId: v.intersect([
                  KmsKeyIdSchema,
                  v.pipe(
                    v.any(),
                    v.description(' Specifies the KMS Key ID for Encryption At Rest options.'),
                  ),
                ]),
              }),
            ),
            v.description('Specifies the Encryption At Rest Options.'),
          ),
        ),
        NodeToNodeEncryptionOptions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Enabled: v.intersect([
                  BooleanSchema,
                  v.pipe(v.any(), v.description('Specify true to enable node-to-node encryption.')),
                ]),
              }),
            ),
            v.description('Specifies the node-to-node encryption options.'),
          ),
        ),
        AdvancedOptions: v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description(
              '<p> Exposes select native Elasticsearch configuration values from <code>elasticsearch.yml</code>. Currently, the following advanced options are available:</p> <ul> <li>Option to allow references to indices in an HTTP request body. Must be <code>false</code> when configuring access to individual sub-resources. By default, the value is <code>true</code>. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options" target="_blank">Configuration Advanced Options</a> for more information.</li> <li>Option to specify the percentage of heap space that is allocated to field data. By default, this setting is unbounded.</li> </ul> <p>For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options">Configuring Advanced Options</a>.</p>',
            ),
          ),
        ),
        LogPublishingOptions: v.optional(
          v.pipe(
            v.record(v.string(), LogPublishingOptionSchema),
            v.description(
              'Map of <code>LogType</code> and <code>LogPublishingOption</code>, each containing options to publish a given type of Elasticsearch log.',
            ),
          ),
        ),
        DomainEndpointOptions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                EnforceHTTPS: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Specify if only HTTPS endpoint should be enabled for the Elasticsearch domain.',
                    ),
                  ),
                ]),
                TLSSecurityPolicy: v.intersect([
                  TLSSecurityPolicySchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Specify the TLS security policy that needs to be applied to the HTTPS endpoint of Elasticsearch domain. <br/> It can be one of the following values: <ul> <li><b>Policy-Min-TLS-1-0-2019-07: </b> TLS security policy which supports TLSv1.0 and higher.</li> <li><b>Policy-Min-TLS-1-2-2019-07: </b> TLS security policy which supports only TLSv1.2</li> </ul> ',
                    ),
                  ),
                ]),
                CustomEndpointEnabled: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Specify if custom endpoint should be enabled for the Elasticsearch domain.',
                    ),
                  ),
                ]),
                CustomEndpoint: v.intersect([
                  DomainNameFqdnSchema,
                  v.pipe(
                    v.any(),
                    v.description('Specify the fully qualified domain for your custom endpoint.'),
                  ),
                ]),
                CustomEndpointCertificateArn: v.intersect([
                  ARNSchema,
                  v.pipe(
                    v.any(),
                    v.description('Specify ACM certificate ARN for your custom endpoint.'),
                  ),
                ]),
              }),
            ),
            v.description('Options to configure endpoint for the Elasticsearch domain.'),
          ),
        ),
        AdvancedSecurityOptions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Enabled: v.intersect([
                  BooleanSchema,
                  v.pipe(v.any(), v.description('True if advanced security is enabled.')),
                ]),
                InternalUserDatabaseEnabled: v.intersect([
                  BooleanSchema,
                  v.pipe(v.any(), v.description('True if the internal user database is enabled.')),
                ]),
                MasterUserOptions: v.intersect([
                  MasterUserOptionsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Credentials for the master user: username and password, ARN, or both.',
                    ),
                  ),
                ]),
                SAMLOptions: v.intersect([
                  SAMLOptionsInputSchema,
                  v.pipe(
                    v.any(),
                    v.description('Specifies the SAML application configuration for the domain.'),
                  ),
                ]),
                AnonymousAuthEnabled: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'True if Anonymous auth is enabled. Anonymous auth can be enabled only when AdvancedSecurity is enabled on existing domains.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Specifies the advanced security configuration: whether advanced security is enabled, whether the internal database option is enabled, master username and password (if internal database is enabled), and master user ARN (if IAM is enabled).',
            ),
          ),
        ),
        AutoTuneOptions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                DesiredState: v.intersect([
                  AutoTuneDesiredStateSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Specifies the Auto-Tune desired state. Valid values are ENABLED, DISABLED. ',
                    ),
                  ),
                ]),
                MaintenanceSchedules: v.intersect([
                  AutoTuneMaintenanceScheduleListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Specifies list of maitenance schedules. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Specifies the Auto-Tune options: the Auto-Tune desired state for the domain and list of maintenance schedules.',
            ),
          ),
        ),
        TagList: v.optional(
          v.pipe(v.array(TagSchema), v.description('A list of <code>Tag</code> ')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/es/ccs/outboundConnection',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        SourceDomainInfo: v.pipe(
          v.partial(
            v.object({
              OwnerId: OwnerIdSchema,
              DomainName: DomainNameSchema,
              Region: RegionSchema,
            }),
          ),
          v.description(
            'Specifies the <code><a>DomainInformation</a></code> for the source Elasticsearch domain.',
          ),
        ),
        DestinationDomainInfo: v.pipe(
          v.partial(
            v.object({
              OwnerId: OwnerIdSchema,
              DomainName: DomainNameSchema,
              Region: RegionSchema,
            }),
          ),
          v.description(
            'Specifies the <code><a>DomainInformation</a></code> for the destination Elasticsearch domain.',
          ),
        ),
        ConnectionAlias: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(20)),
          v.description(
            'Specifies the connection alias that will be used by the customer for this connection.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/packages',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        PackageName: v.pipe(
          v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
          v.description('Unique identifier for the package.'),
        ),
        PackageType: v.pipe(
          v.literal('TXT-DICTIONARY'),
          v.description('Type of package. Currently supports only TXT-DICTIONARY.'),
        ),
        PackageDescription: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1024)),
            v.description('Description of the package.'),
          ),
        ),
        PackageSource: v.pipe(
          v.partial(
            v.object({
              S3BucketName: v.intersect([
                S3BucketNameSchema,
                v.pipe(v.any(), v.description('Name of the bucket containing the package.')),
              ]),
              S3Key: v.intersect([
                S3KeySchema,
                v.pipe(v.any(), v.description('Key (file name) of the package.')),
              ]),
            }),
          ),
          v.description(
            'The S3 location for importing the package specified as <code>S3BucketName</code> and <code>S3Key</code>',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/es/vpcEndpoints',
    sValidator(
      'query',
      v.partial(
        v.object({
          nextToken: v.pipe(
            v.string(),
            v.description(
              ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/es/vpcEndpoints',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        DomainArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/arn:aws[a-z\-]*:[a-z]+:[a-z0-9\-]+:[0-9]+:domain\/[a-z0-9\-]+/),
            v.minCodePoints(1),
            v.maxCodePoints(512),
          ),
          v.description('The Amazon Resource Name (ARN) of the domain to grant access to.'),
        ),
        VpcOptions: v.pipe(
          v.partial(
            v.object({
              SubnetIds: v.intersect([
                StringListSchema,
                v.pipe(v.any(), v.description('Specifies the subnets for VPC endpoint.')),
              ]),
              SecurityGroupIds: v.intersect([
                StringListSchema,
                v.pipe(v.any(), v.description('Specifies the security groups for VPC endpoint.')),
              ]),
            }),
          ),
          v.description(
            'Options to specify the subnets and security groups for VPC endpoint. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html" target="_blank"> VPC Endpoints for Amazon Elasticsearch Service Domains</a>.',
          ),
        ),
        ClientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description(
              'Unique, case-sensitive identifier to ensure idempotency of the request.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/es/domain/:DomainName',
    sValidator(
      'param',
      v.object({
        DomainName: v.pipe(
          v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
          v.description(
            'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2015-01-01/es/domain/:DomainName',
    sValidator(
      'param',
      v.object({
        DomainName: v.pipe(
          v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
          v.description(
            'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2015-01-01/es/role',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2015-01-01/es/ccs/inboundConnection/:ConnectionId',
    sValidator('param', v.object({ ConnectionId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2015-01-01/es/ccs/outboundConnection/:ConnectionId',
    sValidator('param', v.object({ ConnectionId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2015-01-01/packages/:PackageID',
    sValidator('param', v.object({ PackageID: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2015-01-01/es/vpcEndpoints/:VpcEndpointId',
    sValidator(
      'param',
      v.object({
        VpcEndpointId: v.pipe(
          v.string(),
          v.regex(/^aos-[a-zA-Z0-9]*$/),
          v.minCodePoints(5),
          v.maxCodePoints(256),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/es/domain/:DomainName/autoTunes',
    sValidator(
      'param',
      v.object({
        DomainName: v.pipe(
          v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
          v.description(
            'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          ),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          MaxResults: v.pipe(
            v.pipe(v.number(), v.integer(), v.maxValue(100)),
            v.description(' Set this value to limit the number of results returned. '),
          ),
          NextToken: v.pipe(
            v.string(),
            v.description(
              ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/es/domain/:DomainName/progress',
    sValidator(
      'param',
      v.object({
        DomainName: v.pipe(
          v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
          v.description(
            'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          ),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          changeid: v.pipe(
            v.string(),
            v.regex(/\p{XDigit}{8}-\p{XDigit}{4}-\p{XDigit}{4}-\p{XDigit}{4}-\p{XDigit}{12}/u),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/es/domain/:DomainName/config',
    sValidator(
      'param',
      v.object({
        DomainName: v.pipe(
          v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
          v.description(
            'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/es/domain/:DomainName/config',
    sValidator(
      'param',
      v.object({
        DomainName: v.pipe(
          v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
          v.description(
            'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          ElasticsearchClusterConfig: v.pipe(
            v.partial(
              v.object({
                InstanceType: v.intersect([
                  ESPartitionInstanceTypeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The instance type for an Elasticsearch cluster. UltraWarm instance types are not supported for data instances.',
                    ),
                  ),
                ]),
                InstanceCount: v.intersect([
                  IntegerClassSchema,
                  v.pipe(
                    v.any(),
                    v.description('The number of instances in the specified domain cluster.'),
                  ),
                ]),
                DedicatedMasterEnabled: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A boolean value to indicate whether a dedicated master node is enabled. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-managedomains.html#es-managedomains-dedicatedmasternodes" target="_blank">About Dedicated Master Nodes</a> for more information.',
                    ),
                  ),
                ]),
                ZoneAwarenessEnabled: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A boolean value to indicate whether zone awareness is enabled. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-managedomains.html#es-managedomains-zoneawareness" target="_blank">About Zone Awareness</a> for more information.',
                    ),
                  ),
                ]),
                ZoneAwarenessConfig: v.intersect([
                  ZoneAwarenessConfigSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Specifies the zone awareness configuration for a domain when zone awareness is enabled.',
                    ),
                  ),
                ]),
                DedicatedMasterType: v.intersect([
                  ESPartitionInstanceTypeSchema,
                  v.pipe(v.any(), v.description('The instance type for a dedicated master node.')),
                ]),
                DedicatedMasterCount: v.intersect([
                  IntegerClassSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Total number of dedicated master nodes, active and on standby, for the cluster.',
                    ),
                  ),
                ]),
                WarmEnabled: v.intersect([
                  BooleanSchema,
                  v.pipe(v.any(), v.description('True to enable warm storage.')),
                ]),
                WarmType: v.intersect([
                  ESWarmPartitionInstanceTypeSchema,
                  v.pipe(
                    v.any(),
                    v.description("The instance type for the Elasticsearch cluster's warm nodes."),
                  ),
                ]),
                WarmCount: v.intersect([
                  IntegerClassSchema,
                  v.pipe(v.any(), v.description('The number of warm nodes in the cluster.')),
                ]),
                ColdStorageOptions: v.intersect([
                  ColdStorageOptionsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Specifies the <code>ColdStorageOptions</code> config for Elasticsearch Domain',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Specifies the configuration for the domain cluster, such as the type and number of instances.',
            ),
          ),
          EBSOptions: v.pipe(
            v.partial(
              v.object({
                EBSEnabled: v.intersect([
                  BooleanSchema,
                  v.pipe(v.any(), v.description('Specifies whether EBS-based storage is enabled.')),
                ]),
                VolumeType: v.intersect([
                  VolumeTypeSchema,
                  v.pipe(
                    v.any(),
                    v.description(' Specifies the volume type for EBS-based storage.'),
                  ),
                ]),
                VolumeSize: v.intersect([
                  IntegerClassSchema,
                  v.pipe(v.any(), v.description(' Integer to specify the size of an EBS volume.')),
                ]),
                Iops: v.intersect([
                  IntegerClassSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Specifies the IOPS for Provisioned IOPS And GP3 EBS volume (SSD).',
                    ),
                  ),
                ]),
                Throughput: v.intersect([
                  IntegerClassSchema,
                  v.pipe(
                    v.any(),
                    v.description('Specifies the Throughput for GP3 EBS volume (SSD).'),
                  ),
                ]),
              }),
            ),
            v.description(
              'Options to enable, disable, and specify the properties of EBS storage volumes. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-ebs" target="_blank"> Configuring EBS-based Storage</a>.',
            ),
          ),
          SnapshotOptions: v.pipe(
            v.partial(
              v.object({
                AutomatedSnapshotStartHour: v.intersect([
                  IntegerClassSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Specifies the time, in UTC format, when the service takes a daily automated snapshot of the specified Elasticsearch domain. Default value is <code>0</code> hours.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Specifies the time, in UTC format, when the service takes a daily automated snapshot of the specified Elasticsearch domain. Default value is <code>0</code> hours.',
            ),
          ),
          VPCOptions: v.pipe(
            v.partial(
              v.object({
                SubnetIds: v.intersect([
                  StringListSchema,
                  v.pipe(v.any(), v.description('Specifies the subnets for VPC endpoint.')),
                ]),
                SecurityGroupIds: v.intersect([
                  StringListSchema,
                  v.pipe(v.any(), v.description('Specifies the security groups for VPC endpoint.')),
                ]),
              }),
            ),
            v.description(
              'Options to specify the subnets and security groups for VPC endpoint. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html" target="_blank"> VPC Endpoints for Amazon Elasticsearch Service Domains</a>.',
            ),
          ),
          CognitoOptions: v.pipe(
            v.partial(
              v.object({
                Enabled: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Specifies the option to enable Cognito for Kibana authentication.',
                    ),
                  ),
                ]),
                UserPoolId: v.intersect([
                  UserPoolIdSchema,
                  v.pipe(
                    v.any(),
                    v.description('Specifies the Cognito user pool ID for Kibana authentication.'),
                  ),
                ]),
                IdentityPoolId: v.intersect([
                  IdentityPoolIdSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Specifies the Cognito identity pool ID for Kibana authentication.',
                    ),
                  ),
                ]),
                RoleArn: v.intersect([
                  RoleArnSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Specifies the role ARN that provides Elasticsearch permissions for accessing Cognito resources.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Options to specify the Cognito user and identity pools for Kibana authentication. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-cognito-auth.html" target="_blank">Amazon Cognito Authentication for Kibana</a>.',
            ),
          ),
          AdvancedOptions: v.pipe(
            v.record(v.string(), StringSchema),
            v.description(
              '<p> Exposes select native Elasticsearch configuration values from <code>elasticsearch.yml</code>. Currently, the following advanced options are available:</p> <ul> <li>Option to allow references to indices in an HTTP request body. Must be <code>false</code> when configuring access to individual sub-resources. By default, the value is <code>true</code>. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options" target="_blank">Configuration Advanced Options</a> for more information.</li> <li>Option to specify the percentage of heap space that is allocated to field data. By default, this setting is unbounded.</li> </ul> <p>For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options">Configuring Advanced Options</a>.</p>',
            ),
          ),
          AccessPolicies: v.pipe(
            v.string(),
            v.description(
              'Access policy rules for an Elasticsearch domain service endpoints. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-access-policies" target="_blank">Configuring Access Policies</a> in the <i>Amazon Elasticsearch Service Developer Guide</i>. The maximum size of a policy document is 100 KB.',
            ),
          ),
          LogPublishingOptions: v.pipe(
            v.record(v.string(), LogPublishingOptionSchema),
            v.description(
              'Map of <code>LogType</code> and <code>LogPublishingOption</code>, each containing options to publish a given type of Elasticsearch log.',
            ),
          ),
          DomainEndpointOptions: v.pipe(
            v.partial(
              v.object({
                EnforceHTTPS: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Specify if only HTTPS endpoint should be enabled for the Elasticsearch domain.',
                    ),
                  ),
                ]),
                TLSSecurityPolicy: v.intersect([
                  TLSSecurityPolicySchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Specify the TLS security policy that needs to be applied to the HTTPS endpoint of Elasticsearch domain. <br/> It can be one of the following values: <ul> <li><b>Policy-Min-TLS-1-0-2019-07: </b> TLS security policy which supports TLSv1.0 and higher.</li> <li><b>Policy-Min-TLS-1-2-2019-07: </b> TLS security policy which supports only TLSv1.2</li> </ul> ',
                    ),
                  ),
                ]),
                CustomEndpointEnabled: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Specify if custom endpoint should be enabled for the Elasticsearch domain.',
                    ),
                  ),
                ]),
                CustomEndpoint: v.intersect([
                  DomainNameFqdnSchema,
                  v.pipe(
                    v.any(),
                    v.description('Specify the fully qualified domain for your custom endpoint.'),
                  ),
                ]),
                CustomEndpointCertificateArn: v.intersect([
                  ARNSchema,
                  v.pipe(
                    v.any(),
                    v.description('Specify ACM certificate ARN for your custom endpoint.'),
                  ),
                ]),
              }),
            ),
            v.description('Options to configure endpoint for the Elasticsearch domain.'),
          ),
          AdvancedSecurityOptions: v.pipe(
            v.partial(
              v.object({
                Enabled: v.intersect([
                  BooleanSchema,
                  v.pipe(v.any(), v.description('True if advanced security is enabled.')),
                ]),
                InternalUserDatabaseEnabled: v.intersect([
                  BooleanSchema,
                  v.pipe(v.any(), v.description('True if the internal user database is enabled.')),
                ]),
                MasterUserOptions: v.intersect([
                  MasterUserOptionsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Credentials for the master user: username and password, ARN, or both.',
                    ),
                  ),
                ]),
                SAMLOptions: v.intersect([
                  SAMLOptionsInputSchema,
                  v.pipe(
                    v.any(),
                    v.description('Specifies the SAML application configuration for the domain.'),
                  ),
                ]),
                AnonymousAuthEnabled: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'True if Anonymous auth is enabled. Anonymous auth can be enabled only when AdvancedSecurity is enabled on existing domains.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Specifies the advanced security configuration: whether advanced security is enabled, whether the internal database option is enabled, master username and password (if internal database is enabled), and master user ARN (if IAM is enabled).',
            ),
          ),
          NodeToNodeEncryptionOptions: v.pipe(
            v.partial(
              v.object({
                Enabled: v.intersect([
                  BooleanSchema,
                  v.pipe(v.any(), v.description('Specify true to enable node-to-node encryption.')),
                ]),
              }),
            ),
            v.description('Specifies the node-to-node encryption options.'),
          ),
          EncryptionAtRestOptions: v.pipe(
            v.partial(
              v.object({
                Enabled: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description('Specifies the option to enable Encryption At Rest.'),
                  ),
                ]),
                KmsKeyId: v.intersect([
                  KmsKeyIdSchema,
                  v.pipe(
                    v.any(),
                    v.description(' Specifies the KMS Key ID for Encryption At Rest options.'),
                  ),
                ]),
              }),
            ),
            v.description('Specifies the Encryption At Rest Options.'),
          ),
          AutoTuneOptions: v.pipe(
            v.partial(
              v.object({
                DesiredState: v.intersect([
                  AutoTuneDesiredStateSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Specifies the Auto-Tune desired state. Valid values are ENABLED, DISABLED. ',
                    ),
                  ),
                ]),
                RollbackOnDisable: v.intersect([
                  RollbackOnDisableSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Specifies the rollback state while disabling Auto-Tune for the domain. Valid values are NO_ROLLBACK, DEFAULT_ROLLBACK. ',
                    ),
                  ),
                ]),
                MaintenanceSchedules: v.intersect([
                  AutoTuneMaintenanceScheduleListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Specifies list of maitenance schedules. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Specifies the Auto-Tune options: the Auto-Tune desired state for the domain, rollback state when disabling Auto-Tune options and list of maintenance schedules.',
            ),
          ),
          DryRun: v.pipe(
            v.boolean(),
            v.description(
              ' This flag, when set to True, specifies whether the <code>UpdateElasticsearchDomain</code> request should return the results of validation checks without actually applying the change. This flag, when set to True, specifies the deployment mechanism through which the update shall be applied on the domain. This will not actually perform the Update. ',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/es/domain-info',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        DomainNames: v.pipe(
          v.array(DomainNameSchema),
          v.description('A list of Elasticsearch domain names.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/es/instanceTypeLimits/:ElasticsearchVersion/:InstanceType',
    sValidator(
      'param',
      v.object({
        InstanceType: v.picklist([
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
        ]),
        ElasticsearchVersion: v.pipe(
          v.string(),
          v.regex(/^[0-9]{1}\.[0-9]{1,2}$|^OpenSearch_[0-9]{1,2}\.[0-9]{1,2}$/),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          domainName: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-z][a-z0-9\-]+/),
              v.minCodePoints(3),
              v.maxCodePoints(28),
            ),
            v.description(
              'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/es/ccs/inboundConnection/search',
    sValidator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          Filters: v.pipe(
            v.array(FilterSchema),
            v.description(
              ' A list of filters used to match properties for inbound cross-cluster search connection. Available <code><a>Filter</a></code> names for this operation are: <ul> <li>cross-cluster-search-connection-id</li> <li>source-domain-info.domain-name</li> <li>source-domain-info.owner-id</li> <li>source-domain-info.region</li> <li>destination-domain-info.domain-name</li> </ul> ',
            ),
          ),
          MaxResults: v.pipe(
            v.pipe(v.number(), v.integer(), v.maxValue(100)),
            v.description(' Set this value to limit the number of results returned. '),
          ),
          NextToken: v.pipe(
            v.string(),
            v.description(
              ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/es/ccs/outboundConnection/search',
    sValidator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          Filters: v.pipe(
            v.array(FilterSchema),
            v.description(
              ' A list of filters used to match properties for outbound cross-cluster search connection. Available <code><a>Filter</a></code> names for this operation are: <ul> <li>cross-cluster-search-connection-id</li> <li>destination-domain-info.domain-name</li> <li>destination-domain-info.owner-id</li> <li>destination-domain-info.region</li> <li>source-domain-info.domain-name</li> </ul> ',
            ),
          ),
          MaxResults: v.pipe(
            v.pipe(v.number(), v.integer(), v.maxValue(100)),
            v.description(' Set this value to limit the number of results returned. '),
          ),
          NextToken: v.pipe(
            v.string(),
            v.description(
              ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/packages/describe',
    sValidator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          Filters: v.pipe(
            v.array(DescribePackagesFilterSchema),
            v.description(
              'A list of <code>DescribePackagesFilter</code> to filter the packages included in a <code>DescribePackages</code> response.',
            ),
          ),
          MaxResults: v.pipe(
            v.pipe(v.number(), v.integer(), v.maxValue(100)),
            v.description(' Set this value to limit the number of results returned. '),
          ),
          NextToken: v.pipe(
            v.string(),
            v.description(
              ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/es/reservedInstanceOfferings',
    sValidator(
      'query',
      v.partial(
        v.object({
          offeringId: v.pipe(
            v.string(),
            v.regex(/\p{XDigit}{8}-\p{XDigit}{4}-\p{XDigit}{4}-\p{XDigit}{4}-\p{XDigit}{12}/u),
          ),
          maxResults: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(100),
            ),
            v.description(' Set this value to limit the number of results returned. '),
          ),
          nextToken: v.pipe(
            v.string(),
            v.description(
              ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
            ),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/es/reservedInstances',
    sValidator(
      'query',
      v.partial(
        v.object({
          reservationId: v.pipe(
            v.string(),
            v.regex(/\p{XDigit}{8}-\p{XDigit}{4}-\p{XDigit}{4}-\p{XDigit}{4}-\p{XDigit}{12}/u),
          ),
          maxResults: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(100),
            ),
            v.description(' Set this value to limit the number of results returned. '),
          ),
          nextToken: v.pipe(
            v.string(),
            v.description(
              ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
            ),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/es/vpcEndpoints/describe',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        VpcEndpointIds: v.pipe(
          v.array(VpcEndpointIdSchema),
          v.description('The unique identifiers of the endpoints to get information about.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/packages/dissociate/:PackageID/:DomainName',
    sValidator(
      'param',
      v.object({
        PackageID: v.string(),
        DomainName: v.pipe(
          v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
          v.description(
            'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/es/compatibleVersions',
    sValidator(
      'query',
      v.partial(
        v.object({
          domainName: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-z][a-z0-9\-]+/),
              v.minCodePoints(3),
              v.maxCodePoints(28),
            ),
            v.description(
              'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/packages/:PackageID/history',
    sValidator('param', v.object({ PackageID: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(100),
            ),
            v.description(' Set this value to limit the number of results returned. '),
          ),
          nextToken: v.pipe(
            v.string(),
            v.description(
              ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
            ),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/es/upgradeDomain/:DomainName/history',
    sValidator(
      'param',
      v.object({
        DomainName: v.pipe(
          v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
          v.description(
            'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          ),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(100),
            ),
            v.description(' Set this value to limit the number of results returned. '),
          ),
          nextToken: v.pipe(
            v.string(),
            v.description(
              ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
            ),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/es/upgradeDomain/:DomainName/status',
    sValidator(
      'param',
      v.object({
        DomainName: v.pipe(
          v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
          v.description(
            'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/domain',
    sValidator(
      'query',
      v.partial(v.object({ engineType: v.picklist(['OpenSearch', 'Elasticsearch']) })),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/packages/:PackageID/domains',
    sValidator('param', v.object({ PackageID: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(100),
            ),
            v.description(' Set this value to limit the number of results returned. '),
          ),
          nextToken: v.pipe(
            v.string(),
            v.description(
              ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
            ),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/es/instanceTypes/:ElasticsearchVersion',
    sValidator(
      'param',
      v.object({
        ElasticsearchVersion: v.pipe(
          v.string(),
          v.regex(/^[0-9]{1}\.[0-9]{1,2}$|^OpenSearch_[0-9]{1,2}\.[0-9]{1,2}$/),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          domainName: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-z][a-z0-9\-]+/),
              v.minCodePoints(3),
              v.maxCodePoints(28),
            ),
            v.description(
              'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
            ),
          ),
          maxResults: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(100),
            ),
            v.description(' Set this value to limit the number of results returned. '),
          ),
          nextToken: v.pipe(
            v.string(),
            v.description(
              ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
            ),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/es/versions',
    sValidator(
      'query',
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(100),
            ),
            v.description(' Set this value to limit the number of results returned. '),
          ),
          nextToken: v.pipe(
            v.string(),
            v.description(
              ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
            ),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/domain/:DomainName/packages',
    sValidator(
      'param',
      v.object({
        DomainName: v.pipe(
          v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
          v.description(
            'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          ),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(100),
            ),
            v.description(' Set this value to limit the number of results returned. '),
          ),
          nextToken: v.pipe(
            v.string(),
            v.description(
              ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
            ),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/tags/#arn',
    sValidator(
      'query',
      v.object({
        arn: v.pipe(
          v.string(),
          v.description(
            'The Amazon Resource Name (ARN) of the Elasticsearch domain. See <a href="http://docs.aws.amazon.com/IAM/latest/UserGuide/index.html?Using_Identifiers.html" target="_blank">Identifiers for IAM Entities</a> in <i>Using AWS Identity and Access Management</i> for more information.',
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/es/domain/:DomainName/listVpcEndpointAccess',
    sValidator(
      'param',
      v.object({
        DomainName: v.pipe(
          v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
          v.description(
            'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          ),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          nextToken: v.pipe(
            v.string(),
            v.description(
              ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/es/domain/:DomainName/vpcEndpoints',
    sValidator(
      'param',
      v.object({
        DomainName: v.pipe(
          v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
          v.description(
            'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          ),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          nextToken: v.pipe(
            v.string(),
            v.description(
              ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/es/purchaseReservedInstanceOffering',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        ReservedElasticsearchInstanceOfferingId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/\p{XDigit}{8}-\p{XDigit}{4}-\p{XDigit}{4}-\p{XDigit}{4}-\p{XDigit}{12}/u),
          ),
          v.description('The ID of the reserved Elasticsearch instance offering to purchase.'),
        ),
        ReservationName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(64)),
          v.description('A customer-specified identifier to track this reservation.'),
        ),
        InstanceCount: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description('Specifies the number of EC2 instances in the Elasticsearch domain.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2015-01-01/es/ccs/inboundConnection/:ConnectionId/reject',
    sValidator('param', v.object({ ConnectionId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/tags-removal',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        ARN: v.pipe(
          v.string(),
          v.description(
            'The Amazon Resource Name (ARN) of the Elasticsearch domain. See <a href="http://docs.aws.amazon.com/IAM/latest/UserGuide/index.html?Using_Identifiers.html" target="_blank">Identifiers for IAM Entities</a> in <i>Using AWS Identity and Access Management</i> for more information.',
          ),
        ),
        TagKeys: v.pipe(
          v.array(StringSchema),
          v.description(
            'Specifies the <code>TagKey</code> list which you want to remove from the Elasticsearch domain.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/es/domain/:DomainName/revokeVpcEndpointAccess',
    sValidator(
      'param',
      v.object({
        DomainName: v.pipe(
          v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
          v.description(
            'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        Account: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]+$/)),
          v.description('The account ID to revoke access from.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/es/serviceSoftwareUpdate/start',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        DomainName: v.pipe(
          v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
          v.description(
            'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/packages/update',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        PackageID: v.pipe(v.string(), v.description('Unique identifier for the package.')),
        PackageSource: v.pipe(
          v.partial(
            v.object({
              S3BucketName: v.intersect([
                S3BucketNameSchema,
                v.pipe(v.any(), v.description('Name of the bucket containing the package.')),
              ]),
              S3Key: v.intersect([
                S3KeySchema,
                v.pipe(v.any(), v.description('Key (file name) of the package.')),
              ]),
            }),
          ),
          v.description(
            'The S3 location for importing the package specified as <code>S3BucketName</code> and <code>S3Key</code>',
          ),
        ),
        PackageDescription: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1024)),
            v.description('New description of the package.'),
          ),
        ),
        CommitMessage: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(160)),
            v.description(
              'An info message for the new version which will be shown as part of <code>GetPackageVersionHistoryResponse</code>.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/es/vpcEndpoints/update',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        VpcEndpointId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^aos-[a-zA-Z0-9]*$/),
            v.minCodePoints(5),
            v.maxCodePoints(256),
          ),
          v.description('Unique identifier of the VPC endpoint to be updated.'),
        ),
        VpcOptions: v.pipe(
          v.partial(
            v.object({
              SubnetIds: v.intersect([
                StringListSchema,
                v.pipe(v.any(), v.description('Specifies the subnets for VPC endpoint.')),
              ]),
              SecurityGroupIds: v.intersect([
                StringListSchema,
                v.pipe(v.any(), v.description('Specifies the security groups for VPC endpoint.')),
              ]),
            }),
          ),
          v.description(
            'Options to specify the subnets and security groups for VPC endpoint. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html" target="_blank"> VPC Endpoints for Amazon Elasticsearch Service Domains</a>.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/es/upgradeDomain',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        DomainName: v.pipe(
          v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
          v.description(
            'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          ),
        ),
        TargetVersion: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]{1}\.[0-9]{1,2}$|^OpenSearch_[0-9]{1,2}\.[0-9]{1,2}$/)),
          v.description('The version of Elasticsearch that you intend to upgrade the domain to.'),
        ),
        PerformCheckOnly: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              ' This flag, when set to True, indicates that an Upgrade Eligibility Check needs to be performed. This will not actually perform the Upgrade. ',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
