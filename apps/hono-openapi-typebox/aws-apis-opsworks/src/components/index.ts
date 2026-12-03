import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const StringsSchema = Type.Array(StringSchema, { ref: 'Strings' })

export type Strings = Static<typeof StringsSchema>

export const AssignInstanceRequestSchema = Type.Object(
  {
    InstanceId: Type.Intersect([StringSchema, Type.Any({ description: 'The instance ID.' })]),
    LayerIds: Type.Intersect([
      StringsSchema,
      Type.Any({
        description:
          'The layer ID, which must correspond to a custom layer. You cannot assign a registered instance to a built-in layer.',
      }),
    ]),
  },
  { ref: 'AssignInstanceRequest' },
)

export type AssignInstanceRequest = Static<typeof AssignInstanceRequestSchema>

export const ValidationExceptionSchema = Type.Any({ ref: 'ValidationException' })

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const AssignVolumeRequestSchema = Type.Object(
  {
    VolumeId: Type.Intersect([StringSchema, Type.Any({ description: 'The volume ID.' })]),
    InstanceId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The instance ID.' })]),
    ),
  },
  { ref: 'AssignVolumeRequest' },
)

export type AssignVolumeRequest = Static<typeof AssignVolumeRequestSchema>

export const AssociateElasticIpRequestSchema = Type.Object(
  {
    ElasticIp: Type.Intersect([StringSchema, Type.Any({ description: 'The Elastic IP address.' })]),
    InstanceId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The instance ID.' })]),
    ),
  },
  { ref: 'AssociateElasticIpRequest' },
)

export type AssociateElasticIpRequest = Static<typeof AssociateElasticIpRequestSchema>

export const AttachElasticLoadBalancerRequestSchema = Type.Object(
  {
    ElasticLoadBalancerName: Type.Intersect([
      StringSchema,
      Type.Any({ description: "The Elastic Load Balancing instance's name." }),
    ]),
    LayerId: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The ID of the layer to which the Elastic Load Balancing instance is to be attached.',
      }),
    ]),
  },
  { ref: 'AttachElasticLoadBalancerRequest' },
)

export type AttachElasticLoadBalancerRequest = Static<typeof AttachElasticLoadBalancerRequestSchema>

export const CloneStackResultSchema = Type.Object(
  {
    StackId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The cloned stack ID.' })]),
    ),
  },
  {
    ref: 'CloneStackResult',
    description: 'Contains the response to a <code>CloneStack</code> request.',
  },
)

export type CloneStackResult = Static<typeof CloneStackResultSchema>

export const StackAttributesSchema = Type.Record(Type.String(), StringSchema, {
  ref: 'StackAttributes',
})

export type StackAttributes = Static<typeof StackAttributesSchema>

export const StackConfigurationManagerSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name. This parameter must be set to "Chef".' }),
      ]),
    ),
    Version: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Chef version. This parameter must be set to 12, 11.10, or 11.4 for Linux stacks, and to 12.2 for Windows stacks. The default value for Linux stacks is 11.4.',
        }),
      ]),
    ),
  },
  { ref: 'StackConfigurationManager', description: 'Describes the configuration manager.' },
)

export type StackConfigurationManager = Static<typeof StackConfigurationManagerSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const ChefConfigurationSchema = Type.Object(
  {
    ManageBerkshelf: Type.Optional(
      Type.Intersect([BooleanSchema, Type.Any({ description: 'Whether to enable Berkshelf.' })]),
    ),
    BerkshelfVersion: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The Berkshelf version.' })]),
    ),
  },
  { ref: 'ChefConfiguration', description: 'Describes the Chef configuration.' },
)

export type ChefConfiguration = Static<typeof ChefConfigurationSchema>

export const SourceTypeSchema = Type.Union(
  [Type.Literal('git'), Type.Literal('svn'), Type.Literal('archive'), Type.Literal('s3')],
  { ref: 'SourceType' },
)

export type SourceType = Static<typeof SourceTypeSchema>

export const SourceSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([SourceTypeSchema, Type.Any({ description: 'The repository type.' })]),
    ),
    Url: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The source URL. The following is an example of an Amazon S3 source URL: <code>https://s3.amazonaws.com/opsworks-demo-bucket/opsworks_cookbook_demo.tar.gz</code>.',
        }),
      ]),
    ),
    Username: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>This parameter depends on the repository type.</p> <ul> <li> <p>For Amazon S3 bundles, set <code>Username</code> to the appropriate IAM access key ID.</p> </li> <li> <p>For HTTP bundles, Git repositories, and Subversion repositories, set <code>Username</code> to the user name.</p> </li> </ul>',
        }),
      ]),
    ),
    Password: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>When included in a request, the parameter depends on the repository type.</p> <ul> <li> <p>For Amazon S3 bundles, set <code>Password</code> to the appropriate IAM secret access key.</p> </li> <li> <p>For HTTP bundles and Subversion repositories, set <code>Password</code> to the password.</p> </li> </ul> <p>For more information on how to safely handle IAM credentials, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-access-keys-best-practices.html">https://docs.aws.amazon.com/general/latest/gr/aws-access-keys-best-practices.html</a>.</p> <p>In responses, AWS OpsWorks Stacks returns <code>*****FILTERED*****</code> instead of the actual value.</p>',
        }),
      ]),
    ),
    SshKey: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>In requests, the repository's SSH key.</p> <p>In responses, AWS OpsWorks Stacks returns <code>*****FILTERED*****</code> instead of the actual value.</p>",
        }),
      ]),
    ),
    Revision: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The application's version. AWS OpsWorks Stacks enables you to easily deploy new versions of an application. One of the simplest approaches is to have branches or revisions in your repository that represent different versions that can potentially be deployed.",
        }),
      ]),
    ),
  },
  {
    ref: 'Source',
    description:
      'Contains the information required to retrieve an app or cookbook from a repository. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingapps-creating.html">Creating Apps</a> or <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingcookbook.html">Custom Recipes and Cookbooks</a>.',
  },
)

export type Source = Static<typeof SourceSchema>

export const RootDeviceTypeSchema = Type.Union(
  [Type.Literal('ebs'), Type.Literal('instance-store')],
  { ref: 'RootDeviceType' },
)

export type RootDeviceType = Static<typeof RootDeviceTypeSchema>

export const CloneStackRequestSchema = Type.Object(
  {
    SourceStackId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The source stack ID.' }),
    ]),
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The cloned stack name.' })]),
    ),
    Region: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The cloned stack AWS region, such as "ap-northeast-2". For more information about AWS regions, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html">Regions and Endpoints</a>.',
        }),
      ]),
    ),
    VpcId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The ID of the VPC that the cloned stack is to be launched into. It must be in the specified region. All instances are launched into this VPC, and you cannot change the ID later.</p> <ul> <li> <p>If your account supports EC2 Classic, the default value is no VPC.</p> </li> <li> <p>If your account does not support EC2 Classic, the default value is the default VPC for the specified region.</p> </li> </ul> <p>If the VPC ID corresponds to a default VPC and you have specified either the <code>DefaultAvailabilityZone</code> or the <code>DefaultSubnetId</code> parameter only, AWS OpsWorks Stacks infers the value of the other parameter. If you specify neither parameter, AWS OpsWorks Stacks sets these parameters to the first valid Availability Zone for the specified region and the corresponding default VPC subnet ID, respectively. </p> <p>If you specify a nondefault VPC ID, note the following:</p> <ul> <li> <p>It must belong to a VPC in your account that is in the specified region.</p> </li> <li> <p>You must specify a value for <code>DefaultSubnetId</code>.</p> </li> </ul> <p>For more information about how to use AWS OpsWorks Stacks with a VPC, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingstacks-vpc.html">Running a Stack in a VPC</a>. For more information about default VPC and EC2 Classic, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-supported-platforms.html">Supported Platforms</a>. </p>',
        }),
      ]),
    ),
    Attributes: Type.Optional(
      Type.Intersect([
        StackAttributesSchema,
        Type.Any({
          description:
            'A list of stack attributes and values as key/value pairs to be added to the cloned stack.',
        }),
      ]),
    ),
    ServiceRoleArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The stack AWS Identity and Access Management (IAM) role, which allows AWS OpsWorks Stacks to work with AWS resources on your behalf. You must set this parameter to the Amazon Resource Name (ARN) for an existing IAM role. If you create a stack by using the AWS OpsWorks Stacks console, it creates the role for you. You can obtain an existing stack\'s IAM ARN programmatically by calling <a>DescribePermissions</a>. For more information about IAM ARNs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">Using Identifiers</a>.</p> <note> <p>You must set this parameter to a valid service role ARN or the action will fail; there is no default value. You can specify the source stack\'s service role ARN, if you prefer, but you must do so explicitly.</p> </note>',
      }),
    ]),
    DefaultInstanceProfileArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of an IAM profile that is the default profile for all of the stack\'s EC2 instances. For more information about IAM ARNs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">Using Identifiers</a>.',
        }),
      ]),
    ),
    DefaultOs: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The stack\'s operating system, which must be set to one of the following.</p> <ul> <li> <p>A supported Linux operating system: An Amazon Linux version, such as <code>Amazon Linux 2018.03</code>, <code>Amazon Linux 2017.09</code>, <code>Amazon Linux 2017.03</code>, <code>Amazon Linux 2016.09</code>, <code>Amazon Linux 2016.03</code>, <code>Amazon Linux 2015.09</code>, or <code>Amazon Linux 2015.03</code>.</p> </li> <li> <p>A supported Ubuntu operating system, such as <code>Ubuntu 16.04 LTS</code>, <code>Ubuntu 14.04 LTS</code>, or <code>Ubuntu 12.04 LTS</code>.</p> </li> <li> <p> <code>CentOS Linux 7</code> </p> </li> <li> <p> <code>Red Hat Enterprise Linux 7</code> </p> </li> <li> <p> <code>Microsoft Windows Server 2012 R2 Base</code>, <code>Microsoft Windows Server 2012 R2 with SQL Server Express</code>, <code>Microsoft Windows Server 2012 R2 with SQL Server Standard</code>, or <code>Microsoft Windows Server 2012 R2 with SQL Server Web</code>.</p> </li> <li> <p>A custom AMI: <code>Custom</code>. You specify the custom AMI you want to use when you create instances. For more information about how to use custom AMIs with OpsWorks, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-custom-ami.html">Using Custom AMIs</a>.</p> </li> </ul> <p>The default option is the parent stack\'s operating system. For more information about supported operating systems, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-os.html">AWS OpsWorks Stacks Operating Systems</a>.</p> <note> <p>You can specify a different Linux operating system for the cloned stack, but you cannot change from Linux to Windows or Windows to Linux.</p> </note>',
        }),
      ]),
    ),
    HostnameTheme: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The stack's host name theme, with spaces are replaced by underscores. The theme is used to generate host names for the stack's instances. By default, <code>HostnameTheme</code> is set to <code>Layer_Dependent</code>, which creates host names by appending integers to the layer's short name. The other themes are:</p> <ul> <li> <p> <code>Baked_Goods</code> </p> </li> <li> <p> <code>Clouds</code> </p> </li> <li> <p> <code>Europe_Cities</code> </p> </li> <li> <p> <code>Fruits</code> </p> </li> <li> <p> <code>Greek_Deities_and_Titans</code> </p> </li> <li> <p> <code>Legendary_creatures_from_Japan</code> </p> </li> <li> <p> <code>Planets_and_Moons</code> </p> </li> <li> <p> <code>Roman_Deities</code> </p> </li> <li> <p> <code>Scottish_Islands</code> </p> </li> <li> <p> <code>US_Cities</code> </p> </li> <li> <p> <code>Wild_Cats</code> </p> </li> </ul> <p>To obtain a generated host name, call <code>GetHostNameSuggestion</code>, which returns a host name based on the current theme.</p>",
        }),
      ]),
    ),
    DefaultAvailabilityZone: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The cloned stack\'s default Availability Zone, which must be in the specified region. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html">Regions and Endpoints</a>. If you also specify a value for <code>DefaultSubnetId</code>, the subnet must be in the same zone. For more information, see the <code>VpcId</code> parameter description. ',
        }),
      ]),
    ),
    DefaultSubnetId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The stack's default VPC subnet ID. This parameter is required if you specify a value for the <code>VpcId</code> parameter. All instances are launched into this subnet unless you specify otherwise when you create the instance. If you also specify a value for <code>DefaultAvailabilityZone</code>, the subnet must be in that zone. For information on default values and when this parameter is required, see the <code>VpcId</code> parameter description. ",
        }),
      ]),
    ),
    CustomJson: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>A string that contains user-defined, custom JSON. It is used to override the corresponding default stack configuration JSON values. The string should be in the following format:</p> <p> <code>"{\\"key1\\": \\"value1\\", \\"key2\\": \\"value2\\",...}"</code> </p> <p>For more information about custom JSON, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingstacks-json.html">Use Custom JSON to Modify the Stack Configuration Attributes</a> </p>',
        }),
      ]),
    ),
    ConfigurationManager: Type.Optional(
      Type.Intersect([
        StackConfigurationManagerSchema,
        Type.Any({
          description:
            'The configuration manager. When you clone a stack we recommend that you use the configuration manager to specify the Chef version: 12, 11.10, or 11.4 for Linux stacks, or 12.2 for Windows stacks. The default value for Linux stacks is currently 12.',
        }),
      ]),
    ),
    ChefConfiguration: Type.Optional(
      Type.Intersect([
        ChefConfigurationSchema,
        Type.Any({
          description:
            'A <code>ChefConfiguration</code> object that specifies whether to enable Berkshelf and the Berkshelf version on Chef 11.10 stacks. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingstacks-creating.html">Create a New Stack</a>.',
        }),
      ]),
    ),
    UseCustomCookbooks: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether to use custom cookbooks.' }),
      ]),
    ),
    UseOpsworksSecurityGroups: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Whether to associate the AWS OpsWorks Stacks built-in security groups with the stack\'s layers.</p> <p>AWS OpsWorks Stacks provides a standard set of built-in security groups, one for each layer, which are associated with layers by default. With <code>UseOpsworksSecurityGroups</code> you can instead provide your own custom security groups. <code>UseOpsworksSecurityGroups</code> has the following settings: </p> <ul> <li> <p>True - AWS OpsWorks Stacks automatically associates the appropriate built-in security group with each layer (default setting). You can associate additional security groups with a layer after you create it but you cannot delete the built-in security group.</p> </li> <li> <p>False - AWS OpsWorks Stacks does not associate built-in security groups with layers. You must create appropriate Amazon Elastic Compute Cloud (Amazon EC2) security groups and associate a security group with each layer that you create. However, you can still manually associate a built-in security group with a layer on creation; custom security groups are required only for those layers that need custom settings.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingstacks-creating.html">Create a New Stack</a>.</p>',
        }),
      ]),
    ),
    CustomCookbooksSource: Type.Optional(
      Type.Intersect([
        SourceSchema,
        Type.Any({
          description:
            'Contains the information required to retrieve an app or cookbook from a repository. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingapps-creating.html">Adding Apps</a> or <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingcookbook.html">Cookbooks and Recipes</a>.',
        }),
      ]),
    ),
    DefaultSshKeyName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A default Amazon EC2 key pair name. The default value is none. If you specify a key pair name, AWS OpsWorks installs the public key on the instance and you can use the private key with an SSH client to log in to the instance. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-ssh.html"> Using SSH to Communicate with an Instance</a> and <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/security-ssh-access.html"> Managing SSH Access</a>. You can override this setting by specifying a different key pair, or no key pair, when you <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-add.html"> create an instance</a>. ',
        }),
      ]),
    ),
    ClonePermissions: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: "Whether to clone the source stack's permissions." }),
      ]),
    ),
    CloneAppIds: Type.Optional(
      Type.Intersect([
        StringsSchema,
        Type.Any({
          description: 'A list of source stack app IDs to be included in the cloned stack.',
        }),
      ]),
    ),
    DefaultRootDeviceType: Type.Optional(
      Type.Intersect([
        RootDeviceTypeSchema,
        Type.Any({
          description:
            'The default root device type. This value is used by default for all instances in the cloned stack, but you can override it when you create an instance. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ComponentsAMIs.html#storage-for-the-root-device">Storage for the Root Device</a>.',
        }),
      ]),
    ),
    AgentVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The default AWS OpsWorks Stacks agent version. You have the following options:</p> <ul> <li> <p>Auto-update - Set this parameter to <code>LATEST</code>. AWS OpsWorks Stacks automatically installs new agent versions on the stack's instances as soon as they are available.</p> </li> <li> <p>Fixed version - Set this parameter to your preferred agent version. To update the agent version, you must edit the stack configuration and specify a new version. AWS OpsWorks Stacks then automatically installs that version on the stack's instances.</p> </li> </ul> <p>The default setting is <code>LATEST</code>. To specify an agent version, you must use the complete version number, not the abbreviated number shown on the console. For a list of available agent version numbers, call <a>DescribeAgentVersions</a>. AgentVersion cannot be set to Chef 12.2.</p> <note> <p>You can also specify an agent version when you create or update an instance, which overrides the stack's default setting.</p> </note>",
        }),
      ]),
    ),
  },
  { ref: 'CloneStackRequest' },
)

export type CloneStackRequest = Static<typeof CloneStackRequestSchema>

export const CreateAppResultSchema = Type.Object(
  {
    AppId: Type.Optional(Type.Intersect([StringSchema, Type.Any({ description: 'The app ID.' })])),
  },
  {
    ref: 'CreateAppResult',
    description: 'Contains the response to a <code>CreateApp</code> request.',
  },
)

export type CreateAppResult = Static<typeof CreateAppResultSchema>

export const DataSourceSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The data source's type, <code>AutoSelectOpsworksMysqlInstance</code>, <code>OpsworksMysqlInstance</code>, <code>RdsDbInstance</code>, or <code>None</code>.",
        }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: "The data source's ARN." })]),
    ),
    DatabaseName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The database name.' })]),
    ),
  },
  { ref: 'DataSource', description: "Describes an app's data source." },
)

export type DataSource = Static<typeof DataSourceSchema>

export const DataSourcesSchema = Type.Array(DataSourceSchema, { ref: 'DataSources' })

export type DataSources = Static<typeof DataSourcesSchema>

export const AppTypeSchema = Type.Union(
  [
    Type.Literal('aws-flow-ruby'),
    Type.Literal('java'),
    Type.Literal('rails'),
    Type.Literal('php'),
    Type.Literal('nodejs'),
    Type.Literal('static'),
    Type.Literal('other'),
  ],
  { ref: 'AppType' },
)

export type AppType = Static<typeof AppTypeSchema>

export const SslConfigurationSchema = Type.Object(
  {
    Certificate: Type.Intersect([
      StringSchema,
      Type.Any({ description: "The contents of the certificate's domain.crt file." }),
    ]),
    PrivateKey: Type.Intersect([
      StringSchema,
      Type.Any({
        description: "The private key; the contents of the certificate's domain.kex file.",
      }),
    ]),
    Chain: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Optional. Can be used to specify an intermediate certificate authority key or client authentication.',
        }),
      ]),
    ),
  },
  { ref: 'SslConfiguration', description: "Describes an app's SSL configuration." },
)

export type SslConfiguration = Static<typeof SslConfigurationSchema>

export const AppAttributesSchema = Type.Record(Type.String(), StringSchema, {
  ref: 'AppAttributes',
})

export type AppAttributes = Static<typeof AppAttributesSchema>

export const EnvironmentVariableSchema = Type.Object(
  {
    Key: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "(Required) The environment variable's name, which can consist of up to 64 characters and must be specified. The name can contain upper- and lowercase letters, numbers, and underscores (_), but it must start with a letter or underscore.",
      }),
    ]),
    Value: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "(Optional) The environment variable's value, which can be left empty. If you specify a value, it can contain up to 256 characters, which must all be printable.",
      }),
    ]),
    Secure: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "(Optional) Whether the variable's value will be returned by the <a>DescribeApps</a> action. To conceal an environment variable's value, set <code>Secure</code> to <code>true</code>. <code>DescribeApps</code> then returns <code>*****FILTERED*****</code> instead of the actual value. The default value for <code>Secure</code> is <code>false</code>. ",
        }),
      ]),
    ),
  },
  { ref: 'EnvironmentVariable', description: "Represents an app's environment variable." },
)

export type EnvironmentVariable = Static<typeof EnvironmentVariableSchema>

export const EnvironmentVariablesSchema = Type.Array(EnvironmentVariableSchema, {
  ref: 'EnvironmentVariables',
})

export type EnvironmentVariables = Static<typeof EnvironmentVariablesSchema>

export const CreateAppRequestSchema = Type.Object(
  {
    StackId: Type.Intersect([StringSchema, Type.Any({ description: 'The stack ID.' })]),
    Shortname: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: "The app's short name." })]),
    ),
    Name: Type.Intersect([StringSchema, Type.Any({ description: 'The app name.' })]),
    Description: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'A description of the app.' })]),
    ),
    DataSources: Type.Optional(
      Type.Intersect([DataSourcesSchema, Type.Any({ description: "The app's data source." })]),
    ),
    Type: Type.Intersect([
      AppTypeSchema,
      Type.Any({
        description:
          "The app type. Each supported type is associated with a particular layer. For example, PHP applications are associated with a PHP layer. AWS OpsWorks Stacks deploys an application to those instances that are members of the corresponding layer. If your app isn't one of the standard types, or you prefer to implement your own Deploy recipes, specify <code>other</code>.",
      }),
    ]),
    AppSource: Type.Optional(
      Type.Intersect([
        SourceSchema,
        Type.Any({
          description: 'A <code>Source</code> object that specifies the app repository.',
        }),
      ]),
    ),
    Domains: Type.Optional(
      Type.Intersect([
        StringsSchema,
        Type.Any({
          description:
            "The app virtual host settings, with multiple domains separated by commas. For example: <code>'www.example.com, example.com'</code> ",
        }),
      ]),
    ),
    EnableSsl: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether to enable SSL for the app.' }),
      ]),
    ),
    SslConfiguration: Type.Optional(
      Type.Intersect([
        SslConfigurationSchema,
        Type.Any({
          description: 'An <code>SslConfiguration</code> object with the SSL configuration.',
        }),
      ]),
    ),
    Attributes: Type.Optional(
      Type.Intersect([
        AppAttributesSchema,
        Type.Any({
          description:
            'One or more user-defined key/value pairs to be added to the stack attributes.',
        }),
      ]),
    ),
    Environment: Type.Optional(
      Type.Intersect([
        EnvironmentVariablesSchema,
        Type.Any({
          description:
            '<p>An array of <code>EnvironmentVariable</code> objects that specify environment variables to be associated with the app. After you deploy the app, these variables are defined on the associated app server instance. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingapps-creating.html#workingapps-creating-environment"> Environment Variables</a>.</p> <p>There is no specific limit on the number of environment variables. However, the size of the associated data structure - which includes the variables\' names, values, and protected flag values - cannot exceed 20 KB. This limit should accommodate most if not all use cases. Exceeding it will cause an exception with the message, "Environment: is too large (maximum is 20KB)."</p> <note> <p>If you have specified one or more environment variables, you cannot modify the stack\'s Chef version.</p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'CreateAppRequest' },
)

export type CreateAppRequest = Static<typeof CreateAppRequestSchema>

export const CreateDeploymentResultSchema = Type.Object(
  {
    DeploymentId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The deployment ID, which can be used with other requests to identify the deployment.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateDeploymentResult',
    description: 'Contains the response to a <code>CreateDeployment</code> request.',
  },
)

export type CreateDeploymentResult = Static<typeof CreateDeploymentResultSchema>

export const DeploymentCommandNameSchema = Type.Union(
  [
    Type.Literal('install_dependencies'),
    Type.Literal('update_dependencies'),
    Type.Literal('update_custom_cookbooks'),
    Type.Literal('execute_recipes'),
    Type.Literal('configure'),
    Type.Literal('setup'),
    Type.Literal('deploy'),
    Type.Literal('rollback'),
    Type.Literal('start'),
    Type.Literal('stop'),
    Type.Literal('restart'),
    Type.Literal('undeploy'),
  ],
  { ref: 'DeploymentCommandName' },
)

export type DeploymentCommandName = Static<typeof DeploymentCommandNameSchema>

export const DeploymentCommandArgsSchema = Type.Record(Type.String(), StringsSchema, {
  ref: 'DeploymentCommandArgs',
})

export type DeploymentCommandArgs = Static<typeof DeploymentCommandArgsSchema>

export const DeploymentCommandSchema = Type.Object(
  {
    Name: Type.Intersect([
      DeploymentCommandNameSchema,
      Type.Any({
        description:
          '<p>Specifies the operation. You can specify only one command.</p> <p>For stacks, the following commands are available:</p> <ul> <li> <p> <code>execute_recipes</code>: Execute one or more recipes. To specify the recipes, set an <code>Args</code> parameter named <code>recipes</code> to the list of recipes to be executed. For example, to execute <code>phpapp::appsetup</code>, set <code>Args</code> to <code>{"recipes":["phpapp::appsetup"]}</code>.</p> </li> <li> <p> <code>install_dependencies</code>: Install the stack\'s dependencies.</p> </li> <li> <p> <code>update_custom_cookbooks</code>: Update the stack\'s custom cookbooks.</p> </li> <li> <p> <code>update_dependencies</code>: Update the stack\'s dependencies.</p> </li> </ul> <note> <p>The update_dependencies and install_dependencies commands are supported only for Linux instances. You can run the commands successfully on Windows instances, but they do nothing.</p> </note> <p>For apps, the following commands are available:</p> <ul> <li> <p> <code>deploy</code>: Deploy an app. Ruby on Rails apps have an optional <code>Args</code> parameter named <code>migrate</code>. Set <code>Args</code> to {"migrate":["true"]} to migrate the database. The default setting is {"migrate":["false"]}.</p> </li> <li> <p> <code>rollback</code> Roll the app back to the previous version. When you update an app, AWS OpsWorks Stacks stores the previous version, up to a maximum of five versions. You can use this command to roll an app back as many as four versions.</p> </li> <li> <p> <code>start</code>: Start the app\'s web or application server.</p> </li> <li> <p> <code>stop</code>: Stop the app\'s web or application server.</p> </li> <li> <p> <code>restart</code>: Restart the app\'s web or application server.</p> </li> <li> <p> <code>undeploy</code>: Undeploy the app.</p> </li> </ul>',
      }),
    ]),
    Args: Type.Optional(
      Type.Intersect([
        DeploymentCommandArgsSchema,
        Type.Any({
          description:
            '<p>The arguments of those commands that take arguments. It should be set to a JSON object with the following format:</p> <p> <code>{"arg_name1" : ["value1", "value2", ...], "arg_name2" : ["value1", "value2", ...], ...}</code> </p> <p>The <code>update_dependencies</code> command takes two arguments:</p> <ul> <li> <p> <code>upgrade_os_to</code> - Specifies the desired Amazon Linux version for instances whose OS you want to upgrade, such as <code>Amazon Linux 2016.09</code>. You must also set the <code>allow_reboot</code> argument to true.</p> </li> <li> <p> <code>allow_reboot</code> - Specifies whether to allow AWS OpsWorks Stacks to reboot the instances if necessary, after installing the updates. This argument can be set to either <code>true</code> or <code>false</code>. The default value is <code>false</code>.</p> </li> </ul> <p>For example, to upgrade an instance to Amazon Linux 2016.09, set <code>Args</code> to the following.</p> <p> <code> { "upgrade_os_to":["Amazon Linux 2016.09"], "allow_reboot":["true"] } </code> </p>',
        }),
      ]),
    ),
  },
  { ref: 'DeploymentCommand', description: 'Used to specify a stack or deployment command.' },
)

export type DeploymentCommand = Static<typeof DeploymentCommandSchema>

export const CreateDeploymentRequestSchema = Type.Object(
  {
    StackId: Type.Intersect([StringSchema, Type.Any({ description: 'The stack ID.' })]),
    AppId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The app ID. This parameter is required for app deployments, but not for other deployment commands.',
        }),
      ]),
    ),
    InstanceIds: Type.Optional(
      Type.Intersect([
        StringsSchema,
        Type.Any({ description: 'The instance IDs for the deployment targets.' }),
      ]),
    ),
    LayerIds: Type.Optional(
      Type.Intersect([
        StringsSchema,
        Type.Any({ description: 'The layer IDs for the deployment targets.' }),
      ]),
    ),
    Command: Type.Intersect([
      DeploymentCommandSchema,
      Type.Any({
        description:
          'A <code>DeploymentCommand</code> object that specifies the deployment command and any associated arguments.',
      }),
    ]),
    Comment: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'A user-defined comment.' })]),
    ),
    CustomJson: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>A string that contains user-defined, custom JSON. You can use this parameter to override some corresponding default stack configuration JSON values. The string should be in the following format:</p> <p> <code>"{\\"key1\\": \\"value1\\", \\"key2\\": \\"value2\\",...}"</code> </p> <p>For more information about custom JSON, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingstacks-json.html">Use Custom JSON to Modify the Stack Configuration Attributes</a> and <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingcookbook-json-override.html">Overriding Attributes With Custom JSON</a>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateDeploymentRequest' },
)

export type CreateDeploymentRequest = Static<typeof CreateDeploymentRequestSchema>

export const CreateInstanceResultSchema = Type.Object(
  {
    InstanceId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The instance ID.' })]),
    ),
  },
  {
    ref: 'CreateInstanceResult',
    description: 'Contains the response to a <code>CreateInstance</code> request.',
  },
)

export type CreateInstanceResult = Static<typeof CreateInstanceResultSchema>

export const AutoScalingTypeSchema = Type.Union([Type.Literal('load'), Type.Literal('timer')], {
  ref: 'AutoScalingType',
})

export type AutoScalingType = Static<typeof AutoScalingTypeSchema>

export const ArchitectureSchema = Type.Union([Type.Literal('x86_64'), Type.Literal('i386')], {
  ref: 'Architecture',
})

export type Architecture = Static<typeof ArchitectureSchema>

export const IntegerSchema = Type.Integer({ ref: 'Integer' })

export type Integer = Static<typeof IntegerSchema>

export const VolumeTypeSchema = Type.Union(
  [Type.Literal('gp2'), Type.Literal('io1'), Type.Literal('standard')],
  { ref: 'VolumeType' },
)

export type VolumeType = Static<typeof VolumeTypeSchema>

export const EbsBlockDeviceSchema = Type.Object(
  {
    SnapshotId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The snapshot ID.' })]),
    ),
    Iops: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The number of I/O operations per second (IOPS) that the volume supports. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_EbsBlockDevice.html">EbsBlockDevice</a>.',
        }),
      ]),
    ),
    VolumeSize: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The volume size, in GiB. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_EbsBlockDevice.html">EbsBlockDevice</a>.',
        }),
      ]),
    ),
    VolumeType: Type.Optional(
      Type.Intersect([
        VolumeTypeSchema,
        Type.Any({
          description:
            '<p>The volume type. <code>gp2</code> for General Purpose (SSD) volumes, <code>io1</code> for Provisioned IOPS (SSD) volumes, <code>st1</code> for Throughput Optimized hard disk drives (HDD), <code>sc1</code> for Cold HDD,and <code>standard</code> for Magnetic volumes.</p> <p>If you specify the <code>io1</code> volume type, you must also specify a value for the <code>Iops</code> attribute. The maximum ratio of provisioned IOPS to requested volume size (in GiB) is 50:1. AWS uses the default volume size (in GiB) specified in the AMI attributes to set IOPS to 50 x (volume size).</p>',
        }),
      ]),
    ),
    DeleteOnTermination: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether the volume is deleted on instance termination.' }),
      ]),
    ),
  },
  {
    ref: 'EbsBlockDevice',
    description:
      'Describes an Amazon EBS volume. This data type maps directly to the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_EbsBlockDevice.html">EbsBlockDevice</a> data type.',
  },
)

export type EbsBlockDevice = Static<typeof EbsBlockDeviceSchema>

export const BlockDeviceMappingSchema = Type.Object(
  {
    DeviceName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The device name that is exposed to the instance, such as <code>/dev/sdh</code>. For the root device, you can use the explicit device name or you can set this parameter to <code>ROOT_DEVICE</code> and AWS OpsWorks Stacks will provide the correct device name.',
        }),
      ]),
    ),
    NoDevice: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "Suppresses the specified device included in the AMI's block device mapping.",
        }),
      ]),
    ),
    VirtualName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The virtual device name. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_BlockDeviceMapping.html">BlockDeviceMapping</a>.',
        }),
      ]),
    ),
    Ebs: Type.Optional(
      Type.Intersect([
        EbsBlockDeviceSchema,
        Type.Any({
          description:
            'An <code>EBSBlockDevice</code> that defines how to configure an Amazon EBS volume when the instance is launched.',
        }),
      ]),
    ),
  },
  {
    ref: 'BlockDeviceMapping',
    description:
      'Describes a block device mapping. This data type maps directly to the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_BlockDeviceMapping.html">BlockDeviceMapping</a> data type. ',
  },
)

export type BlockDeviceMapping = Static<typeof BlockDeviceMappingSchema>

export const BlockDeviceMappingsSchema = Type.Array(BlockDeviceMappingSchema, {
  ref: 'BlockDeviceMappings',
})

export type BlockDeviceMappings = Static<typeof BlockDeviceMappingsSchema>

export const CreateInstanceRequestSchema = Type.Object(
  {
    StackId: Type.Intersect([StringSchema, Type.Any({ description: 'The stack ID.' })]),
    LayerIds: Type.Intersect([
      StringsSchema,
      Type.Any({ description: "An array that contains the instance's layer IDs." }),
    ]),
    InstanceType: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The instance type, such as <code>t2.micro</code>. For a list of supported instance types, open the stack in the console, choose <b>Instances</b>, and choose <b>+ Instance</b>. The <b>Size</b> list contains the currently supported types. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html">Instance Families and Types</a>. The parameter values that you use to specify the various types are in the <b>API Name</b> column of the <b>Available Instance Types</b> table.',
      }),
    ]),
    AutoScalingType: Type.Optional(
      Type.Intersect([
        AutoScalingTypeSchema,
        Type.Any({
          description:
            'For load-based or time-based instances, the type. Windows stacks can use only time-based instances.',
        }),
      ]),
    ),
    Hostname: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The instance host name.' })]),
    ),
    Os: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The instance\'s operating system, which must be set to one of the following.</p> <ul> <li> <p>A supported Linux operating system: An Amazon Linux version, such as <code>Amazon Linux 2018.03</code>, <code>Amazon Linux 2017.09</code>, <code>Amazon Linux 2017.03</code>, <code>Amazon Linux 2016.09</code>, <code>Amazon Linux 2016.03</code>, <code>Amazon Linux 2015.09</code>, or <code>Amazon Linux 2015.03</code>.</p> </li> <li> <p>A supported Ubuntu operating system, such as <code>Ubuntu 16.04 LTS</code>, <code>Ubuntu 14.04 LTS</code>, or <code>Ubuntu 12.04 LTS</code>.</p> </li> <li> <p> <code>CentOS Linux 7</code> </p> </li> <li> <p> <code>Red Hat Enterprise Linux 7</code> </p> </li> <li> <p>A supported Windows operating system, such as <code>Microsoft Windows Server 2012 R2 Base</code>, <code>Microsoft Windows Server 2012 R2 with SQL Server Express</code>, <code>Microsoft Windows Server 2012 R2 with SQL Server Standard</code>, or <code>Microsoft Windows Server 2012 R2 with SQL Server Web</code>.</p> </li> <li> <p>A custom AMI: <code>Custom</code>.</p> </li> </ul> <p>For more information about the supported operating systems, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-os.html">AWS OpsWorks Stacks Operating Systems</a>.</p> <p>The default option is the current Amazon Linux version. If you set this parameter to <code>Custom</code>, you must use the <a>CreateInstance</a> action\'s AmiId parameter to specify the custom AMI that you want to use. Block device mappings are not supported if the value is <code>Custom</code>. For more information about supported operating systems, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-os.html">Operating Systems</a>For more information about how to use custom AMIs with AWS OpsWorks Stacks, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-custom-ami.html">Using Custom AMIs</a>.</p>',
        }),
      ]),
    ),
    AmiId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>A custom AMI ID to be used to create the instance. The AMI should be based on one of the supported operating systems. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-custom-ami.html">Using Custom AMIs</a>.</p> <note> <p>If you specify a custom AMI, you must set <code>Os</code> to <code>Custom</code>.</p> </note>',
        }),
      ]),
    ),
    SshKeyName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: "The instance's Amazon EC2 key-pair name." }),
      ]),
    ),
    AvailabilityZone: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The instance Availability Zone. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html">Regions and Endpoints</a>.',
        }),
      ]),
    ),
    VirtualizationType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The instance's virtualization type, <code>paravirtual</code> or <code>hvm</code>.",
        }),
      ]),
    ),
    SubnetId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The ID of the instance's subnet. If the stack is running in a VPC, you can use this parameter to override the stack's default subnet ID value and direct AWS OpsWorks Stacks to launch the instance in a different subnet.",
        }),
      ]),
    ),
    Architecture: Type.Optional(
      Type.Intersect([
        ArchitectureSchema,
        Type.Any({
          description:
            'The instance architecture. The default option is <code>x86_64</code>. Instance types do not necessarily support both architectures. For a list of the architectures that are supported by the different instance types, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html">Instance Families and Types</a>.',
        }),
      ]),
    ),
    RootDeviceType: Type.Optional(
      Type.Intersect([
        RootDeviceTypeSchema,
        Type.Any({
          description:
            'The instance root device type. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ComponentsAMIs.html#storage-for-the-root-device">Storage for the Root Device</a>.',
        }),
      ]),
    ),
    BlockDeviceMappings: Type.Optional(
      Type.Intersect([
        BlockDeviceMappingsSchema,
        Type.Any({
          description:
            'An array of <code>BlockDeviceMapping</code> objects that specify the instance\'s block devices. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/block-device-mapping-concepts.html">Block Device Mapping</a>. Note that block device mappings are not supported for custom AMIs.',
        }),
      ]),
    ),
    InstallUpdatesOnBoot: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Whether to install operating system and package updates when the instance boots. The default value is <code>true</code>. To control when updates are installed, set this value to <code>false</code>. You must then update your instances manually by using <a>CreateDeployment</a> to run the <code>update_dependencies</code> stack command or by manually running <code>yum</code> (Amazon Linux) or <code>apt-get</code> (Ubuntu) on the instances. </p> <note> <p>We strongly recommend using the default value of <code>true</code> to ensure that your instances have the latest security updates.</p> </note>',
        }),
      ]),
    ),
    EbsOptimized: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether to create an Amazon EBS-optimized instance.' }),
      ]),
    ),
    AgentVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The default AWS OpsWorks Stacks agent version. You have the following options:</p> <ul> <li> <p> <code>INHERIT</code> - Use the stack's default agent version setting.</p> </li> <li> <p> <i>version_number</i> - Use the specified agent version. This value overrides the stack's default setting. To update the agent version, edit the instance configuration and specify a new version. AWS OpsWorks Stacks then automatically installs that version on the instance.</p> </li> </ul> <p>The default setting is <code>INHERIT</code>. To specify an agent version, you must use the complete version number, not the abbreviated number shown on the console. For a list of available agent version numbers, call <a>DescribeAgentVersions</a>. AgentVersion cannot be set to Chef 12.2.</p>",
        }),
      ]),
    ),
    Tenancy: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The instance\'s tenancy option. The default option is no tenancy, or if the instance is running in a VPC, inherit tenancy settings from the VPC. The following are valid values for this parameter: <code>dedicated</code>, <code>default</code>, or <code>host</code>. Because there are costs associated with changes in tenancy options, we recommend that you research tenancy options before choosing them for your instances. For more information about dedicated hosts, see <a href="http://aws.amazon.com/ec2/dedicated-hosts/">Dedicated Hosts Overview</a> and <a href="http://aws.amazon.com/ec2/dedicated-hosts/">Amazon EC2 Dedicated Hosts</a>. For more information about dedicated instances, see <a href="https://docs.aws.amazon.com/AmazonVPC/latest/UserGuide/dedicated-instance.html">Dedicated Instances</a> and <a href="http://aws.amazon.com/ec2/purchasing-options/dedicated-instances/">Amazon EC2 Dedicated Instances</a>.',
        }),
      ]),
    ),
  },
  { ref: 'CreateInstanceRequest' },
)

export type CreateInstanceRequest = Static<typeof CreateInstanceRequestSchema>

export const CreateLayerResultSchema = Type.Object(
  {
    LayerId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The layer ID.' })]),
    ),
  },
  {
    ref: 'CreateLayerResult',
    description: 'Contains the response to a <code>CreateLayer</code> request.',
  },
)

export type CreateLayerResult = Static<typeof CreateLayerResultSchema>

export const LayerTypeSchema = Type.Union(
  [
    Type.Literal('aws-flow-ruby'),
    Type.Literal('ecs-cluster'),
    Type.Literal('java-app'),
    Type.Literal('lb'),
    Type.Literal('web'),
    Type.Literal('php-app'),
    Type.Literal('rails-app'),
    Type.Literal('nodejs-app'),
    Type.Literal('memcached'),
    Type.Literal('db-master'),
    Type.Literal('monitoring-master'),
    Type.Literal('custom'),
  ],
  { ref: 'LayerType' },
)

export type LayerType = Static<typeof LayerTypeSchema>

export const LayerAttributesSchema = Type.Record(Type.String(), StringSchema, {
  ref: 'LayerAttributes',
})

export type LayerAttributes = Static<typeof LayerAttributesSchema>

export const CloudWatchLogsTimeZoneSchema = Type.Union(
  [Type.Literal('LOCAL'), Type.Literal('UTC')],
  {
    ref: 'CloudWatchLogsTimeZone',
    description:
      'The preferred time zone for logs streamed to CloudWatch Logs. Valid values are <code>LOCAL</code> and <code>UTC</code>, for Coordinated Universal Time.',
  },
)

export type CloudWatchLogsTimeZone = Static<typeof CloudWatchLogsTimeZoneSchema>

export const CloudWatchLogsInitialPositionSchema = Type.Union(
  [Type.Literal('start_of_file'), Type.Literal('end_of_file')],
  {
    ref: 'CloudWatchLogsInitialPosition',
    description:
      "Specifies where to start to read data (start_of_file or end_of_file). The default is start_of_file. It's only used if there is no state persisted for that log stream.",
  },
)

export type CloudWatchLogsInitialPosition = Static<typeof CloudWatchLogsInitialPositionSchema>

export const CloudWatchLogsEncodingSchema = Type.Union(
  [
    Type.Literal('ascii'),
    Type.Literal('big5'),
    Type.Literal('big5hkscs'),
    Type.Literal('cp037'),
    Type.Literal('cp424'),
    Type.Literal('cp437'),
    Type.Literal('cp500'),
    Type.Literal('cp720'),
    Type.Literal('cp737'),
    Type.Literal('cp775'),
    Type.Literal('cp850'),
    Type.Literal('cp852'),
    Type.Literal('cp855'),
    Type.Literal('cp856'),
    Type.Literal('cp857'),
    Type.Literal('cp858'),
    Type.Literal('cp860'),
    Type.Literal('cp861'),
    Type.Literal('cp862'),
    Type.Literal('cp863'),
    Type.Literal('cp864'),
    Type.Literal('cp865'),
    Type.Literal('cp866'),
    Type.Literal('cp869'),
    Type.Literal('cp874'),
    Type.Literal('cp875'),
    Type.Literal('cp932'),
    Type.Literal('cp949'),
    Type.Literal('cp950'),
    Type.Literal('cp1006'),
    Type.Literal('cp1026'),
    Type.Literal('cp1140'),
    Type.Literal('cp1250'),
    Type.Literal('cp1251'),
    Type.Literal('cp1252'),
    Type.Literal('cp1253'),
    Type.Literal('cp1254'),
    Type.Literal('cp1255'),
    Type.Literal('cp1256'),
    Type.Literal('cp1257'),
    Type.Literal('cp1258'),
    Type.Literal('euc_jp'),
    Type.Literal('euc_jis_2004'),
    Type.Literal('euc_jisx0213'),
    Type.Literal('euc_kr'),
    Type.Literal('gb2312'),
    Type.Literal('gbk'),
    Type.Literal('gb18030'),
    Type.Literal('hz'),
    Type.Literal('iso2022_jp'),
    Type.Literal('iso2022_jp_1'),
    Type.Literal('iso2022_jp_2'),
    Type.Literal('iso2022_jp_2004'),
    Type.Literal('iso2022_jp_3'),
    Type.Literal('iso2022_jp_ext'),
    Type.Literal('iso2022_kr'),
    Type.Literal('latin_1'),
    Type.Literal('iso8859_2'),
    Type.Literal('iso8859_3'),
    Type.Literal('iso8859_4'),
    Type.Literal('iso8859_5'),
    Type.Literal('iso8859_6'),
    Type.Literal('iso8859_7'),
    Type.Literal('iso8859_8'),
    Type.Literal('iso8859_9'),
    Type.Literal('iso8859_10'),
    Type.Literal('iso8859_13'),
    Type.Literal('iso8859_14'),
    Type.Literal('iso8859_15'),
    Type.Literal('iso8859_16'),
    Type.Literal('johab'),
    Type.Literal('koi8_r'),
    Type.Literal('koi8_u'),
    Type.Literal('mac_cyrillic'),
    Type.Literal('mac_greek'),
    Type.Literal('mac_iceland'),
    Type.Literal('mac_latin2'),
    Type.Literal('mac_roman'),
    Type.Literal('mac_turkish'),
    Type.Literal('ptcp154'),
    Type.Literal('shift_jis'),
    Type.Literal('shift_jis_2004'),
    Type.Literal('shift_jisx0213'),
    Type.Literal('utf_32'),
    Type.Literal('utf_32_be'),
    Type.Literal('utf_32_le'),
    Type.Literal('utf_16'),
    Type.Literal('utf_16_be'),
    Type.Literal('utf_16_le'),
    Type.Literal('utf_7'),
    Type.Literal('utf_8'),
    Type.Literal('utf_8_sig'),
  ],
  {
    ref: 'CloudWatchLogsEncoding',
    description:
      'Specifies the encoding of the log file so that the file can be read correctly. The default is <code>utf_8</code>. Encodings supported by Python <code>codecs.decode()</code> can be used here.',
  },
)

export type CloudWatchLogsEncoding = Static<typeof CloudWatchLogsEncodingSchema>

export const CloudWatchLogsLogStreamSchema = Type.Object(
  {
    LogGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "Specifies the destination log group. A log group is created automatically if it doesn't already exist. Log group names can be between 1 and 512 characters long. Allowed characters include a-z, A-Z, 0-9, '_' (underscore), '-' (hyphen), '/' (forward slash), and '.' (period).",
        }),
      ]),
    ),
    DatetimeFormat: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies how the time stamp is extracted from logs. For more information, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/AgentReference.html">CloudWatch Logs Agent Reference</a>.',
        }),
      ]),
    ),
    TimeZone: Type.Optional(
      Type.Intersect([
        CloudWatchLogsTimeZoneSchema,
        Type.Any({ description: 'Specifies the time zone of log event time stamps.' }),
      ]),
    ),
    File: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>Specifies log files that you want to push to CloudWatch Logs.</p> <p> <code>File</code> can point to a specific file or multiple files (by using wild card characters such as <code>/var/log/system.log*</code>). Only the latest file is pushed to CloudWatch Logs, based on file modification time. We recommend that you use wild card characters to specify a series of files of the same type, such as <code>access_log.2014-06-01-01</code>, <code>access_log.2014-06-01-02</code>, and so on by using a pattern like <code>access_log.*</code>. Don't use a wildcard to match multiple file types, such as <code>access_log_80</code> and <code>access_log_443</code>. To specify multiple, different file types, add another log stream entry to the configuration file, so that each log file type is stored in a different log group.</p> <p>Zipped files are not supported.</p>",
        }),
      ]),
    ),
    FileFingerprintLines: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "Specifies the range of lines for identifying a file. The valid values are one number, or two dash-delimited numbers, such as '1', '2-5'. The default value is '1', meaning the first line is used to calculate the fingerprint. Fingerprint lines are not sent to CloudWatch Logs unless all specified lines are available.",
        }),
      ]),
    ),
    MultiLineStartPattern: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Specifies the pattern for identifying the start of a log message.',
        }),
      ]),
    ),
    InitialPosition: Type.Optional(
      Type.Intersect([
        CloudWatchLogsInitialPositionSchema,
        Type.Any({
          description:
            'Specifies where to start to read data (start_of_file or end_of_file). The default is start_of_file. This setting is only used if there is no state persisted for that log stream.',
        }),
      ]),
    ),
    Encoding: Type.Optional(
      Type.Intersect([
        CloudWatchLogsEncodingSchema,
        Type.Any({
          description:
            'Specifies the encoding of the log file so that the file can be read correctly. The default is <code>utf_8</code>. Encodings supported by Python <code>codecs.decode()</code> can be used here.',
        }),
      ]),
    ),
    BufferDuration: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Specifies the time duration for the batching of log events. The minimum value is 5000ms and default value is 5000ms.',
        }),
      ]),
    ),
    BatchCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Specifies the max number of log events in a batch, up to 10000. The default value is 1000.',
        }),
      ]),
    ),
    BatchSize: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Specifies the maximum size of log events in a batch, in bytes, up to 1048576 bytes. The default value is 32768 bytes. This size is calculated as the sum of all event messages in UTF-8, plus 26 bytes for each log event.',
        }),
      ]),
    ),
  },
  {
    ref: 'CloudWatchLogsLogStream',
    description:
      'Describes the Amazon CloudWatch logs configuration for a layer. For detailed information about members of this data type, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/AgentReference.html">CloudWatch Logs Agent Reference</a>.',
  },
)

export type CloudWatchLogsLogStream = Static<typeof CloudWatchLogsLogStreamSchema>

export const CloudWatchLogsLogStreamsSchema = Type.Array(CloudWatchLogsLogStreamSchema, {
  ref: 'CloudWatchLogsLogStreams',
  description: 'Describes the Amazon CloudWatch logs configuration for a layer.',
})

export type CloudWatchLogsLogStreams = Static<typeof CloudWatchLogsLogStreamsSchema>

export const CloudWatchLogsConfigurationSchema = Type.Object(
  {
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether CloudWatch Logs is enabled for a layer.' }),
      ]),
    ),
    LogStreams: Type.Optional(
      Type.Intersect([
        CloudWatchLogsLogStreamsSchema,
        Type.Any({ description: 'A list of configuration options for CloudWatch Logs.' }),
      ]),
    ),
  },
  {
    ref: 'CloudWatchLogsConfiguration',
    description: 'Describes the Amazon CloudWatch logs configuration for a layer.',
  },
)

export type CloudWatchLogsConfiguration = Static<typeof CloudWatchLogsConfigurationSchema>

export const VolumeConfigurationSchema = Type.Object(
  {
    MountPoint: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The volume mount point. For example "/dev/sdh".' }),
    ]),
    RaidLevel: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The volume <a href="http://en.wikipedia.org/wiki/Standard_RAID_levels">RAID level</a>.',
        }),
      ]),
    ),
    NumberOfDisks: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The number of disks in the volume.' }),
    ]),
    Size: Type.Intersect([IntegerSchema, Type.Any({ description: 'The volume size.' })]),
    VolumeType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The volume type. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSVolumeTypes.html"> Amazon EBS Volume Types</a>.</p> <ul> <li> <p> <code>standard</code> - Magnetic. Magnetic volumes must have a minimum size of 1 GiB and a maximum size of 1024 GiB.</p> </li> <li> <p> <code>io1</code> - Provisioned IOPS (SSD). PIOPS volumes must have a minimum size of 4 GiB and a maximum size of 16384 GiB.</p> </li> <li> <p> <code>gp2</code> - General Purpose (SSD). General purpose volumes must have a minimum size of 1 GiB and a maximum size of 16384 GiB.</p> </li> <li> <p> <code>st1</code> - Throughput Optimized hard disk drive (HDD). Throughput optimized HDD volumes must have a minimum size of 500 GiB and a maximum size of 16384 GiB.</p> </li> <li> <p> <code>sc1</code> - Cold HDD. Cold HDD volumes must have a minimum size of 500 GiB and a maximum size of 16384 GiB.</p> </li> </ul>',
        }),
      ]),
    ),
    Iops: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'For PIOPS volumes, the IOPS per disk.' }),
      ]),
    ),
    Encrypted: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether an Amazon EBS volume is encrypted. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSEncryption.html">Amazon EBS Encryption</a>.',
        }),
      ]),
    ),
  },
  { ref: 'VolumeConfiguration', description: 'Describes an Amazon EBS volume configuration.' },
)

export type VolumeConfiguration = Static<typeof VolumeConfigurationSchema>

export const VolumeConfigurationsSchema = Type.Array(VolumeConfigurationSchema, {
  ref: 'VolumeConfigurations',
})

export type VolumeConfigurations = Static<typeof VolumeConfigurationsSchema>

export const RecipesSchema = Type.Object(
  {
    Setup: Type.Optional(
      Type.Intersect([
        StringsSchema,
        Type.Any({
          description:
            'An array of custom recipe names to be run following a <code>setup</code> event.',
        }),
      ]),
    ),
    Configure: Type.Optional(
      Type.Intersect([
        StringsSchema,
        Type.Any({
          description:
            'An array of custom recipe names to be run following a <code>configure</code> event.',
        }),
      ]),
    ),
    Deploy: Type.Optional(
      Type.Intersect([
        StringsSchema,
        Type.Any({
          description:
            'An array of custom recipe names to be run following a <code>deploy</code> event.',
        }),
      ]),
    ),
    Undeploy: Type.Optional(
      Type.Intersect([
        StringsSchema,
        Type.Any({
          description:
            'An array of custom recipe names to be run following a <code>undeploy</code> event.',
        }),
      ]),
    ),
    Shutdown: Type.Optional(
      Type.Intersect([
        StringsSchema,
        Type.Any({
          description:
            'An array of custom recipe names to be run following a <code>shutdown</code> event.',
        }),
      ]),
    ),
  },
  {
    ref: 'Recipes',
    description:
      "<p>AWS OpsWorks Stacks supports five lifecycle events: <b>setup</b>, <b>configuration</b>, <b>deploy</b>, <b>undeploy</b>, and <b>shutdown</b>. For each layer, AWS OpsWorks Stacks runs a set of standard recipes for each event. In addition, you can provide custom recipes for any or all layers and events. AWS OpsWorks Stacks runs custom event recipes after the standard recipes. <code>LayerCustomRecipes</code> specifies the custom recipes for a particular layer to be run in response to each of the five events. </p> <p>To specify a recipe, use the cookbook's directory name in the repository followed by two colons and the recipe name, which is the recipe's file name without the .rb extension. For example: phpapp2::dbsetup specifies the dbsetup.rb recipe in the repository's phpapp2 folder.</p>",
  },
)

export type Recipes = Static<typeof RecipesSchema>

export const ShutdownEventConfigurationSchema = Type.Object(
  {
    ExecutionTimeout: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The time, in seconds, that AWS OpsWorks Stacks will wait after triggering a Shutdown event before shutting down an instance.',
        }),
      ]),
    ),
    DelayUntilElbConnectionsDrained: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Whether to enable Elastic Load Balancing connection draining. For more information, see <a href="https://docs.aws.amazon.com/ElasticLoadBalancing/latest/DeveloperGuide/TerminologyandKeyConcepts.html#conn-drain">Connection Draining</a> ',
        }),
      ]),
    ),
  },
  { ref: 'ShutdownEventConfiguration', description: 'The Shutdown event configuration.' },
)

export type ShutdownEventConfiguration = Static<typeof ShutdownEventConfigurationSchema>

export const LifecycleEventConfigurationSchema = Type.Object(
  {
    Shutdown: Type.Optional(
      Type.Intersect([
        ShutdownEventConfigurationSchema,
        Type.Any({
          description:
            'A <code>ShutdownEventConfiguration</code> object that specifies the Shutdown event configuration.',
        }),
      ]),
    ),
  },
  {
    ref: 'LifecycleEventConfiguration',
    description: 'Specifies the lifecycle event configuration',
  },
)

export type LifecycleEventConfiguration = Static<typeof LifecycleEventConfigurationSchema>

export const CreateLayerRequestSchema = Type.Object(
  {
    StackId: Type.Intersect([StringSchema, Type.Any({ description: 'The layer stack ID.' })]),
    Type: Type.Intersect([
      LayerTypeSchema,
      Type.Any({
        description:
          'The layer type. A stack cannot have more than one built-in layer of the same type. It can have any number of custom layers. Built-in layers are not available in Chef 12 stacks.',
      }),
    ]),
    Name: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The layer name, which is used by the console.' }),
    ]),
    Shortname: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "<p>For custom layers only, use this parameter to specify the layer's short name, which is used internally by AWS OpsWorks Stacks and by Chef recipes. The short name is also used as the name for the directory where your app files are installed. It can have a maximum of 200 characters, which are limited to the alphanumeric characters, '-', '_', and '.'.</p> <p>The built-in layers' short names are defined by AWS OpsWorks Stacks. For more information, see the <a href=\"https://docs.aws.amazon.com/opsworks/latest/userguide/layers.html\">Layer Reference</a>.</p>",
      }),
    ]),
    Attributes: Type.Optional(
      Type.Intersect([
        LayerAttributesSchema,
        Type.Any({
          description:
            "<p>One or more user-defined key-value pairs to be added to the stack attributes.</p> <p>To create a cluster layer, set the <code>EcsClusterArn</code> attribute to the cluster's ARN.</p>",
        }),
      ]),
    ),
    CloudWatchLogsConfiguration: Type.Optional(
      Type.Intersect([
        CloudWatchLogsConfigurationSchema,
        Type.Any({
          description:
            'Specifies CloudWatch Logs configuration options for the layer. For more information, see <a>CloudWatchLogsLogStream</a>.',
        }),
      ]),
    ),
    CustomInstanceProfileArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The ARN of an IAM profile to be used for the layer\'s EC2 instances. For more information about IAM ARNs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">Using Identifiers</a>.',
        }),
      ]),
    ),
    CustomJson: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A JSON-formatted string containing custom stack configuration and deployment attributes to be installed on the layer\'s instances. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingcookbook-json-override.html"> Using Custom JSON</a>. This feature is supported as of version 1.7.42 of the AWS CLI. ',
        }),
      ]),
    ),
    CustomSecurityGroupIds: Type.Optional(
      Type.Intersect([
        StringsSchema,
        Type.Any({ description: 'An array containing the layer custom security group IDs.' }),
      ]),
    ),
    Packages: Type.Optional(
      Type.Intersect([
        StringsSchema,
        Type.Any({
          description:
            'An array of <code>Package</code> objects that describes the layer packages.',
        }),
      ]),
    ),
    VolumeConfigurations: Type.Optional(
      Type.Intersect([
        VolumeConfigurationsSchema,
        Type.Any({
          description:
            "A <code>VolumeConfigurations</code> object that describes the layer's Amazon EBS volumes.",
        }),
      ]),
    ),
    EnableAutoHealing: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether to disable auto healing for the layer.' }),
      ]),
    ),
    AutoAssignElasticIps: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Whether to automatically assign an <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/elastic-ip-addresses-eip.html">Elastic IP address</a> to the layer\'s instances. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinglayers-basics-edit.html">How to Edit a Layer</a>.',
        }),
      ]),
    ),
    AutoAssignPublicIps: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'For stacks that are running in a VPC, whether to automatically assign a public IP address to the layer\'s instances. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinglayers-basics-edit.html">How to Edit a Layer</a>.',
        }),
      ]),
    ),
    CustomRecipes: Type.Optional(
      Type.Intersect([
        RecipesSchema,
        Type.Any({
          description:
            'A <code>LayerCustomRecipes</code> object that specifies the layer custom recipes.',
        }),
      ]),
    ),
    InstallUpdatesOnBoot: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Whether to install operating system and package updates when the instance boots. The default value is <code>true</code>. To control when updates are installed, set this value to <code>false</code>. You must then update your instances manually by using <a>CreateDeployment</a> to run the <code>update_dependencies</code> stack command or by manually running <code>yum</code> (Amazon Linux) or <code>apt-get</code> (Ubuntu) on the instances. </p> <note> <p>To ensure that your instances have the latest security updates, we strongly recommend using the default value of <code>true</code>.</p> </note>',
        }),
      ]),
    ),
    UseEbsOptimizedInstances: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether to use Amazon EBS-optimized instances.' }),
      ]),
    ),
    LifecycleEventConfiguration: Type.Optional(
      Type.Intersect([
        LifecycleEventConfigurationSchema,
        Type.Any({
          description:
            'A <code>LifeCycleEventConfiguration</code> object that you can use to configure the Shutdown event to specify an execution timeout and enable or disable Elastic Load Balancer connection draining.',
        }),
      ]),
    ),
  },
  { ref: 'CreateLayerRequest' },
)

export type CreateLayerRequest = Static<typeof CreateLayerRequestSchema>

export const CreateStackResultSchema = Type.Object(
  {
    StackId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The stack ID, which is an opaque string that you use to identify the stack when performing actions such as <code>DescribeStacks</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateStackResult',
    description: 'Contains the response to a <code>CreateStack</code> request.',
  },
)

export type CreateStackResult = Static<typeof CreateStackResultSchema>

export const CreateStackRequestSchema = Type.Object(
  {
    Name: Type.Intersect([StringSchema, Type.Any({ description: 'The stack name.' })]),
    Region: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The stack\'s AWS region, such as <code>ap-south-1</code>. For more information about Amazon regions, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html">Regions and Endpoints</a>.</p> <note> <p>In the AWS CLI, this API maps to the <code>--stack-region</code> parameter. If the <code>--stack-region</code> parameter and the AWS CLI common parameter <code>--region</code> are set to the same value, the stack uses a <i>regional</i> endpoint. If the <code>--stack-region</code> parameter is not set, but the AWS CLI <code>--region</code> parameter is, this also results in a stack with a <i>regional</i> endpoint. However, if the <code>--region</code> parameter is set to <code>us-east-1</code>, and the <code>--stack-region</code> parameter is set to one of the following, then the stack uses a legacy or <i>classic</i> region: <code>us-west-1, us-west-2, sa-east-1, eu-central-1, eu-west-1, ap-northeast-1, ap-southeast-1, ap-southeast-2</code>. In this case, the actual API endpoint of the stack is in <code>us-east-1</code>. Only the preceding regions are supported as classic regions in the <code>us-east-1</code> API endpoint. Because it is a best practice to choose the regional endpoint that is closest to where you manage AWS, we recommend that you use regional endpoints for new stacks. The AWS CLI common <code>--region</code> parameter always specifies a regional API endpoint; it cannot be used to specify a classic AWS OpsWorks Stacks region.</p> </note>',
      }),
    ]),
    VpcId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The ID of the VPC that the stack is to be launched into. The VPC must be in the stack\'s region. All instances are launched into this VPC. You cannot change the ID later.</p> <ul> <li> <p>If your account supports EC2-Classic, the default value is <code>no VPC</code>.</p> </li> <li> <p>If your account does not support EC2-Classic, the default value is the default VPC for the specified region.</p> </li> </ul> <p>If the VPC ID corresponds to a default VPC and you have specified either the <code>DefaultAvailabilityZone</code> or the <code>DefaultSubnetId</code> parameter only, AWS OpsWorks Stacks infers the value of the other parameter. If you specify neither parameter, AWS OpsWorks Stacks sets these parameters to the first valid Availability Zone for the specified region and the corresponding default VPC subnet ID, respectively.</p> <p>If you specify a nondefault VPC ID, note the following:</p> <ul> <li> <p>It must belong to a VPC in your account that is in the specified region.</p> </li> <li> <p>You must specify a value for <code>DefaultSubnetId</code>.</p> </li> </ul> <p>For more information about how to use AWS OpsWorks Stacks with a VPC, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingstacks-vpc.html">Running a Stack in a VPC</a>. For more information about default VPC and EC2-Classic, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-supported-platforms.html">Supported Platforms</a>. </p>',
        }),
      ]),
    ),
    Attributes: Type.Optional(
      Type.Intersect([
        StackAttributesSchema,
        Type.Any({
          description:
            'One or more user-defined key-value pairs to be added to the stack attributes.',
        }),
      ]),
    ),
    ServiceRoleArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The stack\'s AWS Identity and Access Management (IAM) role, which allows AWS OpsWorks Stacks to work with AWS resources on your behalf. You must set this parameter to the Amazon Resource Name (ARN) for an existing IAM role. For more information about IAM ARNs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">Using Identifiers</a>.',
      }),
    ]),
    DefaultInstanceProfileArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of an IAM profile that is the default profile for all of the stack\'s EC2 instances. For more information about IAM ARNs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">Using Identifiers</a>.',
      }),
    ]),
    DefaultOs: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The stack\'s default operating system, which is installed on every instance unless you specify a different operating system when you create the instance. You can specify one of the following.</p> <ul> <li> <p>A supported Linux operating system: An Amazon Linux version, such as <code>Amazon Linux 2018.03</code>, <code>Amazon Linux 2017.09</code>, <code>Amazon Linux 2017.03</code>, <code>Amazon Linux 2016.09</code>, <code>Amazon Linux 2016.03</code>, <code>Amazon Linux 2015.09</code>, or <code>Amazon Linux 2015.03</code>.</p> </li> <li> <p>A supported Ubuntu operating system, such as <code>Ubuntu 16.04 LTS</code>, <code>Ubuntu 14.04 LTS</code>, or <code>Ubuntu 12.04 LTS</code>.</p> </li> <li> <p> <code>CentOS Linux 7</code> </p> </li> <li> <p> <code>Red Hat Enterprise Linux 7</code> </p> </li> <li> <p>A supported Windows operating system, such as <code>Microsoft Windows Server 2012 R2 Base</code>, <code>Microsoft Windows Server 2012 R2 with SQL Server Express</code>, <code>Microsoft Windows Server 2012 R2 with SQL Server Standard</code>, or <code>Microsoft Windows Server 2012 R2 with SQL Server Web</code>.</p> </li> <li> <p>A custom AMI: <code>Custom</code>. You specify the custom AMI you want to use when you create instances. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-custom-ami.html"> Using Custom AMIs</a>.</p> </li> </ul> <p>The default option is the current Amazon Linux version. For more information about supported operating systems, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-os.html">AWS OpsWorks Stacks Operating Systems</a>.</p>',
        }),
      ]),
    ),
    HostnameTheme: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The stack's host name theme, with spaces replaced by underscores. The theme is used to generate host names for the stack's instances. By default, <code>HostnameTheme</code> is set to <code>Layer_Dependent</code>, which creates host names by appending integers to the layer's short name. The other themes are:</p> <ul> <li> <p> <code>Baked_Goods</code> </p> </li> <li> <p> <code>Clouds</code> </p> </li> <li> <p> <code>Europe_Cities</code> </p> </li> <li> <p> <code>Fruits</code> </p> </li> <li> <p> <code>Greek_Deities_and_Titans</code> </p> </li> <li> <p> <code>Legendary_creatures_from_Japan</code> </p> </li> <li> <p> <code>Planets_and_Moons</code> </p> </li> <li> <p> <code>Roman_Deities</code> </p> </li> <li> <p> <code>Scottish_Islands</code> </p> </li> <li> <p> <code>US_Cities</code> </p> </li> <li> <p> <code>Wild_Cats</code> </p> </li> </ul> <p>To obtain a generated host name, call <code>GetHostNameSuggestion</code>, which returns a host name based on the current theme.</p>",
        }),
      ]),
    ),
    DefaultAvailabilityZone: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The stack\'s default Availability Zone, which must be in the specified region. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html">Regions and Endpoints</a>. If you also specify a value for <code>DefaultSubnetId</code>, the subnet must be in the same zone. For more information, see the <code>VpcId</code> parameter description. ',
        }),
      ]),
    ),
    DefaultSubnetId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The stack's default VPC subnet ID. This parameter is required if you specify a value for the <code>VpcId</code> parameter. All instances are launched into this subnet unless you specify otherwise when you create the instance. If you also specify a value for <code>DefaultAvailabilityZone</code>, the subnet must be in that zone. For information on default values and when this parameter is required, see the <code>VpcId</code> parameter description. ",
        }),
      ]),
    ),
    CustomJson: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>A string that contains user-defined, custom JSON. It can be used to override the corresponding default stack configuration attribute values or to pass data to recipes. The string should be in the following format:</p> <p> <code>"{\\"key1\\": \\"value1\\", \\"key2\\": \\"value2\\",...}"</code> </p> <p>For more information about custom JSON, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingstacks-json.html">Use Custom JSON to Modify the Stack Configuration Attributes</a>.</p>',
        }),
      ]),
    ),
    ConfigurationManager: Type.Optional(
      Type.Intersect([
        StackConfigurationManagerSchema,
        Type.Any({
          description:
            'The configuration manager. When you create a stack we recommend that you use the configuration manager to specify the Chef version: 12, 11.10, or 11.4 for Linux stacks, or 12.2 for Windows stacks. The default value for Linux stacks is currently 12.',
        }),
      ]),
    ),
    ChefConfiguration: Type.Optional(
      Type.Intersect([
        ChefConfigurationSchema,
        Type.Any({
          description:
            'A <code>ChefConfiguration</code> object that specifies whether to enable Berkshelf and the Berkshelf version on Chef 11.10 stacks. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingstacks-creating.html">Create a New Stack</a>.',
        }),
      ]),
    ),
    UseCustomCookbooks: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether the stack uses custom cookbooks.' }),
      ]),
    ),
    UseOpsworksSecurityGroups: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Whether to associate the AWS OpsWorks Stacks built-in security groups with the stack\'s layers.</p> <p>AWS OpsWorks Stacks provides a standard set of built-in security groups, one for each layer, which are associated with layers by default. With <code>UseOpsworksSecurityGroups</code> you can instead provide your own custom security groups. <code>UseOpsworksSecurityGroups</code> has the following settings: </p> <ul> <li> <p>True - AWS OpsWorks Stacks automatically associates the appropriate built-in security group with each layer (default setting). You can associate additional security groups with a layer after you create it, but you cannot delete the built-in security group.</p> </li> <li> <p>False - AWS OpsWorks Stacks does not associate built-in security groups with layers. You must create appropriate EC2 security groups and associate a security group with each layer that you create. However, you can still manually associate a built-in security group with a layer on creation; custom security groups are required only for those layers that need custom settings.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingstacks-creating.html">Create a New Stack</a>.</p>',
        }),
      ]),
    ),
    CustomCookbooksSource: Type.Optional(
      Type.Intersect([
        SourceSchema,
        Type.Any({
          description:
            'Contains the information required to retrieve an app or cookbook from a repository. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingapps-creating.html">Adding Apps</a> or <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingcookbook.html">Cookbooks and Recipes</a>.',
        }),
      ]),
    ),
    DefaultSshKeyName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A default Amazon EC2 key pair name. The default value is none. If you specify a key pair name, AWS OpsWorks installs the public key on the instance and you can use the private key with an SSH client to log in to the instance. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-ssh.html"> Using SSH to Communicate with an Instance</a> and <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/security-ssh-access.html"> Managing SSH Access</a>. You can override this setting by specifying a different key pair, or no key pair, when you <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-add.html"> create an instance</a>. ',
        }),
      ]),
    ),
    DefaultRootDeviceType: Type.Optional(
      Type.Intersect([
        RootDeviceTypeSchema,
        Type.Any({
          description:
            'The default root device type. This value is the default for all instances in the stack, but you can override it when you create an instance. The default option is <code>instance-store</code>. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ComponentsAMIs.html#storage-for-the-root-device">Storage for the Root Device</a>.',
        }),
      ]),
    ),
    AgentVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The default AWS OpsWorks Stacks agent version. You have the following options:</p> <ul> <li> <p>Auto-update - Set this parameter to <code>LATEST</code>. AWS OpsWorks Stacks automatically installs new agent versions on the stack's instances as soon as they are available.</p> </li> <li> <p>Fixed version - Set this parameter to your preferred agent version. To update the agent version, you must edit the stack configuration and specify a new version. AWS OpsWorks Stacks then automatically installs that version on the stack's instances.</p> </li> </ul> <p>The default setting is the most recent release of the agent. To specify an agent version, you must use the complete version number, not the abbreviated number shown on the console. For a list of available agent version numbers, call <a>DescribeAgentVersions</a>. AgentVersion cannot be set to Chef 12.2.</p> <note> <p>You can also specify an agent version when you create or update an instance, which overrides the stack's default setting.</p> </note>",
        }),
      ]),
    ),
  },
  { ref: 'CreateStackRequest' },
)

export type CreateStackRequest = Static<typeof CreateStackRequestSchema>

export const CreateUserProfileResultSchema = Type.Object(
  {
    IamUserArn: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: "The user's IAM ARN." })]),
    ),
  },
  {
    ref: 'CreateUserProfileResult',
    description: 'Contains the response to a <code>CreateUserProfile</code> request.',
  },
)

export type CreateUserProfileResult = Static<typeof CreateUserProfileResultSchema>

export const CreateUserProfileRequestSchema = Type.Object(
  {
    IamUserArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: "The user's IAM ARN; this can also be a federated user's ARN." }),
    ]),
    SshUsername: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The user's SSH user name. The allowable characters are [a-z], [A-Z], [0-9], '-', and '_'. If the specified name includes other punctuation marks, AWS OpsWorks Stacks removes them. For example, <code>my.name</code> will be changed to <code>myname</code>. If you do not specify an SSH user name, AWS OpsWorks Stacks generates one from the IAM user name. ",
        }),
      ]),
    ),
    SshPublicKey: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: "The user's public SSH key." })]),
    ),
    AllowSelfManagement: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Whether users can specify their own SSH public key through the My Settings page. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/security-settingsshkey.html">Setting an IAM User\'s Public SSH Key</a>.',
        }),
      ]),
    ),
  },
  { ref: 'CreateUserProfileRequest' },
)

export type CreateUserProfileRequest = Static<typeof CreateUserProfileRequestSchema>

export const DeleteAppRequestSchema = Type.Object(
  { AppId: Type.Intersect([StringSchema, Type.Any({ description: 'The app ID.' })]) },
  { ref: 'DeleteAppRequest' },
)

export type DeleteAppRequest = Static<typeof DeleteAppRequestSchema>

export const DeleteInstanceRequestSchema = Type.Object(
  {
    InstanceId: Type.Intersect([StringSchema, Type.Any({ description: 'The instance ID.' })]),
    DeleteElasticIp: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether to delete the instance Elastic IP address.' }),
      ]),
    ),
    DeleteVolumes: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: "Whether to delete the instance's Amazon EBS volumes." }),
      ]),
    ),
  },
  { ref: 'DeleteInstanceRequest' },
)

export type DeleteInstanceRequest = Static<typeof DeleteInstanceRequestSchema>

export const DeleteLayerRequestSchema = Type.Object(
  { LayerId: Type.Intersect([StringSchema, Type.Any({ description: 'The layer ID.' })]) },
  { ref: 'DeleteLayerRequest' },
)

export type DeleteLayerRequest = Static<typeof DeleteLayerRequestSchema>

export const DeleteStackRequestSchema = Type.Object(
  { StackId: Type.Intersect([StringSchema, Type.Any({ description: 'The stack ID.' })]) },
  { ref: 'DeleteStackRequest' },
)

export type DeleteStackRequest = Static<typeof DeleteStackRequestSchema>

export const DeleteUserProfileRequestSchema = Type.Object(
  {
    IamUserArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: "The user's IAM ARN. This can also be a federated user's ARN." }),
    ]),
  },
  { ref: 'DeleteUserProfileRequest' },
)

export type DeleteUserProfileRequest = Static<typeof DeleteUserProfileRequestSchema>

export const DeregisterEcsClusterRequestSchema = Type.Object(
  {
    EcsClusterArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: "The cluster's Amazon Resource Number (ARN)." }),
    ]),
  },
  { ref: 'DeregisterEcsClusterRequest' },
)

export type DeregisterEcsClusterRequest = Static<typeof DeregisterEcsClusterRequestSchema>

export const DeregisterElasticIpRequestSchema = Type.Object(
  {
    ElasticIp: Type.Intersect([StringSchema, Type.Any({ description: 'The Elastic IP address.' })]),
  },
  { ref: 'DeregisterElasticIpRequest' },
)

export type DeregisterElasticIpRequest = Static<typeof DeregisterElasticIpRequestSchema>

export const DeregisterInstanceRequestSchema = Type.Object(
  { InstanceId: Type.Intersect([StringSchema, Type.Any({ description: 'The instance ID.' })]) },
  { ref: 'DeregisterInstanceRequest' },
)

export type DeregisterInstanceRequest = Static<typeof DeregisterInstanceRequestSchema>

export const DeregisterRdsDbInstanceRequestSchema = Type.Object(
  {
    RdsDbInstanceArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: "The Amazon RDS instance's ARN." }),
    ]),
  },
  { ref: 'DeregisterRdsDbInstanceRequest' },
)

export type DeregisterRdsDbInstanceRequest = Static<typeof DeregisterRdsDbInstanceRequestSchema>

export const DeregisterVolumeRequestSchema = Type.Object(
  {
    VolumeId: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The AWS OpsWorks Stacks volume ID, which is the GUID that AWS OpsWorks Stacks assigned to the instance when you registered the volume with the stack, not the Amazon EC2 volume ID.',
      }),
    ]),
  },
  { ref: 'DeregisterVolumeRequest' },
)

export type DeregisterVolumeRequest = Static<typeof DeregisterVolumeRequestSchema>

export const AgentVersionSchema = Type.Object(
  {
    Version: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The agent version.' })]),
    ),
    ConfigurationManager: Type.Optional(
      Type.Intersect([
        StackConfigurationManagerSchema,
        Type.Any({ description: 'The configuration manager.' }),
      ]),
    ),
  },
  { ref: 'AgentVersion', description: 'Describes an agent version.' },
)

export type AgentVersion = Static<typeof AgentVersionSchema>

export const AgentVersionsSchema = Type.Array(AgentVersionSchema, { ref: 'AgentVersions' })

export type AgentVersions = Static<typeof AgentVersionsSchema>

export const DescribeAgentVersionsResultSchema = Type.Object(
  {
    AgentVersions: Type.Optional(
      Type.Intersect([
        AgentVersionsSchema,
        Type.Any({
          description:
            'The agent versions for the specified stack or configuration manager. Note that this value is the complete version number, not the abbreviated number used by the console.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeAgentVersionsResult',
    description: 'Contains the response to a <code>DescribeAgentVersions</code> request.',
  },
)

export type DescribeAgentVersionsResult = Static<typeof DescribeAgentVersionsResultSchema>

export const DescribeAgentVersionsRequestSchema = Type.Object(
  {
    StackId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The stack ID.' })]),
    ),
    ConfigurationManager: Type.Optional(
      Type.Intersect([
        StackConfigurationManagerSchema,
        Type.Any({ description: 'The configuration manager.' }),
      ]),
    ),
  },
  { ref: 'DescribeAgentVersionsRequest' },
)

export type DescribeAgentVersionsRequest = Static<typeof DescribeAgentVersionsRequestSchema>

export const AppSchema = Type.Object(
  {
    AppId: Type.Optional(Type.Intersect([StringSchema, Type.Any({ description: 'The app ID.' })])),
    StackId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The app stack ID.' })]),
    ),
    Shortname: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: "The app's short name." })]),
    ),
    Name: Type.Optional(Type.Intersect([StringSchema, Type.Any({ description: 'The app name.' })])),
    Description: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'A description of the app.' })]),
    ),
    DataSources: Type.Optional(
      Type.Intersect([DataSourcesSchema, Type.Any({ description: "The app's data sources." })]),
    ),
    Type: Type.Optional(
      Type.Intersect([AppTypeSchema, Type.Any({ description: 'The app type.' })]),
    ),
    AppSource: Type.Optional(
      Type.Intersect([
        SourceSchema,
        Type.Any({
          description: 'A <code>Source</code> object that describes the app repository.',
        }),
      ]),
    ),
    Domains: Type.Optional(
      Type.Intersect([
        StringsSchema,
        Type.Any({
          description:
            "The app vhost settings with multiple domains separated by commas. For example: <code>'www.example.com, example.com'</code> ",
        }),
      ]),
    ),
    EnableSsl: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether to enable SSL for the app.' }),
      ]),
    ),
    SslConfiguration: Type.Optional(
      Type.Intersect([
        SslConfigurationSchema,
        Type.Any({
          description: 'An <code>SslConfiguration</code> object with the SSL configuration.',
        }),
      ]),
    ),
    Attributes: Type.Optional(
      Type.Intersect([AppAttributesSchema, Type.Any({ description: 'The stack attributes.' })]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'When the app was created.' })]),
    ),
    Environment: Type.Optional(
      Type.Intersect([
        EnvironmentVariablesSchema,
        Type.Any({
          description:
            '<p>An array of <code>EnvironmentVariable</code> objects that specify environment variables to be associated with the app. After you deploy the app, these variables are defined on the associated app server instances. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingapps-creating.html#workingapps-creating-environment"> Environment Variables</a>. </p> <note> <p>There is no specific limit on the number of environment variables. However, the size of the associated data structure - which includes the variable names, values, and protected flag values - cannot exceed 20 KB. This limit should accommodate most if not all use cases, but if you do exceed it, you will cause an exception (API) with an "Environment: is too large (maximum is 20 KB)" message.</p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'App', description: 'A description of the app.' },
)

export type App = Static<typeof AppSchema>

export const AppsSchema = Type.Array(AppSchema, { ref: 'Apps' })

export type Apps = Static<typeof AppsSchema>

export const DescribeAppsResultSchema = Type.Object(
  {
    Apps: Type.Optional(
      Type.Intersect([
        AppsSchema,
        Type.Any({
          description: 'An array of <code>App</code> objects that describe the specified apps. ',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeAppsResult',
    description: 'Contains the response to a <code>DescribeApps</code> request.',
  },
)

export type DescribeAppsResult = Static<typeof DescribeAppsResultSchema>

export const DescribeAppsRequestSchema = Type.Object(
  {
    StackId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The app stack ID. If you use this parameter, <code>DescribeApps</code> returns a description of the apps in the specified stack.',
        }),
      ]),
    ),
    AppIds: Type.Optional(
      Type.Intersect([
        StringsSchema,
        Type.Any({
          description:
            'An array of app IDs for the apps to be described. If you use this parameter, <code>DescribeApps</code> returns a description of the specified apps. Otherwise, it returns a description of every app.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeAppsRequest' },
)

export type DescribeAppsRequest = Static<typeof DescribeAppsRequestSchema>

export const DateTimeSchema = Type.String({ ref: 'DateTime' })

export type DateTime = Static<typeof DateTimeSchema>

export const CommandSchema = Type.Object(
  {
    CommandId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The command ID.' })]),
    ),
    InstanceId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ID of the instance where the command was executed.' }),
      ]),
    ),
    DeploymentId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The command deployment ID.' })]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'Date and time when the command was run.' }),
      ]),
    ),
    AcknowledgedAt: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'Date and time when the command was acknowledged.' }),
      ]),
    ),
    CompletedAt: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'Date when the command completed.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The command status:</p> <ul> <li> <p>failed</p> </li> <li> <p>successful</p> </li> <li> <p>skipped</p> </li> <li> <p>pending</p> </li> </ul>',
        }),
      ]),
    ),
    ExitCode: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'The command exit code.' })]),
    ),
    LogUrl: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The URL of the command log.' })]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The command type:</p> <ul> <li> <p> <code>configure</code> </p> </li> <li> <p> <code>deploy</code> </p> </li> <li> <p> <code>execute_recipes</code> </p> </li> <li> <p> <code>install_dependencies</code> </p> </li> <li> <p> <code>restart</code> </p> </li> <li> <p> <code>rollback</code> </p> </li> <li> <p> <code>setup</code> </p> </li> <li> <p> <code>start</code> </p> </li> <li> <p> <code>stop</code> </p> </li> <li> <p> <code>undeploy</code> </p> </li> <li> <p> <code>update_custom_cookbooks</code> </p> </li> <li> <p> <code>update_dependencies</code> </p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'Command', description: 'Describes a command.' },
)

export type Command = Static<typeof CommandSchema>

export const CommandsSchema = Type.Array(CommandSchema, { ref: 'Commands' })

export type Commands = Static<typeof CommandsSchema>

export const DescribeCommandsResultSchema = Type.Object(
  {
    Commands: Type.Optional(
      Type.Intersect([
        CommandsSchema,
        Type.Any({
          description:
            'An array of <code>Command</code> objects that describe each of the specified commands.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeCommandsResult',
    description: 'Contains the response to a <code>DescribeCommands</code> request.',
  },
)

export type DescribeCommandsResult = Static<typeof DescribeCommandsResultSchema>

export const DescribeCommandsRequestSchema = Type.Object(
  {
    DeploymentId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The deployment ID. If you include this parameter, <code>DescribeCommands</code> returns a description of the commands associated with the specified deployment.',
        }),
      ]),
    ),
    InstanceId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The instance ID. If you include this parameter, <code>DescribeCommands</code> returns a description of the commands associated with the specified instance.',
        }),
      ]),
    ),
    CommandIds: Type.Optional(
      Type.Intersect([
        StringsSchema,
        Type.Any({
          description:
            'An array of command IDs. If you include this parameter, <code>DescribeCommands</code> returns a description of the specified commands. Otherwise, it returns a description of every command.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeCommandsRequest' },
)

export type DescribeCommandsRequest = Static<typeof DescribeCommandsRequestSchema>

export const DeploymentSchema = Type.Object(
  {
    DeploymentId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The deployment ID.' })]),
    ),
    StackId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The stack ID.' })]),
    ),
    AppId: Type.Optional(Type.Intersect([StringSchema, Type.Any({ description: 'The app ID.' })])),
    CreatedAt: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'Date when the deployment was created.' }),
      ]),
    ),
    CompletedAt: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'Date when the deployment completed.' }),
      ]),
    ),
    Duration: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'The deployment duration.' })]),
    ),
    IamUserArn: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: "The user's IAM ARN." })]),
    ),
    Comment: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'A user-defined comment.' })]),
    ),
    Command: Type.Optional(
      Type.Intersect([
        DeploymentCommandSchema,
        Type.Any({ description: 'Used to specify a stack or deployment command.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The deployment status:</p> <ul> <li> <p>running</p> </li> <li> <p>successful</p> </li> <li> <p>failed</p> </li> </ul>',
        }),
      ]),
    ),
    CustomJson: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>A string that contains user-defined custom JSON. It can be used to override the corresponding default stack configuration attribute values for stack or to pass data to recipes. The string should be in the following format:</p> <p> <code>"{\\"key1\\": \\"value1\\", \\"key2\\": \\"value2\\",...}"</code> </p> <p>For more information on custom JSON, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingstacks-json.html">Use Custom JSON to Modify the Stack Configuration Attributes</a>.</p>',
        }),
      ]),
    ),
    InstanceIds: Type.Optional(
      Type.Intersect([
        StringsSchema,
        Type.Any({ description: 'The IDs of the target instances.' }),
      ]),
    ),
  },
  { ref: 'Deployment', description: 'Describes a deployment of a stack or app.' },
)

export type Deployment = Static<typeof DeploymentSchema>

export const DeploymentsSchema = Type.Array(DeploymentSchema, { ref: 'Deployments' })

export type Deployments = Static<typeof DeploymentsSchema>

export const DescribeDeploymentsResultSchema = Type.Object(
  {
    Deployments: Type.Optional(
      Type.Intersect([
        DeploymentsSchema,
        Type.Any({
          description: 'An array of <code>Deployment</code> objects that describe the deployments.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeDeploymentsResult',
    description: 'Contains the response to a <code>DescribeDeployments</code> request.',
  },
)

export type DescribeDeploymentsResult = Static<typeof DescribeDeploymentsResultSchema>

export const DescribeDeploymentsRequestSchema = Type.Object(
  {
    StackId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The stack ID. If you include this parameter, the command returns a description of the commands associated with the specified stack.',
        }),
      ]),
    ),
    AppId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The app ID. If you include this parameter, the command returns a description of the commands associated with the specified app.',
        }),
      ]),
    ),
    DeploymentIds: Type.Optional(
      Type.Intersect([
        StringsSchema,
        Type.Any({
          description:
            'An array of deployment IDs to be described. If you include this parameter, the command returns a description of the specified deployments. Otherwise, it returns a description of every deployment.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeDeploymentsRequest' },
)

export type DescribeDeploymentsRequest = Static<typeof DescribeDeploymentsRequestSchema>

export const EcsClusterSchema = Type.Object(
  {
    EcsClusterArn: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: "The cluster's ARN." })]),
    ),
    EcsClusterName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The cluster name.' })]),
    ),
    StackId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The stack ID.' })]),
    ),
    RegisteredAt: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description: 'The time and date that the cluster was registered with the stack.',
        }),
      ]),
    ),
  },
  { ref: 'EcsCluster', description: 'Describes a registered Amazon ECS cluster.' },
)

export type EcsCluster = Static<typeof EcsClusterSchema>

export const EcsClustersSchema = Type.Array(EcsClusterSchema, { ref: 'EcsClusters' })

export type EcsClusters = Static<typeof EcsClustersSchema>

export const DescribeEcsClustersResultSchema = Type.Object(
  {
    EcsClusters: Type.Optional(
      Type.Intersect([
        EcsClustersSchema,
        Type.Any({
          description:
            'A list of <code>EcsCluster</code> objects containing the cluster descriptions.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "If a paginated request does not return all of the remaining results, this parameter is set to a token that you can assign to the request object's <code>NextToken</code> parameter to retrieve the next set of results. If the previous paginated request returned all of the remaining results, this parameter is set to <code>null</code>.",
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeEcsClustersResult',
    description: 'Contains the response to a <code>DescribeEcsClusters</code> request.',
  },
)

export type DescribeEcsClustersResult = Static<typeof DescribeEcsClustersResultSchema>

export const DescribeEcsClustersRequestSchema = Type.Object(
  {
    EcsClusterArns: Type.Optional(
      Type.Intersect([
        StringsSchema,
        Type.Any({ description: 'A list of ARNs, one for each cluster to be described.' }),
      ]),
    ),
    StackId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A stack ID. <code>DescribeEcsClusters</code> returns a description of the cluster that is registered with the stack.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "If the previous paginated request did not return all of the remaining results, the response object's<code>NextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>DescribeEcsClusters</code> again and assign that token to the request object's <code>NextToken</code> parameter. If there are no remaining results, the previous response object's <code>NextToken</code> parameter is set to <code>null</code>.",
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'To receive a paginated response, use this parameter to specify the maximum number of results to be returned with a single call. If the number of available results exceeds this maximum, the response includes a <code>NextToken</code> value that you can assign to the <code>NextToken</code> request parameter to get the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeEcsClustersRequest' },
)

export type DescribeEcsClustersRequest = Static<typeof DescribeEcsClustersRequestSchema>

export const ElasticIpSchema = Type.Object(
  {
    Ip: Type.Optional(Type.Intersect([StringSchema, Type.Any({ description: 'The IP address.' })])),
    Name: Type.Optional(Type.Intersect([StringSchema, Type.Any({ description: 'The name.' })])),
    Domain: Type.Optional(Type.Intersect([StringSchema, Type.Any({ description: 'The domain.' })])),
    Region: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The AWS region. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html">Regions and Endpoints</a>.',
        }),
      ]),
    ),
    InstanceId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ID of the instance that the address is attached to.' }),
      ]),
    ),
  },
  { ref: 'ElasticIp', description: 'Describes an Elastic IP address.' },
)

export type ElasticIp = Static<typeof ElasticIpSchema>

export const ElasticIpsSchema = Type.Array(ElasticIpSchema, { ref: 'ElasticIps' })

export type ElasticIps = Static<typeof ElasticIpsSchema>

export const DescribeElasticIpsResultSchema = Type.Object(
  {
    ElasticIps: Type.Optional(
      Type.Intersect([
        ElasticIpsSchema,
        Type.Any({
          description:
            'An <code>ElasticIps</code> object that describes the specified Elastic IP addresses.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeElasticIpsResult',
    description: 'Contains the response to a <code>DescribeElasticIps</code> request.',
  },
)

export type DescribeElasticIpsResult = Static<typeof DescribeElasticIpsResultSchema>

export const DescribeElasticIpsRequestSchema = Type.Object(
  {
    InstanceId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The instance ID. If you include this parameter, <code>DescribeElasticIps</code> returns a description of the Elastic IP addresses associated with the specified instance.',
        }),
      ]),
    ),
    StackId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A stack ID. If you include this parameter, <code>DescribeElasticIps</code> returns a description of the Elastic IP addresses that are registered with the specified stack.',
        }),
      ]),
    ),
    Ips: Type.Optional(
      Type.Intersect([
        StringsSchema,
        Type.Any({
          description:
            'An array of Elastic IP addresses to be described. If you include this parameter, <code>DescribeElasticIps</code> returns a description of the specified Elastic IP addresses. Otherwise, it returns a description of every Elastic IP address.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeElasticIpsRequest' },
)

export type DescribeElasticIpsRequest = Static<typeof DescribeElasticIpsRequestSchema>

export const ElasticLoadBalancerSchema = Type.Object(
  {
    ElasticLoadBalancerName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: "The Elastic Load Balancing instance's name." }),
      ]),
    ),
    Region: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: "The instance's AWS region." })]),
    ),
    DnsName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: "The instance's public DNS name." })]),
    ),
    StackId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ID of the stack that the instance is associated with.' }),
      ]),
    ),
    LayerId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ID of the layer that the instance is attached to.' }),
      ]),
    ),
    VpcId: Type.Optional(Type.Intersect([StringSchema, Type.Any({ description: 'The VPC ID.' })])),
    AvailabilityZones: Type.Optional(
      Type.Intersect([StringsSchema, Type.Any({ description: 'A list of Availability Zones.' })]),
    ),
    SubnetIds: Type.Optional(
      Type.Intersect([
        StringsSchema,
        Type.Any({ description: 'A list of subnet IDs, if the stack is running in a VPC.' }),
      ]),
    ),
    Ec2InstanceIds: Type.Optional(
      Type.Intersect([
        StringsSchema,
        Type.Any({
          description:
            'A list of the EC2 instances that the Elastic Load Balancing instance is managing traffic for.',
        }),
      ]),
    ),
  },
  { ref: 'ElasticLoadBalancer', description: 'Describes an Elastic Load Balancing instance.' },
)

export type ElasticLoadBalancer = Static<typeof ElasticLoadBalancerSchema>

export const ElasticLoadBalancersSchema = Type.Array(ElasticLoadBalancerSchema, {
  ref: 'ElasticLoadBalancers',
})

export type ElasticLoadBalancers = Static<typeof ElasticLoadBalancersSchema>

export const DescribeElasticLoadBalancersResultSchema = Type.Object(
  {
    ElasticLoadBalancers: Type.Optional(
      Type.Intersect([
        ElasticLoadBalancersSchema,
        Type.Any({
          description:
            'A list of <code>ElasticLoadBalancer</code> objects that describe the specified Elastic Load Balancing instances.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeElasticLoadBalancersResult',
    description: 'Contains the response to a <code>DescribeElasticLoadBalancers</code> request.',
  },
)

export type DescribeElasticLoadBalancersResult = Static<
  typeof DescribeElasticLoadBalancersResultSchema
>

export const DescribeElasticLoadBalancersRequestSchema = Type.Object(
  {
    StackId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "A stack ID. The action describes the stack's Elastic Load Balancing instances.",
        }),
      ]),
    ),
    LayerIds: Type.Optional(
      Type.Intersect([
        StringsSchema,
        Type.Any({
          description:
            'A list of layer IDs. The action describes the Elastic Load Balancing instances for the specified layers.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeElasticLoadBalancersRequest' },
)

export type DescribeElasticLoadBalancersRequest = Static<
  typeof DescribeElasticLoadBalancersRequestSchema
>

export const ReportedOsSchema = Type.Object(
  {
    Family: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The operating system family.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The operating system name.' })]),
    ),
    Version: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The operating system version.' })]),
    ),
  },
  { ref: 'ReportedOs', description: "A registered instance's reported operating system." },
)

export type ReportedOs = Static<typeof ReportedOsSchema>

export const VirtualizationTypeSchema = Type.Union(
  [Type.Literal('paravirtual'), Type.Literal('hvm')],
  { ref: 'VirtualizationType' },
)

export type VirtualizationType = Static<typeof VirtualizationTypeSchema>

export const InstanceSchema = Type.Object(
  {
    AgentVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The agent version. This parameter is set to <code>INHERIT</code> if the instance inherits the default stack setting or to a a version number for a fixed agent version.',
        }),
      ]),
    ),
    AmiId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A custom AMI ID to be used to create the instance. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-custom-ami.html">Instances</a> ',
        }),
      ]),
    ),
    Architecture: Type.Optional(
      Type.Intersect([
        ArchitectureSchema,
        Type.Any({ description: 'The instance architecture: "i386" or "x86_64".' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: "The instance's Amazon Resource Number (ARN)." }),
      ]),
    ),
    AutoScalingType: Type.Optional(
      Type.Intersect([
        AutoScalingTypeSchema,
        Type.Any({ description: 'For load-based or time-based instances, the type.' }),
      ]),
    ),
    AvailabilityZone: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The instance Availability Zone. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html">Regions and Endpoints</a>.',
        }),
      ]),
    ),
    BlockDeviceMappings: Type.Optional(
      Type.Intersect([
        BlockDeviceMappingsSchema,
        Type.Any({
          description:
            "An array of <code>BlockDeviceMapping</code> objects that specify the instance's block device mappings.",
        }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The time that the instance was created.' }),
      ]),
    ),
    EbsOptimized: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether this is an Amazon EBS-optimized instance.' }),
      ]),
    ),
    Ec2InstanceId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ID of the associated Amazon EC2 instance.' }),
      ]),
    ),
    EcsClusterArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: "For container instances, the Amazon ECS cluster's ARN." }),
      ]),
    ),
    EcsContainerInstanceArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: "For container instances, the instance's ARN." }),
      ]),
    ),
    ElasticIp: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The instance <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/elastic-ip-addresses-eip.html">Elastic IP address </a>.',
        }),
      ]),
    ),
    Hostname: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The instance host name.' })]),
    ),
    InfrastructureClass: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'For registered instances, the infrastructure class: <code>ec2</code> or <code>on-premises</code>.',
        }),
      ]),
    ),
    InstallUpdatesOnBoot: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Whether to install operating system and package updates when the instance boots. The default value is <code>true</code>. If this value is set to <code>false</code>, you must then update your instances manually by using <a>CreateDeployment</a> to run the <code>update_dependencies</code> stack command or by manually running <code>yum</code> (Amazon Linux) or <code>apt-get</code> (Ubuntu) on the instances. </p> <note> <p>We strongly recommend using the default value of <code>true</code>, to ensure that your instances have the latest security updates.</p> </note>',
        }),
      ]),
    ),
    InstanceId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The instance ID.' })]),
    ),
    InstanceProfileArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The ARN of the instance\'s IAM profile. For more information about IAM ARNs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">Using Identifiers</a>.',
        }),
      ]),
    ),
    InstanceType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The instance type, such as <code>t2.micro</code>.' }),
      ]),
    ),
    LastServiceErrorId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The ID of the last service error. For more information, call <a>DescribeServiceErrors</a>.',
        }),
      ]),
    ),
    LayerIds: Type.Optional(
      Type.Intersect([
        StringsSchema,
        Type.Any({ description: 'An array containing the instance layer IDs.' }),
      ]),
    ),
    Os: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: "The instance's operating system." })]),
    ),
    Platform: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: "The instance's platform." })]),
    ),
    PrivateDns: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: "The instance's private DNS name." })]),
    ),
    PrivateIp: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: "The instance's private IP address." }),
      ]),
    ),
    PublicDns: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The instance public DNS name.' })]),
    ),
    PublicIp: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The instance public IP address.' })]),
    ),
    RegisteredBy: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'For registered instances, who performed the registration.' }),
      ]),
    ),
    ReportedAgentVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: "The instance's reported AWS OpsWorks Stacks agent version." }),
      ]),
    ),
    ReportedOs: Type.Optional(
      Type.Intersect([
        ReportedOsSchema,
        Type.Any({ description: 'For registered instances, the reported operating system.' }),
      ]),
    ),
    RootDeviceType: Type.Optional(
      Type.Intersect([
        RootDeviceTypeSchema,
        Type.Any({
          description:
            'The instance\'s root device type. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ComponentsAMIs.html#storage-for-the-root-device">Storage for the Root Device</a>.',
        }),
      ]),
    ),
    RootDeviceVolumeId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The root device volume ID.' })]),
    ),
    SecurityGroupIds: Type.Optional(
      Type.Intersect([
        StringsSchema,
        Type.Any({ description: 'An array containing the instance security group IDs.' }),
      ]),
    ),
    SshHostDsaKeyFingerprint: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: "The SSH key's Deep Security Agent (DSA) fingerprint." }),
      ]),
    ),
    SshHostRsaKeyFingerprint: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: "The SSH key's RSA fingerprint." })]),
    ),
    SshKeyName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: "The instance's Amazon EC2 key-pair name." }),
      ]),
    ),
    StackId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The stack ID.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The instance status:</p> <ul> <li> <p> <code>booting</code> </p> </li> <li> <p> <code>connection_lost</code> </p> </li> <li> <p> <code>online</code> </p> </li> <li> <p> <code>pending</code> </p> </li> <li> <p> <code>rebooting</code> </p> </li> <li> <p> <code>requested</code> </p> </li> <li> <p> <code>running_setup</code> </p> </li> <li> <p> <code>setup_failed</code> </p> </li> <li> <p> <code>shutting_down</code> </p> </li> <li> <p> <code>start_failed</code> </p> </li> <li> <p> <code>stop_failed</code> </p> </li> <li> <p> <code>stopped</code> </p> </li> <li> <p> <code>stopping</code> </p> </li> <li> <p> <code>terminated</code> </p> </li> <li> <p> <code>terminating</code> </p> </li> </ul>',
        }),
      ]),
    ),
    SubnetId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The instance's subnet ID; applicable only if the stack is running in a VPC.",
        }),
      ]),
    ),
    Tenancy: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The instance's tenancy option, such as <code>dedicated</code> or <code>host</code>.",
        }),
      ]),
    ),
    VirtualizationType: Type.Optional(
      Type.Intersect([
        VirtualizationTypeSchema,
        Type.Any({
          description:
            "The instance's virtualization type: <code>paravirtual</code> or <code>hvm</code>.",
        }),
      ]),
    ),
  },
  { ref: 'Instance', description: 'Describes an instance.' },
)

export type Instance = Static<typeof InstanceSchema>

export const InstancesSchema = Type.Array(InstanceSchema, { ref: 'Instances' })

export type Instances = Static<typeof InstancesSchema>

export const DescribeInstancesResultSchema = Type.Object(
  {
    Instances: Type.Optional(
      Type.Intersect([
        InstancesSchema,
        Type.Any({
          description: 'An array of <code>Instance</code> objects that describe the instances.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeInstancesResult',
    description: 'Contains the response to a <code>DescribeInstances</code> request.',
  },
)

export type DescribeInstancesResult = Static<typeof DescribeInstancesResultSchema>

export const DescribeInstancesRequestSchema = Type.Object(
  {
    StackId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A stack ID. If you use this parameter, <code>DescribeInstances</code> returns descriptions of the instances associated with the specified stack.',
        }),
      ]),
    ),
    LayerId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A layer ID. If you use this parameter, <code>DescribeInstances</code> returns descriptions of the instances associated with the specified layer.',
        }),
      ]),
    ),
    InstanceIds: Type.Optional(
      Type.Intersect([
        StringsSchema,
        Type.Any({
          description:
            'An array of instance IDs to be described. If you use this parameter, <code>DescribeInstances</code> returns a description of the specified instances. Otherwise, it returns a description of every instance.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeInstancesRequest' },
)

export type DescribeInstancesRequest = Static<typeof DescribeInstancesRequestSchema>

export const LayerSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Number (ARN) of a layer.' }),
      ]),
    ),
    StackId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The layer stack ID.' })]),
    ),
    LayerId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The layer ID.' })]),
    ),
    Type: Type.Optional(
      Type.Intersect([LayerTypeSchema, Type.Any({ description: 'The layer type.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The layer name.' })]),
    ),
    Shortname: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The layer short name.' })]),
    ),
    Attributes: Type.Optional(
      Type.Intersect([
        LayerAttributesSchema,
        Type.Any({
          description:
            "<p>The layer attributes.</p> <p>For the <code>HaproxyStatsPassword</code>, <code>MysqlRootPassword</code>, and <code>GangliaPassword</code> attributes, AWS OpsWorks Stacks returns <code>*****FILTERED*****</code> instead of the actual value</p> <p>For an ECS Cluster layer, AWS OpsWorks Stacks the <code>EcsClusterArn</code> attribute is set to the cluster's ARN.</p>",
        }),
      ]),
    ),
    CloudWatchLogsConfiguration: Type.Optional(
      Type.Intersect([
        CloudWatchLogsConfigurationSchema,
        Type.Any({
          description: 'The Amazon CloudWatch Logs configuration settings for the layer.',
        }),
      ]),
    ),
    CustomInstanceProfileArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The ARN of the default IAM profile to be used for the layer\'s EC2 instances. For more information about IAM ARNs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">Using Identifiers</a>.',
        }),
      ]),
    ),
    CustomJson: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "A JSON formatted string containing the layer's custom stack configuration and deployment attributes.",
        }),
      ]),
    ),
    CustomSecurityGroupIds: Type.Optional(
      Type.Intersect([
        StringsSchema,
        Type.Any({ description: "An array containing the layer's custom security group IDs." }),
      ]),
    ),
    DefaultSecurityGroupNames: Type.Optional(
      Type.Intersect([
        StringsSchema,
        Type.Any({ description: "An array containing the layer's security group names." }),
      ]),
    ),
    Packages: Type.Optional(
      Type.Intersect([
        StringsSchema,
        Type.Any({
          description:
            "An array of <code>Package</code> objects that describe the layer's packages.",
        }),
      ]),
    ),
    VolumeConfigurations: Type.Optional(
      Type.Intersect([
        VolumeConfigurationsSchema,
        Type.Any({
          description:
            "A <code>VolumeConfigurations</code> object that describes the layer's Amazon EBS volumes.",
        }),
      ]),
    ),
    EnableAutoHealing: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether auto healing is disabled for the layer.' }),
      ]),
    ),
    AutoAssignElasticIps: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Whether to automatically assign an <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/elastic-ip-addresses-eip.html">Elastic IP address</a> to the layer\'s instances. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinglayers-basics-edit.html">How to Edit a Layer</a>.',
        }),
      ]),
    ),
    AutoAssignPublicIps: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'For stacks that are running in a VPC, whether to automatically assign a public IP address to the layer\'s instances. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinglayers-basics-edit.html">How to Edit a Layer</a>.',
        }),
      ]),
    ),
    DefaultRecipes: Type.Optional(
      Type.Intersect([
        RecipesSchema,
        Type.Any({
          description:
            "<p>AWS OpsWorks Stacks supports five lifecycle events: <b>setup</b>, <b>configuration</b>, <b>deploy</b>, <b>undeploy</b>, and <b>shutdown</b>. For each layer, AWS OpsWorks Stacks runs a set of standard recipes for each event. You can also provide custom recipes for any or all layers and events. AWS OpsWorks Stacks runs custom event recipes after the standard recipes. <code>LayerCustomRecipes</code> specifies the custom recipes for a particular layer to be run in response to each of the five events.</p> <p>To specify a recipe, use the cookbook's directory name in the repository followed by two colons and the recipe name, which is the recipe's file name without the <code>.rb</code> extension. For example: <code>phpapp2::dbsetup</code> specifies the <code>dbsetup.rb</code> recipe in the repository's <code>phpapp2</code> folder.</p>",
        }),
      ]),
    ),
    CustomRecipes: Type.Optional(
      Type.Intersect([
        RecipesSchema,
        Type.Any({
          description:
            "A <code>LayerCustomRecipes</code> object that specifies the layer's custom recipes.",
        }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'Date when the layer was created.' }),
      ]),
    ),
    InstallUpdatesOnBoot: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Whether to install operating system and package updates when the instance boots. The default value is <code>true</code>. If this value is set to <code>false</code>, you must then update your instances manually by using <a>CreateDeployment</a> to run the <code>update_dependencies</code> stack command or manually running <code>yum</code> (Amazon Linux) or <code>apt-get</code> (Ubuntu) on the instances. </p> <note> <p>We strongly recommend using the default value of <code>true</code>, to ensure that your instances have the latest security updates.</p> </note>',
        }),
      ]),
    ),
    UseEbsOptimizedInstances: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether the layer uses Amazon EBS-optimized instances.' }),
      ]),
    ),
    LifecycleEventConfiguration: Type.Optional(
      Type.Intersect([
        LifecycleEventConfigurationSchema,
        Type.Any({
          description:
            'A <code>LifeCycleEventConfiguration</code> object that specifies the Shutdown event configuration.',
        }),
      ]),
    ),
  },
  { ref: 'Layer', description: 'Describes a layer.' },
)

export type Layer = Static<typeof LayerSchema>

export const LayersSchema = Type.Array(LayerSchema, { ref: 'Layers' })

export type Layers = Static<typeof LayersSchema>

export const DescribeLayersResultSchema = Type.Object(
  {
    Layers: Type.Optional(
      Type.Intersect([
        LayersSchema,
        Type.Any({
          description: 'An array of <code>Layer</code> objects that describe the layers.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeLayersResult',
    description: 'Contains the response to a <code>DescribeLayers</code> request.',
  },
)

export type DescribeLayersResult = Static<typeof DescribeLayersResultSchema>

export const DescribeLayersRequestSchema = Type.Object(
  {
    StackId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The stack ID.' })]),
    ),
    LayerIds: Type.Optional(
      Type.Intersect([
        StringsSchema,
        Type.Any({
          description:
            'An array of layer IDs that specify the layers to be described. If you omit this parameter, <code>DescribeLayers</code> returns a description of every layer in the specified stack.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeLayersRequest' },
)

export type DescribeLayersRequest = Static<typeof DescribeLayersRequestSchema>

export const MinuteSchema = Type.Integer({ ref: 'Minute', minimum: 1, maximum: 100 })

export type Minute = Static<typeof MinuteSchema>

export const DoubleSchema = Type.Number({ ref: 'Double' })

export type Double = Static<typeof DoubleSchema>

export const AutoScalingThresholdsSchema = Type.Object(
  {
    InstanceCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The number of instances to add or remove when the load exceeds a threshold.',
        }),
      ]),
    ),
    ThresholdsWaitTime: Type.Optional(
      Type.Intersect([
        MinuteSchema,
        Type.Any({
          description:
            'The amount of time, in minutes, that the load must exceed a threshold before more instances are added or removed.',
        }),
      ]),
    ),
    IgnoreMetricsTime: Type.Optional(
      Type.Intersect([
        MinuteSchema,
        Type.Any({
          description:
            "The amount of time (in minutes) after a scaling event occurs that AWS OpsWorks Stacks should ignore metrics and suppress additional scaling events. For example, AWS OpsWorks Stacks adds new instances following an upscaling event but the instances won't start reducing the load until they have been booted and configured. There is no point in raising additional scaling events during that operation, which typically takes several minutes. <code>IgnoreMetricsTime</code> allows you to direct AWS OpsWorks Stacks to suppress scaling events long enough to get the new instances online.",
        }),
      ]),
    ),
    CpuThreshold: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            'The CPU utilization threshold, as a percent of the available CPU. A value of -1 disables the threshold.',
        }),
      ]),
    ),
    MemoryThreshold: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            'The memory utilization threshold, as a percent of the available memory. A value of -1 disables the threshold.',
        }),
      ]),
    ),
    LoadThreshold: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            'The load threshold. A value of -1 disables the threshold. For more information about how load is computed, see <a href="http://en.wikipedia.org/wiki/Load_%28computing%29">Load (computing)</a>.',
        }),
      ]),
    ),
    Alarms: Type.Optional(
      Type.Intersect([
        StringsSchema,
        Type.Any({
          description:
            '<p>Custom Cloudwatch auto scaling alarms, to be used as thresholds. This parameter takes a list of up to five alarm names, which are case sensitive and must be in the same region as the stack.</p> <note> <p>To use custom alarms, you must update your service role to allow <code>cloudwatch:DescribeAlarms</code>. You can either have AWS OpsWorks Stacks update the role for you when you first use this feature or you can edit the role manually. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-servicerole.html">Allowing AWS OpsWorks Stacks to Act on Your Behalf</a>.</p> </note>',
        }),
      ]),
    ),
  },
  {
    ref: 'AutoScalingThresholds',
    description:
      'Describes a load-based auto scaling upscaling or downscaling threshold configuration, which specifies when AWS OpsWorks Stacks starts or stops load-based instances.',
  },
)

export type AutoScalingThresholds = Static<typeof AutoScalingThresholdsSchema>

export const LoadBasedAutoScalingConfigurationSchema = Type.Object(
  {
    LayerId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The layer ID.' })]),
    ),
    Enable: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether load-based auto scaling is enabled for the layer.' }),
      ]),
    ),
    UpScaling: Type.Optional(
      Type.Intersect([
        AutoScalingThresholdsSchema,
        Type.Any({
          description:
            'An <code>AutoScalingThresholds</code> object that describes the upscaling configuration, which defines how and when AWS OpsWorks Stacks increases the number of instances.',
        }),
      ]),
    ),
    DownScaling: Type.Optional(
      Type.Intersect([
        AutoScalingThresholdsSchema,
        Type.Any({
          description:
            'An <code>AutoScalingThresholds</code> object that describes the downscaling configuration, which defines how and when AWS OpsWorks Stacks reduces the number of instances.',
        }),
      ]),
    ),
  },
  {
    ref: 'LoadBasedAutoScalingConfiguration',
    description: "Describes a layer's load-based auto scaling configuration.",
  },
)

export type LoadBasedAutoScalingConfiguration = Static<
  typeof LoadBasedAutoScalingConfigurationSchema
>

export const LoadBasedAutoScalingConfigurationsSchema = Type.Array(
  LoadBasedAutoScalingConfigurationSchema,
  { ref: 'LoadBasedAutoScalingConfigurations' },
)

export type LoadBasedAutoScalingConfigurations = Static<
  typeof LoadBasedAutoScalingConfigurationsSchema
>

export const DescribeLoadBasedAutoScalingResultSchema = Type.Object(
  {
    LoadBasedAutoScalingConfigurations: Type.Optional(
      Type.Intersect([
        LoadBasedAutoScalingConfigurationsSchema,
        Type.Any({
          description:
            "An array of <code>LoadBasedAutoScalingConfiguration</code> objects that describe each layer's configuration.",
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeLoadBasedAutoScalingResult',
    description: 'Contains the response to a <code>DescribeLoadBasedAutoScaling</code> request.',
  },
)

export type DescribeLoadBasedAutoScalingResult = Static<
  typeof DescribeLoadBasedAutoScalingResultSchema
>

export const DescribeLoadBasedAutoScalingRequestSchema = Type.Object(
  {
    LayerIds: Type.Intersect([StringsSchema, Type.Any({ description: 'An array of layer IDs.' })]),
  },
  { ref: 'DescribeLoadBasedAutoScalingRequest' },
)

export type DescribeLoadBasedAutoScalingRequest = Static<
  typeof DescribeLoadBasedAutoScalingRequestSchema
>

export const SelfUserProfileSchema = Type.Object(
  {
    IamUserArn: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: "The user's IAM ARN." })]),
    ),
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: "The user's name." })]),
    ),
    SshUsername: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: "The user's SSH user name." })]),
    ),
    SshPublicKey: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: "The user's SSH public key." })]),
    ),
  },
  { ref: 'SelfUserProfile', description: "Describes a user's SSH information." },
)

export type SelfUserProfile = Static<typeof SelfUserProfileSchema>

export const DescribeMyUserProfileResultSchema = Type.Object(
  {
    UserProfile: Type.Optional(
      Type.Intersect([
        SelfUserProfileSchema,
        Type.Any({
          description:
            "A <code>UserProfile</code> object that describes the user's SSH information.",
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeMyUserProfileResult',
    description: 'Contains the response to a <code>DescribeMyUserProfile</code> request.',
  },
)

export type DescribeMyUserProfileResult = Static<typeof DescribeMyUserProfileResultSchema>

export const OperatingSystemConfigurationManagerSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the configuration manager, which is Chef.' }),
      ]),
    ),
    Version: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The versions of the configuration manager that are supported by an operating system.',
        }),
      ]),
    ),
  },
  {
    ref: 'OperatingSystemConfigurationManager',
    description:
      'A block that contains information about the configuration manager (Chef) and the versions of the configuration manager that are supported for an operating system.',
  },
)

export type OperatingSystemConfigurationManager = Static<
  typeof OperatingSystemConfigurationManagerSchema
>

export const OperatingSystemConfigurationManagersSchema = Type.Array(
  OperatingSystemConfigurationManagerSchema,
  { ref: 'OperatingSystemConfigurationManagers' },
)

export type OperatingSystemConfigurationManagers = Static<
  typeof OperatingSystemConfigurationManagersSchema
>

export const OperatingSystemSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the operating system, such as <code>Amazon Linux 2018.03</code>.',
        }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The ID of a supported operating system, such as <code>Amazon Linux 2018.03</code>.',
        }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The type of a supported operating system, either <code>Linux</code> or <code>Windows</code>.',
        }),
      ]),
    ),
    ConfigurationManagers: Type.Optional(
      Type.Intersect([
        OperatingSystemConfigurationManagersSchema,
        Type.Any({
          description:
            'Supported configuration manager name and versions for an AWS OpsWorks Stacks operating system.',
        }),
      ]),
    ),
    ReportedName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A short name for the operating system manufacturer.' }),
      ]),
    ),
    ReportedVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The version of the operating system, including the release and edition, if applicable.',
        }),
      ]),
    ),
    Supported: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Indicates that an operating system is not supported for new instances.',
        }),
      ]),
    ),
  },
  {
    ref: 'OperatingSystem',
    description: 'Describes supported operating systems in AWS OpsWorks Stacks.',
  },
)

export type OperatingSystem = Static<typeof OperatingSystemSchema>

export const OperatingSystemsSchema = Type.Array(OperatingSystemSchema, { ref: 'OperatingSystems' })

export type OperatingSystems = Static<typeof OperatingSystemsSchema>

export const DescribeOperatingSystemsResponseSchema = Type.Object(
  {
    OperatingSystems: Type.Optional(
      Type.Intersect([
        OperatingSystemsSchema,
        Type.Any({
          description:
            'Contains information in response to a <code>DescribeOperatingSystems</code> request.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeOperatingSystemsResponse',
    description: 'The response to a <code>DescribeOperatingSystems</code> request.',
  },
)

export type DescribeOperatingSystemsResponse = Static<typeof DescribeOperatingSystemsResponseSchema>

export const PermissionSchema = Type.Object(
  {
    StackId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'A stack ID.' })]),
    ),
    IamUserArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) for an AWS Identity and Access Management (IAM) role. For more information about IAM ARNs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">Using Identifiers</a>.',
        }),
      ]),
    ),
    AllowSsh: Type.Optional(
      Type.Intersect([BooleanSchema, Type.Any({ description: 'Whether the user can use SSH.' })]),
    ),
    AllowSudo: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether the user can use <b>sudo</b>.' }),
      ]),
    ),
    Level: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The user\'s permission level, which must be the following:</p> <ul> <li> <p> <code>deny</code> </p> </li> <li> <p> <code>show</code> </p> </li> <li> <p> <code>deploy</code> </p> </li> <li> <p> <code>manage</code> </p> </li> <li> <p> <code>iam_only</code> </p> </li> </ul> <p>For more information on the permissions associated with these levels, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a> </p>',
        }),
      ]),
    ),
  },
  { ref: 'Permission', description: 'Describes stack or user permissions.' },
)

export type Permission = Static<typeof PermissionSchema>

export const PermissionsSchema = Type.Array(PermissionSchema, { ref: 'Permissions' })

export type Permissions = Static<typeof PermissionsSchema>

export const DescribePermissionsResultSchema = Type.Object(
  {
    Permissions: Type.Optional(
      Type.Intersect([
        PermissionsSchema,
        Type.Any({
          description:
            "<p>An array of <code>Permission</code> objects that describe the stack permissions.</p> <ul> <li> <p>If the request object contains only a stack ID, the array contains a <code>Permission</code> object with permissions for each of the stack IAM ARNs.</p> </li> <li> <p>If the request object contains only an IAM ARN, the array contains a <code>Permission</code> object with permissions for each of the user's stack IDs.</p> </li> <li> <p>If the request contains a stack ID and an IAM ARN, the array contains a single <code>Permission</code> object with permissions for the specified stack and IAM ARN.</p> </li> </ul>",
        }),
      ]),
    ),
  },
  {
    ref: 'DescribePermissionsResult',
    description: 'Contains the response to a <code>DescribePermissions</code> request.',
  },
)

export type DescribePermissionsResult = Static<typeof DescribePermissionsResultSchema>

export const DescribePermissionsRequestSchema = Type.Object(
  {
    IamUserArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The user\'s IAM ARN. This can also be a federated user\'s ARN. For more information about IAM ARNs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">Using Identifiers</a>.',
        }),
      ]),
    ),
    StackId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The stack ID.' })]),
    ),
  },
  { ref: 'DescribePermissionsRequest' },
)

export type DescribePermissionsRequest = Static<typeof DescribePermissionsRequestSchema>

export const RaidArraySchema = Type.Object(
  {
    RaidArrayId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The array ID.' })]),
    ),
    InstanceId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The instance ID.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The array name.' })]),
    ),
    RaidLevel: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The <a href="http://en.wikipedia.org/wiki/Standard_RAID_levels">RAID level</a>.',
        }),
      ]),
    ),
    NumberOfDisks: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of disks in the array.' }),
      ]),
    ),
    Size: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: "The array's size." })]),
    ),
    Device: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: "The array's Linux device. For example /dev/mdadm0." }),
      ]),
    ),
    MountPoint: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: "The array's mount point." })]),
    ),
    AvailabilityZone: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The array\'s Availability Zone. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html">Regions and Endpoints</a>.',
        }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'When the RAID array was created.' }),
      ]),
    ),
    StackId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The stack ID.' })]),
    ),
    VolumeType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The volume type, standard or PIOPS.' }),
      ]),
    ),
    Iops: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'For PIOPS volumes, the IOPS per disk.' }),
      ]),
    ),
  },
  { ref: 'RaidArray', description: "Describes an instance's RAID array." },
)

export type RaidArray = Static<typeof RaidArraySchema>

export const RaidArraysSchema = Type.Array(RaidArraySchema, { ref: 'RaidArrays' })

export type RaidArrays = Static<typeof RaidArraysSchema>

export const DescribeRaidArraysResultSchema = Type.Object(
  {
    RaidArrays: Type.Optional(
      Type.Intersect([
        RaidArraysSchema,
        Type.Any({
          description: 'A <code>RaidArrays</code> object that describes the specified RAID arrays.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeRaidArraysResult',
    description: 'Contains the response to a <code>DescribeRaidArrays</code> request.',
  },
)

export type DescribeRaidArraysResult = Static<typeof DescribeRaidArraysResultSchema>

export const DescribeRaidArraysRequestSchema = Type.Object(
  {
    InstanceId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The instance ID. If you use this parameter, <code>DescribeRaidArrays</code> returns descriptions of the RAID arrays associated with the specified instance. ',
        }),
      ]),
    ),
    StackId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The stack ID.' })]),
    ),
    RaidArrayIds: Type.Optional(
      Type.Intersect([
        StringsSchema,
        Type.Any({
          description:
            'An array of RAID array IDs. If you use this parameter, <code>DescribeRaidArrays</code> returns descriptions of the specified arrays. Otherwise, it returns a description of every array.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeRaidArraysRequest' },
)

export type DescribeRaidArraysRequest = Static<typeof DescribeRaidArraysRequestSchema>

export const RdsDbInstanceSchema = Type.Object(
  {
    RdsDbInstanceArn: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: "The instance's ARN." })]),
    ),
    DbInstanceIdentifier: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The DB instance identifier.' })]),
    ),
    DbUser: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The master user name.' })]),
    ),
    DbPassword: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'AWS OpsWorks Stacks returns <code>*****FILTERED*****</code> instead of the actual value.',
        }),
      ]),
    ),
    Region: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: "The instance's AWS region." })]),
    ),
    Address: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: "The instance's address." })]),
    ),
    Engine: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: "The instance's database engine." })]),
    ),
    StackId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ID of the stack with which the instance is registered.' }),
      ]),
    ),
    MissingOnRds: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Set to <code>true</code> if AWS OpsWorks Stacks is unable to discover the Amazon RDS instance. AWS OpsWorks Stacks attempts to discover the instance only once. If this value is set to <code>true</code>, you must deregister the instance, and then register it again.',
        }),
      ]),
    ),
  },
  { ref: 'RdsDbInstance', description: 'Describes an Amazon RDS instance.' },
)

export type RdsDbInstance = Static<typeof RdsDbInstanceSchema>

export const RdsDbInstancesSchema = Type.Array(RdsDbInstanceSchema, { ref: 'RdsDbInstances' })

export type RdsDbInstances = Static<typeof RdsDbInstancesSchema>

export const DescribeRdsDbInstancesResultSchema = Type.Object(
  {
    RdsDbInstances: Type.Optional(
      Type.Intersect([
        RdsDbInstancesSchema,
        Type.Any({
          description:
            'An a array of <code>RdsDbInstance</code> objects that describe the instances.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeRdsDbInstancesResult',
    description: 'Contains the response to a <code>DescribeRdsDbInstances</code> request.',
  },
)

export type DescribeRdsDbInstancesResult = Static<typeof DescribeRdsDbInstancesResultSchema>

export const DescribeRdsDbInstancesRequestSchema = Type.Object(
  {
    StackId: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The ID of the stack with which the instances are registered. The operation returns descriptions of all registered Amazon RDS instances.',
      }),
    ]),
    RdsDbInstanceArns: Type.Optional(
      Type.Intersect([
        StringsSchema,
        Type.Any({ description: 'An array containing the ARNs of the instances to be described.' }),
      ]),
    ),
  },
  { ref: 'DescribeRdsDbInstancesRequest' },
)

export type DescribeRdsDbInstancesRequest = Static<typeof DescribeRdsDbInstancesRequestSchema>

export const ServiceErrorSchema = Type.Object(
  {
    ServiceErrorId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The error ID.' })]),
    ),
    StackId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The stack ID.' })]),
    ),
    InstanceId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The instance ID.' })]),
    ),
    Type: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The error type.' })]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A message that describes the error.' }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([DateTimeSchema, Type.Any({ description: 'When the error occurred.' })]),
    ),
  },
  { ref: 'ServiceError', description: 'Describes an AWS OpsWorks Stacks service error.' },
)

export type ServiceError = Static<typeof ServiceErrorSchema>

export const ServiceErrorsSchema = Type.Array(ServiceErrorSchema, { ref: 'ServiceErrors' })

export type ServiceErrors = Static<typeof ServiceErrorsSchema>

export const DescribeServiceErrorsResultSchema = Type.Object(
  {
    ServiceErrors: Type.Optional(
      Type.Intersect([
        ServiceErrorsSchema,
        Type.Any({
          description:
            'An array of <code>ServiceError</code> objects that describe the specified service errors.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeServiceErrorsResult',
    description: 'Contains the response to a <code>DescribeServiceErrors</code> request.',
  },
)

export type DescribeServiceErrorsResult = Static<typeof DescribeServiceErrorsResultSchema>

export const DescribeServiceErrorsRequestSchema = Type.Object(
  {
    StackId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The stack ID. If you use this parameter, <code>DescribeServiceErrors</code> returns descriptions of the errors associated with the specified stack.',
        }),
      ]),
    ),
    InstanceId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The instance ID. If you use this parameter, <code>DescribeServiceErrors</code> returns descriptions of the errors associated with the specified instance.',
        }),
      ]),
    ),
    ServiceErrorIds: Type.Optional(
      Type.Intersect([
        StringsSchema,
        Type.Any({
          description:
            'An array of service error IDs. If you use this parameter, <code>DescribeServiceErrors</code> returns descriptions of the specified errors. Otherwise, it returns a description of every error.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeServiceErrorsRequest' },
)

export type DescribeServiceErrorsRequest = Static<typeof DescribeServiceErrorsRequestSchema>

export const ParametersSchema = Type.Record(Type.String(), StringSchema, { ref: 'Parameters' })

export type Parameters = Static<typeof ParametersSchema>

export const DescribeStackProvisioningParametersResultSchema = Type.Object(
  {
    AgentInstallerUrl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: "The AWS OpsWorks Stacks agent installer's URL." }),
      ]),
    ),
    Parameters: Type.Optional(
      Type.Intersect([
        ParametersSchema,
        Type.Any({ description: 'An embedded object that contains the provisioning parameters.' }),
      ]),
    ),
  },
  {
    ref: 'DescribeStackProvisioningParametersResult',
    description:
      'Contains the response to a <code>DescribeStackProvisioningParameters</code> request.',
  },
)

export type DescribeStackProvisioningParametersResult = Static<
  typeof DescribeStackProvisioningParametersResultSchema
>

export const DescribeStackProvisioningParametersRequestSchema = Type.Object(
  { StackId: Type.Intersect([StringSchema, Type.Any({ description: 'The stack ID.' })]) },
  { ref: 'DescribeStackProvisioningParametersRequest' },
)

export type DescribeStackProvisioningParametersRequest = Static<
  typeof DescribeStackProvisioningParametersRequestSchema
>

export const InstancesCountSchema = Type.Object(
  {
    Assigning: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of instances in the Assigning state.' }),
      ]),
    ),
    Booting: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of instances with <code>booting</code> status.' }),
      ]),
    ),
    ConnectionLost: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: 'The number of instances with <code>connection_lost</code> status.',
        }),
      ]),
    ),
    Deregistering: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of instances in the Deregistering state.' }),
      ]),
    ),
    Online: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of instances with <code>online</code> status.' }),
      ]),
    ),
    Pending: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of instances with <code>pending</code> status.' }),
      ]),
    ),
    Rebooting: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of instances with <code>rebooting</code> status.' }),
      ]),
    ),
    Registered: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of instances in the Registered state.' }),
      ]),
    ),
    Registering: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of instances in the Registering state.' }),
      ]),
    ),
    Requested: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of instances with <code>requested</code> status.' }),
      ]),
    ),
    RunningSetup: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: 'The number of instances with <code>running_setup</code> status.',
        }),
      ]),
    ),
    SetupFailed: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of instances with <code>setup_failed</code> status.' }),
      ]),
    ),
    ShuttingDown: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: 'The number of instances with <code>shutting_down</code> status.',
        }),
      ]),
    ),
    StartFailed: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of instances with <code>start_failed</code> status.' }),
      ]),
    ),
    StopFailed: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of instances with <code>stop_failed</code> status.' }),
      ]),
    ),
    Stopped: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of instances with <code>stopped</code> status.' }),
      ]),
    ),
    Stopping: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of instances with <code>stopping</code> status.' }),
      ]),
    ),
    Terminated: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of instances with <code>terminated</code> status.' }),
      ]),
    ),
    Terminating: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of instances with <code>terminating</code> status.' }),
      ]),
    ),
    Unassigning: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of instances in the Unassigning state.' }),
      ]),
    ),
  },
  {
    ref: 'InstancesCount',
    description: 'Describes how many instances a stack has for each status.',
  },
)

export type InstancesCount = Static<typeof InstancesCountSchema>

export const StackSummarySchema = Type.Object(
  {
    StackId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The stack ID.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The stack name.' })]),
    ),
    Arn: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: "The stack's ARN." })]),
    ),
    LayersCount: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'The number of layers.' })]),
    ),
    AppsCount: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'The number of apps.' })]),
    ),
    InstancesCount: Type.Optional(
      Type.Intersect([
        InstancesCountSchema,
        Type.Any({
          description:
            'An <code>InstancesCount</code> object with the number of instances in each status.',
        }),
      ]),
    ),
  },
  {
    ref: 'StackSummary',
    description: 'Summarizes the number of layers, instances, and apps in a stack.',
  },
)

export type StackSummary = Static<typeof StackSummarySchema>

export const DescribeStackSummaryResultSchema = Type.Object(
  {
    StackSummary: Type.Optional(
      Type.Intersect([
        StackSummarySchema,
        Type.Any({ description: 'A <code>StackSummary</code> object that contains the results.' }),
      ]),
    ),
  },
  {
    ref: 'DescribeStackSummaryResult',
    description: 'Contains the response to a <code>DescribeStackSummary</code> request.',
  },
)

export type DescribeStackSummaryResult = Static<typeof DescribeStackSummaryResultSchema>

export const DescribeStackSummaryRequestSchema = Type.Object(
  { StackId: Type.Intersect([StringSchema, Type.Any({ description: 'The stack ID.' })]) },
  { ref: 'DescribeStackSummaryRequest' },
)

export type DescribeStackSummaryRequest = Static<typeof DescribeStackSummaryRequestSchema>

export const StackSchema = Type.Object(
  {
    StackId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The stack ID.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The stack name.' })]),
    ),
    Arn: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: "The stack's ARN." })]),
    ),
    Region: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The stack AWS region, such as "ap-northeast-2". For more information about AWS regions, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html">Regions and Endpoints</a>.',
        }),
      ]),
    ),
    VpcId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The VPC ID; applicable only if the stack is running in a VPC.' }),
      ]),
    ),
    Attributes: Type.Optional(
      Type.Intersect([StackAttributesSchema, Type.Any({ description: "The stack's attributes." })]),
    ),
    ServiceRoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The stack AWS Identity and Access Management (IAM) role.' }),
      ]),
    ),
    DefaultInstanceProfileArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The ARN of an IAM profile that is the default profile for all of the stack\'s EC2 instances. For more information about IAM ARNs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">Using Identifiers</a>.',
        }),
      ]),
    ),
    DefaultOs: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: "The stack's default operating system." }),
      ]),
    ),
    HostnameTheme: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The stack host name theme, with spaces replaced by underscores.',
        }),
      ]),
    ),
    DefaultAvailabilityZone: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The stack\'s default Availability Zone. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html">Regions and Endpoints</a>.',
        }),
      ]),
    ),
    DefaultSubnetId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The default subnet ID; applicable only if the stack is running in a VPC.',
        }),
      ]),
    ),
    CustomJson: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>A JSON object that contains user-defined attributes to be added to the stack configuration and deployment attributes. You can use custom JSON to override the corresponding default stack configuration attribute values or to pass data to recipes. The string should be in the following format:</p> <p> <code>"{\\"key1\\": \\"value1\\", \\"key2\\": \\"value2\\",...}"</code> </p> <p>For more information on custom JSON, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingstacks-json.html">Use Custom JSON to Modify the Stack Configuration Attributes</a>.</p>',
        }),
      ]),
    ),
    ConfigurationManager: Type.Optional(
      Type.Intersect([
        StackConfigurationManagerSchema,
        Type.Any({ description: 'The configuration manager.' }),
      ]),
    ),
    ChefConfiguration: Type.Optional(
      Type.Intersect([
        ChefConfigurationSchema,
        Type.Any({
          description:
            'A <code>ChefConfiguration</code> object that specifies whether to enable Berkshelf and the Berkshelf version. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingstacks-creating.html">Create a New Stack</a>.',
        }),
      ]),
    ),
    UseCustomCookbooks: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether the stack uses custom cookbooks.' }),
      ]),
    ),
    UseOpsworksSecurityGroups: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "Whether the stack automatically associates the AWS OpsWorks Stacks built-in security groups with the stack's layers.",
        }),
      ]),
    ),
    CustomCookbooksSource: Type.Optional(
      Type.Intersect([
        SourceSchema,
        Type.Any({
          description:
            'Contains the information required to retrieve an app or cookbook from a repository. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingapps-creating.html">Adding Apps</a> or <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingcookbook.html">Cookbooks and Recipes</a>.',
        }),
      ]),
    ),
    DefaultSshKeyName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "A default Amazon EC2 key pair for the stack's instances. You can override this value when you create or update an instance.",
        }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The date when the stack was created.' }),
      ]),
    ),
    DefaultRootDeviceType: Type.Optional(
      Type.Intersect([
        RootDeviceTypeSchema,
        Type.Any({
          description:
            'The default root device type. This value is used by default for all instances in the stack, but you can override it when you create an instance. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ComponentsAMIs.html#storage-for-the-root-device">Storage for the Root Device</a>.',
        }),
      ]),
    ),
    AgentVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The agent version. This parameter is set to <code>LATEST</code> for auto-update. or a version number for a fixed agent version.',
        }),
      ]),
    ),
  },
  { ref: 'Stack', description: 'Describes a stack.' },
)

export type Stack = Static<typeof StackSchema>

export const StacksSchema = Type.Array(StackSchema, { ref: 'Stacks' })

export type Stacks = Static<typeof StacksSchema>

export const DescribeStacksResultSchema = Type.Object(
  {
    Stacks: Type.Optional(
      Type.Intersect([
        StacksSchema,
        Type.Any({
          description: 'An array of <code>Stack</code> objects that describe the stacks.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeStacksResult',
    description: 'Contains the response to a <code>DescribeStacks</code> request.',
  },
)

export type DescribeStacksResult = Static<typeof DescribeStacksResultSchema>

export const DescribeStacksRequestSchema = Type.Object(
  {
    StackIds: Type.Optional(
      Type.Intersect([
        StringsSchema,
        Type.Any({
          description:
            'An array of stack IDs that specify the stacks to be described. If you omit this parameter, <code>DescribeStacks</code> returns a description of every stack.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeStacksRequest' },
)

export type DescribeStacksRequest = Static<typeof DescribeStacksRequestSchema>

export const SwitchSchema = Type.String({ ref: 'Switch' })

export type Switch = Static<typeof SwitchSchema>

export const DailyAutoScalingScheduleSchema = Type.Record(Type.String(), SwitchSchema, {
  ref: 'DailyAutoScalingSchedule',
})

export type DailyAutoScalingSchedule = Static<typeof DailyAutoScalingScheduleSchema>

export const WeeklyAutoScalingScheduleSchema = Type.Object(
  {
    Monday: Type.Optional(
      Type.Intersect([
        DailyAutoScalingScheduleSchema,
        Type.Any({ description: 'The schedule for Monday.' }),
      ]),
    ),
    Tuesday: Type.Optional(
      Type.Intersect([
        DailyAutoScalingScheduleSchema,
        Type.Any({ description: 'The schedule for Tuesday.' }),
      ]),
    ),
    Wednesday: Type.Optional(
      Type.Intersect([
        DailyAutoScalingScheduleSchema,
        Type.Any({ description: 'The schedule for Wednesday.' }),
      ]),
    ),
    Thursday: Type.Optional(
      Type.Intersect([
        DailyAutoScalingScheduleSchema,
        Type.Any({ description: 'The schedule for Thursday.' }),
      ]),
    ),
    Friday: Type.Optional(
      Type.Intersect([
        DailyAutoScalingScheduleSchema,
        Type.Any({ description: 'The schedule for Friday.' }),
      ]),
    ),
    Saturday: Type.Optional(
      Type.Intersect([
        DailyAutoScalingScheduleSchema,
        Type.Any({ description: 'The schedule for Saturday.' }),
      ]),
    ),
    Sunday: Type.Optional(
      Type.Intersect([
        DailyAutoScalingScheduleSchema,
        Type.Any({ description: 'The schedule for Sunday.' }),
      ]),
    ),
  },
  {
    ref: 'WeeklyAutoScalingSchedule',
    description:
      '<p>Describes a time-based instance\'s auto scaling schedule. The schedule consists of a set of key-value pairs.</p> <ul> <li> <p>The key is the time period (a UTC hour) and must be an integer from 0 - 23.</p> </li> <li> <p>The value indicates whether the instance should be online or offline for the specified period, and must be set to "on" or "off"</p> </li> </ul> <p>The default setting for all time periods is off, so you use the following parameters primarily to specify the online periods. You don\'t have to explicitly specify offline periods unless you want to change an online period to an offline period.</p> <p>The following example specifies that the instance should be online for four hours, from UTC 1200 - 1600. It will be off for the remainder of the day.</p> <p> <code> { "12":"on", "13":"on", "14":"on", "15":"on" } </code> </p>',
  },
)

export type WeeklyAutoScalingSchedule = Static<typeof WeeklyAutoScalingScheduleSchema>

export const TimeBasedAutoScalingConfigurationSchema = Type.Object(
  {
    InstanceId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The instance ID.' })]),
    ),
    AutoScalingSchedule: Type.Optional(
      Type.Intersect([
        WeeklyAutoScalingScheduleSchema,
        Type.Any({
          description:
            'A <code>WeeklyAutoScalingSchedule</code> object with the instance schedule.',
        }),
      ]),
    ),
  },
  {
    ref: 'TimeBasedAutoScalingConfiguration',
    description: "Describes an instance's time-based auto scaling configuration.",
  },
)

export type TimeBasedAutoScalingConfiguration = Static<
  typeof TimeBasedAutoScalingConfigurationSchema
>

export const TimeBasedAutoScalingConfigurationsSchema = Type.Array(
  TimeBasedAutoScalingConfigurationSchema,
  { ref: 'TimeBasedAutoScalingConfigurations' },
)

export type TimeBasedAutoScalingConfigurations = Static<
  typeof TimeBasedAutoScalingConfigurationsSchema
>

export const DescribeTimeBasedAutoScalingResultSchema = Type.Object(
  {
    TimeBasedAutoScalingConfigurations: Type.Optional(
      Type.Intersect([
        TimeBasedAutoScalingConfigurationsSchema,
        Type.Any({
          description:
            'An array of <code>TimeBasedAutoScalingConfiguration</code> objects that describe the configuration for the specified instances.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeTimeBasedAutoScalingResult',
    description: 'Contains the response to a <code>DescribeTimeBasedAutoScaling</code> request.',
  },
)

export type DescribeTimeBasedAutoScalingResult = Static<
  typeof DescribeTimeBasedAutoScalingResultSchema
>

export const DescribeTimeBasedAutoScalingRequestSchema = Type.Object(
  {
    InstanceIds: Type.Intersect([
      StringsSchema,
      Type.Any({ description: 'An array of instance IDs.' }),
    ]),
  },
  { ref: 'DescribeTimeBasedAutoScalingRequest' },
)

export type DescribeTimeBasedAutoScalingRequest = Static<
  typeof DescribeTimeBasedAutoScalingRequestSchema
>

export const UserProfileSchema = Type.Object(
  {
    IamUserArn: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: "The user's IAM ARN." })]),
    ),
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: "The user's name." })]),
    ),
    SshUsername: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: "The user's SSH user name." })]),
    ),
    SshPublicKey: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: "The user's SSH public key." })]),
    ),
    AllowSelfManagement: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Whether users can specify their own SSH public key through the My Settings page. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/security-settingsshkey.html">Managing User Permissions</a>.',
        }),
      ]),
    ),
  },
  { ref: 'UserProfile', description: "Describes a user's SSH information." },
)

export type UserProfile = Static<typeof UserProfileSchema>

export const UserProfilesSchema = Type.Array(UserProfileSchema, { ref: 'UserProfiles' })

export type UserProfiles = Static<typeof UserProfilesSchema>

export const DescribeUserProfilesResultSchema = Type.Object(
  {
    UserProfiles: Type.Optional(
      Type.Intersect([
        UserProfilesSchema,
        Type.Any({
          description: 'A <code>Users</code> object that describes the specified users.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeUserProfilesResult',
    description: 'Contains the response to a <code>DescribeUserProfiles</code> request.',
  },
)

export type DescribeUserProfilesResult = Static<typeof DescribeUserProfilesResultSchema>

export const DescribeUserProfilesRequestSchema = Type.Object(
  {
    IamUserArns: Type.Optional(
      Type.Intersect([
        StringsSchema,
        Type.Any({
          description:
            'An array of IAM or federated user ARNs that identify the users to be described.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeUserProfilesRequest' },
)

export type DescribeUserProfilesRequest = Static<typeof DescribeUserProfilesRequestSchema>

export const VolumeSchema = Type.Object(
  {
    VolumeId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The volume ID.' })]),
    ),
    Ec2VolumeId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The Amazon EC2 volume ID.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The volume name.' })]),
    ),
    RaidArrayId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The RAID array ID.' })]),
    ),
    InstanceId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The instance ID.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The value returned by <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/ApiReference-query-DescribeVolumes.html">DescribeVolumes</a>.',
        }),
      ]),
    ),
    Size: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'The volume size.' })]),
    ),
    Device: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The device name.' })]),
    ),
    MountPoint: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The volume mount point. For example, "/mnt/disk1".' }),
      ]),
    ),
    Region: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The AWS region. For more information about AWS regions, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html">Regions and Endpoints</a>.',
        }),
      ]),
    ),
    AvailabilityZone: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The volume Availability Zone. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html">Regions and Endpoints</a>.',
        }),
      ]),
    ),
    VolumeType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The volume type. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSVolumeTypes.html"> Amazon EBS Volume Types</a>.</p> <ul> <li> <p> <code>standard</code> - Magnetic. Magnetic volumes must have a minimum size of 1 GiB and a maximum size of 1024 GiB.</p> </li> <li> <p> <code>io1</code> - Provisioned IOPS (SSD). PIOPS volumes must have a minimum size of 4 GiB and a maximum size of 16384 GiB.</p> </li> <li> <p> <code>gp2</code> - General Purpose (SSD). General purpose volumes must have a minimum size of 1 GiB and a maximum size of 16384 GiB.</p> </li> <li> <p> <code>st1</code> - Throughput Optimized hard disk drive (HDD). Throughput optimized HDD volumes must have a minimum size of 500 GiB and a maximum size of 16384 GiB.</p> </li> <li> <p> <code>sc1</code> - Cold HDD. Cold HDD volumes must have a minimum size of 500 GiB and a maximum size of 16384 GiB.</p> </li> </ul>',
        }),
      ]),
    ),
    Iops: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'For PIOPS volumes, the IOPS per disk.' }),
      ]),
    ),
    Encrypted: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether an Amazon EBS volume is encrypted. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSEncryption.html">Amazon EBS Encryption</a>.',
        }),
      ]),
    ),
  },
  { ref: 'Volume', description: "Describes an instance's Amazon EBS volume." },
)

export type Volume = Static<typeof VolumeSchema>

export const VolumesSchema = Type.Array(VolumeSchema, { ref: 'Volumes' })

export type Volumes = Static<typeof VolumesSchema>

export const DescribeVolumesResultSchema = Type.Object(
  {
    Volumes: Type.Optional(
      Type.Intersect([VolumesSchema, Type.Any({ description: 'An array of volume IDs.' })]),
    ),
  },
  {
    ref: 'DescribeVolumesResult',
    description: 'Contains the response to a <code>DescribeVolumes</code> request.',
  },
)

export type DescribeVolumesResult = Static<typeof DescribeVolumesResultSchema>

export const DescribeVolumesRequestSchema = Type.Object(
  {
    InstanceId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The instance ID. If you use this parameter, <code>DescribeVolumes</code> returns descriptions of the volumes associated with the specified instance.',
        }),
      ]),
    ),
    StackId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "A stack ID. The action describes the stack's registered Amazon EBS volumes.",
        }),
      ]),
    ),
    RaidArrayId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The RAID array ID. If you use this parameter, <code>DescribeVolumes</code> returns descriptions of the volumes associated with the specified RAID array.',
        }),
      ]),
    ),
    VolumeIds: Type.Optional(
      Type.Intersect([
        StringsSchema,
        Type.Any({
          description:
            'Am array of volume IDs. If you use this parameter, <code>DescribeVolumes</code> returns descriptions of the specified volumes. Otherwise, it returns a description of every volume.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeVolumesRequest' },
)

export type DescribeVolumesRequest = Static<typeof DescribeVolumesRequestSchema>

export const DetachElasticLoadBalancerRequestSchema = Type.Object(
  {
    ElasticLoadBalancerName: Type.Intersect([
      StringSchema,
      Type.Any({ description: "The Elastic Load Balancing instance's name." }),
    ]),
    LayerId: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The ID of the layer that the Elastic Load Balancing instance is attached to.',
      }),
    ]),
  },
  { ref: 'DetachElasticLoadBalancerRequest' },
)

export type DetachElasticLoadBalancerRequest = Static<typeof DetachElasticLoadBalancerRequestSchema>

export const DisassociateElasticIpRequestSchema = Type.Object(
  {
    ElasticIp: Type.Intersect([StringSchema, Type.Any({ description: 'The Elastic IP address.' })]),
  },
  { ref: 'DisassociateElasticIpRequest' },
)

export type DisassociateElasticIpRequest = Static<typeof DisassociateElasticIpRequestSchema>

export const GetHostnameSuggestionResultSchema = Type.Object(
  {
    LayerId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The layer ID.' })]),
    ),
    Hostname: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The generated host name.' })]),
    ),
  },
  {
    ref: 'GetHostnameSuggestionResult',
    description: 'Contains the response to a <code>GetHostnameSuggestion</code> request.',
  },
)

export type GetHostnameSuggestionResult = Static<typeof GetHostnameSuggestionResultSchema>

export const GetHostnameSuggestionRequestSchema = Type.Object(
  { LayerId: Type.Intersect([StringSchema, Type.Any({ description: 'The layer ID.' })]) },
  { ref: 'GetHostnameSuggestionRequest' },
)

export type GetHostnameSuggestionRequest = Static<typeof GetHostnameSuggestionRequestSchema>

export const TemporaryCredentialSchema = Type.Object(
  {
    Username: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The user name.' })]),
    ),
    Password: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The password.' })]),
    ),
    ValidForInMinutes: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The length of time (in minutes) that the grant is valid. When the grant expires, at the end of this period, the user will no longer be able to use the credentials to log in. If they are logged in at the time, they will be automatically logged out.',
        }),
      ]),
    ),
    InstanceId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: "The instance's AWS OpsWorks Stacks ID." }),
      ]),
    ),
  },
  {
    ref: 'TemporaryCredential',
    description:
      'Contains the data needed by RDP clients such as the Microsoft Remote Desktop Connection to log in to the instance.',
  },
)

export type TemporaryCredential = Static<typeof TemporaryCredentialSchema>

export const GrantAccessResultSchema = Type.Object(
  {
    TemporaryCredential: Type.Optional(
      Type.Intersect([
        TemporaryCredentialSchema,
        Type.Any({
          description:
            'A <code>TemporaryCredential</code> object that contains the data needed to log in to the instance by RDP clients, such as the Microsoft Remote Desktop Connection.',
        }),
      ]),
    ),
  },
  {
    ref: 'GrantAccessResult',
    description: 'Contains the response to a <code>GrantAccess</code> request.',
  },
)

export type GrantAccessResult = Static<typeof GrantAccessResultSchema>

export const ValidForInMinutesSchema = Type.Integer({
  ref: 'ValidForInMinutes',
  minimum: 60,
  maximum: 1440,
})

export type ValidForInMinutes = Static<typeof ValidForInMinutesSchema>

export const GrantAccessRequestSchema = Type.Object(
  {
    InstanceId: Type.Intersect([
      StringSchema,
      Type.Any({ description: "The instance's AWS OpsWorks Stacks ID." }),
    ]),
    ValidForInMinutes: Type.Optional(
      Type.Intersect([
        ValidForInMinutesSchema,
        Type.Any({
          description:
            'The length of time (in minutes) that the grant is valid. When the grant expires at the end of this period, the user will no longer be able to use the credentials to log in. If the user is logged in at the time, he or she automatically will be logged out.',
        }),
      ]),
    ),
  },
  { ref: 'GrantAccessRequest' },
)

export type GrantAccessRequest = Static<typeof GrantAccessRequestSchema>

export const TagValueSchema = Type.String({ ref: 'TagValue' })

export type TagValue = Static<typeof TagValueSchema>

export const TagsSchema = Type.Record(Type.String(), TagValueSchema, { ref: 'Tags' })

export type Tags = Static<typeof TagsSchema>

export const NextTokenSchema = Type.String({ ref: 'NextToken' })

export type NextToken = Static<typeof NextTokenSchema>

export const ListTagsResultSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'A set of key-value pairs that contain tag keys and tag values that are attached to a stack or layer.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "If a paginated request does not return all of the remaining results, this parameter is set to a token that you can assign to the request object's <code>NextToken</code> parameter to get the next set of results. If the previous paginated request returned all of the remaining results, this parameter is set to <code>null</code>. ",
        }),
      ]),
    ),
  },
  {
    ref: 'ListTagsResult',
    description: 'Contains the response to a <code>ListTags</code> request.',
  },
)

export type ListTagsResult = Static<typeof ListTagsResultSchema>

export const ResourceArnSchema = Type.String({ ref: 'ResourceArn' })

export type ResourceArn = Static<typeof ResourceArnSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults' })

export type MaxResults = Static<typeof MaxResultsSchema>

export const ListTagsRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ResourceArnSchema,
      Type.Any({ description: "The stack or layer's Amazon Resource Number (ARN)." }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'Do not use. A validation exception occurs if you add a <code>MaxResults</code> parameter to a <code>ListTagsRequest</code> call. ',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'Do not use. A validation exception occurs if you add a <code>NextToken</code> parameter to a <code>ListTagsRequest</code> call. ',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsRequest' },
)

export type ListTagsRequest = Static<typeof ListTagsRequestSchema>

export const RebootInstanceRequestSchema = Type.Object(
  { InstanceId: Type.Intersect([StringSchema, Type.Any({ description: 'The instance ID.' })]) },
  { ref: 'RebootInstanceRequest' },
)

export type RebootInstanceRequest = Static<typeof RebootInstanceRequestSchema>

export const RegisterEcsClusterResultSchema = Type.Object(
  {
    EcsClusterArn: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: "The cluster's ARN." })]),
    ),
  },
  {
    ref: 'RegisterEcsClusterResult',
    description: 'Contains the response to a <code>RegisterEcsCluster</code> request.',
  },
)

export type RegisterEcsClusterResult = Static<typeof RegisterEcsClusterResultSchema>

export const RegisterEcsClusterRequestSchema = Type.Object(
  {
    EcsClusterArn: Type.Intersect([StringSchema, Type.Any({ description: "The cluster's ARN." })]),
    StackId: Type.Intersect([StringSchema, Type.Any({ description: 'The stack ID.' })]),
  },
  { ref: 'RegisterEcsClusterRequest' },
)

export type RegisterEcsClusterRequest = Static<typeof RegisterEcsClusterRequestSchema>

export const RegisterElasticIpResultSchema = Type.Object(
  {
    ElasticIp: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The Elastic IP address.' })]),
    ),
  },
  {
    ref: 'RegisterElasticIpResult',
    description: 'Contains the response to a <code>RegisterElasticIp</code> request.',
  },
)

export type RegisterElasticIpResult = Static<typeof RegisterElasticIpResultSchema>

export const RegisterElasticIpRequestSchema = Type.Object(
  {
    ElasticIp: Type.Intersect([StringSchema, Type.Any({ description: 'The Elastic IP address.' })]),
    StackId: Type.Intersect([StringSchema, Type.Any({ description: 'The stack ID.' })]),
  },
  { ref: 'RegisterElasticIpRequest' },
)

export type RegisterElasticIpRequest = Static<typeof RegisterElasticIpRequestSchema>

export const RegisterInstanceResultSchema = Type.Object(
  {
    InstanceId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: "The registered instance's AWS OpsWorks Stacks ID." }),
      ]),
    ),
  },
  {
    ref: 'RegisterInstanceResult',
    description: 'Contains the response to a <code>RegisterInstanceResult</code> request.',
  },
)

export type RegisterInstanceResult = Static<typeof RegisterInstanceResultSchema>

export const InstanceIdentitySchema = Type.Object(
  {
    Document: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A JSON document that contains the metadata.' }),
      ]),
    ),
    Signature: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "A signature that can be used to verify the document's accuracy and authenticity.",
        }),
      ]),
    ),
  },
  {
    ref: 'InstanceIdentity',
    description:
      'Contains a description of an Amazon EC2 instance from the Amazon EC2 metadata service. For more information, see <a href="https://docs.aws.amazon.com/sdkfornet/latest/apidocs/Index.html">Instance Metadata and User Data</a>.',
  },
)

export type InstanceIdentity = Static<typeof InstanceIdentitySchema>

export const RegisterInstanceRequestSchema = Type.Object(
  {
    StackId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ID of the stack that the instance is to be registered with.' }),
    ]),
    Hostname: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: "The instance's hostname." })]),
    ),
    PublicIp: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: "The instance's public IP address." }),
      ]),
    ),
    PrivateIp: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: "The instance's private IP address." }),
      ]),
    ),
    RsaPublicKey: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The instances public RSA key. This key is used to encrypt communication between the instance and the service.',
        }),
      ]),
    ),
    RsaPublicKeyFingerprint: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The instances public RSA key fingerprint.' }),
      ]),
    ),
    InstanceIdentity: Type.Optional(
      Type.Intersect([
        InstanceIdentitySchema,
        Type.Any({
          description: "An InstanceIdentity object that contains the instance's identity.",
        }),
      ]),
    ),
  },
  { ref: 'RegisterInstanceRequest' },
)

export type RegisterInstanceRequest = Static<typeof RegisterInstanceRequestSchema>

export const RegisterRdsDbInstanceRequestSchema = Type.Object(
  {
    StackId: Type.Intersect([StringSchema, Type.Any({ description: 'The stack ID.' })]),
    RdsDbInstanceArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: "The Amazon RDS instance's ARN." }),
    ]),
    DbUser: Type.Intersect([
      StringSchema,
      Type.Any({ description: "The database's master user name." }),
    ]),
    DbPassword: Type.Intersect([StringSchema, Type.Any({ description: 'The database password.' })]),
  },
  { ref: 'RegisterRdsDbInstanceRequest' },
)

export type RegisterRdsDbInstanceRequest = Static<typeof RegisterRdsDbInstanceRequestSchema>

export const RegisterVolumeResultSchema = Type.Object(
  {
    VolumeId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The volume ID.' })]),
    ),
  },
  {
    ref: 'RegisterVolumeResult',
    description: 'Contains the response to a <code>RegisterVolume</code> request.',
  },
)

export type RegisterVolumeResult = Static<typeof RegisterVolumeResultSchema>

export const RegisterVolumeRequestSchema = Type.Object(
  {
    Ec2VolumeId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The Amazon EBS volume ID.' })]),
    ),
    StackId: Type.Intersect([StringSchema, Type.Any({ description: 'The stack ID.' })]),
  },
  { ref: 'RegisterVolumeRequest' },
)

export type RegisterVolumeRequest = Static<typeof RegisterVolumeRequestSchema>

export const SetLoadBasedAutoScalingRequestSchema = Type.Object(
  {
    LayerId: Type.Intersect([StringSchema, Type.Any({ description: 'The layer ID.' })]),
    Enable: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Enables load-based auto scaling for the layer.' }),
      ]),
    ),
    UpScaling: Type.Optional(
      Type.Intersect([
        AutoScalingThresholdsSchema,
        Type.Any({
          description:
            'An <code>AutoScalingThresholds</code> object with the upscaling threshold configuration. If the load exceeds these thresholds for a specified amount of time, AWS OpsWorks Stacks starts a specified number of instances.',
        }),
      ]),
    ),
    DownScaling: Type.Optional(
      Type.Intersect([
        AutoScalingThresholdsSchema,
        Type.Any({
          description:
            'An <code>AutoScalingThresholds</code> object with the downscaling threshold configuration. If the load falls below these thresholds for a specified amount of time, AWS OpsWorks Stacks stops a specified number of instances.',
        }),
      ]),
    ),
  },
  { ref: 'SetLoadBasedAutoScalingRequest' },
)

export type SetLoadBasedAutoScalingRequest = Static<typeof SetLoadBasedAutoScalingRequestSchema>

export const SetPermissionRequestSchema = Type.Object(
  {
    StackId: Type.Intersect([StringSchema, Type.Any({ description: 'The stack ID.' })]),
    IamUserArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: "The user's IAM ARN. This can also be a federated user's ARN." }),
    ]),
    AllowSsh: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'The user is allowed to use SSH to communicate with the instance.',
        }),
      ]),
    ),
    AllowSudo: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'The user is allowed to use <b>sudo</b> to elevate privileges.' }),
      ]),
    ),
    Level: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The user\'s permission level, which must be set to one of the following strings. You cannot set your own permissions level.</p> <ul> <li> <p> <code>deny</code> </p> </li> <li> <p> <code>show</code> </p> </li> <li> <p> <code>deploy</code> </p> </li> <li> <p> <code>manage</code> </p> </li> <li> <p> <code>iam_only</code> </p> </li> </ul> <p>For more information about the permissions associated with these levels, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'SetPermissionRequest' },
)

export type SetPermissionRequest = Static<typeof SetPermissionRequestSchema>

export const SetTimeBasedAutoScalingRequestSchema = Type.Object(
  {
    InstanceId: Type.Intersect([StringSchema, Type.Any({ description: 'The instance ID.' })]),
    AutoScalingSchedule: Type.Optional(
      Type.Intersect([
        WeeklyAutoScalingScheduleSchema,
        Type.Any({
          description: 'An <code>AutoScalingSchedule</code> with the instance schedule.',
        }),
      ]),
    ),
  },
  { ref: 'SetTimeBasedAutoScalingRequest' },
)

export type SetTimeBasedAutoScalingRequest = Static<typeof SetTimeBasedAutoScalingRequestSchema>

export const StartInstanceRequestSchema = Type.Object(
  { InstanceId: Type.Intersect([StringSchema, Type.Any({ description: 'The instance ID.' })]) },
  { ref: 'StartInstanceRequest' },
)

export type StartInstanceRequest = Static<typeof StartInstanceRequestSchema>

export const StartStackRequestSchema = Type.Object(
  { StackId: Type.Intersect([StringSchema, Type.Any({ description: 'The stack ID.' })]) },
  { ref: 'StartStackRequest' },
)

export type StartStackRequest = Static<typeof StartStackRequestSchema>

export const StopInstanceRequestSchema = Type.Object(
  {
    InstanceId: Type.Intersect([StringSchema, Type.Any({ description: 'The instance ID.' })]),
    Force: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "Specifies whether to force an instance to stop. If the instance's root device type is <code>ebs</code>, or EBS-backed, adding the <code>Force</code> parameter to the <code>StopInstances</code> API call disassociates the AWS OpsWorks Stacks instance from EC2, and forces deletion of <i>only</i> the OpsWorks Stacks instance. You must also delete the formerly-associated instance in EC2 after troubleshooting and replacing the AWS OpsWorks Stacks instance with a new one.",
        }),
      ]),
    ),
  },
  { ref: 'StopInstanceRequest' },
)

export type StopInstanceRequest = Static<typeof StopInstanceRequestSchema>

export const StopStackRequestSchema = Type.Object(
  { StackId: Type.Intersect([StringSchema, Type.Any({ description: 'The stack ID.' })]) },
  { ref: 'StopStackRequest' },
)

export type StopStackRequest = Static<typeof StopStackRequestSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ResourceArnSchema,
      Type.Any({ description: "The stack or layer's Amazon Resource Number (ARN)." }),
    ]),
    Tags: Type.Intersect([
      TagsSchema,
      Type.Any({
        description:
          '<p>A map that contains tag keys and tag values that are attached to a stack or layer.</p> <ul> <li> <p>The key cannot be empty.</p> </li> <li> <p>The key can be a maximum of 127 characters, and can contain only Unicode letters, numbers, or separators, or the following special characters: <code>+ - = . _ : /</code> </p> </li> <li> <p>The value can be a maximum 255 characters, and contain only Unicode letters, numbers, or separators, or the following special characters: <code>+ - = . _ : /</code> </p> </li> <li> <p>Leading and trailing white spaces are trimmed from both the key and value.</p> </li> <li> <p>A maximum of 40 tags is allowed for any resource.</p> </li> </ul>',
      }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UnassignInstanceRequestSchema = Type.Object(
  { InstanceId: Type.Intersect([StringSchema, Type.Any({ description: 'The instance ID.' })]) },
  { ref: 'UnassignInstanceRequest' },
)

export type UnassignInstanceRequest = Static<typeof UnassignInstanceRequestSchema>

export const UnassignVolumeRequestSchema = Type.Object(
  { VolumeId: Type.Intersect([StringSchema, Type.Any({ description: 'The volume ID.' })]) },
  { ref: 'UnassignVolumeRequest' },
)

export type UnassignVolumeRequest = Static<typeof UnassignVolumeRequestSchema>

export const TagKeySchema = Type.String({ ref: 'TagKey' })

export type TagKey = Static<typeof TagKeySchema>

export const TagKeysSchema = Type.Array(TagKeySchema, { ref: 'TagKeys' })

export type TagKeys = Static<typeof TagKeysSchema>

export const UntagResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ResourceArnSchema,
      Type.Any({ description: "The stack or layer's Amazon Resource Number (ARN)." }),
    ]),
    TagKeys: Type.Intersect([
      TagKeysSchema,
      Type.Any({ description: 'A list of the keys of tags to be removed from a stack or layer.' }),
    ]),
  },
  { ref: 'UntagResourceRequest' },
)

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateAppRequestSchema = Type.Object(
  {
    AppId: Type.Intersect([StringSchema, Type.Any({ description: 'The app ID.' })]),
    Name: Type.Optional(Type.Intersect([StringSchema, Type.Any({ description: 'The app name.' })])),
    Description: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'A description of the app.' })]),
    ),
    DataSources: Type.Optional(
      Type.Intersect([DataSourcesSchema, Type.Any({ description: "The app's data sources." })]),
    ),
    Type: Type.Optional(
      Type.Intersect([AppTypeSchema, Type.Any({ description: 'The app type.' })]),
    ),
    AppSource: Type.Optional(
      Type.Intersect([
        SourceSchema,
        Type.Any({
          description: 'A <code>Source</code> object that specifies the app repository.',
        }),
      ]),
    ),
    Domains: Type.Optional(
      Type.Intersect([
        StringsSchema,
        Type.Any({
          description:
            "The app's virtual host settings, with multiple domains separated by commas. For example: <code>'www.example.com, example.com'</code> ",
        }),
      ]),
    ),
    EnableSsl: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether SSL is enabled for the app.' }),
      ]),
    ),
    SslConfiguration: Type.Optional(
      Type.Intersect([
        SslConfigurationSchema,
        Type.Any({
          description: 'An <code>SslConfiguration</code> object with the SSL configuration.',
        }),
      ]),
    ),
    Attributes: Type.Optional(
      Type.Intersect([
        AppAttributesSchema,
        Type.Any({
          description:
            'One or more user-defined key/value pairs to be added to the stack attributes.',
        }),
      ]),
    ),
    Environment: Type.Optional(
      Type.Intersect([
        EnvironmentVariablesSchema,
        Type.Any({
          description:
            '<p>An array of <code>EnvironmentVariable</code> objects that specify environment variables to be associated with the app. After you deploy the app, these variables are defined on the associated app server instances.For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingapps-creating.html#workingapps-creating-environment"> Environment Variables</a>.</p> <p>There is no specific limit on the number of environment variables. However, the size of the associated data structure - which includes the variables\' names, values, and protected flag values - cannot exceed 20 KB. This limit should accommodate most if not all use cases. Exceeding it will cause an exception with the message, "Environment: is too large (maximum is 20 KB)."</p> <note> <p>If you have specified one or more environment variables, you cannot modify the stack\'s Chef version.</p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateAppRequest' },
)

export type UpdateAppRequest = Static<typeof UpdateAppRequestSchema>

export const UpdateElasticIpRequestSchema = Type.Object(
  {
    ElasticIp: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The IP address for which you want to update the name.' }),
    ]),
    Name: Type.Optional(Type.Intersect([StringSchema, Type.Any({ description: 'The new name.' })])),
  },
  { ref: 'UpdateElasticIpRequest' },
)

export type UpdateElasticIpRequest = Static<typeof UpdateElasticIpRequestSchema>

export const UpdateInstanceRequestSchema = Type.Object(
  {
    InstanceId: Type.Intersect([StringSchema, Type.Any({ description: 'The instance ID.' })]),
    LayerIds: Type.Optional(
      Type.Intersect([StringsSchema, Type.Any({ description: "The instance's layer IDs." })]),
    ),
    InstanceType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The instance type, such as <code>t2.micro</code>. For a list of supported instance types, open the stack in the console, choose <b>Instances</b>, and choose <b>+ Instance</b>. The <b>Size</b> list contains the currently supported types. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html">Instance Families and Types</a>. The parameter values that you use to specify the various types are in the <b>API Name</b> column of the <b>Available Instance Types</b> table.',
        }),
      ]),
    ),
    AutoScalingType: Type.Optional(
      Type.Intersect([
        AutoScalingTypeSchema,
        Type.Any({
          description:
            'For load-based or time-based instances, the type. Windows stacks can use only time-based instances.',
        }),
      ]),
    ),
    Hostname: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The instance host name.' })]),
    ),
    Os: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The instance\'s operating system, which must be set to one of the following. You cannot update an instance that is using a custom AMI.</p> <ul> <li> <p>A supported Linux operating system: An Amazon Linux version, such as <code>Amazon Linux 2018.03</code>, <code>Amazon Linux 2017.09</code>, <code>Amazon Linux 2017.03</code>, <code>Amazon Linux 2016.09</code>, <code>Amazon Linux 2016.03</code>, <code>Amazon Linux 2015.09</code>, or <code>Amazon Linux 2015.03</code>.</p> </li> <li> <p>A supported Ubuntu operating system, such as <code>Ubuntu 16.04 LTS</code>, <code>Ubuntu 14.04 LTS</code>, or <code>Ubuntu 12.04 LTS</code>.</p> </li> <li> <p> <code>CentOS Linux 7</code> </p> </li> <li> <p> <code>Red Hat Enterprise Linux 7</code> </p> </li> <li> <p>A supported Windows operating system, such as <code>Microsoft Windows Server 2012 R2 Base</code>, <code>Microsoft Windows Server 2012 R2 with SQL Server Express</code>, <code>Microsoft Windows Server 2012 R2 with SQL Server Standard</code>, or <code>Microsoft Windows Server 2012 R2 with SQL Server Web</code>.</p> </li> </ul> <p>For more information about supported operating systems, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-os.html">AWS OpsWorks Stacks Operating Systems</a>.</p> <p>The default option is the current Amazon Linux version. If you set this parameter to <code>Custom</code>, you must use the AmiId parameter to specify the custom AMI that you want to use. For more information about supported operating systems, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-os.html">Operating Systems</a>. For more information about how to use custom AMIs with OpsWorks, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-custom-ami.html">Using Custom AMIs</a>.</p> <note> <p>You can specify a different Linux operating system for the updated stack, but you cannot change from Linux to Windows or Windows to Linux.</p> </note>',
        }),
      ]),
    ),
    AmiId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The ID of the AMI that was used to create the instance. The value of this parameter must be the same AMI ID that the instance is already using. You cannot apply a new AMI to an instance by running UpdateInstance. UpdateInstance does not work on instances that are using custom AMIs. ',
        }),
      ]),
    ),
    SshKeyName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: "The instance's Amazon EC2 key name." }),
      ]),
    ),
    Architecture: Type.Optional(
      Type.Intersect([
        ArchitectureSchema,
        Type.Any({
          description:
            'The instance architecture. Instance types do not necessarily support both architectures. For a list of the architectures that are supported by the different instance types, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html">Instance Families and Types</a>.',
        }),
      ]),
    ),
    InstallUpdatesOnBoot: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Whether to install operating system and package updates when the instance boots. The default value is <code>true</code>. To control when updates are installed, set this value to <code>false</code>. You must then update your instances manually by using <a>CreateDeployment</a> to run the <code>update_dependencies</code> stack command or by manually running <code>yum</code> (Amazon Linux) or <code>apt-get</code> (Ubuntu) on the instances. </p> <note> <p>We strongly recommend using the default value of <code>true</code>, to ensure that your instances have the latest security updates.</p> </note>',
        }),
      ]),
    ),
    EbsOptimized: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'This property cannot be updated.' }),
      ]),
    ),
    AgentVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The default AWS OpsWorks Stacks agent version. You have the following options:</p> <ul> <li> <p> <code>INHERIT</code> - Use the stack's default agent version setting.</p> </li> <li> <p> <i>version_number</i> - Use the specified agent version. This value overrides the stack's default setting. To update the agent version, you must edit the instance configuration and specify a new version. AWS OpsWorks Stacks then automatically installs that version on the instance.</p> </li> </ul> <p>The default setting is <code>INHERIT</code>. To specify an agent version, you must use the complete version number, not the abbreviated number shown on the console. For a list of available agent version numbers, call <a>DescribeAgentVersions</a>.</p> <p>AgentVersion cannot be set to Chef 12.2.</p>",
        }),
      ]),
    ),
  },
  { ref: 'UpdateInstanceRequest' },
)

export type UpdateInstanceRequest = Static<typeof UpdateInstanceRequestSchema>

export const UpdateLayerRequestSchema = Type.Object(
  {
    LayerId: Type.Intersect([StringSchema, Type.Any({ description: 'The layer ID.' })]),
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The layer name, which is used by the console.' }),
      ]),
    ),
    Shortname: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>For custom layers only, use this parameter to specify the layer\'s short name, which is used internally by AWS OpsWorks Stacks and by Chef. The short name is also used as the name for the directory where your app files are installed. It can have a maximum of 200 characters and must be in the following format: /\\A[a-z0-9\\-\\_\\.]+\\Z/.</p> <p>The built-in layers\' short names are defined by AWS OpsWorks Stacks. For more information, see the <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/layers.html">Layer Reference</a> </p>',
        }),
      ]),
    ),
    Attributes: Type.Optional(
      Type.Intersect([
        LayerAttributesSchema,
        Type.Any({
          description:
            'One or more user-defined key/value pairs to be added to the stack attributes.',
        }),
      ]),
    ),
    CloudWatchLogsConfiguration: Type.Optional(
      Type.Intersect([
        CloudWatchLogsConfigurationSchema,
        Type.Any({
          description:
            'Specifies CloudWatch Logs configuration options for the layer. For more information, see <a>CloudWatchLogsLogStream</a>.',
        }),
      ]),
    ),
    CustomInstanceProfileArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The ARN of an IAM profile to be used for all of the layer\'s EC2 instances. For more information about IAM ARNs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">Using Identifiers</a>.',
        }),
      ]),
    ),
    CustomJson: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A JSON-formatted string containing custom stack configuration and deployment attributes to be installed on the layer\'s instances. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingcookbook-json-override.html"> Using Custom JSON</a>. ',
        }),
      ]),
    ),
    CustomSecurityGroupIds: Type.Optional(
      Type.Intersect([
        StringsSchema,
        Type.Any({ description: "An array containing the layer's custom security group IDs." }),
      ]),
    ),
    Packages: Type.Optional(
      Type.Intersect([
        StringsSchema,
        Type.Any({
          description:
            "An array of <code>Package</code> objects that describe the layer's packages.",
        }),
      ]),
    ),
    VolumeConfigurations: Type.Optional(
      Type.Intersect([
        VolumeConfigurationsSchema,
        Type.Any({
          description:
            "A <code>VolumeConfigurations</code> object that describes the layer's Amazon EBS volumes.",
        }),
      ]),
    ),
    EnableAutoHealing: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether to disable auto healing for the layer.' }),
      ]),
    ),
    AutoAssignElasticIps: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Whether to automatically assign an <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/elastic-ip-addresses-eip.html">Elastic IP address</a> to the layer\'s instances. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinglayers-basics-edit.html">How to Edit a Layer</a>.',
        }),
      ]),
    ),
    AutoAssignPublicIps: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'For stacks that are running in a VPC, whether to automatically assign a public IP address to the layer\'s instances. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinglayers-basics-edit.html">How to Edit a Layer</a>.',
        }),
      ]),
    ),
    CustomRecipes: Type.Optional(
      Type.Intersect([
        RecipesSchema,
        Type.Any({
          description:
            "A <code>LayerCustomRecipes</code> object that specifies the layer's custom recipes.",
        }),
      ]),
    ),
    InstallUpdatesOnBoot: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Whether to install operating system and package updates when the instance boots. The default value is <code>true</code>. To control when updates are installed, set this value to <code>false</code>. You must then update your instances manually by using <a>CreateDeployment</a> to run the <code>update_dependencies</code> stack command or manually running <code>yum</code> (Amazon Linux) or <code>apt-get</code> (Ubuntu) on the instances. </p> <note> <p>We strongly recommend using the default value of <code>true</code>, to ensure that your instances have the latest security updates.</p> </note>',
        }),
      ]),
    ),
    UseEbsOptimizedInstances: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether to use Amazon EBS-optimized instances.' }),
      ]),
    ),
    LifecycleEventConfiguration: Type.Optional(
      Type.Intersect([LifecycleEventConfigurationSchema, Type.Any({ description: '<p/>' })]),
    ),
  },
  { ref: 'UpdateLayerRequest' },
)

export type UpdateLayerRequest = Static<typeof UpdateLayerRequestSchema>

export const UpdateMyUserProfileRequestSchema = Type.Object(
  {
    SshPublicKey: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: "The user's SSH public key." })]),
    ),
  },
  { ref: 'UpdateMyUserProfileRequest' },
)

export type UpdateMyUserProfileRequest = Static<typeof UpdateMyUserProfileRequestSchema>

export const UpdateRdsDbInstanceRequestSchema = Type.Object(
  {
    RdsDbInstanceArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: "The Amazon RDS instance's ARN." }),
    ]),
    DbUser: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The master user name.' })]),
    ),
    DbPassword: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The database password.' })]),
    ),
  },
  { ref: 'UpdateRdsDbInstanceRequest' },
)

export type UpdateRdsDbInstanceRequest = Static<typeof UpdateRdsDbInstanceRequestSchema>

export const UpdateStackRequestSchema = Type.Object(
  {
    StackId: Type.Intersect([StringSchema, Type.Any({ description: 'The stack ID.' })]),
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: "The stack's new name." })]),
    ),
    Attributes: Type.Optional(
      Type.Intersect([
        StackAttributesSchema,
        Type.Any({
          description:
            'One or more user-defined key-value pairs to be added to the stack attributes.',
        }),
      ]),
    ),
    ServiceRoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: "Do not use this parameter. You cannot update a stack's service role.",
        }),
      ]),
    ),
    DefaultInstanceProfileArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The ARN of an IAM profile that is the default profile for all of the stack\'s EC2 instances. For more information about IAM ARNs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">Using Identifiers</a>.',
        }),
      ]),
    ),
    DefaultOs: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The stack\'s operating system, which must be set to one of the following:</p> <ul> <li> <p>A supported Linux operating system: An Amazon Linux version, such as <code>Amazon Linux 2018.03</code>, <code>Amazon Linux 2017.09</code>, <code>Amazon Linux 2017.03</code>, <code>Amazon Linux 2016.09</code>, <code>Amazon Linux 2016.03</code>, <code>Amazon Linux 2015.09</code>, or <code>Amazon Linux 2015.03</code>.</p> </li> <li> <p>A supported Ubuntu operating system, such as <code>Ubuntu 16.04 LTS</code>, <code>Ubuntu 14.04 LTS</code>, or <code>Ubuntu 12.04 LTS</code>.</p> </li> <li> <p> <code>CentOS Linux 7</code> </p> </li> <li> <p> <code>Red Hat Enterprise Linux 7</code> </p> </li> <li> <p>A supported Windows operating system, such as <code>Microsoft Windows Server 2012 R2 Base</code>, <code>Microsoft Windows Server 2012 R2 with SQL Server Express</code>, <code>Microsoft Windows Server 2012 R2 with SQL Server Standard</code>, or <code>Microsoft Windows Server 2012 R2 with SQL Server Web</code>.</p> </li> <li> <p>A custom AMI: <code>Custom</code>. You specify the custom AMI you want to use when you create instances. For more information about how to use custom AMIs with OpsWorks, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-custom-ami.html">Using Custom AMIs</a>.</p> </li> </ul> <p>The default option is the stack\'s current operating system. For more information about supported operating systems, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-os.html">AWS OpsWorks Stacks Operating Systems</a>.</p>',
        }),
      ]),
    ),
    HostnameTheme: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The stack's new host name theme, with spaces replaced by underscores. The theme is used to generate host names for the stack's instances. By default, <code>HostnameTheme</code> is set to <code>Layer_Dependent</code>, which creates host names by appending integers to the layer's short name. The other themes are:</p> <ul> <li> <p> <code>Baked_Goods</code> </p> </li> <li> <p> <code>Clouds</code> </p> </li> <li> <p> <code>Europe_Cities</code> </p> </li> <li> <p> <code>Fruits</code> </p> </li> <li> <p> <code>Greek_Deities_and_Titans</code> </p> </li> <li> <p> <code>Legendary_creatures_from_Japan</code> </p> </li> <li> <p> <code>Planets_and_Moons</code> </p> </li> <li> <p> <code>Roman_Deities</code> </p> </li> <li> <p> <code>Scottish_Islands</code> </p> </li> <li> <p> <code>US_Cities</code> </p> </li> <li> <p> <code>Wild_Cats</code> </p> </li> </ul> <p>To obtain a generated host name, call <code>GetHostNameSuggestion</code>, which returns a host name based on the current theme.</p>",
        }),
      ]),
    ),
    DefaultAvailabilityZone: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The stack\'s default Availability Zone, which must be in the stack\'s region. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html">Regions and Endpoints</a>. If you also specify a value for <code>DefaultSubnetId</code>, the subnet must be in the same zone. For more information, see <a>CreateStack</a>. ',
        }),
      ]),
    ),
    DefaultSubnetId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The stack's default VPC subnet ID. This parameter is required if you specify a value for the <code>VpcId</code> parameter. All instances are launched into this subnet unless you specify otherwise when you create the instance. If you also specify a value for <code>DefaultAvailabilityZone</code>, the subnet must be in that zone. For information on default values and when this parameter is required, see the <code>VpcId</code> parameter description. ",
        }),
      ]),
    ),
    CustomJson: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>A string that contains user-defined, custom JSON. It can be used to override the corresponding default stack configuration JSON values or to pass data to recipes. The string should be in the following format:</p> <p> <code>"{\\"key1\\": \\"value1\\", \\"key2\\": \\"value2\\",...}"</code> </p> <p>For more information about custom JSON, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingstacks-json.html">Use Custom JSON to Modify the Stack Configuration Attributes</a>.</p>',
        }),
      ]),
    ),
    ConfigurationManager: Type.Optional(
      Type.Intersect([
        StackConfigurationManagerSchema,
        Type.Any({
          description:
            'The configuration manager. When you update a stack, we recommend that you use the configuration manager to specify the Chef version: 12, 11.10, or 11.4 for Linux stacks, or 12.2 for Windows stacks. The default value for Linux stacks is currently 12.',
        }),
      ]),
    ),
    ChefConfiguration: Type.Optional(
      Type.Intersect([
        ChefConfigurationSchema,
        Type.Any({
          description:
            'A <code>ChefConfiguration</code> object that specifies whether to enable Berkshelf and the Berkshelf version on Chef 11.10 stacks. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingstacks-creating.html">Create a New Stack</a>.',
        }),
      ]),
    ),
    UseCustomCookbooks: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether the stack uses custom cookbooks.' }),
      ]),
    ),
    CustomCookbooksSource: Type.Optional(
      Type.Intersect([
        SourceSchema,
        Type.Any({
          description:
            'Contains the information required to retrieve an app or cookbook from a repository. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingapps-creating.html">Adding Apps</a> or <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingcookbook.html">Cookbooks and Recipes</a>.',
        }),
      ]),
    ),
    DefaultSshKeyName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A default Amazon EC2 key-pair name. The default value is <code>none</code>. If you specify a key-pair name, AWS OpsWorks Stacks installs the public key on the instance and you can use the private key with an SSH client to log in to the instance. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-ssh.html"> Using SSH to Communicate with an Instance</a> and <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/security-ssh-access.html"> Managing SSH Access</a>. You can override this setting by specifying a different key pair, or no key pair, when you <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-add.html"> create an instance</a>. ',
        }),
      ]),
    ),
    DefaultRootDeviceType: Type.Optional(
      Type.Intersect([
        RootDeviceTypeSchema,
        Type.Any({
          description:
            'The default root device type. This value is used by default for all instances in the stack, but you can override it when you create an instance. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ComponentsAMIs.html#storage-for-the-root-device">Storage for the Root Device</a>.',
        }),
      ]),
    ),
    UseOpsworksSecurityGroups: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Whether to associate the AWS OpsWorks Stacks built-in security groups with the stack\'s layers.</p> <p>AWS OpsWorks Stacks provides a standard set of built-in security groups, one for each layer, which are associated with layers by default. <code>UseOpsworksSecurityGroups</code> allows you to provide your own custom security groups instead of using the built-in groups. <code>UseOpsworksSecurityGroups</code> has the following settings: </p> <ul> <li> <p>True - AWS OpsWorks Stacks automatically associates the appropriate built-in security group with each layer (default setting). You can associate additional security groups with a layer after you create it, but you cannot delete the built-in security group.</p> </li> <li> <p>False - AWS OpsWorks Stacks does not associate built-in security groups with layers. You must create appropriate EC2 security groups and associate a security group with each layer that you create. However, you can still manually associate a built-in security group with a layer on. Custom security groups are required only for those layers that need custom settings.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingstacks-creating.html">Create a New Stack</a>.</p>',
        }),
      ]),
    ),
    AgentVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The default AWS OpsWorks Stacks agent version. You have the following options:</p> <ul> <li> <p>Auto-update - Set this parameter to <code>LATEST</code>. AWS OpsWorks Stacks automatically installs new agent versions on the stack's instances as soon as they are available.</p> </li> <li> <p>Fixed version - Set this parameter to your preferred agent version. To update the agent version, you must edit the stack configuration and specify a new version. AWS OpsWorks Stacks then automatically installs that version on the stack's instances.</p> </li> </ul> <p>The default setting is <code>LATEST</code>. To specify an agent version, you must use the complete version number, not the abbreviated number shown on the console. For a list of available agent version numbers, call <a>DescribeAgentVersions</a>. AgentVersion cannot be set to Chef 12.2.</p> <note> <p>You can also specify an agent version when you create or update an instance, which overrides the stack's default setting.</p> </note>",
        }),
      ]),
    ),
  },
  { ref: 'UpdateStackRequest' },
)

export type UpdateStackRequest = Static<typeof UpdateStackRequestSchema>

export const UpdateUserProfileRequestSchema = Type.Object(
  {
    IamUserArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: "The user IAM ARN. This can also be a federated user's ARN." }),
    ]),
    SshUsername: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The user's SSH user name. The allowable characters are [a-z], [A-Z], [0-9], '-', and '_'. If the specified name includes other punctuation marks, AWS OpsWorks Stacks removes them. For example, <code>my.name</code> will be changed to <code>myname</code>. If you do not specify an SSH user name, AWS OpsWorks Stacks generates one from the IAM user name. ",
        }),
      ]),
    ),
    SshPublicKey: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: "The user's new SSH public key." })]),
    ),
    AllowSelfManagement: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Whether users can specify their own SSH public key through the My Settings page. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/security-settingsshkey.html">Managing User Permissions</a>.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateUserProfileRequest' },
)

export type UpdateUserProfileRequest = Static<typeof UpdateUserProfileRequestSchema>

export const UpdateVolumeRequestSchema = Type.Object(
  {
    VolumeId: Type.Intersect([StringSchema, Type.Any({ description: 'The volume ID.' })]),
    Name: Type.Optional(Type.Intersect([StringSchema, Type.Any({ description: 'The new name.' })])),
    MountPoint: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The new mount point.' })]),
    ),
  },
  { ref: 'UpdateVolumeRequest' },
)

export type UpdateVolumeRequest = Static<typeof UpdateVolumeRequestSchema>

export const AppAttributesKeysSchema = Type.Union(
  [
    Type.Literal('DocumentRoot'),
    Type.Literal('RailsEnv'),
    Type.Literal('AutoBundleOnDeploy'),
    Type.Literal('AwsFlowRubySettings'),
  ],
  { ref: 'AppAttributesKeys' },
)

export type AppAttributesKeys = Static<typeof AppAttributesKeysSchema>

export const HourSchema = Type.String({ ref: 'Hour' })

export type Hour = Static<typeof HourSchema>

export const LayerAttributesKeysSchema = Type.Union(
  [
    Type.Literal('EcsClusterArn'),
    Type.Literal('EnableHaproxyStats'),
    Type.Literal('HaproxyStatsUrl'),
    Type.Literal('HaproxyStatsUser'),
    Type.Literal('HaproxyStatsPassword'),
    Type.Literal('HaproxyHealthCheckUrl'),
    Type.Literal('HaproxyHealthCheckMethod'),
    Type.Literal('MysqlRootPassword'),
    Type.Literal('MysqlRootPasswordUbiquitous'),
    Type.Literal('GangliaUrl'),
    Type.Literal('GangliaUser'),
    Type.Literal('GangliaPassword'),
    Type.Literal('MemcachedMemory'),
    Type.Literal('NodejsVersion'),
    Type.Literal('RubyVersion'),
    Type.Literal('RubygemsVersion'),
    Type.Literal('ManageBundler'),
    Type.Literal('BundlerVersion'),
    Type.Literal('RailsStack'),
    Type.Literal('PassengerVersion'),
    Type.Literal('Jvm'),
    Type.Literal('JvmVersion'),
    Type.Literal('JvmOptions'),
    Type.Literal('JavaAppServer'),
    Type.Literal('JavaAppServerVersion'),
  ],
  { ref: 'LayerAttributesKeys' },
)

export type LayerAttributesKeys = Static<typeof LayerAttributesKeysSchema>

export const StackAttributesKeysSchema = Type.Literal('Color', { ref: 'StackAttributesKeys' })

export type StackAttributesKeys = Static<typeof StackAttributesKeysSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
