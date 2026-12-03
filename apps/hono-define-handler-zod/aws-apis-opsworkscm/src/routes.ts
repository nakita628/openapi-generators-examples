import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const NodeAssociationStatusTokenSchema = z
  .string()
  .regex(/\(\?s\).*/)
  .max(10000)

export type NodeAssociationStatusToken = z.infer<typeof NodeAssociationStatusTokenSchema>

export const AssociateNodeResponseSchema = z.object({
  NodeAssociationStatusToken: z
    .intersection(
      NodeAssociationStatusTokenSchema,
      z
        .any()
        .meta({
          description:
            'Contains a token which can be passed to the <code>DescribeNodeAssociationStatus</code> API call to get the status of the association request. ',
        }),
    )
    .exactOptional(),
})

export type AssociateNodeResponse = z.infer<typeof AssociateNodeResponseSchema>

export const ServerNameSchema = z
  .string()
  .regex(/[a-zA-Z][a-zA-Z0-9\-]*/)
  .min(1)
  .max(40)

export type ServerName = z.infer<typeof ServerNameSchema>

export const NodeNameSchema = z
  .string()
  .regex(/^[\-\p{Alnum}_:.]+$/u)
  .max(10000)
  .meta({
    description:
      'The node name that is used by <code>chef-client</code> or <code>puppet-agent</code>for a new node. We recommend to use a unique FQDN as hostname. For more information, see the <a href="https://docs.aws.amazon.com/https:/docs.chef.io/nodes.html#about-node-names">Chef</a> or <a href="https://docs.aws.amazon.com/https:/docs.puppet.com/puppet/4.10/man/agent.html">Puppet</a> documentation. ',
  })

export type NodeName = z.infer<typeof NodeNameSchema>

export const EngineAttributeNameSchema = z
  .string()
  .regex(/\(\?s\).*/)
  .max(10000)

export type EngineAttributeName = z.infer<typeof EngineAttributeNameSchema>

export const EngineAttributeValueSchema = z
  .string()
  .regex(/\(\?s\).*/)
  .max(10000)

export type EngineAttributeValue = z.infer<typeof EngineAttributeValueSchema>

export const EngineAttributeSchema = z
  .object({
    Name: z
      .intersection(
        EngineAttributeNameSchema,
        z.any().meta({ description: 'The name of the engine attribute. ' }),
      )
      .exactOptional(),
    Value: z
      .intersection(
        EngineAttributeValueSchema,
        z.any().meta({ description: 'The value of the engine attribute. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A name and value pair that is specific to the engine of the server. ' })

export type EngineAttribute = z.infer<typeof EngineAttributeSchema>

export const EngineAttributesSchema = z.array(EngineAttributeSchema)

export type EngineAttributes = z.infer<typeof EngineAttributesSchema>

export const AssociateNodeRequestSchema = z.object({
  ServerName: z.intersection(
    ServerNameSchema,
    z.any().meta({ description: 'The name of the server with which to associate the node. ' }),
  ),
  NodeName: z.intersection(NodeNameSchema, z.any().meta({ description: 'The name of the node. ' })),
  EngineAttributes: z.intersection(
    EngineAttributesSchema,
    z
      .any()
      .meta({
        description:
          '<p>Engine attributes used for associating the node. </p> <p class="title"> <b>Attributes accepted in a AssociateNode request for Chef</b> </p> <ul> <li> <p> <code>CHEF_ORGANIZATION</code>: The Chef organization with which the node is associated. By default only one organization named <code>default</code> can exist. </p> </li> <li> <p> <code>CHEF_NODE_PUBLIC_KEY</code>: A PEM-formatted public key. This key is required for the <code>chef-client</code> agent to access the Chef API. </p> </li> </ul> <p class="title"> <b>Attributes accepted in a AssociateNode request for Puppet</b> </p> <ul> <li> <p> <code>PUPPET_NODE_CSR</code>: A PEM-formatted certificate-signing request (CSR) that is created by the node. </p> </li> </ul>',
      }),
  ),
})

export type AssociateNodeRequest = z.infer<typeof AssociateNodeRequestSchema>

export const InvalidStateExceptionSchema = z.any()

export type InvalidStateException = z.infer<typeof InvalidStateExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const ValidationExceptionSchema = z.any()

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const StringSchema = z
  .string()
  .regex(/\(\?s\).*/)
  .max(10000)

export type String = z.infer<typeof StringSchema>

export const BackupIdSchema = z
  .string()
  .regex(/[a-zA-Z][a-zA-Z0-9\-\.\:]*/)
  .max(79)

export type BackupId = z.infer<typeof BackupIdSchema>

export const BackupTypeSchema = z.enum(['AUTOMATED', 'MANUAL'])

export type BackupType = z.infer<typeof BackupTypeSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type Timestamp = z.infer<typeof TimestampSchema>

export const TimeWindowDefinitionSchema = z
  .string()
  .regex(/^((Mon|Tue|Wed|Thu|Fri|Sat|Sun):)?([0-1][0-9]|2[0-3]):[0-5][0-9]$/)
  .max(10000)
  .meta({
    description:
      '<p> <code>DDD:HH:MM</code> (weekly start time) or <code>HH:MM</code> (daily start time). </p> <p> Time windows always use coordinated universal time (UTC). Valid strings for day of week (<code>DDD</code>) are: <code>Mon</code>, <code>Tue</code>, <code>Wed</code>, <code>Thr</code>, <code>Fri</code>, <code>Sat</code>, or <code>Sun</code>.</p>',
  })

export type TimeWindowDefinition = z.infer<typeof TimeWindowDefinitionSchema>

export const IntegerSchema = z.int()

export type Integer = z.infer<typeof IntegerSchema>

export const StringsSchema = z.array(StringSchema)

export type Strings = z.infer<typeof StringsSchema>

export const BackupStatusSchema = z.enum(['IN_PROGRESS', 'OK', 'FAILED', 'DELETING'])

export type BackupStatus = z.infer<typeof BackupStatusSchema>

export const BackupSchema = z
  .object({
    BackupArn: z
      .intersection(StringSchema, z.any().meta({ description: 'The ARN of the backup. ' }))
      .exactOptional(),
    BackupId: z
      .intersection(
        BackupIdSchema,
        z
          .any()
          .meta({
            description:
              ' The generated ID of the backup. Example: <code>myServerName-yyyyMMddHHmmssSSS</code> ',
          }),
      )
      .exactOptional(),
    BackupType: z
      .intersection(
        BackupTypeSchema,
        z
          .any()
          .meta({
            description:
              ' The backup type. Valid values are <code>automated</code> or <code>manual</code>. ',
          }),
      )
      .exactOptional(),
    CreatedAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              ' The time stamp when the backup was created in the database. Example: <code>2016-07-29T13:38:47.520Z</code> ',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' A user-provided description for a manual backup. This field is empty for automated backups. ',
          }),
      )
      .exactOptional(),
    Engine: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' The engine type that is obtained from the server when the backup is created. ',
          }),
      )
      .exactOptional(),
    EngineModel: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' The engine model that is obtained from the server when the backup is created. ',
          }),
      )
      .exactOptional(),
    EngineVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' The engine version that is obtained from the server when the backup is created. ',
          }),
      )
      .exactOptional(),
    InstanceProfileArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' The EC2 instance profile ARN that is obtained from the server when the backup is created. Because this value is stored, you are not required to provide the InstanceProfileArn again if you restore a backup. ',
          }),
      )
      .exactOptional(),
    InstanceType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' The instance type that is obtained from the server when the backup is created. ',
          }),
      )
      .exactOptional(),
    KeyPair: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' The key pair that is obtained from the server when the backup is created. ',
          }),
      )
      .exactOptional(),
    PreferredBackupWindow: z
      .intersection(
        TimeWindowDefinitionSchema,
        z
          .any()
          .meta({
            description:
              ' The preferred backup period that is obtained from the server when the backup is created. ',
          }),
      )
      .exactOptional(),
    PreferredMaintenanceWindow: z
      .intersection(
        TimeWindowDefinitionSchema,
        z
          .any()
          .meta({
            description:
              ' The preferred maintenance period that is obtained from the server when the backup is created. ',
          }),
      )
      .exactOptional(),
    S3DataSize: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description: ' This field is deprecated and is no longer used. ',
            deprecated: true,
          }),
      )
      .exactOptional(),
    S3DataUrl: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: ' This field is deprecated and is no longer used. ',
            deprecated: true,
          }),
      )
      .exactOptional(),
    S3LogUrl: z
      .intersection(
        StringSchema,
        z.any().meta({ description: " The Amazon S3 URL of the backup's log file. " }),
      )
      .exactOptional(),
    SecurityGroupIds: z
      .intersection(
        StringsSchema,
        z
          .any()
          .meta({
            description:
              ' The security group IDs that are obtained from the server when the backup is created. ',
          }),
      )
      .exactOptional(),
    ServerName: z
      .intersection(
        ServerNameSchema,
        z.any().meta({ description: ' The name of the server from which the backup was made. ' }),
      )
      .exactOptional(),
    ServiceRoleArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' The service role ARN that is obtained from the server when the backup is created. ',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        BackupStatusSchema,
        z.any().meta({ description: 'The status of a backup while in progress. ' }),
      )
      .exactOptional(),
    StatusDescription: z
      .intersection(
        StringSchema,
        z.any().meta({ description: ' An informational message about backup status. ' }),
      )
      .exactOptional(),
    SubnetIds: z
      .intersection(
        StringsSchema,
        z
          .any()
          .meta({
            description:
              ' The subnet IDs that are obtained from the server when the backup is created. ',
          }),
      )
      .exactOptional(),
    ToolsVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' The version of AWS OpsWorks CM-specific tools that is obtained from the server when the backup is created. ',
          }),
      )
      .exactOptional(),
    UserArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' The IAM user ARN of the requester for manual backups. This field is empty for automated backups. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a single backup. ' })

export type Backup = z.infer<typeof BackupSchema>

export const CreateBackupResponseSchema = z.object({
  Backup: z
    .intersection(BackupSchema, z.any().meta({ description: 'Backup created by request.' }))
    .exactOptional(),
})

export type CreateBackupResponse = z.infer<typeof CreateBackupResponseSchema>

export const TagKeySchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(1)
  .max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(0)
  .max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(
      TagKeySchema,
      z
        .any()
        .meta({
          description:
            'A tag key, such as <code>Stage</code> or <code>Name</code>. A tag key cannot be empty. The key can be a maximum of 127 characters, and can contain only Unicode letters, numbers, or separators, or the following special characters: <code>+ - = . _ : /</code> ',
        }),
    ),
    Value: z.intersection(
      TagValueSchema,
      z
        .any()
        .meta({
          description:
            'An optional tag value, such as <code>Production</code> or <code>test-owcm-server</code>. The value can be a maximum of 255 characters, and contain only Unicode letters, numbers, or separators, or the following special characters: <code>+ - = . _ : /</code> ',
        }),
    ),
  })
  .meta({
    description:
      'A map that contains tag keys and tag values to attach to an AWS OpsWorks for Chef Automate or AWS OpsWorks for Puppet Enterprise server. Leading and trailing white spaces are trimmed from both the key and value. A maximum of 50 user-applied tags is allowed for tag-supported AWS OpsWorks-CM resources.',
  })

export type Tag = z.infer<typeof TagSchema>

export const TagListSchema = z.array(TagSchema).min(0).max(200)

export type TagList = z.infer<typeof TagListSchema>

export const CreateBackupRequestSchema = z.object({
  ServerName: z.intersection(
    ServerNameSchema,
    z.any().meta({ description: 'The name of the server that you want to back up. ' }),
  ),
  Description: z
    .intersection(
      StringSchema,
      z.any().meta({ description: ' A user-defined description of the backup. ' }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            '<p>A map that contains tag keys and tag values to attach to an AWS OpsWorks-CM server backup.</p> <ul> <li> <p>The key cannot be empty.</p> </li> <li> <p>The key can be a maximum of 127 characters, and can contain only Unicode letters, numbers, or separators, or the following special characters: <code>+ - = . _ : /</code> </p> </li> <li> <p>The value can be a maximum 255 characters, and contain only Unicode letters, numbers, or separators, or the following special characters: <code>+ - = . _ : /</code> </p> </li> <li> <p>Leading and trailing white spaces are trimmed from both the key and value.</p> </li> <li> <p>A maximum of 50 user-applied tags is allowed for tag-supported AWS OpsWorks-CM resources.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type CreateBackupRequest = z.infer<typeof CreateBackupRequestSchema>

export const LimitExceededExceptionSchema = z.any()

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const CustomDomainSchema = z
  .string()
  .regex(/^(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])$/)
  .max(253)

export type CustomDomain = z.infer<typeof CustomDomainSchema>

export const MaintenanceStatusSchema = z.enum(['SUCCESS', 'FAILED'])

export type MaintenanceStatus = z.infer<typeof MaintenanceStatusSchema>

export const ServerStatusSchema = z.enum([
  'BACKING_UP',
  'CONNECTION_LOST',
  'CREATING',
  'DELETING',
  'MODIFYING',
  'FAILED',
  'HEALTHY',
  'RUNNING',
  'RESTORING',
  'SETUP',
  'UNDER_MAINTENANCE',
  'UNHEALTHY',
  'TERMINATED',
])

export type ServerStatus = z.infer<typeof ServerStatusSchema>

export const ServerSchema = z
  .object({
    AssociatePublicIpAddress: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Associate a public IP address with a server that you are launching. ',
          }),
      )
      .exactOptional(),
    BackupRetentionCount: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The number of automated backups to keep. ' }),
      )
      .exactOptional(),
    ServerName: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the server. ' }))
      .exactOptional(),
    CreatedAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'Time stamp of server creation. Example <code>2016-07-29T13:38:47.520Z</code> ',
          }),
      )
      .exactOptional(),
    CloudFormationStackArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The ARN of the CloudFormation stack that was used to create the server. ',
          }),
      )
      .exactOptional(),
    CustomDomain: z
      .intersection(
        CustomDomainSchema,
        z
          .any()
          .meta({
            description:
              'An optional public endpoint of a server, such as <code>https://aws.my-company.com</code>. You cannot access the server by using the <code>Endpoint</code> value if the server has a <code>CustomDomain</code> specified.',
          }),
      )
      .exactOptional(),
    DisableAutomatedBackup: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Disables automated backups. The number of stored backups is dependent on the value of PreferredBackupCount. ',
          }),
      )
      .exactOptional(),
    Endpoint: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' A DNS name that can be used to access the engine. Example: <code>myserver-asdfghjkl.us-east-1.opsworks.io</code>. You cannot access the server by using the <code>Endpoint</code> value if the server has a <code>CustomDomain</code> specified. ',
          }),
      )
      .exactOptional(),
    Engine: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The engine type of the server. Valid values in this release include <code>ChefAutomate</code> and <code>Puppet</code>. ',
          }),
      )
      .exactOptional(),
    EngineModel: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The engine model of the server. Valid values in this release include <code>Monolithic</code> for Puppet and <code>Single</code> for Chef. ',
          }),
      )
      .exactOptional(),
    EngineAttributes: z
      .intersection(
        EngineAttributesSchema,
        z
          .any()
          .meta({
            description:
              '<p>The response of a createServer() request returns the master credential to access the server in EngineAttributes. These credentials are not stored by AWS OpsWorks CM; they are returned only as part of the result of createServer(). </p> <p class="title"> <b>Attributes returned in a createServer response for Chef</b> </p> <ul> <li> <p> <code>CHEF_AUTOMATE_PIVOTAL_KEY</code>: A base64-encoded RSA private key that is generated by AWS OpsWorks for Chef Automate. This private key is required to access the Chef API.</p> </li> <li> <p> <code>CHEF_STARTER_KIT</code>: A base64-encoded ZIP file. The ZIP file contains a Chef starter kit, which includes a README, a configuration file, and the required RSA private key. Save this file, unzip it, and then change to the directory where you\'ve unzipped the file contents. From this directory, you can run Knife commands.</p> </li> </ul> <p class="title"> <b>Attributes returned in a createServer response for Puppet</b> </p> <ul> <li> <p> <code>PUPPET_STARTER_KIT</code>: A base64-encoded ZIP file. The ZIP file contains a Puppet starter kit, including a README and a required private key. Save this file, unzip it, and then change to the directory where you\'ve unzipped the file contents.</p> </li> <li> <p> <code>PUPPET_ADMIN_PASSWORD</code>: An administrator password that you can use to sign in to the Puppet Enterprise console after the server is online.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    EngineVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The engine version of the server. For a Chef server, the valid value for EngineVersion is currently <code>2</code>. For a Puppet server, specify either <code>2019</code> or <code>2017</code>. ',
          }),
      )
      .exactOptional(),
    InstanceProfileArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The instance profile ARN of the server. ' }),
      )
      .exactOptional(),
    InstanceType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' The instance type for the server, as specified in the CloudFormation stack. This might not be the same instance type that is shown in the EC2 console. ',
          }),
      )
      .exactOptional(),
    KeyPair: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The key pair associated with the server. ' }),
      )
      .exactOptional(),
    MaintenanceStatus: z
      .intersection(
        MaintenanceStatusSchema,
        z
          .any()
          .meta({
            description:
              'The status of the most recent server maintenance run. Shows <code>SUCCESS</code> or <code>FAILED</code>. ',
          }),
      )
      .exactOptional(),
    PreferredMaintenanceWindow: z
      .intersection(
        TimeWindowDefinitionSchema,
        z
          .any()
          .meta({ description: 'The preferred maintenance period specified for the server. ' }),
      )
      .exactOptional(),
    PreferredBackupWindow: z
      .intersection(
        TimeWindowDefinitionSchema,
        z.any().meta({ description: 'The preferred backup period specified for the server. ' }),
      )
      .exactOptional(),
    SecurityGroupIds: z
      .intersection(
        StringsSchema,
        z
          .any()
          .meta({
            description:
              ' The security group IDs for the server, as specified in the CloudFormation stack. These might not be the same security groups that are shown in the EC2 console. ',
          }),
      )
      .exactOptional(),
    ServiceRoleArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The service role ARN used to create the server. ' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        ServerStatusSchema,
        z
          .any()
          .meta({
            description:
              " The server's status. This field displays the states of actions in progress, such as creating, running, or backing up the server, as well as the server's health state. ",
          }),
      )
      .exactOptional(),
    StatusReason: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' Depending on the server status, this field has either a human-readable message (such as a create or backup error), or an escaped block of JSON (used for health check results). ',
          }),
      )
      .exactOptional(),
    SubnetIds: z
      .intersection(
        StringsSchema,
        z.any().meta({ description: ' The subnet IDs specified in a CreateServer request. ' }),
      )
      .exactOptional(),
    ServerArn: z
      .intersection(StringSchema, z.any().meta({ description: 'The ARN of the server. ' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes a configuration management server. ' })

export type Server = z.infer<typeof ServerSchema>

export const CreateServerResponseSchema = z.object({
  Server: z
    .intersection(
      ServerSchema,
      z.any().meta({ description: 'The server that is created by the request. ' }),
    )
    .exactOptional(),
})

export type CreateServerResponse = z.infer<typeof CreateServerResponseSchema>

export const CustomCertificateSchema = z
  .string()
  .regex(/\(\?s\)\s*-----BEGIN CERTIFICATE-----.\+-----END CERTIFICATE-----\s*/)
  .max(2097152)

export type CustomCertificate = z.infer<typeof CustomCertificateSchema>

export const CustomPrivateKeySchema = z
  .string()
  .regex(
    /\(\?ms\)\s*^-----BEGIN \(\?-s:.*\)PRIVATE KEY-----$.*\?^-----END \(\?-s:.*\)PRIVATE KEY-----$\s*/,
  )
  .max(4096)

export type CustomPrivateKey = z.infer<typeof CustomPrivateKeySchema>

export const BackupRetentionCountDefinitionSchema = z.int().min(1)

export type BackupRetentionCountDefinition = z.infer<typeof BackupRetentionCountDefinitionSchema>

export const InstanceProfileArnSchema = z
  .string()
  .regex(/arn:aws:iam::[0-9]{12}:instance-profile\/.*/)
  .max(10000)

export type InstanceProfileArn = z.infer<typeof InstanceProfileArnSchema>

export const KeyPairSchema = z.string().regex(/.*/).max(10000)

export type KeyPair = z.infer<typeof KeyPairSchema>

export const ServiceRoleArnSchema = z
  .string()
  .regex(/arn:aws:iam::[0-9]{12}:role\/.*/)
  .max(10000)

export type ServiceRoleArn = z.infer<typeof ServiceRoleArnSchema>

export const CreateServerRequestSchema = z.object({
  AssociatePublicIpAddress: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            ' Associate a public IP address with a server that you are launching. Valid values are <code>true</code> or <code>false</code>. The default value is <code>true</code>. ',
        }),
    )
    .exactOptional(),
  CustomDomain: z
    .intersection(
      CustomDomainSchema,
      z
        .any()
        .meta({
          description:
            'An optional public endpoint of a server, such as <code>https://aws.my-company.com</code>. To access the server, create a CNAME DNS record in your preferred DNS service that points the custom domain to the endpoint that is generated when the server is created (the value of the CreateServer Endpoint attribute). You cannot access the server by using the generated <code>Endpoint</code> value if the server is using a custom domain. If you specify a custom domain, you must also specify values for <code>CustomCertificate</code> and <code>CustomPrivateKey</code>.',
        }),
    )
    .exactOptional(),
  CustomCertificate: z
    .intersection(
      CustomCertificateSchema,
      z
        .any()
        .meta({
          description:
            "<p>A PEM-formatted HTTPS certificate. The value can be be a single, self-signed certificate, or a certificate chain. If you specify a custom certificate, you must also specify values for <code>CustomDomain</code> and <code>CustomPrivateKey</code>. The following are requirements for the <code>CustomCertificate</code> value:</p> <ul> <li> <p>You can provide either a self-signed, custom certificate, or the full certificate chain.</p> </li> <li> <p>The certificate must be a valid X509 certificate, or a certificate chain in PEM format.</p> </li> <li> <p>The certificate must be valid at the time of upload. A certificate can't be used before its validity period begins (the certificate's <code>NotBefore</code> date), or after it expires (the certificate's <code>NotAfter</code> date).</p> </li> <li> <p>The certificate’s common name or subject alternative names (SANs), if present, must match the value of <code>CustomDomain</code>.</p> </li> <li> <p>The certificate must match the value of <code>CustomPrivateKey</code>.</p> </li> </ul>",
        }),
    )
    .exactOptional(),
  CustomPrivateKey: z
    .intersection(
      CustomPrivateKeySchema,
      z
        .any()
        .meta({
          description:
            'A private key in PEM format for connecting to the server by using HTTPS. The private key must not be encrypted; it cannot be protected by a password or passphrase. If you specify a custom private key, you must also specify values for <code>CustomDomain</code> and <code>CustomCertificate</code>.',
        }),
    )
    .exactOptional(),
  DisableAutomatedBackup: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            ' Enable or disable scheduled backups. Valid values are <code>true</code> or <code>false</code>. The default value is <code>true</code>. ',
        }),
    )
    .exactOptional(),
  Engine: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          ' The configuration management engine to use. Valid values include <code>ChefAutomate</code> and <code>Puppet</code>. ',
      }),
  ),
  EngineModel: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            ' The engine model of the server. Valid values in this release include <code>Monolithic</code> for Puppet and <code>Single</code> for Chef. ',
        }),
    )
    .exactOptional(),
  EngineVersion: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            ' The major release version of the engine that you want to use. For a Chef server, the valid value for EngineVersion is currently <code>2</code>. For a Puppet server, valid values are <code>2019</code> or <code>2017</code>. ',
        }),
    )
    .exactOptional(),
  EngineAttributes: z
    .intersection(
      EngineAttributesSchema,
      z
        .any()
        .meta({
          description:
            '<p>Optional engine attributes on a specified server. </p> <p class="title"> <b>Attributes accepted in a Chef createServer request:</b> </p> <ul> <li> <p> <code>CHEF_AUTOMATE_PIVOTAL_KEY</code>: A base64-encoded RSA public key. The corresponding private key is required to access the Chef API. When no CHEF_AUTOMATE_PIVOTAL_KEY is set, a private key is generated and returned in the response. </p> </li> <li> <p> <code>CHEF_AUTOMATE_ADMIN_PASSWORD</code>: The password for the administrative user in the Chef Automate web-based dashboard. The password length is a minimum of eight characters, and a maximum of 32. The password can contain letters, numbers, and special characters (!/@#$%^&amp;+=_). The password must contain at least one lower case letter, one upper case letter, one number, and one special character. When no CHEF_AUTOMATE_ADMIN_PASSWORD is set, one is generated and returned in the response.</p> </li> </ul> <p class="title"> <b>Attributes accepted in a Puppet createServer request:</b> </p> <ul> <li> <p> <code>PUPPET_ADMIN_PASSWORD</code>: To work with the Puppet Enterprise console, a password must use ASCII characters.</p> </li> <li> <p> <code>PUPPET_R10K_REMOTE</code>: The r10k remote is the URL of your control repository (for example, ssh://git@your.git-repo.com:user/control-repo.git). Specifying an r10k remote opens TCP port 8170.</p> </li> <li> <p> <code>PUPPET_R10K_PRIVATE_KEY</code>: If you are using a private Git repository, add PUPPET_R10K_PRIVATE_KEY to specify a PEM-encoded private SSH key.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  BackupRetentionCount: z
    .intersection(
      BackupRetentionCountDefinitionSchema,
      z
        .any()
        .meta({
          description:
            ' The number of automated backups that you want to keep. Whenever a new backup is created, AWS OpsWorks CM deletes the oldest backups if this number is exceeded. The default value is <code>1</code>. ',
        }),
    )
    .exactOptional(),
  ServerName: z.intersection(
    ServerNameSchema,
    z
      .any()
      .meta({
        description:
          ' The name of the server. The server name must be unique within your AWS account, within each region. Server names must start with a letter; then letters, numbers, or hyphens (-) are allowed, up to a maximum of 40 characters. ',
      }),
  ),
  InstanceProfileArn: z.intersection(
    InstanceProfileArnSchema,
    z
      .any()
      .meta({
        description:
          ' The ARN of the instance profile that your Amazon EC2 instances use. Although the AWS OpsWorks console typically creates the instance profile for you, if you are using API commands instead, run the service-role-creation.yaml AWS CloudFormation template, located at https://s3.amazonaws.com/opsworks-cm-us-east-1-prod-default-assets/misc/opsworks-cm-roles.yaml. This template creates a CloudFormation stack that includes the instance profile you need. ',
      }),
  ),
  InstanceType: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description: ' The Amazon EC2 instance type to use. For example, <code>m5.large</code>. ',
      }),
  ),
  KeyPair: z
    .intersection(
      KeyPairSchema,
      z
        .any()
        .meta({
          description:
            ' The Amazon EC2 key pair to set for the instance. This parameter is optional; if desired, you may specify this parameter to connect to your instances by using SSH. ',
        }),
    )
    .exactOptional(),
  PreferredMaintenanceWindow: z
    .intersection(
      TimeWindowDefinitionSchema,
      z
        .any()
        .meta({
          description:
            '<p> The start time for a one-hour period each week during which AWS OpsWorks CM performs maintenance on the instance. Valid values must be specified in the following format: <code>DDD:HH:MM</code>. <code>MM</code> must be specified as <code>00</code>. The specified time is in coordinated universal time (UTC). The default value is a random one-hour period on Tuesday, Wednesday, or Friday. See <code>TimeWindowDefinition</code> for more information. </p> <p> <b>Example:</b> <code>Mon:08:00</code>, which represents a start time of every Monday at 08:00 UTC. (8:00 a.m.) </p>',
        }),
    )
    .exactOptional(),
  PreferredBackupWindow: z
    .intersection(
      TimeWindowDefinitionSchema,
      z
        .any()
        .meta({
          description:
            '<p> The start time for a one-hour period during which AWS OpsWorks CM backs up application-level data on your server if automated backups are enabled. Valid values must be specified in one of the following formats: </p> <ul> <li> <p> <code>HH:MM</code> for daily backups</p> </li> <li> <p> <code>DDD:HH:MM</code> for weekly backups</p> </li> </ul> <p> <code>MM</code> must be specified as <code>00</code>. The specified time is in coordinated universal time (UTC). The default value is a random, daily start time.</p> <p> <b>Example:</b> <code>08:00</code>, which represents a daily start time of 08:00 UTC.</p> <p> <b>Example:</b> <code>Mon:08:00</code>, which represents a start time of every Monday at 08:00 UTC. (8:00 a.m.)</p>',
        }),
    )
    .exactOptional(),
  SecurityGroupIds: z
    .intersection(
      StringsSchema,
      z
        .any()
        .meta({
          description:
            '<p> A list of security group IDs to attach to the Amazon EC2 instance. If you add this parameter, the specified security groups must be within the VPC that is specified by <code>SubnetIds</code>. </p> <p> If you do not specify this parameter, AWS OpsWorks CM creates one new security group that uses TCP ports 22 and 443, open to 0.0.0.0/0 (everyone). </p>',
        }),
    )
    .exactOptional(),
  ServiceRoleArn: z.intersection(
    ServiceRoleArnSchema,
    z
      .any()
      .meta({
        description:
          ' The service role that the AWS OpsWorks CM service backend uses to work with your account. Although the AWS OpsWorks management console typically creates the service role for you, if you are using the AWS CLI or API commands, run the service-role-creation.yaml AWS CloudFormation template, located at https://s3.amazonaws.com/opsworks-cm-us-east-1-prod-default-assets/misc/opsworks-cm-roles.yaml. This template creates a CloudFormation stack that includes the service role and instance profile that you need. ',
      }),
  ),
  SubnetIds: z
    .intersection(
      StringsSchema,
      z
        .any()
        .meta({
          description:
            '<p> The IDs of subnets in which to launch the server EC2 instance. </p> <p> Amazon EC2-Classic customers: This field is required. All servers must run within a VPC. The VPC must have "Auto Assign Public IP" enabled. </p> <p> EC2-VPC customers: This field is optional. If you do not specify subnet IDs, your EC2 instances are created in a default subnet that is selected by Amazon EC2. If you specify subnet IDs, the VPC must have "Auto Assign Public IP" enabled. </p> <p>For more information about supported Amazon EC2 platforms, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-supported-platforms.html">Supported Platforms</a>.</p>',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            '<p>A map that contains tag keys and tag values to attach to an AWS OpsWorks for Chef Automate or AWS OpsWorks for Puppet Enterprise server.</p> <ul> <li> <p>The key cannot be empty.</p> </li> <li> <p>The key can be a maximum of 127 characters, and can contain only Unicode letters, numbers, or separators, or the following special characters: <code>+ - = . _ : / @</code> </p> </li> <li> <p>The value can be a maximum 255 characters, and contain only Unicode letters, numbers, or separators, or the following special characters: <code>+ - = . _ : / @</code> </p> </li> <li> <p>Leading and trailing white spaces are trimmed from both the key and value.</p> </li> <li> <p>A maximum of 50 user-applied tags is allowed for any AWS OpsWorks-CM server.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  BackupId: z
    .intersection(
      BackupIdSchema,
      z
        .any()
        .meta({
          description:
            ' If you specify this field, AWS OpsWorks CM creates the server by using the backup represented by BackupId. ',
        }),
    )
    .exactOptional(),
})

export type CreateServerRequest = z.infer<typeof CreateServerRequestSchema>

export const ResourceAlreadyExistsExceptionSchema = z.any()

export type ResourceAlreadyExistsException = z.infer<typeof ResourceAlreadyExistsExceptionSchema>

export const DeleteBackupResponseSchema = z.object({})

export type DeleteBackupResponse = z.infer<typeof DeleteBackupResponseSchema>

export const DeleteBackupRequestSchema = z.object({
  BackupId: z.intersection(
    BackupIdSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the backup to delete. Run the DescribeBackups command to get a list of backup IDs. Backup IDs are in the format <code>ServerName-yyyyMMddHHmmssSSS</code>. ',
      }),
  ),
})

export type DeleteBackupRequest = z.infer<typeof DeleteBackupRequestSchema>

export const DeleteServerResponseSchema = z.object({})

export type DeleteServerResponse = z.infer<typeof DeleteServerResponseSchema>

export const DeleteServerRequestSchema = z.object({
  ServerName: z.intersection(
    ServerNameSchema,
    z.any().meta({ description: 'The ID of the server to delete.' }),
  ),
})

export type DeleteServerRequest = z.infer<typeof DeleteServerRequestSchema>

export const AccountAttributeSchema = z
  .object({
    Name: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p> The attribute name. The following are supported attribute names. </p> <ul> <li> <p> <i>ServerLimit:</i> The number of current servers/maximum number of servers allowed. By default, you can have a maximum of 10 servers. </p> </li> <li> <p> <i>ManualBackupLimit:</i> The number of current manual backups/maximum number of backups allowed. By default, you can have a maximum of 50 manual backups saved. </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Maximum: z
      .intersection(IntegerSchema, z.any().meta({ description: ' The maximum allowed value. ' }))
      .exactOptional(),
    Used: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              ' The current usage, such as the current number of servers that are associated with the account. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Stores account attributes. ' })

export type AccountAttribute = z.infer<typeof AccountAttributeSchema>

export const AccountAttributesSchema = z
  .array(AccountAttributeSchema)
  .meta({ description: ' A list of individual account attributes. ' })

export type AccountAttributes = z.infer<typeof AccountAttributesSchema>

export const DescribeAccountAttributesResponseSchema = z.object({
  Attributes: z
    .intersection(
      AccountAttributesSchema,
      z.any().meta({ description: ' The attributes that are currently set for the account. ' }),
    )
    .exactOptional(),
})

export type DescribeAccountAttributesResponse = z.infer<
  typeof DescribeAccountAttributesResponseSchema
>

export const DescribeAccountAttributesRequestSchema = z.object({})

export type DescribeAccountAttributesRequest = z.infer<
  typeof DescribeAccountAttributesRequestSchema
>

export const BackupsSchema = z.array(BackupSchema)

export type Backups = z.infer<typeof BackupsSchema>

export const DescribeBackupsResponseSchema = z.object({
  Backups: z
    .intersection(
      BackupsSchema,
      z
        .any()
        .meta({ description: 'Contains the response to a <code>DescribeBackups</code> request. ' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'This is not currently implemented for <code>DescribeBackups</code> requests.',
        }),
    )
    .exactOptional(),
})

export type DescribeBackupsResponse = z.infer<typeof DescribeBackupsResponseSchema>

export const NextTokenSchema = z
  .string()
  .regex(/\(\?s\).*/)
  .max(10000)

export type NextToken = z.infer<typeof NextTokenSchema>

export const MaxResultsSchema = z.int().min(1)

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const DescribeBackupsRequestSchema = z.object({
  BackupId: z
    .intersection(BackupIdSchema, z.any().meta({ description: 'Describes a single backup. ' }))
    .exactOptional(),
  ServerName: z
    .intersection(
      ServerNameSchema,
      z
        .any()
        .meta({ description: 'Returns backups for the server with the specified ServerName. ' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'This is not currently implemented for <code>DescribeBackups</code> requests.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'This is not currently implemented for <code>DescribeBackups</code> requests.',
        }),
    )
    .exactOptional(),
})

export type DescribeBackupsRequest = z.infer<typeof DescribeBackupsRequestSchema>

export const InvalidNextTokenExceptionSchema = z.any()

export type InvalidNextTokenException = z.infer<typeof InvalidNextTokenExceptionSchema>

export const ServerEventSchema = z
  .object({
    CreatedAt: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time when the event occurred. ' }),
      )
      .exactOptional(),
    ServerName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The name of the server on or for which the event occurred. ' }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A human-readable informational or status message.' }),
      )
      .exactOptional(),
    LogUrl: z
      .intersection(
        StringSchema,
        z.any().meta({ description: "The Amazon S3 URL of the event's log file." }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An event that is related to the server, such as the start of maintenance or backup. ',
  })

export type ServerEvent = z.infer<typeof ServerEventSchema>

export const ServerEventsSchema = z.array(ServerEventSchema)

export type ServerEvents = z.infer<typeof ServerEventsSchema>

export const DescribeEventsResponseSchema = z.object({
  ServerEvents: z
    .intersection(
      ServerEventsSchema,
      z
        .any()
        .meta({ description: 'Contains the response to a <code>DescribeEvents</code> request. ' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "NextToken is a string that is returned in some command responses. It indicates that not all entries have been returned, and that you must run at least one more request to get remaining items. To get remaining results, call <code>DescribeEvents</code> again, and assign the token from the previous results as the value of the <code>nextToken</code> parameter. If there are no more results, the response object's <code>nextToken</code> parameter value is <code>null</code>. Setting a <code>nextToken</code> value that was not returned in your previous results causes an <code>InvalidNextTokenException</code> to occur. ",
        }),
    )
    .exactOptional(),
})

export type DescribeEventsResponse = z.infer<typeof DescribeEventsResponseSchema>

export const DescribeEventsRequestSchema = z.object({
  ServerName: z.intersection(
    ServerNameSchema,
    z.any().meta({ description: 'The name of the server for which you want to view events.' }),
  ),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            "NextToken is a string that is returned in some command responses. It indicates that not all entries have been returned, and that you must run at least one more request to get remaining items. To get remaining results, call <code>DescribeEvents</code> again, and assign the token from the previous results as the value of the <code>nextToken</code> parameter. If there are no more results, the response object's <code>nextToken</code> parameter value is <code>null</code>. Setting a <code>nextToken</code> value that was not returned in your previous results causes an <code>InvalidNextTokenException</code> to occur. ",
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'To receive a paginated response, use this parameter to specify the maximum number of results to be returned with a single call. If the number of available results exceeds this maximum, the response includes a <code>NextToken</code> value that you can assign to the <code>NextToken</code> request parameter to get the next set of results. ',
        }),
    )
    .exactOptional(),
})

export type DescribeEventsRequest = z.infer<typeof DescribeEventsRequestSchema>

export const NodeAssociationStatusSchema = z
  .enum(['SUCCESS', 'FAILED', 'IN_PROGRESS'])
  .meta({
    description:
      '<p>The status of the association or disassociation request. </p> <p class="title"> <b>Possible values:</b> </p> <ul> <li> <p> <code>SUCCESS</code>: The association or disassociation succeeded. </p> </li> <li> <p> <code>FAILED</code>: The association or disassociation failed. </p> </li> <li> <p> <code>IN_PROGRESS</code>: The association or disassociation is still in progress. </p> </li> </ul>',
  })

export type NodeAssociationStatus = z.infer<typeof NodeAssociationStatusSchema>

export const DescribeNodeAssociationStatusResponseSchema = z.object({
  NodeAssociationStatus: z
    .intersection(
      NodeAssociationStatusSchema,
      z
        .any()
        .meta({
          description:
            '<p>The status of the association or disassociation request. </p> <p class="title"> <b>Possible values:</b> </p> <ul> <li> <p> <code>SUCCESS</code>: The association or disassociation succeeded. </p> </li> <li> <p> <code>FAILED</code>: The association or disassociation failed. </p> </li> <li> <p> <code>IN_PROGRESS</code>: The association or disassociation is still in progress. </p> </li> </ul>',
        }),
    )
    .exactOptional(),
  EngineAttributes: z
    .intersection(
      EngineAttributesSchema,
      z
        .any()
        .meta({
          description:
            'Attributes specific to the node association. In Puppet, the attibute PUPPET_NODE_CERT contains the signed certificate (the result of the CSR). ',
        }),
    )
    .exactOptional(),
})

export type DescribeNodeAssociationStatusResponse = z.infer<
  typeof DescribeNodeAssociationStatusResponseSchema
>

export const DescribeNodeAssociationStatusRequestSchema = z.object({
  NodeAssociationStatusToken: z.intersection(
    NodeAssociationStatusTokenSchema,
    z
      .any()
      .meta({
        description:
          'The token returned in either the AssociateNodeResponse or the DisassociateNodeResponse. ',
      }),
  ),
  ServerName: z.intersection(
    ServerNameSchema,
    z.any().meta({ description: 'The name of the server from which to disassociate the node. ' }),
  ),
})

export type DescribeNodeAssociationStatusRequest = z.infer<
  typeof DescribeNodeAssociationStatusRequestSchema
>

export const ServersSchema = z.array(ServerSchema)

export type Servers = z.infer<typeof ServersSchema>

export const DescribeServersResponseSchema = z.object({
  Servers: z
    .intersection(
      ServersSchema,
      z
        .any()
        .meta({
          description:
            '<p>Contains the response to a <code>DescribeServers</code> request.</p> <p> <i>For Chef Automate servers:</i> If <code>DescribeServersResponse$Servers$EngineAttributes</code> includes CHEF_MAJOR_UPGRADE_AVAILABLE, you can upgrade the Chef Automate server to Chef Automate 2. To be eligible for upgrade, a server running Chef Automate 1 must have had at least one successful maintenance run after November 1, 2019.</p> <p> <i>For Puppet servers:</i> <code>DescribeServersResponse$Servers$EngineAttributes</code> contains the following two responses:</p> <ul> <li> <p> <code>PUPPET_API_CA_CERT</code>, the PEM-encoded CA certificate that is used by the Puppet API over TCP port number 8140. The CA certificate is also used to sign node certificates.</p> </li> <li> <p> <code>PUPPET_API_CRL</code>, a certificate revocation list. The certificate revocation list is for internal maintenance purposes only. For more information about the Puppet certificate revocation list, see <a href="https://puppet.com/docs/puppet/5.5/man/certificate_revocation_list.html">Man Page: puppet certificate_revocation_list</a> in the Puppet documentation.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'This is not currently implemented for <code>DescribeServers</code> requests. ',
        }),
    )
    .exactOptional(),
})

export type DescribeServersResponse = z.infer<typeof DescribeServersResponseSchema>

export const DescribeServersRequestSchema = z.object({
  ServerName: z
    .intersection(
      ServerNameSchema,
      z.any().meta({ description: 'Describes the server with the specified ServerName.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'This is not currently implemented for <code>DescribeServers</code> requests. ',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'This is not currently implemented for <code>DescribeServers</code> requests. ',
        }),
    )
    .exactOptional(),
})

export type DescribeServersRequest = z.infer<typeof DescribeServersRequestSchema>

export const DisassociateNodeResponseSchema = z.object({
  NodeAssociationStatusToken: z
    .intersection(
      NodeAssociationStatusTokenSchema,
      z
        .any()
        .meta({
          description:
            'Contains a token which can be passed to the <code>DescribeNodeAssociationStatus</code> API call to get the status of the disassociation request. ',
        }),
    )
    .exactOptional(),
})

export type DisassociateNodeResponse = z.infer<typeof DisassociateNodeResponseSchema>

export const DisassociateNodeRequestSchema = z.object({
  ServerName: z.intersection(
    ServerNameSchema,
    z.any().meta({ description: 'The name of the server from which to disassociate the node. ' }),
  ),
  NodeName: z.intersection(
    NodeNameSchema,
    z.any().meta({ description: 'The name of the client node. ' }),
  ),
  EngineAttributes: z
    .intersection(
      EngineAttributesSchema,
      z
        .any()
        .meta({
          description:
            '<p>Engine attributes that are used for disassociating the node. No attributes are required for Puppet. </p> <p class="title"> <b>Attributes required in a DisassociateNode request for Chef</b> </p> <ul> <li> <p> <code>CHEF_ORGANIZATION</code>: The Chef organization with which the node was associated. By default only one organization named <code>default</code> can exist. </p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type DisassociateNodeRequest = z.infer<typeof DisassociateNodeRequestSchema>

export const ExportServerEngineAttributeResponseSchema = z.object({
  EngineAttribute: z
    .intersection(
      EngineAttributeSchema,
      z
        .any()
        .meta({
          description: 'The requested engine attribute pair with attribute name and value.',
        }),
    )
    .exactOptional(),
  ServerName: z
    .intersection(
      ServerNameSchema,
      z.any().meta({ description: 'The server name used in the request.' }),
    )
    .exactOptional(),
})

export type ExportServerEngineAttributeResponse = z.infer<
  typeof ExportServerEngineAttributeResponseSchema
>

export const ExportServerEngineAttributeRequestSchema = z.object({
  ExportAttributeName: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The name of the export attribute. Currently, the supported export attribute is <code>Userdata</code>. This exports a user data script that includes parameters and values provided in the <code>InputAttributes</code> list.',
      }),
  ),
  ServerName: z.intersection(
    ServerNameSchema,
    z
      .any()
      .meta({ description: 'The name of the server from which you are exporting the attribute.' }),
  ),
  InputAttributes: z
    .intersection(
      EngineAttributesSchema,
      z
        .any()
        .meta({
          description:
            '<p>The list of engine attributes. The list type is <code>EngineAttribute</code>. An <code>EngineAttribute</code> list item is a pair that includes an attribute name and its value. For the <code>Userdata</code> ExportAttributeName, the following are supported engine attribute names.</p> <ul> <li> <p> <b>RunList</b> In Chef, a list of roles or recipes that are run in the specified order. In Puppet, this parameter is ignored.</p> </li> <li> <p> <b>OrganizationName</b> In Chef, an organization name. AWS OpsWorks for Chef Automate always creates the organization <code>default</code>. In Puppet, this parameter is ignored.</p> </li> <li> <p> <b>NodeEnvironment</b> In Chef, a node environment (for example, development, staging, or one-box). In Puppet, this parameter is ignored.</p> </li> <li> <p> <b>NodeClientVersion</b> In Chef, the version of the Chef engine (three numbers separated by dots, such as 13.8.5). If this attribute is empty, OpsWorks for Chef Automate uses the most current version. In Puppet, this parameter is ignored.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type ExportServerEngineAttributeRequest = z.infer<
  typeof ExportServerEngineAttributeRequestSchema
>

export const ListTagsForResourceResponseSchema = z.object({
  Tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'Tags that have been applied to the resource.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that you can use as the value of <code>NextToken</code> in subsequent calls to the API to show more results.',
        }),
    )
    .exactOptional(),
})

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const AWSOpsWorksCMResourceArnSchema = z
  .string()
  .regex(/arn:aws.*:opsworks-cm:.*:[0-9]{12}:.*/)

export type AWSOpsWorksCMResourceArn = z.infer<typeof AWSOpsWorksCMResourceArnSchema>

export const ListTagsForResourceRequestSchema = z.object({
  ResourceArn: z.intersection(
    AWSOpsWorksCMResourceArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Number (ARN) of an AWS OpsWorks for Chef Automate or AWS OpsWorks for Puppet Enterprise server for which you want to show applied tags. For example, <code>arn:aws:opsworks-cm:us-west-2:123456789012:server/test-owcm-server/EXAMPLE-66b0-4196-8274-d1a2bEXAMPLE</code>.',
      }),
  ),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            "NextToken is a string that is returned in some command responses. It indicates that not all entries have been returned, and that you must run at least one more request to get remaining items. To get remaining results, call <code>ListTagsForResource</code> again, and assign the token from the previous results as the value of the <code>nextToken</code> parameter. If there are no more results, the response object's <code>nextToken</code> parameter value is <code>null</code>. Setting a <code>nextToken</code> value that was not returned in your previous results causes an <code>InvalidNextTokenException</code> to occur.",
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'To receive a paginated response, use this parameter to specify the maximum number of results to be returned with a single call. If the number of available results exceeds this maximum, the response includes a <code>NextToken</code> value that you can assign to the <code>NextToken</code> request parameter to get the next set of results.',
        }),
    )
    .exactOptional(),
})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const RestoreServerResponseSchema = z.object({ Server: ServerSchema.exactOptional() })

export type RestoreServerResponse = z.infer<typeof RestoreServerResponseSchema>

export const RestoreServerRequestSchema = z.object({
  BackupId: z.intersection(
    BackupIdSchema,
    z
      .any()
      .meta({ description: ' The ID of the backup that you want to use to restore a server. ' }),
  ),
  ServerName: z.intersection(
    ServerNameSchema,
    z.any().meta({ description: ' The name of the server that you want to restore. ' }),
  ),
  InstanceType: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            ' The type of instance to restore. Valid values must be specified in the following format: <code>^([cm][34]|t2).*</code> For example, <code>m5.large</code>. Valid values are <code>m5.large</code>, <code>r5.xlarge</code>, and <code>r5.2xlarge</code>. If you do not specify this parameter, RestoreServer uses the instance type from the specified backup. ',
        }),
    )
    .exactOptional(),
  KeyPair: z
    .intersection(
      KeyPairSchema,
      z
        .any()
        .meta({
          description:
            ' The name of the key pair to set on the new EC2 instance. This can be helpful if the administrator no longer has the SSH key. ',
        }),
    )
    .exactOptional(),
})

export type RestoreServerRequest = z.infer<typeof RestoreServerRequestSchema>

export const StartMaintenanceResponseSchema = z.object({
  Server: z
    .intersection(
      ServerSchema,
      z
        .any()
        .meta({
          description: 'Contains the response to a <code>StartMaintenance</code> request. ',
        }),
    )
    .exactOptional(),
})

export type StartMaintenanceResponse = z.infer<typeof StartMaintenanceResponseSchema>

export const StartMaintenanceRequestSchema = z.object({
  ServerName: z.intersection(
    ServerNameSchema,
    z.any().meta({ description: 'The name of the server on which to run maintenance. ' }),
  ),
  EngineAttributes: z
    .intersection(
      EngineAttributesSchema,
      z
        .any()
        .meta({
          description:
            '<p>Engine attributes that are specific to the server on which you want to run maintenance.</p> <p class="title"> <b>Attributes accepted in a StartMaintenance request for Chef</b> </p> <ul> <li> <p> <code>CHEF_MAJOR_UPGRADE</code>: If a Chef Automate server is eligible for upgrade to Chef Automate 2, add this engine attribute to a <code>StartMaintenance</code> request and set the value to <code>true</code> to upgrade the server to Chef Automate 2. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opscm-a2upgrade.html">Upgrade an AWS OpsWorks for Chef Automate Server to Chef Automate 2</a>. </p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type StartMaintenanceRequest = z.infer<typeof StartMaintenanceRequestSchema>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = z.object({
  ResourceArn: z.intersection(
    AWSOpsWorksCMResourceArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Number (ARN) of a resource to which you want to apply tags. For example, <code>arn:aws:opsworks-cm:us-west-2:123456789012:server/test-owcm-server/EXAMPLE-66b0-4196-8274-d1a2bEXAMPLE</code>.',
      }),
  ),
  Tags: z.intersection(
    TagListSchema,
    z
      .any()
      .meta({
        description:
          '<p>A map that contains tag keys and tag values to attach to AWS OpsWorks-CM servers or backups.</p> <ul> <li> <p>The key cannot be empty.</p> </li> <li> <p>The key can be a maximum of 127 characters, and can contain only Unicode letters, numbers, or separators, or the following special characters: <code>+ - = . _ : /</code> </p> </li> <li> <p>The value can be a maximum 255 characters, and contain only Unicode letters, numbers, or separators, or the following special characters: <code>+ - = . _ : /</code> </p> </li> <li> <p>Leading and trailing white spaces are trimmed from both the key and value.</p> </li> <li> <p>A maximum of 50 user-applied tags is allowed for any AWS OpsWorks-CM server or backup.</p> </li> </ul>',
      }),
  ),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(0).max(200)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = z.object({
  ResourceArn: z.intersection(
    AWSOpsWorksCMResourceArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Number (ARN) of a resource from which you want to remove tags. For example, <code>arn:aws:opsworks-cm:us-west-2:123456789012:server/test-owcm-server/EXAMPLE-66b0-4196-8274-d1a2bEXAMPLE</code>.',
      }),
  ),
  TagKeys: z.intersection(
    TagKeyListSchema,
    z.any().meta({ description: 'The keys of tags that you want to remove.' }),
  ),
})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateServerResponseSchema = z.object({
  Server: z
    .intersection(
      ServerSchema,
      z
        .any()
        .meta({ description: 'Contains the response to a <code>UpdateServer</code> request. ' }),
    )
    .exactOptional(),
})

export type UpdateServerResponse = z.infer<typeof UpdateServerResponseSchema>

export const UpdateServerRequestSchema = z.object({
  DisableAutomatedBackup: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Setting DisableAutomatedBackup to <code>true</code> disables automated or scheduled backups. Automated backups are enabled by default. ',
        }),
    )
    .exactOptional(),
  BackupRetentionCount: z
    .intersection(
      IntegerSchema,
      z.any().meta({ description: 'Sets the number of automated backups that you want to keep. ' }),
    )
    .exactOptional(),
  ServerName: z.intersection(
    ServerNameSchema,
    z.any().meta({ description: 'The name of the server to update. ' }),
  ),
  PreferredMaintenanceWindow: TimeWindowDefinitionSchema.exactOptional(),
  PreferredBackupWindow: TimeWindowDefinitionSchema.exactOptional(),
})

export type UpdateServerRequest = z.infer<typeof UpdateServerRequestSchema>

export const UpdateServerEngineAttributesResponseSchema = z.object({
  Server: z
    .intersection(
      ServerSchema,
      z
        .any()
        .meta({
          description:
            'Contains the response to an <code>UpdateServerEngineAttributes</code> request. ',
        }),
    )
    .exactOptional(),
})

export type UpdateServerEngineAttributesResponse = z.infer<
  typeof UpdateServerEngineAttributesResponseSchema
>

export const AttributeNameSchema = z
  .string()
  .regex(/[A-Z][A-Z0-9_]*/)
  .min(1)
  .max(64)

export type AttributeName = z.infer<typeof AttributeNameSchema>

export const AttributeValueSchema = z
  .string()
  .regex(/\(\?s\).*/)
  .max(10000)

export type AttributeValue = z.infer<typeof AttributeValueSchema>

export const UpdateServerEngineAttributesRequestSchema = z.object({
  ServerName: z.intersection(
    ServerNameSchema,
    z.any().meta({ description: 'The name of the server to update. ' }),
  ),
  AttributeName: z.intersection(
    AttributeNameSchema,
    z.any().meta({ description: 'The name of the engine attribute to update. ' }),
  ),
  AttributeValue: z
    .intersection(
      AttributeValueSchema,
      z.any().meta({ description: 'The value to set for the attribute. ' }),
    )
    .exactOptional(),
})

export type UpdateServerEngineAttributesRequest = z.infer<
  typeof UpdateServerEngineAttributesRequestSchema
>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetOpsWorksCMV20161101AssociateNodeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorksCM_V2016_11_01.AssociateNode'),
  }),
  json: AssociateNodeRequestSchema,
  response: AssociateNodeResponseSchema,
})

export const postXAmzTargetOpsWorksCMV20161101CreateBackupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorksCM_V2016_11_01.CreateBackup'),
  }),
  json: CreateBackupRequestSchema,
  response: CreateBackupResponseSchema,
})

export const postXAmzTargetOpsWorksCMV20161101CreateServerHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorksCM_V2016_11_01.CreateServer'),
  }),
  json: CreateServerRequestSchema,
  response: CreateServerResponseSchema,
})

export const postXAmzTargetOpsWorksCMV20161101DeleteBackupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorksCM_V2016_11_01.DeleteBackup'),
  }),
  json: DeleteBackupRequestSchema,
  response: DeleteBackupResponseSchema,
})

export const postXAmzTargetOpsWorksCMV20161101DeleteServerHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorksCM_V2016_11_01.DeleteServer'),
  }),
  json: DeleteServerRequestSchema,
  response: DeleteServerResponseSchema,
})

export const postXAmzTargetOpsWorksCMV20161101DescribeAccountAttributesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorksCM_V2016_11_01.DescribeAccountAttributes'),
  }),
  json: DescribeAccountAttributesRequestSchema,
  response: DescribeAccountAttributesResponseSchema,
})

export const postXAmzTargetOpsWorksCMV20161101DescribeBackupsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorksCM_V2016_11_01.DescribeBackups'),
  }),
  json: DescribeBackupsRequestSchema,
  response: DescribeBackupsResponseSchema,
})

export const postXAmzTargetOpsWorksCMV20161101DescribeEventsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorksCM_V2016_11_01.DescribeEvents'),
  }),
  json: DescribeEventsRequestSchema,
  response: DescribeEventsResponseSchema,
})

export const postXAmzTargetOpsWorksCMV20161101DescribeNodeAssociationStatusHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorksCM_V2016_11_01.DescribeNodeAssociationStatus'),
  }),
  json: DescribeNodeAssociationStatusRequestSchema,
  response: DescribeNodeAssociationStatusResponseSchema,
})

export const postXAmzTargetOpsWorksCMV20161101DescribeServersHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorksCM_V2016_11_01.DescribeServers'),
  }),
  json: DescribeServersRequestSchema,
  response: DescribeServersResponseSchema,
})

export const postXAmzTargetOpsWorksCMV20161101DisassociateNodeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorksCM_V2016_11_01.DisassociateNode'),
  }),
  json: DisassociateNodeRequestSchema,
  response: DisassociateNodeResponseSchema,
})

export const postXAmzTargetOpsWorksCMV20161101ExportServerEngineAttributeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorksCM_V2016_11_01.ExportServerEngineAttribute'),
  }),
  json: ExportServerEngineAttributeRequestSchema,
  response: ExportServerEngineAttributeResponseSchema,
})

export const postXAmzTargetOpsWorksCMV20161101ListTagsForResourceHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorksCM_V2016_11_01.ListTagsForResource'),
  }),
  json: ListTagsForResourceRequestSchema,
  response: ListTagsForResourceResponseSchema,
})

export const postXAmzTargetOpsWorksCMV20161101RestoreServerHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorksCM_V2016_11_01.RestoreServer'),
  }),
  json: RestoreServerRequestSchema,
  response: RestoreServerResponseSchema,
})

export const postXAmzTargetOpsWorksCMV20161101StartMaintenanceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorksCM_V2016_11_01.StartMaintenance'),
  }),
  json: StartMaintenanceRequestSchema,
  response: StartMaintenanceResponseSchema,
})

export const postXAmzTargetOpsWorksCMV20161101TagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorksCM_V2016_11_01.TagResource'),
  }),
  json: TagResourceRequestSchema,
  response: TagResourceResponseSchema,
})

export const postXAmzTargetOpsWorksCMV20161101UntagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorksCM_V2016_11_01.UntagResource'),
  }),
  json: UntagResourceRequestSchema,
  response: UntagResourceResponseSchema,
})

export const postXAmzTargetOpsWorksCMV20161101UpdateServerHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorksCM_V2016_11_01.UpdateServer'),
  }),
  json: UpdateServerRequestSchema,
  response: UpdateServerResponseSchema,
})

export const postXAmzTargetOpsWorksCMV20161101UpdateServerEngineAttributesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorksCM_V2016_11_01.UpdateServerEngineAttributes'),
  }),
  json: UpdateServerEngineAttributesRequestSchema,
  response: UpdateServerEngineAttributesResponseSchema,
})
