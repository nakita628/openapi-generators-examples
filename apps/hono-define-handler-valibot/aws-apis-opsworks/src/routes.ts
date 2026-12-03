import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const StringsSchema = v.array(StringSchema)

export type Strings = v.InferOutput<typeof StringsSchema>

export const AssignInstanceRequestSchema = v.object({
  InstanceId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The instance ID.'))]),
  LayerIds: v.intersect([
    StringsSchema,
    v.pipe(
      v.any(),
      v.description(
        'The layer ID, which must correspond to a custom layer. You cannot assign a registered instance to a built-in layer.',
      ),
    ),
  ]),
})

export type AssignInstanceRequest = v.InferOutput<typeof AssignInstanceRequestSchema>

export const ValidationExceptionSchema = v.any()

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const AssignVolumeRequestSchema = v.object({
  VolumeId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The volume ID.'))]),
  InstanceId: v.optional(
    v.intersect([StringSchema, v.pipe(v.any(), v.description('The instance ID.'))]),
  ),
})

export type AssignVolumeRequest = v.InferOutput<typeof AssignVolumeRequestSchema>

export const AssociateElasticIpRequestSchema = v.object({
  ElasticIp: v.intersect([StringSchema, v.pipe(v.any(), v.description('The Elastic IP address.'))]),
  InstanceId: v.optional(
    v.intersect([StringSchema, v.pipe(v.any(), v.description('The instance ID.'))]),
  ),
})

export type AssociateElasticIpRequest = v.InferOutput<typeof AssociateElasticIpRequestSchema>

export const AttachElasticLoadBalancerRequestSchema = v.object({
  ElasticLoadBalancerName: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description("The Elastic Load Balancing instance's name.")),
  ]),
  LayerId: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the layer to which the Elastic Load Balancing instance is to be attached.',
      ),
    ),
  ]),
})

export type AttachElasticLoadBalancerRequest = v.InferOutput<
  typeof AttachElasticLoadBalancerRequestSchema
>

export const CloneStackResultSchema = v.pipe(
  v.partial(
    v.object({
      StackId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The cloned stack ID.'))]),
    }),
  ),
  v.description('Contains the response to a <code>CloneStack</code> request.'),
)

export type CloneStackResult = v.InferOutput<typeof CloneStackResultSchema>

export const StackAttributesSchema = v.record(v.string(), StringSchema)

export type StackAttributes = v.InferOutput<typeof StackAttributesSchema>

export const StackConfigurationManagerSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name. This parameter must be set to "Chef".')),
      ]),
      Version: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Chef version. This parameter must be set to 12, 11.10, or 11.4 for Linux stacks, and to 12.2 for Windows stacks. The default value for Linux stacks is 11.4.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes the configuration manager.'),
)

export type StackConfigurationManager = v.InferOutput<typeof StackConfigurationManagerSchema>

export const BooleanSchema = v.boolean()

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const ChefConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      ManageBerkshelf: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Whether to enable Berkshelf.')),
      ]),
      BerkshelfVersion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Berkshelf version.')),
      ]),
    }),
  ),
  v.description('Describes the Chef configuration.'),
)

export type ChefConfiguration = v.InferOutput<typeof ChefConfigurationSchema>

export const SourceTypeSchema = v.picklist(['git', 'svn', 'archive', 's3'])

export type SourceType = v.InferOutput<typeof SourceTypeSchema>

export const SourceSchema = v.pipe(
  v.partial(
    v.object({
      Type: v.intersect([SourceTypeSchema, v.pipe(v.any(), v.description('The repository type.'))]),
      Url: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The source URL. The following is an example of an Amazon S3 source URL: <code>https://s3.amazonaws.com/opsworks-demo-bucket/opsworks_cookbook_demo.tar.gz</code>.',
          ),
        ),
      ]),
      Username: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>This parameter depends on the repository type.</p> <ul> <li> <p>For Amazon S3 bundles, set <code>Username</code> to the appropriate IAM access key ID.</p> </li> <li> <p>For HTTP bundles, Git repositories, and Subversion repositories, set <code>Username</code> to the user name.</p> </li> </ul>',
          ),
        ),
      ]),
      Password: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>When included in a request, the parameter depends on the repository type.</p> <ul> <li> <p>For Amazon S3 bundles, set <code>Password</code> to the appropriate IAM secret access key.</p> </li> <li> <p>For HTTP bundles and Subversion repositories, set <code>Password</code> to the password.</p> </li> </ul> <p>For more information on how to safely handle IAM credentials, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-access-keys-best-practices.html">https://docs.aws.amazon.com/general/latest/gr/aws-access-keys-best-practices.html</a>.</p> <p>In responses, AWS OpsWorks Stacks returns <code>*****FILTERED*****</code> instead of the actual value.</p>',
          ),
        ),
      ]),
      SshKey: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>In requests, the repository's SSH key.</p> <p>In responses, AWS OpsWorks Stacks returns <code>*****FILTERED*****</code> instead of the actual value.</p>",
          ),
        ),
      ]),
      Revision: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The application's version. AWS OpsWorks Stacks enables you to easily deploy new versions of an application. One of the simplest approaches is to have branches or revisions in your repository that represent different versions that can potentially be deployed.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains the information required to retrieve an app or cookbook from a repository. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingapps-creating.html">Creating Apps</a> or <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingcookbook.html">Custom Recipes and Cookbooks</a>.',
  ),
)

export type Source = v.InferOutput<typeof SourceSchema>

export const RootDeviceTypeSchema = v.picklist(['ebs', 'instance-store'])

export type RootDeviceType = v.InferOutput<typeof RootDeviceTypeSchema>

export const CloneStackRequestSchema = v.object({
  SourceStackId: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The source stack ID.')),
  ]),
  Name: v.optional(
    v.intersect([StringSchema, v.pipe(v.any(), v.description('The cloned stack name.'))]),
  ),
  Region: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The cloned stack AWS region, such as "ap-northeast-2". For more information about AWS regions, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html">Regions and Endpoints</a>.',
        ),
      ),
    ]),
  ),
  VpcId: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The ID of the VPC that the cloned stack is to be launched into. It must be in the specified region. All instances are launched into this VPC, and you cannot change the ID later.</p> <ul> <li> <p>If your account supports EC2 Classic, the default value is no VPC.</p> </li> <li> <p>If your account does not support EC2 Classic, the default value is the default VPC for the specified region.</p> </li> </ul> <p>If the VPC ID corresponds to a default VPC and you have specified either the <code>DefaultAvailabilityZone</code> or the <code>DefaultSubnetId</code> parameter only, AWS OpsWorks Stacks infers the value of the other parameter. If you specify neither parameter, AWS OpsWorks Stacks sets these parameters to the first valid Availability Zone for the specified region and the corresponding default VPC subnet ID, respectively. </p> <p>If you specify a nondefault VPC ID, note the following:</p> <ul> <li> <p>It must belong to a VPC in your account that is in the specified region.</p> </li> <li> <p>You must specify a value for <code>DefaultSubnetId</code>.</p> </li> </ul> <p>For more information about how to use AWS OpsWorks Stacks with a VPC, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingstacks-vpc.html">Running a Stack in a VPC</a>. For more information about default VPC and EC2 Classic, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-supported-platforms.html">Supported Platforms</a>. </p>',
        ),
      ),
    ]),
  ),
  Attributes: v.optional(
    v.intersect([
      StackAttributesSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of stack attributes and values as key/value pairs to be added to the cloned stack.',
        ),
      ),
    ]),
  ),
  ServiceRoleArn: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The stack AWS Identity and Access Management (IAM) role, which allows AWS OpsWorks Stacks to work with AWS resources on your behalf. You must set this parameter to the Amazon Resource Name (ARN) for an existing IAM role. If you create a stack by using the AWS OpsWorks Stacks console, it creates the role for you. You can obtain an existing stack\'s IAM ARN programmatically by calling <a>DescribePermissions</a>. For more information about IAM ARNs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">Using Identifiers</a>.</p> <note> <p>You must set this parameter to a valid service role ARN or the action will fail; there is no default value. You can specify the source stack\'s service role ARN, if you prefer, but you must do so explicitly.</p> </note>',
      ),
    ),
  ]),
  DefaultInstanceProfileArn: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of an IAM profile that is the default profile for all of the stack\'s EC2 instances. For more information about IAM ARNs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">Using Identifiers</a>.',
        ),
      ),
    ]),
  ),
  DefaultOs: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The stack\'s operating system, which must be set to one of the following.</p> <ul> <li> <p>A supported Linux operating system: An Amazon Linux version, such as <code>Amazon Linux 2018.03</code>, <code>Amazon Linux 2017.09</code>, <code>Amazon Linux 2017.03</code>, <code>Amazon Linux 2016.09</code>, <code>Amazon Linux 2016.03</code>, <code>Amazon Linux 2015.09</code>, or <code>Amazon Linux 2015.03</code>.</p> </li> <li> <p>A supported Ubuntu operating system, such as <code>Ubuntu 16.04 LTS</code>, <code>Ubuntu 14.04 LTS</code>, or <code>Ubuntu 12.04 LTS</code>.</p> </li> <li> <p> <code>CentOS Linux 7</code> </p> </li> <li> <p> <code>Red Hat Enterprise Linux 7</code> </p> </li> <li> <p> <code>Microsoft Windows Server 2012 R2 Base</code>, <code>Microsoft Windows Server 2012 R2 with SQL Server Express</code>, <code>Microsoft Windows Server 2012 R2 with SQL Server Standard</code>, or <code>Microsoft Windows Server 2012 R2 with SQL Server Web</code>.</p> </li> <li> <p>A custom AMI: <code>Custom</code>. You specify the custom AMI you want to use when you create instances. For more information about how to use custom AMIs with OpsWorks, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-custom-ami.html">Using Custom AMIs</a>.</p> </li> </ul> <p>The default option is the parent stack\'s operating system. For more information about supported operating systems, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-os.html">AWS OpsWorks Stacks Operating Systems</a>.</p> <note> <p>You can specify a different Linux operating system for the cloned stack, but you cannot change from Linux to Windows or Windows to Linux.</p> </note>',
        ),
      ),
    ]),
  ),
  HostnameTheme: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The stack's host name theme, with spaces are replaced by underscores. The theme is used to generate host names for the stack's instances. By default, <code>HostnameTheme</code> is set to <code>Layer_Dependent</code>, which creates host names by appending integers to the layer's short name. The other themes are:</p> <ul> <li> <p> <code>Baked_Goods</code> </p> </li> <li> <p> <code>Clouds</code> </p> </li> <li> <p> <code>Europe_Cities</code> </p> </li> <li> <p> <code>Fruits</code> </p> </li> <li> <p> <code>Greek_Deities_and_Titans</code> </p> </li> <li> <p> <code>Legendary_creatures_from_Japan</code> </p> </li> <li> <p> <code>Planets_and_Moons</code> </p> </li> <li> <p> <code>Roman_Deities</code> </p> </li> <li> <p> <code>Scottish_Islands</code> </p> </li> <li> <p> <code>US_Cities</code> </p> </li> <li> <p> <code>Wild_Cats</code> </p> </li> </ul> <p>To obtain a generated host name, call <code>GetHostNameSuggestion</code>, which returns a host name based on the current theme.</p>",
        ),
      ),
    ]),
  ),
  DefaultAvailabilityZone: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The cloned stack\'s default Availability Zone, which must be in the specified region. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html">Regions and Endpoints</a>. If you also specify a value for <code>DefaultSubnetId</code>, the subnet must be in the same zone. For more information, see the <code>VpcId</code> parameter description. ',
        ),
      ),
    ]),
  ),
  DefaultSubnetId: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "The stack's default VPC subnet ID. This parameter is required if you specify a value for the <code>VpcId</code> parameter. All instances are launched into this subnet unless you specify otherwise when you create the instance. If you also specify a value for <code>DefaultAvailabilityZone</code>, the subnet must be in that zone. For information on default values and when this parameter is required, see the <code>VpcId</code> parameter description. ",
        ),
      ),
    ]),
  ),
  CustomJson: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A string that contains user-defined, custom JSON. It is used to override the corresponding default stack configuration JSON values. The string should be in the following format:</p> <p> <code>"{\\"key1\\": \\"value1\\", \\"key2\\": \\"value2\\",...}"</code> </p> <p>For more information about custom JSON, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingstacks-json.html">Use Custom JSON to Modify the Stack Configuration Attributes</a> </p>',
        ),
      ),
    ]),
  ),
  ConfigurationManager: v.optional(
    v.intersect([
      StackConfigurationManagerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The configuration manager. When you clone a stack we recommend that you use the configuration manager to specify the Chef version: 12, 11.10, or 11.4 for Linux stacks, or 12.2 for Windows stacks. The default value for Linux stacks is currently 12.',
        ),
      ),
    ]),
  ),
  ChefConfiguration: v.optional(
    v.intersect([
      ChefConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'A <code>ChefConfiguration</code> object that specifies whether to enable Berkshelf and the Berkshelf version on Chef 11.10 stacks. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingstacks-creating.html">Create a New Stack</a>.',
        ),
      ),
    ]),
  ),
  UseCustomCookbooks: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('Whether to use custom cookbooks.')),
    ]),
  ),
  UseOpsworksSecurityGroups: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Whether to associate the AWS OpsWorks Stacks built-in security groups with the stack\'s layers.</p> <p>AWS OpsWorks Stacks provides a standard set of built-in security groups, one for each layer, which are associated with layers by default. With <code>UseOpsworksSecurityGroups</code> you can instead provide your own custom security groups. <code>UseOpsworksSecurityGroups</code> has the following settings: </p> <ul> <li> <p>True - AWS OpsWorks Stacks automatically associates the appropriate built-in security group with each layer (default setting). You can associate additional security groups with a layer after you create it but you cannot delete the built-in security group.</p> </li> <li> <p>False - AWS OpsWorks Stacks does not associate built-in security groups with layers. You must create appropriate Amazon Elastic Compute Cloud (Amazon EC2) security groups and associate a security group with each layer that you create. However, you can still manually associate a built-in security group with a layer on creation; custom security groups are required only for those layers that need custom settings.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingstacks-creating.html">Create a New Stack</a>.</p>',
        ),
      ),
    ]),
  ),
  CustomCookbooksSource: v.optional(
    v.intersect([
      SourceSchema,
      v.pipe(
        v.any(),
        v.description(
          'Contains the information required to retrieve an app or cookbook from a repository. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingapps-creating.html">Adding Apps</a> or <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingcookbook.html">Cookbooks and Recipes</a>.',
        ),
      ),
    ]),
  ),
  DefaultSshKeyName: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A default Amazon EC2 key pair name. The default value is none. If you specify a key pair name, AWS OpsWorks installs the public key on the instance and you can use the private key with an SSH client to log in to the instance. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-ssh.html"> Using SSH to Communicate with an Instance</a> and <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/security-ssh-access.html"> Managing SSH Access</a>. You can override this setting by specifying a different key pair, or no key pair, when you <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-add.html"> create an instance</a>. ',
        ),
      ),
    ]),
  ),
  ClonePermissions: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description("Whether to clone the source stack's permissions.")),
    ]),
  ),
  CloneAppIds: v.optional(
    v.intersect([
      StringsSchema,
      v.pipe(
        v.any(),
        v.description('A list of source stack app IDs to be included in the cloned stack.'),
      ),
    ]),
  ),
  DefaultRootDeviceType: v.optional(
    v.intersect([
      RootDeviceTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The default root device type. This value is used by default for all instances in the cloned stack, but you can override it when you create an instance. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ComponentsAMIs.html#storage-for-the-root-device">Storage for the Root Device</a>.',
        ),
      ),
    ]),
  ),
  AgentVersion: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The default AWS OpsWorks Stacks agent version. You have the following options:</p> <ul> <li> <p>Auto-update - Set this parameter to <code>LATEST</code>. AWS OpsWorks Stacks automatically installs new agent versions on the stack's instances as soon as they are available.</p> </li> <li> <p>Fixed version - Set this parameter to your preferred agent version. To update the agent version, you must edit the stack configuration and specify a new version. AWS OpsWorks Stacks then automatically installs that version on the stack's instances.</p> </li> </ul> <p>The default setting is <code>LATEST</code>. To specify an agent version, you must use the complete version number, not the abbreviated number shown on the console. For a list of available agent version numbers, call <a>DescribeAgentVersions</a>. AgentVersion cannot be set to Chef 12.2.</p> <note> <p>You can also specify an agent version when you create or update an instance, which overrides the stack's default setting.</p> </note>",
        ),
      ),
    ]),
  ),
})

export type CloneStackRequest = v.InferOutput<typeof CloneStackRequestSchema>

export const CreateAppResultSchema = v.pipe(
  v.partial(
    v.object({ AppId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The app ID.'))]) }),
  ),
  v.description('Contains the response to a <code>CreateApp</code> request.'),
)

export type CreateAppResult = v.InferOutput<typeof CreateAppResultSchema>

export const DataSourceSchema = v.pipe(
  v.partial(
    v.object({
      Type: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The data source's type, <code>AutoSelectOpsworksMysqlInstance</code>, <code>OpsworksMysqlInstance</code>, <code>RdsDbInstance</code>, or <code>None</code>.",
          ),
        ),
      ]),
      Arn: v.intersect([StringSchema, v.pipe(v.any(), v.description("The data source's ARN."))]),
      DatabaseName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The database name.')),
      ]),
    }),
  ),
  v.description("Describes an app's data source."),
)

export type DataSource = v.InferOutput<typeof DataSourceSchema>

export const DataSourcesSchema = v.array(DataSourceSchema)

export type DataSources = v.InferOutput<typeof DataSourcesSchema>

export const AppTypeSchema = v.picklist([
  'aws-flow-ruby',
  'java',
  'rails',
  'php',
  'nodejs',
  'static',
  'other',
])

export type AppType = v.InferOutput<typeof AppTypeSchema>

export const SslConfigurationSchema = v.pipe(
  v.object({
    Certificate: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description("The contents of the certificate's domain.crt file.")),
    ]),
    PrivateKey: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description("The private key; the contents of the certificate's domain.kex file."),
      ),
    ]),
    Chain: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Optional. Can be used to specify an intermediate certificate authority key or client authentication.',
          ),
        ),
      ]),
    ),
  }),
  v.description("Describes an app's SSL configuration."),
)

export type SslConfiguration = v.InferOutput<typeof SslConfigurationSchema>

export const AppAttributesSchema = v.record(v.string(), StringSchema)

export type AppAttributes = v.InferOutput<typeof AppAttributesSchema>

export const EnvironmentVariableSchema = v.pipe(
  v.object({
    Key: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "(Required) The environment variable's name, which can consist of up to 64 characters and must be specified. The name can contain upper- and lowercase letters, numbers, and underscores (_), but it must start with a letter or underscore.",
        ),
      ),
    ]),
    Value: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "(Optional) The environment variable's value, which can be left empty. If you specify a value, it can contain up to 256 characters, which must all be printable.",
        ),
      ),
    ]),
    Secure: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "(Optional) Whether the variable's value will be returned by the <a>DescribeApps</a> action. To conceal an environment variable's value, set <code>Secure</code> to <code>true</code>. <code>DescribeApps</code> then returns <code>*****FILTERED*****</code> instead of the actual value. The default value for <code>Secure</code> is <code>false</code>. ",
          ),
        ),
      ]),
    ),
  }),
  v.description("Represents an app's environment variable."),
)

export type EnvironmentVariable = v.InferOutput<typeof EnvironmentVariableSchema>

export const EnvironmentVariablesSchema = v.array(EnvironmentVariableSchema)

export type EnvironmentVariables = v.InferOutput<typeof EnvironmentVariablesSchema>

export const CreateAppRequestSchema = v.object({
  StackId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The stack ID.'))]),
  Shortname: v.optional(
    v.intersect([StringSchema, v.pipe(v.any(), v.description("The app's short name."))]),
  ),
  Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The app name.'))]),
  Description: v.optional(
    v.intersect([StringSchema, v.pipe(v.any(), v.description('A description of the app.'))]),
  ),
  DataSources: v.optional(
    v.intersect([DataSourcesSchema, v.pipe(v.any(), v.description("The app's data source."))]),
  ),
  Type: v.intersect([
    AppTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        "The app type. Each supported type is associated with a particular layer. For example, PHP applications are associated with a PHP layer. AWS OpsWorks Stacks deploys an application to those instances that are members of the corresponding layer. If your app isn't one of the standard types, or you prefer to implement your own Deploy recipes, specify <code>other</code>.",
      ),
    ),
  ]),
  AppSource: v.optional(
    v.intersect([
      SourceSchema,
      v.pipe(
        v.any(),
        v.description('A <code>Source</code> object that specifies the app repository.'),
      ),
    ]),
  ),
  Domains: v.optional(
    v.intersect([
      StringsSchema,
      v.pipe(
        v.any(),
        v.description(
          "The app virtual host settings, with multiple domains separated by commas. For example: <code>'www.example.com, example.com'</code> ",
        ),
      ),
    ]),
  ),
  EnableSsl: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('Whether to enable SSL for the app.')),
    ]),
  ),
  SslConfiguration: v.optional(
    v.intersect([
      SslConfigurationSchema,
      v.pipe(
        v.any(),
        v.description('An <code>SslConfiguration</code> object with the SSL configuration.'),
      ),
    ]),
  ),
  Attributes: v.optional(
    v.intersect([
      AppAttributesSchema,
      v.pipe(
        v.any(),
        v.description(
          'One or more user-defined key/value pairs to be added to the stack attributes.',
        ),
      ),
    ]),
  ),
  Environment: v.optional(
    v.intersect([
      EnvironmentVariablesSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An array of <code>EnvironmentVariable</code> objects that specify environment variables to be associated with the app. After you deploy the app, these variables are defined on the associated app server instance. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingapps-creating.html#workingapps-creating-environment"> Environment Variables</a>.</p> <p>There is no specific limit on the number of environment variables. However, the size of the associated data structure - which includes the variables\' names, values, and protected flag values - cannot exceed 20 KB. This limit should accommodate most if not all use cases. Exceeding it will cause an exception with the message, "Environment: is too large (maximum is 20KB)."</p> <note> <p>If you have specified one or more environment variables, you cannot modify the stack\'s Chef version.</p> </note>',
        ),
      ),
    ]),
  ),
})

export type CreateAppRequest = v.InferOutput<typeof CreateAppRequestSchema>

export const CreateDeploymentResultSchema = v.pipe(
  v.partial(
    v.object({
      DeploymentId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The deployment ID, which can be used with other requests to identify the deployment.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains the response to a <code>CreateDeployment</code> request.'),
)

export type CreateDeploymentResult = v.InferOutput<typeof CreateDeploymentResultSchema>

export const DeploymentCommandNameSchema = v.picklist([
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

export type DeploymentCommandName = v.InferOutput<typeof DeploymentCommandNameSchema>

export const DeploymentCommandArgsSchema = v.record(v.string(), StringsSchema)

export type DeploymentCommandArgs = v.InferOutput<typeof DeploymentCommandArgsSchema>

export const DeploymentCommandSchema = v.pipe(
  v.object({
    Name: v.intersect([
      DeploymentCommandNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies the operation. You can specify only one command.</p> <p>For stacks, the following commands are available:</p> <ul> <li> <p> <code>execute_recipes</code>: Execute one or more recipes. To specify the recipes, set an <code>Args</code> parameter named <code>recipes</code> to the list of recipes to be executed. For example, to execute <code>phpapp::appsetup</code>, set <code>Args</code> to <code>{"recipes":["phpapp::appsetup"]}</code>.</p> </li> <li> <p> <code>install_dependencies</code>: Install the stack\'s dependencies.</p> </li> <li> <p> <code>update_custom_cookbooks</code>: Update the stack\'s custom cookbooks.</p> </li> <li> <p> <code>update_dependencies</code>: Update the stack\'s dependencies.</p> </li> </ul> <note> <p>The update_dependencies and install_dependencies commands are supported only for Linux instances. You can run the commands successfully on Windows instances, but they do nothing.</p> </note> <p>For apps, the following commands are available:</p> <ul> <li> <p> <code>deploy</code>: Deploy an app. Ruby on Rails apps have an optional <code>Args</code> parameter named <code>migrate</code>. Set <code>Args</code> to {"migrate":["true"]} to migrate the database. The default setting is {"migrate":["false"]}.</p> </li> <li> <p> <code>rollback</code> Roll the app back to the previous version. When you update an app, AWS OpsWorks Stacks stores the previous version, up to a maximum of five versions. You can use this command to roll an app back as many as four versions.</p> </li> <li> <p> <code>start</code>: Start the app\'s web or application server.</p> </li> <li> <p> <code>stop</code>: Stop the app\'s web or application server.</p> </li> <li> <p> <code>restart</code>: Restart the app\'s web or application server.</p> </li> <li> <p> <code>undeploy</code>: Undeploy the app.</p> </li> </ul>',
        ),
      ),
    ]),
    Args: v.optional(
      v.intersect([
        DeploymentCommandArgsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The arguments of those commands that take arguments. It should be set to a JSON object with the following format:</p> <p> <code>{"arg_name1" : ["value1", "value2", ...], "arg_name2" : ["value1", "value2", ...], ...}</code> </p> <p>The <code>update_dependencies</code> command takes two arguments:</p> <ul> <li> <p> <code>upgrade_os_to</code> - Specifies the desired Amazon Linux version for instances whose OS you want to upgrade, such as <code>Amazon Linux 2016.09</code>. You must also set the <code>allow_reboot</code> argument to true.</p> </li> <li> <p> <code>allow_reboot</code> - Specifies whether to allow AWS OpsWorks Stacks to reboot the instances if necessary, after installing the updates. This argument can be set to either <code>true</code> or <code>false</code>. The default value is <code>false</code>.</p> </li> </ul> <p>For example, to upgrade an instance to Amazon Linux 2016.09, set <code>Args</code> to the following.</p> <p> <code> { "upgrade_os_to":["Amazon Linux 2016.09"], "allow_reboot":["true"] } </code> </p>',
          ),
        ),
      ]),
    ),
  }),
  v.description('Used to specify a stack or deployment command.'),
)

export type DeploymentCommand = v.InferOutput<typeof DeploymentCommandSchema>

export const CreateDeploymentRequestSchema = v.object({
  StackId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The stack ID.'))]),
  AppId: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The app ID. This parameter is required for app deployments, but not for other deployment commands.',
        ),
      ),
    ]),
  ),
  InstanceIds: v.optional(
    v.intersect([
      StringsSchema,
      v.pipe(v.any(), v.description('The instance IDs for the deployment targets.')),
    ]),
  ),
  LayerIds: v.optional(
    v.intersect([
      StringsSchema,
      v.pipe(v.any(), v.description('The layer IDs for the deployment targets.')),
    ]),
  ),
  Command: v.intersect([
    DeploymentCommandSchema,
    v.pipe(
      v.any(),
      v.description(
        'A <code>DeploymentCommand</code> object that specifies the deployment command and any associated arguments.',
      ),
    ),
  ]),
  Comment: v.optional(
    v.intersect([StringSchema, v.pipe(v.any(), v.description('A user-defined comment.'))]),
  ),
  CustomJson: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A string that contains user-defined, custom JSON. You can use this parameter to override some corresponding default stack configuration JSON values. The string should be in the following format:</p> <p> <code>"{\\"key1\\": \\"value1\\", \\"key2\\": \\"value2\\",...}"</code> </p> <p>For more information about custom JSON, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingstacks-json.html">Use Custom JSON to Modify the Stack Configuration Attributes</a> and <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingcookbook-json-override.html">Overriding Attributes With Custom JSON</a>.</p>',
        ),
      ),
    ]),
  ),
})

export type CreateDeploymentRequest = v.InferOutput<typeof CreateDeploymentRequestSchema>

export const CreateInstanceResultSchema = v.pipe(
  v.partial(
    v.object({
      InstanceId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The instance ID.'))]),
    }),
  ),
  v.description('Contains the response to a <code>CreateInstance</code> request.'),
)

export type CreateInstanceResult = v.InferOutput<typeof CreateInstanceResultSchema>

export const AutoScalingTypeSchema = v.picklist(['load', 'timer'])

export type AutoScalingType = v.InferOutput<typeof AutoScalingTypeSchema>

export const ArchitectureSchema = v.picklist(['x86_64', 'i386'])

export type Architecture = v.InferOutput<typeof ArchitectureSchema>

export const IntegerSchema = v.pipe(v.number(), v.integer())

export type Integer = v.InferOutput<typeof IntegerSchema>

export const VolumeTypeSchema = v.picklist(['gp2', 'io1', 'standard'])

export type VolumeType = v.InferOutput<typeof VolumeTypeSchema>

export const EbsBlockDeviceSchema = v.pipe(
  v.partial(
    v.object({
      SnapshotId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The snapshot ID.'))]),
      Iops: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of I/O operations per second (IOPS) that the volume supports. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_EbsBlockDevice.html">EbsBlockDevice</a>.',
          ),
        ),
      ]),
      VolumeSize: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The volume size, in GiB. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_EbsBlockDevice.html">EbsBlockDevice</a>.',
          ),
        ),
      ]),
      VolumeType: v.intersect([
        VolumeTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The volume type. <code>gp2</code> for General Purpose (SSD) volumes, <code>io1</code> for Provisioned IOPS (SSD) volumes, <code>st1</code> for Throughput Optimized hard disk drives (HDD), <code>sc1</code> for Cold HDD,and <code>standard</code> for Magnetic volumes.</p> <p>If you specify the <code>io1</code> volume type, you must also specify a value for the <code>Iops</code> attribute. The maximum ratio of provisioned IOPS to requested volume size (in GiB) is 50:1. AWS uses the default volume size (in GiB) specified in the AMI attributes to set IOPS to 50 x (volume size).</p>',
          ),
        ),
      ]),
      DeleteOnTermination: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Whether the volume is deleted on instance termination.')),
      ]),
    }),
  ),
  v.description(
    'Describes an Amazon EBS volume. This data type maps directly to the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_EbsBlockDevice.html">EbsBlockDevice</a> data type.',
  ),
)

export type EbsBlockDevice = v.InferOutput<typeof EbsBlockDeviceSchema>

export const BlockDeviceMappingSchema = v.pipe(
  v.partial(
    v.object({
      DeviceName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The device name that is exposed to the instance, such as <code>/dev/sdh</code>. For the root device, you can use the explicit device name or you can set this parameter to <code>ROOT_DEVICE</code> and AWS OpsWorks Stacks will provide the correct device name.',
          ),
        ),
      ]),
      NoDevice: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "Suppresses the specified device included in the AMI's block device mapping.",
          ),
        ),
      ]),
      VirtualName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The virtual device name. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_BlockDeviceMapping.html">BlockDeviceMapping</a>.',
          ),
        ),
      ]),
      Ebs: v.intersect([
        EbsBlockDeviceSchema,
        v.pipe(
          v.any(),
          v.description(
            'An <code>EBSBlockDevice</code> that defines how to configure an Amazon EBS volume when the instance is launched.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Describes a block device mapping. This data type maps directly to the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_BlockDeviceMapping.html">BlockDeviceMapping</a> data type. ',
  ),
)

export type BlockDeviceMapping = v.InferOutput<typeof BlockDeviceMappingSchema>

export const BlockDeviceMappingsSchema = v.array(BlockDeviceMappingSchema)

export type BlockDeviceMappings = v.InferOutput<typeof BlockDeviceMappingsSchema>

export const CreateInstanceRequestSchema = v.object({
  StackId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The stack ID.'))]),
  LayerIds: v.intersect([
    StringsSchema,
    v.pipe(v.any(), v.description("An array that contains the instance's layer IDs.")),
  ]),
  InstanceType: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The instance type, such as <code>t2.micro</code>. For a list of supported instance types, open the stack in the console, choose <b>Instances</b>, and choose <b>+ Instance</b>. The <b>Size</b> list contains the currently supported types. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html">Instance Families and Types</a>. The parameter values that you use to specify the various types are in the <b>API Name</b> column of the <b>Available Instance Types</b> table.',
      ),
    ),
  ]),
  AutoScalingType: v.optional(
    v.intersect([
      AutoScalingTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'For load-based or time-based instances, the type. Windows stacks can use only time-based instances.',
        ),
      ),
    ]),
  ),
  Hostname: v.optional(
    v.intersect([StringSchema, v.pipe(v.any(), v.description('The instance host name.'))]),
  ),
  Os: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The instance\'s operating system, which must be set to one of the following.</p> <ul> <li> <p>A supported Linux operating system: An Amazon Linux version, such as <code>Amazon Linux 2018.03</code>, <code>Amazon Linux 2017.09</code>, <code>Amazon Linux 2017.03</code>, <code>Amazon Linux 2016.09</code>, <code>Amazon Linux 2016.03</code>, <code>Amazon Linux 2015.09</code>, or <code>Amazon Linux 2015.03</code>.</p> </li> <li> <p>A supported Ubuntu operating system, such as <code>Ubuntu 16.04 LTS</code>, <code>Ubuntu 14.04 LTS</code>, or <code>Ubuntu 12.04 LTS</code>.</p> </li> <li> <p> <code>CentOS Linux 7</code> </p> </li> <li> <p> <code>Red Hat Enterprise Linux 7</code> </p> </li> <li> <p>A supported Windows operating system, such as <code>Microsoft Windows Server 2012 R2 Base</code>, <code>Microsoft Windows Server 2012 R2 with SQL Server Express</code>, <code>Microsoft Windows Server 2012 R2 with SQL Server Standard</code>, or <code>Microsoft Windows Server 2012 R2 with SQL Server Web</code>.</p> </li> <li> <p>A custom AMI: <code>Custom</code>.</p> </li> </ul> <p>For more information about the supported operating systems, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-os.html">AWS OpsWorks Stacks Operating Systems</a>.</p> <p>The default option is the current Amazon Linux version. If you set this parameter to <code>Custom</code>, you must use the <a>CreateInstance</a> action\'s AmiId parameter to specify the custom AMI that you want to use. Block device mappings are not supported if the value is <code>Custom</code>. For more information about supported operating systems, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-os.html">Operating Systems</a>For more information about how to use custom AMIs with AWS OpsWorks Stacks, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-custom-ami.html">Using Custom AMIs</a>.</p>',
        ),
      ),
    ]),
  ),
  AmiId: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A custom AMI ID to be used to create the instance. The AMI should be based on one of the supported operating systems. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-custom-ami.html">Using Custom AMIs</a>.</p> <note> <p>If you specify a custom AMI, you must set <code>Os</code> to <code>Custom</code>.</p> </note>',
        ),
      ),
    ]),
  ),
  SshKeyName: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description("The instance's Amazon EC2 key-pair name.")),
    ]),
  ),
  AvailabilityZone: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The instance Availability Zone. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html">Regions and Endpoints</a>.',
        ),
      ),
    ]),
  ),
  VirtualizationType: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "The instance's virtualization type, <code>paravirtual</code> or <code>hvm</code>.",
        ),
      ),
    ]),
  ),
  SubnetId: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "The ID of the instance's subnet. If the stack is running in a VPC, you can use this parameter to override the stack's default subnet ID value and direct AWS OpsWorks Stacks to launch the instance in a different subnet.",
        ),
      ),
    ]),
  ),
  Architecture: v.optional(
    v.intersect([
      ArchitectureSchema,
      v.pipe(
        v.any(),
        v.description(
          'The instance architecture. The default option is <code>x86_64</code>. Instance types do not necessarily support both architectures. For a list of the architectures that are supported by the different instance types, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html">Instance Families and Types</a>.',
        ),
      ),
    ]),
  ),
  RootDeviceType: v.optional(
    v.intersect([
      RootDeviceTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The instance root device type. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ComponentsAMIs.html#storage-for-the-root-device">Storage for the Root Device</a>.',
        ),
      ),
    ]),
  ),
  BlockDeviceMappings: v.optional(
    v.intersect([
      BlockDeviceMappingsSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of <code>BlockDeviceMapping</code> objects that specify the instance\'s block devices. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/block-device-mapping-concepts.html">Block Device Mapping</a>. Note that block device mappings are not supported for custom AMIs.',
        ),
      ),
    ]),
  ),
  InstallUpdatesOnBoot: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Whether to install operating system and package updates when the instance boots. The default value is <code>true</code>. To control when updates are installed, set this value to <code>false</code>. You must then update your instances manually by using <a>CreateDeployment</a> to run the <code>update_dependencies</code> stack command or by manually running <code>yum</code> (Amazon Linux) or <code>apt-get</code> (Ubuntu) on the instances. </p> <note> <p>We strongly recommend using the default value of <code>true</code> to ensure that your instances have the latest security updates.</p> </note>',
        ),
      ),
    ]),
  ),
  EbsOptimized: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('Whether to create an Amazon EBS-optimized instance.')),
    ]),
  ),
  AgentVersion: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The default AWS OpsWorks Stacks agent version. You have the following options:</p> <ul> <li> <p> <code>INHERIT</code> - Use the stack's default agent version setting.</p> </li> <li> <p> <i>version_number</i> - Use the specified agent version. This value overrides the stack's default setting. To update the agent version, edit the instance configuration and specify a new version. AWS OpsWorks Stacks then automatically installs that version on the instance.</p> </li> </ul> <p>The default setting is <code>INHERIT</code>. To specify an agent version, you must use the complete version number, not the abbreviated number shown on the console. For a list of available agent version numbers, call <a>DescribeAgentVersions</a>. AgentVersion cannot be set to Chef 12.2.</p>",
        ),
      ),
    ]),
  ),
  Tenancy: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The instance\'s tenancy option. The default option is no tenancy, or if the instance is running in a VPC, inherit tenancy settings from the VPC. The following are valid values for this parameter: <code>dedicated</code>, <code>default</code>, or <code>host</code>. Because there are costs associated with changes in tenancy options, we recommend that you research tenancy options before choosing them for your instances. For more information about dedicated hosts, see <a href="http://aws.amazon.com/ec2/dedicated-hosts/">Dedicated Hosts Overview</a> and <a href="http://aws.amazon.com/ec2/dedicated-hosts/">Amazon EC2 Dedicated Hosts</a>. For more information about dedicated instances, see <a href="https://docs.aws.amazon.com/AmazonVPC/latest/UserGuide/dedicated-instance.html">Dedicated Instances</a> and <a href="http://aws.amazon.com/ec2/purchasing-options/dedicated-instances/">Amazon EC2 Dedicated Instances</a>.',
        ),
      ),
    ]),
  ),
})

export type CreateInstanceRequest = v.InferOutput<typeof CreateInstanceRequestSchema>

export const CreateLayerResultSchema = v.pipe(
  v.partial(
    v.object({
      LayerId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The layer ID.'))]),
    }),
  ),
  v.description('Contains the response to a <code>CreateLayer</code> request.'),
)

export type CreateLayerResult = v.InferOutput<typeof CreateLayerResultSchema>

export const LayerTypeSchema = v.picklist([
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

export type LayerType = v.InferOutput<typeof LayerTypeSchema>

export const LayerAttributesSchema = v.record(v.string(), StringSchema)

export type LayerAttributes = v.InferOutput<typeof LayerAttributesSchema>

export const CloudWatchLogsTimeZoneSchema = v.pipe(
  v.picklist(['LOCAL', 'UTC']),
  v.description(
    'The preferred time zone for logs streamed to CloudWatch Logs. Valid values are <code>LOCAL</code> and <code>UTC</code>, for Coordinated Universal Time.',
  ),
)

export type CloudWatchLogsTimeZone = v.InferOutput<typeof CloudWatchLogsTimeZoneSchema>

export const CloudWatchLogsInitialPositionSchema = v.pipe(
  v.picklist(['start_of_file', 'end_of_file']),
  v.description(
    "Specifies where to start to read data (start_of_file or end_of_file). The default is start_of_file. It's only used if there is no state persisted for that log stream.",
  ),
)

export type CloudWatchLogsInitialPosition = v.InferOutput<
  typeof CloudWatchLogsInitialPositionSchema
>

export const CloudWatchLogsEncodingSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    'Specifies the encoding of the log file so that the file can be read correctly. The default is <code>utf_8</code>. Encodings supported by Python <code>codecs.decode()</code> can be used here.',
  ),
)

export type CloudWatchLogsEncoding = v.InferOutput<typeof CloudWatchLogsEncodingSchema>

export const CloudWatchLogsLogStreamSchema = v.pipe(
  v.partial(
    v.object({
      LogGroupName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies the destination log group. A log group is created automatically if it doesn't already exist. Log group names can be between 1 and 512 characters long. Allowed characters include a-z, A-Z, 0-9, '_' (underscore), '-' (hyphen), '/' (forward slash), and '.' (period).",
          ),
        ),
      ]),
      DatetimeFormat: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies how the time stamp is extracted from logs. For more information, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/AgentReference.html">CloudWatch Logs Agent Reference</a>.',
          ),
        ),
      ]),
      TimeZone: v.intersect([
        CloudWatchLogsTimeZoneSchema,
        v.pipe(v.any(), v.description('Specifies the time zone of log event time stamps.')),
      ]),
      File: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specifies log files that you want to push to CloudWatch Logs.</p> <p> <code>File</code> can point to a specific file or multiple files (by using wild card characters such as <code>/var/log/system.log*</code>). Only the latest file is pushed to CloudWatch Logs, based on file modification time. We recommend that you use wild card characters to specify a series of files of the same type, such as <code>access_log.2014-06-01-01</code>, <code>access_log.2014-06-01-02</code>, and so on by using a pattern like <code>access_log.*</code>. Don't use a wildcard to match multiple file types, such as <code>access_log_80</code> and <code>access_log_443</code>. To specify multiple, different file types, add another log stream entry to the configuration file, so that each log file type is stored in a different log group.</p> <p>Zipped files are not supported.</p>",
          ),
        ),
      ]),
      FileFingerprintLines: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies the range of lines for identifying a file. The valid values are one number, or two dash-delimited numbers, such as '1', '2-5'. The default value is '1', meaning the first line is used to calculate the fingerprint. Fingerprint lines are not sent to CloudWatch Logs unless all specified lines are available.",
          ),
        ),
      ]),
      MultiLineStartPattern: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the pattern for identifying the start of a log message.'),
        ),
      ]),
      InitialPosition: v.intersect([
        CloudWatchLogsInitialPositionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies where to start to read data (start_of_file or end_of_file). The default is start_of_file. This setting is only used if there is no state persisted for that log stream.',
          ),
        ),
      ]),
      Encoding: v.intersect([
        CloudWatchLogsEncodingSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the encoding of the log file so that the file can be read correctly. The default is <code>utf_8</code>. Encodings supported by Python <code>codecs.decode()</code> can be used here.',
          ),
        ),
      ]),
      BufferDuration: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the time duration for the batching of log events. The minimum value is 5000ms and default value is 5000ms.',
          ),
        ),
      ]),
      BatchCount: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the max number of log events in a batch, up to 10000. The default value is 1000.',
          ),
        ),
      ]),
      BatchSize: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the maximum size of log events in a batch, in bytes, up to 1048576 bytes. The default value is 32768 bytes. This size is calculated as the sum of all event messages in UTF-8, plus 26 bytes for each log event.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Describes the Amazon CloudWatch logs configuration for a layer. For detailed information about members of this data type, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/AgentReference.html">CloudWatch Logs Agent Reference</a>.',
  ),
)

export type CloudWatchLogsLogStream = v.InferOutput<typeof CloudWatchLogsLogStreamSchema>

export const CloudWatchLogsLogStreamsSchema = v.pipe(
  v.array(CloudWatchLogsLogStreamSchema),
  v.description('Describes the Amazon CloudWatch logs configuration for a layer.'),
)

export type CloudWatchLogsLogStreams = v.InferOutput<typeof CloudWatchLogsLogStreamsSchema>

export const CloudWatchLogsConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      Enabled: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Whether CloudWatch Logs is enabled for a layer.')),
      ]),
      LogStreams: v.intersect([
        CloudWatchLogsLogStreamsSchema,
        v.pipe(v.any(), v.description('A list of configuration options for CloudWatch Logs.')),
      ]),
    }),
  ),
  v.description('Describes the Amazon CloudWatch logs configuration for a layer.'),
)

export type CloudWatchLogsConfiguration = v.InferOutput<typeof CloudWatchLogsConfigurationSchema>

export const VolumeConfigurationSchema = v.pipe(
  v.object({
    MountPoint: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The volume mount point. For example "/dev/sdh".')),
    ]),
    RaidLevel: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The volume <a href="http://en.wikipedia.org/wiki/Standard_RAID_levels">RAID level</a>.',
          ),
        ),
      ]),
    ),
    NumberOfDisks: v.intersect([
      IntegerSchema,
      v.pipe(v.any(), v.description('The number of disks in the volume.')),
    ]),
    Size: v.intersect([IntegerSchema, v.pipe(v.any(), v.description('The volume size.'))]),
    VolumeType: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The volume type. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSVolumeTypes.html"> Amazon EBS Volume Types</a>.</p> <ul> <li> <p> <code>standard</code> - Magnetic. Magnetic volumes must have a minimum size of 1 GiB and a maximum size of 1024 GiB.</p> </li> <li> <p> <code>io1</code> - Provisioned IOPS (SSD). PIOPS volumes must have a minimum size of 4 GiB and a maximum size of 16384 GiB.</p> </li> <li> <p> <code>gp2</code> - General Purpose (SSD). General purpose volumes must have a minimum size of 1 GiB and a maximum size of 16384 GiB.</p> </li> <li> <p> <code>st1</code> - Throughput Optimized hard disk drive (HDD). Throughput optimized HDD volumes must have a minimum size of 500 GiB and a maximum size of 16384 GiB.</p> </li> <li> <p> <code>sc1</code> - Cold HDD. Cold HDD volumes must have a minimum size of 500 GiB and a maximum size of 16384 GiB.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    Iops: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('For PIOPS volumes, the IOPS per disk.')),
      ]),
    ),
    Encrypted: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether an Amazon EBS volume is encrypted. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSEncryption.html">Amazon EBS Encryption</a>.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Describes an Amazon EBS volume configuration.'),
)

export type VolumeConfiguration = v.InferOutput<typeof VolumeConfigurationSchema>

export const VolumeConfigurationsSchema = v.array(VolumeConfigurationSchema)

export type VolumeConfigurations = v.InferOutput<typeof VolumeConfigurationsSchema>

export const RecipesSchema = v.pipe(
  v.partial(
    v.object({
      Setup: v.intersect([
        StringsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of custom recipe names to be run following a <code>setup</code> event.',
          ),
        ),
      ]),
      Configure: v.intersect([
        StringsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of custom recipe names to be run following a <code>configure</code> event.',
          ),
        ),
      ]),
      Deploy: v.intersect([
        StringsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of custom recipe names to be run following a <code>deploy</code> event.',
          ),
        ),
      ]),
      Undeploy: v.intersect([
        StringsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of custom recipe names to be run following a <code>undeploy</code> event.',
          ),
        ),
      ]),
      Shutdown: v.intersect([
        StringsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of custom recipe names to be run following a <code>shutdown</code> event.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "<p>AWS OpsWorks Stacks supports five lifecycle events: <b>setup</b>, <b>configuration</b>, <b>deploy</b>, <b>undeploy</b>, and <b>shutdown</b>. For each layer, AWS OpsWorks Stacks runs a set of standard recipes for each event. In addition, you can provide custom recipes for any or all layers and events. AWS OpsWorks Stacks runs custom event recipes after the standard recipes. <code>LayerCustomRecipes</code> specifies the custom recipes for a particular layer to be run in response to each of the five events. </p> <p>To specify a recipe, use the cookbook's directory name in the repository followed by two colons and the recipe name, which is the recipe's file name without the .rb extension. For example: phpapp2::dbsetup specifies the dbsetup.rb recipe in the repository's phpapp2 folder.</p>",
  ),
)

export type Recipes = v.InferOutput<typeof RecipesSchema>

export const ShutdownEventConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      ExecutionTimeout: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in seconds, that AWS OpsWorks Stacks will wait after triggering a Shutdown event before shutting down an instance.',
          ),
        ),
      ]),
      DelayUntilElbConnectionsDrained: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Whether to enable Elastic Load Balancing connection draining. For more information, see <a href="https://docs.aws.amazon.com/ElasticLoadBalancing/latest/DeveloperGuide/TerminologyandKeyConcepts.html#conn-drain">Connection Draining</a> ',
          ),
        ),
      ]),
    }),
  ),
  v.description('The Shutdown event configuration.'),
)

export type ShutdownEventConfiguration = v.InferOutput<typeof ShutdownEventConfigurationSchema>

export const LifecycleEventConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      Shutdown: v.intersect([
        ShutdownEventConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'A <code>ShutdownEventConfiguration</code> object that specifies the Shutdown event configuration.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Specifies the lifecycle event configuration'),
)

export type LifecycleEventConfiguration = v.InferOutput<typeof LifecycleEventConfigurationSchema>

export const CreateLayerRequestSchema = v.object({
  StackId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The layer stack ID.'))]),
  Type: v.intersect([
    LayerTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The layer type. A stack cannot have more than one built-in layer of the same type. It can have any number of custom layers. Built-in layers are not available in Chef 12 stacks.',
      ),
    ),
  ]),
  Name: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The layer name, which is used by the console.')),
  ]),
  Shortname: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>For custom layers only, use this parameter to specify the layer's short name, which is used internally by AWS OpsWorks Stacks and by Chef recipes. The short name is also used as the name for the directory where your app files are installed. It can have a maximum of 200 characters, which are limited to the alphanumeric characters, '-', '_', and '.'.</p> <p>The built-in layers' short names are defined by AWS OpsWorks Stacks. For more information, see the <a href=\"https://docs.aws.amazon.com/opsworks/latest/userguide/layers.html\">Layer Reference</a>.</p>",
      ),
    ),
  ]),
  Attributes: v.optional(
    v.intersect([
      LayerAttributesSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>One or more user-defined key-value pairs to be added to the stack attributes.</p> <p>To create a cluster layer, set the <code>EcsClusterArn</code> attribute to the cluster's ARN.</p>",
        ),
      ),
    ]),
  ),
  CloudWatchLogsConfiguration: v.optional(
    v.intersect([
      CloudWatchLogsConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies CloudWatch Logs configuration options for the layer. For more information, see <a>CloudWatchLogsLogStream</a>.',
        ),
      ),
    ]),
  ),
  CustomInstanceProfileArn: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of an IAM profile to be used for the layer\'s EC2 instances. For more information about IAM ARNs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">Using Identifiers</a>.',
        ),
      ),
    ]),
  ),
  CustomJson: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A JSON-formatted string containing custom stack configuration and deployment attributes to be installed on the layer\'s instances. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingcookbook-json-override.html"> Using Custom JSON</a>. This feature is supported as of version 1.7.42 of the AWS CLI. ',
        ),
      ),
    ]),
  ),
  CustomSecurityGroupIds: v.optional(
    v.intersect([
      StringsSchema,
      v.pipe(v.any(), v.description('An array containing the layer custom security group IDs.')),
    ]),
  ),
  Packages: v.optional(
    v.intersect([
      StringsSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of <code>Package</code> objects that describes the layer packages.',
        ),
      ),
    ]),
  ),
  VolumeConfigurations: v.optional(
    v.intersect([
      VolumeConfigurationsSchema,
      v.pipe(
        v.any(),
        v.description(
          "A <code>VolumeConfigurations</code> object that describes the layer's Amazon EBS volumes.",
        ),
      ),
    ]),
  ),
  EnableAutoHealing: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('Whether to disable auto healing for the layer.')),
    ]),
  ),
  AutoAssignElasticIps: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Whether to automatically assign an <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/elastic-ip-addresses-eip.html">Elastic IP address</a> to the layer\'s instances. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinglayers-basics-edit.html">How to Edit a Layer</a>.',
        ),
      ),
    ]),
  ),
  AutoAssignPublicIps: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'For stacks that are running in a VPC, whether to automatically assign a public IP address to the layer\'s instances. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinglayers-basics-edit.html">How to Edit a Layer</a>.',
        ),
      ),
    ]),
  ),
  CustomRecipes: v.optional(
    v.intersect([
      RecipesSchema,
      v.pipe(
        v.any(),
        v.description(
          'A <code>LayerCustomRecipes</code> object that specifies the layer custom recipes.',
        ),
      ),
    ]),
  ),
  InstallUpdatesOnBoot: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Whether to install operating system and package updates when the instance boots. The default value is <code>true</code>. To control when updates are installed, set this value to <code>false</code>. You must then update your instances manually by using <a>CreateDeployment</a> to run the <code>update_dependencies</code> stack command or by manually running <code>yum</code> (Amazon Linux) or <code>apt-get</code> (Ubuntu) on the instances. </p> <note> <p>To ensure that your instances have the latest security updates, we strongly recommend using the default value of <code>true</code>.</p> </note>',
        ),
      ),
    ]),
  ),
  UseEbsOptimizedInstances: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('Whether to use Amazon EBS-optimized instances.')),
    ]),
  ),
  LifecycleEventConfiguration: v.optional(
    v.intersect([
      LifecycleEventConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'A <code>LifeCycleEventConfiguration</code> object that you can use to configure the Shutdown event to specify an execution timeout and enable or disable Elastic Load Balancer connection draining.',
        ),
      ),
    ]),
  ),
})

export type CreateLayerRequest = v.InferOutput<typeof CreateLayerRequestSchema>

export const CreateStackResultSchema = v.pipe(
  v.partial(
    v.object({
      StackId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The stack ID, which is an opaque string that you use to identify the stack when performing actions such as <code>DescribeStacks</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains the response to a <code>CreateStack</code> request.'),
)

export type CreateStackResult = v.InferOutput<typeof CreateStackResultSchema>

export const CreateStackRequestSchema = v.object({
  Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The stack name.'))]),
  Region: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The stack\'s AWS region, such as <code>ap-south-1</code>. For more information about Amazon regions, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html">Regions and Endpoints</a>.</p> <note> <p>In the AWS CLI, this API maps to the <code>--stack-region</code> parameter. If the <code>--stack-region</code> parameter and the AWS CLI common parameter <code>--region</code> are set to the same value, the stack uses a <i>regional</i> endpoint. If the <code>--stack-region</code> parameter is not set, but the AWS CLI <code>--region</code> parameter is, this also results in a stack with a <i>regional</i> endpoint. However, if the <code>--region</code> parameter is set to <code>us-east-1</code>, and the <code>--stack-region</code> parameter is set to one of the following, then the stack uses a legacy or <i>classic</i> region: <code>us-west-1, us-west-2, sa-east-1, eu-central-1, eu-west-1, ap-northeast-1, ap-southeast-1, ap-southeast-2</code>. In this case, the actual API endpoint of the stack is in <code>us-east-1</code>. Only the preceding regions are supported as classic regions in the <code>us-east-1</code> API endpoint. Because it is a best practice to choose the regional endpoint that is closest to where you manage AWS, we recommend that you use regional endpoints for new stacks. The AWS CLI common <code>--region</code> parameter always specifies a regional API endpoint; it cannot be used to specify a classic AWS OpsWorks Stacks region.</p> </note>',
      ),
    ),
  ]),
  VpcId: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The ID of the VPC that the stack is to be launched into. The VPC must be in the stack\'s region. All instances are launched into this VPC. You cannot change the ID later.</p> <ul> <li> <p>If your account supports EC2-Classic, the default value is <code>no VPC</code>.</p> </li> <li> <p>If your account does not support EC2-Classic, the default value is the default VPC for the specified region.</p> </li> </ul> <p>If the VPC ID corresponds to a default VPC and you have specified either the <code>DefaultAvailabilityZone</code> or the <code>DefaultSubnetId</code> parameter only, AWS OpsWorks Stacks infers the value of the other parameter. If you specify neither parameter, AWS OpsWorks Stacks sets these parameters to the first valid Availability Zone for the specified region and the corresponding default VPC subnet ID, respectively.</p> <p>If you specify a nondefault VPC ID, note the following:</p> <ul> <li> <p>It must belong to a VPC in your account that is in the specified region.</p> </li> <li> <p>You must specify a value for <code>DefaultSubnetId</code>.</p> </li> </ul> <p>For more information about how to use AWS OpsWorks Stacks with a VPC, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingstacks-vpc.html">Running a Stack in a VPC</a>. For more information about default VPC and EC2-Classic, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-supported-platforms.html">Supported Platforms</a>. </p>',
        ),
      ),
    ]),
  ),
  Attributes: v.optional(
    v.intersect([
      StackAttributesSchema,
      v.pipe(
        v.any(),
        v.description(
          'One or more user-defined key-value pairs to be added to the stack attributes.',
        ),
      ),
    ]),
  ),
  ServiceRoleArn: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The stack\'s AWS Identity and Access Management (IAM) role, which allows AWS OpsWorks Stacks to work with AWS resources on your behalf. You must set this parameter to the Amazon Resource Name (ARN) for an existing IAM role. For more information about IAM ARNs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">Using Identifiers</a>.',
      ),
    ),
  ]),
  DefaultInstanceProfileArn: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of an IAM profile that is the default profile for all of the stack\'s EC2 instances. For more information about IAM ARNs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">Using Identifiers</a>.',
      ),
    ),
  ]),
  DefaultOs: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The stack\'s default operating system, which is installed on every instance unless you specify a different operating system when you create the instance. You can specify one of the following.</p> <ul> <li> <p>A supported Linux operating system: An Amazon Linux version, such as <code>Amazon Linux 2018.03</code>, <code>Amazon Linux 2017.09</code>, <code>Amazon Linux 2017.03</code>, <code>Amazon Linux 2016.09</code>, <code>Amazon Linux 2016.03</code>, <code>Amazon Linux 2015.09</code>, or <code>Amazon Linux 2015.03</code>.</p> </li> <li> <p>A supported Ubuntu operating system, such as <code>Ubuntu 16.04 LTS</code>, <code>Ubuntu 14.04 LTS</code>, or <code>Ubuntu 12.04 LTS</code>.</p> </li> <li> <p> <code>CentOS Linux 7</code> </p> </li> <li> <p> <code>Red Hat Enterprise Linux 7</code> </p> </li> <li> <p>A supported Windows operating system, such as <code>Microsoft Windows Server 2012 R2 Base</code>, <code>Microsoft Windows Server 2012 R2 with SQL Server Express</code>, <code>Microsoft Windows Server 2012 R2 with SQL Server Standard</code>, or <code>Microsoft Windows Server 2012 R2 with SQL Server Web</code>.</p> </li> <li> <p>A custom AMI: <code>Custom</code>. You specify the custom AMI you want to use when you create instances. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-custom-ami.html"> Using Custom AMIs</a>.</p> </li> </ul> <p>The default option is the current Amazon Linux version. For more information about supported operating systems, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-os.html">AWS OpsWorks Stacks Operating Systems</a>.</p>',
        ),
      ),
    ]),
  ),
  HostnameTheme: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The stack's host name theme, with spaces replaced by underscores. The theme is used to generate host names for the stack's instances. By default, <code>HostnameTheme</code> is set to <code>Layer_Dependent</code>, which creates host names by appending integers to the layer's short name. The other themes are:</p> <ul> <li> <p> <code>Baked_Goods</code> </p> </li> <li> <p> <code>Clouds</code> </p> </li> <li> <p> <code>Europe_Cities</code> </p> </li> <li> <p> <code>Fruits</code> </p> </li> <li> <p> <code>Greek_Deities_and_Titans</code> </p> </li> <li> <p> <code>Legendary_creatures_from_Japan</code> </p> </li> <li> <p> <code>Planets_and_Moons</code> </p> </li> <li> <p> <code>Roman_Deities</code> </p> </li> <li> <p> <code>Scottish_Islands</code> </p> </li> <li> <p> <code>US_Cities</code> </p> </li> <li> <p> <code>Wild_Cats</code> </p> </li> </ul> <p>To obtain a generated host name, call <code>GetHostNameSuggestion</code>, which returns a host name based on the current theme.</p>",
        ),
      ),
    ]),
  ),
  DefaultAvailabilityZone: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The stack\'s default Availability Zone, which must be in the specified region. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html">Regions and Endpoints</a>. If you also specify a value for <code>DefaultSubnetId</code>, the subnet must be in the same zone. For more information, see the <code>VpcId</code> parameter description. ',
        ),
      ),
    ]),
  ),
  DefaultSubnetId: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "The stack's default VPC subnet ID. This parameter is required if you specify a value for the <code>VpcId</code> parameter. All instances are launched into this subnet unless you specify otherwise when you create the instance. If you also specify a value for <code>DefaultAvailabilityZone</code>, the subnet must be in that zone. For information on default values and when this parameter is required, see the <code>VpcId</code> parameter description. ",
        ),
      ),
    ]),
  ),
  CustomJson: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A string that contains user-defined, custom JSON. It can be used to override the corresponding default stack configuration attribute values or to pass data to recipes. The string should be in the following format:</p> <p> <code>"{\\"key1\\": \\"value1\\", \\"key2\\": \\"value2\\",...}"</code> </p> <p>For more information about custom JSON, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingstacks-json.html">Use Custom JSON to Modify the Stack Configuration Attributes</a>.</p>',
        ),
      ),
    ]),
  ),
  ConfigurationManager: v.optional(
    v.intersect([
      StackConfigurationManagerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The configuration manager. When you create a stack we recommend that you use the configuration manager to specify the Chef version: 12, 11.10, or 11.4 for Linux stacks, or 12.2 for Windows stacks. The default value for Linux stacks is currently 12.',
        ),
      ),
    ]),
  ),
  ChefConfiguration: v.optional(
    v.intersect([
      ChefConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'A <code>ChefConfiguration</code> object that specifies whether to enable Berkshelf and the Berkshelf version on Chef 11.10 stacks. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingstacks-creating.html">Create a New Stack</a>.',
        ),
      ),
    ]),
  ),
  UseCustomCookbooks: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('Whether the stack uses custom cookbooks.')),
    ]),
  ),
  UseOpsworksSecurityGroups: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Whether to associate the AWS OpsWorks Stacks built-in security groups with the stack\'s layers.</p> <p>AWS OpsWorks Stacks provides a standard set of built-in security groups, one for each layer, which are associated with layers by default. With <code>UseOpsworksSecurityGroups</code> you can instead provide your own custom security groups. <code>UseOpsworksSecurityGroups</code> has the following settings: </p> <ul> <li> <p>True - AWS OpsWorks Stacks automatically associates the appropriate built-in security group with each layer (default setting). You can associate additional security groups with a layer after you create it, but you cannot delete the built-in security group.</p> </li> <li> <p>False - AWS OpsWorks Stacks does not associate built-in security groups with layers. You must create appropriate EC2 security groups and associate a security group with each layer that you create. However, you can still manually associate a built-in security group with a layer on creation; custom security groups are required only for those layers that need custom settings.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingstacks-creating.html">Create a New Stack</a>.</p>',
        ),
      ),
    ]),
  ),
  CustomCookbooksSource: v.optional(
    v.intersect([
      SourceSchema,
      v.pipe(
        v.any(),
        v.description(
          'Contains the information required to retrieve an app or cookbook from a repository. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingapps-creating.html">Adding Apps</a> or <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingcookbook.html">Cookbooks and Recipes</a>.',
        ),
      ),
    ]),
  ),
  DefaultSshKeyName: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A default Amazon EC2 key pair name. The default value is none. If you specify a key pair name, AWS OpsWorks installs the public key on the instance and you can use the private key with an SSH client to log in to the instance. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-ssh.html"> Using SSH to Communicate with an Instance</a> and <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/security-ssh-access.html"> Managing SSH Access</a>. You can override this setting by specifying a different key pair, or no key pair, when you <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-add.html"> create an instance</a>. ',
        ),
      ),
    ]),
  ),
  DefaultRootDeviceType: v.optional(
    v.intersect([
      RootDeviceTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The default root device type. This value is the default for all instances in the stack, but you can override it when you create an instance. The default option is <code>instance-store</code>. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ComponentsAMIs.html#storage-for-the-root-device">Storage for the Root Device</a>.',
        ),
      ),
    ]),
  ),
  AgentVersion: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The default AWS OpsWorks Stacks agent version. You have the following options:</p> <ul> <li> <p>Auto-update - Set this parameter to <code>LATEST</code>. AWS OpsWorks Stacks automatically installs new agent versions on the stack's instances as soon as they are available.</p> </li> <li> <p>Fixed version - Set this parameter to your preferred agent version. To update the agent version, you must edit the stack configuration and specify a new version. AWS OpsWorks Stacks then automatically installs that version on the stack's instances.</p> </li> </ul> <p>The default setting is the most recent release of the agent. To specify an agent version, you must use the complete version number, not the abbreviated number shown on the console. For a list of available agent version numbers, call <a>DescribeAgentVersions</a>. AgentVersion cannot be set to Chef 12.2.</p> <note> <p>You can also specify an agent version when you create or update an instance, which overrides the stack's default setting.</p> </note>",
        ),
      ),
    ]),
  ),
})

export type CreateStackRequest = v.InferOutput<typeof CreateStackRequestSchema>

export const CreateUserProfileResultSchema = v.pipe(
  v.partial(
    v.object({
      IamUserArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("The user's IAM ARN.")),
      ]),
    }),
  ),
  v.description('Contains the response to a <code>CreateUserProfile</code> request.'),
)

export type CreateUserProfileResult = v.InferOutput<typeof CreateUserProfileResultSchema>

export const CreateUserProfileRequestSchema = v.object({
  IamUserArn: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description("The user's IAM ARN; this can also be a federated user's ARN.")),
  ]),
  SshUsername: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "The user's SSH user name. The allowable characters are [a-z], [A-Z], [0-9], '-', and '_'. If the specified name includes other punctuation marks, AWS OpsWorks Stacks removes them. For example, <code>my.name</code> will be changed to <code>myname</code>. If you do not specify an SSH user name, AWS OpsWorks Stacks generates one from the IAM user name. ",
        ),
      ),
    ]),
  ),
  SshPublicKey: v.optional(
    v.intersect([StringSchema, v.pipe(v.any(), v.description("The user's public SSH key."))]),
  ),
  AllowSelfManagement: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Whether users can specify their own SSH public key through the My Settings page. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/security-settingsshkey.html">Setting an IAM User\'s Public SSH Key</a>.',
        ),
      ),
    ]),
  ),
})

export type CreateUserProfileRequest = v.InferOutput<typeof CreateUserProfileRequestSchema>

export const DeleteAppRequestSchema = v.object({
  AppId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The app ID.'))]),
})

export type DeleteAppRequest = v.InferOutput<typeof DeleteAppRequestSchema>

export const DeleteInstanceRequestSchema = v.object({
  InstanceId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The instance ID.'))]),
  DeleteElasticIp: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('Whether to delete the instance Elastic IP address.')),
    ]),
  ),
  DeleteVolumes: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description("Whether to delete the instance's Amazon EBS volumes.")),
    ]),
  ),
})

export type DeleteInstanceRequest = v.InferOutput<typeof DeleteInstanceRequestSchema>

export const DeleteLayerRequestSchema = v.object({
  LayerId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The layer ID.'))]),
})

export type DeleteLayerRequest = v.InferOutput<typeof DeleteLayerRequestSchema>

export const DeleteStackRequestSchema = v.object({
  StackId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The stack ID.'))]),
})

export type DeleteStackRequest = v.InferOutput<typeof DeleteStackRequestSchema>

export const DeleteUserProfileRequestSchema = v.object({
  IamUserArn: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description("The user's IAM ARN. This can also be a federated user's ARN.")),
  ]),
})

export type DeleteUserProfileRequest = v.InferOutput<typeof DeleteUserProfileRequestSchema>

export const DeregisterEcsClusterRequestSchema = v.object({
  EcsClusterArn: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description("The cluster's Amazon Resource Number (ARN).")),
  ]),
})

export type DeregisterEcsClusterRequest = v.InferOutput<typeof DeregisterEcsClusterRequestSchema>

export const DeregisterElasticIpRequestSchema = v.object({
  ElasticIp: v.intersect([StringSchema, v.pipe(v.any(), v.description('The Elastic IP address.'))]),
})

export type DeregisterElasticIpRequest = v.InferOutput<typeof DeregisterElasticIpRequestSchema>

export const DeregisterInstanceRequestSchema = v.object({
  InstanceId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The instance ID.'))]),
})

export type DeregisterInstanceRequest = v.InferOutput<typeof DeregisterInstanceRequestSchema>

export const DeregisterRdsDbInstanceRequestSchema = v.object({
  RdsDbInstanceArn: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description("The Amazon RDS instance's ARN.")),
  ]),
})

export type DeregisterRdsDbInstanceRequest = v.InferOutput<
  typeof DeregisterRdsDbInstanceRequestSchema
>

export const DeregisterVolumeRequestSchema = v.object({
  VolumeId: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The AWS OpsWorks Stacks volume ID, which is the GUID that AWS OpsWorks Stacks assigned to the instance when you registered the volume with the stack, not the Amazon EC2 volume ID.',
      ),
    ),
  ]),
})

export type DeregisterVolumeRequest = v.InferOutput<typeof DeregisterVolumeRequestSchema>

export const AgentVersionSchema = v.pipe(
  v.partial(
    v.object({
      Version: v.intersect([StringSchema, v.pipe(v.any(), v.description('The agent version.'))]),
      ConfigurationManager: v.intersect([
        StackConfigurationManagerSchema,
        v.pipe(v.any(), v.description('The configuration manager.')),
      ]),
    }),
  ),
  v.description('Describes an agent version.'),
)

export type AgentVersion = v.InferOutput<typeof AgentVersionSchema>

export const AgentVersionsSchema = v.array(AgentVersionSchema)

export type AgentVersions = v.InferOutput<typeof AgentVersionsSchema>

export const DescribeAgentVersionsResultSchema = v.pipe(
  v.partial(
    v.object({
      AgentVersions: v.intersect([
        AgentVersionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The agent versions for the specified stack or configuration manager. Note that this value is the complete version number, not the abbreviated number used by the console.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains the response to a <code>DescribeAgentVersions</code> request.'),
)

export type DescribeAgentVersionsResult = v.InferOutput<typeof DescribeAgentVersionsResultSchema>

export const DescribeAgentVersionsRequestSchema = v.partial(
  v.object({
    StackId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The stack ID.'))]),
    ConfigurationManager: v.intersect([
      StackConfigurationManagerSchema,
      v.pipe(v.any(), v.description('The configuration manager.')),
    ]),
  }),
)

export type DescribeAgentVersionsRequest = v.InferOutput<typeof DescribeAgentVersionsRequestSchema>

export const AppSchema = v.pipe(
  v.partial(
    v.object({
      AppId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The app ID.'))]),
      StackId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The app stack ID.'))]),
      Shortname: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("The app's short name.")),
      ]),
      Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The app name.'))]),
      Description: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A description of the app.')),
      ]),
      DataSources: v.intersect([
        DataSourcesSchema,
        v.pipe(v.any(), v.description("The app's data sources.")),
      ]),
      Type: v.intersect([AppTypeSchema, v.pipe(v.any(), v.description('The app type.'))]),
      AppSource: v.intersect([
        SourceSchema,
        v.pipe(
          v.any(),
          v.description('A <code>Source</code> object that describes the app repository.'),
        ),
      ]),
      Domains: v.intersect([
        StringsSchema,
        v.pipe(
          v.any(),
          v.description(
            "The app vhost settings with multiple domains separated by commas. For example: <code>'www.example.com, example.com'</code> ",
          ),
        ),
      ]),
      EnableSsl: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Whether to enable SSL for the app.')),
      ]),
      SslConfiguration: v.intersect([
        SslConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('An <code>SslConfiguration</code> object with the SSL configuration.'),
        ),
      ]),
      Attributes: v.intersect([
        AppAttributesSchema,
        v.pipe(v.any(), v.description('The stack attributes.')),
      ]),
      CreatedAt: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('When the app was created.')),
      ]),
      Environment: v.intersect([
        EnvironmentVariablesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An array of <code>EnvironmentVariable</code> objects that specify environment variables to be associated with the app. After you deploy the app, these variables are defined on the associated app server instances. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingapps-creating.html#workingapps-creating-environment"> Environment Variables</a>. </p> <note> <p>There is no specific limit on the number of environment variables. However, the size of the associated data structure - which includes the variable names, values, and protected flag values - cannot exceed 20 KB. This limit should accommodate most if not all use cases, but if you do exceed it, you will cause an exception (API) with an "Environment: is too large (maximum is 20 KB)" message.</p> </note>',
          ),
        ),
      ]),
    }),
  ),
  v.description('A description of the app.'),
)

export type App = v.InferOutput<typeof AppSchema>

export const AppsSchema = v.array(AppSchema)

export type Apps = v.InferOutput<typeof AppsSchema>

export const DescribeAppsResultSchema = v.pipe(
  v.partial(
    v.object({
      Apps: v.intersect([
        AppsSchema,
        v.pipe(
          v.any(),
          v.description('An array of <code>App</code> objects that describe the specified apps. '),
        ),
      ]),
    }),
  ),
  v.description('Contains the response to a <code>DescribeApps</code> request.'),
)

export type DescribeAppsResult = v.InferOutput<typeof DescribeAppsResultSchema>

export const DescribeAppsRequestSchema = v.partial(
  v.object({
    StackId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The app stack ID. If you use this parameter, <code>DescribeApps</code> returns a description of the apps in the specified stack.',
        ),
      ),
    ]),
    AppIds: v.intersect([
      StringsSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of app IDs for the apps to be described. If you use this parameter, <code>DescribeApps</code> returns a description of the specified apps. Otherwise, it returns a description of every app.',
        ),
      ),
    ]),
  }),
)

export type DescribeAppsRequest = v.InferOutput<typeof DescribeAppsRequestSchema>

export const DateTimeSchema = v.string()

export type DateTime = v.InferOutput<typeof DateTimeSchema>

export const CommandSchema = v.pipe(
  v.partial(
    v.object({
      CommandId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The command ID.'))]),
      InstanceId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the instance where the command was executed.')),
      ]),
      DeploymentId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The command deployment ID.')),
      ]),
      CreatedAt: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('Date and time when the command was run.')),
      ]),
      AcknowledgedAt: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('Date and time when the command was acknowledged.')),
      ]),
      CompletedAt: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('Date when the command completed.')),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The command status:</p> <ul> <li> <p>failed</p> </li> <li> <p>successful</p> </li> <li> <p>skipped</p> </li> <li> <p>pending</p> </li> </ul>',
          ),
        ),
      ]),
      ExitCode: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The command exit code.')),
      ]),
      LogUrl: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The URL of the command log.')),
      ]),
      Type: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The command type:</p> <ul> <li> <p> <code>configure</code> </p> </li> <li> <p> <code>deploy</code> </p> </li> <li> <p> <code>execute_recipes</code> </p> </li> <li> <p> <code>install_dependencies</code> </p> </li> <li> <p> <code>restart</code> </p> </li> <li> <p> <code>rollback</code> </p> </li> <li> <p> <code>setup</code> </p> </li> <li> <p> <code>start</code> </p> </li> <li> <p> <code>stop</code> </p> </li> <li> <p> <code>undeploy</code> </p> </li> <li> <p> <code>update_custom_cookbooks</code> </p> </li> <li> <p> <code>update_dependencies</code> </p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes a command.'),
)

export type Command = v.InferOutput<typeof CommandSchema>

export const CommandsSchema = v.array(CommandSchema)

export type Commands = v.InferOutput<typeof CommandsSchema>

export const DescribeCommandsResultSchema = v.pipe(
  v.partial(
    v.object({
      Commands: v.intersect([
        CommandsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of <code>Command</code> objects that describe each of the specified commands.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains the response to a <code>DescribeCommands</code> request.'),
)

export type DescribeCommandsResult = v.InferOutput<typeof DescribeCommandsResultSchema>

export const DescribeCommandsRequestSchema = v.partial(
  v.object({
    DeploymentId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The deployment ID. If you include this parameter, <code>DescribeCommands</code> returns a description of the commands associated with the specified deployment.',
        ),
      ),
    ]),
    InstanceId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The instance ID. If you include this parameter, <code>DescribeCommands</code> returns a description of the commands associated with the specified instance.',
        ),
      ),
    ]),
    CommandIds: v.intersect([
      StringsSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of command IDs. If you include this parameter, <code>DescribeCommands</code> returns a description of the specified commands. Otherwise, it returns a description of every command.',
        ),
      ),
    ]),
  }),
)

export type DescribeCommandsRequest = v.InferOutput<typeof DescribeCommandsRequestSchema>

export const DeploymentSchema = v.pipe(
  v.partial(
    v.object({
      DeploymentId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The deployment ID.')),
      ]),
      StackId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The stack ID.'))]),
      AppId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The app ID.'))]),
      CreatedAt: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('Date when the deployment was created.')),
      ]),
      CompletedAt: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('Date when the deployment completed.')),
      ]),
      Duration: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The deployment duration.')),
      ]),
      IamUserArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("The user's IAM ARN.")),
      ]),
      Comment: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A user-defined comment.')),
      ]),
      Command: v.intersect([
        DeploymentCommandSchema,
        v.pipe(v.any(), v.description('Used to specify a stack or deployment command.')),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The deployment status:</p> <ul> <li> <p>running</p> </li> <li> <p>successful</p> </li> <li> <p>failed</p> </li> </ul>',
          ),
        ),
      ]),
      CustomJson: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A string that contains user-defined custom JSON. It can be used to override the corresponding default stack configuration attribute values for stack or to pass data to recipes. The string should be in the following format:</p> <p> <code>"{\\"key1\\": \\"value1\\", \\"key2\\": \\"value2\\",...}"</code> </p> <p>For more information on custom JSON, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingstacks-json.html">Use Custom JSON to Modify the Stack Configuration Attributes</a>.</p>',
          ),
        ),
      ]),
      InstanceIds: v.intersect([
        StringsSchema,
        v.pipe(v.any(), v.description('The IDs of the target instances.')),
      ]),
    }),
  ),
  v.description('Describes a deployment of a stack or app.'),
)

export type Deployment = v.InferOutput<typeof DeploymentSchema>

export const DeploymentsSchema = v.array(DeploymentSchema)

export type Deployments = v.InferOutput<typeof DeploymentsSchema>

export const DescribeDeploymentsResultSchema = v.pipe(
  v.partial(
    v.object({
      Deployments: v.intersect([
        DeploymentsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of <code>Deployment</code> objects that describe the deployments.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains the response to a <code>DescribeDeployments</code> request.'),
)

export type DescribeDeploymentsResult = v.InferOutput<typeof DescribeDeploymentsResultSchema>

export const DescribeDeploymentsRequestSchema = v.partial(
  v.object({
    StackId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The stack ID. If you include this parameter, the command returns a description of the commands associated with the specified stack.',
        ),
      ),
    ]),
    AppId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The app ID. If you include this parameter, the command returns a description of the commands associated with the specified app.',
        ),
      ),
    ]),
    DeploymentIds: v.intersect([
      StringsSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of deployment IDs to be described. If you include this parameter, the command returns a description of the specified deployments. Otherwise, it returns a description of every deployment.',
        ),
      ),
    ]),
  }),
)

export type DescribeDeploymentsRequest = v.InferOutput<typeof DescribeDeploymentsRequestSchema>

export const EcsClusterSchema = v.pipe(
  v.partial(
    v.object({
      EcsClusterArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("The cluster's ARN.")),
      ]),
      EcsClusterName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The cluster name.')),
      ]),
      StackId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The stack ID.'))]),
      RegisteredAt: v.intersect([
        DateTimeSchema,
        v.pipe(
          v.any(),
          v.description('The time and date that the cluster was registered with the stack.'),
        ),
      ]),
    }),
  ),
  v.description('Describes a registered Amazon ECS cluster.'),
)

export type EcsCluster = v.InferOutput<typeof EcsClusterSchema>

export const EcsClustersSchema = v.array(EcsClusterSchema)

export type EcsClusters = v.InferOutput<typeof EcsClustersSchema>

export const DescribeEcsClustersResultSchema = v.pipe(
  v.partial(
    v.object({
      EcsClusters: v.intersect([
        EcsClustersSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of <code>EcsCluster</code> objects containing the cluster descriptions.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "If a paginated request does not return all of the remaining results, this parameter is set to a token that you can assign to the request object's <code>NextToken</code> parameter to retrieve the next set of results. If the previous paginated request returned all of the remaining results, this parameter is set to <code>null</code>.",
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains the response to a <code>DescribeEcsClusters</code> request.'),
)

export type DescribeEcsClustersResult = v.InferOutput<typeof DescribeEcsClustersResultSchema>

export const DescribeEcsClustersRequestSchema = v.partial(
  v.object({
    EcsClusterArns: v.intersect([
      StringsSchema,
      v.pipe(v.any(), v.description('A list of ARNs, one for each cluster to be described.')),
    ]),
    StackId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A stack ID. <code>DescribeEcsClusters</code> returns a description of the cluster that is registered with the stack.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "If the previous paginated request did not return all of the remaining results, the response object's<code>NextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>DescribeEcsClusters</code> again and assign that token to the request object's <code>NextToken</code> parameter. If there are no remaining results, the previous response object's <code>NextToken</code> parameter is set to <code>null</code>.",
        ),
      ),
    ]),
    MaxResults: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'To receive a paginated response, use this parameter to specify the maximum number of results to be returned with a single call. If the number of available results exceeds this maximum, the response includes a <code>NextToken</code> value that you can assign to the <code>NextToken</code> request parameter to get the next set of results.',
        ),
      ),
    ]),
  }),
)

export type DescribeEcsClustersRequest = v.InferOutput<typeof DescribeEcsClustersRequestSchema>

export const ElasticIpSchema = v.pipe(
  v.partial(
    v.object({
      Ip: v.intersect([StringSchema, v.pipe(v.any(), v.description('The IP address.'))]),
      Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The name.'))]),
      Domain: v.intersect([StringSchema, v.pipe(v.any(), v.description('The domain.'))]),
      Region: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The AWS region. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html">Regions and Endpoints</a>.',
          ),
        ),
      ]),
      InstanceId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the instance that the address is attached to.')),
      ]),
    }),
  ),
  v.description('Describes an Elastic IP address.'),
)

export type ElasticIp = v.InferOutput<typeof ElasticIpSchema>

export const ElasticIpsSchema = v.array(ElasticIpSchema)

export type ElasticIps = v.InferOutput<typeof ElasticIpsSchema>

export const DescribeElasticIpsResultSchema = v.pipe(
  v.partial(
    v.object({
      ElasticIps: v.intersect([
        ElasticIpsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An <code>ElasticIps</code> object that describes the specified Elastic IP addresses.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains the response to a <code>DescribeElasticIps</code> request.'),
)

export type DescribeElasticIpsResult = v.InferOutput<typeof DescribeElasticIpsResultSchema>

export const DescribeElasticIpsRequestSchema = v.partial(
  v.object({
    InstanceId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The instance ID. If you include this parameter, <code>DescribeElasticIps</code> returns a description of the Elastic IP addresses associated with the specified instance.',
        ),
      ),
    ]),
    StackId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A stack ID. If you include this parameter, <code>DescribeElasticIps</code> returns a description of the Elastic IP addresses that are registered with the specified stack.',
        ),
      ),
    ]),
    Ips: v.intersect([
      StringsSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of Elastic IP addresses to be described. If you include this parameter, <code>DescribeElasticIps</code> returns a description of the specified Elastic IP addresses. Otherwise, it returns a description of every Elastic IP address.',
        ),
      ),
    ]),
  }),
)

export type DescribeElasticIpsRequest = v.InferOutput<typeof DescribeElasticIpsRequestSchema>

export const ElasticLoadBalancerSchema = v.pipe(
  v.partial(
    v.object({
      ElasticLoadBalancerName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("The Elastic Load Balancing instance's name.")),
      ]),
      Region: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("The instance's AWS region.")),
      ]),
      DnsName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("The instance's public DNS name.")),
      ]),
      StackId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the stack that the instance is associated with.')),
      ]),
      LayerId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the layer that the instance is attached to.')),
      ]),
      VpcId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The VPC ID.'))]),
      AvailabilityZones: v.intersect([
        StringsSchema,
        v.pipe(v.any(), v.description('A list of Availability Zones.')),
      ]),
      SubnetIds: v.intersect([
        StringsSchema,
        v.pipe(v.any(), v.description('A list of subnet IDs, if the stack is running in a VPC.')),
      ]),
      Ec2InstanceIds: v.intersect([
        StringsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of the EC2 instances that the Elastic Load Balancing instance is managing traffic for.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes an Elastic Load Balancing instance.'),
)

export type ElasticLoadBalancer = v.InferOutput<typeof ElasticLoadBalancerSchema>

export const ElasticLoadBalancersSchema = v.array(ElasticLoadBalancerSchema)

export type ElasticLoadBalancers = v.InferOutput<typeof ElasticLoadBalancersSchema>

export const DescribeElasticLoadBalancersResultSchema = v.pipe(
  v.partial(
    v.object({
      ElasticLoadBalancers: v.intersect([
        ElasticLoadBalancersSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of <code>ElasticLoadBalancer</code> objects that describe the specified Elastic Load Balancing instances.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains the response to a <code>DescribeElasticLoadBalancers</code> request.'),
)

export type DescribeElasticLoadBalancersResult = v.InferOutput<
  typeof DescribeElasticLoadBalancersResultSchema
>

export const DescribeElasticLoadBalancersRequestSchema = v.partial(
  v.object({
    StackId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "A stack ID. The action describes the stack's Elastic Load Balancing instances.",
        ),
      ),
    ]),
    LayerIds: v.intersect([
      StringsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of layer IDs. The action describes the Elastic Load Balancing instances for the specified layers.',
        ),
      ),
    ]),
  }),
)

export type DescribeElasticLoadBalancersRequest = v.InferOutput<
  typeof DescribeElasticLoadBalancersRequestSchema
>

export const ReportedOsSchema = v.pipe(
  v.partial(
    v.object({
      Family: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The operating system family.')),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The operating system name.')),
      ]),
      Version: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The operating system version.')),
      ]),
    }),
  ),
  v.description("A registered instance's reported operating system."),
)

export type ReportedOs = v.InferOutput<typeof ReportedOsSchema>

export const VirtualizationTypeSchema = v.picklist(['paravirtual', 'hvm'])

export type VirtualizationType = v.InferOutput<typeof VirtualizationTypeSchema>

export const InstanceSchema = v.pipe(
  v.partial(
    v.object({
      AgentVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The agent version. This parameter is set to <code>INHERIT</code> if the instance inherits the default stack setting or to a a version number for a fixed agent version.',
          ),
        ),
      ]),
      AmiId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A custom AMI ID to be used to create the instance. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-custom-ami.html">Instances</a> ',
          ),
        ),
      ]),
      Architecture: v.intersect([
        ArchitectureSchema,
        v.pipe(v.any(), v.description('The instance architecture: "i386" or "x86_64".')),
      ]),
      Arn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("The instance's Amazon Resource Number (ARN).")),
      ]),
      AutoScalingType: v.intersect([
        AutoScalingTypeSchema,
        v.pipe(v.any(), v.description('For load-based or time-based instances, the type.')),
      ]),
      AvailabilityZone: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The instance Availability Zone. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html">Regions and Endpoints</a>.',
          ),
        ),
      ]),
      BlockDeviceMappings: v.intersect([
        BlockDeviceMappingsSchema,
        v.pipe(
          v.any(),
          v.description(
            "An array of <code>BlockDeviceMapping</code> objects that specify the instance's block device mappings.",
          ),
        ),
      ]),
      CreatedAt: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The time that the instance was created.')),
      ]),
      EbsOptimized: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Whether this is an Amazon EBS-optimized instance.')),
      ]),
      Ec2InstanceId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the associated Amazon EC2 instance.')),
      ]),
      EcsClusterArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("For container instances, the Amazon ECS cluster's ARN.")),
      ]),
      EcsContainerInstanceArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("For container instances, the instance's ARN.")),
      ]),
      ElasticIp: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The instance <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/elastic-ip-addresses-eip.html">Elastic IP address </a>.',
          ),
        ),
      ]),
      Hostname: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The instance host name.')),
      ]),
      InfrastructureClass: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'For registered instances, the infrastructure class: <code>ec2</code> or <code>on-premises</code>.',
          ),
        ),
      ]),
      InstallUpdatesOnBoot: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Whether to install operating system and package updates when the instance boots. The default value is <code>true</code>. If this value is set to <code>false</code>, you must then update your instances manually by using <a>CreateDeployment</a> to run the <code>update_dependencies</code> stack command or by manually running <code>yum</code> (Amazon Linux) or <code>apt-get</code> (Ubuntu) on the instances. </p> <note> <p>We strongly recommend using the default value of <code>true</code>, to ensure that your instances have the latest security updates.</p> </note>',
          ),
        ),
      ]),
      InstanceId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The instance ID.'))]),
      InstanceProfileArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the instance\'s IAM profile. For more information about IAM ARNs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">Using Identifiers</a>.',
          ),
        ),
      ]),
      InstanceType: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The instance type, such as <code>t2.micro</code>.')),
      ]),
      LastServiceErrorId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the last service error. For more information, call <a>DescribeServiceErrors</a>.',
          ),
        ),
      ]),
      LayerIds: v.intersect([
        StringsSchema,
        v.pipe(v.any(), v.description('An array containing the instance layer IDs.')),
      ]),
      Os: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("The instance's operating system.")),
      ]),
      Platform: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("The instance's platform.")),
      ]),
      PrivateDns: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("The instance's private DNS name.")),
      ]),
      PrivateIp: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("The instance's private IP address.")),
      ]),
      PublicDns: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The instance public DNS name.')),
      ]),
      PublicIp: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The instance public IP address.')),
      ]),
      RegisteredBy: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('For registered instances, who performed the registration.')),
      ]),
      ReportedAgentVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description("The instance's reported AWS OpsWorks Stacks agent version."),
        ),
      ]),
      ReportedOs: v.intersect([
        ReportedOsSchema,
        v.pipe(v.any(), v.description('For registered instances, the reported operating system.')),
      ]),
      RootDeviceType: v.intersect([
        RootDeviceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The instance\'s root device type. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ComponentsAMIs.html#storage-for-the-root-device">Storage for the Root Device</a>.',
          ),
        ),
      ]),
      RootDeviceVolumeId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The root device volume ID.')),
      ]),
      SecurityGroupIds: v.intersect([
        StringsSchema,
        v.pipe(v.any(), v.description('An array containing the instance security group IDs.')),
      ]),
      SshHostDsaKeyFingerprint: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("The SSH key's Deep Security Agent (DSA) fingerprint.")),
      ]),
      SshHostRsaKeyFingerprint: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("The SSH key's RSA fingerprint.")),
      ]),
      SshKeyName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("The instance's Amazon EC2 key-pair name.")),
      ]),
      StackId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The stack ID.'))]),
      Status: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The instance status:</p> <ul> <li> <p> <code>booting</code> </p> </li> <li> <p> <code>connection_lost</code> </p> </li> <li> <p> <code>online</code> </p> </li> <li> <p> <code>pending</code> </p> </li> <li> <p> <code>rebooting</code> </p> </li> <li> <p> <code>requested</code> </p> </li> <li> <p> <code>running_setup</code> </p> </li> <li> <p> <code>setup_failed</code> </p> </li> <li> <p> <code>shutting_down</code> </p> </li> <li> <p> <code>start_failed</code> </p> </li> <li> <p> <code>stop_failed</code> </p> </li> <li> <p> <code>stopped</code> </p> </li> <li> <p> <code>stopping</code> </p> </li> <li> <p> <code>terminated</code> </p> </li> <li> <p> <code>terminating</code> </p> </li> </ul>',
          ),
        ),
      ]),
      SubnetId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The instance's subnet ID; applicable only if the stack is running in a VPC.",
          ),
        ),
      ]),
      Tenancy: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The instance's tenancy option, such as <code>dedicated</code> or <code>host</code>.",
          ),
        ),
      ]),
      VirtualizationType: v.intersect([
        VirtualizationTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "The instance's virtualization type: <code>paravirtual</code> or <code>hvm</code>.",
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes an instance.'),
)

export type Instance = v.InferOutput<typeof InstanceSchema>

export const InstancesSchema = v.array(InstanceSchema)

export type Instances = v.InferOutput<typeof InstancesSchema>

export const DescribeInstancesResultSchema = v.pipe(
  v.partial(
    v.object({
      Instances: v.intersect([
        InstancesSchema,
        v.pipe(
          v.any(),
          v.description('An array of <code>Instance</code> objects that describe the instances.'),
        ),
      ]),
    }),
  ),
  v.description('Contains the response to a <code>DescribeInstances</code> request.'),
)

export type DescribeInstancesResult = v.InferOutput<typeof DescribeInstancesResultSchema>

export const DescribeInstancesRequestSchema = v.partial(
  v.object({
    StackId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A stack ID. If you use this parameter, <code>DescribeInstances</code> returns descriptions of the instances associated with the specified stack.',
        ),
      ),
    ]),
    LayerId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A layer ID. If you use this parameter, <code>DescribeInstances</code> returns descriptions of the instances associated with the specified layer.',
        ),
      ),
    ]),
    InstanceIds: v.intersect([
      StringsSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of instance IDs to be described. If you use this parameter, <code>DescribeInstances</code> returns a description of the specified instances. Otherwise, it returns a description of every instance.',
        ),
      ),
    ]),
  }),
)

export type DescribeInstancesRequest = v.InferOutput<typeof DescribeInstancesRequestSchema>

export const LayerSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Number (ARN) of a layer.')),
      ]),
      StackId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The layer stack ID.'))]),
      LayerId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The layer ID.'))]),
      Type: v.intersect([LayerTypeSchema, v.pipe(v.any(), v.description('The layer type.'))]),
      Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The layer name.'))]),
      Shortname: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The layer short name.')),
      ]),
      Attributes: v.intersect([
        LayerAttributesSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The layer attributes.</p> <p>For the <code>HaproxyStatsPassword</code>, <code>MysqlRootPassword</code>, and <code>GangliaPassword</code> attributes, AWS OpsWorks Stacks returns <code>*****FILTERED*****</code> instead of the actual value</p> <p>For an ECS Cluster layer, AWS OpsWorks Stacks the <code>EcsClusterArn</code> attribute is set to the cluster's ARN.</p>",
          ),
        ),
      ]),
      CloudWatchLogsConfiguration: v.intersect([
        CloudWatchLogsConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon CloudWatch Logs configuration settings for the layer.'),
        ),
      ]),
      CustomInstanceProfileArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the default IAM profile to be used for the layer\'s EC2 instances. For more information about IAM ARNs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">Using Identifiers</a>.',
          ),
        ),
      ]),
      CustomJson: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "A JSON formatted string containing the layer's custom stack configuration and deployment attributes.",
          ),
        ),
      ]),
      CustomSecurityGroupIds: v.intersect([
        StringsSchema,
        v.pipe(
          v.any(),
          v.description("An array containing the layer's custom security group IDs."),
        ),
      ]),
      DefaultSecurityGroupNames: v.intersect([
        StringsSchema,
        v.pipe(v.any(), v.description("An array containing the layer's security group names.")),
      ]),
      Packages: v.intersect([
        StringsSchema,
        v.pipe(
          v.any(),
          v.description(
            "An array of <code>Package</code> objects that describe the layer's packages.",
          ),
        ),
      ]),
      VolumeConfigurations: v.intersect([
        VolumeConfigurationsSchema,
        v.pipe(
          v.any(),
          v.description(
            "A <code>VolumeConfigurations</code> object that describes the layer's Amazon EBS volumes.",
          ),
        ),
      ]),
      EnableAutoHealing: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Whether auto healing is disabled for the layer.')),
      ]),
      AutoAssignElasticIps: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Whether to automatically assign an <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/elastic-ip-addresses-eip.html">Elastic IP address</a> to the layer\'s instances. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinglayers-basics-edit.html">How to Edit a Layer</a>.',
          ),
        ),
      ]),
      AutoAssignPublicIps: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'For stacks that are running in a VPC, whether to automatically assign a public IP address to the layer\'s instances. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinglayers-basics-edit.html">How to Edit a Layer</a>.',
          ),
        ),
      ]),
      DefaultRecipes: v.intersect([
        RecipesSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>AWS OpsWorks Stacks supports five lifecycle events: <b>setup</b>, <b>configuration</b>, <b>deploy</b>, <b>undeploy</b>, and <b>shutdown</b>. For each layer, AWS OpsWorks Stacks runs a set of standard recipes for each event. You can also provide custom recipes for any or all layers and events. AWS OpsWorks Stacks runs custom event recipes after the standard recipes. <code>LayerCustomRecipes</code> specifies the custom recipes for a particular layer to be run in response to each of the five events.</p> <p>To specify a recipe, use the cookbook's directory name in the repository followed by two colons and the recipe name, which is the recipe's file name without the <code>.rb</code> extension. For example: <code>phpapp2::dbsetup</code> specifies the <code>dbsetup.rb</code> recipe in the repository's <code>phpapp2</code> folder.</p>",
          ),
        ),
      ]),
      CustomRecipes: v.intersect([
        RecipesSchema,
        v.pipe(
          v.any(),
          v.description(
            "A <code>LayerCustomRecipes</code> object that specifies the layer's custom recipes.",
          ),
        ),
      ]),
      CreatedAt: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('Date when the layer was created.')),
      ]),
      InstallUpdatesOnBoot: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Whether to install operating system and package updates when the instance boots. The default value is <code>true</code>. If this value is set to <code>false</code>, you must then update your instances manually by using <a>CreateDeployment</a> to run the <code>update_dependencies</code> stack command or manually running <code>yum</code> (Amazon Linux) or <code>apt-get</code> (Ubuntu) on the instances. </p> <note> <p>We strongly recommend using the default value of <code>true</code>, to ensure that your instances have the latest security updates.</p> </note>',
          ),
        ),
      ]),
      UseEbsOptimizedInstances: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Whether the layer uses Amazon EBS-optimized instances.')),
      ]),
      LifecycleEventConfiguration: v.intersect([
        LifecycleEventConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'A <code>LifeCycleEventConfiguration</code> object that specifies the Shutdown event configuration.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes a layer.'),
)

export type Layer = v.InferOutput<typeof LayerSchema>

export const LayersSchema = v.array(LayerSchema)

export type Layers = v.InferOutput<typeof LayersSchema>

export const DescribeLayersResultSchema = v.pipe(
  v.partial(
    v.object({
      Layers: v.intersect([
        LayersSchema,
        v.pipe(
          v.any(),
          v.description('An array of <code>Layer</code> objects that describe the layers.'),
        ),
      ]),
    }),
  ),
  v.description('Contains the response to a <code>DescribeLayers</code> request.'),
)

export type DescribeLayersResult = v.InferOutput<typeof DescribeLayersResultSchema>

export const DescribeLayersRequestSchema = v.partial(
  v.object({
    StackId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The stack ID.'))]),
    LayerIds: v.intersect([
      StringsSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of layer IDs that specify the layers to be described. If you omit this parameter, <code>DescribeLayers</code> returns a description of every layer in the specified stack.',
        ),
      ),
    ]),
  }),
)

export type DescribeLayersRequest = v.InferOutput<typeof DescribeLayersRequestSchema>

export const MinuteSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))

export type Minute = v.InferOutput<typeof MinuteSchema>

export const DoubleSchema = v.number()

export type Double = v.InferOutput<typeof DoubleSchema>

export const AutoScalingThresholdsSchema = v.pipe(
  v.partial(
    v.object({
      InstanceCount: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of instances to add or remove when the load exceeds a threshold.',
          ),
        ),
      ]),
      ThresholdsWaitTime: v.intersect([
        MinuteSchema,
        v.pipe(
          v.any(),
          v.description(
            'The amount of time, in minutes, that the load must exceed a threshold before more instances are added or removed.',
          ),
        ),
      ]),
      IgnoreMetricsTime: v.intersect([
        MinuteSchema,
        v.pipe(
          v.any(),
          v.description(
            "The amount of time (in minutes) after a scaling event occurs that AWS OpsWorks Stacks should ignore metrics and suppress additional scaling events. For example, AWS OpsWorks Stacks adds new instances following an upscaling event but the instances won't start reducing the load until they have been booted and configured. There is no point in raising additional scaling events during that operation, which typically takes several minutes. <code>IgnoreMetricsTime</code> allows you to direct AWS OpsWorks Stacks to suppress scaling events long enough to get the new instances online.",
          ),
        ),
      ]),
      CpuThreshold: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The CPU utilization threshold, as a percent of the available CPU. A value of -1 disables the threshold.',
          ),
        ),
      ]),
      MemoryThreshold: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The memory utilization threshold, as a percent of the available memory. A value of -1 disables the threshold.',
          ),
        ),
      ]),
      LoadThreshold: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The load threshold. A value of -1 disables the threshold. For more information about how load is computed, see <a href="http://en.wikipedia.org/wiki/Load_%28computing%29">Load (computing)</a>.',
          ),
        ),
      ]),
      Alarms: v.intersect([
        StringsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Custom Cloudwatch auto scaling alarms, to be used as thresholds. This parameter takes a list of up to five alarm names, which are case sensitive and must be in the same region as the stack.</p> <note> <p>To use custom alarms, you must update your service role to allow <code>cloudwatch:DescribeAlarms</code>. You can either have AWS OpsWorks Stacks update the role for you when you first use this feature or you can edit the role manually. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-servicerole.html">Allowing AWS OpsWorks Stacks to Act on Your Behalf</a>.</p> </note>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Describes a load-based auto scaling upscaling or downscaling threshold configuration, which specifies when AWS OpsWorks Stacks starts or stops load-based instances.',
  ),
)

export type AutoScalingThresholds = v.InferOutput<typeof AutoScalingThresholdsSchema>

export const LoadBasedAutoScalingConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      LayerId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The layer ID.'))]),
      Enable: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Whether load-based auto scaling is enabled for the layer.')),
      ]),
      UpScaling: v.intersect([
        AutoScalingThresholdsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An <code>AutoScalingThresholds</code> object that describes the upscaling configuration, which defines how and when AWS OpsWorks Stacks increases the number of instances.',
          ),
        ),
      ]),
      DownScaling: v.intersect([
        AutoScalingThresholdsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An <code>AutoScalingThresholds</code> object that describes the downscaling configuration, which defines how and when AWS OpsWorks Stacks reduces the number of instances.',
          ),
        ),
      ]),
    }),
  ),
  v.description("Describes a layer's load-based auto scaling configuration."),
)

export type LoadBasedAutoScalingConfiguration = v.InferOutput<
  typeof LoadBasedAutoScalingConfigurationSchema
>

export const LoadBasedAutoScalingConfigurationsSchema = v.array(
  LoadBasedAutoScalingConfigurationSchema,
)

export type LoadBasedAutoScalingConfigurations = v.InferOutput<
  typeof LoadBasedAutoScalingConfigurationsSchema
>

export const DescribeLoadBasedAutoScalingResultSchema = v.pipe(
  v.partial(
    v.object({
      LoadBasedAutoScalingConfigurations: v.intersect([
        LoadBasedAutoScalingConfigurationsSchema,
        v.pipe(
          v.any(),
          v.description(
            "An array of <code>LoadBasedAutoScalingConfiguration</code> objects that describe each layer's configuration.",
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains the response to a <code>DescribeLoadBasedAutoScaling</code> request.'),
)

export type DescribeLoadBasedAutoScalingResult = v.InferOutput<
  typeof DescribeLoadBasedAutoScalingResultSchema
>

export const DescribeLoadBasedAutoScalingRequestSchema = v.object({
  LayerIds: v.intersect([StringsSchema, v.pipe(v.any(), v.description('An array of layer IDs.'))]),
})

export type DescribeLoadBasedAutoScalingRequest = v.InferOutput<
  typeof DescribeLoadBasedAutoScalingRequestSchema
>

export const SelfUserProfileSchema = v.pipe(
  v.partial(
    v.object({
      IamUserArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("The user's IAM ARN.")),
      ]),
      Name: v.intersect([StringSchema, v.pipe(v.any(), v.description("The user's name."))]),
      SshUsername: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("The user's SSH user name.")),
      ]),
      SshPublicKey: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("The user's SSH public key.")),
      ]),
    }),
  ),
  v.description("Describes a user's SSH information."),
)

export type SelfUserProfile = v.InferOutput<typeof SelfUserProfileSchema>

export const DescribeMyUserProfileResultSchema = v.pipe(
  v.partial(
    v.object({
      UserProfile: v.intersect([
        SelfUserProfileSchema,
        v.pipe(
          v.any(),
          v.description(
            "A <code>UserProfile</code> object that describes the user's SSH information.",
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains the response to a <code>DescribeMyUserProfile</code> request.'),
)

export type DescribeMyUserProfileResult = v.InferOutput<typeof DescribeMyUserProfileResultSchema>

export const OperatingSystemConfigurationManagerSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the configuration manager, which is Chef.')),
      ]),
      Version: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The versions of the configuration manager that are supported by an operating system.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A block that contains information about the configuration manager (Chef) and the versions of the configuration manager that are supported for an operating system.',
  ),
)

export type OperatingSystemConfigurationManager = v.InferOutput<
  typeof OperatingSystemConfigurationManagerSchema
>

export const OperatingSystemConfigurationManagersSchema = v.array(
  OperatingSystemConfigurationManagerSchema,
)

export type OperatingSystemConfigurationManagers = v.InferOutput<
  typeof OperatingSystemConfigurationManagersSchema
>

export const OperatingSystemSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the operating system, such as <code>Amazon Linux 2018.03</code>.',
          ),
        ),
      ]),
      Id: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of a supported operating system, such as <code>Amazon Linux 2018.03</code>.',
          ),
        ),
      ]),
      Type: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of a supported operating system, either <code>Linux</code> or <code>Windows</code>.',
          ),
        ),
      ]),
      ConfigurationManagers: v.intersect([
        OperatingSystemConfigurationManagersSchema,
        v.pipe(
          v.any(),
          v.description(
            'Supported configuration manager name and versions for an AWS OpsWorks Stacks operating system.',
          ),
        ),
      ]),
      ReportedName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A short name for the operating system manufacturer.')),
      ]),
      ReportedVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version of the operating system, including the release and edition, if applicable.',
          ),
        ),
      ]),
      Supported: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Indicates that an operating system is not supported for new instances.'),
        ),
      ]),
    }),
  ),
  v.description('Describes supported operating systems in AWS OpsWorks Stacks.'),
)

export type OperatingSystem = v.InferOutput<typeof OperatingSystemSchema>

export const OperatingSystemsSchema = v.array(OperatingSystemSchema)

export type OperatingSystems = v.InferOutput<typeof OperatingSystemsSchema>

export const DescribeOperatingSystemsResponseSchema = v.pipe(
  v.partial(
    v.object({
      OperatingSystems: v.intersect([
        OperatingSystemsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains information in response to a <code>DescribeOperatingSystems</code> request.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The response to a <code>DescribeOperatingSystems</code> request.'),
)

export type DescribeOperatingSystemsResponse = v.InferOutput<
  typeof DescribeOperatingSystemsResponseSchema
>

export const PermissionSchema = v.pipe(
  v.partial(
    v.object({
      StackId: v.intersect([StringSchema, v.pipe(v.any(), v.description('A stack ID.'))]),
      IamUserArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) for an AWS Identity and Access Management (IAM) role. For more information about IAM ARNs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">Using Identifiers</a>.',
          ),
        ),
      ]),
      AllowSsh: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Whether the user can use SSH.')),
      ]),
      AllowSudo: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Whether the user can use <b>sudo</b>.')),
      ]),
      Level: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The user\'s permission level, which must be the following:</p> <ul> <li> <p> <code>deny</code> </p> </li> <li> <p> <code>show</code> </p> </li> <li> <p> <code>deploy</code> </p> </li> <li> <p> <code>manage</code> </p> </li> <li> <p> <code>iam_only</code> </p> </li> </ul> <p>For more information on the permissions associated with these levels, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a> </p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes stack or user permissions.'),
)

export type Permission = v.InferOutput<typeof PermissionSchema>

export const PermissionsSchema = v.array(PermissionSchema)

export type Permissions = v.InferOutput<typeof PermissionsSchema>

export const DescribePermissionsResultSchema = v.pipe(
  v.partial(
    v.object({
      Permissions: v.intersect([
        PermissionsSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>An array of <code>Permission</code> objects that describe the stack permissions.</p> <ul> <li> <p>If the request object contains only a stack ID, the array contains a <code>Permission</code> object with permissions for each of the stack IAM ARNs.</p> </li> <li> <p>If the request object contains only an IAM ARN, the array contains a <code>Permission</code> object with permissions for each of the user's stack IDs.</p> </li> <li> <p>If the request contains a stack ID and an IAM ARN, the array contains a single <code>Permission</code> object with permissions for the specified stack and IAM ARN.</p> </li> </ul>",
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains the response to a <code>DescribePermissions</code> request.'),
)

export type DescribePermissionsResult = v.InferOutput<typeof DescribePermissionsResultSchema>

export const DescribePermissionsRequestSchema = v.partial(
  v.object({
    IamUserArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The user\'s IAM ARN. This can also be a federated user\'s ARN. For more information about IAM ARNs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">Using Identifiers</a>.',
        ),
      ),
    ]),
    StackId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The stack ID.'))]),
  }),
)

export type DescribePermissionsRequest = v.InferOutput<typeof DescribePermissionsRequestSchema>

export const RaidArraySchema = v.pipe(
  v.partial(
    v.object({
      RaidArrayId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The array ID.'))]),
      InstanceId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The instance ID.'))]),
      Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The array name.'))]),
      RaidLevel: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <a href="http://en.wikipedia.org/wiki/Standard_RAID_levels">RAID level</a>.',
          ),
        ),
      ]),
      NumberOfDisks: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of disks in the array.')),
      ]),
      Size: v.intersect([IntegerSchema, v.pipe(v.any(), v.description("The array's size."))]),
      Device: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("The array's Linux device. For example /dev/mdadm0.")),
      ]),
      MountPoint: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("The array's mount point.")),
      ]),
      AvailabilityZone: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The array\'s Availability Zone. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html">Regions and Endpoints</a>.',
          ),
        ),
      ]),
      CreatedAt: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('When the RAID array was created.')),
      ]),
      StackId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The stack ID.'))]),
      VolumeType: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The volume type, standard or PIOPS.')),
      ]),
      Iops: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('For PIOPS volumes, the IOPS per disk.')),
      ]),
    }),
  ),
  v.description("Describes an instance's RAID array."),
)

export type RaidArray = v.InferOutput<typeof RaidArraySchema>

export const RaidArraysSchema = v.array(RaidArraySchema)

export type RaidArrays = v.InferOutput<typeof RaidArraysSchema>

export const DescribeRaidArraysResultSchema = v.pipe(
  v.partial(
    v.object({
      RaidArrays: v.intersect([
        RaidArraysSchema,
        v.pipe(
          v.any(),
          v.description(
            'A <code>RaidArrays</code> object that describes the specified RAID arrays.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains the response to a <code>DescribeRaidArrays</code> request.'),
)

export type DescribeRaidArraysResult = v.InferOutput<typeof DescribeRaidArraysResultSchema>

export const DescribeRaidArraysRequestSchema = v.partial(
  v.object({
    InstanceId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The instance ID. If you use this parameter, <code>DescribeRaidArrays</code> returns descriptions of the RAID arrays associated with the specified instance. ',
        ),
      ),
    ]),
    StackId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The stack ID.'))]),
    RaidArrayIds: v.intersect([
      StringsSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of RAID array IDs. If you use this parameter, <code>DescribeRaidArrays</code> returns descriptions of the specified arrays. Otherwise, it returns a description of every array.',
        ),
      ),
    ]),
  }),
)

export type DescribeRaidArraysRequest = v.InferOutput<typeof DescribeRaidArraysRequestSchema>

export const RdsDbInstanceSchema = v.pipe(
  v.partial(
    v.object({
      RdsDbInstanceArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("The instance's ARN.")),
      ]),
      DbInstanceIdentifier: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The DB instance identifier.')),
      ]),
      DbUser: v.intersect([StringSchema, v.pipe(v.any(), v.description('The master user name.'))]),
      DbPassword: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'AWS OpsWorks Stacks returns <code>*****FILTERED*****</code> instead of the actual value.',
          ),
        ),
      ]),
      Region: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("The instance's AWS region.")),
      ]),
      Address: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("The instance's address.")),
      ]),
      Engine: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("The instance's database engine.")),
      ]),
      StackId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the stack with which the instance is registered.'),
        ),
      ]),
      MissingOnRds: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Set to <code>true</code> if AWS OpsWorks Stacks is unable to discover the Amazon RDS instance. AWS OpsWorks Stacks attempts to discover the instance only once. If this value is set to <code>true</code>, you must deregister the instance, and then register it again.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes an Amazon RDS instance.'),
)

export type RdsDbInstance = v.InferOutput<typeof RdsDbInstanceSchema>

export const RdsDbInstancesSchema = v.array(RdsDbInstanceSchema)

export type RdsDbInstances = v.InferOutput<typeof RdsDbInstancesSchema>

export const DescribeRdsDbInstancesResultSchema = v.pipe(
  v.partial(
    v.object({
      RdsDbInstances: v.intersect([
        RdsDbInstancesSchema,
        v.pipe(
          v.any(),
          v.description(
            'An a array of <code>RdsDbInstance</code> objects that describe the instances.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains the response to a <code>DescribeRdsDbInstances</code> request.'),
)

export type DescribeRdsDbInstancesResult = v.InferOutput<typeof DescribeRdsDbInstancesResultSchema>

export const DescribeRdsDbInstancesRequestSchema = v.object({
  StackId: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the stack with which the instances are registered. The operation returns descriptions of all registered Amazon RDS instances.',
      ),
    ),
  ]),
  RdsDbInstanceArns: v.optional(
    v.intersect([
      StringsSchema,
      v.pipe(
        v.any(),
        v.description('An array containing the ARNs of the instances to be described.'),
      ),
    ]),
  ),
})

export type DescribeRdsDbInstancesRequest = v.InferOutput<
  typeof DescribeRdsDbInstancesRequestSchema
>

export const ServiceErrorSchema = v.pipe(
  v.partial(
    v.object({
      ServiceErrorId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The error ID.'))]),
      StackId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The stack ID.'))]),
      InstanceId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The instance ID.'))]),
      Type: v.intersect([StringSchema, v.pipe(v.any(), v.description('The error type.'))]),
      Message: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A message that describes the error.')),
      ]),
      CreatedAt: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('When the error occurred.')),
      ]),
    }),
  ),
  v.description('Describes an AWS OpsWorks Stacks service error.'),
)

export type ServiceError = v.InferOutput<typeof ServiceErrorSchema>

export const ServiceErrorsSchema = v.array(ServiceErrorSchema)

export type ServiceErrors = v.InferOutput<typeof ServiceErrorsSchema>

export const DescribeServiceErrorsResultSchema = v.pipe(
  v.partial(
    v.object({
      ServiceErrors: v.intersect([
        ServiceErrorsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of <code>ServiceError</code> objects that describe the specified service errors.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains the response to a <code>DescribeServiceErrors</code> request.'),
)

export type DescribeServiceErrorsResult = v.InferOutput<typeof DescribeServiceErrorsResultSchema>

export const DescribeServiceErrorsRequestSchema = v.partial(
  v.object({
    StackId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The stack ID. If you use this parameter, <code>DescribeServiceErrors</code> returns descriptions of the errors associated with the specified stack.',
        ),
      ),
    ]),
    InstanceId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The instance ID. If you use this parameter, <code>DescribeServiceErrors</code> returns descriptions of the errors associated with the specified instance.',
        ),
      ),
    ]),
    ServiceErrorIds: v.intersect([
      StringsSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of service error IDs. If you use this parameter, <code>DescribeServiceErrors</code> returns descriptions of the specified errors. Otherwise, it returns a description of every error.',
        ),
      ),
    ]),
  }),
)

export type DescribeServiceErrorsRequest = v.InferOutput<typeof DescribeServiceErrorsRequestSchema>

export const ParametersSchema = v.record(v.string(), StringSchema)

export type Parameters = v.InferOutput<typeof ParametersSchema>

export const DescribeStackProvisioningParametersResultSchema = v.pipe(
  v.partial(
    v.object({
      AgentInstallerUrl: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("The AWS OpsWorks Stacks agent installer's URL.")),
      ]),
      Parameters: v.intersect([
        ParametersSchema,
        v.pipe(
          v.any(),
          v.description('An embedded object that contains the provisioning parameters.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains the response to a <code>DescribeStackProvisioningParameters</code> request.',
  ),
)

export type DescribeStackProvisioningParametersResult = v.InferOutput<
  typeof DescribeStackProvisioningParametersResultSchema
>

export const DescribeStackProvisioningParametersRequestSchema = v.object({
  StackId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The stack ID.'))]),
})

export type DescribeStackProvisioningParametersRequest = v.InferOutput<
  typeof DescribeStackProvisioningParametersRequestSchema
>

export const InstancesCountSchema = v.pipe(
  v.partial(
    v.object({
      Assigning: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of instances in the Assigning state.')),
      ]),
      Booting: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of instances with <code>booting</code> status.')),
      ]),
      ConnectionLost: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The number of instances with <code>connection_lost</code> status.'),
        ),
      ]),
      Deregistering: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of instances in the Deregistering state.')),
      ]),
      Online: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of instances with <code>online</code> status.')),
      ]),
      Pending: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of instances with <code>pending</code> status.')),
      ]),
      Rebooting: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The number of instances with <code>rebooting</code> status.'),
        ),
      ]),
      Registered: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of instances in the Registered state.')),
      ]),
      Registering: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of instances in the Registering state.')),
      ]),
      Requested: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The number of instances with <code>requested</code> status.'),
        ),
      ]),
      RunningSetup: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The number of instances with <code>running_setup</code> status.'),
        ),
      ]),
      SetupFailed: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The number of instances with <code>setup_failed</code> status.'),
        ),
      ]),
      ShuttingDown: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The number of instances with <code>shutting_down</code> status.'),
        ),
      ]),
      StartFailed: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The number of instances with <code>start_failed</code> status.'),
        ),
      ]),
      StopFailed: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The number of instances with <code>stop_failed</code> status.'),
        ),
      ]),
      Stopped: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of instances with <code>stopped</code> status.')),
      ]),
      Stopping: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The number of instances with <code>stopping</code> status.'),
        ),
      ]),
      Terminated: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The number of instances with <code>terminated</code> status.'),
        ),
      ]),
      Terminating: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The number of instances with <code>terminating</code> status.'),
        ),
      ]),
      Unassigning: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of instances in the Unassigning state.')),
      ]),
    }),
  ),
  v.description('Describes how many instances a stack has for each status.'),
)

export type InstancesCount = v.InferOutput<typeof InstancesCountSchema>

export const StackSummarySchema = v.pipe(
  v.partial(
    v.object({
      StackId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The stack ID.'))]),
      Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The stack name.'))]),
      Arn: v.intersect([StringSchema, v.pipe(v.any(), v.description("The stack's ARN."))]),
      LayersCount: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of layers.')),
      ]),
      AppsCount: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of apps.')),
      ]),
      InstancesCount: v.intersect([
        InstancesCountSchema,
        v.pipe(
          v.any(),
          v.description(
            'An <code>InstancesCount</code> object with the number of instances in each status.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Summarizes the number of layers, instances, and apps in a stack.'),
)

export type StackSummary = v.InferOutput<typeof StackSummarySchema>

export const DescribeStackSummaryResultSchema = v.pipe(
  v.partial(
    v.object({
      StackSummary: v.intersect([
        StackSummarySchema,
        v.pipe(
          v.any(),
          v.description('A <code>StackSummary</code> object that contains the results.'),
        ),
      ]),
    }),
  ),
  v.description('Contains the response to a <code>DescribeStackSummary</code> request.'),
)

export type DescribeStackSummaryResult = v.InferOutput<typeof DescribeStackSummaryResultSchema>

export const DescribeStackSummaryRequestSchema = v.object({
  StackId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The stack ID.'))]),
})

export type DescribeStackSummaryRequest = v.InferOutput<typeof DescribeStackSummaryRequestSchema>

export const StackSchema = v.pipe(
  v.partial(
    v.object({
      StackId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The stack ID.'))]),
      Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The stack name.'))]),
      Arn: v.intersect([StringSchema, v.pipe(v.any(), v.description("The stack's ARN."))]),
      Region: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The stack AWS region, such as "ap-northeast-2". For more information about AWS regions, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html">Regions and Endpoints</a>.',
          ),
        ),
      ]),
      VpcId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The VPC ID; applicable only if the stack is running in a VPC.'),
        ),
      ]),
      Attributes: v.intersect([
        StackAttributesSchema,
        v.pipe(v.any(), v.description("The stack's attributes.")),
      ]),
      ServiceRoleArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The stack AWS Identity and Access Management (IAM) role.')),
      ]),
      DefaultInstanceProfileArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of an IAM profile that is the default profile for all of the stack\'s EC2 instances. For more information about IAM ARNs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">Using Identifiers</a>.',
          ),
        ),
      ]),
      DefaultOs: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("The stack's default operating system.")),
      ]),
      HostnameTheme: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The stack host name theme, with spaces replaced by underscores.'),
        ),
      ]),
      DefaultAvailabilityZone: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The stack\'s default Availability Zone. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html">Regions and Endpoints</a>.',
          ),
        ),
      ]),
      DefaultSubnetId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The default subnet ID; applicable only if the stack is running in a VPC.'),
        ),
      ]),
      CustomJson: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A JSON object that contains user-defined attributes to be added to the stack configuration and deployment attributes. You can use custom JSON to override the corresponding default stack configuration attribute values or to pass data to recipes. The string should be in the following format:</p> <p> <code>"{\\"key1\\": \\"value1\\", \\"key2\\": \\"value2\\",...}"</code> </p> <p>For more information on custom JSON, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingstacks-json.html">Use Custom JSON to Modify the Stack Configuration Attributes</a>.</p>',
          ),
        ),
      ]),
      ConfigurationManager: v.intersect([
        StackConfigurationManagerSchema,
        v.pipe(v.any(), v.description('The configuration manager.')),
      ]),
      ChefConfiguration: v.intersect([
        ChefConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'A <code>ChefConfiguration</code> object that specifies whether to enable Berkshelf and the Berkshelf version. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingstacks-creating.html">Create a New Stack</a>.',
          ),
        ),
      ]),
      UseCustomCookbooks: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Whether the stack uses custom cookbooks.')),
      ]),
      UseOpsworksSecurityGroups: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "Whether the stack automatically associates the AWS OpsWorks Stacks built-in security groups with the stack's layers.",
          ),
        ),
      ]),
      CustomCookbooksSource: v.intersect([
        SourceSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains the information required to retrieve an app or cookbook from a repository. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingapps-creating.html">Adding Apps</a> or <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingcookbook.html">Cookbooks and Recipes</a>.',
          ),
        ),
      ]),
      DefaultSshKeyName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "A default Amazon EC2 key pair for the stack's instances. You can override this value when you create or update an instance.",
          ),
        ),
      ]),
      CreatedAt: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The date when the stack was created.')),
      ]),
      DefaultRootDeviceType: v.intersect([
        RootDeviceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The default root device type. This value is used by default for all instances in the stack, but you can override it when you create an instance. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ComponentsAMIs.html#storage-for-the-root-device">Storage for the Root Device</a>.',
          ),
        ),
      ]),
      AgentVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The agent version. This parameter is set to <code>LATEST</code> for auto-update. or a version number for a fixed agent version.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes a stack.'),
)

export type Stack = v.InferOutput<typeof StackSchema>

export const StacksSchema = v.array(StackSchema)

export type Stacks = v.InferOutput<typeof StacksSchema>

export const DescribeStacksResultSchema = v.pipe(
  v.partial(
    v.object({
      Stacks: v.intersect([
        StacksSchema,
        v.pipe(
          v.any(),
          v.description('An array of <code>Stack</code> objects that describe the stacks.'),
        ),
      ]),
    }),
  ),
  v.description('Contains the response to a <code>DescribeStacks</code> request.'),
)

export type DescribeStacksResult = v.InferOutput<typeof DescribeStacksResultSchema>

export const DescribeStacksRequestSchema = v.partial(
  v.object({
    StackIds: v.intersect([
      StringsSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of stack IDs that specify the stacks to be described. If you omit this parameter, <code>DescribeStacks</code> returns a description of every stack.',
        ),
      ),
    ]),
  }),
)

export type DescribeStacksRequest = v.InferOutput<typeof DescribeStacksRequestSchema>

export const SwitchSchema = v.string()

export type Switch = v.InferOutput<typeof SwitchSchema>

export const DailyAutoScalingScheduleSchema = v.record(v.string(), SwitchSchema)

export type DailyAutoScalingSchedule = v.InferOutput<typeof DailyAutoScalingScheduleSchema>

export const WeeklyAutoScalingScheduleSchema = v.pipe(
  v.partial(
    v.object({
      Monday: v.intersect([
        DailyAutoScalingScheduleSchema,
        v.pipe(v.any(), v.description('The schedule for Monday.')),
      ]),
      Tuesday: v.intersect([
        DailyAutoScalingScheduleSchema,
        v.pipe(v.any(), v.description('The schedule for Tuesday.')),
      ]),
      Wednesday: v.intersect([
        DailyAutoScalingScheduleSchema,
        v.pipe(v.any(), v.description('The schedule for Wednesday.')),
      ]),
      Thursday: v.intersect([
        DailyAutoScalingScheduleSchema,
        v.pipe(v.any(), v.description('The schedule for Thursday.')),
      ]),
      Friday: v.intersect([
        DailyAutoScalingScheduleSchema,
        v.pipe(v.any(), v.description('The schedule for Friday.')),
      ]),
      Saturday: v.intersect([
        DailyAutoScalingScheduleSchema,
        v.pipe(v.any(), v.description('The schedule for Saturday.')),
      ]),
      Sunday: v.intersect([
        DailyAutoScalingScheduleSchema,
        v.pipe(v.any(), v.description('The schedule for Sunday.')),
      ]),
    }),
  ),
  v.description(
    '<p>Describes a time-based instance\'s auto scaling schedule. The schedule consists of a set of key-value pairs.</p> <ul> <li> <p>The key is the time period (a UTC hour) and must be an integer from 0 - 23.</p> </li> <li> <p>The value indicates whether the instance should be online or offline for the specified period, and must be set to "on" or "off"</p> </li> </ul> <p>The default setting for all time periods is off, so you use the following parameters primarily to specify the online periods. You don\'t have to explicitly specify offline periods unless you want to change an online period to an offline period.</p> <p>The following example specifies that the instance should be online for four hours, from UTC 1200 - 1600. It will be off for the remainder of the day.</p> <p> <code> { "12":"on", "13":"on", "14":"on", "15":"on" } </code> </p>',
  ),
)

export type WeeklyAutoScalingSchedule = v.InferOutput<typeof WeeklyAutoScalingScheduleSchema>

export const TimeBasedAutoScalingConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      InstanceId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The instance ID.'))]),
      AutoScalingSchedule: v.intersect([
        WeeklyAutoScalingScheduleSchema,
        v.pipe(
          v.any(),
          v.description(
            'A <code>WeeklyAutoScalingSchedule</code> object with the instance schedule.',
          ),
        ),
      ]),
    }),
  ),
  v.description("Describes an instance's time-based auto scaling configuration."),
)

export type TimeBasedAutoScalingConfiguration = v.InferOutput<
  typeof TimeBasedAutoScalingConfigurationSchema
>

export const TimeBasedAutoScalingConfigurationsSchema = v.array(
  TimeBasedAutoScalingConfigurationSchema,
)

export type TimeBasedAutoScalingConfigurations = v.InferOutput<
  typeof TimeBasedAutoScalingConfigurationsSchema
>

export const DescribeTimeBasedAutoScalingResultSchema = v.pipe(
  v.partial(
    v.object({
      TimeBasedAutoScalingConfigurations: v.intersect([
        TimeBasedAutoScalingConfigurationsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of <code>TimeBasedAutoScalingConfiguration</code> objects that describe the configuration for the specified instances.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains the response to a <code>DescribeTimeBasedAutoScaling</code> request.'),
)

export type DescribeTimeBasedAutoScalingResult = v.InferOutput<
  typeof DescribeTimeBasedAutoScalingResultSchema
>

export const DescribeTimeBasedAutoScalingRequestSchema = v.object({
  InstanceIds: v.intersect([
    StringsSchema,
    v.pipe(v.any(), v.description('An array of instance IDs.')),
  ]),
})

export type DescribeTimeBasedAutoScalingRequest = v.InferOutput<
  typeof DescribeTimeBasedAutoScalingRequestSchema
>

export const UserProfileSchema = v.pipe(
  v.partial(
    v.object({
      IamUserArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("The user's IAM ARN.")),
      ]),
      Name: v.intersect([StringSchema, v.pipe(v.any(), v.description("The user's name."))]),
      SshUsername: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("The user's SSH user name.")),
      ]),
      SshPublicKey: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("The user's SSH public key.")),
      ]),
      AllowSelfManagement: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Whether users can specify their own SSH public key through the My Settings page. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/security-settingsshkey.html">Managing User Permissions</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.description("Describes a user's SSH information."),
)

export type UserProfile = v.InferOutput<typeof UserProfileSchema>

export const UserProfilesSchema = v.array(UserProfileSchema)

export type UserProfiles = v.InferOutput<typeof UserProfilesSchema>

export const DescribeUserProfilesResultSchema = v.pipe(
  v.partial(
    v.object({
      UserProfiles: v.intersect([
        UserProfilesSchema,
        v.pipe(
          v.any(),
          v.description('A <code>Users</code> object that describes the specified users.'),
        ),
      ]),
    }),
  ),
  v.description('Contains the response to a <code>DescribeUserProfiles</code> request.'),
)

export type DescribeUserProfilesResult = v.InferOutput<typeof DescribeUserProfilesResultSchema>

export const DescribeUserProfilesRequestSchema = v.partial(
  v.object({
    IamUserArns: v.intersect([
      StringsSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of IAM or federated user ARNs that identify the users to be described.',
        ),
      ),
    ]),
  }),
)

export type DescribeUserProfilesRequest = v.InferOutput<typeof DescribeUserProfilesRequestSchema>

export const VolumeSchema = v.pipe(
  v.partial(
    v.object({
      VolumeId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The volume ID.'))]),
      Ec2VolumeId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon EC2 volume ID.')),
      ]),
      Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The volume name.'))]),
      RaidArrayId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The RAID array ID.')),
      ]),
      InstanceId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The instance ID.'))]),
      Status: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value returned by <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/ApiReference-query-DescribeVolumes.html">DescribeVolumes</a>.',
          ),
        ),
      ]),
      Size: v.intersect([IntegerSchema, v.pipe(v.any(), v.description('The volume size.'))]),
      Device: v.intersect([StringSchema, v.pipe(v.any(), v.description('The device name.'))]),
      MountPoint: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The volume mount point. For example, "/mnt/disk1".')),
      ]),
      Region: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The AWS region. For more information about AWS regions, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html">Regions and Endpoints</a>.',
          ),
        ),
      ]),
      AvailabilityZone: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The volume Availability Zone. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html">Regions and Endpoints</a>.',
          ),
        ),
      ]),
      VolumeType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The volume type. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSVolumeTypes.html"> Amazon EBS Volume Types</a>.</p> <ul> <li> <p> <code>standard</code> - Magnetic. Magnetic volumes must have a minimum size of 1 GiB and a maximum size of 1024 GiB.</p> </li> <li> <p> <code>io1</code> - Provisioned IOPS (SSD). PIOPS volumes must have a minimum size of 4 GiB and a maximum size of 16384 GiB.</p> </li> <li> <p> <code>gp2</code> - General Purpose (SSD). General purpose volumes must have a minimum size of 1 GiB and a maximum size of 16384 GiB.</p> </li> <li> <p> <code>st1</code> - Throughput Optimized hard disk drive (HDD). Throughput optimized HDD volumes must have a minimum size of 500 GiB and a maximum size of 16384 GiB.</p> </li> <li> <p> <code>sc1</code> - Cold HDD. Cold HDD volumes must have a minimum size of 500 GiB and a maximum size of 16384 GiB.</p> </li> </ul>',
          ),
        ),
      ]),
      Iops: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('For PIOPS volumes, the IOPS per disk.')),
      ]),
      Encrypted: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether an Amazon EBS volume is encrypted. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSEncryption.html">Amazon EBS Encryption</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.description("Describes an instance's Amazon EBS volume."),
)

export type Volume = v.InferOutput<typeof VolumeSchema>

export const VolumesSchema = v.array(VolumeSchema)

export type Volumes = v.InferOutput<typeof VolumesSchema>

export const DescribeVolumesResultSchema = v.pipe(
  v.partial(
    v.object({
      Volumes: v.intersect([
        VolumesSchema,
        v.pipe(v.any(), v.description('An array of volume IDs.')),
      ]),
    }),
  ),
  v.description('Contains the response to a <code>DescribeVolumes</code> request.'),
)

export type DescribeVolumesResult = v.InferOutput<typeof DescribeVolumesResultSchema>

export const DescribeVolumesRequestSchema = v.partial(
  v.object({
    InstanceId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The instance ID. If you use this parameter, <code>DescribeVolumes</code> returns descriptions of the volumes associated with the specified instance.',
        ),
      ),
    ]),
    StackId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "A stack ID. The action describes the stack's registered Amazon EBS volumes.",
        ),
      ),
    ]),
    RaidArrayId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The RAID array ID. If you use this parameter, <code>DescribeVolumes</code> returns descriptions of the volumes associated with the specified RAID array.',
        ),
      ),
    ]),
    VolumeIds: v.intersect([
      StringsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Am array of volume IDs. If you use this parameter, <code>DescribeVolumes</code> returns descriptions of the specified volumes. Otherwise, it returns a description of every volume.',
        ),
      ),
    ]),
  }),
)

export type DescribeVolumesRequest = v.InferOutput<typeof DescribeVolumesRequestSchema>

export const DetachElasticLoadBalancerRequestSchema = v.object({
  ElasticLoadBalancerName: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description("The Elastic Load Balancing instance's name.")),
  ]),
  LayerId: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description('The ID of the layer that the Elastic Load Balancing instance is attached to.'),
    ),
  ]),
})

export type DetachElasticLoadBalancerRequest = v.InferOutput<
  typeof DetachElasticLoadBalancerRequestSchema
>

export const DisassociateElasticIpRequestSchema = v.object({
  ElasticIp: v.intersect([StringSchema, v.pipe(v.any(), v.description('The Elastic IP address.'))]),
})

export type DisassociateElasticIpRequest = v.InferOutput<typeof DisassociateElasticIpRequestSchema>

export const GetHostnameSuggestionResultSchema = v.pipe(
  v.partial(
    v.object({
      LayerId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The layer ID.'))]),
      Hostname: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The generated host name.')),
      ]),
    }),
  ),
  v.description('Contains the response to a <code>GetHostnameSuggestion</code> request.'),
)

export type GetHostnameSuggestionResult = v.InferOutput<typeof GetHostnameSuggestionResultSchema>

export const GetHostnameSuggestionRequestSchema = v.object({
  LayerId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The layer ID.'))]),
})

export type GetHostnameSuggestionRequest = v.InferOutput<typeof GetHostnameSuggestionRequestSchema>

export const TemporaryCredentialSchema = v.pipe(
  v.partial(
    v.object({
      Username: v.intersect([StringSchema, v.pipe(v.any(), v.description('The user name.'))]),
      Password: v.intersect([StringSchema, v.pipe(v.any(), v.description('The password.'))]),
      ValidForInMinutes: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The length of time (in minutes) that the grant is valid. When the grant expires, at the end of this period, the user will no longer be able to use the credentials to log in. If they are logged in at the time, they will be automatically logged out.',
          ),
        ),
      ]),
      InstanceId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("The instance's AWS OpsWorks Stacks ID.")),
      ]),
    }),
  ),
  v.description(
    'Contains the data needed by RDP clients such as the Microsoft Remote Desktop Connection to log in to the instance.',
  ),
)

export type TemporaryCredential = v.InferOutput<typeof TemporaryCredentialSchema>

export const GrantAccessResultSchema = v.pipe(
  v.partial(
    v.object({
      TemporaryCredential: v.intersect([
        TemporaryCredentialSchema,
        v.pipe(
          v.any(),
          v.description(
            'A <code>TemporaryCredential</code> object that contains the data needed to log in to the instance by RDP clients, such as the Microsoft Remote Desktop Connection.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains the response to a <code>GrantAccess</code> request.'),
)

export type GrantAccessResult = v.InferOutput<typeof GrantAccessResultSchema>

export const ValidForInMinutesSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(60),
  v.maxValue(1440),
)

export type ValidForInMinutes = v.InferOutput<typeof ValidForInMinutesSchema>

export const GrantAccessRequestSchema = v.object({
  InstanceId: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description("The instance's AWS OpsWorks Stacks ID.")),
  ]),
  ValidForInMinutes: v.optional(
    v.intersect([
      ValidForInMinutesSchema,
      v.pipe(
        v.any(),
        v.description(
          'The length of time (in minutes) that the grant is valid. When the grant expires at the end of this period, the user will no longer be able to use the credentials to log in. If the user is logged in at the time, he or she automatically will be logged out.',
        ),
      ),
    ]),
  ),
})

export type GrantAccessRequest = v.InferOutput<typeof GrantAccessRequestSchema>

export const TagValueSchema = v.string()

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagsSchema = v.record(v.string(), TagValueSchema)

export type Tags = v.InferOutput<typeof TagsSchema>

export const NextTokenSchema = v.string()

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const ListTagsResultSchema = v.pipe(
  v.partial(
    v.object({
      Tags: v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A set of key-value pairs that contain tag keys and tag values that are attached to a stack or layer.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            "If a paginated request does not return all of the remaining results, this parameter is set to a token that you can assign to the request object's <code>NextToken</code> parameter to get the next set of results. If the previous paginated request returned all of the remaining results, this parameter is set to <code>null</code>. ",
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains the response to a <code>ListTags</code> request.'),
)

export type ListTagsResult = v.InferOutput<typeof ListTagsResultSchema>

export const ResourceArnSchema = v.string()

export type ResourceArn = v.InferOutput<typeof ResourceArnSchema>

export const MaxResultsSchema = v.pipe(v.number(), v.integer())

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListTagsRequestSchema = v.object({
  ResourceArn: v.intersect([
    ResourceArnSchema,
    v.pipe(v.any(), v.description("The stack or layer's Amazon Resource Number (ARN).")),
  ]),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Do not use. A validation exception occurs if you add a <code>MaxResults</code> parameter to a <code>ListTagsRequest</code> call. ',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'Do not use. A validation exception occurs if you add a <code>NextToken</code> parameter to a <code>ListTagsRequest</code> call. ',
        ),
      ),
    ]),
  ),
})

export type ListTagsRequest = v.InferOutput<typeof ListTagsRequestSchema>

export const RebootInstanceRequestSchema = v.object({
  InstanceId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The instance ID.'))]),
})

export type RebootInstanceRequest = v.InferOutput<typeof RebootInstanceRequestSchema>

export const RegisterEcsClusterResultSchema = v.pipe(
  v.partial(
    v.object({
      EcsClusterArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("The cluster's ARN.")),
      ]),
    }),
  ),
  v.description('Contains the response to a <code>RegisterEcsCluster</code> request.'),
)

export type RegisterEcsClusterResult = v.InferOutput<typeof RegisterEcsClusterResultSchema>

export const RegisterEcsClusterRequestSchema = v.object({
  EcsClusterArn: v.intersect([StringSchema, v.pipe(v.any(), v.description("The cluster's ARN."))]),
  StackId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The stack ID.'))]),
})

export type RegisterEcsClusterRequest = v.InferOutput<typeof RegisterEcsClusterRequestSchema>

export const RegisterElasticIpResultSchema = v.pipe(
  v.partial(
    v.object({
      ElasticIp: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Elastic IP address.')),
      ]),
    }),
  ),
  v.description('Contains the response to a <code>RegisterElasticIp</code> request.'),
)

export type RegisterElasticIpResult = v.InferOutput<typeof RegisterElasticIpResultSchema>

export const RegisterElasticIpRequestSchema = v.object({
  ElasticIp: v.intersect([StringSchema, v.pipe(v.any(), v.description('The Elastic IP address.'))]),
  StackId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The stack ID.'))]),
})

export type RegisterElasticIpRequest = v.InferOutput<typeof RegisterElasticIpRequestSchema>

export const RegisterInstanceResultSchema = v.pipe(
  v.partial(
    v.object({
      InstanceId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("The registered instance's AWS OpsWorks Stacks ID.")),
      ]),
    }),
  ),
  v.description('Contains the response to a <code>RegisterInstanceResult</code> request.'),
)

export type RegisterInstanceResult = v.InferOutput<typeof RegisterInstanceResultSchema>

export const InstanceIdentitySchema = v.pipe(
  v.partial(
    v.object({
      Document: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A JSON document that contains the metadata.')),
      ]),
      Signature: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "A signature that can be used to verify the document's accuracy and authenticity.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains a description of an Amazon EC2 instance from the Amazon EC2 metadata service. For more information, see <a href="https://docs.aws.amazon.com/sdkfornet/latest/apidocs/Index.html">Instance Metadata and User Data</a>.',
  ),
)

export type InstanceIdentity = v.InferOutput<typeof InstanceIdentitySchema>

export const RegisterInstanceRequestSchema = v.object({
  StackId: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description('The ID of the stack that the instance is to be registered with.'),
    ),
  ]),
  Hostname: v.optional(
    v.intersect([StringSchema, v.pipe(v.any(), v.description("The instance's hostname."))]),
  ),
  PublicIp: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description("The instance's public IP address.")),
    ]),
  ),
  PrivateIp: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description("The instance's private IP address.")),
    ]),
  ),
  RsaPublicKey: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The instances public RSA key. This key is used to encrypt communication between the instance and the service.',
        ),
      ),
    ]),
  ),
  RsaPublicKeyFingerprint: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The instances public RSA key fingerprint.')),
    ]),
  ),
  InstanceIdentity: v.optional(
    v.intersect([
      InstanceIdentitySchema,
      v.pipe(
        v.any(),
        v.description("An InstanceIdentity object that contains the instance's identity."),
      ),
    ]),
  ),
})

export type RegisterInstanceRequest = v.InferOutput<typeof RegisterInstanceRequestSchema>

export const RegisterRdsDbInstanceRequestSchema = v.object({
  StackId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The stack ID.'))]),
  RdsDbInstanceArn: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description("The Amazon RDS instance's ARN.")),
  ]),
  DbUser: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description("The database's master user name.")),
  ]),
  DbPassword: v.intersect([StringSchema, v.pipe(v.any(), v.description('The database password.'))]),
})

export type RegisterRdsDbInstanceRequest = v.InferOutput<typeof RegisterRdsDbInstanceRequestSchema>

export const RegisterVolumeResultSchema = v.pipe(
  v.partial(
    v.object({
      VolumeId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The volume ID.'))]),
    }),
  ),
  v.description('Contains the response to a <code>RegisterVolume</code> request.'),
)

export type RegisterVolumeResult = v.InferOutput<typeof RegisterVolumeResultSchema>

export const RegisterVolumeRequestSchema = v.object({
  Ec2VolumeId: v.optional(
    v.intersect([StringSchema, v.pipe(v.any(), v.description('The Amazon EBS volume ID.'))]),
  ),
  StackId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The stack ID.'))]),
})

export type RegisterVolumeRequest = v.InferOutput<typeof RegisterVolumeRequestSchema>

export const SetLoadBasedAutoScalingRequestSchema = v.object({
  LayerId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The layer ID.'))]),
  Enable: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('Enables load-based auto scaling for the layer.')),
    ]),
  ),
  UpScaling: v.optional(
    v.intersect([
      AutoScalingThresholdsSchema,
      v.pipe(
        v.any(),
        v.description(
          'An <code>AutoScalingThresholds</code> object with the upscaling threshold configuration. If the load exceeds these thresholds for a specified amount of time, AWS OpsWorks Stacks starts a specified number of instances.',
        ),
      ),
    ]),
  ),
  DownScaling: v.optional(
    v.intersect([
      AutoScalingThresholdsSchema,
      v.pipe(
        v.any(),
        v.description(
          'An <code>AutoScalingThresholds</code> object with the downscaling threshold configuration. If the load falls below these thresholds for a specified amount of time, AWS OpsWorks Stacks stops a specified number of instances.',
        ),
      ),
    ]),
  ),
})

export type SetLoadBasedAutoScalingRequest = v.InferOutput<
  typeof SetLoadBasedAutoScalingRequestSchema
>

export const SetPermissionRequestSchema = v.object({
  StackId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The stack ID.'))]),
  IamUserArn: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description("The user's IAM ARN. This can also be a federated user's ARN.")),
  ]),
  AllowSsh: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description('The user is allowed to use SSH to communicate with the instance.'),
      ),
    ]),
  ),
  AllowSudo: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description('The user is allowed to use <b>sudo</b> to elevate privileges.'),
      ),
    ]),
  ),
  Level: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The user\'s permission level, which must be set to one of the following strings. You cannot set your own permissions level.</p> <ul> <li> <p> <code>deny</code> </p> </li> <li> <p> <code>show</code> </p> </li> <li> <p> <code>deploy</code> </p> </li> <li> <p> <code>manage</code> </p> </li> <li> <p> <code>iam_only</code> </p> </li> </ul> <p>For more information about the permissions associated with these levels, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
        ),
      ),
    ]),
  ),
})

export type SetPermissionRequest = v.InferOutput<typeof SetPermissionRequestSchema>

export const SetTimeBasedAutoScalingRequestSchema = v.object({
  InstanceId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The instance ID.'))]),
  AutoScalingSchedule: v.optional(
    v.intersect([
      WeeklyAutoScalingScheduleSchema,
      v.pipe(
        v.any(),
        v.description('An <code>AutoScalingSchedule</code> with the instance schedule.'),
      ),
    ]),
  ),
})

export type SetTimeBasedAutoScalingRequest = v.InferOutput<
  typeof SetTimeBasedAutoScalingRequestSchema
>

export const StartInstanceRequestSchema = v.object({
  InstanceId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The instance ID.'))]),
})

export type StartInstanceRequest = v.InferOutput<typeof StartInstanceRequestSchema>

export const StartStackRequestSchema = v.object({
  StackId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The stack ID.'))]),
})

export type StartStackRequest = v.InferOutput<typeof StartStackRequestSchema>

export const StopInstanceRequestSchema = v.object({
  InstanceId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The instance ID.'))]),
  Force: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specifies whether to force an instance to stop. If the instance's root device type is <code>ebs</code>, or EBS-backed, adding the <code>Force</code> parameter to the <code>StopInstances</code> API call disassociates the AWS OpsWorks Stacks instance from EC2, and forces deletion of <i>only</i> the OpsWorks Stacks instance. You must also delete the formerly-associated instance in EC2 after troubleshooting and replacing the AWS OpsWorks Stacks instance with a new one.",
        ),
      ),
    ]),
  ),
})

export type StopInstanceRequest = v.InferOutput<typeof StopInstanceRequestSchema>

export const StopStackRequestSchema = v.object({
  StackId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The stack ID.'))]),
})

export type StopStackRequest = v.InferOutput<typeof StopStackRequestSchema>

export const TagResourceRequestSchema = v.object({
  ResourceArn: v.intersect([
    ResourceArnSchema,
    v.pipe(v.any(), v.description("The stack or layer's Amazon Resource Number (ARN).")),
  ]),
  Tags: v.intersect([
    TagsSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>A map that contains tag keys and tag values that are attached to a stack or layer.</p> <ul> <li> <p>The key cannot be empty.</p> </li> <li> <p>The key can be a maximum of 127 characters, and can contain only Unicode letters, numbers, or separators, or the following special characters: <code>+ - = . _ : /</code> </p> </li> <li> <p>The value can be a maximum 255 characters, and contain only Unicode letters, numbers, or separators, or the following special characters: <code>+ - = . _ : /</code> </p> </li> <li> <p>Leading and trailing white spaces are trimmed from both the key and value.</p> </li> <li> <p>A maximum of 40 tags is allowed for any resource.</p> </li> </ul>',
      ),
    ),
  ]),
})

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UnassignInstanceRequestSchema = v.object({
  InstanceId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The instance ID.'))]),
})

export type UnassignInstanceRequest = v.InferOutput<typeof UnassignInstanceRequestSchema>

export const UnassignVolumeRequestSchema = v.object({
  VolumeId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The volume ID.'))]),
})

export type UnassignVolumeRequest = v.InferOutput<typeof UnassignVolumeRequestSchema>

export const TagKeySchema = v.string()

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagKeysSchema = v.array(TagKeySchema)

export type TagKeys = v.InferOutput<typeof TagKeysSchema>

export const UntagResourceRequestSchema = v.object({
  ResourceArn: v.intersect([
    ResourceArnSchema,
    v.pipe(v.any(), v.description("The stack or layer's Amazon Resource Number (ARN).")),
  ]),
  TagKeys: v.intersect([
    TagKeysSchema,
    v.pipe(
      v.any(),
      v.description('A list of the keys of tags to be removed from a stack or layer.'),
    ),
  ]),
})

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateAppRequestSchema = v.object({
  AppId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The app ID.'))]),
  Name: v.optional(v.intersect([StringSchema, v.pipe(v.any(), v.description('The app name.'))])),
  Description: v.optional(
    v.intersect([StringSchema, v.pipe(v.any(), v.description('A description of the app.'))]),
  ),
  DataSources: v.optional(
    v.intersect([DataSourcesSchema, v.pipe(v.any(), v.description("The app's data sources."))]),
  ),
  Type: v.optional(v.intersect([AppTypeSchema, v.pipe(v.any(), v.description('The app type.'))])),
  AppSource: v.optional(
    v.intersect([
      SourceSchema,
      v.pipe(
        v.any(),
        v.description('A <code>Source</code> object that specifies the app repository.'),
      ),
    ]),
  ),
  Domains: v.optional(
    v.intersect([
      StringsSchema,
      v.pipe(
        v.any(),
        v.description(
          "The app's virtual host settings, with multiple domains separated by commas. For example: <code>'www.example.com, example.com'</code> ",
        ),
      ),
    ]),
  ),
  EnableSsl: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('Whether SSL is enabled for the app.')),
    ]),
  ),
  SslConfiguration: v.optional(
    v.intersect([
      SslConfigurationSchema,
      v.pipe(
        v.any(),
        v.description('An <code>SslConfiguration</code> object with the SSL configuration.'),
      ),
    ]),
  ),
  Attributes: v.optional(
    v.intersect([
      AppAttributesSchema,
      v.pipe(
        v.any(),
        v.description(
          'One or more user-defined key/value pairs to be added to the stack attributes.',
        ),
      ),
    ]),
  ),
  Environment: v.optional(
    v.intersect([
      EnvironmentVariablesSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An array of <code>EnvironmentVariable</code> objects that specify environment variables to be associated with the app. After you deploy the app, these variables are defined on the associated app server instances.For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingapps-creating.html#workingapps-creating-environment"> Environment Variables</a>.</p> <p>There is no specific limit on the number of environment variables. However, the size of the associated data structure - which includes the variables\' names, values, and protected flag values - cannot exceed 20 KB. This limit should accommodate most if not all use cases. Exceeding it will cause an exception with the message, "Environment: is too large (maximum is 20 KB)."</p> <note> <p>If you have specified one or more environment variables, you cannot modify the stack\'s Chef version.</p> </note>',
        ),
      ),
    ]),
  ),
})

export type UpdateAppRequest = v.InferOutput<typeof UpdateAppRequestSchema>

export const UpdateElasticIpRequestSchema = v.object({
  ElasticIp: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The IP address for which you want to update the name.')),
  ]),
  Name: v.optional(v.intersect([StringSchema, v.pipe(v.any(), v.description('The new name.'))])),
})

export type UpdateElasticIpRequest = v.InferOutput<typeof UpdateElasticIpRequestSchema>

export const UpdateInstanceRequestSchema = v.object({
  InstanceId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The instance ID.'))]),
  LayerIds: v.optional(
    v.intersect([StringsSchema, v.pipe(v.any(), v.description("The instance's layer IDs."))]),
  ),
  InstanceType: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The instance type, such as <code>t2.micro</code>. For a list of supported instance types, open the stack in the console, choose <b>Instances</b>, and choose <b>+ Instance</b>. The <b>Size</b> list contains the currently supported types. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html">Instance Families and Types</a>. The parameter values that you use to specify the various types are in the <b>API Name</b> column of the <b>Available Instance Types</b> table.',
        ),
      ),
    ]),
  ),
  AutoScalingType: v.optional(
    v.intersect([
      AutoScalingTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'For load-based or time-based instances, the type. Windows stacks can use only time-based instances.',
        ),
      ),
    ]),
  ),
  Hostname: v.optional(
    v.intersect([StringSchema, v.pipe(v.any(), v.description('The instance host name.'))]),
  ),
  Os: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The instance\'s operating system, which must be set to one of the following. You cannot update an instance that is using a custom AMI.</p> <ul> <li> <p>A supported Linux operating system: An Amazon Linux version, such as <code>Amazon Linux 2018.03</code>, <code>Amazon Linux 2017.09</code>, <code>Amazon Linux 2017.03</code>, <code>Amazon Linux 2016.09</code>, <code>Amazon Linux 2016.03</code>, <code>Amazon Linux 2015.09</code>, or <code>Amazon Linux 2015.03</code>.</p> </li> <li> <p>A supported Ubuntu operating system, such as <code>Ubuntu 16.04 LTS</code>, <code>Ubuntu 14.04 LTS</code>, or <code>Ubuntu 12.04 LTS</code>.</p> </li> <li> <p> <code>CentOS Linux 7</code> </p> </li> <li> <p> <code>Red Hat Enterprise Linux 7</code> </p> </li> <li> <p>A supported Windows operating system, such as <code>Microsoft Windows Server 2012 R2 Base</code>, <code>Microsoft Windows Server 2012 R2 with SQL Server Express</code>, <code>Microsoft Windows Server 2012 R2 with SQL Server Standard</code>, or <code>Microsoft Windows Server 2012 R2 with SQL Server Web</code>.</p> </li> </ul> <p>For more information about supported operating systems, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-os.html">AWS OpsWorks Stacks Operating Systems</a>.</p> <p>The default option is the current Amazon Linux version. If you set this parameter to <code>Custom</code>, you must use the AmiId parameter to specify the custom AMI that you want to use. For more information about supported operating systems, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-os.html">Operating Systems</a>. For more information about how to use custom AMIs with OpsWorks, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-custom-ami.html">Using Custom AMIs</a>.</p> <note> <p>You can specify a different Linux operating system for the updated stack, but you cannot change from Linux to Windows or Windows to Linux.</p> </note>',
        ),
      ),
    ]),
  ),
  AmiId: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the AMI that was used to create the instance. The value of this parameter must be the same AMI ID that the instance is already using. You cannot apply a new AMI to an instance by running UpdateInstance. UpdateInstance does not work on instances that are using custom AMIs. ',
        ),
      ),
    ]),
  ),
  SshKeyName: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description("The instance's Amazon EC2 key name.")),
    ]),
  ),
  Architecture: v.optional(
    v.intersect([
      ArchitectureSchema,
      v.pipe(
        v.any(),
        v.description(
          'The instance architecture. Instance types do not necessarily support both architectures. For a list of the architectures that are supported by the different instance types, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html">Instance Families and Types</a>.',
        ),
      ),
    ]),
  ),
  InstallUpdatesOnBoot: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Whether to install operating system and package updates when the instance boots. The default value is <code>true</code>. To control when updates are installed, set this value to <code>false</code>. You must then update your instances manually by using <a>CreateDeployment</a> to run the <code>update_dependencies</code> stack command or by manually running <code>yum</code> (Amazon Linux) or <code>apt-get</code> (Ubuntu) on the instances. </p> <note> <p>We strongly recommend using the default value of <code>true</code>, to ensure that your instances have the latest security updates.</p> </note>',
        ),
      ),
    ]),
  ),
  EbsOptimized: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('This property cannot be updated.')),
    ]),
  ),
  AgentVersion: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The default AWS OpsWorks Stacks agent version. You have the following options:</p> <ul> <li> <p> <code>INHERIT</code> - Use the stack's default agent version setting.</p> </li> <li> <p> <i>version_number</i> - Use the specified agent version. This value overrides the stack's default setting. To update the agent version, you must edit the instance configuration and specify a new version. AWS OpsWorks Stacks then automatically installs that version on the instance.</p> </li> </ul> <p>The default setting is <code>INHERIT</code>. To specify an agent version, you must use the complete version number, not the abbreviated number shown on the console. For a list of available agent version numbers, call <a>DescribeAgentVersions</a>.</p> <p>AgentVersion cannot be set to Chef 12.2.</p>",
        ),
      ),
    ]),
  ),
})

export type UpdateInstanceRequest = v.InferOutput<typeof UpdateInstanceRequestSchema>

export const UpdateLayerRequestSchema = v.object({
  LayerId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The layer ID.'))]),
  Name: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The layer name, which is used by the console.')),
    ]),
  ),
  Shortname: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>For custom layers only, use this parameter to specify the layer\'s short name, which is used internally by AWS OpsWorks Stacks and by Chef. The short name is also used as the name for the directory where your app files are installed. It can have a maximum of 200 characters and must be in the following format: /\\A[a-z0-9\\-\\_\\.]+\\Z/.</p> <p>The built-in layers\' short names are defined by AWS OpsWorks Stacks. For more information, see the <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/layers.html">Layer Reference</a> </p>',
        ),
      ),
    ]),
  ),
  Attributes: v.optional(
    v.intersect([
      LayerAttributesSchema,
      v.pipe(
        v.any(),
        v.description(
          'One or more user-defined key/value pairs to be added to the stack attributes.',
        ),
      ),
    ]),
  ),
  CloudWatchLogsConfiguration: v.optional(
    v.intersect([
      CloudWatchLogsConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies CloudWatch Logs configuration options for the layer. For more information, see <a>CloudWatchLogsLogStream</a>.',
        ),
      ),
    ]),
  ),
  CustomInstanceProfileArn: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of an IAM profile to be used for all of the layer\'s EC2 instances. For more information about IAM ARNs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">Using Identifiers</a>.',
        ),
      ),
    ]),
  ),
  CustomJson: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A JSON-formatted string containing custom stack configuration and deployment attributes to be installed on the layer\'s instances. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingcookbook-json-override.html"> Using Custom JSON</a>. ',
        ),
      ),
    ]),
  ),
  CustomSecurityGroupIds: v.optional(
    v.intersect([
      StringsSchema,
      v.pipe(v.any(), v.description("An array containing the layer's custom security group IDs.")),
    ]),
  ),
  Packages: v.optional(
    v.intersect([
      StringsSchema,
      v.pipe(
        v.any(),
        v.description(
          "An array of <code>Package</code> objects that describe the layer's packages.",
        ),
      ),
    ]),
  ),
  VolumeConfigurations: v.optional(
    v.intersect([
      VolumeConfigurationsSchema,
      v.pipe(
        v.any(),
        v.description(
          "A <code>VolumeConfigurations</code> object that describes the layer's Amazon EBS volumes.",
        ),
      ),
    ]),
  ),
  EnableAutoHealing: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('Whether to disable auto healing for the layer.')),
    ]),
  ),
  AutoAssignElasticIps: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Whether to automatically assign an <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/elastic-ip-addresses-eip.html">Elastic IP address</a> to the layer\'s instances. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinglayers-basics-edit.html">How to Edit a Layer</a>.',
        ),
      ),
    ]),
  ),
  AutoAssignPublicIps: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'For stacks that are running in a VPC, whether to automatically assign a public IP address to the layer\'s instances. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinglayers-basics-edit.html">How to Edit a Layer</a>.',
        ),
      ),
    ]),
  ),
  CustomRecipes: v.optional(
    v.intersect([
      RecipesSchema,
      v.pipe(
        v.any(),
        v.description(
          "A <code>LayerCustomRecipes</code> object that specifies the layer's custom recipes.",
        ),
      ),
    ]),
  ),
  InstallUpdatesOnBoot: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Whether to install operating system and package updates when the instance boots. The default value is <code>true</code>. To control when updates are installed, set this value to <code>false</code>. You must then update your instances manually by using <a>CreateDeployment</a> to run the <code>update_dependencies</code> stack command or manually running <code>yum</code> (Amazon Linux) or <code>apt-get</code> (Ubuntu) on the instances. </p> <note> <p>We strongly recommend using the default value of <code>true</code>, to ensure that your instances have the latest security updates.</p> </note>',
        ),
      ),
    ]),
  ),
  UseEbsOptimizedInstances: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('Whether to use Amazon EBS-optimized instances.')),
    ]),
  ),
  LifecycleEventConfiguration: v.optional(
    v.intersect([LifecycleEventConfigurationSchema, v.pipe(v.any(), v.description('<p/>'))]),
  ),
})

export type UpdateLayerRequest = v.InferOutput<typeof UpdateLayerRequestSchema>

export const UpdateMyUserProfileRequestSchema = v.partial(
  v.object({
    SshPublicKey: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description("The user's SSH public key.")),
    ]),
  }),
)

export type UpdateMyUserProfileRequest = v.InferOutput<typeof UpdateMyUserProfileRequestSchema>

export const UpdateRdsDbInstanceRequestSchema = v.object({
  RdsDbInstanceArn: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description("The Amazon RDS instance's ARN.")),
  ]),
  DbUser: v.optional(
    v.intersect([StringSchema, v.pipe(v.any(), v.description('The master user name.'))]),
  ),
  DbPassword: v.optional(
    v.intersect([StringSchema, v.pipe(v.any(), v.description('The database password.'))]),
  ),
})

export type UpdateRdsDbInstanceRequest = v.InferOutput<typeof UpdateRdsDbInstanceRequestSchema>

export const UpdateStackRequestSchema = v.object({
  StackId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The stack ID.'))]),
  Name: v.optional(
    v.intersect([StringSchema, v.pipe(v.any(), v.description("The stack's new name."))]),
  ),
  Attributes: v.optional(
    v.intersect([
      StackAttributesSchema,
      v.pipe(
        v.any(),
        v.description(
          'One or more user-defined key-value pairs to be added to the stack attributes.',
        ),
      ),
    ]),
  ),
  ServiceRoleArn: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description("Do not use this parameter. You cannot update a stack's service role."),
      ),
    ]),
  ),
  DefaultInstanceProfileArn: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of an IAM profile that is the default profile for all of the stack\'s EC2 instances. For more information about IAM ARNs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">Using Identifiers</a>.',
        ),
      ),
    ]),
  ),
  DefaultOs: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The stack\'s operating system, which must be set to one of the following:</p> <ul> <li> <p>A supported Linux operating system: An Amazon Linux version, such as <code>Amazon Linux 2018.03</code>, <code>Amazon Linux 2017.09</code>, <code>Amazon Linux 2017.03</code>, <code>Amazon Linux 2016.09</code>, <code>Amazon Linux 2016.03</code>, <code>Amazon Linux 2015.09</code>, or <code>Amazon Linux 2015.03</code>.</p> </li> <li> <p>A supported Ubuntu operating system, such as <code>Ubuntu 16.04 LTS</code>, <code>Ubuntu 14.04 LTS</code>, or <code>Ubuntu 12.04 LTS</code>.</p> </li> <li> <p> <code>CentOS Linux 7</code> </p> </li> <li> <p> <code>Red Hat Enterprise Linux 7</code> </p> </li> <li> <p>A supported Windows operating system, such as <code>Microsoft Windows Server 2012 R2 Base</code>, <code>Microsoft Windows Server 2012 R2 with SQL Server Express</code>, <code>Microsoft Windows Server 2012 R2 with SQL Server Standard</code>, or <code>Microsoft Windows Server 2012 R2 with SQL Server Web</code>.</p> </li> <li> <p>A custom AMI: <code>Custom</code>. You specify the custom AMI you want to use when you create instances. For more information about how to use custom AMIs with OpsWorks, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-custom-ami.html">Using Custom AMIs</a>.</p> </li> </ul> <p>The default option is the stack\'s current operating system. For more information about supported operating systems, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-os.html">AWS OpsWorks Stacks Operating Systems</a>.</p>',
        ),
      ),
    ]),
  ),
  HostnameTheme: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The stack's new host name theme, with spaces replaced by underscores. The theme is used to generate host names for the stack's instances. By default, <code>HostnameTheme</code> is set to <code>Layer_Dependent</code>, which creates host names by appending integers to the layer's short name. The other themes are:</p> <ul> <li> <p> <code>Baked_Goods</code> </p> </li> <li> <p> <code>Clouds</code> </p> </li> <li> <p> <code>Europe_Cities</code> </p> </li> <li> <p> <code>Fruits</code> </p> </li> <li> <p> <code>Greek_Deities_and_Titans</code> </p> </li> <li> <p> <code>Legendary_creatures_from_Japan</code> </p> </li> <li> <p> <code>Planets_and_Moons</code> </p> </li> <li> <p> <code>Roman_Deities</code> </p> </li> <li> <p> <code>Scottish_Islands</code> </p> </li> <li> <p> <code>US_Cities</code> </p> </li> <li> <p> <code>Wild_Cats</code> </p> </li> </ul> <p>To obtain a generated host name, call <code>GetHostNameSuggestion</code>, which returns a host name based on the current theme.</p>",
        ),
      ),
    ]),
  ),
  DefaultAvailabilityZone: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The stack\'s default Availability Zone, which must be in the stack\'s region. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html">Regions and Endpoints</a>. If you also specify a value for <code>DefaultSubnetId</code>, the subnet must be in the same zone. For more information, see <a>CreateStack</a>. ',
        ),
      ),
    ]),
  ),
  DefaultSubnetId: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "The stack's default VPC subnet ID. This parameter is required if you specify a value for the <code>VpcId</code> parameter. All instances are launched into this subnet unless you specify otherwise when you create the instance. If you also specify a value for <code>DefaultAvailabilityZone</code>, the subnet must be in that zone. For information on default values and when this parameter is required, see the <code>VpcId</code> parameter description. ",
        ),
      ),
    ]),
  ),
  CustomJson: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A string that contains user-defined, custom JSON. It can be used to override the corresponding default stack configuration JSON values or to pass data to recipes. The string should be in the following format:</p> <p> <code>"{\\"key1\\": \\"value1\\", \\"key2\\": \\"value2\\",...}"</code> </p> <p>For more information about custom JSON, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingstacks-json.html">Use Custom JSON to Modify the Stack Configuration Attributes</a>.</p>',
        ),
      ),
    ]),
  ),
  ConfigurationManager: v.optional(
    v.intersect([
      StackConfigurationManagerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The configuration manager. When you update a stack, we recommend that you use the configuration manager to specify the Chef version: 12, 11.10, or 11.4 for Linux stacks, or 12.2 for Windows stacks. The default value for Linux stacks is currently 12.',
        ),
      ),
    ]),
  ),
  ChefConfiguration: v.optional(
    v.intersect([
      ChefConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'A <code>ChefConfiguration</code> object that specifies whether to enable Berkshelf and the Berkshelf version on Chef 11.10 stacks. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingstacks-creating.html">Create a New Stack</a>.',
        ),
      ),
    ]),
  ),
  UseCustomCookbooks: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('Whether the stack uses custom cookbooks.')),
    ]),
  ),
  CustomCookbooksSource: v.optional(
    v.intersect([
      SourceSchema,
      v.pipe(
        v.any(),
        v.description(
          'Contains the information required to retrieve an app or cookbook from a repository. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingapps-creating.html">Adding Apps</a> or <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingcookbook.html">Cookbooks and Recipes</a>.',
        ),
      ),
    ]),
  ),
  DefaultSshKeyName: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A default Amazon EC2 key-pair name. The default value is <code>none</code>. If you specify a key-pair name, AWS OpsWorks Stacks installs the public key on the instance and you can use the private key with an SSH client to log in to the instance. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-ssh.html"> Using SSH to Communicate with an Instance</a> and <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/security-ssh-access.html"> Managing SSH Access</a>. You can override this setting by specifying a different key pair, or no key pair, when you <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-add.html"> create an instance</a>. ',
        ),
      ),
    ]),
  ),
  DefaultRootDeviceType: v.optional(
    v.intersect([
      RootDeviceTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The default root device type. This value is used by default for all instances in the stack, but you can override it when you create an instance. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ComponentsAMIs.html#storage-for-the-root-device">Storage for the Root Device</a>.',
        ),
      ),
    ]),
  ),
  UseOpsworksSecurityGroups: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Whether to associate the AWS OpsWorks Stacks built-in security groups with the stack\'s layers.</p> <p>AWS OpsWorks Stacks provides a standard set of built-in security groups, one for each layer, which are associated with layers by default. <code>UseOpsworksSecurityGroups</code> allows you to provide your own custom security groups instead of using the built-in groups. <code>UseOpsworksSecurityGroups</code> has the following settings: </p> <ul> <li> <p>True - AWS OpsWorks Stacks automatically associates the appropriate built-in security group with each layer (default setting). You can associate additional security groups with a layer after you create it, but you cannot delete the built-in security group.</p> </li> <li> <p>False - AWS OpsWorks Stacks does not associate built-in security groups with layers. You must create appropriate EC2 security groups and associate a security group with each layer that you create. However, you can still manually associate a built-in security group with a layer on. Custom security groups are required only for those layers that need custom settings.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingstacks-creating.html">Create a New Stack</a>.</p>',
        ),
      ),
    ]),
  ),
  AgentVersion: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The default AWS OpsWorks Stacks agent version. You have the following options:</p> <ul> <li> <p>Auto-update - Set this parameter to <code>LATEST</code>. AWS OpsWorks Stacks automatically installs new agent versions on the stack's instances as soon as they are available.</p> </li> <li> <p>Fixed version - Set this parameter to your preferred agent version. To update the agent version, you must edit the stack configuration and specify a new version. AWS OpsWorks Stacks then automatically installs that version on the stack's instances.</p> </li> </ul> <p>The default setting is <code>LATEST</code>. To specify an agent version, you must use the complete version number, not the abbreviated number shown on the console. For a list of available agent version numbers, call <a>DescribeAgentVersions</a>. AgentVersion cannot be set to Chef 12.2.</p> <note> <p>You can also specify an agent version when you create or update an instance, which overrides the stack's default setting.</p> </note>",
        ),
      ),
    ]),
  ),
})

export type UpdateStackRequest = v.InferOutput<typeof UpdateStackRequestSchema>

export const UpdateUserProfileRequestSchema = v.object({
  IamUserArn: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description("The user IAM ARN. This can also be a federated user's ARN.")),
  ]),
  SshUsername: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "The user's SSH user name. The allowable characters are [a-z], [A-Z], [0-9], '-', and '_'. If the specified name includes other punctuation marks, AWS OpsWorks Stacks removes them. For example, <code>my.name</code> will be changed to <code>myname</code>. If you do not specify an SSH user name, AWS OpsWorks Stacks generates one from the IAM user name. ",
        ),
      ),
    ]),
  ),
  SshPublicKey: v.optional(
    v.intersect([StringSchema, v.pipe(v.any(), v.description("The user's new SSH public key."))]),
  ),
  AllowSelfManagement: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Whether users can specify their own SSH public key through the My Settings page. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/security-settingsshkey.html">Managing User Permissions</a>.',
        ),
      ),
    ]),
  ),
})

export type UpdateUserProfileRequest = v.InferOutput<typeof UpdateUserProfileRequestSchema>

export const UpdateVolumeRequestSchema = v.object({
  VolumeId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The volume ID.'))]),
  Name: v.optional(v.intersect([StringSchema, v.pipe(v.any(), v.description('The new name.'))])),
  MountPoint: v.optional(
    v.intersect([StringSchema, v.pipe(v.any(), v.description('The new mount point.'))]),
  ),
})

export type UpdateVolumeRequest = v.InferOutput<typeof UpdateVolumeRequestSchema>

export const AppAttributesKeysSchema = v.picklist([
  'DocumentRoot',
  'RailsEnv',
  'AutoBundleOnDeploy',
  'AwsFlowRubySettings',
])

export type AppAttributesKeys = v.InferOutput<typeof AppAttributesKeysSchema>

export const HourSchema = v.string()

export type Hour = v.InferOutput<typeof HourSchema>

export const LayerAttributesKeysSchema = v.picklist([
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

export type LayerAttributesKeys = v.InferOutput<typeof LayerAttributesKeysSchema>

export const StackAttributesKeysSchema = v.literal('Color')

export type StackAttributesKeys = v.InferOutput<typeof StackAttributesKeysSchema>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetOpsWorks20130218AssignInstanceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.AssignInstance'),
  }),
  json: AssignInstanceRequestSchema,
})

export const postXAmzTargetOpsWorks20130218AssignVolumeHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.AssignVolume'),
  }),
  json: AssignVolumeRequestSchema,
})

export const postXAmzTargetOpsWorks20130218AssociateElasticIpHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.AssociateElasticIp'),
  }),
  json: AssociateElasticIpRequestSchema,
})

export const postXAmzTargetOpsWorks20130218AttachElasticLoadBalancerHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.AttachElasticLoadBalancer'),
  }),
  json: AttachElasticLoadBalancerRequestSchema,
})

export const postXAmzTargetOpsWorks20130218CloneStackHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.CloneStack'),
  }),
  json: CloneStackRequestSchema,
  response: CloneStackResultSchema,
})

export const postXAmzTargetOpsWorks20130218CreateAppHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.CreateApp'),
  }),
  json: CreateAppRequestSchema,
  response: CreateAppResultSchema,
})

export const postXAmzTargetOpsWorks20130218CreateDeploymentHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.CreateDeployment'),
  }),
  json: CreateDeploymentRequestSchema,
  response: CreateDeploymentResultSchema,
})

export const postXAmzTargetOpsWorks20130218CreateInstanceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.CreateInstance'),
  }),
  json: CreateInstanceRequestSchema,
  response: CreateInstanceResultSchema,
})

export const postXAmzTargetOpsWorks20130218CreateLayerHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.CreateLayer'),
  }),
  json: CreateLayerRequestSchema,
  response: CreateLayerResultSchema,
})

export const postXAmzTargetOpsWorks20130218CreateStackHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.CreateStack'),
  }),
  json: CreateStackRequestSchema,
  response: CreateStackResultSchema,
})

export const postXAmzTargetOpsWorks20130218CreateUserProfileHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.CreateUserProfile'),
  }),
  json: CreateUserProfileRequestSchema,
  response: CreateUserProfileResultSchema,
})

export const postXAmzTargetOpsWorks20130218DeleteAppHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.DeleteApp'),
  }),
  json: DeleteAppRequestSchema,
})

export const postXAmzTargetOpsWorks20130218DeleteInstanceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.DeleteInstance'),
  }),
  json: DeleteInstanceRequestSchema,
})

export const postXAmzTargetOpsWorks20130218DeleteLayerHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.DeleteLayer'),
  }),
  json: DeleteLayerRequestSchema,
})

export const postXAmzTargetOpsWorks20130218DeleteStackHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.DeleteStack'),
  }),
  json: DeleteStackRequestSchema,
})

export const postXAmzTargetOpsWorks20130218DeleteUserProfileHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.DeleteUserProfile'),
  }),
  json: DeleteUserProfileRequestSchema,
})

export const postXAmzTargetOpsWorks20130218DeregisterEcsClusterHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.DeregisterEcsCluster'),
  }),
  json: DeregisterEcsClusterRequestSchema,
})

export const postXAmzTargetOpsWorks20130218DeregisterElasticIpHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.DeregisterElasticIp'),
  }),
  json: DeregisterElasticIpRequestSchema,
})

export const postXAmzTargetOpsWorks20130218DeregisterInstanceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.DeregisterInstance'),
  }),
  json: DeregisterInstanceRequestSchema,
})

export const postXAmzTargetOpsWorks20130218DeregisterRdsDbInstanceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.DeregisterRdsDbInstance'),
  }),
  json: DeregisterRdsDbInstanceRequestSchema,
})

export const postXAmzTargetOpsWorks20130218DeregisterVolumeHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.DeregisterVolume'),
  }),
  json: DeregisterVolumeRequestSchema,
})

export const postXAmzTargetOpsWorks20130218DescribeAgentVersionsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.DescribeAgentVersions'),
  }),
  json: DescribeAgentVersionsRequestSchema,
  response: DescribeAgentVersionsResultSchema,
})

export const postXAmzTargetOpsWorks20130218DescribeAppsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.DescribeApps'),
  }),
  json: DescribeAppsRequestSchema,
  response: DescribeAppsResultSchema,
})

export const postXAmzTargetOpsWorks20130218DescribeCommandsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.DescribeCommands'),
  }),
  json: DescribeCommandsRequestSchema,
  response: DescribeCommandsResultSchema,
})

export const postXAmzTargetOpsWorks20130218DescribeDeploymentsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.DescribeDeployments'),
  }),
  json: DescribeDeploymentsRequestSchema,
  response: DescribeDeploymentsResultSchema,
})

export const postXAmzTargetOpsWorks20130218DescribeEcsClustersHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.DescribeEcsClusters'),
  }),
  json: DescribeEcsClustersRequestSchema,
  response: DescribeEcsClustersResultSchema,
})

export const postXAmzTargetOpsWorks20130218DescribeElasticIpsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.DescribeElasticIps'),
  }),
  json: DescribeElasticIpsRequestSchema,
  response: DescribeElasticIpsResultSchema,
})

export const postXAmzTargetOpsWorks20130218DescribeElasticLoadBalancersHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.DescribeElasticLoadBalancers'),
  }),
  json: DescribeElasticLoadBalancersRequestSchema,
  response: DescribeElasticLoadBalancersResultSchema,
})

export const postXAmzTargetOpsWorks20130218DescribeInstancesHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.DescribeInstances'),
  }),
  json: DescribeInstancesRequestSchema,
  response: DescribeInstancesResultSchema,
})

export const postXAmzTargetOpsWorks20130218DescribeLayersHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.DescribeLayers'),
  }),
  json: DescribeLayersRequestSchema,
  response: DescribeLayersResultSchema,
})

export const postXAmzTargetOpsWorks20130218DescribeLoadBasedAutoScalingHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.DescribeLoadBasedAutoScaling'),
  }),
  json: DescribeLoadBasedAutoScalingRequestSchema,
  response: DescribeLoadBasedAutoScalingResultSchema,
})

export const postXAmzTargetOpsWorks20130218DescribeMyUserProfileHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.DescribeMyUserProfile'),
  }),
  response: DescribeMyUserProfileResultSchema,
})

export const postXAmzTargetOpsWorks20130218DescribeOperatingSystemsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.DescribeOperatingSystems'),
  }),
  response: DescribeOperatingSystemsResponseSchema,
})

export const postXAmzTargetOpsWorks20130218DescribePermissionsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.DescribePermissions'),
  }),
  json: DescribePermissionsRequestSchema,
  response: DescribePermissionsResultSchema,
})

export const postXAmzTargetOpsWorks20130218DescribeRaidArraysHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.DescribeRaidArrays'),
  }),
  json: DescribeRaidArraysRequestSchema,
  response: DescribeRaidArraysResultSchema,
})

export const postXAmzTargetOpsWorks20130218DescribeRdsDbInstancesHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.DescribeRdsDbInstances'),
  }),
  json: DescribeRdsDbInstancesRequestSchema,
  response: DescribeRdsDbInstancesResultSchema,
})

export const postXAmzTargetOpsWorks20130218DescribeServiceErrorsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.DescribeServiceErrors'),
  }),
  json: DescribeServiceErrorsRequestSchema,
  response: DescribeServiceErrorsResultSchema,
})

export const postXAmzTargetOpsWorks20130218DescribeStackProvisioningParametersHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('OpsWorks_20130218.DescribeStackProvisioningParameters'),
    }),
    json: DescribeStackProvisioningParametersRequestSchema,
    response: DescribeStackProvisioningParametersResultSchema,
  })

export const postXAmzTargetOpsWorks20130218DescribeStackSummaryHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.DescribeStackSummary'),
  }),
  json: DescribeStackSummaryRequestSchema,
  response: DescribeStackSummaryResultSchema,
})

export const postXAmzTargetOpsWorks20130218DescribeStacksHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.DescribeStacks'),
  }),
  json: DescribeStacksRequestSchema,
  response: DescribeStacksResultSchema,
})

export const postXAmzTargetOpsWorks20130218DescribeTimeBasedAutoScalingHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.DescribeTimeBasedAutoScaling'),
  }),
  json: DescribeTimeBasedAutoScalingRequestSchema,
  response: DescribeTimeBasedAutoScalingResultSchema,
})

export const postXAmzTargetOpsWorks20130218DescribeUserProfilesHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.DescribeUserProfiles'),
  }),
  json: DescribeUserProfilesRequestSchema,
  response: DescribeUserProfilesResultSchema,
})

export const postXAmzTargetOpsWorks20130218DescribeVolumesHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.DescribeVolumes'),
  }),
  json: DescribeVolumesRequestSchema,
  response: DescribeVolumesResultSchema,
})

export const postXAmzTargetOpsWorks20130218DetachElasticLoadBalancerHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.DetachElasticLoadBalancer'),
  }),
  json: DetachElasticLoadBalancerRequestSchema,
})

export const postXAmzTargetOpsWorks20130218DisassociateElasticIpHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.DisassociateElasticIp'),
  }),
  json: DisassociateElasticIpRequestSchema,
})

export const postXAmzTargetOpsWorks20130218GetHostnameSuggestionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.GetHostnameSuggestion'),
  }),
  json: GetHostnameSuggestionRequestSchema,
  response: GetHostnameSuggestionResultSchema,
})

export const postXAmzTargetOpsWorks20130218GrantAccessHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.GrantAccess'),
  }),
  json: GrantAccessRequestSchema,
  response: GrantAccessResultSchema,
})

export const postXAmzTargetOpsWorks20130218ListTagsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.ListTags'),
  }),
  json: ListTagsRequestSchema,
  response: ListTagsResultSchema,
})

export const postXAmzTargetOpsWorks20130218RebootInstanceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.RebootInstance'),
  }),
  json: RebootInstanceRequestSchema,
})

export const postXAmzTargetOpsWorks20130218RegisterEcsClusterHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.RegisterEcsCluster'),
  }),
  json: RegisterEcsClusterRequestSchema,
  response: RegisterEcsClusterResultSchema,
})

export const postXAmzTargetOpsWorks20130218RegisterElasticIpHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.RegisterElasticIp'),
  }),
  json: RegisterElasticIpRequestSchema,
  response: RegisterElasticIpResultSchema,
})

export const postXAmzTargetOpsWorks20130218RegisterInstanceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.RegisterInstance'),
  }),
  json: RegisterInstanceRequestSchema,
  response: RegisterInstanceResultSchema,
})

export const postXAmzTargetOpsWorks20130218RegisterRdsDbInstanceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.RegisterRdsDbInstance'),
  }),
  json: RegisterRdsDbInstanceRequestSchema,
})

export const postXAmzTargetOpsWorks20130218RegisterVolumeHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.RegisterVolume'),
  }),
  json: RegisterVolumeRequestSchema,
  response: RegisterVolumeResultSchema,
})

export const postXAmzTargetOpsWorks20130218SetLoadBasedAutoScalingHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.SetLoadBasedAutoScaling'),
  }),
  json: SetLoadBasedAutoScalingRequestSchema,
})

export const postXAmzTargetOpsWorks20130218SetPermissionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.SetPermission'),
  }),
  json: SetPermissionRequestSchema,
})

export const postXAmzTargetOpsWorks20130218SetTimeBasedAutoScalingHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.SetTimeBasedAutoScaling'),
  }),
  json: SetTimeBasedAutoScalingRequestSchema,
})

export const postXAmzTargetOpsWorks20130218StartInstanceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.StartInstance'),
  }),
  json: StartInstanceRequestSchema,
})

export const postXAmzTargetOpsWorks20130218StartStackHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.StartStack'),
  }),
  json: StartStackRequestSchema,
})

export const postXAmzTargetOpsWorks20130218StopInstanceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.StopInstance'),
  }),
  json: StopInstanceRequestSchema,
})

export const postXAmzTargetOpsWorks20130218StopStackHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.StopStack'),
  }),
  json: StopStackRequestSchema,
})

export const postXAmzTargetOpsWorks20130218TagResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.TagResource'),
  }),
  json: TagResourceRequestSchema,
})

export const postXAmzTargetOpsWorks20130218UnassignInstanceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.UnassignInstance'),
  }),
  json: UnassignInstanceRequestSchema,
})

export const postXAmzTargetOpsWorks20130218UnassignVolumeHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.UnassignVolume'),
  }),
  json: UnassignVolumeRequestSchema,
})

export const postXAmzTargetOpsWorks20130218UntagResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.UntagResource'),
  }),
  json: UntagResourceRequestSchema,
})

export const postXAmzTargetOpsWorks20130218UpdateAppHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.UpdateApp'),
  }),
  json: UpdateAppRequestSchema,
})

export const postXAmzTargetOpsWorks20130218UpdateElasticIpHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.UpdateElasticIp'),
  }),
  json: UpdateElasticIpRequestSchema,
})

export const postXAmzTargetOpsWorks20130218UpdateInstanceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.UpdateInstance'),
  }),
  json: UpdateInstanceRequestSchema,
})

export const postXAmzTargetOpsWorks20130218UpdateLayerHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.UpdateLayer'),
  }),
  json: UpdateLayerRequestSchema,
})

export const postXAmzTargetOpsWorks20130218UpdateMyUserProfileHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.UpdateMyUserProfile'),
  }),
  json: UpdateMyUserProfileRequestSchema,
})

export const postXAmzTargetOpsWorks20130218UpdateRdsDbInstanceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.UpdateRdsDbInstance'),
  }),
  json: UpdateRdsDbInstanceRequestSchema,
})

export const postXAmzTargetOpsWorks20130218UpdateStackHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.UpdateStack'),
  }),
  json: UpdateStackRequestSchema,
})

export const postXAmzTargetOpsWorks20130218UpdateUserProfileHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.UpdateUserProfile'),
  }),
  json: UpdateUserProfileRequestSchema,
})

export const postXAmzTargetOpsWorks20130218UpdateVolumeHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorks_20130218.UpdateVolume'),
  }),
  json: UpdateVolumeRequestSchema,
})
