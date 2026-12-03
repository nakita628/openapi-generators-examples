import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const StringsSchema = z.array(StringSchema)

export type Strings = z.infer<typeof StringsSchema>

export const AssignInstanceRequestSchema = z.object({
  InstanceId: z.intersection(StringSchema, z.any().meta({ description: 'The instance ID.' })),
  LayerIds: z.intersection(
    StringsSchema,
    z
      .any()
      .meta({
        description:
          'The layer ID, which must correspond to a custom layer. You cannot assign a registered instance to a built-in layer.',
      }),
  ),
})

export type AssignInstanceRequest = z.infer<typeof AssignInstanceRequestSchema>

export const ValidationExceptionSchema = z.any()

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const AssignVolumeRequestSchema = z.object({
  VolumeId: z.intersection(StringSchema, z.any().meta({ description: 'The volume ID.' })),
  InstanceId: z
    .intersection(StringSchema, z.any().meta({ description: 'The instance ID.' }))
    .exactOptional(),
})

export type AssignVolumeRequest = z.infer<typeof AssignVolumeRequestSchema>

export const AssociateElasticIpRequestSchema = z.object({
  ElasticIp: z.intersection(StringSchema, z.any().meta({ description: 'The Elastic IP address.' })),
  InstanceId: z
    .intersection(StringSchema, z.any().meta({ description: 'The instance ID.' }))
    .exactOptional(),
})

export type AssociateElasticIpRequest = z.infer<typeof AssociateElasticIpRequestSchema>

export const AttachElasticLoadBalancerRequestSchema = z.object({
  ElasticLoadBalancerName: z.intersection(
    StringSchema,
    z.any().meta({ description: "The Elastic Load Balancing instance's name." }),
  ),
  LayerId: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the layer to which the Elastic Load Balancing instance is to be attached.',
      }),
  ),
})

export type AttachElasticLoadBalancerRequest = z.infer<
  typeof AttachElasticLoadBalancerRequestSchema
>

export const CloneStackResultSchema = z
  .object({
    StackId: z
      .intersection(StringSchema, z.any().meta({ description: 'The cloned stack ID.' }))
      .exactOptional(),
  })
  .meta({ description: 'Contains the response to a <code>CloneStack</code> request.' })

export type CloneStackResult = z.infer<typeof CloneStackResultSchema>

export const StackAttributesSchema = z.record(z.string(), StringSchema)

export type StackAttributes = z.infer<typeof StackAttributesSchema>

export const StackConfigurationManagerSchema = z
  .object({
    Name: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name. This parameter must be set to "Chef".' }),
      )
      .exactOptional(),
    Version: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Chef version. This parameter must be set to 12, 11.10, or 11.4 for Linux stacks, and to 12.2 for Windows stacks. The default value for Linux stacks is 11.4.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the configuration manager.' })

export type StackConfigurationManager = z.infer<typeof StackConfigurationManagerSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const ChefConfigurationSchema = z
  .object({
    ManageBerkshelf: z
      .intersection(BooleanSchema, z.any().meta({ description: 'Whether to enable Berkshelf.' }))
      .exactOptional(),
    BerkshelfVersion: z
      .intersection(StringSchema, z.any().meta({ description: 'The Berkshelf version.' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes the Chef configuration.' })

export type ChefConfiguration = z.infer<typeof ChefConfigurationSchema>

export const SourceTypeSchema = z.enum(['git', 'svn', 'archive', 's3'])

export type SourceType = z.infer<typeof SourceTypeSchema>

export const SourceSchema = z
  .object({
    Type: z
      .intersection(SourceTypeSchema, z.any().meta({ description: 'The repository type.' }))
      .exactOptional(),
    Url: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The source URL. The following is an example of an Amazon S3 source URL: <code>https://s3.amazonaws.com/opsworks-demo-bucket/opsworks_cookbook_demo.tar.gz</code>.',
          }),
      )
      .exactOptional(),
    Username: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>This parameter depends on the repository type.</p> <ul> <li> <p>For Amazon S3 bundles, set <code>Username</code> to the appropriate IAM access key ID.</p> </li> <li> <p>For HTTP bundles, Git repositories, and Subversion repositories, set <code>Username</code> to the user name.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Password: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>When included in a request, the parameter depends on the repository type.</p> <ul> <li> <p>For Amazon S3 bundles, set <code>Password</code> to the appropriate IAM secret access key.</p> </li> <li> <p>For HTTP bundles and Subversion repositories, set <code>Password</code> to the password.</p> </li> </ul> <p>For more information on how to safely handle IAM credentials, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-access-keys-best-practices.html">https://docs.aws.amazon.com/general/latest/gr/aws-access-keys-best-practices.html</a>.</p> <p>In responses, AWS OpsWorks Stacks returns <code>*****FILTERED*****</code> instead of the actual value.</p>',
          }),
      )
      .exactOptional(),
    SshKey: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>In requests, the repository's SSH key.</p> <p>In responses, AWS OpsWorks Stacks returns <code>*****FILTERED*****</code> instead of the actual value.</p>",
          }),
      )
      .exactOptional(),
    Revision: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The application's version. AWS OpsWorks Stacks enables you to easily deploy new versions of an application. One of the simplest approaches is to have branches or revisions in your repository that represent different versions that can potentially be deployed.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the information required to retrieve an app or cookbook from a repository. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingapps-creating.html">Creating Apps</a> or <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingcookbook.html">Custom Recipes and Cookbooks</a>.',
  })

export type Source = z.infer<typeof SourceSchema>

export const RootDeviceTypeSchema = z.enum(['ebs', 'instance-store'])

export type RootDeviceType = z.infer<typeof RootDeviceTypeSchema>

export const CloneStackRequestSchema = z.object({
  SourceStackId: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The source stack ID.' }),
  ),
  Name: z
    .intersection(StringSchema, z.any().meta({ description: 'The cloned stack name.' }))
    .exactOptional(),
  Region: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The cloned stack AWS region, such as "ap-northeast-2". For more information about AWS regions, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html">Regions and Endpoints</a>.',
        }),
    )
    .exactOptional(),
  VpcId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The ID of the VPC that the cloned stack is to be launched into. It must be in the specified region. All instances are launched into this VPC, and you cannot change the ID later.</p> <ul> <li> <p>If your account supports EC2 Classic, the default value is no VPC.</p> </li> <li> <p>If your account does not support EC2 Classic, the default value is the default VPC for the specified region.</p> </li> </ul> <p>If the VPC ID corresponds to a default VPC and you have specified either the <code>DefaultAvailabilityZone</code> or the <code>DefaultSubnetId</code> parameter only, AWS OpsWorks Stacks infers the value of the other parameter. If you specify neither parameter, AWS OpsWorks Stacks sets these parameters to the first valid Availability Zone for the specified region and the corresponding default VPC subnet ID, respectively. </p> <p>If you specify a nondefault VPC ID, note the following:</p> <ul> <li> <p>It must belong to a VPC in your account that is in the specified region.</p> </li> <li> <p>You must specify a value for <code>DefaultSubnetId</code>.</p> </li> </ul> <p>For more information about how to use AWS OpsWorks Stacks with a VPC, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingstacks-vpc.html">Running a Stack in a VPC</a>. For more information about default VPC and EC2 Classic, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-supported-platforms.html">Supported Platforms</a>. </p>',
        }),
    )
    .exactOptional(),
  Attributes: z
    .intersection(
      StackAttributesSchema,
      z
        .any()
        .meta({
          description:
            'A list of stack attributes and values as key/value pairs to be added to the cloned stack.',
        }),
    )
    .exactOptional(),
  ServiceRoleArn: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          '<p>The stack AWS Identity and Access Management (IAM) role, which allows AWS OpsWorks Stacks to work with AWS resources on your behalf. You must set this parameter to the Amazon Resource Name (ARN) for an existing IAM role. If you create a stack by using the AWS OpsWorks Stacks console, it creates the role for you. You can obtain an existing stack\'s IAM ARN programmatically by calling <a>DescribePermissions</a>. For more information about IAM ARNs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">Using Identifiers</a>.</p> <note> <p>You must set this parameter to a valid service role ARN or the action will fail; there is no default value. You can specify the source stack\'s service role ARN, if you prefer, but you must do so explicitly.</p> </note>',
      }),
  ),
  DefaultInstanceProfileArn: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of an IAM profile that is the default profile for all of the stack\'s EC2 instances. For more information about IAM ARNs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">Using Identifiers</a>.',
        }),
    )
    .exactOptional(),
  DefaultOs: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The stack\'s operating system, which must be set to one of the following.</p> <ul> <li> <p>A supported Linux operating system: An Amazon Linux version, such as <code>Amazon Linux 2018.03</code>, <code>Amazon Linux 2017.09</code>, <code>Amazon Linux 2017.03</code>, <code>Amazon Linux 2016.09</code>, <code>Amazon Linux 2016.03</code>, <code>Amazon Linux 2015.09</code>, or <code>Amazon Linux 2015.03</code>.</p> </li> <li> <p>A supported Ubuntu operating system, such as <code>Ubuntu 16.04 LTS</code>, <code>Ubuntu 14.04 LTS</code>, or <code>Ubuntu 12.04 LTS</code>.</p> </li> <li> <p> <code>CentOS Linux 7</code> </p> </li> <li> <p> <code>Red Hat Enterprise Linux 7</code> </p> </li> <li> <p> <code>Microsoft Windows Server 2012 R2 Base</code>, <code>Microsoft Windows Server 2012 R2 with SQL Server Express</code>, <code>Microsoft Windows Server 2012 R2 with SQL Server Standard</code>, or <code>Microsoft Windows Server 2012 R2 with SQL Server Web</code>.</p> </li> <li> <p>A custom AMI: <code>Custom</code>. You specify the custom AMI you want to use when you create instances. For more information about how to use custom AMIs with OpsWorks, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-custom-ami.html">Using Custom AMIs</a>.</p> </li> </ul> <p>The default option is the parent stack\'s operating system. For more information about supported operating systems, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-os.html">AWS OpsWorks Stacks Operating Systems</a>.</p> <note> <p>You can specify a different Linux operating system for the cloned stack, but you cannot change from Linux to Windows or Windows to Linux.</p> </note>',
        }),
    )
    .exactOptional(),
  HostnameTheme: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>The stack's host name theme, with spaces are replaced by underscores. The theme is used to generate host names for the stack's instances. By default, <code>HostnameTheme</code> is set to <code>Layer_Dependent</code>, which creates host names by appending integers to the layer's short name. The other themes are:</p> <ul> <li> <p> <code>Baked_Goods</code> </p> </li> <li> <p> <code>Clouds</code> </p> </li> <li> <p> <code>Europe_Cities</code> </p> </li> <li> <p> <code>Fruits</code> </p> </li> <li> <p> <code>Greek_Deities_and_Titans</code> </p> </li> <li> <p> <code>Legendary_creatures_from_Japan</code> </p> </li> <li> <p> <code>Planets_and_Moons</code> </p> </li> <li> <p> <code>Roman_Deities</code> </p> </li> <li> <p> <code>Scottish_Islands</code> </p> </li> <li> <p> <code>US_Cities</code> </p> </li> <li> <p> <code>Wild_Cats</code> </p> </li> </ul> <p>To obtain a generated host name, call <code>GetHostNameSuggestion</code>, which returns a host name based on the current theme.</p>",
        }),
    )
    .exactOptional(),
  DefaultAvailabilityZone: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The cloned stack\'s default Availability Zone, which must be in the specified region. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html">Regions and Endpoints</a>. If you also specify a value for <code>DefaultSubnetId</code>, the subnet must be in the same zone. For more information, see the <code>VpcId</code> parameter description. ',
        }),
    )
    .exactOptional(),
  DefaultSubnetId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "The stack's default VPC subnet ID. This parameter is required if you specify a value for the <code>VpcId</code> parameter. All instances are launched into this subnet unless you specify otherwise when you create the instance. If you also specify a value for <code>DefaultAvailabilityZone</code>, the subnet must be in that zone. For information on default values and when this parameter is required, see the <code>VpcId</code> parameter description. ",
        }),
    )
    .exactOptional(),
  CustomJson: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>A string that contains user-defined, custom JSON. It is used to override the corresponding default stack configuration JSON values. The string should be in the following format:</p> <p> <code>"{\\"key1\\": \\"value1\\", \\"key2\\": \\"value2\\",...}"</code> </p> <p>For more information about custom JSON, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingstacks-json.html">Use Custom JSON to Modify the Stack Configuration Attributes</a> </p>',
        }),
    )
    .exactOptional(),
  ConfigurationManager: z
    .intersection(
      StackConfigurationManagerSchema,
      z
        .any()
        .meta({
          description:
            'The configuration manager. When you clone a stack we recommend that you use the configuration manager to specify the Chef version: 12, 11.10, or 11.4 for Linux stacks, or 12.2 for Windows stacks. The default value for Linux stacks is currently 12.',
        }),
    )
    .exactOptional(),
  ChefConfiguration: z
    .intersection(
      ChefConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'A <code>ChefConfiguration</code> object that specifies whether to enable Berkshelf and the Berkshelf version on Chef 11.10 stacks. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingstacks-creating.html">Create a New Stack</a>.',
        }),
    )
    .exactOptional(),
  UseCustomCookbooks: z
    .intersection(BooleanSchema, z.any().meta({ description: 'Whether to use custom cookbooks.' }))
    .exactOptional(),
  UseOpsworksSecurityGroups: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            '<p>Whether to associate the AWS OpsWorks Stacks built-in security groups with the stack\'s layers.</p> <p>AWS OpsWorks Stacks provides a standard set of built-in security groups, one for each layer, which are associated with layers by default. With <code>UseOpsworksSecurityGroups</code> you can instead provide your own custom security groups. <code>UseOpsworksSecurityGroups</code> has the following settings: </p> <ul> <li> <p>True - AWS OpsWorks Stacks automatically associates the appropriate built-in security group with each layer (default setting). You can associate additional security groups with a layer after you create it but you cannot delete the built-in security group.</p> </li> <li> <p>False - AWS OpsWorks Stacks does not associate built-in security groups with layers. You must create appropriate Amazon Elastic Compute Cloud (Amazon EC2) security groups and associate a security group with each layer that you create. However, you can still manually associate a built-in security group with a layer on creation; custom security groups are required only for those layers that need custom settings.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingstacks-creating.html">Create a New Stack</a>.</p>',
        }),
    )
    .exactOptional(),
  CustomCookbooksSource: z
    .intersection(
      SourceSchema,
      z
        .any()
        .meta({
          description:
            'Contains the information required to retrieve an app or cookbook from a repository. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingapps-creating.html">Adding Apps</a> or <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingcookbook.html">Cookbooks and Recipes</a>.',
        }),
    )
    .exactOptional(),
  DefaultSshKeyName: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A default Amazon EC2 key pair name. The default value is none. If you specify a key pair name, AWS OpsWorks installs the public key on the instance and you can use the private key with an SSH client to log in to the instance. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-ssh.html"> Using SSH to Communicate with an Instance</a> and <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/security-ssh-access.html"> Managing SSH Access</a>. You can override this setting by specifying a different key pair, or no key pair, when you <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-add.html"> create an instance</a>. ',
        }),
    )
    .exactOptional(),
  ClonePermissions: z
    .intersection(
      BooleanSchema,
      z.any().meta({ description: "Whether to clone the source stack's permissions." }),
    )
    .exactOptional(),
  CloneAppIds: z
    .intersection(
      StringsSchema,
      z
        .any()
        .meta({
          description: 'A list of source stack app IDs to be included in the cloned stack.',
        }),
    )
    .exactOptional(),
  DefaultRootDeviceType: z
    .intersection(
      RootDeviceTypeSchema,
      z
        .any()
        .meta({
          description:
            'The default root device type. This value is used by default for all instances in the cloned stack, but you can override it when you create an instance. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ComponentsAMIs.html#storage-for-the-root-device">Storage for the Root Device</a>.',
        }),
    )
    .exactOptional(),
  AgentVersion: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>The default AWS OpsWorks Stacks agent version. You have the following options:</p> <ul> <li> <p>Auto-update - Set this parameter to <code>LATEST</code>. AWS OpsWorks Stacks automatically installs new agent versions on the stack's instances as soon as they are available.</p> </li> <li> <p>Fixed version - Set this parameter to your preferred agent version. To update the agent version, you must edit the stack configuration and specify a new version. AWS OpsWorks Stacks then automatically installs that version on the stack's instances.</p> </li> </ul> <p>The default setting is <code>LATEST</code>. To specify an agent version, you must use the complete version number, not the abbreviated number shown on the console. For a list of available agent version numbers, call <a>DescribeAgentVersions</a>. AgentVersion cannot be set to Chef 12.2.</p> <note> <p>You can also specify an agent version when you create or update an instance, which overrides the stack's default setting.</p> </note>",
        }),
    )
    .exactOptional(),
})

export type CloneStackRequest = z.infer<typeof CloneStackRequestSchema>

export const CreateAppResultSchema = z
  .object({
    AppId: z
      .intersection(StringSchema, z.any().meta({ description: 'The app ID.' }))
      .exactOptional(),
  })
  .meta({ description: 'Contains the response to a <code>CreateApp</code> request.' })

export type CreateAppResult = z.infer<typeof CreateAppResultSchema>

export const DataSourceSchema = z
  .object({
    Type: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The data source's type, <code>AutoSelectOpsworksMysqlInstance</code>, <code>OpsworksMysqlInstance</code>, <code>RdsDbInstance</code>, or <code>None</code>.",
          }),
      )
      .exactOptional(),
    Arn: z
      .intersection(StringSchema, z.any().meta({ description: "The data source's ARN." }))
      .exactOptional(),
    DatabaseName: z
      .intersection(StringSchema, z.any().meta({ description: 'The database name.' }))
      .exactOptional(),
  })
  .meta({ description: "Describes an app's data source." })

export type DataSource = z.infer<typeof DataSourceSchema>

export const DataSourcesSchema = z.array(DataSourceSchema)

export type DataSources = z.infer<typeof DataSourcesSchema>

export const AppTypeSchema = z.enum([
  'aws-flow-ruby',
  'java',
  'rails',
  'php',
  'nodejs',
  'static',
  'other',
])

export type AppType = z.infer<typeof AppTypeSchema>

export const SslConfigurationSchema = z
  .object({
    Certificate: z.intersection(
      StringSchema,
      z.any().meta({ description: "The contents of the certificate's domain.crt file." }),
    ),
    PrivateKey: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: "The private key; the contents of the certificate's domain.kex file.",
        }),
    ),
    Chain: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Optional. Can be used to specify an intermediate certificate authority key or client authentication.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: "Describes an app's SSL configuration." })

export type SslConfiguration = z.infer<typeof SslConfigurationSchema>

export const AppAttributesSchema = z.record(z.string(), StringSchema)

export type AppAttributes = z.infer<typeof AppAttributesSchema>

export const EnvironmentVariableSchema = z
  .object({
    Key: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "(Required) The environment variable's name, which can consist of up to 64 characters and must be specified. The name can contain upper- and lowercase letters, numbers, and underscores (_), but it must start with a letter or underscore.",
        }),
    ),
    Value: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "(Optional) The environment variable's value, which can be left empty. If you specify a value, it can contain up to 256 characters, which must all be printable.",
        }),
    ),
    Secure: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              "(Optional) Whether the variable's value will be returned by the <a>DescribeApps</a> action. To conceal an environment variable's value, set <code>Secure</code> to <code>true</code>. <code>DescribeApps</code> then returns <code>*****FILTERED*****</code> instead of the actual value. The default value for <code>Secure</code> is <code>false</code>. ",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: "Represents an app's environment variable." })

export type EnvironmentVariable = z.infer<typeof EnvironmentVariableSchema>

export const EnvironmentVariablesSchema = z.array(EnvironmentVariableSchema)

export type EnvironmentVariables = z.infer<typeof EnvironmentVariablesSchema>

export const CreateAppRequestSchema = z.object({
  StackId: z.intersection(StringSchema, z.any().meta({ description: 'The stack ID.' })),
  Shortname: z
    .intersection(StringSchema, z.any().meta({ description: "The app's short name." }))
    .exactOptional(),
  Name: z.intersection(StringSchema, z.any().meta({ description: 'The app name.' })),
  Description: z
    .intersection(StringSchema, z.any().meta({ description: 'A description of the app.' }))
    .exactOptional(),
  DataSources: z
    .intersection(DataSourcesSchema, z.any().meta({ description: "The app's data source." }))
    .exactOptional(),
  Type: z.intersection(
    AppTypeSchema,
    z
      .any()
      .meta({
        description:
          "The app type. Each supported type is associated with a particular layer. For example, PHP applications are associated with a PHP layer. AWS OpsWorks Stacks deploys an application to those instances that are members of the corresponding layer. If your app isn't one of the standard types, or you prefer to implement your own Deploy recipes, specify <code>other</code>.",
      }),
  ),
  AppSource: z
    .intersection(
      SourceSchema,
      z
        .any()
        .meta({ description: 'A <code>Source</code> object that specifies the app repository.' }),
    )
    .exactOptional(),
  Domains: z
    .intersection(
      StringsSchema,
      z
        .any()
        .meta({
          description:
            "The app virtual host settings, with multiple domains separated by commas. For example: <code>'www.example.com, example.com'</code> ",
        }),
    )
    .exactOptional(),
  EnableSsl: z
    .intersection(
      BooleanSchema,
      z.any().meta({ description: 'Whether to enable SSL for the app.' }),
    )
    .exactOptional(),
  SslConfiguration: z
    .intersection(
      SslConfigurationSchema,
      z
        .any()
        .meta({
          description: 'An <code>SslConfiguration</code> object with the SSL configuration.',
        }),
    )
    .exactOptional(),
  Attributes: z
    .intersection(
      AppAttributesSchema,
      z
        .any()
        .meta({
          description:
            'One or more user-defined key/value pairs to be added to the stack attributes.',
        }),
    )
    .exactOptional(),
  Environment: z
    .intersection(
      EnvironmentVariablesSchema,
      z
        .any()
        .meta({
          description:
            '<p>An array of <code>EnvironmentVariable</code> objects that specify environment variables to be associated with the app. After you deploy the app, these variables are defined on the associated app server instance. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingapps-creating.html#workingapps-creating-environment"> Environment Variables</a>.</p> <p>There is no specific limit on the number of environment variables. However, the size of the associated data structure - which includes the variables\' names, values, and protected flag values - cannot exceed 20 KB. This limit should accommodate most if not all use cases. Exceeding it will cause an exception with the message, "Environment: is too large (maximum is 20KB)."</p> <note> <p>If you have specified one or more environment variables, you cannot modify the stack\'s Chef version.</p> </note>',
        }),
    )
    .exactOptional(),
})

export type CreateAppRequest = z.infer<typeof CreateAppRequestSchema>

export const CreateDeploymentResultSchema = z
  .object({
    DeploymentId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The deployment ID, which can be used with other requests to identify the deployment.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the response to a <code>CreateDeployment</code> request.' })

export type CreateDeploymentResult = z.infer<typeof CreateDeploymentResultSchema>

export const DeploymentCommandNameSchema = z.enum([
  'install_dependencies',
  'update_dependencies',
  'update_custom_cookbooks',
  'execute_recipes',
  'configure',
  'setup',
  'deploy',
  'rollback',
  'start',
  'stop',
  'restart',
  'undeploy',
])

export type DeploymentCommandName = z.infer<typeof DeploymentCommandNameSchema>

export const DeploymentCommandArgsSchema = z.record(z.string(), StringsSchema)

export type DeploymentCommandArgs = z.infer<typeof DeploymentCommandArgsSchema>

export const DeploymentCommandSchema = z
  .object({
    Name: z.intersection(
      DeploymentCommandNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the operation. You can specify only one command.</p> <p>For stacks, the following commands are available:</p> <ul> <li> <p> <code>execute_recipes</code>: Execute one or more recipes. To specify the recipes, set an <code>Args</code> parameter named <code>recipes</code> to the list of recipes to be executed. For example, to execute <code>phpapp::appsetup</code>, set <code>Args</code> to <code>{"recipes":["phpapp::appsetup"]}</code>.</p> </li> <li> <p> <code>install_dependencies</code>: Install the stack\'s dependencies.</p> </li> <li> <p> <code>update_custom_cookbooks</code>: Update the stack\'s custom cookbooks.</p> </li> <li> <p> <code>update_dependencies</code>: Update the stack\'s dependencies.</p> </li> </ul> <note> <p>The update_dependencies and install_dependencies commands are supported only for Linux instances. You can run the commands successfully on Windows instances, but they do nothing.</p> </note> <p>For apps, the following commands are available:</p> <ul> <li> <p> <code>deploy</code>: Deploy an app. Ruby on Rails apps have an optional <code>Args</code> parameter named <code>migrate</code>. Set <code>Args</code> to {"migrate":["true"]} to migrate the database. The default setting is {"migrate":["false"]}.</p> </li> <li> <p> <code>rollback</code> Roll the app back to the previous version. When you update an app, AWS OpsWorks Stacks stores the previous version, up to a maximum of five versions. You can use this command to roll an app back as many as four versions.</p> </li> <li> <p> <code>start</code>: Start the app\'s web or application server.</p> </li> <li> <p> <code>stop</code>: Stop the app\'s web or application server.</p> </li> <li> <p> <code>restart</code>: Restart the app\'s web or application server.</p> </li> <li> <p> <code>undeploy</code>: Undeploy the app.</p> </li> </ul>',
        }),
    ),
    Args: z
      .intersection(
        DeploymentCommandArgsSchema,
        z
          .any()
          .meta({
            description:
              '<p>The arguments of those commands that take arguments. It should be set to a JSON object with the following format:</p> <p> <code>{"arg_name1" : ["value1", "value2", ...], "arg_name2" : ["value1", "value2", ...], ...}</code> </p> <p>The <code>update_dependencies</code> command takes two arguments:</p> <ul> <li> <p> <code>upgrade_os_to</code> - Specifies the desired Amazon Linux version for instances whose OS you want to upgrade, such as <code>Amazon Linux 2016.09</code>. You must also set the <code>allow_reboot</code> argument to true.</p> </li> <li> <p> <code>allow_reboot</code> - Specifies whether to allow AWS OpsWorks Stacks to reboot the instances if necessary, after installing the updates. This argument can be set to either <code>true</code> or <code>false</code>. The default value is <code>false</code>.</p> </li> </ul> <p>For example, to upgrade an instance to Amazon Linux 2016.09, set <code>Args</code> to the following.</p> <p> <code> { "upgrade_os_to":["Amazon Linux 2016.09"], "allow_reboot":["true"] } </code> </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Used to specify a stack or deployment command.' })

export type DeploymentCommand = z.infer<typeof DeploymentCommandSchema>

export const CreateDeploymentRequestSchema = z.object({
  StackId: z.intersection(StringSchema, z.any().meta({ description: 'The stack ID.' })),
  AppId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The app ID. This parameter is required for app deployments, but not for other deployment commands.',
        }),
    )
    .exactOptional(),
  InstanceIds: z
    .intersection(
      StringsSchema,
      z.any().meta({ description: 'The instance IDs for the deployment targets.' }),
    )
    .exactOptional(),
  LayerIds: z
    .intersection(
      StringsSchema,
      z.any().meta({ description: 'The layer IDs for the deployment targets.' }),
    )
    .exactOptional(),
  Command: z.intersection(
    DeploymentCommandSchema,
    z
      .any()
      .meta({
        description:
          'A <code>DeploymentCommand</code> object that specifies the deployment command and any associated arguments.',
      }),
  ),
  Comment: z
    .intersection(StringSchema, z.any().meta({ description: 'A user-defined comment.' }))
    .exactOptional(),
  CustomJson: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>A string that contains user-defined, custom JSON. You can use this parameter to override some corresponding default stack configuration JSON values. The string should be in the following format:</p> <p> <code>"{\\"key1\\": \\"value1\\", \\"key2\\": \\"value2\\",...}"</code> </p> <p>For more information about custom JSON, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingstacks-json.html">Use Custom JSON to Modify the Stack Configuration Attributes</a> and <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingcookbook-json-override.html">Overriding Attributes With Custom JSON</a>.</p>',
        }),
    )
    .exactOptional(),
})

export type CreateDeploymentRequest = z.infer<typeof CreateDeploymentRequestSchema>

export const CreateInstanceResultSchema = z
  .object({
    InstanceId: z
      .intersection(StringSchema, z.any().meta({ description: 'The instance ID.' }))
      .exactOptional(),
  })
  .meta({ description: 'Contains the response to a <code>CreateInstance</code> request.' })

export type CreateInstanceResult = z.infer<typeof CreateInstanceResultSchema>

export const AutoScalingTypeSchema = z.enum(['load', 'timer'])

export type AutoScalingType = z.infer<typeof AutoScalingTypeSchema>

export const ArchitectureSchema = z.enum(['x86_64', 'i386'])

export type Architecture = z.infer<typeof ArchitectureSchema>

export const IntegerSchema = z.int()

export type Integer = z.infer<typeof IntegerSchema>

export const VolumeTypeSchema = z.enum(['gp2', 'io1', 'standard'])

export type VolumeType = z.infer<typeof VolumeTypeSchema>

export const EbsBlockDeviceSchema = z
  .object({
    SnapshotId: z
      .intersection(StringSchema, z.any().meta({ description: 'The snapshot ID.' }))
      .exactOptional(),
    Iops: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The number of I/O operations per second (IOPS) that the volume supports. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_EbsBlockDevice.html">EbsBlockDevice</a>.',
          }),
      )
      .exactOptional(),
    VolumeSize: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The volume size, in GiB. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_EbsBlockDevice.html">EbsBlockDevice</a>.',
          }),
      )
      .exactOptional(),
    VolumeType: z
      .intersection(
        VolumeTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The volume type. <code>gp2</code> for General Purpose (SSD) volumes, <code>io1</code> for Provisioned IOPS (SSD) volumes, <code>st1</code> for Throughput Optimized hard disk drives (HDD), <code>sc1</code> for Cold HDD,and <code>standard</code> for Magnetic volumes.</p> <p>If you specify the <code>io1</code> volume type, you must also specify a value for the <code>Iops</code> attribute. The maximum ratio of provisioned IOPS to requested volume size (in GiB) is 50:1. AWS uses the default volume size (in GiB) specified in the AMI attributes to set IOPS to 50 x (volume size).</p>',
          }),
      )
      .exactOptional(),
    DeleteOnTermination: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Whether the volume is deleted on instance termination.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes an Amazon EBS volume. This data type maps directly to the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_EbsBlockDevice.html">EbsBlockDevice</a> data type.',
  })

export type EbsBlockDevice = z.infer<typeof EbsBlockDeviceSchema>

export const BlockDeviceMappingSchema = z
  .object({
    DeviceName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The device name that is exposed to the instance, such as <code>/dev/sdh</code>. For the root device, you can use the explicit device name or you can set this parameter to <code>ROOT_DEVICE</code> and AWS OpsWorks Stacks will provide the correct device name.',
          }),
      )
      .exactOptional(),
    NoDevice: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "Suppresses the specified device included in the AMI's block device mapping.",
          }),
      )
      .exactOptional(),
    VirtualName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The virtual device name. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_BlockDeviceMapping.html">BlockDeviceMapping</a>.',
          }),
      )
      .exactOptional(),
    Ebs: z
      .intersection(
        EbsBlockDeviceSchema,
        z
          .any()
          .meta({
            description:
              'An <code>EBSBlockDevice</code> that defines how to configure an Amazon EBS volume when the instance is launched.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes a block device mapping. This data type maps directly to the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_BlockDeviceMapping.html">BlockDeviceMapping</a> data type. ',
  })

export type BlockDeviceMapping = z.infer<typeof BlockDeviceMappingSchema>

export const BlockDeviceMappingsSchema = z.array(BlockDeviceMappingSchema)

export type BlockDeviceMappings = z.infer<typeof BlockDeviceMappingsSchema>

export const CreateInstanceRequestSchema = z.object({
  StackId: z.intersection(StringSchema, z.any().meta({ description: 'The stack ID.' })),
  LayerIds: z.intersection(
    StringsSchema,
    z.any().meta({ description: "An array that contains the instance's layer IDs." }),
  ),
  InstanceType: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The instance type, such as <code>t2.micro</code>. For a list of supported instance types, open the stack in the console, choose <b>Instances</b>, and choose <b>+ Instance</b>. The <b>Size</b> list contains the currently supported types. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html">Instance Families and Types</a>. The parameter values that you use to specify the various types are in the <b>API Name</b> column of the <b>Available Instance Types</b> table.',
      }),
  ),
  AutoScalingType: z
    .intersection(
      AutoScalingTypeSchema,
      z
        .any()
        .meta({
          description:
            'For load-based or time-based instances, the type. Windows stacks can use only time-based instances.',
        }),
    )
    .exactOptional(),
  Hostname: z
    .intersection(StringSchema, z.any().meta({ description: 'The instance host name.' }))
    .exactOptional(),
  Os: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The instance\'s operating system, which must be set to one of the following.</p> <ul> <li> <p>A supported Linux operating system: An Amazon Linux version, such as <code>Amazon Linux 2018.03</code>, <code>Amazon Linux 2017.09</code>, <code>Amazon Linux 2017.03</code>, <code>Amazon Linux 2016.09</code>, <code>Amazon Linux 2016.03</code>, <code>Amazon Linux 2015.09</code>, or <code>Amazon Linux 2015.03</code>.</p> </li> <li> <p>A supported Ubuntu operating system, such as <code>Ubuntu 16.04 LTS</code>, <code>Ubuntu 14.04 LTS</code>, or <code>Ubuntu 12.04 LTS</code>.</p> </li> <li> <p> <code>CentOS Linux 7</code> </p> </li> <li> <p> <code>Red Hat Enterprise Linux 7</code> </p> </li> <li> <p>A supported Windows operating system, such as <code>Microsoft Windows Server 2012 R2 Base</code>, <code>Microsoft Windows Server 2012 R2 with SQL Server Express</code>, <code>Microsoft Windows Server 2012 R2 with SQL Server Standard</code>, or <code>Microsoft Windows Server 2012 R2 with SQL Server Web</code>.</p> </li> <li> <p>A custom AMI: <code>Custom</code>.</p> </li> </ul> <p>For more information about the supported operating systems, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-os.html">AWS OpsWorks Stacks Operating Systems</a>.</p> <p>The default option is the current Amazon Linux version. If you set this parameter to <code>Custom</code>, you must use the <a>CreateInstance</a> action\'s AmiId parameter to specify the custom AMI that you want to use. Block device mappings are not supported if the value is <code>Custom</code>. For more information about supported operating systems, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-os.html">Operating Systems</a>For more information about how to use custom AMIs with AWS OpsWorks Stacks, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-custom-ami.html">Using Custom AMIs</a>.</p>',
        }),
    )
    .exactOptional(),
  AmiId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>A custom AMI ID to be used to create the instance. The AMI should be based on one of the supported operating systems. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-custom-ami.html">Using Custom AMIs</a>.</p> <note> <p>If you specify a custom AMI, you must set <code>Os</code> to <code>Custom</code>.</p> </note>',
        }),
    )
    .exactOptional(),
  SshKeyName: z
    .intersection(
      StringSchema,
      z.any().meta({ description: "The instance's Amazon EC2 key-pair name." }),
    )
    .exactOptional(),
  AvailabilityZone: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The instance Availability Zone. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html">Regions and Endpoints</a>.',
        }),
    )
    .exactOptional(),
  VirtualizationType: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "The instance's virtualization type, <code>paravirtual</code> or <code>hvm</code>.",
        }),
    )
    .exactOptional(),
  SubnetId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "The ID of the instance's subnet. If the stack is running in a VPC, you can use this parameter to override the stack's default subnet ID value and direct AWS OpsWorks Stacks to launch the instance in a different subnet.",
        }),
    )
    .exactOptional(),
  Architecture: z
    .intersection(
      ArchitectureSchema,
      z
        .any()
        .meta({
          description:
            'The instance architecture. The default option is <code>x86_64</code>. Instance types do not necessarily support both architectures. For a list of the architectures that are supported by the different instance types, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html">Instance Families and Types</a>.',
        }),
    )
    .exactOptional(),
  RootDeviceType: z
    .intersection(
      RootDeviceTypeSchema,
      z
        .any()
        .meta({
          description:
            'The instance root device type. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ComponentsAMIs.html#storage-for-the-root-device">Storage for the Root Device</a>.',
        }),
    )
    .exactOptional(),
  BlockDeviceMappings: z
    .intersection(
      BlockDeviceMappingsSchema,
      z
        .any()
        .meta({
          description:
            'An array of <code>BlockDeviceMapping</code> objects that specify the instance\'s block devices. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/block-device-mapping-concepts.html">Block Device Mapping</a>. Note that block device mappings are not supported for custom AMIs.',
        }),
    )
    .exactOptional(),
  InstallUpdatesOnBoot: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            '<p>Whether to install operating system and package updates when the instance boots. The default value is <code>true</code>. To control when updates are installed, set this value to <code>false</code>. You must then update your instances manually by using <a>CreateDeployment</a> to run the <code>update_dependencies</code> stack command or by manually running <code>yum</code> (Amazon Linux) or <code>apt-get</code> (Ubuntu) on the instances. </p> <note> <p>We strongly recommend using the default value of <code>true</code> to ensure that your instances have the latest security updates.</p> </note>',
        }),
    )
    .exactOptional(),
  EbsOptimized: z
    .intersection(
      BooleanSchema,
      z.any().meta({ description: 'Whether to create an Amazon EBS-optimized instance.' }),
    )
    .exactOptional(),
  AgentVersion: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>The default AWS OpsWorks Stacks agent version. You have the following options:</p> <ul> <li> <p> <code>INHERIT</code> - Use the stack's default agent version setting.</p> </li> <li> <p> <i>version_number</i> - Use the specified agent version. This value overrides the stack's default setting. To update the agent version, edit the instance configuration and specify a new version. AWS OpsWorks Stacks then automatically installs that version on the instance.</p> </li> </ul> <p>The default setting is <code>INHERIT</code>. To specify an agent version, you must use the complete version number, not the abbreviated number shown on the console. For a list of available agent version numbers, call <a>DescribeAgentVersions</a>. AgentVersion cannot be set to Chef 12.2.</p>",
        }),
    )
    .exactOptional(),
  Tenancy: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The instance\'s tenancy option. The default option is no tenancy, or if the instance is running in a VPC, inherit tenancy settings from the VPC. The following are valid values for this parameter: <code>dedicated</code>, <code>default</code>, or <code>host</code>. Because there are costs associated with changes in tenancy options, we recommend that you research tenancy options before choosing them for your instances. For more information about dedicated hosts, see <a href="http://aws.amazon.com/ec2/dedicated-hosts/">Dedicated Hosts Overview</a> and <a href="http://aws.amazon.com/ec2/dedicated-hosts/">Amazon EC2 Dedicated Hosts</a>. For more information about dedicated instances, see <a href="https://docs.aws.amazon.com/AmazonVPC/latest/UserGuide/dedicated-instance.html">Dedicated Instances</a> and <a href="http://aws.amazon.com/ec2/purchasing-options/dedicated-instances/">Amazon EC2 Dedicated Instances</a>.',
        }),
    )
    .exactOptional(),
})

export type CreateInstanceRequest = z.infer<typeof CreateInstanceRequestSchema>

export const CreateLayerResultSchema = z
  .object({
    LayerId: z
      .intersection(StringSchema, z.any().meta({ description: 'The layer ID.' }))
      .exactOptional(),
  })
  .meta({ description: 'Contains the response to a <code>CreateLayer</code> request.' })

export type CreateLayerResult = z.infer<typeof CreateLayerResultSchema>

export const LayerTypeSchema = z.enum([
  'aws-flow-ruby',
  'ecs-cluster',
  'java-app',
  'lb',
  'web',
  'php-app',
  'rails-app',
  'nodejs-app',
  'memcached',
  'db-master',
  'monitoring-master',
  'custom',
])

export type LayerType = z.infer<typeof LayerTypeSchema>

export const LayerAttributesSchema = z.record(z.string(), StringSchema)

export type LayerAttributes = z.infer<typeof LayerAttributesSchema>

export const CloudWatchLogsTimeZoneSchema = z
  .enum(['LOCAL', 'UTC'])
  .meta({
    description:
      'The preferred time zone for logs streamed to CloudWatch Logs. Valid values are <code>LOCAL</code> and <code>UTC</code>, for Coordinated Universal Time.',
  })

export type CloudWatchLogsTimeZone = z.infer<typeof CloudWatchLogsTimeZoneSchema>

export const CloudWatchLogsInitialPositionSchema = z
  .enum(['start_of_file', 'end_of_file'])
  .meta({
    description:
      "Specifies where to start to read data (start_of_file or end_of_file). The default is start_of_file. It's only used if there is no state persisted for that log stream.",
  })

export type CloudWatchLogsInitialPosition = z.infer<typeof CloudWatchLogsInitialPositionSchema>

export const CloudWatchLogsEncodingSchema = z
  .enum([
    'ascii',
    'big5',
    'big5hkscs',
    'cp037',
    'cp424',
    'cp437',
    'cp500',
    'cp720',
    'cp737',
    'cp775',
    'cp850',
    'cp852',
    'cp855',
    'cp856',
    'cp857',
    'cp858',
    'cp860',
    'cp861',
    'cp862',
    'cp863',
    'cp864',
    'cp865',
    'cp866',
    'cp869',
    'cp874',
    'cp875',
    'cp932',
    'cp949',
    'cp950',
    'cp1006',
    'cp1026',
    'cp1140',
    'cp1250',
    'cp1251',
    'cp1252',
    'cp1253',
    'cp1254',
    'cp1255',
    'cp1256',
    'cp1257',
    'cp1258',
    'euc_jp',
    'euc_jis_2004',
    'euc_jisx0213',
    'euc_kr',
    'gb2312',
    'gbk',
    'gb18030',
    'hz',
    'iso2022_jp',
    'iso2022_jp_1',
    'iso2022_jp_2',
    'iso2022_jp_2004',
    'iso2022_jp_3',
    'iso2022_jp_ext',
    'iso2022_kr',
    'latin_1',
    'iso8859_2',
    'iso8859_3',
    'iso8859_4',
    'iso8859_5',
    'iso8859_6',
    'iso8859_7',
    'iso8859_8',
    'iso8859_9',
    'iso8859_10',
    'iso8859_13',
    'iso8859_14',
    'iso8859_15',
    'iso8859_16',
    'johab',
    'koi8_r',
    'koi8_u',
    'mac_cyrillic',
    'mac_greek',
    'mac_iceland',
    'mac_latin2',
    'mac_roman',
    'mac_turkish',
    'ptcp154',
    'shift_jis',
    'shift_jis_2004',
    'shift_jisx0213',
    'utf_32',
    'utf_32_be',
    'utf_32_le',
    'utf_16',
    'utf_16_be',
    'utf_16_le',
    'utf_7',
    'utf_8',
    'utf_8_sig',
  ])
  .meta({
    description:
      'Specifies the encoding of the log file so that the file can be read correctly. The default is <code>utf_8</code>. Encodings supported by Python <code>codecs.decode()</code> can be used here.',
  })

export type CloudWatchLogsEncoding = z.infer<typeof CloudWatchLogsEncodingSchema>

export const CloudWatchLogsLogStreamSchema = z
  .object({
    LogGroupName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "Specifies the destination log group. A log group is created automatically if it doesn't already exist. Log group names can be between 1 and 512 characters long. Allowed characters include a-z, A-Z, 0-9, '_' (underscore), '-' (hyphen), '/' (forward slash), and '.' (period).",
          }),
      )
      .exactOptional(),
    DatetimeFormat: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies how the time stamp is extracted from logs. For more information, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/AgentReference.html">CloudWatch Logs Agent Reference</a>.',
          }),
      )
      .exactOptional(),
    TimeZone: z
      .intersection(
        CloudWatchLogsTimeZoneSchema,
        z.any().meta({ description: 'Specifies the time zone of log event time stamps.' }),
      )
      .exactOptional(),
    File: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>Specifies log files that you want to push to CloudWatch Logs.</p> <p> <code>File</code> can point to a specific file or multiple files (by using wild card characters such as <code>/var/log/system.log*</code>). Only the latest file is pushed to CloudWatch Logs, based on file modification time. We recommend that you use wild card characters to specify a series of files of the same type, such as <code>access_log.2014-06-01-01</code>, <code>access_log.2014-06-01-02</code>, and so on by using a pattern like <code>access_log.*</code>. Don't use a wildcard to match multiple file types, such as <code>access_log_80</code> and <code>access_log_443</code>. To specify multiple, different file types, add another log stream entry to the configuration file, so that each log file type is stored in a different log group.</p> <p>Zipped files are not supported.</p>",
          }),
      )
      .exactOptional(),
    FileFingerprintLines: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "Specifies the range of lines for identifying a file. The valid values are one number, or two dash-delimited numbers, such as '1', '2-5'. The default value is '1', meaning the first line is used to calculate the fingerprint. Fingerprint lines are not sent to CloudWatch Logs unless all specified lines are available.",
          }),
      )
      .exactOptional(),
    MultiLineStartPattern: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'Specifies the pattern for identifying the start of a log message.',
          }),
      )
      .exactOptional(),
    InitialPosition: z
      .intersection(
        CloudWatchLogsInitialPositionSchema,
        z
          .any()
          .meta({
            description:
              'Specifies where to start to read data (start_of_file or end_of_file). The default is start_of_file. This setting is only used if there is no state persisted for that log stream.',
          }),
      )
      .exactOptional(),
    Encoding: z
      .intersection(
        CloudWatchLogsEncodingSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the encoding of the log file so that the file can be read correctly. The default is <code>utf_8</code>. Encodings supported by Python <code>codecs.decode()</code> can be used here.',
          }),
      )
      .exactOptional(),
    BufferDuration: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the time duration for the batching of log events. The minimum value is 5000ms and default value is 5000ms.',
          }),
      )
      .exactOptional(),
    BatchCount: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the max number of log events in a batch, up to 10000. The default value is 1000.',
          }),
      )
      .exactOptional(),
    BatchSize: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the maximum size of log events in a batch, in bytes, up to 1048576 bytes. The default value is 32768 bytes. This size is calculated as the sum of all event messages in UTF-8, plus 26 bytes for each log event.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the Amazon CloudWatch logs configuration for a layer. For detailed information about members of this data type, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/AgentReference.html">CloudWatch Logs Agent Reference</a>.',
  })

export type CloudWatchLogsLogStream = z.infer<typeof CloudWatchLogsLogStreamSchema>

export const CloudWatchLogsLogStreamsSchema = z
  .array(CloudWatchLogsLogStreamSchema)
  .meta({ description: 'Describes the Amazon CloudWatch logs configuration for a layer.' })

export type CloudWatchLogsLogStreams = z.infer<typeof CloudWatchLogsLogStreamsSchema>

export const CloudWatchLogsConfigurationSchema = z
  .object({
    Enabled: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Whether CloudWatch Logs is enabled for a layer.' }),
      )
      .exactOptional(),
    LogStreams: z
      .intersection(
        CloudWatchLogsLogStreamsSchema,
        z.any().meta({ description: 'A list of configuration options for CloudWatch Logs.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the Amazon CloudWatch logs configuration for a layer.' })

export type CloudWatchLogsConfiguration = z.infer<typeof CloudWatchLogsConfigurationSchema>

export const VolumeConfigurationSchema = z
  .object({
    MountPoint: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The volume mount point. For example "/dev/sdh".' }),
    ),
    RaidLevel: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The volume <a href="http://en.wikipedia.org/wiki/Standard_RAID_levels">RAID level</a>.',
          }),
      )
      .exactOptional(),
    NumberOfDisks: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'The number of disks in the volume.' }),
    ),
    Size: z.intersection(IntegerSchema, z.any().meta({ description: 'The volume size.' })),
    VolumeType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The volume type. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSVolumeTypes.html"> Amazon EBS Volume Types</a>.</p> <ul> <li> <p> <code>standard</code> - Magnetic. Magnetic volumes must have a minimum size of 1 GiB and a maximum size of 1024 GiB.</p> </li> <li> <p> <code>io1</code> - Provisioned IOPS (SSD). PIOPS volumes must have a minimum size of 4 GiB and a maximum size of 16384 GiB.</p> </li> <li> <p> <code>gp2</code> - General Purpose (SSD). General purpose volumes must have a minimum size of 1 GiB and a maximum size of 16384 GiB.</p> </li> <li> <p> <code>st1</code> - Throughput Optimized hard disk drive (HDD). Throughput optimized HDD volumes must have a minimum size of 500 GiB and a maximum size of 16384 GiB.</p> </li> <li> <p> <code>sc1</code> - Cold HDD. Cold HDD volumes must have a minimum size of 500 GiB and a maximum size of 16384 GiB.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Iops: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'For PIOPS volumes, the IOPS per disk.' }),
      )
      .exactOptional(),
    Encrypted: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether an Amazon EBS volume is encrypted. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSEncryption.html">Amazon EBS Encryption</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes an Amazon EBS volume configuration.' })

export type VolumeConfiguration = z.infer<typeof VolumeConfigurationSchema>

export const VolumeConfigurationsSchema = z.array(VolumeConfigurationSchema)

export type VolumeConfigurations = z.infer<typeof VolumeConfigurationsSchema>

export const RecipesSchema = z
  .object({
    Setup: z
      .intersection(
        StringsSchema,
        z
          .any()
          .meta({
            description:
              'An array of custom recipe names to be run following a <code>setup</code> event.',
          }),
      )
      .exactOptional(),
    Configure: z
      .intersection(
        StringsSchema,
        z
          .any()
          .meta({
            description:
              'An array of custom recipe names to be run following a <code>configure</code> event.',
          }),
      )
      .exactOptional(),
    Deploy: z
      .intersection(
        StringsSchema,
        z
          .any()
          .meta({
            description:
              'An array of custom recipe names to be run following a <code>deploy</code> event.',
          }),
      )
      .exactOptional(),
    Undeploy: z
      .intersection(
        StringsSchema,
        z
          .any()
          .meta({
            description:
              'An array of custom recipe names to be run following a <code>undeploy</code> event.',
          }),
      )
      .exactOptional(),
    Shutdown: z
      .intersection(
        StringsSchema,
        z
          .any()
          .meta({
            description:
              'An array of custom recipe names to be run following a <code>shutdown</code> event.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>AWS OpsWorks Stacks supports five lifecycle events: <b>setup</b>, <b>configuration</b>, <b>deploy</b>, <b>undeploy</b>, and <b>shutdown</b>. For each layer, AWS OpsWorks Stacks runs a set of standard recipes for each event. In addition, you can provide custom recipes for any or all layers and events. AWS OpsWorks Stacks runs custom event recipes after the standard recipes. <code>LayerCustomRecipes</code> specifies the custom recipes for a particular layer to be run in response to each of the five events. </p> <p>To specify a recipe, use the cookbook's directory name in the repository followed by two colons and the recipe name, which is the recipe's file name without the .rb extension. For example: phpapp2::dbsetup specifies the dbsetup.rb recipe in the repository's phpapp2 folder.</p>",
  })

export type Recipes = z.infer<typeof RecipesSchema>

export const ShutdownEventConfigurationSchema = z
  .object({
    ExecutionTimeout: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The time, in seconds, that AWS OpsWorks Stacks will wait after triggering a Shutdown event before shutting down an instance.',
          }),
      )
      .exactOptional(),
    DelayUntilElbConnectionsDrained: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Whether to enable Elastic Load Balancing connection draining. For more information, see <a href="https://docs.aws.amazon.com/ElasticLoadBalancing/latest/DeveloperGuide/TerminologyandKeyConcepts.html#conn-drain">Connection Draining</a> ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The Shutdown event configuration.' })

export type ShutdownEventConfiguration = z.infer<typeof ShutdownEventConfigurationSchema>

export const LifecycleEventConfigurationSchema = z
  .object({
    Shutdown: z
      .intersection(
        ShutdownEventConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'A <code>ShutdownEventConfiguration</code> object that specifies the Shutdown event configuration.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies the lifecycle event configuration' })

export type LifecycleEventConfiguration = z.infer<typeof LifecycleEventConfigurationSchema>

export const CreateLayerRequestSchema = z.object({
  StackId: z.intersection(StringSchema, z.any().meta({ description: 'The layer stack ID.' })),
  Type: z.intersection(
    LayerTypeSchema,
    z
      .any()
      .meta({
        description:
          'The layer type. A stack cannot have more than one built-in layer of the same type. It can have any number of custom layers. Built-in layers are not available in Chef 12 stacks.',
      }),
  ),
  Name: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The layer name, which is used by the console.' }),
  ),
  Shortname: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          "<p>For custom layers only, use this parameter to specify the layer's short name, which is used internally by AWS OpsWorks Stacks and by Chef recipes. The short name is also used as the name for the directory where your app files are installed. It can have a maximum of 200 characters, which are limited to the alphanumeric characters, '-', '_', and '.'.</p> <p>The built-in layers' short names are defined by AWS OpsWorks Stacks. For more information, see the <a href=\"https://docs.aws.amazon.com/opsworks/latest/userguide/layers.html\">Layer Reference</a>.</p>",
      }),
  ),
  Attributes: z
    .intersection(
      LayerAttributesSchema,
      z
        .any()
        .meta({
          description:
            "<p>One or more user-defined key-value pairs to be added to the stack attributes.</p> <p>To create a cluster layer, set the <code>EcsClusterArn</code> attribute to the cluster's ARN.</p>",
        }),
    )
    .exactOptional(),
  CloudWatchLogsConfiguration: z
    .intersection(
      CloudWatchLogsConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'Specifies CloudWatch Logs configuration options for the layer. For more information, see <a>CloudWatchLogsLogStream</a>.',
        }),
    )
    .exactOptional(),
  CustomInstanceProfileArn: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of an IAM profile to be used for the layer\'s EC2 instances. For more information about IAM ARNs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">Using Identifiers</a>.',
        }),
    )
    .exactOptional(),
  CustomJson: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A JSON-formatted string containing custom stack configuration and deployment attributes to be installed on the layer\'s instances. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingcookbook-json-override.html"> Using Custom JSON</a>. This feature is supported as of version 1.7.42 of the AWS CLI. ',
        }),
    )
    .exactOptional(),
  CustomSecurityGroupIds: z
    .intersection(
      StringsSchema,
      z.any().meta({ description: 'An array containing the layer custom security group IDs.' }),
    )
    .exactOptional(),
  Packages: z
    .intersection(
      StringsSchema,
      z
        .any()
        .meta({
          description:
            'An array of <code>Package</code> objects that describes the layer packages.',
        }),
    )
    .exactOptional(),
  VolumeConfigurations: z
    .intersection(
      VolumeConfigurationsSchema,
      z
        .any()
        .meta({
          description:
            "A <code>VolumeConfigurations</code> object that describes the layer's Amazon EBS volumes.",
        }),
    )
    .exactOptional(),
  EnableAutoHealing: z
    .intersection(
      BooleanSchema,
      z.any().meta({ description: 'Whether to disable auto healing for the layer.' }),
    )
    .exactOptional(),
  AutoAssignElasticIps: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Whether to automatically assign an <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/elastic-ip-addresses-eip.html">Elastic IP address</a> to the layer\'s instances. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinglayers-basics-edit.html">How to Edit a Layer</a>.',
        }),
    )
    .exactOptional(),
  AutoAssignPublicIps: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'For stacks that are running in a VPC, whether to automatically assign a public IP address to the layer\'s instances. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinglayers-basics-edit.html">How to Edit a Layer</a>.',
        }),
    )
    .exactOptional(),
  CustomRecipes: z
    .intersection(
      RecipesSchema,
      z
        .any()
        .meta({
          description:
            'A <code>LayerCustomRecipes</code> object that specifies the layer custom recipes.',
        }),
    )
    .exactOptional(),
  InstallUpdatesOnBoot: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            '<p>Whether to install operating system and package updates when the instance boots. The default value is <code>true</code>. To control when updates are installed, set this value to <code>false</code>. You must then update your instances manually by using <a>CreateDeployment</a> to run the <code>update_dependencies</code> stack command or by manually running <code>yum</code> (Amazon Linux) or <code>apt-get</code> (Ubuntu) on the instances. </p> <note> <p>To ensure that your instances have the latest security updates, we strongly recommend using the default value of <code>true</code>.</p> </note>',
        }),
    )
    .exactOptional(),
  UseEbsOptimizedInstances: z
    .intersection(
      BooleanSchema,
      z.any().meta({ description: 'Whether to use Amazon EBS-optimized instances.' }),
    )
    .exactOptional(),
  LifecycleEventConfiguration: z
    .intersection(
      LifecycleEventConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'A <code>LifeCycleEventConfiguration</code> object that you can use to configure the Shutdown event to specify an execution timeout and enable or disable Elastic Load Balancer connection draining.',
        }),
    )
    .exactOptional(),
})

export type CreateLayerRequest = z.infer<typeof CreateLayerRequestSchema>

export const CreateStackResultSchema = z
  .object({
    StackId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The stack ID, which is an opaque string that you use to identify the stack when performing actions such as <code>DescribeStacks</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the response to a <code>CreateStack</code> request.' })

export type CreateStackResult = z.infer<typeof CreateStackResultSchema>

export const CreateStackRequestSchema = z.object({
  Name: z.intersection(StringSchema, z.any().meta({ description: 'The stack name.' })),
  Region: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          '<p>The stack\'s AWS region, such as <code>ap-south-1</code>. For more information about Amazon regions, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html">Regions and Endpoints</a>.</p> <note> <p>In the AWS CLI, this API maps to the <code>--stack-region</code> parameter. If the <code>--stack-region</code> parameter and the AWS CLI common parameter <code>--region</code> are set to the same value, the stack uses a <i>regional</i> endpoint. If the <code>--stack-region</code> parameter is not set, but the AWS CLI <code>--region</code> parameter is, this also results in a stack with a <i>regional</i> endpoint. However, if the <code>--region</code> parameter is set to <code>us-east-1</code>, and the <code>--stack-region</code> parameter is set to one of the following, then the stack uses a legacy or <i>classic</i> region: <code>us-west-1, us-west-2, sa-east-1, eu-central-1, eu-west-1, ap-northeast-1, ap-southeast-1, ap-southeast-2</code>. In this case, the actual API endpoint of the stack is in <code>us-east-1</code>. Only the preceding regions are supported as classic regions in the <code>us-east-1</code> API endpoint. Because it is a best practice to choose the regional endpoint that is closest to where you manage AWS, we recommend that you use regional endpoints for new stacks. The AWS CLI common <code>--region</code> parameter always specifies a regional API endpoint; it cannot be used to specify a classic AWS OpsWorks Stacks region.</p> </note>',
      }),
  ),
  VpcId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The ID of the VPC that the stack is to be launched into. The VPC must be in the stack\'s region. All instances are launched into this VPC. You cannot change the ID later.</p> <ul> <li> <p>If your account supports EC2-Classic, the default value is <code>no VPC</code>.</p> </li> <li> <p>If your account does not support EC2-Classic, the default value is the default VPC for the specified region.</p> </li> </ul> <p>If the VPC ID corresponds to a default VPC and you have specified either the <code>DefaultAvailabilityZone</code> or the <code>DefaultSubnetId</code> parameter only, AWS OpsWorks Stacks infers the value of the other parameter. If you specify neither parameter, AWS OpsWorks Stacks sets these parameters to the first valid Availability Zone for the specified region and the corresponding default VPC subnet ID, respectively.</p> <p>If you specify a nondefault VPC ID, note the following:</p> <ul> <li> <p>It must belong to a VPC in your account that is in the specified region.</p> </li> <li> <p>You must specify a value for <code>DefaultSubnetId</code>.</p> </li> </ul> <p>For more information about how to use AWS OpsWorks Stacks with a VPC, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingstacks-vpc.html">Running a Stack in a VPC</a>. For more information about default VPC and EC2-Classic, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-supported-platforms.html">Supported Platforms</a>. </p>',
        }),
    )
    .exactOptional(),
  Attributes: z
    .intersection(
      StackAttributesSchema,
      z
        .any()
        .meta({
          description:
            'One or more user-defined key-value pairs to be added to the stack attributes.',
        }),
    )
    .exactOptional(),
  ServiceRoleArn: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The stack\'s AWS Identity and Access Management (IAM) role, which allows AWS OpsWorks Stacks to work with AWS resources on your behalf. You must set this parameter to the Amazon Resource Name (ARN) for an existing IAM role. For more information about IAM ARNs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">Using Identifiers</a>.',
      }),
  ),
  DefaultInstanceProfileArn: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of an IAM profile that is the default profile for all of the stack\'s EC2 instances. For more information about IAM ARNs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">Using Identifiers</a>.',
      }),
  ),
  DefaultOs: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The stack\'s default operating system, which is installed on every instance unless you specify a different operating system when you create the instance. You can specify one of the following.</p> <ul> <li> <p>A supported Linux operating system: An Amazon Linux version, such as <code>Amazon Linux 2018.03</code>, <code>Amazon Linux 2017.09</code>, <code>Amazon Linux 2017.03</code>, <code>Amazon Linux 2016.09</code>, <code>Amazon Linux 2016.03</code>, <code>Amazon Linux 2015.09</code>, or <code>Amazon Linux 2015.03</code>.</p> </li> <li> <p>A supported Ubuntu operating system, such as <code>Ubuntu 16.04 LTS</code>, <code>Ubuntu 14.04 LTS</code>, or <code>Ubuntu 12.04 LTS</code>.</p> </li> <li> <p> <code>CentOS Linux 7</code> </p> </li> <li> <p> <code>Red Hat Enterprise Linux 7</code> </p> </li> <li> <p>A supported Windows operating system, such as <code>Microsoft Windows Server 2012 R2 Base</code>, <code>Microsoft Windows Server 2012 R2 with SQL Server Express</code>, <code>Microsoft Windows Server 2012 R2 with SQL Server Standard</code>, or <code>Microsoft Windows Server 2012 R2 with SQL Server Web</code>.</p> </li> <li> <p>A custom AMI: <code>Custom</code>. You specify the custom AMI you want to use when you create instances. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-custom-ami.html"> Using Custom AMIs</a>.</p> </li> </ul> <p>The default option is the current Amazon Linux version. For more information about supported operating systems, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-os.html">AWS OpsWorks Stacks Operating Systems</a>.</p>',
        }),
    )
    .exactOptional(),
  HostnameTheme: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>The stack's host name theme, with spaces replaced by underscores. The theme is used to generate host names for the stack's instances. By default, <code>HostnameTheme</code> is set to <code>Layer_Dependent</code>, which creates host names by appending integers to the layer's short name. The other themes are:</p> <ul> <li> <p> <code>Baked_Goods</code> </p> </li> <li> <p> <code>Clouds</code> </p> </li> <li> <p> <code>Europe_Cities</code> </p> </li> <li> <p> <code>Fruits</code> </p> </li> <li> <p> <code>Greek_Deities_and_Titans</code> </p> </li> <li> <p> <code>Legendary_creatures_from_Japan</code> </p> </li> <li> <p> <code>Planets_and_Moons</code> </p> </li> <li> <p> <code>Roman_Deities</code> </p> </li> <li> <p> <code>Scottish_Islands</code> </p> </li> <li> <p> <code>US_Cities</code> </p> </li> <li> <p> <code>Wild_Cats</code> </p> </li> </ul> <p>To obtain a generated host name, call <code>GetHostNameSuggestion</code>, which returns a host name based on the current theme.</p>",
        }),
    )
    .exactOptional(),
  DefaultAvailabilityZone: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The stack\'s default Availability Zone, which must be in the specified region. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html">Regions and Endpoints</a>. If you also specify a value for <code>DefaultSubnetId</code>, the subnet must be in the same zone. For more information, see the <code>VpcId</code> parameter description. ',
        }),
    )
    .exactOptional(),
  DefaultSubnetId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "The stack's default VPC subnet ID. This parameter is required if you specify a value for the <code>VpcId</code> parameter. All instances are launched into this subnet unless you specify otherwise when you create the instance. If you also specify a value for <code>DefaultAvailabilityZone</code>, the subnet must be in that zone. For information on default values and when this parameter is required, see the <code>VpcId</code> parameter description. ",
        }),
    )
    .exactOptional(),
  CustomJson: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>A string that contains user-defined, custom JSON. It can be used to override the corresponding default stack configuration attribute values or to pass data to recipes. The string should be in the following format:</p> <p> <code>"{\\"key1\\": \\"value1\\", \\"key2\\": \\"value2\\",...}"</code> </p> <p>For more information about custom JSON, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingstacks-json.html">Use Custom JSON to Modify the Stack Configuration Attributes</a>.</p>',
        }),
    )
    .exactOptional(),
  ConfigurationManager: z
    .intersection(
      StackConfigurationManagerSchema,
      z
        .any()
        .meta({
          description:
            'The configuration manager. When you create a stack we recommend that you use the configuration manager to specify the Chef version: 12, 11.10, or 11.4 for Linux stacks, or 12.2 for Windows stacks. The default value for Linux stacks is currently 12.',
        }),
    )
    .exactOptional(),
  ChefConfiguration: z
    .intersection(
      ChefConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'A <code>ChefConfiguration</code> object that specifies whether to enable Berkshelf and the Berkshelf version on Chef 11.10 stacks. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingstacks-creating.html">Create a New Stack</a>.',
        }),
    )
    .exactOptional(),
  UseCustomCookbooks: z
    .intersection(
      BooleanSchema,
      z.any().meta({ description: 'Whether the stack uses custom cookbooks.' }),
    )
    .exactOptional(),
  UseOpsworksSecurityGroups: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            '<p>Whether to associate the AWS OpsWorks Stacks built-in security groups with the stack\'s layers.</p> <p>AWS OpsWorks Stacks provides a standard set of built-in security groups, one for each layer, which are associated with layers by default. With <code>UseOpsworksSecurityGroups</code> you can instead provide your own custom security groups. <code>UseOpsworksSecurityGroups</code> has the following settings: </p> <ul> <li> <p>True - AWS OpsWorks Stacks automatically associates the appropriate built-in security group with each layer (default setting). You can associate additional security groups with a layer after you create it, but you cannot delete the built-in security group.</p> </li> <li> <p>False - AWS OpsWorks Stacks does not associate built-in security groups with layers. You must create appropriate EC2 security groups and associate a security group with each layer that you create. However, you can still manually associate a built-in security group with a layer on creation; custom security groups are required only for those layers that need custom settings.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingstacks-creating.html">Create a New Stack</a>.</p>',
        }),
    )
    .exactOptional(),
  CustomCookbooksSource: z
    .intersection(
      SourceSchema,
      z
        .any()
        .meta({
          description:
            'Contains the information required to retrieve an app or cookbook from a repository. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingapps-creating.html">Adding Apps</a> or <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingcookbook.html">Cookbooks and Recipes</a>.',
        }),
    )
    .exactOptional(),
  DefaultSshKeyName: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A default Amazon EC2 key pair name. The default value is none. If you specify a key pair name, AWS OpsWorks installs the public key on the instance and you can use the private key with an SSH client to log in to the instance. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-ssh.html"> Using SSH to Communicate with an Instance</a> and <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/security-ssh-access.html"> Managing SSH Access</a>. You can override this setting by specifying a different key pair, or no key pair, when you <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-add.html"> create an instance</a>. ',
        }),
    )
    .exactOptional(),
  DefaultRootDeviceType: z
    .intersection(
      RootDeviceTypeSchema,
      z
        .any()
        .meta({
          description:
            'The default root device type. This value is the default for all instances in the stack, but you can override it when you create an instance. The default option is <code>instance-store</code>. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ComponentsAMIs.html#storage-for-the-root-device">Storage for the Root Device</a>.',
        }),
    )
    .exactOptional(),
  AgentVersion: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>The default AWS OpsWorks Stacks agent version. You have the following options:</p> <ul> <li> <p>Auto-update - Set this parameter to <code>LATEST</code>. AWS OpsWorks Stacks automatically installs new agent versions on the stack's instances as soon as they are available.</p> </li> <li> <p>Fixed version - Set this parameter to your preferred agent version. To update the agent version, you must edit the stack configuration and specify a new version. AWS OpsWorks Stacks then automatically installs that version on the stack's instances.</p> </li> </ul> <p>The default setting is the most recent release of the agent. To specify an agent version, you must use the complete version number, not the abbreviated number shown on the console. For a list of available agent version numbers, call <a>DescribeAgentVersions</a>. AgentVersion cannot be set to Chef 12.2.</p> <note> <p>You can also specify an agent version when you create or update an instance, which overrides the stack's default setting.</p> </note>",
        }),
    )
    .exactOptional(),
})

export type CreateStackRequest = z.infer<typeof CreateStackRequestSchema>

export const CreateUserProfileResultSchema = z
  .object({
    IamUserArn: z
      .intersection(StringSchema, z.any().meta({ description: "The user's IAM ARN." }))
      .exactOptional(),
  })
  .meta({ description: 'Contains the response to a <code>CreateUserProfile</code> request.' })

export type CreateUserProfileResult = z.infer<typeof CreateUserProfileResultSchema>

export const CreateUserProfileRequestSchema = z.object({
  IamUserArn: z.intersection(
    StringSchema,
    z.any().meta({ description: "The user's IAM ARN; this can also be a federated user's ARN." }),
  ),
  SshUsername: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "The user's SSH user name. The allowable characters are [a-z], [A-Z], [0-9], '-', and '_'. If the specified name includes other punctuation marks, AWS OpsWorks Stacks removes them. For example, <code>my.name</code> will be changed to <code>myname</code>. If you do not specify an SSH user name, AWS OpsWorks Stacks generates one from the IAM user name. ",
        }),
    )
    .exactOptional(),
  SshPublicKey: z
    .intersection(StringSchema, z.any().meta({ description: "The user's public SSH key." }))
    .exactOptional(),
  AllowSelfManagement: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Whether users can specify their own SSH public key through the My Settings page. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/security-settingsshkey.html">Setting an IAM User\'s Public SSH Key</a>.',
        }),
    )
    .exactOptional(),
})

export type CreateUserProfileRequest = z.infer<typeof CreateUserProfileRequestSchema>

export const DeleteAppRequestSchema = z.object({
  AppId: z.intersection(StringSchema, z.any().meta({ description: 'The app ID.' })),
})

export type DeleteAppRequest = z.infer<typeof DeleteAppRequestSchema>

export const DeleteInstanceRequestSchema = z.object({
  InstanceId: z.intersection(StringSchema, z.any().meta({ description: 'The instance ID.' })),
  DeleteElasticIp: z
    .intersection(
      BooleanSchema,
      z.any().meta({ description: 'Whether to delete the instance Elastic IP address.' }),
    )
    .exactOptional(),
  DeleteVolumes: z
    .intersection(
      BooleanSchema,
      z.any().meta({ description: "Whether to delete the instance's Amazon EBS volumes." }),
    )
    .exactOptional(),
})

export type DeleteInstanceRequest = z.infer<typeof DeleteInstanceRequestSchema>

export const DeleteLayerRequestSchema = z.object({
  LayerId: z.intersection(StringSchema, z.any().meta({ description: 'The layer ID.' })),
})

export type DeleteLayerRequest = z.infer<typeof DeleteLayerRequestSchema>

export const DeleteStackRequestSchema = z.object({
  StackId: z.intersection(StringSchema, z.any().meta({ description: 'The stack ID.' })),
})

export type DeleteStackRequest = z.infer<typeof DeleteStackRequestSchema>

export const DeleteUserProfileRequestSchema = z.object({
  IamUserArn: z.intersection(
    StringSchema,
    z.any().meta({ description: "The user's IAM ARN. This can also be a federated user's ARN." }),
  ),
})

export type DeleteUserProfileRequest = z.infer<typeof DeleteUserProfileRequestSchema>

export const DeregisterEcsClusterRequestSchema = z.object({
  EcsClusterArn: z.intersection(
    StringSchema,
    z.any().meta({ description: "The cluster's Amazon Resource Number (ARN)." }),
  ),
})

export type DeregisterEcsClusterRequest = z.infer<typeof DeregisterEcsClusterRequestSchema>

export const DeregisterElasticIpRequestSchema = z.object({
  ElasticIp: z.intersection(StringSchema, z.any().meta({ description: 'The Elastic IP address.' })),
})

export type DeregisterElasticIpRequest = z.infer<typeof DeregisterElasticIpRequestSchema>

export const DeregisterInstanceRequestSchema = z.object({
  InstanceId: z.intersection(StringSchema, z.any().meta({ description: 'The instance ID.' })),
})

export type DeregisterInstanceRequest = z.infer<typeof DeregisterInstanceRequestSchema>

export const DeregisterRdsDbInstanceRequestSchema = z.object({
  RdsDbInstanceArn: z.intersection(
    StringSchema,
    z.any().meta({ description: "The Amazon RDS instance's ARN." }),
  ),
})

export type DeregisterRdsDbInstanceRequest = z.infer<typeof DeregisterRdsDbInstanceRequestSchema>

export const DeregisterVolumeRequestSchema = z.object({
  VolumeId: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The AWS OpsWorks Stacks volume ID, which is the GUID that AWS OpsWorks Stacks assigned to the instance when you registered the volume with the stack, not the Amazon EC2 volume ID.',
      }),
  ),
})

export type DeregisterVolumeRequest = z.infer<typeof DeregisterVolumeRequestSchema>

export const AgentVersionSchema = z
  .object({
    Version: z
      .intersection(StringSchema, z.any().meta({ description: 'The agent version.' }))
      .exactOptional(),
    ConfigurationManager: z
      .intersection(
        StackConfigurationManagerSchema,
        z.any().meta({ description: 'The configuration manager.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes an agent version.' })

export type AgentVersion = z.infer<typeof AgentVersionSchema>

export const AgentVersionsSchema = z.array(AgentVersionSchema)

export type AgentVersions = z.infer<typeof AgentVersionsSchema>

export const DescribeAgentVersionsResultSchema = z
  .object({
    AgentVersions: z
      .intersection(
        AgentVersionsSchema,
        z
          .any()
          .meta({
            description:
              'The agent versions for the specified stack or configuration manager. Note that this value is the complete version number, not the abbreviated number used by the console.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the response to a <code>DescribeAgentVersions</code> request.' })

export type DescribeAgentVersionsResult = z.infer<typeof DescribeAgentVersionsResultSchema>

export const DescribeAgentVersionsRequestSchema = z.object({
  StackId: z
    .intersection(StringSchema, z.any().meta({ description: 'The stack ID.' }))
    .exactOptional(),
  ConfigurationManager: z
    .intersection(
      StackConfigurationManagerSchema,
      z.any().meta({ description: 'The configuration manager.' }),
    )
    .exactOptional(),
})

export type DescribeAgentVersionsRequest = z.infer<typeof DescribeAgentVersionsRequestSchema>

export const AppSchema = z
  .object({
    AppId: z
      .intersection(StringSchema, z.any().meta({ description: 'The app ID.' }))
      .exactOptional(),
    StackId: z
      .intersection(StringSchema, z.any().meta({ description: 'The app stack ID.' }))
      .exactOptional(),
    Shortname: z
      .intersection(StringSchema, z.any().meta({ description: "The app's short name." }))
      .exactOptional(),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The app name.' }))
      .exactOptional(),
    Description: z
      .intersection(StringSchema, z.any().meta({ description: 'A description of the app.' }))
      .exactOptional(),
    DataSources: z
      .intersection(DataSourcesSchema, z.any().meta({ description: "The app's data sources." }))
      .exactOptional(),
    Type: z
      .intersection(AppTypeSchema, z.any().meta({ description: 'The app type.' }))
      .exactOptional(),
    AppSource: z
      .intersection(
        SourceSchema,
        z
          .any()
          .meta({ description: 'A <code>Source</code> object that describes the app repository.' }),
      )
      .exactOptional(),
    Domains: z
      .intersection(
        StringsSchema,
        z
          .any()
          .meta({
            description:
              "The app vhost settings with multiple domains separated by commas. For example: <code>'www.example.com, example.com'</code> ",
          }),
      )
      .exactOptional(),
    EnableSsl: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Whether to enable SSL for the app.' }),
      )
      .exactOptional(),
    SslConfiguration: z
      .intersection(
        SslConfigurationSchema,
        z
          .any()
          .meta({
            description: 'An <code>SslConfiguration</code> object with the SSL configuration.',
          }),
      )
      .exactOptional(),
    Attributes: z
      .intersection(AppAttributesSchema, z.any().meta({ description: 'The stack attributes.' }))
      .exactOptional(),
    CreatedAt: z
      .intersection(StringSchema, z.any().meta({ description: 'When the app was created.' }))
      .exactOptional(),
    Environment: z
      .intersection(
        EnvironmentVariablesSchema,
        z
          .any()
          .meta({
            description:
              '<p>An array of <code>EnvironmentVariable</code> objects that specify environment variables to be associated with the app. After you deploy the app, these variables are defined on the associated app server instances. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingapps-creating.html#workingapps-creating-environment"> Environment Variables</a>. </p> <note> <p>There is no specific limit on the number of environment variables. However, the size of the associated data structure - which includes the variable names, values, and protected flag values - cannot exceed 20 KB. This limit should accommodate most if not all use cases, but if you do exceed it, you will cause an exception (API) with an "Environment: is too large (maximum is 20 KB)" message.</p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A description of the app.' })

export type App = z.infer<typeof AppSchema>

export const AppsSchema = z.array(AppSchema)

export type Apps = z.infer<typeof AppsSchema>

export const DescribeAppsResultSchema = z
  .object({
    Apps: z
      .intersection(
        AppsSchema,
        z
          .any()
          .meta({
            description: 'An array of <code>App</code> objects that describe the specified apps. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the response to a <code>DescribeApps</code> request.' })

export type DescribeAppsResult = z.infer<typeof DescribeAppsResultSchema>

export const DescribeAppsRequestSchema = z.object({
  StackId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The app stack ID. If you use this parameter, <code>DescribeApps</code> returns a description of the apps in the specified stack.',
        }),
    )
    .exactOptional(),
  AppIds: z
    .intersection(
      StringsSchema,
      z
        .any()
        .meta({
          description:
            'An array of app IDs for the apps to be described. If you use this parameter, <code>DescribeApps</code> returns a description of the specified apps. Otherwise, it returns a description of every app.',
        }),
    )
    .exactOptional(),
})

export type DescribeAppsRequest = z.infer<typeof DescribeAppsRequestSchema>

export const DateTimeSchema = z.string()

export type DateTime = z.infer<typeof DateTimeSchema>

export const CommandSchema = z
  .object({
    CommandId: z
      .intersection(StringSchema, z.any().meta({ description: 'The command ID.' }))
      .exactOptional(),
    InstanceId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ID of the instance where the command was executed.' }),
      )
      .exactOptional(),
    DeploymentId: z
      .intersection(StringSchema, z.any().meta({ description: 'The command deployment ID.' }))
      .exactOptional(),
    CreatedAt: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'Date and time when the command was run.' }),
      )
      .exactOptional(),
    AcknowledgedAt: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'Date and time when the command was acknowledged.' }),
      )
      .exactOptional(),
    CompletedAt: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'Date when the command completed.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The command status:</p> <ul> <li> <p>failed</p> </li> <li> <p>successful</p> </li> <li> <p>skipped</p> </li> <li> <p>pending</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ExitCode: z
      .intersection(IntegerSchema, z.any().meta({ description: 'The command exit code.' }))
      .exactOptional(),
    LogUrl: z
      .intersection(StringSchema, z.any().meta({ description: 'The URL of the command log.' }))
      .exactOptional(),
    Type: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The command type:</p> <ul> <li> <p> <code>configure</code> </p> </li> <li> <p> <code>deploy</code> </p> </li> <li> <p> <code>execute_recipes</code> </p> </li> <li> <p> <code>install_dependencies</code> </p> </li> <li> <p> <code>restart</code> </p> </li> <li> <p> <code>rollback</code> </p> </li> <li> <p> <code>setup</code> </p> </li> <li> <p> <code>start</code> </p> </li> <li> <p> <code>stop</code> </p> </li> <li> <p> <code>undeploy</code> </p> </li> <li> <p> <code>update_custom_cookbooks</code> </p> </li> <li> <p> <code>update_dependencies</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a command.' })

export type Command = z.infer<typeof CommandSchema>

export const CommandsSchema = z.array(CommandSchema)

export type Commands = z.infer<typeof CommandsSchema>

export const DescribeCommandsResultSchema = z
  .object({
    Commands: z
      .intersection(
        CommandsSchema,
        z
          .any()
          .meta({
            description:
              'An array of <code>Command</code> objects that describe each of the specified commands.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the response to a <code>DescribeCommands</code> request.' })

export type DescribeCommandsResult = z.infer<typeof DescribeCommandsResultSchema>

export const DescribeCommandsRequestSchema = z.object({
  DeploymentId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The deployment ID. If you include this parameter, <code>DescribeCommands</code> returns a description of the commands associated with the specified deployment.',
        }),
    )
    .exactOptional(),
  InstanceId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The instance ID. If you include this parameter, <code>DescribeCommands</code> returns a description of the commands associated with the specified instance.',
        }),
    )
    .exactOptional(),
  CommandIds: z
    .intersection(
      StringsSchema,
      z
        .any()
        .meta({
          description:
            'An array of command IDs. If you include this parameter, <code>DescribeCommands</code> returns a description of the specified commands. Otherwise, it returns a description of every command.',
        }),
    )
    .exactOptional(),
})

export type DescribeCommandsRequest = z.infer<typeof DescribeCommandsRequestSchema>

export const DeploymentSchema = z
  .object({
    DeploymentId: z
      .intersection(StringSchema, z.any().meta({ description: 'The deployment ID.' }))
      .exactOptional(),
    StackId: z
      .intersection(StringSchema, z.any().meta({ description: 'The stack ID.' }))
      .exactOptional(),
    AppId: z
      .intersection(StringSchema, z.any().meta({ description: 'The app ID.' }))
      .exactOptional(),
    CreatedAt: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'Date when the deployment was created.' }),
      )
      .exactOptional(),
    CompletedAt: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'Date when the deployment completed.' }),
      )
      .exactOptional(),
    Duration: z
      .intersection(IntegerSchema, z.any().meta({ description: 'The deployment duration.' }))
      .exactOptional(),
    IamUserArn: z
      .intersection(StringSchema, z.any().meta({ description: "The user's IAM ARN." }))
      .exactOptional(),
    Comment: z
      .intersection(StringSchema, z.any().meta({ description: 'A user-defined comment.' }))
      .exactOptional(),
    Command: z
      .intersection(
        DeploymentCommandSchema,
        z.any().meta({ description: 'Used to specify a stack or deployment command.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The deployment status:</p> <ul> <li> <p>running</p> </li> <li> <p>successful</p> </li> <li> <p>failed</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    CustomJson: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>A string that contains user-defined custom JSON. It can be used to override the corresponding default stack configuration attribute values for stack or to pass data to recipes. The string should be in the following format:</p> <p> <code>"{\\"key1\\": \\"value1\\", \\"key2\\": \\"value2\\",...}"</code> </p> <p>For more information on custom JSON, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingstacks-json.html">Use Custom JSON to Modify the Stack Configuration Attributes</a>.</p>',
          }),
      )
      .exactOptional(),
    InstanceIds: z
      .intersection(
        StringsSchema,
        z.any().meta({ description: 'The IDs of the target instances.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a deployment of a stack or app.' })

export type Deployment = z.infer<typeof DeploymentSchema>

export const DeploymentsSchema = z.array(DeploymentSchema)

export type Deployments = z.infer<typeof DeploymentsSchema>

export const DescribeDeploymentsResultSchema = z
  .object({
    Deployments: z
      .intersection(
        DeploymentsSchema,
        z
          .any()
          .meta({
            description:
              'An array of <code>Deployment</code> objects that describe the deployments.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the response to a <code>DescribeDeployments</code> request.' })

export type DescribeDeploymentsResult = z.infer<typeof DescribeDeploymentsResultSchema>

export const DescribeDeploymentsRequestSchema = z.object({
  StackId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The stack ID. If you include this parameter, the command returns a description of the commands associated with the specified stack.',
        }),
    )
    .exactOptional(),
  AppId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The app ID. If you include this parameter, the command returns a description of the commands associated with the specified app.',
        }),
    )
    .exactOptional(),
  DeploymentIds: z
    .intersection(
      StringsSchema,
      z
        .any()
        .meta({
          description:
            'An array of deployment IDs to be described. If you include this parameter, the command returns a description of the specified deployments. Otherwise, it returns a description of every deployment.',
        }),
    )
    .exactOptional(),
})

export type DescribeDeploymentsRequest = z.infer<typeof DescribeDeploymentsRequestSchema>

export const EcsClusterSchema = z
  .object({
    EcsClusterArn: z
      .intersection(StringSchema, z.any().meta({ description: "The cluster's ARN." }))
      .exactOptional(),
    EcsClusterName: z
      .intersection(StringSchema, z.any().meta({ description: 'The cluster name.' }))
      .exactOptional(),
    StackId: z
      .intersection(StringSchema, z.any().meta({ description: 'The stack ID.' }))
      .exactOptional(),
    RegisteredAt: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({
            description: 'The time and date that the cluster was registered with the stack.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a registered Amazon ECS cluster.' })

export type EcsCluster = z.infer<typeof EcsClusterSchema>

export const EcsClustersSchema = z.array(EcsClusterSchema)

export type EcsClusters = z.infer<typeof EcsClustersSchema>

export const DescribeEcsClustersResultSchema = z
  .object({
    EcsClusters: z
      .intersection(
        EcsClustersSchema,
        z
          .any()
          .meta({
            description:
              'A list of <code>EcsCluster</code> objects containing the cluster descriptions.',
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
              "If a paginated request does not return all of the remaining results, this parameter is set to a token that you can assign to the request object's <code>NextToken</code> parameter to retrieve the next set of results. If the previous paginated request returned all of the remaining results, this parameter is set to <code>null</code>.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the response to a <code>DescribeEcsClusters</code> request.' })

export type DescribeEcsClustersResult = z.infer<typeof DescribeEcsClustersResultSchema>

export const DescribeEcsClustersRequestSchema = z.object({
  EcsClusterArns: z
    .intersection(
      StringsSchema,
      z.any().meta({ description: 'A list of ARNs, one for each cluster to be described.' }),
    )
    .exactOptional(),
  StackId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A stack ID. <code>DescribeEcsClusters</code> returns a description of the cluster that is registered with the stack.',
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
            "If the previous paginated request did not return all of the remaining results, the response object's<code>NextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>DescribeEcsClusters</code> again and assign that token to the request object's <code>NextToken</code> parameter. If there are no remaining results, the previous response object's <code>NextToken</code> parameter is set to <code>null</code>.",
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'To receive a paginated response, use this parameter to specify the maximum number of results to be returned with a single call. If the number of available results exceeds this maximum, the response includes a <code>NextToken</code> value that you can assign to the <code>NextToken</code> request parameter to get the next set of results.',
        }),
    )
    .exactOptional(),
})

export type DescribeEcsClustersRequest = z.infer<typeof DescribeEcsClustersRequestSchema>

export const ElasticIpSchema = z
  .object({
    Ip: z
      .intersection(StringSchema, z.any().meta({ description: 'The IP address.' }))
      .exactOptional(),
    Name: z.intersection(StringSchema, z.any().meta({ description: 'The name.' })).exactOptional(),
    Domain: z
      .intersection(StringSchema, z.any().meta({ description: 'The domain.' }))
      .exactOptional(),
    Region: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The AWS region. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html">Regions and Endpoints</a>.',
          }),
      )
      .exactOptional(),
    InstanceId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ID of the instance that the address is attached to.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes an Elastic IP address.' })

export type ElasticIp = z.infer<typeof ElasticIpSchema>

export const ElasticIpsSchema = z.array(ElasticIpSchema)

export type ElasticIps = z.infer<typeof ElasticIpsSchema>

export const DescribeElasticIpsResultSchema = z
  .object({
    ElasticIps: z
      .intersection(
        ElasticIpsSchema,
        z
          .any()
          .meta({
            description:
              'An <code>ElasticIps</code> object that describes the specified Elastic IP addresses.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the response to a <code>DescribeElasticIps</code> request.' })

export type DescribeElasticIpsResult = z.infer<typeof DescribeElasticIpsResultSchema>

export const DescribeElasticIpsRequestSchema = z.object({
  InstanceId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The instance ID. If you include this parameter, <code>DescribeElasticIps</code> returns a description of the Elastic IP addresses associated with the specified instance.',
        }),
    )
    .exactOptional(),
  StackId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A stack ID. If you include this parameter, <code>DescribeElasticIps</code> returns a description of the Elastic IP addresses that are registered with the specified stack.',
        }),
    )
    .exactOptional(),
  Ips: z
    .intersection(
      StringsSchema,
      z
        .any()
        .meta({
          description:
            'An array of Elastic IP addresses to be described. If you include this parameter, <code>DescribeElasticIps</code> returns a description of the specified Elastic IP addresses. Otherwise, it returns a description of every Elastic IP address.',
        }),
    )
    .exactOptional(),
})

export type DescribeElasticIpsRequest = z.infer<typeof DescribeElasticIpsRequestSchema>

export const ElasticLoadBalancerSchema = z
  .object({
    ElasticLoadBalancerName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: "The Elastic Load Balancing instance's name." }),
      )
      .exactOptional(),
    Region: z
      .intersection(StringSchema, z.any().meta({ description: "The instance's AWS region." }))
      .exactOptional(),
    DnsName: z
      .intersection(StringSchema, z.any().meta({ description: "The instance's public DNS name." }))
      .exactOptional(),
    StackId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ID of the stack that the instance is associated with.' }),
      )
      .exactOptional(),
    LayerId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ID of the layer that the instance is attached to.' }),
      )
      .exactOptional(),
    VpcId: z
      .intersection(StringSchema, z.any().meta({ description: 'The VPC ID.' }))
      .exactOptional(),
    AvailabilityZones: z
      .intersection(StringsSchema, z.any().meta({ description: 'A list of Availability Zones.' }))
      .exactOptional(),
    SubnetIds: z
      .intersection(
        StringsSchema,
        z.any().meta({ description: 'A list of subnet IDs, if the stack is running in a VPC.' }),
      )
      .exactOptional(),
    Ec2InstanceIds: z
      .intersection(
        StringsSchema,
        z
          .any()
          .meta({
            description:
              'A list of the EC2 instances that the Elastic Load Balancing instance is managing traffic for.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes an Elastic Load Balancing instance.' })

export type ElasticLoadBalancer = z.infer<typeof ElasticLoadBalancerSchema>

export const ElasticLoadBalancersSchema = z.array(ElasticLoadBalancerSchema)

export type ElasticLoadBalancers = z.infer<typeof ElasticLoadBalancersSchema>

export const DescribeElasticLoadBalancersResultSchema = z
  .object({
    ElasticLoadBalancers: z
      .intersection(
        ElasticLoadBalancersSchema,
        z
          .any()
          .meta({
            description:
              'A list of <code>ElasticLoadBalancer</code> objects that describe the specified Elastic Load Balancing instances.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains the response to a <code>DescribeElasticLoadBalancers</code> request.',
  })

export type DescribeElasticLoadBalancersResult = z.infer<
  typeof DescribeElasticLoadBalancersResultSchema
>

export const DescribeElasticLoadBalancersRequestSchema = z.object({
  StackId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "A stack ID. The action describes the stack's Elastic Load Balancing instances.",
        }),
    )
    .exactOptional(),
  LayerIds: z
    .intersection(
      StringsSchema,
      z
        .any()
        .meta({
          description:
            'A list of layer IDs. The action describes the Elastic Load Balancing instances for the specified layers.',
        }),
    )
    .exactOptional(),
})

export type DescribeElasticLoadBalancersRequest = z.infer<
  typeof DescribeElasticLoadBalancersRequestSchema
>

export const ReportedOsSchema = z
  .object({
    Family: z
      .intersection(StringSchema, z.any().meta({ description: 'The operating system family.' }))
      .exactOptional(),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The operating system name.' }))
      .exactOptional(),
    Version: z
      .intersection(StringSchema, z.any().meta({ description: 'The operating system version.' }))
      .exactOptional(),
  })
  .meta({ description: "A registered instance's reported operating system." })

export type ReportedOs = z.infer<typeof ReportedOsSchema>

export const VirtualizationTypeSchema = z.enum(['paravirtual', 'hvm'])

export type VirtualizationType = z.infer<typeof VirtualizationTypeSchema>

export const InstanceSchema = z
  .object({
    AgentVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The agent version. This parameter is set to <code>INHERIT</code> if the instance inherits the default stack setting or to a a version number for a fixed agent version.',
          }),
      )
      .exactOptional(),
    AmiId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A custom AMI ID to be used to create the instance. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-custom-ami.html">Instances</a> ',
          }),
      )
      .exactOptional(),
    Architecture: z
      .intersection(
        ArchitectureSchema,
        z.any().meta({ description: 'The instance architecture: "i386" or "x86_64".' }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: "The instance's Amazon Resource Number (ARN)." }),
      )
      .exactOptional(),
    AutoScalingType: z
      .intersection(
        AutoScalingTypeSchema,
        z.any().meta({ description: 'For load-based or time-based instances, the type.' }),
      )
      .exactOptional(),
    AvailabilityZone: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The instance Availability Zone. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html">Regions and Endpoints</a>.',
          }),
      )
      .exactOptional(),
    BlockDeviceMappings: z
      .intersection(
        BlockDeviceMappingsSchema,
        z
          .any()
          .meta({
            description:
              "An array of <code>BlockDeviceMapping</code> objects that specify the instance's block device mappings.",
          }),
      )
      .exactOptional(),
    CreatedAt: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The time that the instance was created.' }),
      )
      .exactOptional(),
    EbsOptimized: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Whether this is an Amazon EBS-optimized instance.' }),
      )
      .exactOptional(),
    Ec2InstanceId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ID of the associated Amazon EC2 instance.' }),
      )
      .exactOptional(),
    EcsClusterArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: "For container instances, the Amazon ECS cluster's ARN." }),
      )
      .exactOptional(),
    EcsContainerInstanceArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: "For container instances, the instance's ARN." }),
      )
      .exactOptional(),
    ElasticIp: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The instance <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/elastic-ip-addresses-eip.html">Elastic IP address </a>.',
          }),
      )
      .exactOptional(),
    Hostname: z
      .intersection(StringSchema, z.any().meta({ description: 'The instance host name.' }))
      .exactOptional(),
    InfrastructureClass: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'For registered instances, the infrastructure class: <code>ec2</code> or <code>on-premises</code>.',
          }),
      )
      .exactOptional(),
    InstallUpdatesOnBoot: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Whether to install operating system and package updates when the instance boots. The default value is <code>true</code>. If this value is set to <code>false</code>, you must then update your instances manually by using <a>CreateDeployment</a> to run the <code>update_dependencies</code> stack command or by manually running <code>yum</code> (Amazon Linux) or <code>apt-get</code> (Ubuntu) on the instances. </p> <note> <p>We strongly recommend using the default value of <code>true</code>, to ensure that your instances have the latest security updates.</p> </note>',
          }),
      )
      .exactOptional(),
    InstanceId: z
      .intersection(StringSchema, z.any().meta({ description: 'The instance ID.' }))
      .exactOptional(),
    InstanceProfileArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the instance\'s IAM profile. For more information about IAM ARNs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">Using Identifiers</a>.',
          }),
      )
      .exactOptional(),
    InstanceType: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The instance type, such as <code>t2.micro</code>.' }),
      )
      .exactOptional(),
    LastServiceErrorId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the last service error. For more information, call <a>DescribeServiceErrors</a>.',
          }),
      )
      .exactOptional(),
    LayerIds: z
      .intersection(
        StringsSchema,
        z.any().meta({ description: 'An array containing the instance layer IDs.' }),
      )
      .exactOptional(),
    Os: z
      .intersection(StringSchema, z.any().meta({ description: "The instance's operating system." }))
      .exactOptional(),
    Platform: z
      .intersection(StringSchema, z.any().meta({ description: "The instance's platform." }))
      .exactOptional(),
    PrivateDns: z
      .intersection(StringSchema, z.any().meta({ description: "The instance's private DNS name." }))
      .exactOptional(),
    PrivateIp: z
      .intersection(
        StringSchema,
        z.any().meta({ description: "The instance's private IP address." }),
      )
      .exactOptional(),
    PublicDns: z
      .intersection(StringSchema, z.any().meta({ description: 'The instance public DNS name.' }))
      .exactOptional(),
    PublicIp: z
      .intersection(StringSchema, z.any().meta({ description: 'The instance public IP address.' }))
      .exactOptional(),
    RegisteredBy: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'For registered instances, who performed the registration.' }),
      )
      .exactOptional(),
    ReportedAgentVersion: z
      .intersection(
        StringSchema,
        z.any().meta({ description: "The instance's reported AWS OpsWorks Stacks agent version." }),
      )
      .exactOptional(),
    ReportedOs: z
      .intersection(
        ReportedOsSchema,
        z.any().meta({ description: 'For registered instances, the reported operating system.' }),
      )
      .exactOptional(),
    RootDeviceType: z
      .intersection(
        RootDeviceTypeSchema,
        z
          .any()
          .meta({
            description:
              'The instance\'s root device type. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ComponentsAMIs.html#storage-for-the-root-device">Storage for the Root Device</a>.',
          }),
      )
      .exactOptional(),
    RootDeviceVolumeId: z
      .intersection(StringSchema, z.any().meta({ description: 'The root device volume ID.' }))
      .exactOptional(),
    SecurityGroupIds: z
      .intersection(
        StringsSchema,
        z.any().meta({ description: 'An array containing the instance security group IDs.' }),
      )
      .exactOptional(),
    SshHostDsaKeyFingerprint: z
      .intersection(
        StringSchema,
        z.any().meta({ description: "The SSH key's Deep Security Agent (DSA) fingerprint." }),
      )
      .exactOptional(),
    SshHostRsaKeyFingerprint: z
      .intersection(StringSchema, z.any().meta({ description: "The SSH key's RSA fingerprint." }))
      .exactOptional(),
    SshKeyName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: "The instance's Amazon EC2 key-pair name." }),
      )
      .exactOptional(),
    StackId: z
      .intersection(StringSchema, z.any().meta({ description: 'The stack ID.' }))
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The instance status:</p> <ul> <li> <p> <code>booting</code> </p> </li> <li> <p> <code>connection_lost</code> </p> </li> <li> <p> <code>online</code> </p> </li> <li> <p> <code>pending</code> </p> </li> <li> <p> <code>rebooting</code> </p> </li> <li> <p> <code>requested</code> </p> </li> <li> <p> <code>running_setup</code> </p> </li> <li> <p> <code>setup_failed</code> </p> </li> <li> <p> <code>shutting_down</code> </p> </li> <li> <p> <code>start_failed</code> </p> </li> <li> <p> <code>stop_failed</code> </p> </li> <li> <p> <code>stopped</code> </p> </li> <li> <p> <code>stopping</code> </p> </li> <li> <p> <code>terminated</code> </p> </li> <li> <p> <code>terminating</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    SubnetId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The instance's subnet ID; applicable only if the stack is running in a VPC.",
          }),
      )
      .exactOptional(),
    Tenancy: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The instance's tenancy option, such as <code>dedicated</code> or <code>host</code>.",
          }),
      )
      .exactOptional(),
    VirtualizationType: z
      .intersection(
        VirtualizationTypeSchema,
        z
          .any()
          .meta({
            description:
              "The instance's virtualization type: <code>paravirtual</code> or <code>hvm</code>.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes an instance.' })

export type Instance = z.infer<typeof InstanceSchema>

export const InstancesSchema = z.array(InstanceSchema)

export type Instances = z.infer<typeof InstancesSchema>

export const DescribeInstancesResultSchema = z
  .object({
    Instances: z
      .intersection(
        InstancesSchema,
        z
          .any()
          .meta({
            description: 'An array of <code>Instance</code> objects that describe the instances.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the response to a <code>DescribeInstances</code> request.' })

export type DescribeInstancesResult = z.infer<typeof DescribeInstancesResultSchema>

export const DescribeInstancesRequestSchema = z.object({
  StackId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A stack ID. If you use this parameter, <code>DescribeInstances</code> returns descriptions of the instances associated with the specified stack.',
        }),
    )
    .exactOptional(),
  LayerId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A layer ID. If you use this parameter, <code>DescribeInstances</code> returns descriptions of the instances associated with the specified layer.',
        }),
    )
    .exactOptional(),
  InstanceIds: z
    .intersection(
      StringsSchema,
      z
        .any()
        .meta({
          description:
            'An array of instance IDs to be described. If you use this parameter, <code>DescribeInstances</code> returns a description of the specified instances. Otherwise, it returns a description of every instance.',
        }),
    )
    .exactOptional(),
})

export type DescribeInstancesRequest = z.infer<typeof DescribeInstancesRequestSchema>

export const LayerSchema = z
  .object({
    Arn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Resource Number (ARN) of a layer.' }),
      )
      .exactOptional(),
    StackId: z
      .intersection(StringSchema, z.any().meta({ description: 'The layer stack ID.' }))
      .exactOptional(),
    LayerId: z
      .intersection(StringSchema, z.any().meta({ description: 'The layer ID.' }))
      .exactOptional(),
    Type: z
      .intersection(LayerTypeSchema, z.any().meta({ description: 'The layer type.' }))
      .exactOptional(),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The layer name.' }))
      .exactOptional(),
    Shortname: z
      .intersection(StringSchema, z.any().meta({ description: 'The layer short name.' }))
      .exactOptional(),
    Attributes: z
      .intersection(
        LayerAttributesSchema,
        z
          .any()
          .meta({
            description:
              "<p>The layer attributes.</p> <p>For the <code>HaproxyStatsPassword</code>, <code>MysqlRootPassword</code>, and <code>GangliaPassword</code> attributes, AWS OpsWorks Stacks returns <code>*****FILTERED*****</code> instead of the actual value</p> <p>For an ECS Cluster layer, AWS OpsWorks Stacks the <code>EcsClusterArn</code> attribute is set to the cluster's ARN.</p>",
          }),
      )
      .exactOptional(),
    CloudWatchLogsConfiguration: z
      .intersection(
        CloudWatchLogsConfigurationSchema,
        z
          .any()
          .meta({
            description: 'The Amazon CloudWatch Logs configuration settings for the layer.',
          }),
      )
      .exactOptional(),
    CustomInstanceProfileArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the default IAM profile to be used for the layer\'s EC2 instances. For more information about IAM ARNs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">Using Identifiers</a>.',
          }),
      )
      .exactOptional(),
    CustomJson: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "A JSON formatted string containing the layer's custom stack configuration and deployment attributes.",
          }),
      )
      .exactOptional(),
    CustomSecurityGroupIds: z
      .intersection(
        StringsSchema,
        z.any().meta({ description: "An array containing the layer's custom security group IDs." }),
      )
      .exactOptional(),
    DefaultSecurityGroupNames: z
      .intersection(
        StringsSchema,
        z.any().meta({ description: "An array containing the layer's security group names." }),
      )
      .exactOptional(),
    Packages: z
      .intersection(
        StringsSchema,
        z
          .any()
          .meta({
            description:
              "An array of <code>Package</code> objects that describe the layer's packages.",
          }),
      )
      .exactOptional(),
    VolumeConfigurations: z
      .intersection(
        VolumeConfigurationsSchema,
        z
          .any()
          .meta({
            description:
              "A <code>VolumeConfigurations</code> object that describes the layer's Amazon EBS volumes.",
          }),
      )
      .exactOptional(),
    EnableAutoHealing: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Whether auto healing is disabled for the layer.' }),
      )
      .exactOptional(),
    AutoAssignElasticIps: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Whether to automatically assign an <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/elastic-ip-addresses-eip.html">Elastic IP address</a> to the layer\'s instances. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinglayers-basics-edit.html">How to Edit a Layer</a>.',
          }),
      )
      .exactOptional(),
    AutoAssignPublicIps: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'For stacks that are running in a VPC, whether to automatically assign a public IP address to the layer\'s instances. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinglayers-basics-edit.html">How to Edit a Layer</a>.',
          }),
      )
      .exactOptional(),
    DefaultRecipes: z
      .intersection(
        RecipesSchema,
        z
          .any()
          .meta({
            description:
              "<p>AWS OpsWorks Stacks supports five lifecycle events: <b>setup</b>, <b>configuration</b>, <b>deploy</b>, <b>undeploy</b>, and <b>shutdown</b>. For each layer, AWS OpsWorks Stacks runs a set of standard recipes for each event. You can also provide custom recipes for any or all layers and events. AWS OpsWorks Stacks runs custom event recipes after the standard recipes. <code>LayerCustomRecipes</code> specifies the custom recipes for a particular layer to be run in response to each of the five events.</p> <p>To specify a recipe, use the cookbook's directory name in the repository followed by two colons and the recipe name, which is the recipe's file name without the <code>.rb</code> extension. For example: <code>phpapp2::dbsetup</code> specifies the <code>dbsetup.rb</code> recipe in the repository's <code>phpapp2</code> folder.</p>",
          }),
      )
      .exactOptional(),
    CustomRecipes: z
      .intersection(
        RecipesSchema,
        z
          .any()
          .meta({
            description:
              "A <code>LayerCustomRecipes</code> object that specifies the layer's custom recipes.",
          }),
      )
      .exactOptional(),
    CreatedAt: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'Date when the layer was created.' }),
      )
      .exactOptional(),
    InstallUpdatesOnBoot: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Whether to install operating system and package updates when the instance boots. The default value is <code>true</code>. If this value is set to <code>false</code>, you must then update your instances manually by using <a>CreateDeployment</a> to run the <code>update_dependencies</code> stack command or manually running <code>yum</code> (Amazon Linux) or <code>apt-get</code> (Ubuntu) on the instances. </p> <note> <p>We strongly recommend using the default value of <code>true</code>, to ensure that your instances have the latest security updates.</p> </note>',
          }),
      )
      .exactOptional(),
    UseEbsOptimizedInstances: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Whether the layer uses Amazon EBS-optimized instances.' }),
      )
      .exactOptional(),
    LifecycleEventConfiguration: z
      .intersection(
        LifecycleEventConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'A <code>LifeCycleEventConfiguration</code> object that specifies the Shutdown event configuration.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a layer.' })

export type Layer = z.infer<typeof LayerSchema>

export const LayersSchema = z.array(LayerSchema)

export type Layers = z.infer<typeof LayersSchema>

export const DescribeLayersResultSchema = z
  .object({
    Layers: z
      .intersection(
        LayersSchema,
        z
          .any()
          .meta({
            description: 'An array of <code>Layer</code> objects that describe the layers.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the response to a <code>DescribeLayers</code> request.' })

export type DescribeLayersResult = z.infer<typeof DescribeLayersResultSchema>

export const DescribeLayersRequestSchema = z.object({
  StackId: z
    .intersection(StringSchema, z.any().meta({ description: 'The stack ID.' }))
    .exactOptional(),
  LayerIds: z
    .intersection(
      StringsSchema,
      z
        .any()
        .meta({
          description:
            'An array of layer IDs that specify the layers to be described. If you omit this parameter, <code>DescribeLayers</code> returns a description of every layer in the specified stack.',
        }),
    )
    .exactOptional(),
})

export type DescribeLayersRequest = z.infer<typeof DescribeLayersRequestSchema>

export const MinuteSchema = z.int().min(1).max(100)

export type Minute = z.infer<typeof MinuteSchema>

export const DoubleSchema = z.number()

export type Double = z.infer<typeof DoubleSchema>

export const AutoScalingThresholdsSchema = z
  .object({
    InstanceCount: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The number of instances to add or remove when the load exceeds a threshold.',
          }),
      )
      .exactOptional(),
    ThresholdsWaitTime: z
      .intersection(
        MinuteSchema,
        z
          .any()
          .meta({
            description:
              'The amount of time, in minutes, that the load must exceed a threshold before more instances are added or removed.',
          }),
      )
      .exactOptional(),
    IgnoreMetricsTime: z
      .intersection(
        MinuteSchema,
        z
          .any()
          .meta({
            description:
              "The amount of time (in minutes) after a scaling event occurs that AWS OpsWorks Stacks should ignore metrics and suppress additional scaling events. For example, AWS OpsWorks Stacks adds new instances following an upscaling event but the instances won't start reducing the load until they have been booted and configured. There is no point in raising additional scaling events during that operation, which typically takes several minutes. <code>IgnoreMetricsTime</code> allows you to direct AWS OpsWorks Stacks to suppress scaling events long enough to get the new instances online.",
          }),
      )
      .exactOptional(),
    CpuThreshold: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              'The CPU utilization threshold, as a percent of the available CPU. A value of -1 disables the threshold.',
          }),
      )
      .exactOptional(),
    MemoryThreshold: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              'The memory utilization threshold, as a percent of the available memory. A value of -1 disables the threshold.',
          }),
      )
      .exactOptional(),
    LoadThreshold: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              'The load threshold. A value of -1 disables the threshold. For more information about how load is computed, see <a href="http://en.wikipedia.org/wiki/Load_%28computing%29">Load (computing)</a>.',
          }),
      )
      .exactOptional(),
    Alarms: z
      .intersection(
        StringsSchema,
        z
          .any()
          .meta({
            description:
              '<p>Custom Cloudwatch auto scaling alarms, to be used as thresholds. This parameter takes a list of up to five alarm names, which are case sensitive and must be in the same region as the stack.</p> <note> <p>To use custom alarms, you must update your service role to allow <code>cloudwatch:DescribeAlarms</code>. You can either have AWS OpsWorks Stacks update the role for you when you first use this feature or you can edit the role manually. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-servicerole.html">Allowing AWS OpsWorks Stacks to Act on Your Behalf</a>.</p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes a load-based auto scaling upscaling or downscaling threshold configuration, which specifies when AWS OpsWorks Stacks starts or stops load-based instances.',
  })

export type AutoScalingThresholds = z.infer<typeof AutoScalingThresholdsSchema>

export const LoadBasedAutoScalingConfigurationSchema = z
  .object({
    LayerId: z
      .intersection(StringSchema, z.any().meta({ description: 'The layer ID.' }))
      .exactOptional(),
    Enable: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Whether load-based auto scaling is enabled for the layer.' }),
      )
      .exactOptional(),
    UpScaling: z
      .intersection(
        AutoScalingThresholdsSchema,
        z
          .any()
          .meta({
            description:
              'An <code>AutoScalingThresholds</code> object that describes the upscaling configuration, which defines how and when AWS OpsWorks Stacks increases the number of instances.',
          }),
      )
      .exactOptional(),
    DownScaling: z
      .intersection(
        AutoScalingThresholdsSchema,
        z
          .any()
          .meta({
            description:
              'An <code>AutoScalingThresholds</code> object that describes the downscaling configuration, which defines how and when AWS OpsWorks Stacks reduces the number of instances.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: "Describes a layer's load-based auto scaling configuration." })

export type LoadBasedAutoScalingConfiguration = z.infer<
  typeof LoadBasedAutoScalingConfigurationSchema
>

export const LoadBasedAutoScalingConfigurationsSchema = z.array(
  LoadBasedAutoScalingConfigurationSchema,
)

export type LoadBasedAutoScalingConfigurations = z.infer<
  typeof LoadBasedAutoScalingConfigurationsSchema
>

export const DescribeLoadBasedAutoScalingResultSchema = z
  .object({
    LoadBasedAutoScalingConfigurations: z
      .intersection(
        LoadBasedAutoScalingConfigurationsSchema,
        z
          .any()
          .meta({
            description:
              "An array of <code>LoadBasedAutoScalingConfiguration</code> objects that describe each layer's configuration.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains the response to a <code>DescribeLoadBasedAutoScaling</code> request.',
  })

export type DescribeLoadBasedAutoScalingResult = z.infer<
  typeof DescribeLoadBasedAutoScalingResultSchema
>

export const DescribeLoadBasedAutoScalingRequestSchema = z.object({
  LayerIds: z.intersection(StringsSchema, z.any().meta({ description: 'An array of layer IDs.' })),
})

export type DescribeLoadBasedAutoScalingRequest = z.infer<
  typeof DescribeLoadBasedAutoScalingRequestSchema
>

export const SelfUserProfileSchema = z
  .object({
    IamUserArn: z
      .intersection(StringSchema, z.any().meta({ description: "The user's IAM ARN." }))
      .exactOptional(),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: "The user's name." }))
      .exactOptional(),
    SshUsername: z
      .intersection(StringSchema, z.any().meta({ description: "The user's SSH user name." }))
      .exactOptional(),
    SshPublicKey: z
      .intersection(StringSchema, z.any().meta({ description: "The user's SSH public key." }))
      .exactOptional(),
  })
  .meta({ description: "Describes a user's SSH information." })

export type SelfUserProfile = z.infer<typeof SelfUserProfileSchema>

export const DescribeMyUserProfileResultSchema = z
  .object({
    UserProfile: z
      .intersection(
        SelfUserProfileSchema,
        z
          .any()
          .meta({
            description:
              "A <code>UserProfile</code> object that describes the user's SSH information.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the response to a <code>DescribeMyUserProfile</code> request.' })

export type DescribeMyUserProfileResult = z.infer<typeof DescribeMyUserProfileResultSchema>

export const OperatingSystemConfigurationManagerSchema = z
  .object({
    Name: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the configuration manager, which is Chef.' }),
      )
      .exactOptional(),
    Version: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The versions of the configuration manager that are supported by an operating system.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A block that contains information about the configuration manager (Chef) and the versions of the configuration manager that are supported for an operating system.',
  })

export type OperatingSystemConfigurationManager = z.infer<
  typeof OperatingSystemConfigurationManagerSchema
>

export const OperatingSystemConfigurationManagersSchema = z.array(
  OperatingSystemConfigurationManagerSchema,
)

export type OperatingSystemConfigurationManagers = z.infer<
  typeof OperatingSystemConfigurationManagersSchema
>

export const OperatingSystemSchema = z
  .object({
    Name: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the operating system, such as <code>Amazon Linux 2018.03</code>.',
          }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The ID of a supported operating system, such as <code>Amazon Linux 2018.03</code>.',
          }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The type of a supported operating system, either <code>Linux</code> or <code>Windows</code>.',
          }),
      )
      .exactOptional(),
    ConfigurationManagers: z
      .intersection(
        OperatingSystemConfigurationManagersSchema,
        z
          .any()
          .meta({
            description:
              'Supported configuration manager name and versions for an AWS OpsWorks Stacks operating system.',
          }),
      )
      .exactOptional(),
    ReportedName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A short name for the operating system manufacturer.' }),
      )
      .exactOptional(),
    ReportedVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The version of the operating system, including the release and edition, if applicable.',
          }),
      )
      .exactOptional(),
    Supported: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Indicates that an operating system is not supported for new instances.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes supported operating systems in AWS OpsWorks Stacks.' })

export type OperatingSystem = z.infer<typeof OperatingSystemSchema>

export const OperatingSystemsSchema = z.array(OperatingSystemSchema)

export type OperatingSystems = z.infer<typeof OperatingSystemsSchema>

export const DescribeOperatingSystemsResponseSchema = z
  .object({
    OperatingSystems: z
      .intersection(
        OperatingSystemsSchema,
        z
          .any()
          .meta({
            description:
              'Contains information in response to a <code>DescribeOperatingSystems</code> request.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The response to a <code>DescribeOperatingSystems</code> request.' })

export type DescribeOperatingSystemsResponse = z.infer<
  typeof DescribeOperatingSystemsResponseSchema
>

export const PermissionSchema = z
  .object({
    StackId: z
      .intersection(StringSchema, z.any().meta({ description: 'A stack ID.' }))
      .exactOptional(),
    IamUserArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) for an AWS Identity and Access Management (IAM) role. For more information about IAM ARNs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">Using Identifiers</a>.',
          }),
      )
      .exactOptional(),
    AllowSsh: z
      .intersection(BooleanSchema, z.any().meta({ description: 'Whether the user can use SSH.' }))
      .exactOptional(),
    AllowSudo: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Whether the user can use <b>sudo</b>.' }),
      )
      .exactOptional(),
    Level: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The user\'s permission level, which must be the following:</p> <ul> <li> <p> <code>deny</code> </p> </li> <li> <p> <code>show</code> </p> </li> <li> <p> <code>deploy</code> </p> </li> <li> <p> <code>manage</code> </p> </li> <li> <p> <code>iam_only</code> </p> </li> </ul> <p>For more information on the permissions associated with these levels, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a> </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes stack or user permissions.' })

export type Permission = z.infer<typeof PermissionSchema>

export const PermissionsSchema = z.array(PermissionSchema)

export type Permissions = z.infer<typeof PermissionsSchema>

export const DescribePermissionsResultSchema = z
  .object({
    Permissions: z
      .intersection(
        PermissionsSchema,
        z
          .any()
          .meta({
            description:
              "<p>An array of <code>Permission</code> objects that describe the stack permissions.</p> <ul> <li> <p>If the request object contains only a stack ID, the array contains a <code>Permission</code> object with permissions for each of the stack IAM ARNs.</p> </li> <li> <p>If the request object contains only an IAM ARN, the array contains a <code>Permission</code> object with permissions for each of the user's stack IDs.</p> </li> <li> <p>If the request contains a stack ID and an IAM ARN, the array contains a single <code>Permission</code> object with permissions for the specified stack and IAM ARN.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the response to a <code>DescribePermissions</code> request.' })

export type DescribePermissionsResult = z.infer<typeof DescribePermissionsResultSchema>

export const DescribePermissionsRequestSchema = z.object({
  IamUserArn: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The user\'s IAM ARN. This can also be a federated user\'s ARN. For more information about IAM ARNs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">Using Identifiers</a>.',
        }),
    )
    .exactOptional(),
  StackId: z
    .intersection(StringSchema, z.any().meta({ description: 'The stack ID.' }))
    .exactOptional(),
})

export type DescribePermissionsRequest = z.infer<typeof DescribePermissionsRequestSchema>

export const RaidArraySchema = z
  .object({
    RaidArrayId: z
      .intersection(StringSchema, z.any().meta({ description: 'The array ID.' }))
      .exactOptional(),
    InstanceId: z
      .intersection(StringSchema, z.any().meta({ description: 'The instance ID.' }))
      .exactOptional(),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The array name.' }))
      .exactOptional(),
    RaidLevel: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The <a href="http://en.wikipedia.org/wiki/Standard_RAID_levels">RAID level</a>.',
          }),
      )
      .exactOptional(),
    NumberOfDisks: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The number of disks in the array.' }),
      )
      .exactOptional(),
    Size: z
      .intersection(IntegerSchema, z.any().meta({ description: "The array's size." }))
      .exactOptional(),
    Device: z
      .intersection(
        StringSchema,
        z.any().meta({ description: "The array's Linux device. For example /dev/mdadm0." }),
      )
      .exactOptional(),
    MountPoint: z
      .intersection(StringSchema, z.any().meta({ description: "The array's mount point." }))
      .exactOptional(),
    AvailabilityZone: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The array\'s Availability Zone. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html">Regions and Endpoints</a>.',
          }),
      )
      .exactOptional(),
    CreatedAt: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'When the RAID array was created.' }),
      )
      .exactOptional(),
    StackId: z
      .intersection(StringSchema, z.any().meta({ description: 'The stack ID.' }))
      .exactOptional(),
    VolumeType: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The volume type, standard or PIOPS.' }),
      )
      .exactOptional(),
    Iops: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'For PIOPS volumes, the IOPS per disk.' }),
      )
      .exactOptional(),
  })
  .meta({ description: "Describes an instance's RAID array." })

export type RaidArray = z.infer<typeof RaidArraySchema>

export const RaidArraysSchema = z.array(RaidArraySchema)

export type RaidArrays = z.infer<typeof RaidArraysSchema>

export const DescribeRaidArraysResultSchema = z
  .object({
    RaidArrays: z
      .intersection(
        RaidArraysSchema,
        z
          .any()
          .meta({
            description:
              'A <code>RaidArrays</code> object that describes the specified RAID arrays.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the response to a <code>DescribeRaidArrays</code> request.' })

export type DescribeRaidArraysResult = z.infer<typeof DescribeRaidArraysResultSchema>

export const DescribeRaidArraysRequestSchema = z.object({
  InstanceId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The instance ID. If you use this parameter, <code>DescribeRaidArrays</code> returns descriptions of the RAID arrays associated with the specified instance. ',
        }),
    )
    .exactOptional(),
  StackId: z
    .intersection(StringSchema, z.any().meta({ description: 'The stack ID.' }))
    .exactOptional(),
  RaidArrayIds: z
    .intersection(
      StringsSchema,
      z
        .any()
        .meta({
          description:
            'An array of RAID array IDs. If you use this parameter, <code>DescribeRaidArrays</code> returns descriptions of the specified arrays. Otherwise, it returns a description of every array.',
        }),
    )
    .exactOptional(),
})

export type DescribeRaidArraysRequest = z.infer<typeof DescribeRaidArraysRequestSchema>

export const RdsDbInstanceSchema = z
  .object({
    RdsDbInstanceArn: z
      .intersection(StringSchema, z.any().meta({ description: "The instance's ARN." }))
      .exactOptional(),
    DbInstanceIdentifier: z
      .intersection(StringSchema, z.any().meta({ description: 'The DB instance identifier.' }))
      .exactOptional(),
    DbUser: z
      .intersection(StringSchema, z.any().meta({ description: 'The master user name.' }))
      .exactOptional(),
    DbPassword: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'AWS OpsWorks Stacks returns <code>*****FILTERED*****</code> instead of the actual value.',
          }),
      )
      .exactOptional(),
    Region: z
      .intersection(StringSchema, z.any().meta({ description: "The instance's AWS region." }))
      .exactOptional(),
    Address: z
      .intersection(StringSchema, z.any().meta({ description: "The instance's address." }))
      .exactOptional(),
    Engine: z
      .intersection(StringSchema, z.any().meta({ description: "The instance's database engine." }))
      .exactOptional(),
    StackId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ID of the stack with which the instance is registered.' }),
      )
      .exactOptional(),
    MissingOnRds: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Set to <code>true</code> if AWS OpsWorks Stacks is unable to discover the Amazon RDS instance. AWS OpsWorks Stacks attempts to discover the instance only once. If this value is set to <code>true</code>, you must deregister the instance, and then register it again.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes an Amazon RDS instance.' })

export type RdsDbInstance = z.infer<typeof RdsDbInstanceSchema>

export const RdsDbInstancesSchema = z.array(RdsDbInstanceSchema)

export type RdsDbInstances = z.infer<typeof RdsDbInstancesSchema>

export const DescribeRdsDbInstancesResultSchema = z
  .object({
    RdsDbInstances: z
      .intersection(
        RdsDbInstancesSchema,
        z
          .any()
          .meta({
            description:
              'An a array of <code>RdsDbInstance</code> objects that describe the instances.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the response to a <code>DescribeRdsDbInstances</code> request.' })

export type DescribeRdsDbInstancesResult = z.infer<typeof DescribeRdsDbInstancesResultSchema>

export const DescribeRdsDbInstancesRequestSchema = z.object({
  StackId: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the stack with which the instances are registered. The operation returns descriptions of all registered Amazon RDS instances.',
      }),
  ),
  RdsDbInstanceArns: z
    .intersection(
      StringsSchema,
      z
        .any()
        .meta({ description: 'An array containing the ARNs of the instances to be described.' }),
    )
    .exactOptional(),
})

export type DescribeRdsDbInstancesRequest = z.infer<typeof DescribeRdsDbInstancesRequestSchema>

export const ServiceErrorSchema = z
  .object({
    ServiceErrorId: z
      .intersection(StringSchema, z.any().meta({ description: 'The error ID.' }))
      .exactOptional(),
    StackId: z
      .intersection(StringSchema, z.any().meta({ description: 'The stack ID.' }))
      .exactOptional(),
    InstanceId: z
      .intersection(StringSchema, z.any().meta({ description: 'The instance ID.' }))
      .exactOptional(),
    Type: z
      .intersection(StringSchema, z.any().meta({ description: 'The error type.' }))
      .exactOptional(),
    Message: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A message that describes the error.' }),
      )
      .exactOptional(),
    CreatedAt: z
      .intersection(DateTimeSchema, z.any().meta({ description: 'When the error occurred.' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes an AWS OpsWorks Stacks service error.' })

export type ServiceError = z.infer<typeof ServiceErrorSchema>

export const ServiceErrorsSchema = z.array(ServiceErrorSchema)

export type ServiceErrors = z.infer<typeof ServiceErrorsSchema>

export const DescribeServiceErrorsResultSchema = z
  .object({
    ServiceErrors: z
      .intersection(
        ServiceErrorsSchema,
        z
          .any()
          .meta({
            description:
              'An array of <code>ServiceError</code> objects that describe the specified service errors.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the response to a <code>DescribeServiceErrors</code> request.' })

export type DescribeServiceErrorsResult = z.infer<typeof DescribeServiceErrorsResultSchema>

export const DescribeServiceErrorsRequestSchema = z.object({
  StackId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The stack ID. If you use this parameter, <code>DescribeServiceErrors</code> returns descriptions of the errors associated with the specified stack.',
        }),
    )
    .exactOptional(),
  InstanceId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The instance ID. If you use this parameter, <code>DescribeServiceErrors</code> returns descriptions of the errors associated with the specified instance.',
        }),
    )
    .exactOptional(),
  ServiceErrorIds: z
    .intersection(
      StringsSchema,
      z
        .any()
        .meta({
          description:
            'An array of service error IDs. If you use this parameter, <code>DescribeServiceErrors</code> returns descriptions of the specified errors. Otherwise, it returns a description of every error.',
        }),
    )
    .exactOptional(),
})

export type DescribeServiceErrorsRequest = z.infer<typeof DescribeServiceErrorsRequestSchema>

export const ParametersSchema = z.record(z.string(), StringSchema)

export type Parameters = z.infer<typeof ParametersSchema>

export const DescribeStackProvisioningParametersResultSchema = z
  .object({
    AgentInstallerUrl: z
      .intersection(
        StringSchema,
        z.any().meta({ description: "The AWS OpsWorks Stacks agent installer's URL." }),
      )
      .exactOptional(),
    Parameters: z
      .intersection(
        ParametersSchema,
        z
          .any()
          .meta({ description: 'An embedded object that contains the provisioning parameters.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the response to a <code>DescribeStackProvisioningParameters</code> request.',
  })

export type DescribeStackProvisioningParametersResult = z.infer<
  typeof DescribeStackProvisioningParametersResultSchema
>

export const DescribeStackProvisioningParametersRequestSchema = z.object({
  StackId: z.intersection(StringSchema, z.any().meta({ description: 'The stack ID.' })),
})

export type DescribeStackProvisioningParametersRequest = z.infer<
  typeof DescribeStackProvisioningParametersRequestSchema
>

export const InstancesCountSchema = z
  .object({
    Assigning: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The number of instances in the Assigning state.' }),
      )
      .exactOptional(),
    Booting: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The number of instances with <code>booting</code> status.' }),
      )
      .exactOptional(),
    ConnectionLost: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description: 'The number of instances with <code>connection_lost</code> status.',
          }),
      )
      .exactOptional(),
    Deregistering: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The number of instances in the Deregistering state.' }),
      )
      .exactOptional(),
    Online: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The number of instances with <code>online</code> status.' }),
      )
      .exactOptional(),
    Pending: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The number of instances with <code>pending</code> status.' }),
      )
      .exactOptional(),
    Rebooting: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({ description: 'The number of instances with <code>rebooting</code> status.' }),
      )
      .exactOptional(),
    Registered: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The number of instances in the Registered state.' }),
      )
      .exactOptional(),
    Registering: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The number of instances in the Registering state.' }),
      )
      .exactOptional(),
    Requested: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({ description: 'The number of instances with <code>requested</code> status.' }),
      )
      .exactOptional(),
    RunningSetup: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({ description: 'The number of instances with <code>running_setup</code> status.' }),
      )
      .exactOptional(),
    SetupFailed: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({ description: 'The number of instances with <code>setup_failed</code> status.' }),
      )
      .exactOptional(),
    ShuttingDown: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({ description: 'The number of instances with <code>shutting_down</code> status.' }),
      )
      .exactOptional(),
    StartFailed: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({ description: 'The number of instances with <code>start_failed</code> status.' }),
      )
      .exactOptional(),
    StopFailed: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({ description: 'The number of instances with <code>stop_failed</code> status.' }),
      )
      .exactOptional(),
    Stopped: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The number of instances with <code>stopped</code> status.' }),
      )
      .exactOptional(),
    Stopping: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The number of instances with <code>stopping</code> status.' }),
      )
      .exactOptional(),
    Terminated: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({ description: 'The number of instances with <code>terminated</code> status.' }),
      )
      .exactOptional(),
    Terminating: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({ description: 'The number of instances with <code>terminating</code> status.' }),
      )
      .exactOptional(),
    Unassigning: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The number of instances in the Unassigning state.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes how many instances a stack has for each status.' })

export type InstancesCount = z.infer<typeof InstancesCountSchema>

export const StackSummarySchema = z
  .object({
    StackId: z
      .intersection(StringSchema, z.any().meta({ description: 'The stack ID.' }))
      .exactOptional(),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The stack name.' }))
      .exactOptional(),
    Arn: z
      .intersection(StringSchema, z.any().meta({ description: "The stack's ARN." }))
      .exactOptional(),
    LayersCount: z
      .intersection(IntegerSchema, z.any().meta({ description: 'The number of layers.' }))
      .exactOptional(),
    AppsCount: z
      .intersection(IntegerSchema, z.any().meta({ description: 'The number of apps.' }))
      .exactOptional(),
    InstancesCount: z
      .intersection(
        InstancesCountSchema,
        z
          .any()
          .meta({
            description:
              'An <code>InstancesCount</code> object with the number of instances in each status.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Summarizes the number of layers, instances, and apps in a stack.' })

export type StackSummary = z.infer<typeof StackSummarySchema>

export const DescribeStackSummaryResultSchema = z
  .object({
    StackSummary: z
      .intersection(
        StackSummarySchema,
        z
          .any()
          .meta({ description: 'A <code>StackSummary</code> object that contains the results.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the response to a <code>DescribeStackSummary</code> request.' })

export type DescribeStackSummaryResult = z.infer<typeof DescribeStackSummaryResultSchema>

export const DescribeStackSummaryRequestSchema = z.object({
  StackId: z.intersection(StringSchema, z.any().meta({ description: 'The stack ID.' })),
})

export type DescribeStackSummaryRequest = z.infer<typeof DescribeStackSummaryRequestSchema>

export const StackSchema = z
  .object({
    StackId: z
      .intersection(StringSchema, z.any().meta({ description: 'The stack ID.' }))
      .exactOptional(),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The stack name.' }))
      .exactOptional(),
    Arn: z
      .intersection(StringSchema, z.any().meta({ description: "The stack's ARN." }))
      .exactOptional(),
    Region: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The stack AWS region, such as "ap-northeast-2". For more information about AWS regions, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html">Regions and Endpoints</a>.',
          }),
      )
      .exactOptional(),
    VpcId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The VPC ID; applicable only if the stack is running in a VPC.' }),
      )
      .exactOptional(),
    Attributes: z
      .intersection(StackAttributesSchema, z.any().meta({ description: "The stack's attributes." }))
      .exactOptional(),
    ServiceRoleArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The stack AWS Identity and Access Management (IAM) role.' }),
      )
      .exactOptional(),
    DefaultInstanceProfileArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of an IAM profile that is the default profile for all of the stack\'s EC2 instances. For more information about IAM ARNs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">Using Identifiers</a>.',
          }),
      )
      .exactOptional(),
    DefaultOs: z
      .intersection(
        StringSchema,
        z.any().meta({ description: "The stack's default operating system." }),
      )
      .exactOptional(),
    HostnameTheme: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The stack host name theme, with spaces replaced by underscores.' }),
      )
      .exactOptional(),
    DefaultAvailabilityZone: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The stack\'s default Availability Zone. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html">Regions and Endpoints</a>.',
          }),
      )
      .exactOptional(),
    DefaultSubnetId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The default subnet ID; applicable only if the stack is running in a VPC.',
          }),
      )
      .exactOptional(),
    CustomJson: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>A JSON object that contains user-defined attributes to be added to the stack configuration and deployment attributes. You can use custom JSON to override the corresponding default stack configuration attribute values or to pass data to recipes. The string should be in the following format:</p> <p> <code>"{\\"key1\\": \\"value1\\", \\"key2\\": \\"value2\\",...}"</code> </p> <p>For more information on custom JSON, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingstacks-json.html">Use Custom JSON to Modify the Stack Configuration Attributes</a>.</p>',
          }),
      )
      .exactOptional(),
    ConfigurationManager: z
      .intersection(
        StackConfigurationManagerSchema,
        z.any().meta({ description: 'The configuration manager.' }),
      )
      .exactOptional(),
    ChefConfiguration: z
      .intersection(
        ChefConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'A <code>ChefConfiguration</code> object that specifies whether to enable Berkshelf and the Berkshelf version. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingstacks-creating.html">Create a New Stack</a>.',
          }),
      )
      .exactOptional(),
    UseCustomCookbooks: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Whether the stack uses custom cookbooks.' }),
      )
      .exactOptional(),
    UseOpsworksSecurityGroups: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              "Whether the stack automatically associates the AWS OpsWorks Stacks built-in security groups with the stack's layers.",
          }),
      )
      .exactOptional(),
    CustomCookbooksSource: z
      .intersection(
        SourceSchema,
        z
          .any()
          .meta({
            description:
              'Contains the information required to retrieve an app or cookbook from a repository. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingapps-creating.html">Adding Apps</a> or <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingcookbook.html">Cookbooks and Recipes</a>.',
          }),
      )
      .exactOptional(),
    DefaultSshKeyName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "A default Amazon EC2 key pair for the stack's instances. You can override this value when you create or update an instance.",
          }),
      )
      .exactOptional(),
    CreatedAt: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The date when the stack was created.' }),
      )
      .exactOptional(),
    DefaultRootDeviceType: z
      .intersection(
        RootDeviceTypeSchema,
        z
          .any()
          .meta({
            description:
              'The default root device type. This value is used by default for all instances in the stack, but you can override it when you create an instance. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ComponentsAMIs.html#storage-for-the-root-device">Storage for the Root Device</a>.',
          }),
      )
      .exactOptional(),
    AgentVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The agent version. This parameter is set to <code>LATEST</code> for auto-update. or a version number for a fixed agent version.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a stack.' })

export type Stack = z.infer<typeof StackSchema>

export const StacksSchema = z.array(StackSchema)

export type Stacks = z.infer<typeof StacksSchema>

export const DescribeStacksResultSchema = z
  .object({
    Stacks: z
      .intersection(
        StacksSchema,
        z
          .any()
          .meta({
            description: 'An array of <code>Stack</code> objects that describe the stacks.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the response to a <code>DescribeStacks</code> request.' })

export type DescribeStacksResult = z.infer<typeof DescribeStacksResultSchema>

export const DescribeStacksRequestSchema = z.object({
  StackIds: z
    .intersection(
      StringsSchema,
      z
        .any()
        .meta({
          description:
            'An array of stack IDs that specify the stacks to be described. If you omit this parameter, <code>DescribeStacks</code> returns a description of every stack.',
        }),
    )
    .exactOptional(),
})

export type DescribeStacksRequest = z.infer<typeof DescribeStacksRequestSchema>

export const SwitchSchema = z.string()

export type Switch = z.infer<typeof SwitchSchema>

export const DailyAutoScalingScheduleSchema = z.record(z.string(), SwitchSchema)

export type DailyAutoScalingSchedule = z.infer<typeof DailyAutoScalingScheduleSchema>

export const WeeklyAutoScalingScheduleSchema = z
  .object({
    Monday: z
      .intersection(
        DailyAutoScalingScheduleSchema,
        z.any().meta({ description: 'The schedule for Monday.' }),
      )
      .exactOptional(),
    Tuesday: z
      .intersection(
        DailyAutoScalingScheduleSchema,
        z.any().meta({ description: 'The schedule for Tuesday.' }),
      )
      .exactOptional(),
    Wednesday: z
      .intersection(
        DailyAutoScalingScheduleSchema,
        z.any().meta({ description: 'The schedule for Wednesday.' }),
      )
      .exactOptional(),
    Thursday: z
      .intersection(
        DailyAutoScalingScheduleSchema,
        z.any().meta({ description: 'The schedule for Thursday.' }),
      )
      .exactOptional(),
    Friday: z
      .intersection(
        DailyAutoScalingScheduleSchema,
        z.any().meta({ description: 'The schedule for Friday.' }),
      )
      .exactOptional(),
    Saturday: z
      .intersection(
        DailyAutoScalingScheduleSchema,
        z.any().meta({ description: 'The schedule for Saturday.' }),
      )
      .exactOptional(),
    Sunday: z
      .intersection(
        DailyAutoScalingScheduleSchema,
        z.any().meta({ description: 'The schedule for Sunday.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes a time-based instance\'s auto scaling schedule. The schedule consists of a set of key-value pairs.</p> <ul> <li> <p>The key is the time period (a UTC hour) and must be an integer from 0 - 23.</p> </li> <li> <p>The value indicates whether the instance should be online or offline for the specified period, and must be set to "on" or "off"</p> </li> </ul> <p>The default setting for all time periods is off, so you use the following parameters primarily to specify the online periods. You don\'t have to explicitly specify offline periods unless you want to change an online period to an offline period.</p> <p>The following example specifies that the instance should be online for four hours, from UTC 1200 - 1600. It will be off for the remainder of the day.</p> <p> <code> { "12":"on", "13":"on", "14":"on", "15":"on" } </code> </p>',
  })

export type WeeklyAutoScalingSchedule = z.infer<typeof WeeklyAutoScalingScheduleSchema>

export const TimeBasedAutoScalingConfigurationSchema = z
  .object({
    InstanceId: z
      .intersection(StringSchema, z.any().meta({ description: 'The instance ID.' }))
      .exactOptional(),
    AutoScalingSchedule: z
      .intersection(
        WeeklyAutoScalingScheduleSchema,
        z
          .any()
          .meta({
            description:
              'A <code>WeeklyAutoScalingSchedule</code> object with the instance schedule.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: "Describes an instance's time-based auto scaling configuration." })

export type TimeBasedAutoScalingConfiguration = z.infer<
  typeof TimeBasedAutoScalingConfigurationSchema
>

export const TimeBasedAutoScalingConfigurationsSchema = z.array(
  TimeBasedAutoScalingConfigurationSchema,
)

export type TimeBasedAutoScalingConfigurations = z.infer<
  typeof TimeBasedAutoScalingConfigurationsSchema
>

export const DescribeTimeBasedAutoScalingResultSchema = z
  .object({
    TimeBasedAutoScalingConfigurations: z
      .intersection(
        TimeBasedAutoScalingConfigurationsSchema,
        z
          .any()
          .meta({
            description:
              'An array of <code>TimeBasedAutoScalingConfiguration</code> objects that describe the configuration for the specified instances.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains the response to a <code>DescribeTimeBasedAutoScaling</code> request.',
  })

export type DescribeTimeBasedAutoScalingResult = z.infer<
  typeof DescribeTimeBasedAutoScalingResultSchema
>

export const DescribeTimeBasedAutoScalingRequestSchema = z.object({
  InstanceIds: z.intersection(
    StringsSchema,
    z.any().meta({ description: 'An array of instance IDs.' }),
  ),
})

export type DescribeTimeBasedAutoScalingRequest = z.infer<
  typeof DescribeTimeBasedAutoScalingRequestSchema
>

export const UserProfileSchema = z
  .object({
    IamUserArn: z
      .intersection(StringSchema, z.any().meta({ description: "The user's IAM ARN." }))
      .exactOptional(),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: "The user's name." }))
      .exactOptional(),
    SshUsername: z
      .intersection(StringSchema, z.any().meta({ description: "The user's SSH user name." }))
      .exactOptional(),
    SshPublicKey: z
      .intersection(StringSchema, z.any().meta({ description: "The user's SSH public key." }))
      .exactOptional(),
    AllowSelfManagement: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Whether users can specify their own SSH public key through the My Settings page. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/security-settingsshkey.html">Managing User Permissions</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: "Describes a user's SSH information." })

export type UserProfile = z.infer<typeof UserProfileSchema>

export const UserProfilesSchema = z.array(UserProfileSchema)

export type UserProfiles = z.infer<typeof UserProfilesSchema>

export const DescribeUserProfilesResultSchema = z
  .object({
    UserProfiles: z
      .intersection(
        UserProfilesSchema,
        z
          .any()
          .meta({ description: 'A <code>Users</code> object that describes the specified users.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the response to a <code>DescribeUserProfiles</code> request.' })

export type DescribeUserProfilesResult = z.infer<typeof DescribeUserProfilesResultSchema>

export const DescribeUserProfilesRequestSchema = z.object({
  IamUserArns: z
    .intersection(
      StringsSchema,
      z
        .any()
        .meta({
          description:
            'An array of IAM or federated user ARNs that identify the users to be described.',
        }),
    )
    .exactOptional(),
})

export type DescribeUserProfilesRequest = z.infer<typeof DescribeUserProfilesRequestSchema>

export const VolumeSchema = z
  .object({
    VolumeId: z
      .intersection(StringSchema, z.any().meta({ description: 'The volume ID.' }))
      .exactOptional(),
    Ec2VolumeId: z
      .intersection(StringSchema, z.any().meta({ description: 'The Amazon EC2 volume ID.' }))
      .exactOptional(),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The volume name.' }))
      .exactOptional(),
    RaidArrayId: z
      .intersection(StringSchema, z.any().meta({ description: 'The RAID array ID.' }))
      .exactOptional(),
    InstanceId: z
      .intersection(StringSchema, z.any().meta({ description: 'The instance ID.' }))
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The value returned by <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/ApiReference-query-DescribeVolumes.html">DescribeVolumes</a>.',
          }),
      )
      .exactOptional(),
    Size: z
      .intersection(IntegerSchema, z.any().meta({ description: 'The volume size.' }))
      .exactOptional(),
    Device: z
      .intersection(StringSchema, z.any().meta({ description: 'The device name.' }))
      .exactOptional(),
    MountPoint: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The volume mount point. For example, "/mnt/disk1".' }),
      )
      .exactOptional(),
    Region: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The AWS region. For more information about AWS regions, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html">Regions and Endpoints</a>.',
          }),
      )
      .exactOptional(),
    AvailabilityZone: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The volume Availability Zone. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html">Regions and Endpoints</a>.',
          }),
      )
      .exactOptional(),
    VolumeType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The volume type. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSVolumeTypes.html"> Amazon EBS Volume Types</a>.</p> <ul> <li> <p> <code>standard</code> - Magnetic. Magnetic volumes must have a minimum size of 1 GiB and a maximum size of 1024 GiB.</p> </li> <li> <p> <code>io1</code> - Provisioned IOPS (SSD). PIOPS volumes must have a minimum size of 4 GiB and a maximum size of 16384 GiB.</p> </li> <li> <p> <code>gp2</code> - General Purpose (SSD). General purpose volumes must have a minimum size of 1 GiB and a maximum size of 16384 GiB.</p> </li> <li> <p> <code>st1</code> - Throughput Optimized hard disk drive (HDD). Throughput optimized HDD volumes must have a minimum size of 500 GiB and a maximum size of 16384 GiB.</p> </li> <li> <p> <code>sc1</code> - Cold HDD. Cold HDD volumes must have a minimum size of 500 GiB and a maximum size of 16384 GiB.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Iops: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'For PIOPS volumes, the IOPS per disk.' }),
      )
      .exactOptional(),
    Encrypted: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether an Amazon EBS volume is encrypted. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSEncryption.html">Amazon EBS Encryption</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: "Describes an instance's Amazon EBS volume." })

export type Volume = z.infer<typeof VolumeSchema>

export const VolumesSchema = z.array(VolumeSchema)

export type Volumes = z.infer<typeof VolumesSchema>

export const DescribeVolumesResultSchema = z
  .object({
    Volumes: z
      .intersection(VolumesSchema, z.any().meta({ description: 'An array of volume IDs.' }))
      .exactOptional(),
  })
  .meta({ description: 'Contains the response to a <code>DescribeVolumes</code> request.' })

export type DescribeVolumesResult = z.infer<typeof DescribeVolumesResultSchema>

export const DescribeVolumesRequestSchema = z.object({
  InstanceId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The instance ID. If you use this parameter, <code>DescribeVolumes</code> returns descriptions of the volumes associated with the specified instance.',
        }),
    )
    .exactOptional(),
  StackId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "A stack ID. The action describes the stack's registered Amazon EBS volumes.",
        }),
    )
    .exactOptional(),
  RaidArrayId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The RAID array ID. If you use this parameter, <code>DescribeVolumes</code> returns descriptions of the volumes associated with the specified RAID array.',
        }),
    )
    .exactOptional(),
  VolumeIds: z
    .intersection(
      StringsSchema,
      z
        .any()
        .meta({
          description:
            'Am array of volume IDs. If you use this parameter, <code>DescribeVolumes</code> returns descriptions of the specified volumes. Otherwise, it returns a description of every volume.',
        }),
    )
    .exactOptional(),
})

export type DescribeVolumesRequest = z.infer<typeof DescribeVolumesRequestSchema>

export const DetachElasticLoadBalancerRequestSchema = z.object({
  ElasticLoadBalancerName: z.intersection(
    StringSchema,
    z.any().meta({ description: "The Elastic Load Balancing instance's name." }),
  ),
  LayerId: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description: 'The ID of the layer that the Elastic Load Balancing instance is attached to.',
      }),
  ),
})

export type DetachElasticLoadBalancerRequest = z.infer<
  typeof DetachElasticLoadBalancerRequestSchema
>

export const DisassociateElasticIpRequestSchema = z.object({
  ElasticIp: z.intersection(StringSchema, z.any().meta({ description: 'The Elastic IP address.' })),
})

export type DisassociateElasticIpRequest = z.infer<typeof DisassociateElasticIpRequestSchema>

export const GetHostnameSuggestionResultSchema = z
  .object({
    LayerId: z
      .intersection(StringSchema, z.any().meta({ description: 'The layer ID.' }))
      .exactOptional(),
    Hostname: z
      .intersection(StringSchema, z.any().meta({ description: 'The generated host name.' }))
      .exactOptional(),
  })
  .meta({ description: 'Contains the response to a <code>GetHostnameSuggestion</code> request.' })

export type GetHostnameSuggestionResult = z.infer<typeof GetHostnameSuggestionResultSchema>

export const GetHostnameSuggestionRequestSchema = z.object({
  LayerId: z.intersection(StringSchema, z.any().meta({ description: 'The layer ID.' })),
})

export type GetHostnameSuggestionRequest = z.infer<typeof GetHostnameSuggestionRequestSchema>

export const TemporaryCredentialSchema = z
  .object({
    Username: z
      .intersection(StringSchema, z.any().meta({ description: 'The user name.' }))
      .exactOptional(),
    Password: z
      .intersection(StringSchema, z.any().meta({ description: 'The password.' }))
      .exactOptional(),
    ValidForInMinutes: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The length of time (in minutes) that the grant is valid. When the grant expires, at the end of this period, the user will no longer be able to use the credentials to log in. If they are logged in at the time, they will be automatically logged out.',
          }),
      )
      .exactOptional(),
    InstanceId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: "The instance's AWS OpsWorks Stacks ID." }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the data needed by RDP clients such as the Microsoft Remote Desktop Connection to log in to the instance.',
  })

export type TemporaryCredential = z.infer<typeof TemporaryCredentialSchema>

export const GrantAccessResultSchema = z
  .object({
    TemporaryCredential: z
      .intersection(
        TemporaryCredentialSchema,
        z
          .any()
          .meta({
            description:
              'A <code>TemporaryCredential</code> object that contains the data needed to log in to the instance by RDP clients, such as the Microsoft Remote Desktop Connection.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the response to a <code>GrantAccess</code> request.' })

export type GrantAccessResult = z.infer<typeof GrantAccessResultSchema>

export const ValidForInMinutesSchema = z.int().min(60).max(1440)

export type ValidForInMinutes = z.infer<typeof ValidForInMinutesSchema>

export const GrantAccessRequestSchema = z.object({
  InstanceId: z.intersection(
    StringSchema,
    z.any().meta({ description: "The instance's AWS OpsWorks Stacks ID." }),
  ),
  ValidForInMinutes: z
    .intersection(
      ValidForInMinutesSchema,
      z
        .any()
        .meta({
          description:
            'The length of time (in minutes) that the grant is valid. When the grant expires at the end of this period, the user will no longer be able to use the credentials to log in. If the user is logged in at the time, he or she automatically will be logged out.',
        }),
    )
    .exactOptional(),
})

export type GrantAccessRequest = z.infer<typeof GrantAccessRequestSchema>

export const TagValueSchema = z.string()

export type TagValue = z.infer<typeof TagValueSchema>

export const TagsSchema = z.record(z.string(), TagValueSchema)

export type Tags = z.infer<typeof TagsSchema>

export const NextTokenSchema = z.string()

export type NextToken = z.infer<typeof NextTokenSchema>

export const ListTagsResultSchema = z
  .object({
    Tags: z
      .intersection(
        TagsSchema,
        z
          .any()
          .meta({
            description:
              'A set of key-value pairs that contain tag keys and tag values that are attached to a stack or layer.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              "If a paginated request does not return all of the remaining results, this parameter is set to a token that you can assign to the request object's <code>NextToken</code> parameter to get the next set of results. If the previous paginated request returned all of the remaining results, this parameter is set to <code>null</code>. ",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the response to a <code>ListTags</code> request.' })

export type ListTagsResult = z.infer<typeof ListTagsResultSchema>

export const ResourceArnSchema = z.string()

export type ResourceArn = z.infer<typeof ResourceArnSchema>

export const MaxResultsSchema = z.int()

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const ListTagsRequestSchema = z.object({
  ResourceArn: z.intersection(
    ResourceArnSchema,
    z.any().meta({ description: "The stack or layer's Amazon Resource Number (ARN)." }),
  ),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'Do not use. A validation exception occurs if you add a <code>MaxResults</code> parameter to a <code>ListTagsRequest</code> call. ',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'Do not use. A validation exception occurs if you add a <code>NextToken</code> parameter to a <code>ListTagsRequest</code> call. ',
        }),
    )
    .exactOptional(),
})

export type ListTagsRequest = z.infer<typeof ListTagsRequestSchema>

export const RebootInstanceRequestSchema = z.object({
  InstanceId: z.intersection(StringSchema, z.any().meta({ description: 'The instance ID.' })),
})

export type RebootInstanceRequest = z.infer<typeof RebootInstanceRequestSchema>

export const RegisterEcsClusterResultSchema = z
  .object({
    EcsClusterArn: z
      .intersection(StringSchema, z.any().meta({ description: "The cluster's ARN." }))
      .exactOptional(),
  })
  .meta({ description: 'Contains the response to a <code>RegisterEcsCluster</code> request.' })

export type RegisterEcsClusterResult = z.infer<typeof RegisterEcsClusterResultSchema>

export const RegisterEcsClusterRequestSchema = z.object({
  EcsClusterArn: z.intersection(StringSchema, z.any().meta({ description: "The cluster's ARN." })),
  StackId: z.intersection(StringSchema, z.any().meta({ description: 'The stack ID.' })),
})

export type RegisterEcsClusterRequest = z.infer<typeof RegisterEcsClusterRequestSchema>

export const RegisterElasticIpResultSchema = z
  .object({
    ElasticIp: z
      .intersection(StringSchema, z.any().meta({ description: 'The Elastic IP address.' }))
      .exactOptional(),
  })
  .meta({ description: 'Contains the response to a <code>RegisterElasticIp</code> request.' })

export type RegisterElasticIpResult = z.infer<typeof RegisterElasticIpResultSchema>

export const RegisterElasticIpRequestSchema = z.object({
  ElasticIp: z.intersection(StringSchema, z.any().meta({ description: 'The Elastic IP address.' })),
  StackId: z.intersection(StringSchema, z.any().meta({ description: 'The stack ID.' })),
})

export type RegisterElasticIpRequest = z.infer<typeof RegisterElasticIpRequestSchema>

export const RegisterInstanceResultSchema = z
  .object({
    InstanceId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: "The registered instance's AWS OpsWorks Stacks ID." }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the response to a <code>RegisterInstanceResult</code> request.' })

export type RegisterInstanceResult = z.infer<typeof RegisterInstanceResultSchema>

export const InstanceIdentitySchema = z
  .object({
    Document: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A JSON document that contains the metadata.' }),
      )
      .exactOptional(),
    Signature: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "A signature that can be used to verify the document's accuracy and authenticity.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains a description of an Amazon EC2 instance from the Amazon EC2 metadata service. For more information, see <a href="https://docs.aws.amazon.com/sdkfornet/latest/apidocs/Index.html">Instance Metadata and User Data</a>.',
  })

export type InstanceIdentity = z.infer<typeof InstanceIdentitySchema>

export const RegisterInstanceRequestSchema = z.object({
  StackId: z.intersection(
    StringSchema,
    z
      .any()
      .meta({ description: 'The ID of the stack that the instance is to be registered with.' }),
  ),
  Hostname: z
    .intersection(StringSchema, z.any().meta({ description: "The instance's hostname." }))
    .exactOptional(),
  PublicIp: z
    .intersection(StringSchema, z.any().meta({ description: "The instance's public IP address." }))
    .exactOptional(),
  PrivateIp: z
    .intersection(StringSchema, z.any().meta({ description: "The instance's private IP address." }))
    .exactOptional(),
  RsaPublicKey: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The instances public RSA key. This key is used to encrypt communication between the instance and the service.',
        }),
    )
    .exactOptional(),
  RsaPublicKeyFingerprint: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The instances public RSA key fingerprint.' }),
    )
    .exactOptional(),
  InstanceIdentity: z
    .intersection(
      InstanceIdentitySchema,
      z
        .any()
        .meta({ description: "An InstanceIdentity object that contains the instance's identity." }),
    )
    .exactOptional(),
})

export type RegisterInstanceRequest = z.infer<typeof RegisterInstanceRequestSchema>

export const RegisterRdsDbInstanceRequestSchema = z.object({
  StackId: z.intersection(StringSchema, z.any().meta({ description: 'The stack ID.' })),
  RdsDbInstanceArn: z.intersection(
    StringSchema,
    z.any().meta({ description: "The Amazon RDS instance's ARN." }),
  ),
  DbUser: z.intersection(
    StringSchema,
    z.any().meta({ description: "The database's master user name." }),
  ),
  DbPassword: z.intersection(StringSchema, z.any().meta({ description: 'The database password.' })),
})

export type RegisterRdsDbInstanceRequest = z.infer<typeof RegisterRdsDbInstanceRequestSchema>

export const RegisterVolumeResultSchema = z
  .object({
    VolumeId: z
      .intersection(StringSchema, z.any().meta({ description: 'The volume ID.' }))
      .exactOptional(),
  })
  .meta({ description: 'Contains the response to a <code>RegisterVolume</code> request.' })

export type RegisterVolumeResult = z.infer<typeof RegisterVolumeResultSchema>

export const RegisterVolumeRequestSchema = z.object({
  Ec2VolumeId: z
    .intersection(StringSchema, z.any().meta({ description: 'The Amazon EBS volume ID.' }))
    .exactOptional(),
  StackId: z.intersection(StringSchema, z.any().meta({ description: 'The stack ID.' })),
})

export type RegisterVolumeRequest = z.infer<typeof RegisterVolumeRequestSchema>

export const SetLoadBasedAutoScalingRequestSchema = z.object({
  LayerId: z.intersection(StringSchema, z.any().meta({ description: 'The layer ID.' })),
  Enable: z
    .intersection(
      BooleanSchema,
      z.any().meta({ description: 'Enables load-based auto scaling for the layer.' }),
    )
    .exactOptional(),
  UpScaling: z
    .intersection(
      AutoScalingThresholdsSchema,
      z
        .any()
        .meta({
          description:
            'An <code>AutoScalingThresholds</code> object with the upscaling threshold configuration. If the load exceeds these thresholds for a specified amount of time, AWS OpsWorks Stacks starts a specified number of instances.',
        }),
    )
    .exactOptional(),
  DownScaling: z
    .intersection(
      AutoScalingThresholdsSchema,
      z
        .any()
        .meta({
          description:
            'An <code>AutoScalingThresholds</code> object with the downscaling threshold configuration. If the load falls below these thresholds for a specified amount of time, AWS OpsWorks Stacks stops a specified number of instances.',
        }),
    )
    .exactOptional(),
})

export type SetLoadBasedAutoScalingRequest = z.infer<typeof SetLoadBasedAutoScalingRequestSchema>

export const SetPermissionRequestSchema = z.object({
  StackId: z.intersection(StringSchema, z.any().meta({ description: 'The stack ID.' })),
  IamUserArn: z.intersection(
    StringSchema,
    z.any().meta({ description: "The user's IAM ARN. This can also be a federated user's ARN." }),
  ),
  AllowSsh: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({ description: 'The user is allowed to use SSH to communicate with the instance.' }),
    )
    .exactOptional(),
  AllowSudo: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({ description: 'The user is allowed to use <b>sudo</b> to elevate privileges.' }),
    )
    .exactOptional(),
  Level: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The user\'s permission level, which must be set to one of the following strings. You cannot set your own permissions level.</p> <ul> <li> <p> <code>deny</code> </p> </li> <li> <p> <code>show</code> </p> </li> <li> <p> <code>deploy</code> </p> </li> <li> <p> <code>manage</code> </p> </li> <li> <p> <code>iam_only</code> </p> </li> </ul> <p>For more information about the permissions associated with these levels, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
        }),
    )
    .exactOptional(),
})

export type SetPermissionRequest = z.infer<typeof SetPermissionRequestSchema>

export const SetTimeBasedAutoScalingRequestSchema = z.object({
  InstanceId: z.intersection(StringSchema, z.any().meta({ description: 'The instance ID.' })),
  AutoScalingSchedule: z
    .intersection(
      WeeklyAutoScalingScheduleSchema,
      z
        .any()
        .meta({ description: 'An <code>AutoScalingSchedule</code> with the instance schedule.' }),
    )
    .exactOptional(),
})

export type SetTimeBasedAutoScalingRequest = z.infer<typeof SetTimeBasedAutoScalingRequestSchema>

export const StartInstanceRequestSchema = z.object({
  InstanceId: z.intersection(StringSchema, z.any().meta({ description: 'The instance ID.' })),
})

export type StartInstanceRequest = z.infer<typeof StartInstanceRequestSchema>

export const StartStackRequestSchema = z.object({
  StackId: z.intersection(StringSchema, z.any().meta({ description: 'The stack ID.' })),
})

export type StartStackRequest = z.infer<typeof StartStackRequestSchema>

export const StopInstanceRequestSchema = z.object({
  InstanceId: z.intersection(StringSchema, z.any().meta({ description: 'The instance ID.' })),
  Force: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "Specifies whether to force an instance to stop. If the instance's root device type is <code>ebs</code>, or EBS-backed, adding the <code>Force</code> parameter to the <code>StopInstances</code> API call disassociates the AWS OpsWorks Stacks instance from EC2, and forces deletion of <i>only</i> the OpsWorks Stacks instance. You must also delete the formerly-associated instance in EC2 after troubleshooting and replacing the AWS OpsWorks Stacks instance with a new one.",
        }),
    )
    .exactOptional(),
})

export type StopInstanceRequest = z.infer<typeof StopInstanceRequestSchema>

export const StopStackRequestSchema = z.object({
  StackId: z.intersection(StringSchema, z.any().meta({ description: 'The stack ID.' })),
})

export type StopStackRequest = z.infer<typeof StopStackRequestSchema>

export const TagResourceRequestSchema = z.object({
  ResourceArn: z.intersection(
    ResourceArnSchema,
    z.any().meta({ description: "The stack or layer's Amazon Resource Number (ARN)." }),
  ),
  Tags: z.intersection(
    TagsSchema,
    z
      .any()
      .meta({
        description:
          '<p>A map that contains tag keys and tag values that are attached to a stack or layer.</p> <ul> <li> <p>The key cannot be empty.</p> </li> <li> <p>The key can be a maximum of 127 characters, and can contain only Unicode letters, numbers, or separators, or the following special characters: <code>+ - = . _ : /</code> </p> </li> <li> <p>The value can be a maximum 255 characters, and contain only Unicode letters, numbers, or separators, or the following special characters: <code>+ - = . _ : /</code> </p> </li> <li> <p>Leading and trailing white spaces are trimmed from both the key and value.</p> </li> <li> <p>A maximum of 40 tags is allowed for any resource.</p> </li> </ul>',
      }),
  ),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UnassignInstanceRequestSchema = z.object({
  InstanceId: z.intersection(StringSchema, z.any().meta({ description: 'The instance ID.' })),
})

export type UnassignInstanceRequest = z.infer<typeof UnassignInstanceRequestSchema>

export const UnassignVolumeRequestSchema = z.object({
  VolumeId: z.intersection(StringSchema, z.any().meta({ description: 'The volume ID.' })),
})

export type UnassignVolumeRequest = z.infer<typeof UnassignVolumeRequestSchema>

export const TagKeySchema = z.string()

export type TagKey = z.infer<typeof TagKeySchema>

export const TagKeysSchema = z.array(TagKeySchema)

export type TagKeys = z.infer<typeof TagKeysSchema>

export const UntagResourceRequestSchema = z.object({
  ResourceArn: z.intersection(
    ResourceArnSchema,
    z.any().meta({ description: "The stack or layer's Amazon Resource Number (ARN)." }),
  ),
  TagKeys: z.intersection(
    TagKeysSchema,
    z
      .any()
      .meta({ description: 'A list of the keys of tags to be removed from a stack or layer.' }),
  ),
})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateAppRequestSchema = z.object({
  AppId: z.intersection(StringSchema, z.any().meta({ description: 'The app ID.' })),
  Name: z
    .intersection(StringSchema, z.any().meta({ description: 'The app name.' }))
    .exactOptional(),
  Description: z
    .intersection(StringSchema, z.any().meta({ description: 'A description of the app.' }))
    .exactOptional(),
  DataSources: z
    .intersection(DataSourcesSchema, z.any().meta({ description: "The app's data sources." }))
    .exactOptional(),
  Type: z
    .intersection(AppTypeSchema, z.any().meta({ description: 'The app type.' }))
    .exactOptional(),
  AppSource: z
    .intersection(
      SourceSchema,
      z
        .any()
        .meta({ description: 'A <code>Source</code> object that specifies the app repository.' }),
    )
    .exactOptional(),
  Domains: z
    .intersection(
      StringsSchema,
      z
        .any()
        .meta({
          description:
            "The app's virtual host settings, with multiple domains separated by commas. For example: <code>'www.example.com, example.com'</code> ",
        }),
    )
    .exactOptional(),
  EnableSsl: z
    .intersection(
      BooleanSchema,
      z.any().meta({ description: 'Whether SSL is enabled for the app.' }),
    )
    .exactOptional(),
  SslConfiguration: z
    .intersection(
      SslConfigurationSchema,
      z
        .any()
        .meta({
          description: 'An <code>SslConfiguration</code> object with the SSL configuration.',
        }),
    )
    .exactOptional(),
  Attributes: z
    .intersection(
      AppAttributesSchema,
      z
        .any()
        .meta({
          description:
            'One or more user-defined key/value pairs to be added to the stack attributes.',
        }),
    )
    .exactOptional(),
  Environment: z
    .intersection(
      EnvironmentVariablesSchema,
      z
        .any()
        .meta({
          description:
            '<p>An array of <code>EnvironmentVariable</code> objects that specify environment variables to be associated with the app. After you deploy the app, these variables are defined on the associated app server instances.For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingapps-creating.html#workingapps-creating-environment"> Environment Variables</a>.</p> <p>There is no specific limit on the number of environment variables. However, the size of the associated data structure - which includes the variables\' names, values, and protected flag values - cannot exceed 20 KB. This limit should accommodate most if not all use cases. Exceeding it will cause an exception with the message, "Environment: is too large (maximum is 20 KB)."</p> <note> <p>If you have specified one or more environment variables, you cannot modify the stack\'s Chef version.</p> </note>',
        }),
    )
    .exactOptional(),
})

export type UpdateAppRequest = z.infer<typeof UpdateAppRequestSchema>

export const UpdateElasticIpRequestSchema = z.object({
  ElasticIp: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The IP address for which you want to update the name.' }),
  ),
  Name: z
    .intersection(StringSchema, z.any().meta({ description: 'The new name.' }))
    .exactOptional(),
})

export type UpdateElasticIpRequest = z.infer<typeof UpdateElasticIpRequestSchema>

export const UpdateInstanceRequestSchema = z.object({
  InstanceId: z.intersection(StringSchema, z.any().meta({ description: 'The instance ID.' })),
  LayerIds: z
    .intersection(StringsSchema, z.any().meta({ description: "The instance's layer IDs." }))
    .exactOptional(),
  InstanceType: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The instance type, such as <code>t2.micro</code>. For a list of supported instance types, open the stack in the console, choose <b>Instances</b>, and choose <b>+ Instance</b>. The <b>Size</b> list contains the currently supported types. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html">Instance Families and Types</a>. The parameter values that you use to specify the various types are in the <b>API Name</b> column of the <b>Available Instance Types</b> table.',
        }),
    )
    .exactOptional(),
  AutoScalingType: z
    .intersection(
      AutoScalingTypeSchema,
      z
        .any()
        .meta({
          description:
            'For load-based or time-based instances, the type. Windows stacks can use only time-based instances.',
        }),
    )
    .exactOptional(),
  Hostname: z
    .intersection(StringSchema, z.any().meta({ description: 'The instance host name.' }))
    .exactOptional(),
  Os: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The instance\'s operating system, which must be set to one of the following. You cannot update an instance that is using a custom AMI.</p> <ul> <li> <p>A supported Linux operating system: An Amazon Linux version, such as <code>Amazon Linux 2018.03</code>, <code>Amazon Linux 2017.09</code>, <code>Amazon Linux 2017.03</code>, <code>Amazon Linux 2016.09</code>, <code>Amazon Linux 2016.03</code>, <code>Amazon Linux 2015.09</code>, or <code>Amazon Linux 2015.03</code>.</p> </li> <li> <p>A supported Ubuntu operating system, such as <code>Ubuntu 16.04 LTS</code>, <code>Ubuntu 14.04 LTS</code>, or <code>Ubuntu 12.04 LTS</code>.</p> </li> <li> <p> <code>CentOS Linux 7</code> </p> </li> <li> <p> <code>Red Hat Enterprise Linux 7</code> </p> </li> <li> <p>A supported Windows operating system, such as <code>Microsoft Windows Server 2012 R2 Base</code>, <code>Microsoft Windows Server 2012 R2 with SQL Server Express</code>, <code>Microsoft Windows Server 2012 R2 with SQL Server Standard</code>, or <code>Microsoft Windows Server 2012 R2 with SQL Server Web</code>.</p> </li> </ul> <p>For more information about supported operating systems, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-os.html">AWS OpsWorks Stacks Operating Systems</a>.</p> <p>The default option is the current Amazon Linux version. If you set this parameter to <code>Custom</code>, you must use the AmiId parameter to specify the custom AMI that you want to use. For more information about supported operating systems, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-os.html">Operating Systems</a>. For more information about how to use custom AMIs with OpsWorks, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-custom-ami.html">Using Custom AMIs</a>.</p> <note> <p>You can specify a different Linux operating system for the updated stack, but you cannot change from Linux to Windows or Windows to Linux.</p> </note>',
        }),
    )
    .exactOptional(),
  AmiId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the AMI that was used to create the instance. The value of this parameter must be the same AMI ID that the instance is already using. You cannot apply a new AMI to an instance by running UpdateInstance. UpdateInstance does not work on instances that are using custom AMIs. ',
        }),
    )
    .exactOptional(),
  SshKeyName: z
    .intersection(
      StringSchema,
      z.any().meta({ description: "The instance's Amazon EC2 key name." }),
    )
    .exactOptional(),
  Architecture: z
    .intersection(
      ArchitectureSchema,
      z
        .any()
        .meta({
          description:
            'The instance architecture. Instance types do not necessarily support both architectures. For a list of the architectures that are supported by the different instance types, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html">Instance Families and Types</a>.',
        }),
    )
    .exactOptional(),
  InstallUpdatesOnBoot: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            '<p>Whether to install operating system and package updates when the instance boots. The default value is <code>true</code>. To control when updates are installed, set this value to <code>false</code>. You must then update your instances manually by using <a>CreateDeployment</a> to run the <code>update_dependencies</code> stack command or by manually running <code>yum</code> (Amazon Linux) or <code>apt-get</code> (Ubuntu) on the instances. </p> <note> <p>We strongly recommend using the default value of <code>true</code>, to ensure that your instances have the latest security updates.</p> </note>',
        }),
    )
    .exactOptional(),
  EbsOptimized: z
    .intersection(BooleanSchema, z.any().meta({ description: 'This property cannot be updated.' }))
    .exactOptional(),
  AgentVersion: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>The default AWS OpsWorks Stacks agent version. You have the following options:</p> <ul> <li> <p> <code>INHERIT</code> - Use the stack's default agent version setting.</p> </li> <li> <p> <i>version_number</i> - Use the specified agent version. This value overrides the stack's default setting. To update the agent version, you must edit the instance configuration and specify a new version. AWS OpsWorks Stacks then automatically installs that version on the instance.</p> </li> </ul> <p>The default setting is <code>INHERIT</code>. To specify an agent version, you must use the complete version number, not the abbreviated number shown on the console. For a list of available agent version numbers, call <a>DescribeAgentVersions</a>.</p> <p>AgentVersion cannot be set to Chef 12.2.</p>",
        }),
    )
    .exactOptional(),
})

export type UpdateInstanceRequest = z.infer<typeof UpdateInstanceRequestSchema>

export const UpdateLayerRequestSchema = z.object({
  LayerId: z.intersection(StringSchema, z.any().meta({ description: 'The layer ID.' })),
  Name: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The layer name, which is used by the console.' }),
    )
    .exactOptional(),
  Shortname: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>For custom layers only, use this parameter to specify the layer\'s short name, which is used internally by AWS OpsWorks Stacks and by Chef. The short name is also used as the name for the directory where your app files are installed. It can have a maximum of 200 characters and must be in the following format: /\\A[a-z0-9\\-\\_\\.]+\\Z/.</p> <p>The built-in layers\' short names are defined by AWS OpsWorks Stacks. For more information, see the <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/layers.html">Layer Reference</a> </p>',
        }),
    )
    .exactOptional(),
  Attributes: z
    .intersection(
      LayerAttributesSchema,
      z
        .any()
        .meta({
          description:
            'One or more user-defined key/value pairs to be added to the stack attributes.',
        }),
    )
    .exactOptional(),
  CloudWatchLogsConfiguration: z
    .intersection(
      CloudWatchLogsConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'Specifies CloudWatch Logs configuration options for the layer. For more information, see <a>CloudWatchLogsLogStream</a>.',
        }),
    )
    .exactOptional(),
  CustomInstanceProfileArn: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of an IAM profile to be used for all of the layer\'s EC2 instances. For more information about IAM ARNs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">Using Identifiers</a>.',
        }),
    )
    .exactOptional(),
  CustomJson: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A JSON-formatted string containing custom stack configuration and deployment attributes to be installed on the layer\'s instances. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingcookbook-json-override.html"> Using Custom JSON</a>. ',
        }),
    )
    .exactOptional(),
  CustomSecurityGroupIds: z
    .intersection(
      StringsSchema,
      z.any().meta({ description: "An array containing the layer's custom security group IDs." }),
    )
    .exactOptional(),
  Packages: z
    .intersection(
      StringsSchema,
      z
        .any()
        .meta({
          description:
            "An array of <code>Package</code> objects that describe the layer's packages.",
        }),
    )
    .exactOptional(),
  VolumeConfigurations: z
    .intersection(
      VolumeConfigurationsSchema,
      z
        .any()
        .meta({
          description:
            "A <code>VolumeConfigurations</code> object that describes the layer's Amazon EBS volumes.",
        }),
    )
    .exactOptional(),
  EnableAutoHealing: z
    .intersection(
      BooleanSchema,
      z.any().meta({ description: 'Whether to disable auto healing for the layer.' }),
    )
    .exactOptional(),
  AutoAssignElasticIps: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Whether to automatically assign an <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/elastic-ip-addresses-eip.html">Elastic IP address</a> to the layer\'s instances. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinglayers-basics-edit.html">How to Edit a Layer</a>.',
        }),
    )
    .exactOptional(),
  AutoAssignPublicIps: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'For stacks that are running in a VPC, whether to automatically assign a public IP address to the layer\'s instances. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinglayers-basics-edit.html">How to Edit a Layer</a>.',
        }),
    )
    .exactOptional(),
  CustomRecipes: z
    .intersection(
      RecipesSchema,
      z
        .any()
        .meta({
          description:
            "A <code>LayerCustomRecipes</code> object that specifies the layer's custom recipes.",
        }),
    )
    .exactOptional(),
  InstallUpdatesOnBoot: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            '<p>Whether to install operating system and package updates when the instance boots. The default value is <code>true</code>. To control when updates are installed, set this value to <code>false</code>. You must then update your instances manually by using <a>CreateDeployment</a> to run the <code>update_dependencies</code> stack command or manually running <code>yum</code> (Amazon Linux) or <code>apt-get</code> (Ubuntu) on the instances. </p> <note> <p>We strongly recommend using the default value of <code>true</code>, to ensure that your instances have the latest security updates.</p> </note>',
        }),
    )
    .exactOptional(),
  UseEbsOptimizedInstances: z
    .intersection(
      BooleanSchema,
      z.any().meta({ description: 'Whether to use Amazon EBS-optimized instances.' }),
    )
    .exactOptional(),
  LifecycleEventConfiguration: z
    .intersection(LifecycleEventConfigurationSchema, z.any().meta({ description: '<p/>' }))
    .exactOptional(),
})

export type UpdateLayerRequest = z.infer<typeof UpdateLayerRequestSchema>

export const UpdateMyUserProfileRequestSchema = z.object({
  SshPublicKey: z
    .intersection(StringSchema, z.any().meta({ description: "The user's SSH public key." }))
    .exactOptional(),
})

export type UpdateMyUserProfileRequest = z.infer<typeof UpdateMyUserProfileRequestSchema>

export const UpdateRdsDbInstanceRequestSchema = z.object({
  RdsDbInstanceArn: z.intersection(
    StringSchema,
    z.any().meta({ description: "The Amazon RDS instance's ARN." }),
  ),
  DbUser: z
    .intersection(StringSchema, z.any().meta({ description: 'The master user name.' }))
    .exactOptional(),
  DbPassword: z
    .intersection(StringSchema, z.any().meta({ description: 'The database password.' }))
    .exactOptional(),
})

export type UpdateRdsDbInstanceRequest = z.infer<typeof UpdateRdsDbInstanceRequestSchema>

export const UpdateStackRequestSchema = z.object({
  StackId: z.intersection(StringSchema, z.any().meta({ description: 'The stack ID.' })),
  Name: z
    .intersection(StringSchema, z.any().meta({ description: "The stack's new name." }))
    .exactOptional(),
  Attributes: z
    .intersection(
      StackAttributesSchema,
      z
        .any()
        .meta({
          description:
            'One or more user-defined key-value pairs to be added to the stack attributes.',
        }),
    )
    .exactOptional(),
  ServiceRoleArn: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: "Do not use this parameter. You cannot update a stack's service role.",
        }),
    )
    .exactOptional(),
  DefaultInstanceProfileArn: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of an IAM profile that is the default profile for all of the stack\'s EC2 instances. For more information about IAM ARNs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">Using Identifiers</a>.',
        }),
    )
    .exactOptional(),
  DefaultOs: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The stack\'s operating system, which must be set to one of the following:</p> <ul> <li> <p>A supported Linux operating system: An Amazon Linux version, such as <code>Amazon Linux 2018.03</code>, <code>Amazon Linux 2017.09</code>, <code>Amazon Linux 2017.03</code>, <code>Amazon Linux 2016.09</code>, <code>Amazon Linux 2016.03</code>, <code>Amazon Linux 2015.09</code>, or <code>Amazon Linux 2015.03</code>.</p> </li> <li> <p>A supported Ubuntu operating system, such as <code>Ubuntu 16.04 LTS</code>, <code>Ubuntu 14.04 LTS</code>, or <code>Ubuntu 12.04 LTS</code>.</p> </li> <li> <p> <code>CentOS Linux 7</code> </p> </li> <li> <p> <code>Red Hat Enterprise Linux 7</code> </p> </li> <li> <p>A supported Windows operating system, such as <code>Microsoft Windows Server 2012 R2 Base</code>, <code>Microsoft Windows Server 2012 R2 with SQL Server Express</code>, <code>Microsoft Windows Server 2012 R2 with SQL Server Standard</code>, or <code>Microsoft Windows Server 2012 R2 with SQL Server Web</code>.</p> </li> <li> <p>A custom AMI: <code>Custom</code>. You specify the custom AMI you want to use when you create instances. For more information about how to use custom AMIs with OpsWorks, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-custom-ami.html">Using Custom AMIs</a>.</p> </li> </ul> <p>The default option is the stack\'s current operating system. For more information about supported operating systems, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-os.html">AWS OpsWorks Stacks Operating Systems</a>.</p>',
        }),
    )
    .exactOptional(),
  HostnameTheme: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>The stack's new host name theme, with spaces replaced by underscores. The theme is used to generate host names for the stack's instances. By default, <code>HostnameTheme</code> is set to <code>Layer_Dependent</code>, which creates host names by appending integers to the layer's short name. The other themes are:</p> <ul> <li> <p> <code>Baked_Goods</code> </p> </li> <li> <p> <code>Clouds</code> </p> </li> <li> <p> <code>Europe_Cities</code> </p> </li> <li> <p> <code>Fruits</code> </p> </li> <li> <p> <code>Greek_Deities_and_Titans</code> </p> </li> <li> <p> <code>Legendary_creatures_from_Japan</code> </p> </li> <li> <p> <code>Planets_and_Moons</code> </p> </li> <li> <p> <code>Roman_Deities</code> </p> </li> <li> <p> <code>Scottish_Islands</code> </p> </li> <li> <p> <code>US_Cities</code> </p> </li> <li> <p> <code>Wild_Cats</code> </p> </li> </ul> <p>To obtain a generated host name, call <code>GetHostNameSuggestion</code>, which returns a host name based on the current theme.</p>",
        }),
    )
    .exactOptional(),
  DefaultAvailabilityZone: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The stack\'s default Availability Zone, which must be in the stack\'s region. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html">Regions and Endpoints</a>. If you also specify a value for <code>DefaultSubnetId</code>, the subnet must be in the same zone. For more information, see <a>CreateStack</a>. ',
        }),
    )
    .exactOptional(),
  DefaultSubnetId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "The stack's default VPC subnet ID. This parameter is required if you specify a value for the <code>VpcId</code> parameter. All instances are launched into this subnet unless you specify otherwise when you create the instance. If you also specify a value for <code>DefaultAvailabilityZone</code>, the subnet must be in that zone. For information on default values and when this parameter is required, see the <code>VpcId</code> parameter description. ",
        }),
    )
    .exactOptional(),
  CustomJson: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>A string that contains user-defined, custom JSON. It can be used to override the corresponding default stack configuration JSON values or to pass data to recipes. The string should be in the following format:</p> <p> <code>"{\\"key1\\": \\"value1\\", \\"key2\\": \\"value2\\",...}"</code> </p> <p>For more information about custom JSON, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingstacks-json.html">Use Custom JSON to Modify the Stack Configuration Attributes</a>.</p>',
        }),
    )
    .exactOptional(),
  ConfigurationManager: z
    .intersection(
      StackConfigurationManagerSchema,
      z
        .any()
        .meta({
          description:
            'The configuration manager. When you update a stack, we recommend that you use the configuration manager to specify the Chef version: 12, 11.10, or 11.4 for Linux stacks, or 12.2 for Windows stacks. The default value for Linux stacks is currently 12.',
        }),
    )
    .exactOptional(),
  ChefConfiguration: z
    .intersection(
      ChefConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'A <code>ChefConfiguration</code> object that specifies whether to enable Berkshelf and the Berkshelf version on Chef 11.10 stacks. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingstacks-creating.html">Create a New Stack</a>.',
        }),
    )
    .exactOptional(),
  UseCustomCookbooks: z
    .intersection(
      BooleanSchema,
      z.any().meta({ description: 'Whether the stack uses custom cookbooks.' }),
    )
    .exactOptional(),
  CustomCookbooksSource: z
    .intersection(
      SourceSchema,
      z
        .any()
        .meta({
          description:
            'Contains the information required to retrieve an app or cookbook from a repository. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingapps-creating.html">Adding Apps</a> or <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingcookbook.html">Cookbooks and Recipes</a>.',
        }),
    )
    .exactOptional(),
  DefaultSshKeyName: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A default Amazon EC2 key-pair name. The default value is <code>none</code>. If you specify a key-pair name, AWS OpsWorks Stacks installs the public key on the instance and you can use the private key with an SSH client to log in to the instance. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-ssh.html"> Using SSH to Communicate with an Instance</a> and <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/security-ssh-access.html"> Managing SSH Access</a>. You can override this setting by specifying a different key pair, or no key pair, when you <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-add.html"> create an instance</a>. ',
        }),
    )
    .exactOptional(),
  DefaultRootDeviceType: z
    .intersection(
      RootDeviceTypeSchema,
      z
        .any()
        .meta({
          description:
            'The default root device type. This value is used by default for all instances in the stack, but you can override it when you create an instance. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ComponentsAMIs.html#storage-for-the-root-device">Storage for the Root Device</a>.',
        }),
    )
    .exactOptional(),
  UseOpsworksSecurityGroups: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            '<p>Whether to associate the AWS OpsWorks Stacks built-in security groups with the stack\'s layers.</p> <p>AWS OpsWorks Stacks provides a standard set of built-in security groups, one for each layer, which are associated with layers by default. <code>UseOpsworksSecurityGroups</code> allows you to provide your own custom security groups instead of using the built-in groups. <code>UseOpsworksSecurityGroups</code> has the following settings: </p> <ul> <li> <p>True - AWS OpsWorks Stacks automatically associates the appropriate built-in security group with each layer (default setting). You can associate additional security groups with a layer after you create it, but you cannot delete the built-in security group.</p> </li> <li> <p>False - AWS OpsWorks Stacks does not associate built-in security groups with layers. You must create appropriate EC2 security groups and associate a security group with each layer that you create. However, you can still manually associate a built-in security group with a layer on. Custom security groups are required only for those layers that need custom settings.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingstacks-creating.html">Create a New Stack</a>.</p>',
        }),
    )
    .exactOptional(),
  AgentVersion: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>The default AWS OpsWorks Stacks agent version. You have the following options:</p> <ul> <li> <p>Auto-update - Set this parameter to <code>LATEST</code>. AWS OpsWorks Stacks automatically installs new agent versions on the stack's instances as soon as they are available.</p> </li> <li> <p>Fixed version - Set this parameter to your preferred agent version. To update the agent version, you must edit the stack configuration and specify a new version. AWS OpsWorks Stacks then automatically installs that version on the stack's instances.</p> </li> </ul> <p>The default setting is <code>LATEST</code>. To specify an agent version, you must use the complete version number, not the abbreviated number shown on the console. For a list of available agent version numbers, call <a>DescribeAgentVersions</a>. AgentVersion cannot be set to Chef 12.2.</p> <note> <p>You can also specify an agent version when you create or update an instance, which overrides the stack's default setting.</p> </note>",
        }),
    )
    .exactOptional(),
})

export type UpdateStackRequest = z.infer<typeof UpdateStackRequestSchema>

export const UpdateUserProfileRequestSchema = z.object({
  IamUserArn: z.intersection(
    StringSchema,
    z.any().meta({ description: "The user IAM ARN. This can also be a federated user's ARN." }),
  ),
  SshUsername: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "The user's SSH user name. The allowable characters are [a-z], [A-Z], [0-9], '-', and '_'. If the specified name includes other punctuation marks, AWS OpsWorks Stacks removes them. For example, <code>my.name</code> will be changed to <code>myname</code>. If you do not specify an SSH user name, AWS OpsWorks Stacks generates one from the IAM user name. ",
        }),
    )
    .exactOptional(),
  SshPublicKey: z
    .intersection(StringSchema, z.any().meta({ description: "The user's new SSH public key." }))
    .exactOptional(),
  AllowSelfManagement: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Whether users can specify their own SSH public key through the My Settings page. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/security-settingsshkey.html">Managing User Permissions</a>.',
        }),
    )
    .exactOptional(),
})

export type UpdateUserProfileRequest = z.infer<typeof UpdateUserProfileRequestSchema>

export const UpdateVolumeRequestSchema = z.object({
  VolumeId: z.intersection(StringSchema, z.any().meta({ description: 'The volume ID.' })),
  Name: z
    .intersection(StringSchema, z.any().meta({ description: 'The new name.' }))
    .exactOptional(),
  MountPoint: z
    .intersection(StringSchema, z.any().meta({ description: 'The new mount point.' }))
    .exactOptional(),
})

export type UpdateVolumeRequest = z.infer<typeof UpdateVolumeRequestSchema>

export const AppAttributesKeysSchema = z.enum([
  'DocumentRoot',
  'RailsEnv',
  'AutoBundleOnDeploy',
  'AwsFlowRubySettings',
])

export type AppAttributesKeys = z.infer<typeof AppAttributesKeysSchema>

export const HourSchema = z.string()

export type Hour = z.infer<typeof HourSchema>

export const LayerAttributesKeysSchema = z.enum([
  'EcsClusterArn',
  'EnableHaproxyStats',
  'HaproxyStatsUrl',
  'HaproxyStatsUser',
  'HaproxyStatsPassword',
  'HaproxyHealthCheckUrl',
  'HaproxyHealthCheckMethod',
  'MysqlRootPassword',
  'MysqlRootPasswordUbiquitous',
  'GangliaUrl',
  'GangliaUser',
  'GangliaPassword',
  'MemcachedMemory',
  'NodejsVersion',
  'RubyVersion',
  'RubygemsVersion',
  'ManageBundler',
  'BundlerVersion',
  'RailsStack',
  'PassengerVersion',
  'Jvm',
  'JvmVersion',
  'JvmOptions',
  'JavaAppServer',
  'JavaAppServerVersion',
])

export type LayerAttributesKeys = z.infer<typeof LayerAttributesKeysSchema>

export const StackAttributesKeysSchema = z.literal('Color')

export type StackAttributesKeys = z.infer<typeof StackAttributesKeysSchema>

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

export const postXAmzTargetOpsWorks20130218AssignInstanceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.AssignInstance'),
  }),
  json: AssignInstanceRequestSchema,
})

export const postXAmzTargetOpsWorks20130218AssignVolumeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.AssignVolume'),
  }),
  json: AssignVolumeRequestSchema,
})

export const postXAmzTargetOpsWorks20130218AssociateElasticIpHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.AssociateElasticIp'),
  }),
  json: AssociateElasticIpRequestSchema,
})

export const postXAmzTargetOpsWorks20130218AttachElasticLoadBalancerHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.AttachElasticLoadBalancer'),
  }),
  json: AttachElasticLoadBalancerRequestSchema,
})

export const postXAmzTargetOpsWorks20130218CloneStackHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.CloneStack'),
  }),
  json: CloneStackRequestSchema,
  response: CloneStackResultSchema,
})

export const postXAmzTargetOpsWorks20130218CreateAppHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.CreateApp'),
  }),
  json: CreateAppRequestSchema,
  response: CreateAppResultSchema,
})

export const postXAmzTargetOpsWorks20130218CreateDeploymentHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.CreateDeployment'),
  }),
  json: CreateDeploymentRequestSchema,
  response: CreateDeploymentResultSchema,
})

export const postXAmzTargetOpsWorks20130218CreateInstanceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.CreateInstance'),
  }),
  json: CreateInstanceRequestSchema,
  response: CreateInstanceResultSchema,
})

export const postXAmzTargetOpsWorks20130218CreateLayerHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.CreateLayer'),
  }),
  json: CreateLayerRequestSchema,
  response: CreateLayerResultSchema,
})

export const postXAmzTargetOpsWorks20130218CreateStackHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.CreateStack'),
  }),
  json: CreateStackRequestSchema,
  response: CreateStackResultSchema,
})

export const postXAmzTargetOpsWorks20130218CreateUserProfileHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.CreateUserProfile'),
  }),
  json: CreateUserProfileRequestSchema,
  response: CreateUserProfileResultSchema,
})

export const postXAmzTargetOpsWorks20130218DeleteAppHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.DeleteApp'),
  }),
  json: DeleteAppRequestSchema,
})

export const postXAmzTargetOpsWorks20130218DeleteInstanceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.DeleteInstance'),
  }),
  json: DeleteInstanceRequestSchema,
})

export const postXAmzTargetOpsWorks20130218DeleteLayerHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.DeleteLayer'),
  }),
  json: DeleteLayerRequestSchema,
})

export const postXAmzTargetOpsWorks20130218DeleteStackHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.DeleteStack'),
  }),
  json: DeleteStackRequestSchema,
})

export const postXAmzTargetOpsWorks20130218DeleteUserProfileHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.DeleteUserProfile'),
  }),
  json: DeleteUserProfileRequestSchema,
})

export const postXAmzTargetOpsWorks20130218DeregisterEcsClusterHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.DeregisterEcsCluster'),
  }),
  json: DeregisterEcsClusterRequestSchema,
})

export const postXAmzTargetOpsWorks20130218DeregisterElasticIpHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.DeregisterElasticIp'),
  }),
  json: DeregisterElasticIpRequestSchema,
})

export const postXAmzTargetOpsWorks20130218DeregisterInstanceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.DeregisterInstance'),
  }),
  json: DeregisterInstanceRequestSchema,
})

export const postXAmzTargetOpsWorks20130218DeregisterRdsDbInstanceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.DeregisterRdsDbInstance'),
  }),
  json: DeregisterRdsDbInstanceRequestSchema,
})

export const postXAmzTargetOpsWorks20130218DeregisterVolumeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.DeregisterVolume'),
  }),
  json: DeregisterVolumeRequestSchema,
})

export const postXAmzTargetOpsWorks20130218DescribeAgentVersionsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.DescribeAgentVersions'),
  }),
  json: DescribeAgentVersionsRequestSchema,
  response: DescribeAgentVersionsResultSchema,
})

export const postXAmzTargetOpsWorks20130218DescribeAppsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.DescribeApps'),
  }),
  json: DescribeAppsRequestSchema,
  response: DescribeAppsResultSchema,
})

export const postXAmzTargetOpsWorks20130218DescribeCommandsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.DescribeCommands'),
  }),
  json: DescribeCommandsRequestSchema,
  response: DescribeCommandsResultSchema,
})

export const postXAmzTargetOpsWorks20130218DescribeDeploymentsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.DescribeDeployments'),
  }),
  json: DescribeDeploymentsRequestSchema,
  response: DescribeDeploymentsResultSchema,
})

export const postXAmzTargetOpsWorks20130218DescribeEcsClustersHandler = defineHandler({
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
    'x-amz-target': z.literal('OpsWorks_20130218.DescribeEcsClusters'),
  }),
  json: DescribeEcsClustersRequestSchema,
  response: DescribeEcsClustersResultSchema,
})

export const postXAmzTargetOpsWorks20130218DescribeElasticIpsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.DescribeElasticIps'),
  }),
  json: DescribeElasticIpsRequestSchema,
  response: DescribeElasticIpsResultSchema,
})

export const postXAmzTargetOpsWorks20130218DescribeElasticLoadBalancersHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.DescribeElasticLoadBalancers'),
  }),
  json: DescribeElasticLoadBalancersRequestSchema,
  response: DescribeElasticLoadBalancersResultSchema,
})

export const postXAmzTargetOpsWorks20130218DescribeInstancesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.DescribeInstances'),
  }),
  json: DescribeInstancesRequestSchema,
  response: DescribeInstancesResultSchema,
})

export const postXAmzTargetOpsWorks20130218DescribeLayersHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.DescribeLayers'),
  }),
  json: DescribeLayersRequestSchema,
  response: DescribeLayersResultSchema,
})

export const postXAmzTargetOpsWorks20130218DescribeLoadBasedAutoScalingHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.DescribeLoadBasedAutoScaling'),
  }),
  json: DescribeLoadBasedAutoScalingRequestSchema,
  response: DescribeLoadBasedAutoScalingResultSchema,
})

export const postXAmzTargetOpsWorks20130218DescribeMyUserProfileHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.DescribeMyUserProfile'),
  }),
  response: DescribeMyUserProfileResultSchema,
})

export const postXAmzTargetOpsWorks20130218DescribeOperatingSystemsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.DescribeOperatingSystems'),
  }),
  response: DescribeOperatingSystemsResponseSchema,
})

export const postXAmzTargetOpsWorks20130218DescribePermissionsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.DescribePermissions'),
  }),
  json: DescribePermissionsRequestSchema,
  response: DescribePermissionsResultSchema,
})

export const postXAmzTargetOpsWorks20130218DescribeRaidArraysHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.DescribeRaidArrays'),
  }),
  json: DescribeRaidArraysRequestSchema,
  response: DescribeRaidArraysResultSchema,
})

export const postXAmzTargetOpsWorks20130218DescribeRdsDbInstancesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.DescribeRdsDbInstances'),
  }),
  json: DescribeRdsDbInstancesRequestSchema,
  response: DescribeRdsDbInstancesResultSchema,
})

export const postXAmzTargetOpsWorks20130218DescribeServiceErrorsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.DescribeServiceErrors'),
  }),
  json: DescribeServiceErrorsRequestSchema,
  response: DescribeServiceErrorsResultSchema,
})

export const postXAmzTargetOpsWorks20130218DescribeStackProvisioningParametersHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('OpsWorks_20130218.DescribeStackProvisioningParameters'),
    }),
    json: DescribeStackProvisioningParametersRequestSchema,
    response: DescribeStackProvisioningParametersResultSchema,
  })

export const postXAmzTargetOpsWorks20130218DescribeStackSummaryHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.DescribeStackSummary'),
  }),
  json: DescribeStackSummaryRequestSchema,
  response: DescribeStackSummaryResultSchema,
})

export const postXAmzTargetOpsWorks20130218DescribeStacksHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.DescribeStacks'),
  }),
  json: DescribeStacksRequestSchema,
  response: DescribeStacksResultSchema,
})

export const postXAmzTargetOpsWorks20130218DescribeTimeBasedAutoScalingHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.DescribeTimeBasedAutoScaling'),
  }),
  json: DescribeTimeBasedAutoScalingRequestSchema,
  response: DescribeTimeBasedAutoScalingResultSchema,
})

export const postXAmzTargetOpsWorks20130218DescribeUserProfilesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.DescribeUserProfiles'),
  }),
  json: DescribeUserProfilesRequestSchema,
  response: DescribeUserProfilesResultSchema,
})

export const postXAmzTargetOpsWorks20130218DescribeVolumesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.DescribeVolumes'),
  }),
  json: DescribeVolumesRequestSchema,
  response: DescribeVolumesResultSchema,
})

export const postXAmzTargetOpsWorks20130218DetachElasticLoadBalancerHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.DetachElasticLoadBalancer'),
  }),
  json: DetachElasticLoadBalancerRequestSchema,
})

export const postXAmzTargetOpsWorks20130218DisassociateElasticIpHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.DisassociateElasticIp'),
  }),
  json: DisassociateElasticIpRequestSchema,
})

export const postXAmzTargetOpsWorks20130218GetHostnameSuggestionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.GetHostnameSuggestion'),
  }),
  json: GetHostnameSuggestionRequestSchema,
  response: GetHostnameSuggestionResultSchema,
})

export const postXAmzTargetOpsWorks20130218GrantAccessHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.GrantAccess'),
  }),
  json: GrantAccessRequestSchema,
  response: GrantAccessResultSchema,
})

export const postXAmzTargetOpsWorks20130218ListTagsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.ListTags'),
  }),
  json: ListTagsRequestSchema,
  response: ListTagsResultSchema,
})

export const postXAmzTargetOpsWorks20130218RebootInstanceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.RebootInstance'),
  }),
  json: RebootInstanceRequestSchema,
})

export const postXAmzTargetOpsWorks20130218RegisterEcsClusterHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.RegisterEcsCluster'),
  }),
  json: RegisterEcsClusterRequestSchema,
  response: RegisterEcsClusterResultSchema,
})

export const postXAmzTargetOpsWorks20130218RegisterElasticIpHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.RegisterElasticIp'),
  }),
  json: RegisterElasticIpRequestSchema,
  response: RegisterElasticIpResultSchema,
})

export const postXAmzTargetOpsWorks20130218RegisterInstanceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.RegisterInstance'),
  }),
  json: RegisterInstanceRequestSchema,
  response: RegisterInstanceResultSchema,
})

export const postXAmzTargetOpsWorks20130218RegisterRdsDbInstanceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.RegisterRdsDbInstance'),
  }),
  json: RegisterRdsDbInstanceRequestSchema,
})

export const postXAmzTargetOpsWorks20130218RegisterVolumeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.RegisterVolume'),
  }),
  json: RegisterVolumeRequestSchema,
  response: RegisterVolumeResultSchema,
})

export const postXAmzTargetOpsWorks20130218SetLoadBasedAutoScalingHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.SetLoadBasedAutoScaling'),
  }),
  json: SetLoadBasedAutoScalingRequestSchema,
})

export const postXAmzTargetOpsWorks20130218SetPermissionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.SetPermission'),
  }),
  json: SetPermissionRequestSchema,
})

export const postXAmzTargetOpsWorks20130218SetTimeBasedAutoScalingHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.SetTimeBasedAutoScaling'),
  }),
  json: SetTimeBasedAutoScalingRequestSchema,
})

export const postXAmzTargetOpsWorks20130218StartInstanceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.StartInstance'),
  }),
  json: StartInstanceRequestSchema,
})

export const postXAmzTargetOpsWorks20130218StartStackHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.StartStack'),
  }),
  json: StartStackRequestSchema,
})

export const postXAmzTargetOpsWorks20130218StopInstanceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.StopInstance'),
  }),
  json: StopInstanceRequestSchema,
})

export const postXAmzTargetOpsWorks20130218StopStackHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.StopStack'),
  }),
  json: StopStackRequestSchema,
})

export const postXAmzTargetOpsWorks20130218TagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.TagResource'),
  }),
  json: TagResourceRequestSchema,
})

export const postXAmzTargetOpsWorks20130218UnassignInstanceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.UnassignInstance'),
  }),
  json: UnassignInstanceRequestSchema,
})

export const postXAmzTargetOpsWorks20130218UnassignVolumeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.UnassignVolume'),
  }),
  json: UnassignVolumeRequestSchema,
})

export const postXAmzTargetOpsWorks20130218UntagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.UntagResource'),
  }),
  json: UntagResourceRequestSchema,
})

export const postXAmzTargetOpsWorks20130218UpdateAppHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.UpdateApp'),
  }),
  json: UpdateAppRequestSchema,
})

export const postXAmzTargetOpsWorks20130218UpdateElasticIpHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.UpdateElasticIp'),
  }),
  json: UpdateElasticIpRequestSchema,
})

export const postXAmzTargetOpsWorks20130218UpdateInstanceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.UpdateInstance'),
  }),
  json: UpdateInstanceRequestSchema,
})

export const postXAmzTargetOpsWorks20130218UpdateLayerHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.UpdateLayer'),
  }),
  json: UpdateLayerRequestSchema,
})

export const postXAmzTargetOpsWorks20130218UpdateMyUserProfileHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.UpdateMyUserProfile'),
  }),
  json: UpdateMyUserProfileRequestSchema,
})

export const postXAmzTargetOpsWorks20130218UpdateRdsDbInstanceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.UpdateRdsDbInstance'),
  }),
  json: UpdateRdsDbInstanceRequestSchema,
})

export const postXAmzTargetOpsWorks20130218UpdateStackHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.UpdateStack'),
  }),
  json: UpdateStackRequestSchema,
})

export const postXAmzTargetOpsWorks20130218UpdateUserProfileHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.UpdateUserProfile'),
  }),
  json: UpdateUserProfileRequestSchema,
})

export const postXAmzTargetOpsWorks20130218UpdateVolumeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('OpsWorks_20130218.UpdateVolume'),
  }),
  json: UpdateVolumeRequestSchema,
})
