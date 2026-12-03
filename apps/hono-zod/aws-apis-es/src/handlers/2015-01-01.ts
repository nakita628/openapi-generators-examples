import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator('param', z.object({ ConnectionId: z.string() })),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/tags',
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
        ARN: z
          .string()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the Elasticsearch domain. See <a href="http://docs.aws.amazon.com/IAM/latest/UserGuide/index.html?Using_Identifiers.html" target="_blank">Identifiers for IAM Entities</a> in <i>Using AWS Identity and Access Management</i> for more information.',
          }),
        TagList: z.array(TagSchema).meta({ description: 'A list of <code>Tag</code> ' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/packages/associate/:PackageID/:DomainName',
    sValidator(
      'param',
      z.object({
        PackageID: z.string(),
        DomainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
      }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/es/domain/:DomainName/authorizeVpcEndpointAccess',
    sValidator(
      'param',
      z.object({
        DomainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
      }),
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
        Account: z
          .string()
          .regex(/^[0-9]+$/)
          .meta({ description: 'The account ID to grant access to.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/es/serviceSoftwareUpdate/cancel',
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
        DomainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/es/domain',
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
        DomainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
        ElasticsearchVersion: z
          .string()
          .regex(/^[0-9]{1}\.[0-9]{1,2}$|^OpenSearch_[0-9]{1,2}\.[0-9]{1,2}$/)
          .meta({
            description:
              'String of format X.Y to specify version for the Elasticsearch domain eg. "1.5" or "2.3". For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomains" target="_blank">Creating Elasticsearch Domains</a> in the <i>Amazon Elasticsearch Service Developer Guide</i>.',
          })
          .exactOptional(),
        ElasticsearchClusterConfig: z
          .object({
            InstanceType: z
              .intersection(
                ESPartitionInstanceTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The instance type for an Elasticsearch cluster. UltraWarm instance types are not supported for data instances.',
                  }),
              )
              .exactOptional(),
            InstanceCount: z
              .intersection(
                IntegerClassSchema,
                z
                  .any()
                  .meta({
                    description: 'The number of instances in the specified domain cluster.',
                  }),
              )
              .exactOptional(),
            DedicatedMasterEnabled: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A boolean value to indicate whether a dedicated master node is enabled. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-managedomains.html#es-managedomains-dedicatedmasternodes" target="_blank">About Dedicated Master Nodes</a> for more information.',
                  }),
              )
              .exactOptional(),
            ZoneAwarenessEnabled: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A boolean value to indicate whether zone awareness is enabled. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-managedomains.html#es-managedomains-zoneawareness" target="_blank">About Zone Awareness</a> for more information.',
                  }),
              )
              .exactOptional(),
            ZoneAwarenessConfig: z
              .intersection(
                ZoneAwarenessConfigSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies the zone awareness configuration for a domain when zone awareness is enabled.',
                  }),
              )
              .exactOptional(),
            DedicatedMasterType: z
              .intersection(
                ESPartitionInstanceTypeSchema,
                z.any().meta({ description: 'The instance type for a dedicated master node.' }),
              )
              .exactOptional(),
            DedicatedMasterCount: z
              .intersection(
                IntegerClassSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Total number of dedicated master nodes, active and on standby, for the cluster.',
                  }),
              )
              .exactOptional(),
            WarmEnabled: z
              .intersection(
                BooleanSchema,
                z.any().meta({ description: 'True to enable warm storage.' }),
              )
              .exactOptional(),
            WarmType: z
              .intersection(
                ESWarmPartitionInstanceTypeSchema,
                z
                  .any()
                  .meta({
                    description: "The instance type for the Elasticsearch cluster's warm nodes.",
                  }),
              )
              .exactOptional(),
            WarmCount: z
              .intersection(
                IntegerClassSchema,
                z.any().meta({ description: 'The number of warm nodes in the cluster.' }),
              )
              .exactOptional(),
            ColdStorageOptions: z
              .intersection(
                ColdStorageOptionsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies the <code>ColdStorageOptions</code> config for Elasticsearch Domain',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies the configuration for the domain cluster, such as the type and number of instances.',
          })
          .exactOptional(),
        EBSOptions: z
          .object({
            EBSEnabled: z
              .intersection(
                BooleanSchema,
                z.any().meta({ description: 'Specifies whether EBS-based storage is enabled.' }),
              )
              .exactOptional(),
            VolumeType: z
              .intersection(
                VolumeTypeSchema,
                z.any().meta({ description: ' Specifies the volume type for EBS-based storage.' }),
              )
              .exactOptional(),
            VolumeSize: z
              .intersection(
                IntegerClassSchema,
                z.any().meta({ description: ' Integer to specify the size of an EBS volume.' }),
              )
              .exactOptional(),
            Iops: z
              .intersection(
                IntegerClassSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies the IOPS for Provisioned IOPS And GP3 EBS volume (SSD).',
                  }),
              )
              .exactOptional(),
            Throughput: z
              .intersection(
                IntegerClassSchema,
                z.any().meta({ description: 'Specifies the Throughput for GP3 EBS volume (SSD).' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Options to enable, disable, and specify the properties of EBS storage volumes. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-ebs" target="_blank"> Configuring EBS-based Storage</a>.',
          })
          .exactOptional(),
        AccessPolicies: z
          .string()
          .meta({
            description:
              'Access policy rules for an Elasticsearch domain service endpoints. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-access-policies" target="_blank">Configuring Access Policies</a> in the <i>Amazon Elasticsearch Service Developer Guide</i>. The maximum size of a policy document is 100 KB.',
          })
          .exactOptional(),
        SnapshotOptions: z
          .object({
            AutomatedSnapshotStartHour: z
              .intersection(
                IntegerClassSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies the time, in UTC format, when the service takes a daily automated snapshot of the specified Elasticsearch domain. Default value is <code>0</code> hours.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies the time, in UTC format, when the service takes a daily automated snapshot of the specified Elasticsearch domain. Default value is <code>0</code> hours.',
          })
          .exactOptional(),
        VPCOptions: z
          .object({
            SubnetIds: z
              .intersection(
                StringListSchema,
                z.any().meta({ description: 'Specifies the subnets for VPC endpoint.' }),
              )
              .exactOptional(),
            SecurityGroupIds: z
              .intersection(
                StringListSchema,
                z.any().meta({ description: 'Specifies the security groups for VPC endpoint.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Options to specify the subnets and security groups for VPC endpoint. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html" target="_blank"> VPC Endpoints for Amazon Elasticsearch Service Domains</a>.',
          })
          .exactOptional(),
        CognitoOptions: z
          .object({
            Enabled: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies the option to enable Cognito for Kibana authentication.',
                  }),
              )
              .exactOptional(),
            UserPoolId: z
              .intersection(
                UserPoolIdSchema,
                z
                  .any()
                  .meta({
                    description: 'Specifies the Cognito user pool ID for Kibana authentication.',
                  }),
              )
              .exactOptional(),
            IdentityPoolId: z
              .intersection(
                IdentityPoolIdSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies the Cognito identity pool ID for Kibana authentication.',
                  }),
              )
              .exactOptional(),
            RoleArn: z
              .intersection(
                RoleArnSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies the role ARN that provides Elasticsearch permissions for accessing Cognito resources.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Options to specify the Cognito user and identity pools for Kibana authentication. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-cognito-auth.html" target="_blank">Amazon Cognito Authentication for Kibana</a>.',
          })
          .exactOptional(),
        EncryptionAtRestOptions: z
          .object({
            Enabled: z
              .intersection(
                BooleanSchema,
                z.any().meta({ description: 'Specifies the option to enable Encryption At Rest.' }),
              )
              .exactOptional(),
            KmsKeyId: z
              .intersection(
                KmsKeyIdSchema,
                z
                  .any()
                  .meta({
                    description: ' Specifies the KMS Key ID for Encryption At Rest options.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Specifies the Encryption At Rest Options.' })
          .exactOptional(),
        NodeToNodeEncryptionOptions: z
          .object({
            Enabled: z
              .intersection(
                BooleanSchema,
                z.any().meta({ description: 'Specify true to enable node-to-node encryption.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Specifies the node-to-node encryption options.' })
          .exactOptional(),
        AdvancedOptions: z
          .record(z.string(), StringSchema)
          .meta({
            description:
              '<p> Exposes select native Elasticsearch configuration values from <code>elasticsearch.yml</code>. Currently, the following advanced options are available:</p> <ul> <li>Option to allow references to indices in an HTTP request body. Must be <code>false</code> when configuring access to individual sub-resources. By default, the value is <code>true</code>. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options" target="_blank">Configuration Advanced Options</a> for more information.</li> <li>Option to specify the percentage of heap space that is allocated to field data. By default, this setting is unbounded.</li> </ul> <p>For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options">Configuring Advanced Options</a>.</p>',
          })
          .exactOptional(),
        LogPublishingOptions: z
          .record(z.string(), LogPublishingOptionSchema)
          .meta({
            description:
              'Map of <code>LogType</code> and <code>LogPublishingOption</code>, each containing options to publish a given type of Elasticsearch log.',
          })
          .exactOptional(),
        DomainEndpointOptions: z
          .object({
            EnforceHTTPS: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specify if only HTTPS endpoint should be enabled for the Elasticsearch domain.',
                  }),
              )
              .exactOptional(),
            TLSSecurityPolicy: z
              .intersection(
                TLSSecurityPolicySchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specify the TLS security policy that needs to be applied to the HTTPS endpoint of Elasticsearch domain. <br/> It can be one of the following values: <ul> <li><b>Policy-Min-TLS-1-0-2019-07: </b> TLS security policy which supports TLSv1.0 and higher.</li> <li><b>Policy-Min-TLS-1-2-2019-07: </b> TLS security policy which supports only TLSv1.2</li> </ul> ',
                  }),
              )
              .exactOptional(),
            CustomEndpointEnabled: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specify if custom endpoint should be enabled for the Elasticsearch domain.',
                  }),
              )
              .exactOptional(),
            CustomEndpoint: z
              .intersection(
                DomainNameFqdnSchema,
                z
                  .any()
                  .meta({
                    description: 'Specify the fully qualified domain for your custom endpoint.',
                  }),
              )
              .exactOptional(),
            CustomEndpointCertificateArn: z
              .intersection(
                ARNSchema,
                z
                  .any()
                  .meta({ description: 'Specify ACM certificate ARN for your custom endpoint.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Options to configure endpoint for the Elasticsearch domain.' })
          .exactOptional(),
        AdvancedSecurityOptions: z
          .object({
            Enabled: z
              .intersection(
                BooleanSchema,
                z.any().meta({ description: 'True if advanced security is enabled.' }),
              )
              .exactOptional(),
            InternalUserDatabaseEnabled: z
              .intersection(
                BooleanSchema,
                z.any().meta({ description: 'True if the internal user database is enabled.' }),
              )
              .exactOptional(),
            MasterUserOptions: z
              .intersection(
                MasterUserOptionsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Credentials for the master user: username and password, ARN, or both.',
                  }),
              )
              .exactOptional(),
            SAMLOptions: z
              .intersection(
                SAMLOptionsInputSchema,
                z
                  .any()
                  .meta({
                    description: 'Specifies the SAML application configuration for the domain.',
                  }),
              )
              .exactOptional(),
            AnonymousAuthEnabled: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'True if Anonymous auth is enabled. Anonymous auth can be enabled only when AdvancedSecurity is enabled on existing domains.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies the advanced security configuration: whether advanced security is enabled, whether the internal database option is enabled, master username and password (if internal database is enabled), and master user ARN (if IAM is enabled).',
          })
          .exactOptional(),
        AutoTuneOptions: z
          .object({
            DesiredState: z
              .intersection(
                AutoTuneDesiredStateSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies the Auto-Tune desired state. Valid values are ENABLED, DISABLED. ',
                  }),
              )
              .exactOptional(),
            MaintenanceSchedules: z
              .intersection(
                AutoTuneMaintenanceScheduleListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies list of maitenance schedules. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies the Auto-Tune options: the Auto-Tune desired state for the domain and list of maintenance schedules.',
          })
          .exactOptional(),
        TagList: z
          .array(TagSchema)
          .meta({ description: 'A list of <code>Tag</code> ' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/es/ccs/outboundConnection',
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
        SourceDomainInfo: z
          .object({
            OwnerId: OwnerIdSchema.exactOptional(),
            DomainName: DomainNameSchema.exactOptional(),
            Region: RegionSchema.exactOptional(),
          })
          .meta({
            description:
              'Specifies the <code><a>DomainInformation</a></code> for the source Elasticsearch domain.',
          }),
        DestinationDomainInfo: z
          .object({
            OwnerId: OwnerIdSchema.exactOptional(),
            DomainName: DomainNameSchema.exactOptional(),
            Region: RegionSchema.exactOptional(),
          })
          .meta({
            description:
              'Specifies the <code><a>DomainInformation</a></code> for the destination Elasticsearch domain.',
          }),
        ConnectionAlias: z
          .string()
          .max(20)
          .meta({
            description:
              'Specifies the connection alias that will be used by the customer for this connection.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/packages',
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
        PackageName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({ description: 'Unique identifier for the package.' }),
        PackageType: z
          .literal('TXT-DICTIONARY')
          .meta({ description: 'Type of package. Currently supports only TXT-DICTIONARY.' }),
        PackageDescription: z
          .string()
          .max(1024)
          .meta({ description: 'Description of the package.' })
          .exactOptional(),
        PackageSource: z
          .object({
            S3BucketName: z
              .intersection(
                S3BucketNameSchema,
                z.any().meta({ description: 'Name of the bucket containing the package.' }),
              )
              .exactOptional(),
            S3Key: z
              .intersection(
                S3KeySchema,
                z.any().meta({ description: 'Key (file name) of the package.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The S3 location for importing the package specified as <code>S3BucketName</code> and <code>S3Key</code>',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/es/vpcEndpoints',
    sValidator(
      'query',
      z.object({
        nextToken: z
          .string()
          .meta({
            description:
              ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
          })
          .exactOptional(),
      }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/es/vpcEndpoints',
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
        DomainArn: z
          .string()
          .regex(/arn:aws[a-z\-]*:[a-z]+:[a-z0-9\-]+:[0-9]+:domain\/[a-z0-9\-]+/)
          .min(1)
          .max(512)
          .meta({
            description: 'The Amazon Resource Name (ARN) of the domain to grant access to.',
          }),
        VpcOptions: z
          .object({
            SubnetIds: z
              .intersection(
                StringListSchema,
                z.any().meta({ description: 'Specifies the subnets for VPC endpoint.' }),
              )
              .exactOptional(),
            SecurityGroupIds: z
              .intersection(
                StringListSchema,
                z.any().meta({ description: 'Specifies the security groups for VPC endpoint.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Options to specify the subnets and security groups for VPC endpoint. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html" target="_blank"> VPC Endpoints for Amazon Elasticsearch Service Domains</a>.',
          }),
        ClientToken: z
          .string()
          .min(1)
          .max(64)
          .meta({
            description: 'Unique, case-sensitive identifier to ensure idempotency of the request.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/es/domain/:DomainName',
    sValidator(
      'param',
      z.object({
        DomainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
      }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2015-01-01/es/domain/:DomainName',
    sValidator(
      'param',
      z.object({
        DomainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
      }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2015-01-01/es/role',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2015-01-01/es/ccs/inboundConnection/:ConnectionId',
    sValidator('param', z.object({ ConnectionId: z.string() })),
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2015-01-01/es/ccs/outboundConnection/:ConnectionId',
    sValidator('param', z.object({ ConnectionId: z.string() })),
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2015-01-01/packages/:PackageID',
    sValidator('param', z.object({ PackageID: z.string() })),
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2015-01-01/es/vpcEndpoints/:VpcEndpointId',
    sValidator(
      'param',
      z.object({
        VpcEndpointId: z
          .string()
          .regex(/^aos-[a-zA-Z0-9]*$/)
          .min(5)
          .max(256),
      }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/es/domain/:DomainName/autoTunes',
    sValidator(
      'param',
      z.object({
        DomainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
      }),
    ),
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
        MaxResults: z
          .int()
          .max(100)
          .meta({ description: ' Set this value to limit the number of results returned. ' })
          .exactOptional(),
        NextToken: z
          .string()
          .meta({
            description:
              ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/es/domain/:DomainName/progress',
    sValidator(
      'param',
      z.object({
        DomainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        changeid: z
          .string()
          .regex(/\p{XDigit}{8}-\p{XDigit}{4}-\p{XDigit}{4}-\p{XDigit}{4}-\p{XDigit}{12}/u)
          .exactOptional(),
      }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/es/domain/:DomainName/config',
    sValidator(
      'param',
      z.object({
        DomainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
      }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/es/domain/:DomainName/config',
    sValidator(
      'param',
      z.object({
        DomainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
      }),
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
        ElasticsearchClusterConfig: z
          .object({
            InstanceType: z
              .intersection(
                ESPartitionInstanceTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The instance type for an Elasticsearch cluster. UltraWarm instance types are not supported for data instances.',
                  }),
              )
              .exactOptional(),
            InstanceCount: z
              .intersection(
                IntegerClassSchema,
                z
                  .any()
                  .meta({
                    description: 'The number of instances in the specified domain cluster.',
                  }),
              )
              .exactOptional(),
            DedicatedMasterEnabled: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A boolean value to indicate whether a dedicated master node is enabled. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-managedomains.html#es-managedomains-dedicatedmasternodes" target="_blank">About Dedicated Master Nodes</a> for more information.',
                  }),
              )
              .exactOptional(),
            ZoneAwarenessEnabled: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A boolean value to indicate whether zone awareness is enabled. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-managedomains.html#es-managedomains-zoneawareness" target="_blank">About Zone Awareness</a> for more information.',
                  }),
              )
              .exactOptional(),
            ZoneAwarenessConfig: z
              .intersection(
                ZoneAwarenessConfigSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies the zone awareness configuration for a domain when zone awareness is enabled.',
                  }),
              )
              .exactOptional(),
            DedicatedMasterType: z
              .intersection(
                ESPartitionInstanceTypeSchema,
                z.any().meta({ description: 'The instance type for a dedicated master node.' }),
              )
              .exactOptional(),
            DedicatedMasterCount: z
              .intersection(
                IntegerClassSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Total number of dedicated master nodes, active and on standby, for the cluster.',
                  }),
              )
              .exactOptional(),
            WarmEnabled: z
              .intersection(
                BooleanSchema,
                z.any().meta({ description: 'True to enable warm storage.' }),
              )
              .exactOptional(),
            WarmType: z
              .intersection(
                ESWarmPartitionInstanceTypeSchema,
                z
                  .any()
                  .meta({
                    description: "The instance type for the Elasticsearch cluster's warm nodes.",
                  }),
              )
              .exactOptional(),
            WarmCount: z
              .intersection(
                IntegerClassSchema,
                z.any().meta({ description: 'The number of warm nodes in the cluster.' }),
              )
              .exactOptional(),
            ColdStorageOptions: z
              .intersection(
                ColdStorageOptionsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies the <code>ColdStorageOptions</code> config for Elasticsearch Domain',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies the configuration for the domain cluster, such as the type and number of instances.',
          })
          .exactOptional(),
        EBSOptions: z
          .object({
            EBSEnabled: z
              .intersection(
                BooleanSchema,
                z.any().meta({ description: 'Specifies whether EBS-based storage is enabled.' }),
              )
              .exactOptional(),
            VolumeType: z
              .intersection(
                VolumeTypeSchema,
                z.any().meta({ description: ' Specifies the volume type for EBS-based storage.' }),
              )
              .exactOptional(),
            VolumeSize: z
              .intersection(
                IntegerClassSchema,
                z.any().meta({ description: ' Integer to specify the size of an EBS volume.' }),
              )
              .exactOptional(),
            Iops: z
              .intersection(
                IntegerClassSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies the IOPS for Provisioned IOPS And GP3 EBS volume (SSD).',
                  }),
              )
              .exactOptional(),
            Throughput: z
              .intersection(
                IntegerClassSchema,
                z.any().meta({ description: 'Specifies the Throughput for GP3 EBS volume (SSD).' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Options to enable, disable, and specify the properties of EBS storage volumes. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-ebs" target="_blank"> Configuring EBS-based Storage</a>.',
          })
          .exactOptional(),
        SnapshotOptions: z
          .object({
            AutomatedSnapshotStartHour: z
              .intersection(
                IntegerClassSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies the time, in UTC format, when the service takes a daily automated snapshot of the specified Elasticsearch domain. Default value is <code>0</code> hours.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies the time, in UTC format, when the service takes a daily automated snapshot of the specified Elasticsearch domain. Default value is <code>0</code> hours.',
          })
          .exactOptional(),
        VPCOptions: z
          .object({
            SubnetIds: z
              .intersection(
                StringListSchema,
                z.any().meta({ description: 'Specifies the subnets for VPC endpoint.' }),
              )
              .exactOptional(),
            SecurityGroupIds: z
              .intersection(
                StringListSchema,
                z.any().meta({ description: 'Specifies the security groups for VPC endpoint.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Options to specify the subnets and security groups for VPC endpoint. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html" target="_blank"> VPC Endpoints for Amazon Elasticsearch Service Domains</a>.',
          })
          .exactOptional(),
        CognitoOptions: z
          .object({
            Enabled: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies the option to enable Cognito for Kibana authentication.',
                  }),
              )
              .exactOptional(),
            UserPoolId: z
              .intersection(
                UserPoolIdSchema,
                z
                  .any()
                  .meta({
                    description: 'Specifies the Cognito user pool ID for Kibana authentication.',
                  }),
              )
              .exactOptional(),
            IdentityPoolId: z
              .intersection(
                IdentityPoolIdSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies the Cognito identity pool ID for Kibana authentication.',
                  }),
              )
              .exactOptional(),
            RoleArn: z
              .intersection(
                RoleArnSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies the role ARN that provides Elasticsearch permissions for accessing Cognito resources.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Options to specify the Cognito user and identity pools for Kibana authentication. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-cognito-auth.html" target="_blank">Amazon Cognito Authentication for Kibana</a>.',
          })
          .exactOptional(),
        AdvancedOptions: z
          .record(z.string(), StringSchema)
          .meta({
            description:
              '<p> Exposes select native Elasticsearch configuration values from <code>elasticsearch.yml</code>. Currently, the following advanced options are available:</p> <ul> <li>Option to allow references to indices in an HTTP request body. Must be <code>false</code> when configuring access to individual sub-resources. By default, the value is <code>true</code>. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options" target="_blank">Configuration Advanced Options</a> for more information.</li> <li>Option to specify the percentage of heap space that is allocated to field data. By default, this setting is unbounded.</li> </ul> <p>For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options">Configuring Advanced Options</a>.</p>',
          })
          .exactOptional(),
        AccessPolicies: z
          .string()
          .meta({
            description:
              'Access policy rules for an Elasticsearch domain service endpoints. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-access-policies" target="_blank">Configuring Access Policies</a> in the <i>Amazon Elasticsearch Service Developer Guide</i>. The maximum size of a policy document is 100 KB.',
          })
          .exactOptional(),
        LogPublishingOptions: z
          .record(z.string(), LogPublishingOptionSchema)
          .meta({
            description:
              'Map of <code>LogType</code> and <code>LogPublishingOption</code>, each containing options to publish a given type of Elasticsearch log.',
          })
          .exactOptional(),
        DomainEndpointOptions: z
          .object({
            EnforceHTTPS: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specify if only HTTPS endpoint should be enabled for the Elasticsearch domain.',
                  }),
              )
              .exactOptional(),
            TLSSecurityPolicy: z
              .intersection(
                TLSSecurityPolicySchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specify the TLS security policy that needs to be applied to the HTTPS endpoint of Elasticsearch domain. <br/> It can be one of the following values: <ul> <li><b>Policy-Min-TLS-1-0-2019-07: </b> TLS security policy which supports TLSv1.0 and higher.</li> <li><b>Policy-Min-TLS-1-2-2019-07: </b> TLS security policy which supports only TLSv1.2</li> </ul> ',
                  }),
              )
              .exactOptional(),
            CustomEndpointEnabled: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specify if custom endpoint should be enabled for the Elasticsearch domain.',
                  }),
              )
              .exactOptional(),
            CustomEndpoint: z
              .intersection(
                DomainNameFqdnSchema,
                z
                  .any()
                  .meta({
                    description: 'Specify the fully qualified domain for your custom endpoint.',
                  }),
              )
              .exactOptional(),
            CustomEndpointCertificateArn: z
              .intersection(
                ARNSchema,
                z
                  .any()
                  .meta({ description: 'Specify ACM certificate ARN for your custom endpoint.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Options to configure endpoint for the Elasticsearch domain.' })
          .exactOptional(),
        AdvancedSecurityOptions: z
          .object({
            Enabled: z
              .intersection(
                BooleanSchema,
                z.any().meta({ description: 'True if advanced security is enabled.' }),
              )
              .exactOptional(),
            InternalUserDatabaseEnabled: z
              .intersection(
                BooleanSchema,
                z.any().meta({ description: 'True if the internal user database is enabled.' }),
              )
              .exactOptional(),
            MasterUserOptions: z
              .intersection(
                MasterUserOptionsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Credentials for the master user: username and password, ARN, or both.',
                  }),
              )
              .exactOptional(),
            SAMLOptions: z
              .intersection(
                SAMLOptionsInputSchema,
                z
                  .any()
                  .meta({
                    description: 'Specifies the SAML application configuration for the domain.',
                  }),
              )
              .exactOptional(),
            AnonymousAuthEnabled: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'True if Anonymous auth is enabled. Anonymous auth can be enabled only when AdvancedSecurity is enabled on existing domains.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies the advanced security configuration: whether advanced security is enabled, whether the internal database option is enabled, master username and password (if internal database is enabled), and master user ARN (if IAM is enabled).',
          })
          .exactOptional(),
        NodeToNodeEncryptionOptions: z
          .object({
            Enabled: z
              .intersection(
                BooleanSchema,
                z.any().meta({ description: 'Specify true to enable node-to-node encryption.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Specifies the node-to-node encryption options.' })
          .exactOptional(),
        EncryptionAtRestOptions: z
          .object({
            Enabled: z
              .intersection(
                BooleanSchema,
                z.any().meta({ description: 'Specifies the option to enable Encryption At Rest.' }),
              )
              .exactOptional(),
            KmsKeyId: z
              .intersection(
                KmsKeyIdSchema,
                z
                  .any()
                  .meta({
                    description: ' Specifies the KMS Key ID for Encryption At Rest options.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Specifies the Encryption At Rest Options.' })
          .exactOptional(),
        AutoTuneOptions: z
          .object({
            DesiredState: z
              .intersection(
                AutoTuneDesiredStateSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies the Auto-Tune desired state. Valid values are ENABLED, DISABLED. ',
                  }),
              )
              .exactOptional(),
            RollbackOnDisable: z
              .intersection(
                RollbackOnDisableSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies the rollback state while disabling Auto-Tune for the domain. Valid values are NO_ROLLBACK, DEFAULT_ROLLBACK. ',
                  }),
              )
              .exactOptional(),
            MaintenanceSchedules: z
              .intersection(
                AutoTuneMaintenanceScheduleListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies list of maitenance schedules. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies the Auto-Tune options: the Auto-Tune desired state for the domain, rollback state when disabling Auto-Tune options and list of maintenance schedules.',
          })
          .exactOptional(),
        DryRun: z
          .boolean()
          .meta({
            description:
              ' This flag, when set to True, specifies whether the <code>UpdateElasticsearchDomain</code> request should return the results of validation checks without actually applying the change. This flag, when set to True, specifies the deployment mechanism through which the update shall be applied on the domain. This will not actually perform the Update. ',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/es/domain-info',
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
        DomainNames: z
          .array(DomainNameSchema)
          .meta({ description: 'A list of Elasticsearch domain names.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/es/instanceTypeLimits/:ElasticsearchVersion/:InstanceType',
    sValidator(
      'param',
      z.object({
        InstanceType: z.enum([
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
        ElasticsearchVersion: z
          .string()
          .regex(/^[0-9]{1}\.[0-9]{1,2}$|^OpenSearch_[0-9]{1,2}\.[0-9]{1,2}$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        domainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          })
          .exactOptional(),
      }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/es/ccs/inboundConnection/search',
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
          .array(FilterSchema)
          .meta({
            description:
              ' A list of filters used to match properties for inbound cross-cluster search connection. Available <code><a>Filter</a></code> names for this operation are: <ul> <li>cross-cluster-search-connection-id</li> <li>source-domain-info.domain-name</li> <li>source-domain-info.owner-id</li> <li>source-domain-info.region</li> <li>destination-domain-info.domain-name</li> </ul> ',
          })
          .exactOptional(),
        MaxResults: z
          .int()
          .max(100)
          .meta({ description: ' Set this value to limit the number of results returned. ' })
          .exactOptional(),
        NextToken: z
          .string()
          .meta({
            description:
              ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/es/ccs/outboundConnection/search',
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
          .array(FilterSchema)
          .meta({
            description:
              ' A list of filters used to match properties for outbound cross-cluster search connection. Available <code><a>Filter</a></code> names for this operation are: <ul> <li>cross-cluster-search-connection-id</li> <li>destination-domain-info.domain-name</li> <li>destination-domain-info.owner-id</li> <li>destination-domain-info.region</li> <li>source-domain-info.domain-name</li> </ul> ',
          })
          .exactOptional(),
        MaxResults: z
          .int()
          .max(100)
          .meta({ description: ' Set this value to limit the number of results returned. ' })
          .exactOptional(),
        NextToken: z
          .string()
          .meta({
            description:
              ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/packages/describe',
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
          .array(DescribePackagesFilterSchema)
          .meta({
            description:
              'A list of <code>DescribePackagesFilter</code> to filter the packages included in a <code>DescribePackages</code> response.',
          })
          .exactOptional(),
        MaxResults: z
          .int()
          .max(100)
          .meta({ description: ' Set this value to limit the number of results returned. ' })
          .exactOptional(),
        NextToken: z
          .string()
          .meta({
            description:
              ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/es/reservedInstanceOfferings',
    sValidator(
      'query',
      z.object({
        offeringId: z
          .string()
          .regex(/\p{XDigit}{8}-\p{XDigit}{4}-\p{XDigit}{4}-\p{XDigit}{4}-\p{XDigit}{12}/u)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .meta({ description: ' Set this value to limit the number of results returned. ' })
          .exactOptional(),
        nextToken: z
          .string()
          .meta({
            description:
              ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
          })
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/es/reservedInstances',
    sValidator(
      'query',
      z.object({
        reservationId: z
          .string()
          .regex(/\p{XDigit}{8}-\p{XDigit}{4}-\p{XDigit}{4}-\p{XDigit}{4}-\p{XDigit}{12}/u)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .meta({ description: ' Set this value to limit the number of results returned. ' })
          .exactOptional(),
        nextToken: z
          .string()
          .meta({
            description:
              ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
          })
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/es/vpcEndpoints/describe',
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
        VpcEndpointIds: z
          .array(VpcEndpointIdSchema)
          .meta({
            description: 'The unique identifiers of the endpoints to get information about.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/packages/dissociate/:PackageID/:DomainName',
    sValidator(
      'param',
      z.object({
        PackageID: z.string(),
        DomainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
      }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/es/compatibleVersions',
    sValidator(
      'query',
      z.object({
        domainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          })
          .exactOptional(),
      }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/packages/:PackageID/history',
    sValidator('param', z.object({ PackageID: z.string() })),
    sValidator(
      'query',
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .meta({ description: ' Set this value to limit the number of results returned. ' })
          .exactOptional(),
        nextToken: z
          .string()
          .meta({
            description:
              ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
          })
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/es/upgradeDomain/:DomainName/history',
    sValidator(
      'param',
      z.object({
        DomainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .meta({ description: ' Set this value to limit the number of results returned. ' })
          .exactOptional(),
        nextToken: z
          .string()
          .meta({
            description:
              ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
          })
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/es/upgradeDomain/:DomainName/status',
    sValidator(
      'param',
      z.object({
        DomainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
      }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/domain',
    sValidator(
      'query',
      z.object({ engineType: z.enum(['OpenSearch', 'Elasticsearch']).exactOptional() }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/packages/:PackageID/domains',
    sValidator('param', z.object({ PackageID: z.string() })),
    sValidator(
      'query',
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .meta({ description: ' Set this value to limit the number of results returned. ' })
          .exactOptional(),
        nextToken: z
          .string()
          .meta({
            description:
              ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
          })
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/es/instanceTypes/:ElasticsearchVersion',
    sValidator(
      'param',
      z.object({
        ElasticsearchVersion: z
          .string()
          .regex(/^[0-9]{1}\.[0-9]{1,2}$|^OpenSearch_[0-9]{1,2}\.[0-9]{1,2}$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        domainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          })
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .meta({ description: ' Set this value to limit the number of results returned. ' })
          .exactOptional(),
        nextToken: z
          .string()
          .meta({
            description:
              ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
          })
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/es/versions',
    sValidator(
      'query',
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .meta({ description: ' Set this value to limit the number of results returned. ' })
          .exactOptional(),
        nextToken: z
          .string()
          .meta({
            description:
              ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
          })
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/domain/:DomainName/packages',
    sValidator(
      'param',
      z.object({
        DomainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .meta({ description: ' Set this value to limit the number of results returned. ' })
          .exactOptional(),
        nextToken: z
          .string()
          .meta({
            description:
              ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
          })
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/tags/#arn',
    sValidator(
      'query',
      z.object({
        arn: z
          .string()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the Elasticsearch domain. See <a href="http://docs.aws.amazon.com/IAM/latest/UserGuide/index.html?Using_Identifiers.html" target="_blank">Identifiers for IAM Entities</a> in <i>Using AWS Identity and Access Management</i> for more information.',
          }),
      }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/es/domain/:DomainName/listVpcEndpointAccess',
    sValidator(
      'param',
      z.object({
        DomainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        nextToken: z
          .string()
          .meta({
            description:
              ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
          })
          .exactOptional(),
      }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/es/domain/:DomainName/vpcEndpoints',
    sValidator(
      'param',
      z.object({
        DomainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        nextToken: z
          .string()
          .meta({
            description:
              ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
          })
          .exactOptional(),
      }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/es/purchaseReservedInstanceOffering',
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
        ReservedElasticsearchInstanceOfferingId: z
          .string()
          .regex(/\p{XDigit}{8}-\p{XDigit}{4}-\p{XDigit}{4}-\p{XDigit}{4}-\p{XDigit}{12}/u)
          .meta({
            description: 'The ID of the reserved Elasticsearch instance offering to purchase.',
          }),
        ReservationName: z
          .string()
          .min(5)
          .max(64)
          .meta({ description: 'A customer-specified identifier to track this reservation.' }),
        InstanceCount: z
          .int()
          .min(1)
          .meta({
            description: 'Specifies the number of EC2 instances in the Elasticsearch domain.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2015-01-01/es/ccs/inboundConnection/:ConnectionId/reject',
    sValidator('param', z.object({ ConnectionId: z.string() })),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/tags-removal',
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
        ARN: z
          .string()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the Elasticsearch domain. See <a href="http://docs.aws.amazon.com/IAM/latest/UserGuide/index.html?Using_Identifiers.html" target="_blank">Identifiers for IAM Entities</a> in <i>Using AWS Identity and Access Management</i> for more information.',
          }),
        TagKeys: z
          .array(StringSchema)
          .meta({
            description:
              'Specifies the <code>TagKey</code> list which you want to remove from the Elasticsearch domain.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/es/domain/:DomainName/revokeVpcEndpointAccess',
    sValidator(
      'param',
      z.object({
        DomainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
      }),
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
        Account: z
          .string()
          .regex(/^[0-9]+$/)
          .meta({ description: 'The account ID to revoke access from.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/es/serviceSoftwareUpdate/start',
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
        DomainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/packages/update',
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
        PackageID: z.string().meta({ description: 'Unique identifier for the package.' }),
        PackageSource: z
          .object({
            S3BucketName: z
              .intersection(
                S3BucketNameSchema,
                z.any().meta({ description: 'Name of the bucket containing the package.' }),
              )
              .exactOptional(),
            S3Key: z
              .intersection(
                S3KeySchema,
                z.any().meta({ description: 'Key (file name) of the package.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The S3 location for importing the package specified as <code>S3BucketName</code> and <code>S3Key</code>',
          }),
        PackageDescription: z
          .string()
          .max(1024)
          .meta({ description: 'New description of the package.' })
          .exactOptional(),
        CommitMessage: z
          .string()
          .max(160)
          .meta({
            description:
              'An info message for the new version which will be shown as part of <code>GetPackageVersionHistoryResponse</code>.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/es/vpcEndpoints/update',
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
        VpcEndpointId: z
          .string()
          .regex(/^aos-[a-zA-Z0-9]*$/)
          .min(5)
          .max(256)
          .meta({ description: 'Unique identifier of the VPC endpoint to be updated.' }),
        VpcOptions: z
          .object({
            SubnetIds: z
              .intersection(
                StringListSchema,
                z.any().meta({ description: 'Specifies the subnets for VPC endpoint.' }),
              )
              .exactOptional(),
            SecurityGroupIds: z
              .intersection(
                StringListSchema,
                z.any().meta({ description: 'Specifies the security groups for VPC endpoint.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Options to specify the subnets and security groups for VPC endpoint. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html" target="_blank"> VPC Endpoints for Amazon Elasticsearch Service Domains</a>.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/es/upgradeDomain',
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
        DomainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
        TargetVersion: z
          .string()
          .regex(/^[0-9]{1}\.[0-9]{1,2}$|^OpenSearch_[0-9]{1,2}\.[0-9]{1,2}$/)
          .meta({
            description: 'The version of Elasticsearch that you intend to upgrade the domain to.',
          }),
        PerformCheckOnly: z
          .boolean()
          .meta({
            description:
              ' This flag, when set to True, indicates that an Upgrade Eligibility Check needs to be performed. This will not actually perform the Upgrade. ',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
