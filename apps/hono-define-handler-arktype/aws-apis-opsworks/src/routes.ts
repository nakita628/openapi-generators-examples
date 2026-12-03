import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const StringsSchema = type(StringSchema).array()

export type Strings = typeof StringsSchema.infer

export const AssignInstanceRequestSchema = type({
  InstanceId: type(StringSchema).and(type('unknown').describe('The instance ID.')),
  LayerIds: type(StringsSchema).and(
    type('unknown').describe(
      'The layer ID, which must correspond to a custom layer. You cannot assign a registered instance to a built-in layer.',
    ),
  ),
})

export type AssignInstanceRequest = typeof AssignInstanceRequestSchema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationException = typeof ValidationExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const AssignVolumeRequestSchema = type({
  VolumeId: type(StringSchema).and(type('unknown').describe('The volume ID.')),
  'InstanceId?': type(StringSchema).and(type('unknown').describe('The instance ID.')),
})

export type AssignVolumeRequest = typeof AssignVolumeRequestSchema.infer

export const AssociateElasticIpRequestSchema = type({
  ElasticIp: type(StringSchema).and(type('unknown').describe('The Elastic IP address.')),
  'InstanceId?': type(StringSchema).and(type('unknown').describe('The instance ID.')),
})

export type AssociateElasticIpRequest = typeof AssociateElasticIpRequestSchema.infer

export const AttachElasticLoadBalancerRequestSchema = type({
  ElasticLoadBalancerName: type(StringSchema).and(
    type('unknown').describe("The Elastic Load Balancing instance's name."),
  ),
  LayerId: type(StringSchema).and(
    type('unknown').describe(
      'The ID of the layer to which the Elastic Load Balancing instance is to be attached.',
    ),
  ),
})

export type AttachElasticLoadBalancerRequest = typeof AttachElasticLoadBalancerRequestSchema.infer

export const CloneStackResultSchema = type({
  'StackId?': type(StringSchema).and(type('unknown').describe('The cloned stack ID.')),
}).describe('Contains the response to a <code>CloneStack</code> request.')

export type CloneStackResult = typeof CloneStackResultSchema.infer

export const StackAttributesSchema = type({ '[string]': StringSchema })

export type StackAttributes = typeof StackAttributesSchema.infer

export const StackConfigurationManagerSchema = type({
  'Name?': type(StringSchema).and(
    type('unknown').describe('The name. This parameter must be set to "Chef".'),
  ),
  'Version?': type(StringSchema).and(
    type('unknown').describe(
      'The Chef version. This parameter must be set to 12, 11.10, or 11.4 for Linux stacks, and to 12.2 for Windows stacks. The default value for Linux stacks is 11.4.',
    ),
  ),
}).describe('Describes the configuration manager.')

export type StackConfigurationManager = typeof StackConfigurationManagerSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const ChefConfigurationSchema = type({
  'ManageBerkshelf?': type(BooleanSchema).and(
    type('unknown').describe('Whether to enable Berkshelf.'),
  ),
  'BerkshelfVersion?': type(StringSchema).and(type('unknown').describe('The Berkshelf version.')),
}).describe('Describes the Chef configuration.')

export type ChefConfiguration = typeof ChefConfigurationSchema.infer

export const SourceTypeSchema = type("'git' | 'svn' | 'archive' | 's3'")

export type SourceType = typeof SourceTypeSchema.infer

export const SourceSchema = type({
  'Type?': type(SourceTypeSchema).and(type('unknown').describe('The repository type.')),
  'Url?': type(StringSchema).and(
    type('unknown').describe(
      'The source URL. The following is an example of an Amazon S3 source URL: <code>https://s3.amazonaws.com/opsworks-demo-bucket/opsworks_cookbook_demo.tar.gz</code>.',
    ),
  ),
  'Username?': type(StringSchema).and(
    type('unknown').describe(
      '<p>This parameter depends on the repository type.</p> <ul> <li> <p>For Amazon S3 bundles, set <code>Username</code> to the appropriate IAM access key ID.</p> </li> <li> <p>For HTTP bundles, Git repositories, and Subversion repositories, set <code>Username</code> to the user name.</p> </li> </ul>',
    ),
  ),
  'Password?': type(StringSchema).and(
    type('unknown').describe(
      '<p>When included in a request, the parameter depends on the repository type.</p> <ul> <li> <p>For Amazon S3 bundles, set <code>Password</code> to the appropriate IAM secret access key.</p> </li> <li> <p>For HTTP bundles and Subversion repositories, set <code>Password</code> to the password.</p> </li> </ul> <p>For more information on how to safely handle IAM credentials, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-access-keys-best-practices.html">https://docs.aws.amazon.com/general/latest/gr/aws-access-keys-best-practices.html</a>.</p> <p>In responses, AWS OpsWorks Stacks returns <code>*****FILTERED*****</code> instead of the actual value.</p>',
    ),
  ),
  'SshKey?': type(StringSchema).and(
    type('unknown').describe(
      "<p>In requests, the repository's SSH key.</p> <p>In responses, AWS OpsWorks Stacks returns <code>*****FILTERED*****</code> instead of the actual value.</p>",
    ),
  ),
  'Revision?': type(StringSchema).and(
    type('unknown').describe(
      "The application's version. AWS OpsWorks Stacks enables you to easily deploy new versions of an application. One of the simplest approaches is to have branches or revisions in your repository that represent different versions that can potentially be deployed.",
    ),
  ),
}).describe(
  'Contains the information required to retrieve an app or cookbook from a repository. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingapps-creating.html">Creating Apps</a> or <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingcookbook.html">Custom Recipes and Cookbooks</a>.',
)

export type Source = typeof SourceSchema.infer

export const RootDeviceTypeSchema = type("'ebs' | 'instance-store'")

export type RootDeviceType = typeof RootDeviceTypeSchema.infer

export const CloneStackRequestSchema = type({
  SourceStackId: type(StringSchema).and(type('unknown').describe('The source stack ID.')),
  'Name?': type(StringSchema).and(type('unknown').describe('The cloned stack name.')),
  'Region?': type(StringSchema).and(
    type('unknown').describe(
      'The cloned stack AWS region, such as "ap-northeast-2". For more information about AWS regions, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html">Regions and Endpoints</a>.',
    ),
  ),
  'VpcId?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The ID of the VPC that the cloned stack is to be launched into. It must be in the specified region. All instances are launched into this VPC, and you cannot change the ID later.</p> <ul> <li> <p>If your account supports EC2 Classic, the default value is no VPC.</p> </li> <li> <p>If your account does not support EC2 Classic, the default value is the default VPC for the specified region.</p> </li> </ul> <p>If the VPC ID corresponds to a default VPC and you have specified either the <code>DefaultAvailabilityZone</code> or the <code>DefaultSubnetId</code> parameter only, AWS OpsWorks Stacks infers the value of the other parameter. If you specify neither parameter, AWS OpsWorks Stacks sets these parameters to the first valid Availability Zone for the specified region and the corresponding default VPC subnet ID, respectively. </p> <p>If you specify a nondefault VPC ID, note the following:</p> <ul> <li> <p>It must belong to a VPC in your account that is in the specified region.</p> </li> <li> <p>You must specify a value for <code>DefaultSubnetId</code>.</p> </li> </ul> <p>For more information about how to use AWS OpsWorks Stacks with a VPC, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingstacks-vpc.html">Running a Stack in a VPC</a>. For more information about default VPC and EC2 Classic, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-supported-platforms.html">Supported Platforms</a>. </p>',
    ),
  ),
  'Attributes?': type(StackAttributesSchema).and(
    type('unknown').describe(
      'A list of stack attributes and values as key/value pairs to be added to the cloned stack.',
    ),
  ),
  ServiceRoleArn: type(StringSchema).and(
    type('unknown').describe(
      '<p>The stack AWS Identity and Access Management (IAM) role, which allows AWS OpsWorks Stacks to work with AWS resources on your behalf. You must set this parameter to the Amazon Resource Name (ARN) for an existing IAM role. If you create a stack by using the AWS OpsWorks Stacks console, it creates the role for you. You can obtain an existing stack\'s IAM ARN programmatically by calling <a>DescribePermissions</a>. For more information about IAM ARNs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">Using Identifiers</a>.</p> <note> <p>You must set this parameter to a valid service role ARN or the action will fail; there is no default value. You can specify the source stack\'s service role ARN, if you prefer, but you must do so explicitly.</p> </note>',
    ),
  ),
  'DefaultInstanceProfileArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of an IAM profile that is the default profile for all of the stack\'s EC2 instances. For more information about IAM ARNs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">Using Identifiers</a>.',
    ),
  ),
  'DefaultOs?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The stack\'s operating system, which must be set to one of the following.</p> <ul> <li> <p>A supported Linux operating system: An Amazon Linux version, such as <code>Amazon Linux 2018.03</code>, <code>Amazon Linux 2017.09</code>, <code>Amazon Linux 2017.03</code>, <code>Amazon Linux 2016.09</code>, <code>Amazon Linux 2016.03</code>, <code>Amazon Linux 2015.09</code>, or <code>Amazon Linux 2015.03</code>.</p> </li> <li> <p>A supported Ubuntu operating system, such as <code>Ubuntu 16.04 LTS</code>, <code>Ubuntu 14.04 LTS</code>, or <code>Ubuntu 12.04 LTS</code>.</p> </li> <li> <p> <code>CentOS Linux 7</code> </p> </li> <li> <p> <code>Red Hat Enterprise Linux 7</code> </p> </li> <li> <p> <code>Microsoft Windows Server 2012 R2 Base</code>, <code>Microsoft Windows Server 2012 R2 with SQL Server Express</code>, <code>Microsoft Windows Server 2012 R2 with SQL Server Standard</code>, or <code>Microsoft Windows Server 2012 R2 with SQL Server Web</code>.</p> </li> <li> <p>A custom AMI: <code>Custom</code>. You specify the custom AMI you want to use when you create instances. For more information about how to use custom AMIs with OpsWorks, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-custom-ami.html">Using Custom AMIs</a>.</p> </li> </ul> <p>The default option is the parent stack\'s operating system. For more information about supported operating systems, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-os.html">AWS OpsWorks Stacks Operating Systems</a>.</p> <note> <p>You can specify a different Linux operating system for the cloned stack, but you cannot change from Linux to Windows or Windows to Linux.</p> </note>',
    ),
  ),
  'HostnameTheme?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The stack's host name theme, with spaces are replaced by underscores. The theme is used to generate host names for the stack's instances. By default, <code>HostnameTheme</code> is set to <code>Layer_Dependent</code>, which creates host names by appending integers to the layer's short name. The other themes are:</p> <ul> <li> <p> <code>Baked_Goods</code> </p> </li> <li> <p> <code>Clouds</code> </p> </li> <li> <p> <code>Europe_Cities</code> </p> </li> <li> <p> <code>Fruits</code> </p> </li> <li> <p> <code>Greek_Deities_and_Titans</code> </p> </li> <li> <p> <code>Legendary_creatures_from_Japan</code> </p> </li> <li> <p> <code>Planets_and_Moons</code> </p> </li> <li> <p> <code>Roman_Deities</code> </p> </li> <li> <p> <code>Scottish_Islands</code> </p> </li> <li> <p> <code>US_Cities</code> </p> </li> <li> <p> <code>Wild_Cats</code> </p> </li> </ul> <p>To obtain a generated host name, call <code>GetHostNameSuggestion</code>, which returns a host name based on the current theme.</p>",
    ),
  ),
  'DefaultAvailabilityZone?': type(StringSchema).and(
    type('unknown').describe(
      'The cloned stack\'s default Availability Zone, which must be in the specified region. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html">Regions and Endpoints</a>. If you also specify a value for <code>DefaultSubnetId</code>, the subnet must be in the same zone. For more information, see the <code>VpcId</code> parameter description. ',
    ),
  ),
  'DefaultSubnetId?': type(StringSchema).and(
    type('unknown').describe(
      "The stack's default VPC subnet ID. This parameter is required if you specify a value for the <code>VpcId</code> parameter. All instances are launched into this subnet unless you specify otherwise when you create the instance. If you also specify a value for <code>DefaultAvailabilityZone</code>, the subnet must be in that zone. For information on default values and when this parameter is required, see the <code>VpcId</code> parameter description. ",
    ),
  ),
  'CustomJson?': type(StringSchema).and(
    type('unknown').describe(
      '<p>A string that contains user-defined, custom JSON. It is used to override the corresponding default stack configuration JSON values. The string should be in the following format:</p> <p> <code>"{\\"key1\\": \\"value1\\", \\"key2\\": \\"value2\\",...}"</code> </p> <p>For more information about custom JSON, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingstacks-json.html">Use Custom JSON to Modify the Stack Configuration Attributes</a> </p>',
    ),
  ),
  'ConfigurationManager?': type(StackConfigurationManagerSchema).and(
    type('unknown').describe(
      'The configuration manager. When you clone a stack we recommend that you use the configuration manager to specify the Chef version: 12, 11.10, or 11.4 for Linux stacks, or 12.2 for Windows stacks. The default value for Linux stacks is currently 12.',
    ),
  ),
  'ChefConfiguration?': type(ChefConfigurationSchema).and(
    type('unknown').describe(
      'A <code>ChefConfiguration</code> object that specifies whether to enable Berkshelf and the Berkshelf version on Chef 11.10 stacks. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingstacks-creating.html">Create a New Stack</a>.',
    ),
  ),
  'UseCustomCookbooks?': type(BooleanSchema).and(
    type('unknown').describe('Whether to use custom cookbooks.'),
  ),
  'UseOpsworksSecurityGroups?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Whether to associate the AWS OpsWorks Stacks built-in security groups with the stack\'s layers.</p> <p>AWS OpsWorks Stacks provides a standard set of built-in security groups, one for each layer, which are associated with layers by default. With <code>UseOpsworksSecurityGroups</code> you can instead provide your own custom security groups. <code>UseOpsworksSecurityGroups</code> has the following settings: </p> <ul> <li> <p>True - AWS OpsWorks Stacks automatically associates the appropriate built-in security group with each layer (default setting). You can associate additional security groups with a layer after you create it but you cannot delete the built-in security group.</p> </li> <li> <p>False - AWS OpsWorks Stacks does not associate built-in security groups with layers. You must create appropriate Amazon Elastic Compute Cloud (Amazon EC2) security groups and associate a security group with each layer that you create. However, you can still manually associate a built-in security group with a layer on creation; custom security groups are required only for those layers that need custom settings.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingstacks-creating.html">Create a New Stack</a>.</p>',
    ),
  ),
  'CustomCookbooksSource?': type(SourceSchema).and(
    type('unknown').describe(
      'Contains the information required to retrieve an app or cookbook from a repository. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingapps-creating.html">Adding Apps</a> or <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingcookbook.html">Cookbooks and Recipes</a>.',
    ),
  ),
  'DefaultSshKeyName?': type(StringSchema).and(
    type('unknown').describe(
      'A default Amazon EC2 key pair name. The default value is none. If you specify a key pair name, AWS OpsWorks installs the public key on the instance and you can use the private key with an SSH client to log in to the instance. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-ssh.html"> Using SSH to Communicate with an Instance</a> and <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/security-ssh-access.html"> Managing SSH Access</a>. You can override this setting by specifying a different key pair, or no key pair, when you <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-add.html"> create an instance</a>. ',
    ),
  ),
  'ClonePermissions?': type(BooleanSchema).and(
    type('unknown').describe("Whether to clone the source stack's permissions."),
  ),
  'CloneAppIds?': type(StringsSchema).and(
    type('unknown').describe('A list of source stack app IDs to be included in the cloned stack.'),
  ),
  'DefaultRootDeviceType?': type(RootDeviceTypeSchema).and(
    type('unknown').describe(
      'The default root device type. This value is used by default for all instances in the cloned stack, but you can override it when you create an instance. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ComponentsAMIs.html#storage-for-the-root-device">Storage for the Root Device</a>.',
    ),
  ),
  'AgentVersion?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The default AWS OpsWorks Stacks agent version. You have the following options:</p> <ul> <li> <p>Auto-update - Set this parameter to <code>LATEST</code>. AWS OpsWorks Stacks automatically installs new agent versions on the stack's instances as soon as they are available.</p> </li> <li> <p>Fixed version - Set this parameter to your preferred agent version. To update the agent version, you must edit the stack configuration and specify a new version. AWS OpsWorks Stacks then automatically installs that version on the stack's instances.</p> </li> </ul> <p>The default setting is <code>LATEST</code>. To specify an agent version, you must use the complete version number, not the abbreviated number shown on the console. For a list of available agent version numbers, call <a>DescribeAgentVersions</a>. AgentVersion cannot be set to Chef 12.2.</p> <note> <p>You can also specify an agent version when you create or update an instance, which overrides the stack's default setting.</p> </note>",
    ),
  ),
})

export type CloneStackRequest = typeof CloneStackRequestSchema.infer

export const CreateAppResultSchema = type({
  'AppId?': type(StringSchema).and(type('unknown').describe('The app ID.')),
}).describe('Contains the response to a <code>CreateApp</code> request.')

export type CreateAppResult = typeof CreateAppResultSchema.infer

export const DataSourceSchema = type({
  'Type?': type(StringSchema).and(
    type('unknown').describe(
      "The data source's type, <code>AutoSelectOpsworksMysqlInstance</code>, <code>OpsworksMysqlInstance</code>, <code>RdsDbInstance</code>, or <code>None</code>.",
    ),
  ),
  'Arn?': type(StringSchema).and(type('unknown').describe("The data source's ARN.")),
  'DatabaseName?': type(StringSchema).and(type('unknown').describe('The database name.')),
}).describe("Describes an app's data source.")

export type DataSource = typeof DataSourceSchema.infer

export const DataSourcesSchema = type(DataSourceSchema).array()

export type DataSources = typeof DataSourcesSchema.infer

export const AppTypeSchema = type(
  "'aws-flow-ruby' | 'java' | 'rails' | 'php' | 'nodejs' | 'static' | 'other'",
)

export type AppType = typeof AppTypeSchema.infer

export const SslConfigurationSchema = type({
  Certificate: type(StringSchema).and(
    type('unknown').describe("The contents of the certificate's domain.crt file."),
  ),
  PrivateKey: type(StringSchema).and(
    type('unknown').describe("The private key; the contents of the certificate's domain.kex file."),
  ),
  'Chain?': type(StringSchema).and(
    type('unknown').describe(
      'Optional. Can be used to specify an intermediate certificate authority key or client authentication.',
    ),
  ),
}).describe("Describes an app's SSL configuration.")

export type SslConfiguration = typeof SslConfigurationSchema.infer

export const AppAttributesSchema = type({ '[string]': StringSchema })

export type AppAttributes = typeof AppAttributesSchema.infer

export const EnvironmentVariableSchema = type({
  Key: type(StringSchema).and(
    type('unknown').describe(
      "(Required) The environment variable's name, which can consist of up to 64 characters and must be specified. The name can contain upper- and lowercase letters, numbers, and underscores (_), but it must start with a letter or underscore.",
    ),
  ),
  Value: type(StringSchema).and(
    type('unknown').describe(
      "(Optional) The environment variable's value, which can be left empty. If you specify a value, it can contain up to 256 characters, which must all be printable.",
    ),
  ),
  'Secure?': type(BooleanSchema).and(
    type('unknown').describe(
      "(Optional) Whether the variable's value will be returned by the <a>DescribeApps</a> action. To conceal an environment variable's value, set <code>Secure</code> to <code>true</code>. <code>DescribeApps</code> then returns <code>*****FILTERED*****</code> instead of the actual value. The default value for <code>Secure</code> is <code>false</code>. ",
    ),
  ),
}).describe("Represents an app's environment variable.")

export type EnvironmentVariable = typeof EnvironmentVariableSchema.infer

export const EnvironmentVariablesSchema = type(EnvironmentVariableSchema).array()

export type EnvironmentVariables = typeof EnvironmentVariablesSchema.infer

export const CreateAppRequestSchema = type({
  StackId: type(StringSchema).and(type('unknown').describe('The stack ID.')),
  'Shortname?': type(StringSchema).and(type('unknown').describe("The app's short name.")),
  Name: type(StringSchema).and(type('unknown').describe('The app name.')),
  'Description?': type(StringSchema).and(type('unknown').describe('A description of the app.')),
  'DataSources?': type(DataSourcesSchema).and(type('unknown').describe("The app's data source.")),
  Type: type(AppTypeSchema).and(
    type('unknown').describe(
      "The app type. Each supported type is associated with a particular layer. For example, PHP applications are associated with a PHP layer. AWS OpsWorks Stacks deploys an application to those instances that are members of the corresponding layer. If your app isn't one of the standard types, or you prefer to implement your own Deploy recipes, specify <code>other</code>.",
    ),
  ),
  'AppSource?': type(SourceSchema).and(
    type('unknown').describe('A <code>Source</code> object that specifies the app repository.'),
  ),
  'Domains?': type(StringsSchema).and(
    type('unknown').describe(
      "The app virtual host settings, with multiple domains separated by commas. For example: <code>'www.example.com, example.com'</code> ",
    ),
  ),
  'EnableSsl?': type(BooleanSchema).and(
    type('unknown').describe('Whether to enable SSL for the app.'),
  ),
  'SslConfiguration?': type(SslConfigurationSchema).and(
    type('unknown').describe('An <code>SslConfiguration</code> object with the SSL configuration.'),
  ),
  'Attributes?': type(AppAttributesSchema).and(
    type('unknown').describe(
      'One or more user-defined key/value pairs to be added to the stack attributes.',
    ),
  ),
  'Environment?': type(EnvironmentVariablesSchema).and(
    type('unknown').describe(
      '<p>An array of <code>EnvironmentVariable</code> objects that specify environment variables to be associated with the app. After you deploy the app, these variables are defined on the associated app server instance. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingapps-creating.html#workingapps-creating-environment"> Environment Variables</a>.</p> <p>There is no specific limit on the number of environment variables. However, the size of the associated data structure - which includes the variables\' names, values, and protected flag values - cannot exceed 20 KB. This limit should accommodate most if not all use cases. Exceeding it will cause an exception with the message, "Environment: is too large (maximum is 20KB)."</p> <note> <p>If you have specified one or more environment variables, you cannot modify the stack\'s Chef version.</p> </note>',
    ),
  ),
})

export type CreateAppRequest = typeof CreateAppRequestSchema.infer

export const CreateDeploymentResultSchema = type({
  'DeploymentId?': type(StringSchema).and(
    type('unknown').describe(
      'The deployment ID, which can be used with other requests to identify the deployment.',
    ),
  ),
}).describe('Contains the response to a <code>CreateDeployment</code> request.')

export type CreateDeploymentResult = typeof CreateDeploymentResultSchema.infer

export const DeploymentCommandNameSchema = type(
  "'install_dependencies' | 'update_dependencies' | 'update_custom_cookbooks' | 'execute_recipes' | 'configure' | 'setup' | 'deploy' | 'rollback' | 'start' | 'stop' | 'restart' | 'undeploy'",
)

export type DeploymentCommandName = typeof DeploymentCommandNameSchema.infer

export const DeploymentCommandArgsSchema = type({ '[string]': StringsSchema })

export type DeploymentCommandArgs = typeof DeploymentCommandArgsSchema.infer

export const DeploymentCommandSchema = type({
  Name: type(DeploymentCommandNameSchema).and(
    type('unknown').describe(
      '<p>Specifies the operation. You can specify only one command.</p> <p>For stacks, the following commands are available:</p> <ul> <li> <p> <code>execute_recipes</code>: Execute one or more recipes. To specify the recipes, set an <code>Args</code> parameter named <code>recipes</code> to the list of recipes to be executed. For example, to execute <code>phpapp::appsetup</code>, set <code>Args</code> to <code>{"recipes":["phpapp::appsetup"]}</code>.</p> </li> <li> <p> <code>install_dependencies</code>: Install the stack\'s dependencies.</p> </li> <li> <p> <code>update_custom_cookbooks</code>: Update the stack\'s custom cookbooks.</p> </li> <li> <p> <code>update_dependencies</code>: Update the stack\'s dependencies.</p> </li> </ul> <note> <p>The update_dependencies and install_dependencies commands are supported only for Linux instances. You can run the commands successfully on Windows instances, but they do nothing.</p> </note> <p>For apps, the following commands are available:</p> <ul> <li> <p> <code>deploy</code>: Deploy an app. Ruby on Rails apps have an optional <code>Args</code> parameter named <code>migrate</code>. Set <code>Args</code> to {"migrate":["true"]} to migrate the database. The default setting is {"migrate":["false"]}.</p> </li> <li> <p> <code>rollback</code> Roll the app back to the previous version. When you update an app, AWS OpsWorks Stacks stores the previous version, up to a maximum of five versions. You can use this command to roll an app back as many as four versions.</p> </li> <li> <p> <code>start</code>: Start the app\'s web or application server.</p> </li> <li> <p> <code>stop</code>: Stop the app\'s web or application server.</p> </li> <li> <p> <code>restart</code>: Restart the app\'s web or application server.</p> </li> <li> <p> <code>undeploy</code>: Undeploy the app.</p> </li> </ul>',
    ),
  ),
  'Args?': type(DeploymentCommandArgsSchema).and(
    type('unknown').describe(
      '<p>The arguments of those commands that take arguments. It should be set to a JSON object with the following format:</p> <p> <code>{"arg_name1" : ["value1", "value2", ...], "arg_name2" : ["value1", "value2", ...], ...}</code> </p> <p>The <code>update_dependencies</code> command takes two arguments:</p> <ul> <li> <p> <code>upgrade_os_to</code> - Specifies the desired Amazon Linux version for instances whose OS you want to upgrade, such as <code>Amazon Linux 2016.09</code>. You must also set the <code>allow_reboot</code> argument to true.</p> </li> <li> <p> <code>allow_reboot</code> - Specifies whether to allow AWS OpsWorks Stacks to reboot the instances if necessary, after installing the updates. This argument can be set to either <code>true</code> or <code>false</code>. The default value is <code>false</code>.</p> </li> </ul> <p>For example, to upgrade an instance to Amazon Linux 2016.09, set <code>Args</code> to the following.</p> <p> <code> { "upgrade_os_to":["Amazon Linux 2016.09"], "allow_reboot":["true"] } </code> </p>',
    ),
  ),
}).describe('Used to specify a stack or deployment command.')

export type DeploymentCommand = typeof DeploymentCommandSchema.infer

export const CreateDeploymentRequestSchema = type({
  StackId: type(StringSchema).and(type('unknown').describe('The stack ID.')),
  'AppId?': type(StringSchema).and(
    type('unknown').describe(
      'The app ID. This parameter is required for app deployments, but not for other deployment commands.',
    ),
  ),
  'InstanceIds?': type(StringsSchema).and(
    type('unknown').describe('The instance IDs for the deployment targets.'),
  ),
  'LayerIds?': type(StringsSchema).and(
    type('unknown').describe('The layer IDs for the deployment targets.'),
  ),
  Command: type(DeploymentCommandSchema).and(
    type('unknown').describe(
      'A <code>DeploymentCommand</code> object that specifies the deployment command and any associated arguments.',
    ),
  ),
  'Comment?': type(StringSchema).and(type('unknown').describe('A user-defined comment.')),
  'CustomJson?': type(StringSchema).and(
    type('unknown').describe(
      '<p>A string that contains user-defined, custom JSON. You can use this parameter to override some corresponding default stack configuration JSON values. The string should be in the following format:</p> <p> <code>"{\\"key1\\": \\"value1\\", \\"key2\\": \\"value2\\",...}"</code> </p> <p>For more information about custom JSON, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingstacks-json.html">Use Custom JSON to Modify the Stack Configuration Attributes</a> and <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingcookbook-json-override.html">Overriding Attributes With Custom JSON</a>.</p>',
    ),
  ),
})

export type CreateDeploymentRequest = typeof CreateDeploymentRequestSchema.infer

export const CreateInstanceResultSchema = type({
  'InstanceId?': type(StringSchema).and(type('unknown').describe('The instance ID.')),
}).describe('Contains the response to a <code>CreateInstance</code> request.')

export type CreateInstanceResult = typeof CreateInstanceResultSchema.infer

export const AutoScalingTypeSchema = type("'load' | 'timer'")

export type AutoScalingType = typeof AutoScalingTypeSchema.infer

export const ArchitectureSchema = type("'x86_64' | 'i386'")

export type Architecture = typeof ArchitectureSchema.infer

export const IntegerSchema = type('number.integer')

export type Integer = typeof IntegerSchema.infer

export const VolumeTypeSchema = type("'gp2' | 'io1' | 'standard'")

export type VolumeType = typeof VolumeTypeSchema.infer

export const EbsBlockDeviceSchema = type({
  'SnapshotId?': type(StringSchema).and(type('unknown').describe('The snapshot ID.')),
  'Iops?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of I/O operations per second (IOPS) that the volume supports. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_EbsBlockDevice.html">EbsBlockDevice</a>.',
    ),
  ),
  'VolumeSize?': type(IntegerSchema).and(
    type('unknown').describe(
      'The volume size, in GiB. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_EbsBlockDevice.html">EbsBlockDevice</a>.',
    ),
  ),
  'VolumeType?': type(VolumeTypeSchema).and(
    type('unknown').describe(
      '<p>The volume type. <code>gp2</code> for General Purpose (SSD) volumes, <code>io1</code> for Provisioned IOPS (SSD) volumes, <code>st1</code> for Throughput Optimized hard disk drives (HDD), <code>sc1</code> for Cold HDD,and <code>standard</code> for Magnetic volumes.</p> <p>If you specify the <code>io1</code> volume type, you must also specify a value for the <code>Iops</code> attribute. The maximum ratio of provisioned IOPS to requested volume size (in GiB) is 50:1. AWS uses the default volume size (in GiB) specified in the AMI attributes to set IOPS to 50 x (volume size).</p>',
    ),
  ),
  'DeleteOnTermination?': type(BooleanSchema).and(
    type('unknown').describe('Whether the volume is deleted on instance termination.'),
  ),
}).describe(
  'Describes an Amazon EBS volume. This data type maps directly to the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_EbsBlockDevice.html">EbsBlockDevice</a> data type.',
)

export type EbsBlockDevice = typeof EbsBlockDeviceSchema.infer

export const BlockDeviceMappingSchema = type({
  'DeviceName?': type(StringSchema).and(
    type('unknown').describe(
      'The device name that is exposed to the instance, such as <code>/dev/sdh</code>. For the root device, you can use the explicit device name or you can set this parameter to <code>ROOT_DEVICE</code> and AWS OpsWorks Stacks will provide the correct device name.',
    ),
  ),
  'NoDevice?': type(StringSchema).and(
    type('unknown').describe(
      "Suppresses the specified device included in the AMI's block device mapping.",
    ),
  ),
  'VirtualName?': type(StringSchema).and(
    type('unknown').describe(
      'The virtual device name. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_BlockDeviceMapping.html">BlockDeviceMapping</a>.',
    ),
  ),
  'Ebs?': type(EbsBlockDeviceSchema).and(
    type('unknown').describe(
      'An <code>EBSBlockDevice</code> that defines how to configure an Amazon EBS volume when the instance is launched.',
    ),
  ),
}).describe(
  'Describes a block device mapping. This data type maps directly to the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_BlockDeviceMapping.html">BlockDeviceMapping</a> data type. ',
)

export type BlockDeviceMapping = typeof BlockDeviceMappingSchema.infer

export const BlockDeviceMappingsSchema = type(BlockDeviceMappingSchema).array()

export type BlockDeviceMappings = typeof BlockDeviceMappingsSchema.infer

export const CreateInstanceRequestSchema = type({
  StackId: type(StringSchema).and(type('unknown').describe('The stack ID.')),
  LayerIds: type(StringsSchema).and(
    type('unknown').describe("An array that contains the instance's layer IDs."),
  ),
  InstanceType: type(StringSchema).and(
    type('unknown').describe(
      'The instance type, such as <code>t2.micro</code>. For a list of supported instance types, open the stack in the console, choose <b>Instances</b>, and choose <b>+ Instance</b>. The <b>Size</b> list contains the currently supported types. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html">Instance Families and Types</a>. The parameter values that you use to specify the various types are in the <b>API Name</b> column of the <b>Available Instance Types</b> table.',
    ),
  ),
  'AutoScalingType?': type(AutoScalingTypeSchema).and(
    type('unknown').describe(
      'For load-based or time-based instances, the type. Windows stacks can use only time-based instances.',
    ),
  ),
  'Hostname?': type(StringSchema).and(type('unknown').describe('The instance host name.')),
  'Os?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The instance\'s operating system, which must be set to one of the following.</p> <ul> <li> <p>A supported Linux operating system: An Amazon Linux version, such as <code>Amazon Linux 2018.03</code>, <code>Amazon Linux 2017.09</code>, <code>Amazon Linux 2017.03</code>, <code>Amazon Linux 2016.09</code>, <code>Amazon Linux 2016.03</code>, <code>Amazon Linux 2015.09</code>, or <code>Amazon Linux 2015.03</code>.</p> </li> <li> <p>A supported Ubuntu operating system, such as <code>Ubuntu 16.04 LTS</code>, <code>Ubuntu 14.04 LTS</code>, or <code>Ubuntu 12.04 LTS</code>.</p> </li> <li> <p> <code>CentOS Linux 7</code> </p> </li> <li> <p> <code>Red Hat Enterprise Linux 7</code> </p> </li> <li> <p>A supported Windows operating system, such as <code>Microsoft Windows Server 2012 R2 Base</code>, <code>Microsoft Windows Server 2012 R2 with SQL Server Express</code>, <code>Microsoft Windows Server 2012 R2 with SQL Server Standard</code>, or <code>Microsoft Windows Server 2012 R2 with SQL Server Web</code>.</p> </li> <li> <p>A custom AMI: <code>Custom</code>.</p> </li> </ul> <p>For more information about the supported operating systems, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-os.html">AWS OpsWorks Stacks Operating Systems</a>.</p> <p>The default option is the current Amazon Linux version. If you set this parameter to <code>Custom</code>, you must use the <a>CreateInstance</a> action\'s AmiId parameter to specify the custom AMI that you want to use. Block device mappings are not supported if the value is <code>Custom</code>. For more information about supported operating systems, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-os.html">Operating Systems</a>For more information about how to use custom AMIs with AWS OpsWorks Stacks, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-custom-ami.html">Using Custom AMIs</a>.</p>',
    ),
  ),
  'AmiId?': type(StringSchema).and(
    type('unknown').describe(
      '<p>A custom AMI ID to be used to create the instance. The AMI should be based on one of the supported operating systems. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-custom-ami.html">Using Custom AMIs</a>.</p> <note> <p>If you specify a custom AMI, you must set <code>Os</code> to <code>Custom</code>.</p> </note>',
    ),
  ),
  'SshKeyName?': type(StringSchema).and(
    type('unknown').describe("The instance's Amazon EC2 key-pair name."),
  ),
  'AvailabilityZone?': type(StringSchema).and(
    type('unknown').describe(
      'The instance Availability Zone. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html">Regions and Endpoints</a>.',
    ),
  ),
  'VirtualizationType?': type(StringSchema).and(
    type('unknown').describe(
      "The instance's virtualization type, <code>paravirtual</code> or <code>hvm</code>.",
    ),
  ),
  'SubnetId?': type(StringSchema).and(
    type('unknown').describe(
      "The ID of the instance's subnet. If the stack is running in a VPC, you can use this parameter to override the stack's default subnet ID value and direct AWS OpsWorks Stacks to launch the instance in a different subnet.",
    ),
  ),
  'Architecture?': type(ArchitectureSchema).and(
    type('unknown').describe(
      'The instance architecture. The default option is <code>x86_64</code>. Instance types do not necessarily support both architectures. For a list of the architectures that are supported by the different instance types, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html">Instance Families and Types</a>.',
    ),
  ),
  'RootDeviceType?': type(RootDeviceTypeSchema).and(
    type('unknown').describe(
      'The instance root device type. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ComponentsAMIs.html#storage-for-the-root-device">Storage for the Root Device</a>.',
    ),
  ),
  'BlockDeviceMappings?': type(BlockDeviceMappingsSchema).and(
    type('unknown').describe(
      'An array of <code>BlockDeviceMapping</code> objects that specify the instance\'s block devices. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/block-device-mapping-concepts.html">Block Device Mapping</a>. Note that block device mappings are not supported for custom AMIs.',
    ),
  ),
  'InstallUpdatesOnBoot?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Whether to install operating system and package updates when the instance boots. The default value is <code>true</code>. To control when updates are installed, set this value to <code>false</code>. You must then update your instances manually by using <a>CreateDeployment</a> to run the <code>update_dependencies</code> stack command or by manually running <code>yum</code> (Amazon Linux) or <code>apt-get</code> (Ubuntu) on the instances. </p> <note> <p>We strongly recommend using the default value of <code>true</code> to ensure that your instances have the latest security updates.</p> </note>',
    ),
  ),
  'EbsOptimized?': type(BooleanSchema).and(
    type('unknown').describe('Whether to create an Amazon EBS-optimized instance.'),
  ),
  'AgentVersion?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The default AWS OpsWorks Stacks agent version. You have the following options:</p> <ul> <li> <p> <code>INHERIT</code> - Use the stack's default agent version setting.</p> </li> <li> <p> <i>version_number</i> - Use the specified agent version. This value overrides the stack's default setting. To update the agent version, edit the instance configuration and specify a new version. AWS OpsWorks Stacks then automatically installs that version on the instance.</p> </li> </ul> <p>The default setting is <code>INHERIT</code>. To specify an agent version, you must use the complete version number, not the abbreviated number shown on the console. For a list of available agent version numbers, call <a>DescribeAgentVersions</a>. AgentVersion cannot be set to Chef 12.2.</p>",
    ),
  ),
  'Tenancy?': type(StringSchema).and(
    type('unknown').describe(
      'The instance\'s tenancy option. The default option is no tenancy, or if the instance is running in a VPC, inherit tenancy settings from the VPC. The following are valid values for this parameter: <code>dedicated</code>, <code>default</code>, or <code>host</code>. Because there are costs associated with changes in tenancy options, we recommend that you research tenancy options before choosing them for your instances. For more information about dedicated hosts, see <a href="http://aws.amazon.com/ec2/dedicated-hosts/">Dedicated Hosts Overview</a> and <a href="http://aws.amazon.com/ec2/dedicated-hosts/">Amazon EC2 Dedicated Hosts</a>. For more information about dedicated instances, see <a href="https://docs.aws.amazon.com/AmazonVPC/latest/UserGuide/dedicated-instance.html">Dedicated Instances</a> and <a href="http://aws.amazon.com/ec2/purchasing-options/dedicated-instances/">Amazon EC2 Dedicated Instances</a>.',
    ),
  ),
})

export type CreateInstanceRequest = typeof CreateInstanceRequestSchema.infer

export const CreateLayerResultSchema = type({
  'LayerId?': type(StringSchema).and(type('unknown').describe('The layer ID.')),
}).describe('Contains the response to a <code>CreateLayer</code> request.')

export type CreateLayerResult = typeof CreateLayerResultSchema.infer

export const LayerTypeSchema = type(
  "'aws-flow-ruby' | 'ecs-cluster' | 'java-app' | 'lb' | 'web' | 'php-app' | 'rails-app' | 'nodejs-app' | 'memcached' | 'db-master' | 'monitoring-master' | 'custom'",
)

export type LayerType = typeof LayerTypeSchema.infer

export const LayerAttributesSchema = type({ '[string]': StringSchema })

export type LayerAttributes = typeof LayerAttributesSchema.infer

export const CloudWatchLogsTimeZoneSchema = type("'LOCAL' | 'UTC'").describe(
  'The preferred time zone for logs streamed to CloudWatch Logs. Valid values are <code>LOCAL</code> and <code>UTC</code>, for Coordinated Universal Time.',
)

export type CloudWatchLogsTimeZone = typeof CloudWatchLogsTimeZoneSchema.infer

export const CloudWatchLogsInitialPositionSchema = type("'start_of_file' | 'end_of_file'").describe(
  "Specifies where to start to read data (start_of_file or end_of_file). The default is start_of_file. It's only used if there is no state persisted for that log stream.",
)

export type CloudWatchLogsInitialPosition = typeof CloudWatchLogsInitialPositionSchema.infer

export const CloudWatchLogsEncodingSchema = type
  .enumerated(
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
  )
  .describe(
    'Specifies the encoding of the log file so that the file can be read correctly. The default is <code>utf_8</code>. Encodings supported by Python <code>codecs.decode()</code> can be used here.',
  )

export type CloudWatchLogsEncoding = typeof CloudWatchLogsEncodingSchema.infer

export const CloudWatchLogsLogStreamSchema = type({
  'LogGroupName?': type(StringSchema).and(
    type('unknown').describe(
      "Specifies the destination log group. A log group is created automatically if it doesn't already exist. Log group names can be between 1 and 512 characters long. Allowed characters include a-z, A-Z, 0-9, '_' (underscore), '-' (hyphen), '/' (forward slash), and '.' (period).",
    ),
  ),
  'DatetimeFormat?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies how the time stamp is extracted from logs. For more information, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/AgentReference.html">CloudWatch Logs Agent Reference</a>.',
    ),
  ),
  'TimeZone?': type(CloudWatchLogsTimeZoneSchema).and(
    type('unknown').describe('Specifies the time zone of log event time stamps.'),
  ),
  'File?': type(StringSchema).and(
    type('unknown').describe(
      "<p>Specifies log files that you want to push to CloudWatch Logs.</p> <p> <code>File</code> can point to a specific file or multiple files (by using wild card characters such as <code>/var/log/system.log*</code>). Only the latest file is pushed to CloudWatch Logs, based on file modification time. We recommend that you use wild card characters to specify a series of files of the same type, such as <code>access_log.2014-06-01-01</code>, <code>access_log.2014-06-01-02</code>, and so on by using a pattern like <code>access_log.*</code>. Don't use a wildcard to match multiple file types, such as <code>access_log_80</code> and <code>access_log_443</code>. To specify multiple, different file types, add another log stream entry to the configuration file, so that each log file type is stored in a different log group.</p> <p>Zipped files are not supported.</p>",
    ),
  ),
  'FileFingerprintLines?': type(StringSchema).and(
    type('unknown').describe(
      "Specifies the range of lines for identifying a file. The valid values are one number, or two dash-delimited numbers, such as '1', '2-5'. The default value is '1', meaning the first line is used to calculate the fingerprint. Fingerprint lines are not sent to CloudWatch Logs unless all specified lines are available.",
    ),
  ),
  'MultiLineStartPattern?': type(StringSchema).and(
    type('unknown').describe('Specifies the pattern for identifying the start of a log message.'),
  ),
  'InitialPosition?': type(CloudWatchLogsInitialPositionSchema).and(
    type('unknown').describe(
      'Specifies where to start to read data (start_of_file or end_of_file). The default is start_of_file. This setting is only used if there is no state persisted for that log stream.',
    ),
  ),
  'Encoding?': type(CloudWatchLogsEncodingSchema).and(
    type('unknown').describe(
      'Specifies the encoding of the log file so that the file can be read correctly. The default is <code>utf_8</code>. Encodings supported by Python <code>codecs.decode()</code> can be used here.',
    ),
  ),
  'BufferDuration?': type(IntegerSchema).and(
    type('unknown').describe(
      'Specifies the time duration for the batching of log events. The minimum value is 5000ms and default value is 5000ms.',
    ),
  ),
  'BatchCount?': type(IntegerSchema).and(
    type('unknown').describe(
      'Specifies the max number of log events in a batch, up to 10000. The default value is 1000.',
    ),
  ),
  'BatchSize?': type(IntegerSchema).and(
    type('unknown').describe(
      'Specifies the maximum size of log events in a batch, in bytes, up to 1048576 bytes. The default value is 32768 bytes. This size is calculated as the sum of all event messages in UTF-8, plus 26 bytes for each log event.',
    ),
  ),
}).describe(
  'Describes the Amazon CloudWatch logs configuration for a layer. For detailed information about members of this data type, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/AgentReference.html">CloudWatch Logs Agent Reference</a>.',
)

export type CloudWatchLogsLogStream = typeof CloudWatchLogsLogStreamSchema.infer

export const CloudWatchLogsLogStreamsSchema = type(CloudWatchLogsLogStreamSchema)
  .array()
  .describe('Describes the Amazon CloudWatch logs configuration for a layer.')

export type CloudWatchLogsLogStreams = typeof CloudWatchLogsLogStreamsSchema.infer

export const CloudWatchLogsConfigurationSchema = type({
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe('Whether CloudWatch Logs is enabled for a layer.'),
  ),
  'LogStreams?': type(CloudWatchLogsLogStreamsSchema).and(
    type('unknown').describe('A list of configuration options for CloudWatch Logs.'),
  ),
}).describe('Describes the Amazon CloudWatch logs configuration for a layer.')

export type CloudWatchLogsConfiguration = typeof CloudWatchLogsConfigurationSchema.infer

export const VolumeConfigurationSchema = type({
  MountPoint: type(StringSchema).and(
    type('unknown').describe('The volume mount point. For example "/dev/sdh".'),
  ),
  'RaidLevel?': type(IntegerSchema).and(
    type('unknown').describe(
      'The volume <a href="http://en.wikipedia.org/wiki/Standard_RAID_levels">RAID level</a>.',
    ),
  ),
  NumberOfDisks: type(IntegerSchema).and(
    type('unknown').describe('The number of disks in the volume.'),
  ),
  Size: type(IntegerSchema).and(type('unknown').describe('The volume size.')),
  'VolumeType?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The volume type. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSVolumeTypes.html"> Amazon EBS Volume Types</a>.</p> <ul> <li> <p> <code>standard</code> - Magnetic. Magnetic volumes must have a minimum size of 1 GiB and a maximum size of 1024 GiB.</p> </li> <li> <p> <code>io1</code> - Provisioned IOPS (SSD). PIOPS volumes must have a minimum size of 4 GiB and a maximum size of 16384 GiB.</p> </li> <li> <p> <code>gp2</code> - General Purpose (SSD). General purpose volumes must have a minimum size of 1 GiB and a maximum size of 16384 GiB.</p> </li> <li> <p> <code>st1</code> - Throughput Optimized hard disk drive (HDD). Throughput optimized HDD volumes must have a minimum size of 500 GiB and a maximum size of 16384 GiB.</p> </li> <li> <p> <code>sc1</code> - Cold HDD. Cold HDD volumes must have a minimum size of 500 GiB and a maximum size of 16384 GiB.</p> </li> </ul>',
    ),
  ),
  'Iops?': type(IntegerSchema).and(
    type('unknown').describe('For PIOPS volumes, the IOPS per disk.'),
  ),
  'Encrypted?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether an Amazon EBS volume is encrypted. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSEncryption.html">Amazon EBS Encryption</a>.',
    ),
  ),
}).describe('Describes an Amazon EBS volume configuration.')

export type VolumeConfiguration = typeof VolumeConfigurationSchema.infer

export const VolumeConfigurationsSchema = type(VolumeConfigurationSchema).array()

export type VolumeConfigurations = typeof VolumeConfigurationsSchema.infer

export const RecipesSchema = type({
  'Setup?': type(StringsSchema).and(
    type('unknown').describe(
      'An array of custom recipe names to be run following a <code>setup</code> event.',
    ),
  ),
  'Configure?': type(StringsSchema).and(
    type('unknown').describe(
      'An array of custom recipe names to be run following a <code>configure</code> event.',
    ),
  ),
  'Deploy?': type(StringsSchema).and(
    type('unknown').describe(
      'An array of custom recipe names to be run following a <code>deploy</code> event.',
    ),
  ),
  'Undeploy?': type(StringsSchema).and(
    type('unknown').describe(
      'An array of custom recipe names to be run following a <code>undeploy</code> event.',
    ),
  ),
  'Shutdown?': type(StringsSchema).and(
    type('unknown').describe(
      'An array of custom recipe names to be run following a <code>shutdown</code> event.',
    ),
  ),
}).describe(
  "<p>AWS OpsWorks Stacks supports five lifecycle events: <b>setup</b>, <b>configuration</b>, <b>deploy</b>, <b>undeploy</b>, and <b>shutdown</b>. For each layer, AWS OpsWorks Stacks runs a set of standard recipes for each event. In addition, you can provide custom recipes for any or all layers and events. AWS OpsWorks Stacks runs custom event recipes after the standard recipes. <code>LayerCustomRecipes</code> specifies the custom recipes for a particular layer to be run in response to each of the five events. </p> <p>To specify a recipe, use the cookbook's directory name in the repository followed by two colons and the recipe name, which is the recipe's file name without the .rb extension. For example: phpapp2::dbsetup specifies the dbsetup.rb recipe in the repository's phpapp2 folder.</p>",
)

export type Recipes = typeof RecipesSchema.infer

export const ShutdownEventConfigurationSchema = type({
  'ExecutionTimeout?': type(IntegerSchema).and(
    type('unknown').describe(
      'The time, in seconds, that AWS OpsWorks Stacks will wait after triggering a Shutdown event before shutting down an instance.',
    ),
  ),
  'DelayUntilElbConnectionsDrained?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether to enable Elastic Load Balancing connection draining. For more information, see <a href="https://docs.aws.amazon.com/ElasticLoadBalancing/latest/DeveloperGuide/TerminologyandKeyConcepts.html#conn-drain">Connection Draining</a> ',
    ),
  ),
}).describe('The Shutdown event configuration.')

export type ShutdownEventConfiguration = typeof ShutdownEventConfigurationSchema.infer

export const LifecycleEventConfigurationSchema = type({
  'Shutdown?': type(ShutdownEventConfigurationSchema).and(
    type('unknown').describe(
      'A <code>ShutdownEventConfiguration</code> object that specifies the Shutdown event configuration.',
    ),
  ),
}).describe('Specifies the lifecycle event configuration')

export type LifecycleEventConfiguration = typeof LifecycleEventConfigurationSchema.infer

export const CreateLayerRequestSchema = type({
  StackId: type(StringSchema).and(type('unknown').describe('The layer stack ID.')),
  Type: type(LayerTypeSchema).and(
    type('unknown').describe(
      'The layer type. A stack cannot have more than one built-in layer of the same type. It can have any number of custom layers. Built-in layers are not available in Chef 12 stacks.',
    ),
  ),
  Name: type(StringSchema).and(
    type('unknown').describe('The layer name, which is used by the console.'),
  ),
  Shortname: type(StringSchema).and(
    type('unknown').describe(
      "<p>For custom layers only, use this parameter to specify the layer's short name, which is used internally by AWS OpsWorks Stacks and by Chef recipes. The short name is also used as the name for the directory where your app files are installed. It can have a maximum of 200 characters, which are limited to the alphanumeric characters, '-', '_', and '.'.</p> <p>The built-in layers' short names are defined by AWS OpsWorks Stacks. For more information, see the <a href=\"https://docs.aws.amazon.com/opsworks/latest/userguide/layers.html\">Layer Reference</a>.</p>",
    ),
  ),
  'Attributes?': type(LayerAttributesSchema).and(
    type('unknown').describe(
      "<p>One or more user-defined key-value pairs to be added to the stack attributes.</p> <p>To create a cluster layer, set the <code>EcsClusterArn</code> attribute to the cluster's ARN.</p>",
    ),
  ),
  'CloudWatchLogsConfiguration?': type(CloudWatchLogsConfigurationSchema).and(
    type('unknown').describe(
      'Specifies CloudWatch Logs configuration options for the layer. For more information, see <a>CloudWatchLogsLogStream</a>.',
    ),
  ),
  'CustomInstanceProfileArn?': type(StringSchema).and(
    type('unknown').describe(
      'The ARN of an IAM profile to be used for the layer\'s EC2 instances. For more information about IAM ARNs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">Using Identifiers</a>.',
    ),
  ),
  'CustomJson?': type(StringSchema).and(
    type('unknown').describe(
      'A JSON-formatted string containing custom stack configuration and deployment attributes to be installed on the layer\'s instances. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingcookbook-json-override.html"> Using Custom JSON</a>. This feature is supported as of version 1.7.42 of the AWS CLI. ',
    ),
  ),
  'CustomSecurityGroupIds?': type(StringsSchema).and(
    type('unknown').describe('An array containing the layer custom security group IDs.'),
  ),
  'Packages?': type(StringsSchema).and(
    type('unknown').describe(
      'An array of <code>Package</code> objects that describes the layer packages.',
    ),
  ),
  'VolumeConfigurations?': type(VolumeConfigurationsSchema).and(
    type('unknown').describe(
      "A <code>VolumeConfigurations</code> object that describes the layer's Amazon EBS volumes.",
    ),
  ),
  'EnableAutoHealing?': type(BooleanSchema).and(
    type('unknown').describe('Whether to disable auto healing for the layer.'),
  ),
  'AutoAssignElasticIps?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether to automatically assign an <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/elastic-ip-addresses-eip.html">Elastic IP address</a> to the layer\'s instances. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinglayers-basics-edit.html">How to Edit a Layer</a>.',
    ),
  ),
  'AutoAssignPublicIps?': type(BooleanSchema).and(
    type('unknown').describe(
      'For stacks that are running in a VPC, whether to automatically assign a public IP address to the layer\'s instances. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinglayers-basics-edit.html">How to Edit a Layer</a>.',
    ),
  ),
  'CustomRecipes?': type(RecipesSchema).and(
    type('unknown').describe(
      'A <code>LayerCustomRecipes</code> object that specifies the layer custom recipes.',
    ),
  ),
  'InstallUpdatesOnBoot?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Whether to install operating system and package updates when the instance boots. The default value is <code>true</code>. To control when updates are installed, set this value to <code>false</code>. You must then update your instances manually by using <a>CreateDeployment</a> to run the <code>update_dependencies</code> stack command or by manually running <code>yum</code> (Amazon Linux) or <code>apt-get</code> (Ubuntu) on the instances. </p> <note> <p>To ensure that your instances have the latest security updates, we strongly recommend using the default value of <code>true</code>.</p> </note>',
    ),
  ),
  'UseEbsOptimizedInstances?': type(BooleanSchema).and(
    type('unknown').describe('Whether to use Amazon EBS-optimized instances.'),
  ),
  'LifecycleEventConfiguration?': type(LifecycleEventConfigurationSchema).and(
    type('unknown').describe(
      'A <code>LifeCycleEventConfiguration</code> object that you can use to configure the Shutdown event to specify an execution timeout and enable or disable Elastic Load Balancer connection draining.',
    ),
  ),
})

export type CreateLayerRequest = typeof CreateLayerRequestSchema.infer

export const CreateStackResultSchema = type({
  'StackId?': type(StringSchema).and(
    type('unknown').describe(
      'The stack ID, which is an opaque string that you use to identify the stack when performing actions such as <code>DescribeStacks</code>.',
    ),
  ),
}).describe('Contains the response to a <code>CreateStack</code> request.')

export type CreateStackResult = typeof CreateStackResultSchema.infer

export const CreateStackRequestSchema = type({
  Name: type(StringSchema).and(type('unknown').describe('The stack name.')),
  Region: type(StringSchema).and(
    type('unknown').describe(
      '<p>The stack\'s AWS region, such as <code>ap-south-1</code>. For more information about Amazon regions, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html">Regions and Endpoints</a>.</p> <note> <p>In the AWS CLI, this API maps to the <code>--stack-region</code> parameter. If the <code>--stack-region</code> parameter and the AWS CLI common parameter <code>--region</code> are set to the same value, the stack uses a <i>regional</i> endpoint. If the <code>--stack-region</code> parameter is not set, but the AWS CLI <code>--region</code> parameter is, this also results in a stack with a <i>regional</i> endpoint. However, if the <code>--region</code> parameter is set to <code>us-east-1</code>, and the <code>--stack-region</code> parameter is set to one of the following, then the stack uses a legacy or <i>classic</i> region: <code>us-west-1, us-west-2, sa-east-1, eu-central-1, eu-west-1, ap-northeast-1, ap-southeast-1, ap-southeast-2</code>. In this case, the actual API endpoint of the stack is in <code>us-east-1</code>. Only the preceding regions are supported as classic regions in the <code>us-east-1</code> API endpoint. Because it is a best practice to choose the regional endpoint that is closest to where you manage AWS, we recommend that you use regional endpoints for new stacks. The AWS CLI common <code>--region</code> parameter always specifies a regional API endpoint; it cannot be used to specify a classic AWS OpsWorks Stacks region.</p> </note>',
    ),
  ),
  'VpcId?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The ID of the VPC that the stack is to be launched into. The VPC must be in the stack\'s region. All instances are launched into this VPC. You cannot change the ID later.</p> <ul> <li> <p>If your account supports EC2-Classic, the default value is <code>no VPC</code>.</p> </li> <li> <p>If your account does not support EC2-Classic, the default value is the default VPC for the specified region.</p> </li> </ul> <p>If the VPC ID corresponds to a default VPC and you have specified either the <code>DefaultAvailabilityZone</code> or the <code>DefaultSubnetId</code> parameter only, AWS OpsWorks Stacks infers the value of the other parameter. If you specify neither parameter, AWS OpsWorks Stacks sets these parameters to the first valid Availability Zone for the specified region and the corresponding default VPC subnet ID, respectively.</p> <p>If you specify a nondefault VPC ID, note the following:</p> <ul> <li> <p>It must belong to a VPC in your account that is in the specified region.</p> </li> <li> <p>You must specify a value for <code>DefaultSubnetId</code>.</p> </li> </ul> <p>For more information about how to use AWS OpsWorks Stacks with a VPC, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingstacks-vpc.html">Running a Stack in a VPC</a>. For more information about default VPC and EC2-Classic, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-supported-platforms.html">Supported Platforms</a>. </p>',
    ),
  ),
  'Attributes?': type(StackAttributesSchema).and(
    type('unknown').describe(
      'One or more user-defined key-value pairs to be added to the stack attributes.',
    ),
  ),
  ServiceRoleArn: type(StringSchema).and(
    type('unknown').describe(
      'The stack\'s AWS Identity and Access Management (IAM) role, which allows AWS OpsWorks Stacks to work with AWS resources on your behalf. You must set this parameter to the Amazon Resource Name (ARN) for an existing IAM role. For more information about IAM ARNs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">Using Identifiers</a>.',
    ),
  ),
  DefaultInstanceProfileArn: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of an IAM profile that is the default profile for all of the stack\'s EC2 instances. For more information about IAM ARNs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">Using Identifiers</a>.',
    ),
  ),
  'DefaultOs?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The stack\'s default operating system, which is installed on every instance unless you specify a different operating system when you create the instance. You can specify one of the following.</p> <ul> <li> <p>A supported Linux operating system: An Amazon Linux version, such as <code>Amazon Linux 2018.03</code>, <code>Amazon Linux 2017.09</code>, <code>Amazon Linux 2017.03</code>, <code>Amazon Linux 2016.09</code>, <code>Amazon Linux 2016.03</code>, <code>Amazon Linux 2015.09</code>, or <code>Amazon Linux 2015.03</code>.</p> </li> <li> <p>A supported Ubuntu operating system, such as <code>Ubuntu 16.04 LTS</code>, <code>Ubuntu 14.04 LTS</code>, or <code>Ubuntu 12.04 LTS</code>.</p> </li> <li> <p> <code>CentOS Linux 7</code> </p> </li> <li> <p> <code>Red Hat Enterprise Linux 7</code> </p> </li> <li> <p>A supported Windows operating system, such as <code>Microsoft Windows Server 2012 R2 Base</code>, <code>Microsoft Windows Server 2012 R2 with SQL Server Express</code>, <code>Microsoft Windows Server 2012 R2 with SQL Server Standard</code>, or <code>Microsoft Windows Server 2012 R2 with SQL Server Web</code>.</p> </li> <li> <p>A custom AMI: <code>Custom</code>. You specify the custom AMI you want to use when you create instances. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-custom-ami.html"> Using Custom AMIs</a>.</p> </li> </ul> <p>The default option is the current Amazon Linux version. For more information about supported operating systems, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-os.html">AWS OpsWorks Stacks Operating Systems</a>.</p>',
    ),
  ),
  'HostnameTheme?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The stack's host name theme, with spaces replaced by underscores. The theme is used to generate host names for the stack's instances. By default, <code>HostnameTheme</code> is set to <code>Layer_Dependent</code>, which creates host names by appending integers to the layer's short name. The other themes are:</p> <ul> <li> <p> <code>Baked_Goods</code> </p> </li> <li> <p> <code>Clouds</code> </p> </li> <li> <p> <code>Europe_Cities</code> </p> </li> <li> <p> <code>Fruits</code> </p> </li> <li> <p> <code>Greek_Deities_and_Titans</code> </p> </li> <li> <p> <code>Legendary_creatures_from_Japan</code> </p> </li> <li> <p> <code>Planets_and_Moons</code> </p> </li> <li> <p> <code>Roman_Deities</code> </p> </li> <li> <p> <code>Scottish_Islands</code> </p> </li> <li> <p> <code>US_Cities</code> </p> </li> <li> <p> <code>Wild_Cats</code> </p> </li> </ul> <p>To obtain a generated host name, call <code>GetHostNameSuggestion</code>, which returns a host name based on the current theme.</p>",
    ),
  ),
  'DefaultAvailabilityZone?': type(StringSchema).and(
    type('unknown').describe(
      'The stack\'s default Availability Zone, which must be in the specified region. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html">Regions and Endpoints</a>. If you also specify a value for <code>DefaultSubnetId</code>, the subnet must be in the same zone. For more information, see the <code>VpcId</code> parameter description. ',
    ),
  ),
  'DefaultSubnetId?': type(StringSchema).and(
    type('unknown').describe(
      "The stack's default VPC subnet ID. This parameter is required if you specify a value for the <code>VpcId</code> parameter. All instances are launched into this subnet unless you specify otherwise when you create the instance. If you also specify a value for <code>DefaultAvailabilityZone</code>, the subnet must be in that zone. For information on default values and when this parameter is required, see the <code>VpcId</code> parameter description. ",
    ),
  ),
  'CustomJson?': type(StringSchema).and(
    type('unknown').describe(
      '<p>A string that contains user-defined, custom JSON. It can be used to override the corresponding default stack configuration attribute values or to pass data to recipes. The string should be in the following format:</p> <p> <code>"{\\"key1\\": \\"value1\\", \\"key2\\": \\"value2\\",...}"</code> </p> <p>For more information about custom JSON, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingstacks-json.html">Use Custom JSON to Modify the Stack Configuration Attributes</a>.</p>',
    ),
  ),
  'ConfigurationManager?': type(StackConfigurationManagerSchema).and(
    type('unknown').describe(
      'The configuration manager. When you create a stack we recommend that you use the configuration manager to specify the Chef version: 12, 11.10, or 11.4 for Linux stacks, or 12.2 for Windows stacks. The default value for Linux stacks is currently 12.',
    ),
  ),
  'ChefConfiguration?': type(ChefConfigurationSchema).and(
    type('unknown').describe(
      'A <code>ChefConfiguration</code> object that specifies whether to enable Berkshelf and the Berkshelf version on Chef 11.10 stacks. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingstacks-creating.html">Create a New Stack</a>.',
    ),
  ),
  'UseCustomCookbooks?': type(BooleanSchema).and(
    type('unknown').describe('Whether the stack uses custom cookbooks.'),
  ),
  'UseOpsworksSecurityGroups?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Whether to associate the AWS OpsWorks Stacks built-in security groups with the stack\'s layers.</p> <p>AWS OpsWorks Stacks provides a standard set of built-in security groups, one for each layer, which are associated with layers by default. With <code>UseOpsworksSecurityGroups</code> you can instead provide your own custom security groups. <code>UseOpsworksSecurityGroups</code> has the following settings: </p> <ul> <li> <p>True - AWS OpsWorks Stacks automatically associates the appropriate built-in security group with each layer (default setting). You can associate additional security groups with a layer after you create it, but you cannot delete the built-in security group.</p> </li> <li> <p>False - AWS OpsWorks Stacks does not associate built-in security groups with layers. You must create appropriate EC2 security groups and associate a security group with each layer that you create. However, you can still manually associate a built-in security group with a layer on creation; custom security groups are required only for those layers that need custom settings.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingstacks-creating.html">Create a New Stack</a>.</p>',
    ),
  ),
  'CustomCookbooksSource?': type(SourceSchema).and(
    type('unknown').describe(
      'Contains the information required to retrieve an app or cookbook from a repository. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingapps-creating.html">Adding Apps</a> or <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingcookbook.html">Cookbooks and Recipes</a>.',
    ),
  ),
  'DefaultSshKeyName?': type(StringSchema).and(
    type('unknown').describe(
      'A default Amazon EC2 key pair name. The default value is none. If you specify a key pair name, AWS OpsWorks installs the public key on the instance and you can use the private key with an SSH client to log in to the instance. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-ssh.html"> Using SSH to Communicate with an Instance</a> and <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/security-ssh-access.html"> Managing SSH Access</a>. You can override this setting by specifying a different key pair, or no key pair, when you <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-add.html"> create an instance</a>. ',
    ),
  ),
  'DefaultRootDeviceType?': type(RootDeviceTypeSchema).and(
    type('unknown').describe(
      'The default root device type. This value is the default for all instances in the stack, but you can override it when you create an instance. The default option is <code>instance-store</code>. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ComponentsAMIs.html#storage-for-the-root-device">Storage for the Root Device</a>.',
    ),
  ),
  'AgentVersion?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The default AWS OpsWorks Stacks agent version. You have the following options:</p> <ul> <li> <p>Auto-update - Set this parameter to <code>LATEST</code>. AWS OpsWorks Stacks automatically installs new agent versions on the stack's instances as soon as they are available.</p> </li> <li> <p>Fixed version - Set this parameter to your preferred agent version. To update the agent version, you must edit the stack configuration and specify a new version. AWS OpsWorks Stacks then automatically installs that version on the stack's instances.</p> </li> </ul> <p>The default setting is the most recent release of the agent. To specify an agent version, you must use the complete version number, not the abbreviated number shown on the console. For a list of available agent version numbers, call <a>DescribeAgentVersions</a>. AgentVersion cannot be set to Chef 12.2.</p> <note> <p>You can also specify an agent version when you create or update an instance, which overrides the stack's default setting.</p> </note>",
    ),
  ),
})

export type CreateStackRequest = typeof CreateStackRequestSchema.infer

export const CreateUserProfileResultSchema = type({
  'IamUserArn?': type(StringSchema).and(type('unknown').describe("The user's IAM ARN.")),
}).describe('Contains the response to a <code>CreateUserProfile</code> request.')

export type CreateUserProfileResult = typeof CreateUserProfileResultSchema.infer

export const CreateUserProfileRequestSchema = type({
  IamUserArn: type(StringSchema).and(
    type('unknown').describe("The user's IAM ARN; this can also be a federated user's ARN."),
  ),
  'SshUsername?': type(StringSchema).and(
    type('unknown').describe(
      "The user's SSH user name. The allowable characters are [a-z], [A-Z], [0-9], '-', and '_'. If the specified name includes other punctuation marks, AWS OpsWorks Stacks removes them. For example, <code>my.name</code> will be changed to <code>myname</code>. If you do not specify an SSH user name, AWS OpsWorks Stacks generates one from the IAM user name. ",
    ),
  ),
  'SshPublicKey?': type(StringSchema).and(type('unknown').describe("The user's public SSH key.")),
  'AllowSelfManagement?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether users can specify their own SSH public key through the My Settings page. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/security-settingsshkey.html">Setting an IAM User\'s Public SSH Key</a>.',
    ),
  ),
})

export type CreateUserProfileRequest = typeof CreateUserProfileRequestSchema.infer

export const DeleteAppRequestSchema = type({
  AppId: type(StringSchema).and(type('unknown').describe('The app ID.')),
})

export type DeleteAppRequest = typeof DeleteAppRequestSchema.infer

export const DeleteInstanceRequestSchema = type({
  InstanceId: type(StringSchema).and(type('unknown').describe('The instance ID.')),
  'DeleteElasticIp?': type(BooleanSchema).and(
    type('unknown').describe('Whether to delete the instance Elastic IP address.'),
  ),
  'DeleteVolumes?': type(BooleanSchema).and(
    type('unknown').describe("Whether to delete the instance's Amazon EBS volumes."),
  ),
})

export type DeleteInstanceRequest = typeof DeleteInstanceRequestSchema.infer

export const DeleteLayerRequestSchema = type({
  LayerId: type(StringSchema).and(type('unknown').describe('The layer ID.')),
})

export type DeleteLayerRequest = typeof DeleteLayerRequestSchema.infer

export const DeleteStackRequestSchema = type({
  StackId: type(StringSchema).and(type('unknown').describe('The stack ID.')),
})

export type DeleteStackRequest = typeof DeleteStackRequestSchema.infer

export const DeleteUserProfileRequestSchema = type({
  IamUserArn: type(StringSchema).and(
    type('unknown').describe("The user's IAM ARN. This can also be a federated user's ARN."),
  ),
})

export type DeleteUserProfileRequest = typeof DeleteUserProfileRequestSchema.infer

export const DeregisterEcsClusterRequestSchema = type({
  EcsClusterArn: type(StringSchema).and(
    type('unknown').describe("The cluster's Amazon Resource Number (ARN)."),
  ),
})

export type DeregisterEcsClusterRequest = typeof DeregisterEcsClusterRequestSchema.infer

export const DeregisterElasticIpRequestSchema = type({
  ElasticIp: type(StringSchema).and(type('unknown').describe('The Elastic IP address.')),
})

export type DeregisterElasticIpRequest = typeof DeregisterElasticIpRequestSchema.infer

export const DeregisterInstanceRequestSchema = type({
  InstanceId: type(StringSchema).and(type('unknown').describe('The instance ID.')),
})

export type DeregisterInstanceRequest = typeof DeregisterInstanceRequestSchema.infer

export const DeregisterRdsDbInstanceRequestSchema = type({
  RdsDbInstanceArn: type(StringSchema).and(
    type('unknown').describe("The Amazon RDS instance's ARN."),
  ),
})

export type DeregisterRdsDbInstanceRequest = typeof DeregisterRdsDbInstanceRequestSchema.infer

export const DeregisterVolumeRequestSchema = type({
  VolumeId: type(StringSchema).and(
    type('unknown').describe(
      'The AWS OpsWorks Stacks volume ID, which is the GUID that AWS OpsWorks Stacks assigned to the instance when you registered the volume with the stack, not the Amazon EC2 volume ID.',
    ),
  ),
})

export type DeregisterVolumeRequest = typeof DeregisterVolumeRequestSchema.infer

export const AgentVersionSchema = type({
  'Version?': type(StringSchema).and(type('unknown').describe('The agent version.')),
  'ConfigurationManager?': type(StackConfigurationManagerSchema).and(
    type('unknown').describe('The configuration manager.'),
  ),
}).describe('Describes an agent version.')

export type AgentVersion = typeof AgentVersionSchema.infer

export const AgentVersionsSchema = type(AgentVersionSchema).array()

export type AgentVersions = typeof AgentVersionsSchema.infer

export const DescribeAgentVersionsResultSchema = type({
  'AgentVersions?': type(AgentVersionsSchema).and(
    type('unknown').describe(
      'The agent versions for the specified stack or configuration manager. Note that this value is the complete version number, not the abbreviated number used by the console.',
    ),
  ),
}).describe('Contains the response to a <code>DescribeAgentVersions</code> request.')

export type DescribeAgentVersionsResult = typeof DescribeAgentVersionsResultSchema.infer

export const DescribeAgentVersionsRequestSchema = type({
  'StackId?': type(StringSchema).and(type('unknown').describe('The stack ID.')),
  'ConfigurationManager?': type(StackConfigurationManagerSchema).and(
    type('unknown').describe('The configuration manager.'),
  ),
})

export type DescribeAgentVersionsRequest = typeof DescribeAgentVersionsRequestSchema.infer

export const AppSchema = type({
  'AppId?': type(StringSchema).and(type('unknown').describe('The app ID.')),
  'StackId?': type(StringSchema).and(type('unknown').describe('The app stack ID.')),
  'Shortname?': type(StringSchema).and(type('unknown').describe("The app's short name.")),
  'Name?': type(StringSchema).and(type('unknown').describe('The app name.')),
  'Description?': type(StringSchema).and(type('unknown').describe('A description of the app.')),
  'DataSources?': type(DataSourcesSchema).and(type('unknown').describe("The app's data sources.")),
  'Type?': type(AppTypeSchema).and(type('unknown').describe('The app type.')),
  'AppSource?': type(SourceSchema).and(
    type('unknown').describe('A <code>Source</code> object that describes the app repository.'),
  ),
  'Domains?': type(StringsSchema).and(
    type('unknown').describe(
      "The app vhost settings with multiple domains separated by commas. For example: <code>'www.example.com, example.com'</code> ",
    ),
  ),
  'EnableSsl?': type(BooleanSchema).and(
    type('unknown').describe('Whether to enable SSL for the app.'),
  ),
  'SslConfiguration?': type(SslConfigurationSchema).and(
    type('unknown').describe('An <code>SslConfiguration</code> object with the SSL configuration.'),
  ),
  'Attributes?': type(AppAttributesSchema).and(type('unknown').describe('The stack attributes.')),
  'CreatedAt?': type(StringSchema).and(type('unknown').describe('When the app was created.')),
  'Environment?': type(EnvironmentVariablesSchema).and(
    type('unknown').describe(
      '<p>An array of <code>EnvironmentVariable</code> objects that specify environment variables to be associated with the app. After you deploy the app, these variables are defined on the associated app server instances. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingapps-creating.html#workingapps-creating-environment"> Environment Variables</a>. </p> <note> <p>There is no specific limit on the number of environment variables. However, the size of the associated data structure - which includes the variable names, values, and protected flag values - cannot exceed 20 KB. This limit should accommodate most if not all use cases, but if you do exceed it, you will cause an exception (API) with an "Environment: is too large (maximum is 20 KB)" message.</p> </note>',
    ),
  ),
}).describe('A description of the app.')

export type App = typeof AppSchema.infer

export const AppsSchema = type(AppSchema).array()

export type Apps = typeof AppsSchema.infer

export const DescribeAppsResultSchema = type({
  'Apps?': type(AppsSchema).and(
    type('unknown').describe(
      'An array of <code>App</code> objects that describe the specified apps. ',
    ),
  ),
}).describe('Contains the response to a <code>DescribeApps</code> request.')

export type DescribeAppsResult = typeof DescribeAppsResultSchema.infer

export const DescribeAppsRequestSchema = type({
  'StackId?': type(StringSchema).and(
    type('unknown').describe(
      'The app stack ID. If you use this parameter, <code>DescribeApps</code> returns a description of the apps in the specified stack.',
    ),
  ),
  'AppIds?': type(StringsSchema).and(
    type('unknown').describe(
      'An array of app IDs for the apps to be described. If you use this parameter, <code>DescribeApps</code> returns a description of the specified apps. Otherwise, it returns a description of every app.',
    ),
  ),
})

export type DescribeAppsRequest = typeof DescribeAppsRequestSchema.infer

export const DateTimeSchema = type('string')

export type DateTime = typeof DateTimeSchema.infer

export const CommandSchema = type({
  'CommandId?': type(StringSchema).and(type('unknown').describe('The command ID.')),
  'InstanceId?': type(StringSchema).and(
    type('unknown').describe('The ID of the instance where the command was executed.'),
  ),
  'DeploymentId?': type(StringSchema).and(type('unknown').describe('The command deployment ID.')),
  'CreatedAt?': type(DateTimeSchema).and(
    type('unknown').describe('Date and time when the command was run.'),
  ),
  'AcknowledgedAt?': type(DateTimeSchema).and(
    type('unknown').describe('Date and time when the command was acknowledged.'),
  ),
  'CompletedAt?': type(DateTimeSchema).and(
    type('unknown').describe('Date when the command completed.'),
  ),
  'Status?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The command status:</p> <ul> <li> <p>failed</p> </li> <li> <p>successful</p> </li> <li> <p>skipped</p> </li> <li> <p>pending</p> </li> </ul>',
    ),
  ),
  'ExitCode?': type(IntegerSchema).and(type('unknown').describe('The command exit code.')),
  'LogUrl?': type(StringSchema).and(type('unknown').describe('The URL of the command log.')),
  'Type?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The command type:</p> <ul> <li> <p> <code>configure</code> </p> </li> <li> <p> <code>deploy</code> </p> </li> <li> <p> <code>execute_recipes</code> </p> </li> <li> <p> <code>install_dependencies</code> </p> </li> <li> <p> <code>restart</code> </p> </li> <li> <p> <code>rollback</code> </p> </li> <li> <p> <code>setup</code> </p> </li> <li> <p> <code>start</code> </p> </li> <li> <p> <code>stop</code> </p> </li> <li> <p> <code>undeploy</code> </p> </li> <li> <p> <code>update_custom_cookbooks</code> </p> </li> <li> <p> <code>update_dependencies</code> </p> </li> </ul>',
    ),
  ),
}).describe('Describes a command.')

export type Command = typeof CommandSchema.infer

export const CommandsSchema = type(CommandSchema).array()

export type Commands = typeof CommandsSchema.infer

export const DescribeCommandsResultSchema = type({
  'Commands?': type(CommandsSchema).and(
    type('unknown').describe(
      'An array of <code>Command</code> objects that describe each of the specified commands.',
    ),
  ),
}).describe('Contains the response to a <code>DescribeCommands</code> request.')

export type DescribeCommandsResult = typeof DescribeCommandsResultSchema.infer

export const DescribeCommandsRequestSchema = type({
  'DeploymentId?': type(StringSchema).and(
    type('unknown').describe(
      'The deployment ID. If you include this parameter, <code>DescribeCommands</code> returns a description of the commands associated with the specified deployment.',
    ),
  ),
  'InstanceId?': type(StringSchema).and(
    type('unknown').describe(
      'The instance ID. If you include this parameter, <code>DescribeCommands</code> returns a description of the commands associated with the specified instance.',
    ),
  ),
  'CommandIds?': type(StringsSchema).and(
    type('unknown').describe(
      'An array of command IDs. If you include this parameter, <code>DescribeCommands</code> returns a description of the specified commands. Otherwise, it returns a description of every command.',
    ),
  ),
})

export type DescribeCommandsRequest = typeof DescribeCommandsRequestSchema.infer

export const DeploymentSchema = type({
  'DeploymentId?': type(StringSchema).and(type('unknown').describe('The deployment ID.')),
  'StackId?': type(StringSchema).and(type('unknown').describe('The stack ID.')),
  'AppId?': type(StringSchema).and(type('unknown').describe('The app ID.')),
  'CreatedAt?': type(DateTimeSchema).and(
    type('unknown').describe('Date when the deployment was created.'),
  ),
  'CompletedAt?': type(DateTimeSchema).and(
    type('unknown').describe('Date when the deployment completed.'),
  ),
  'Duration?': type(IntegerSchema).and(type('unknown').describe('The deployment duration.')),
  'IamUserArn?': type(StringSchema).and(type('unknown').describe("The user's IAM ARN.")),
  'Comment?': type(StringSchema).and(type('unknown').describe('A user-defined comment.')),
  'Command?': type(DeploymentCommandSchema).and(
    type('unknown').describe('Used to specify a stack or deployment command.'),
  ),
  'Status?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The deployment status:</p> <ul> <li> <p>running</p> </li> <li> <p>successful</p> </li> <li> <p>failed</p> </li> </ul>',
    ),
  ),
  'CustomJson?': type(StringSchema).and(
    type('unknown').describe(
      '<p>A string that contains user-defined custom JSON. It can be used to override the corresponding default stack configuration attribute values for stack or to pass data to recipes. The string should be in the following format:</p> <p> <code>"{\\"key1\\": \\"value1\\", \\"key2\\": \\"value2\\",...}"</code> </p> <p>For more information on custom JSON, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingstacks-json.html">Use Custom JSON to Modify the Stack Configuration Attributes</a>.</p>',
    ),
  ),
  'InstanceIds?': type(StringsSchema).and(
    type('unknown').describe('The IDs of the target instances.'),
  ),
}).describe('Describes a deployment of a stack or app.')

export type Deployment = typeof DeploymentSchema.infer

export const DeploymentsSchema = type(DeploymentSchema).array()

export type Deployments = typeof DeploymentsSchema.infer

export const DescribeDeploymentsResultSchema = type({
  'Deployments?': type(DeploymentsSchema).and(
    type('unknown').describe(
      'An array of <code>Deployment</code> objects that describe the deployments.',
    ),
  ),
}).describe('Contains the response to a <code>DescribeDeployments</code> request.')

export type DescribeDeploymentsResult = typeof DescribeDeploymentsResultSchema.infer

export const DescribeDeploymentsRequestSchema = type({
  'StackId?': type(StringSchema).and(
    type('unknown').describe(
      'The stack ID. If you include this parameter, the command returns a description of the commands associated with the specified stack.',
    ),
  ),
  'AppId?': type(StringSchema).and(
    type('unknown').describe(
      'The app ID. If you include this parameter, the command returns a description of the commands associated with the specified app.',
    ),
  ),
  'DeploymentIds?': type(StringsSchema).and(
    type('unknown').describe(
      'An array of deployment IDs to be described. If you include this parameter, the command returns a description of the specified deployments. Otherwise, it returns a description of every deployment.',
    ),
  ),
})

export type DescribeDeploymentsRequest = typeof DescribeDeploymentsRequestSchema.infer

export const EcsClusterSchema = type({
  'EcsClusterArn?': type(StringSchema).and(type('unknown').describe("The cluster's ARN.")),
  'EcsClusterName?': type(StringSchema).and(type('unknown').describe('The cluster name.')),
  'StackId?': type(StringSchema).and(type('unknown').describe('The stack ID.')),
  'RegisteredAt?': type(DateTimeSchema).and(
    type('unknown').describe('The time and date that the cluster was registered with the stack.'),
  ),
}).describe('Describes a registered Amazon ECS cluster.')

export type EcsCluster = typeof EcsClusterSchema.infer

export const EcsClustersSchema = type(EcsClusterSchema).array()

export type EcsClusters = typeof EcsClustersSchema.infer

export const DescribeEcsClustersResultSchema = type({
  'EcsClusters?': type(EcsClustersSchema).and(
    type('unknown').describe(
      'A list of <code>EcsCluster</code> objects containing the cluster descriptions.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      "If a paginated request does not return all of the remaining results, this parameter is set to a token that you can assign to the request object's <code>NextToken</code> parameter to retrieve the next set of results. If the previous paginated request returned all of the remaining results, this parameter is set to <code>null</code>.",
    ),
  ),
}).describe('Contains the response to a <code>DescribeEcsClusters</code> request.')

export type DescribeEcsClustersResult = typeof DescribeEcsClustersResultSchema.infer

export const DescribeEcsClustersRequestSchema = type({
  'EcsClusterArns?': type(StringsSchema).and(
    type('unknown').describe('A list of ARNs, one for each cluster to be described.'),
  ),
  'StackId?': type(StringSchema).and(
    type('unknown').describe(
      'A stack ID. <code>DescribeEcsClusters</code> returns a description of the cluster that is registered with the stack.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      "If the previous paginated request did not return all of the remaining results, the response object's<code>NextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>DescribeEcsClusters</code> again and assign that token to the request object's <code>NextToken</code> parameter. If there are no remaining results, the previous response object's <code>NextToken</code> parameter is set to <code>null</code>.",
    ),
  ),
  'MaxResults?': type(IntegerSchema).and(
    type('unknown').describe(
      'To receive a paginated response, use this parameter to specify the maximum number of results to be returned with a single call. If the number of available results exceeds this maximum, the response includes a <code>NextToken</code> value that you can assign to the <code>NextToken</code> request parameter to get the next set of results.',
    ),
  ),
})

export type DescribeEcsClustersRequest = typeof DescribeEcsClustersRequestSchema.infer

export const ElasticIpSchema = type({
  'Ip?': type(StringSchema).and(type('unknown').describe('The IP address.')),
  'Name?': type(StringSchema).and(type('unknown').describe('The name.')),
  'Domain?': type(StringSchema).and(type('unknown').describe('The domain.')),
  'Region?': type(StringSchema).and(
    type('unknown').describe(
      'The AWS region. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html">Regions and Endpoints</a>.',
    ),
  ),
  'InstanceId?': type(StringSchema).and(
    type('unknown').describe('The ID of the instance that the address is attached to.'),
  ),
}).describe('Describes an Elastic IP address.')

export type ElasticIp = typeof ElasticIpSchema.infer

export const ElasticIpsSchema = type(ElasticIpSchema).array()

export type ElasticIps = typeof ElasticIpsSchema.infer

export const DescribeElasticIpsResultSchema = type({
  'ElasticIps?': type(ElasticIpsSchema).and(
    type('unknown').describe(
      'An <code>ElasticIps</code> object that describes the specified Elastic IP addresses.',
    ),
  ),
}).describe('Contains the response to a <code>DescribeElasticIps</code> request.')

export type DescribeElasticIpsResult = typeof DescribeElasticIpsResultSchema.infer

export const DescribeElasticIpsRequestSchema = type({
  'InstanceId?': type(StringSchema).and(
    type('unknown').describe(
      'The instance ID. If you include this parameter, <code>DescribeElasticIps</code> returns a description of the Elastic IP addresses associated with the specified instance.',
    ),
  ),
  'StackId?': type(StringSchema).and(
    type('unknown').describe(
      'A stack ID. If you include this parameter, <code>DescribeElasticIps</code> returns a description of the Elastic IP addresses that are registered with the specified stack.',
    ),
  ),
  'Ips?': type(StringsSchema).and(
    type('unknown').describe(
      'An array of Elastic IP addresses to be described. If you include this parameter, <code>DescribeElasticIps</code> returns a description of the specified Elastic IP addresses. Otherwise, it returns a description of every Elastic IP address.',
    ),
  ),
})

export type DescribeElasticIpsRequest = typeof DescribeElasticIpsRequestSchema.infer

export const ElasticLoadBalancerSchema = type({
  'ElasticLoadBalancerName?': type(StringSchema).and(
    type('unknown').describe("The Elastic Load Balancing instance's name."),
  ),
  'Region?': type(StringSchema).and(type('unknown').describe("The instance's AWS region.")),
  'DnsName?': type(StringSchema).and(type('unknown').describe("The instance's public DNS name.")),
  'StackId?': type(StringSchema).and(
    type('unknown').describe('The ID of the stack that the instance is associated with.'),
  ),
  'LayerId?': type(StringSchema).and(
    type('unknown').describe('The ID of the layer that the instance is attached to.'),
  ),
  'VpcId?': type(StringSchema).and(type('unknown').describe('The VPC ID.')),
  'AvailabilityZones?': type(StringsSchema).and(
    type('unknown').describe('A list of Availability Zones.'),
  ),
  'SubnetIds?': type(StringsSchema).and(
    type('unknown').describe('A list of subnet IDs, if the stack is running in a VPC.'),
  ),
  'Ec2InstanceIds?': type(StringsSchema).and(
    type('unknown').describe(
      'A list of the EC2 instances that the Elastic Load Balancing instance is managing traffic for.',
    ),
  ),
}).describe('Describes an Elastic Load Balancing instance.')

export type ElasticLoadBalancer = typeof ElasticLoadBalancerSchema.infer

export const ElasticLoadBalancersSchema = type(ElasticLoadBalancerSchema).array()

export type ElasticLoadBalancers = typeof ElasticLoadBalancersSchema.infer

export const DescribeElasticLoadBalancersResultSchema = type({
  'ElasticLoadBalancers?': type(ElasticLoadBalancersSchema).and(
    type('unknown').describe(
      'A list of <code>ElasticLoadBalancer</code> objects that describe the specified Elastic Load Balancing instances.',
    ),
  ),
}).describe('Contains the response to a <code>DescribeElasticLoadBalancers</code> request.')

export type DescribeElasticLoadBalancersResult =
  typeof DescribeElasticLoadBalancersResultSchema.infer

export const DescribeElasticLoadBalancersRequestSchema = type({
  'StackId?': type(StringSchema).and(
    type('unknown').describe(
      "A stack ID. The action describes the stack's Elastic Load Balancing instances.",
    ),
  ),
  'LayerIds?': type(StringsSchema).and(
    type('unknown').describe(
      'A list of layer IDs. The action describes the Elastic Load Balancing instances for the specified layers.',
    ),
  ),
})

export type DescribeElasticLoadBalancersRequest =
  typeof DescribeElasticLoadBalancersRequestSchema.infer

export const ReportedOsSchema = type({
  'Family?': type(StringSchema).and(type('unknown').describe('The operating system family.')),
  'Name?': type(StringSchema).and(type('unknown').describe('The operating system name.')),
  'Version?': type(StringSchema).and(type('unknown').describe('The operating system version.')),
}).describe("A registered instance's reported operating system.")

export type ReportedOs = typeof ReportedOsSchema.infer

export const VirtualizationTypeSchema = type("'paravirtual' | 'hvm'")

export type VirtualizationType = typeof VirtualizationTypeSchema.infer

export const InstanceSchema = type({
  'AgentVersion?': type(StringSchema).and(
    type('unknown').describe(
      'The agent version. This parameter is set to <code>INHERIT</code> if the instance inherits the default stack setting or to a a version number for a fixed agent version.',
    ),
  ),
  'AmiId?': type(StringSchema).and(
    type('unknown').describe(
      'A custom AMI ID to be used to create the instance. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-custom-ami.html">Instances</a> ',
    ),
  ),
  'Architecture?': type(ArchitectureSchema).and(
    type('unknown').describe('The instance architecture: "i386" or "x86_64".'),
  ),
  'Arn?': type(StringSchema).and(
    type('unknown').describe("The instance's Amazon Resource Number (ARN)."),
  ),
  'AutoScalingType?': type(AutoScalingTypeSchema).and(
    type('unknown').describe('For load-based or time-based instances, the type.'),
  ),
  'AvailabilityZone?': type(StringSchema).and(
    type('unknown').describe(
      'The instance Availability Zone. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html">Regions and Endpoints</a>.',
    ),
  ),
  'BlockDeviceMappings?': type(BlockDeviceMappingsSchema).and(
    type('unknown').describe(
      "An array of <code>BlockDeviceMapping</code> objects that specify the instance's block device mappings.",
    ),
  ),
  'CreatedAt?': type(DateTimeSchema).and(
    type('unknown').describe('The time that the instance was created.'),
  ),
  'EbsOptimized?': type(BooleanSchema).and(
    type('unknown').describe('Whether this is an Amazon EBS-optimized instance.'),
  ),
  'Ec2InstanceId?': type(StringSchema).and(
    type('unknown').describe('The ID of the associated Amazon EC2 instance.'),
  ),
  'EcsClusterArn?': type(StringSchema).and(
    type('unknown').describe("For container instances, the Amazon ECS cluster's ARN."),
  ),
  'EcsContainerInstanceArn?': type(StringSchema).and(
    type('unknown').describe("For container instances, the instance's ARN."),
  ),
  'ElasticIp?': type(StringSchema).and(
    type('unknown').describe(
      'The instance <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/elastic-ip-addresses-eip.html">Elastic IP address </a>.',
    ),
  ),
  'Hostname?': type(StringSchema).and(type('unknown').describe('The instance host name.')),
  'InfrastructureClass?': type(StringSchema).and(
    type('unknown').describe(
      'For registered instances, the infrastructure class: <code>ec2</code> or <code>on-premises</code>.',
    ),
  ),
  'InstallUpdatesOnBoot?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Whether to install operating system and package updates when the instance boots. The default value is <code>true</code>. If this value is set to <code>false</code>, you must then update your instances manually by using <a>CreateDeployment</a> to run the <code>update_dependencies</code> stack command or by manually running <code>yum</code> (Amazon Linux) or <code>apt-get</code> (Ubuntu) on the instances. </p> <note> <p>We strongly recommend using the default value of <code>true</code>, to ensure that your instances have the latest security updates.</p> </note>',
    ),
  ),
  'InstanceId?': type(StringSchema).and(type('unknown').describe('The instance ID.')),
  'InstanceProfileArn?': type(StringSchema).and(
    type('unknown').describe(
      'The ARN of the instance\'s IAM profile. For more information about IAM ARNs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">Using Identifiers</a>.',
    ),
  ),
  'InstanceType?': type(StringSchema).and(
    type('unknown').describe('The instance type, such as <code>t2.micro</code>.'),
  ),
  'LastServiceErrorId?': type(StringSchema).and(
    type('unknown').describe(
      'The ID of the last service error. For more information, call <a>DescribeServiceErrors</a>.',
    ),
  ),
  'LayerIds?': type(StringsSchema).and(
    type('unknown').describe('An array containing the instance layer IDs.'),
  ),
  'Os?': type(StringSchema).and(type('unknown').describe("The instance's operating system.")),
  'Platform?': type(StringSchema).and(type('unknown').describe("The instance's platform.")),
  'PrivateDns?': type(StringSchema).and(
    type('unknown').describe("The instance's private DNS name."),
  ),
  'PrivateIp?': type(StringSchema).and(
    type('unknown').describe("The instance's private IP address."),
  ),
  'PublicDns?': type(StringSchema).and(type('unknown').describe('The instance public DNS name.')),
  'PublicIp?': type(StringSchema).and(type('unknown').describe('The instance public IP address.')),
  'RegisteredBy?': type(StringSchema).and(
    type('unknown').describe('For registered instances, who performed the registration.'),
  ),
  'ReportedAgentVersion?': type(StringSchema).and(
    type('unknown').describe("The instance's reported AWS OpsWorks Stacks agent version."),
  ),
  'ReportedOs?': type(ReportedOsSchema).and(
    type('unknown').describe('For registered instances, the reported operating system.'),
  ),
  'RootDeviceType?': type(RootDeviceTypeSchema).and(
    type('unknown').describe(
      'The instance\'s root device type. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ComponentsAMIs.html#storage-for-the-root-device">Storage for the Root Device</a>.',
    ),
  ),
  'RootDeviceVolumeId?': type(StringSchema).and(
    type('unknown').describe('The root device volume ID.'),
  ),
  'SecurityGroupIds?': type(StringsSchema).and(
    type('unknown').describe('An array containing the instance security group IDs.'),
  ),
  'SshHostDsaKeyFingerprint?': type(StringSchema).and(
    type('unknown').describe("The SSH key's Deep Security Agent (DSA) fingerprint."),
  ),
  'SshHostRsaKeyFingerprint?': type(StringSchema).and(
    type('unknown').describe("The SSH key's RSA fingerprint."),
  ),
  'SshKeyName?': type(StringSchema).and(
    type('unknown').describe("The instance's Amazon EC2 key-pair name."),
  ),
  'StackId?': type(StringSchema).and(type('unknown').describe('The stack ID.')),
  'Status?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The instance status:</p> <ul> <li> <p> <code>booting</code> </p> </li> <li> <p> <code>connection_lost</code> </p> </li> <li> <p> <code>online</code> </p> </li> <li> <p> <code>pending</code> </p> </li> <li> <p> <code>rebooting</code> </p> </li> <li> <p> <code>requested</code> </p> </li> <li> <p> <code>running_setup</code> </p> </li> <li> <p> <code>setup_failed</code> </p> </li> <li> <p> <code>shutting_down</code> </p> </li> <li> <p> <code>start_failed</code> </p> </li> <li> <p> <code>stop_failed</code> </p> </li> <li> <p> <code>stopped</code> </p> </li> <li> <p> <code>stopping</code> </p> </li> <li> <p> <code>terminated</code> </p> </li> <li> <p> <code>terminating</code> </p> </li> </ul>',
    ),
  ),
  'SubnetId?': type(StringSchema).and(
    type('unknown').describe(
      "The instance's subnet ID; applicable only if the stack is running in a VPC.",
    ),
  ),
  'Tenancy?': type(StringSchema).and(
    type('unknown').describe(
      "The instance's tenancy option, such as <code>dedicated</code> or <code>host</code>.",
    ),
  ),
  'VirtualizationType?': type(VirtualizationTypeSchema).and(
    type('unknown').describe(
      "The instance's virtualization type: <code>paravirtual</code> or <code>hvm</code>.",
    ),
  ),
}).describe('Describes an instance.')

export type Instance = typeof InstanceSchema.infer

export const InstancesSchema = type(InstanceSchema).array()

export type Instances = typeof InstancesSchema.infer

export const DescribeInstancesResultSchema = type({
  'Instances?': type(InstancesSchema).and(
    type('unknown').describe(
      'An array of <code>Instance</code> objects that describe the instances.',
    ),
  ),
}).describe('Contains the response to a <code>DescribeInstances</code> request.')

export type DescribeInstancesResult = typeof DescribeInstancesResultSchema.infer

export const DescribeInstancesRequestSchema = type({
  'StackId?': type(StringSchema).and(
    type('unknown').describe(
      'A stack ID. If you use this parameter, <code>DescribeInstances</code> returns descriptions of the instances associated with the specified stack.',
    ),
  ),
  'LayerId?': type(StringSchema).and(
    type('unknown').describe(
      'A layer ID. If you use this parameter, <code>DescribeInstances</code> returns descriptions of the instances associated with the specified layer.',
    ),
  ),
  'InstanceIds?': type(StringsSchema).and(
    type('unknown').describe(
      'An array of instance IDs to be described. If you use this parameter, <code>DescribeInstances</code> returns a description of the specified instances. Otherwise, it returns a description of every instance.',
    ),
  ),
})

export type DescribeInstancesRequest = typeof DescribeInstancesRequestSchema.infer

export const LayerSchema = type({
  'Arn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Number (ARN) of a layer.'),
  ),
  'StackId?': type(StringSchema).and(type('unknown').describe('The layer stack ID.')),
  'LayerId?': type(StringSchema).and(type('unknown').describe('The layer ID.')),
  'Type?': type(LayerTypeSchema).and(type('unknown').describe('The layer type.')),
  'Name?': type(StringSchema).and(type('unknown').describe('The layer name.')),
  'Shortname?': type(StringSchema).and(type('unknown').describe('The layer short name.')),
  'Attributes?': type(LayerAttributesSchema).and(
    type('unknown').describe(
      "<p>The layer attributes.</p> <p>For the <code>HaproxyStatsPassword</code>, <code>MysqlRootPassword</code>, and <code>GangliaPassword</code> attributes, AWS OpsWorks Stacks returns <code>*****FILTERED*****</code> instead of the actual value</p> <p>For an ECS Cluster layer, AWS OpsWorks Stacks the <code>EcsClusterArn</code> attribute is set to the cluster's ARN.</p>",
    ),
  ),
  'CloudWatchLogsConfiguration?': type(CloudWatchLogsConfigurationSchema).and(
    type('unknown').describe('The Amazon CloudWatch Logs configuration settings for the layer.'),
  ),
  'CustomInstanceProfileArn?': type(StringSchema).and(
    type('unknown').describe(
      'The ARN of the default IAM profile to be used for the layer\'s EC2 instances. For more information about IAM ARNs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">Using Identifiers</a>.',
    ),
  ),
  'CustomJson?': type(StringSchema).and(
    type('unknown').describe(
      "A JSON formatted string containing the layer's custom stack configuration and deployment attributes.",
    ),
  ),
  'CustomSecurityGroupIds?': type(StringsSchema).and(
    type('unknown').describe("An array containing the layer's custom security group IDs."),
  ),
  'DefaultSecurityGroupNames?': type(StringsSchema).and(
    type('unknown').describe("An array containing the layer's security group names."),
  ),
  'Packages?': type(StringsSchema).and(
    type('unknown').describe(
      "An array of <code>Package</code> objects that describe the layer's packages.",
    ),
  ),
  'VolumeConfigurations?': type(VolumeConfigurationsSchema).and(
    type('unknown').describe(
      "A <code>VolumeConfigurations</code> object that describes the layer's Amazon EBS volumes.",
    ),
  ),
  'EnableAutoHealing?': type(BooleanSchema).and(
    type('unknown').describe('Whether auto healing is disabled for the layer.'),
  ),
  'AutoAssignElasticIps?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether to automatically assign an <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/elastic-ip-addresses-eip.html">Elastic IP address</a> to the layer\'s instances. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinglayers-basics-edit.html">How to Edit a Layer</a>.',
    ),
  ),
  'AutoAssignPublicIps?': type(BooleanSchema).and(
    type('unknown').describe(
      'For stacks that are running in a VPC, whether to automatically assign a public IP address to the layer\'s instances. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinglayers-basics-edit.html">How to Edit a Layer</a>.',
    ),
  ),
  'DefaultRecipes?': type(RecipesSchema).and(
    type('unknown').describe(
      "<p>AWS OpsWorks Stacks supports five lifecycle events: <b>setup</b>, <b>configuration</b>, <b>deploy</b>, <b>undeploy</b>, and <b>shutdown</b>. For each layer, AWS OpsWorks Stacks runs a set of standard recipes for each event. You can also provide custom recipes for any or all layers and events. AWS OpsWorks Stacks runs custom event recipes after the standard recipes. <code>LayerCustomRecipes</code> specifies the custom recipes for a particular layer to be run in response to each of the five events.</p> <p>To specify a recipe, use the cookbook's directory name in the repository followed by two colons and the recipe name, which is the recipe's file name without the <code>.rb</code> extension. For example: <code>phpapp2::dbsetup</code> specifies the <code>dbsetup.rb</code> recipe in the repository's <code>phpapp2</code> folder.</p>",
    ),
  ),
  'CustomRecipes?': type(RecipesSchema).and(
    type('unknown').describe(
      "A <code>LayerCustomRecipes</code> object that specifies the layer's custom recipes.",
    ),
  ),
  'CreatedAt?': type(DateTimeSchema).and(
    type('unknown').describe('Date when the layer was created.'),
  ),
  'InstallUpdatesOnBoot?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Whether to install operating system and package updates when the instance boots. The default value is <code>true</code>. If this value is set to <code>false</code>, you must then update your instances manually by using <a>CreateDeployment</a> to run the <code>update_dependencies</code> stack command or manually running <code>yum</code> (Amazon Linux) or <code>apt-get</code> (Ubuntu) on the instances. </p> <note> <p>We strongly recommend using the default value of <code>true</code>, to ensure that your instances have the latest security updates.</p> </note>',
    ),
  ),
  'UseEbsOptimizedInstances?': type(BooleanSchema).and(
    type('unknown').describe('Whether the layer uses Amazon EBS-optimized instances.'),
  ),
  'LifecycleEventConfiguration?': type(LifecycleEventConfigurationSchema).and(
    type('unknown').describe(
      'A <code>LifeCycleEventConfiguration</code> object that specifies the Shutdown event configuration.',
    ),
  ),
}).describe('Describes a layer.')

export type Layer = typeof LayerSchema.infer

export const LayersSchema = type(LayerSchema).array()

export type Layers = typeof LayersSchema.infer

export const DescribeLayersResultSchema = type({
  'Layers?': type(LayersSchema).and(
    type('unknown').describe('An array of <code>Layer</code> objects that describe the layers.'),
  ),
}).describe('Contains the response to a <code>DescribeLayers</code> request.')

export type DescribeLayersResult = typeof DescribeLayersResultSchema.infer

export const DescribeLayersRequestSchema = type({
  'StackId?': type(StringSchema).and(type('unknown').describe('The stack ID.')),
  'LayerIds?': type(StringsSchema).and(
    type('unknown').describe(
      'An array of layer IDs that specify the layers to be described. If you omit this parameter, <code>DescribeLayers</code> returns a description of every layer in the specified stack.',
    ),
  ),
})

export type DescribeLayersRequest = typeof DescribeLayersRequestSchema.infer

export const MinuteSchema = type('number.integer >= 1 & number.integer <= 100')

export type Minute = typeof MinuteSchema.infer

export const DoubleSchema = type('number')

export type Double = typeof DoubleSchema.infer

export const AutoScalingThresholdsSchema = type({
  'InstanceCount?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of instances to add or remove when the load exceeds a threshold.',
    ),
  ),
  'ThresholdsWaitTime?': type(MinuteSchema).and(
    type('unknown').describe(
      'The amount of time, in minutes, that the load must exceed a threshold before more instances are added or removed.',
    ),
  ),
  'IgnoreMetricsTime?': type(MinuteSchema).and(
    type('unknown').describe(
      "The amount of time (in minutes) after a scaling event occurs that AWS OpsWorks Stacks should ignore metrics and suppress additional scaling events. For example, AWS OpsWorks Stacks adds new instances following an upscaling event but the instances won't start reducing the load until they have been booted and configured. There is no point in raising additional scaling events during that operation, which typically takes several minutes. <code>IgnoreMetricsTime</code> allows you to direct AWS OpsWorks Stacks to suppress scaling events long enough to get the new instances online.",
    ),
  ),
  'CpuThreshold?': type(DoubleSchema).and(
    type('unknown').describe(
      'The CPU utilization threshold, as a percent of the available CPU. A value of -1 disables the threshold.',
    ),
  ),
  'MemoryThreshold?': type(DoubleSchema).and(
    type('unknown').describe(
      'The memory utilization threshold, as a percent of the available memory. A value of -1 disables the threshold.',
    ),
  ),
  'LoadThreshold?': type(DoubleSchema).and(
    type('unknown').describe(
      'The load threshold. A value of -1 disables the threshold. For more information about how load is computed, see <a href="http://en.wikipedia.org/wiki/Load_%28computing%29">Load (computing)</a>.',
    ),
  ),
  'Alarms?': type(StringsSchema).and(
    type('unknown').describe(
      '<p>Custom Cloudwatch auto scaling alarms, to be used as thresholds. This parameter takes a list of up to five alarm names, which are case sensitive and must be in the same region as the stack.</p> <note> <p>To use custom alarms, you must update your service role to allow <code>cloudwatch:DescribeAlarms</code>. You can either have AWS OpsWorks Stacks update the role for you when you first use this feature or you can edit the role manually. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-servicerole.html">Allowing AWS OpsWorks Stacks to Act on Your Behalf</a>.</p> </note>',
    ),
  ),
}).describe(
  'Describes a load-based auto scaling upscaling or downscaling threshold configuration, which specifies when AWS OpsWorks Stacks starts or stops load-based instances.',
)

export type AutoScalingThresholds = typeof AutoScalingThresholdsSchema.infer

export const LoadBasedAutoScalingConfigurationSchema = type({
  'LayerId?': type(StringSchema).and(type('unknown').describe('The layer ID.')),
  'Enable?': type(BooleanSchema).and(
    type('unknown').describe('Whether load-based auto scaling is enabled for the layer.'),
  ),
  'UpScaling?': type(AutoScalingThresholdsSchema).and(
    type('unknown').describe(
      'An <code>AutoScalingThresholds</code> object that describes the upscaling configuration, which defines how and when AWS OpsWorks Stacks increases the number of instances.',
    ),
  ),
  'DownScaling?': type(AutoScalingThresholdsSchema).and(
    type('unknown').describe(
      'An <code>AutoScalingThresholds</code> object that describes the downscaling configuration, which defines how and when AWS OpsWorks Stacks reduces the number of instances.',
    ),
  ),
}).describe("Describes a layer's load-based auto scaling configuration.")

export type LoadBasedAutoScalingConfiguration = typeof LoadBasedAutoScalingConfigurationSchema.infer

export const LoadBasedAutoScalingConfigurationsSchema = type(
  LoadBasedAutoScalingConfigurationSchema,
).array()

export type LoadBasedAutoScalingConfigurations =
  typeof LoadBasedAutoScalingConfigurationsSchema.infer

export const DescribeLoadBasedAutoScalingResultSchema = type({
  'LoadBasedAutoScalingConfigurations?': type(LoadBasedAutoScalingConfigurationsSchema).and(
    type('unknown').describe(
      "An array of <code>LoadBasedAutoScalingConfiguration</code> objects that describe each layer's configuration.",
    ),
  ),
}).describe('Contains the response to a <code>DescribeLoadBasedAutoScaling</code> request.')

export type DescribeLoadBasedAutoScalingResult =
  typeof DescribeLoadBasedAutoScalingResultSchema.infer

export const DescribeLoadBasedAutoScalingRequestSchema = type({
  LayerIds: type(StringsSchema).and(type('unknown').describe('An array of layer IDs.')),
})

export type DescribeLoadBasedAutoScalingRequest =
  typeof DescribeLoadBasedAutoScalingRequestSchema.infer

export const SelfUserProfileSchema = type({
  'IamUserArn?': type(StringSchema).and(type('unknown').describe("The user's IAM ARN.")),
  'Name?': type(StringSchema).and(type('unknown').describe("The user's name.")),
  'SshUsername?': type(StringSchema).and(type('unknown').describe("The user's SSH user name.")),
  'SshPublicKey?': type(StringSchema).and(type('unknown').describe("The user's SSH public key.")),
}).describe("Describes a user's SSH information.")

export type SelfUserProfile = typeof SelfUserProfileSchema.infer

export const DescribeMyUserProfileResultSchema = type({
  'UserProfile?': type(SelfUserProfileSchema).and(
    type('unknown').describe(
      "A <code>UserProfile</code> object that describes the user's SSH information.",
    ),
  ),
}).describe('Contains the response to a <code>DescribeMyUserProfile</code> request.')

export type DescribeMyUserProfileResult = typeof DescribeMyUserProfileResultSchema.infer

export const OperatingSystemConfigurationManagerSchema = type({
  'Name?': type(StringSchema).and(
    type('unknown').describe('The name of the configuration manager, which is Chef.'),
  ),
  'Version?': type(StringSchema).and(
    type('unknown').describe(
      'The versions of the configuration manager that are supported by an operating system.',
    ),
  ),
}).describe(
  'A block that contains information about the configuration manager (Chef) and the versions of the configuration manager that are supported for an operating system.',
)

export type OperatingSystemConfigurationManager =
  typeof OperatingSystemConfigurationManagerSchema.infer

export const OperatingSystemConfigurationManagersSchema = type(
  OperatingSystemConfigurationManagerSchema,
).array()

export type OperatingSystemConfigurationManagers =
  typeof OperatingSystemConfigurationManagersSchema.infer

export const OperatingSystemSchema = type({
  'Name?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the operating system, such as <code>Amazon Linux 2018.03</code>.',
    ),
  ),
  'Id?': type(StringSchema).and(
    type('unknown').describe(
      'The ID of a supported operating system, such as <code>Amazon Linux 2018.03</code>.',
    ),
  ),
  'Type?': type(StringSchema).and(
    type('unknown').describe(
      'The type of a supported operating system, either <code>Linux</code> or <code>Windows</code>.',
    ),
  ),
  'ConfigurationManagers?': type(OperatingSystemConfigurationManagersSchema).and(
    type('unknown').describe(
      'Supported configuration manager name and versions for an AWS OpsWorks Stacks operating system.',
    ),
  ),
  'ReportedName?': type(StringSchema).and(
    type('unknown').describe('A short name for the operating system manufacturer.'),
  ),
  'ReportedVersion?': type(StringSchema).and(
    type('unknown').describe(
      'The version of the operating system, including the release and edition, if applicable.',
    ),
  ),
  'Supported?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates that an operating system is not supported for new instances.',
    ),
  ),
}).describe('Describes supported operating systems in AWS OpsWorks Stacks.')

export type OperatingSystem = typeof OperatingSystemSchema.infer

export const OperatingSystemsSchema = type(OperatingSystemSchema).array()

export type OperatingSystems = typeof OperatingSystemsSchema.infer

export const DescribeOperatingSystemsResponseSchema = type({
  'OperatingSystems?': type(OperatingSystemsSchema).and(
    type('unknown').describe(
      'Contains information in response to a <code>DescribeOperatingSystems</code> request.',
    ),
  ),
}).describe('The response to a <code>DescribeOperatingSystems</code> request.')

export type DescribeOperatingSystemsResponse = typeof DescribeOperatingSystemsResponseSchema.infer

export const PermissionSchema = type({
  'StackId?': type(StringSchema).and(type('unknown').describe('A stack ID.')),
  'IamUserArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) for an AWS Identity and Access Management (IAM) role. For more information about IAM ARNs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">Using Identifiers</a>.',
    ),
  ),
  'AllowSsh?': type(BooleanSchema).and(type('unknown').describe('Whether the user can use SSH.')),
  'AllowSudo?': type(BooleanSchema).and(
    type('unknown').describe('Whether the user can use <b>sudo</b>.'),
  ),
  'Level?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The user\'s permission level, which must be the following:</p> <ul> <li> <p> <code>deny</code> </p> </li> <li> <p> <code>show</code> </p> </li> <li> <p> <code>deploy</code> </p> </li> <li> <p> <code>manage</code> </p> </li> <li> <p> <code>iam_only</code> </p> </li> </ul> <p>For more information on the permissions associated with these levels, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a> </p>',
    ),
  ),
}).describe('Describes stack or user permissions.')

export type Permission = typeof PermissionSchema.infer

export const PermissionsSchema = type(PermissionSchema).array()

export type Permissions = typeof PermissionsSchema.infer

export const DescribePermissionsResultSchema = type({
  'Permissions?': type(PermissionsSchema).and(
    type('unknown').describe(
      "<p>An array of <code>Permission</code> objects that describe the stack permissions.</p> <ul> <li> <p>If the request object contains only a stack ID, the array contains a <code>Permission</code> object with permissions for each of the stack IAM ARNs.</p> </li> <li> <p>If the request object contains only an IAM ARN, the array contains a <code>Permission</code> object with permissions for each of the user's stack IDs.</p> </li> <li> <p>If the request contains a stack ID and an IAM ARN, the array contains a single <code>Permission</code> object with permissions for the specified stack and IAM ARN.</p> </li> </ul>",
    ),
  ),
}).describe('Contains the response to a <code>DescribePermissions</code> request.')

export type DescribePermissionsResult = typeof DescribePermissionsResultSchema.infer

export const DescribePermissionsRequestSchema = type({
  'IamUserArn?': type(StringSchema).and(
    type('unknown').describe(
      'The user\'s IAM ARN. This can also be a federated user\'s ARN. For more information about IAM ARNs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">Using Identifiers</a>.',
    ),
  ),
  'StackId?': type(StringSchema).and(type('unknown').describe('The stack ID.')),
})

export type DescribePermissionsRequest = typeof DescribePermissionsRequestSchema.infer

export const RaidArraySchema = type({
  'RaidArrayId?': type(StringSchema).and(type('unknown').describe('The array ID.')),
  'InstanceId?': type(StringSchema).and(type('unknown').describe('The instance ID.')),
  'Name?': type(StringSchema).and(type('unknown').describe('The array name.')),
  'RaidLevel?': type(IntegerSchema).and(
    type('unknown').describe(
      'The <a href="http://en.wikipedia.org/wiki/Standard_RAID_levels">RAID level</a>.',
    ),
  ),
  'NumberOfDisks?': type(IntegerSchema).and(
    type('unknown').describe('The number of disks in the array.'),
  ),
  'Size?': type(IntegerSchema).and(type('unknown').describe("The array's size.")),
  'Device?': type(StringSchema).and(
    type('unknown').describe("The array's Linux device. For example /dev/mdadm0."),
  ),
  'MountPoint?': type(StringSchema).and(type('unknown').describe("The array's mount point.")),
  'AvailabilityZone?': type(StringSchema).and(
    type('unknown').describe(
      'The array\'s Availability Zone. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html">Regions and Endpoints</a>.',
    ),
  ),
  'CreatedAt?': type(DateTimeSchema).and(
    type('unknown').describe('When the RAID array was created.'),
  ),
  'StackId?': type(StringSchema).and(type('unknown').describe('The stack ID.')),
  'VolumeType?': type(StringSchema).and(
    type('unknown').describe('The volume type, standard or PIOPS.'),
  ),
  'Iops?': type(IntegerSchema).and(
    type('unknown').describe('For PIOPS volumes, the IOPS per disk.'),
  ),
}).describe("Describes an instance's RAID array.")

export type RaidArray = typeof RaidArraySchema.infer

export const RaidArraysSchema = type(RaidArraySchema).array()

export type RaidArrays = typeof RaidArraysSchema.infer

export const DescribeRaidArraysResultSchema = type({
  'RaidArrays?': type(RaidArraysSchema).and(
    type('unknown').describe(
      'A <code>RaidArrays</code> object that describes the specified RAID arrays.',
    ),
  ),
}).describe('Contains the response to a <code>DescribeRaidArrays</code> request.')

export type DescribeRaidArraysResult = typeof DescribeRaidArraysResultSchema.infer

export const DescribeRaidArraysRequestSchema = type({
  'InstanceId?': type(StringSchema).and(
    type('unknown').describe(
      'The instance ID. If you use this parameter, <code>DescribeRaidArrays</code> returns descriptions of the RAID arrays associated with the specified instance. ',
    ),
  ),
  'StackId?': type(StringSchema).and(type('unknown').describe('The stack ID.')),
  'RaidArrayIds?': type(StringsSchema).and(
    type('unknown').describe(
      'An array of RAID array IDs. If you use this parameter, <code>DescribeRaidArrays</code> returns descriptions of the specified arrays. Otherwise, it returns a description of every array.',
    ),
  ),
})

export type DescribeRaidArraysRequest = typeof DescribeRaidArraysRequestSchema.infer

export const RdsDbInstanceSchema = type({
  'RdsDbInstanceArn?': type(StringSchema).and(type('unknown').describe("The instance's ARN.")),
  'DbInstanceIdentifier?': type(StringSchema).and(
    type('unknown').describe('The DB instance identifier.'),
  ),
  'DbUser?': type(StringSchema).and(type('unknown').describe('The master user name.')),
  'DbPassword?': type(StringSchema).and(
    type('unknown').describe(
      'AWS OpsWorks Stacks returns <code>*****FILTERED*****</code> instead of the actual value.',
    ),
  ),
  'Region?': type(StringSchema).and(type('unknown').describe("The instance's AWS region.")),
  'Address?': type(StringSchema).and(type('unknown').describe("The instance's address.")),
  'Engine?': type(StringSchema).and(type('unknown').describe("The instance's database engine.")),
  'StackId?': type(StringSchema).and(
    type('unknown').describe('The ID of the stack with which the instance is registered.'),
  ),
  'MissingOnRds?': type(BooleanSchema).and(
    type('unknown').describe(
      'Set to <code>true</code> if AWS OpsWorks Stacks is unable to discover the Amazon RDS instance. AWS OpsWorks Stacks attempts to discover the instance only once. If this value is set to <code>true</code>, you must deregister the instance, and then register it again.',
    ),
  ),
}).describe('Describes an Amazon RDS instance.')

export type RdsDbInstance = typeof RdsDbInstanceSchema.infer

export const RdsDbInstancesSchema = type(RdsDbInstanceSchema).array()

export type RdsDbInstances = typeof RdsDbInstancesSchema.infer

export const DescribeRdsDbInstancesResultSchema = type({
  'RdsDbInstances?': type(RdsDbInstancesSchema).and(
    type('unknown').describe(
      'An a array of <code>RdsDbInstance</code> objects that describe the instances.',
    ),
  ),
}).describe('Contains the response to a <code>DescribeRdsDbInstances</code> request.')

export type DescribeRdsDbInstancesResult = typeof DescribeRdsDbInstancesResultSchema.infer

export const DescribeRdsDbInstancesRequestSchema = type({
  StackId: type(StringSchema).and(
    type('unknown').describe(
      'The ID of the stack with which the instances are registered. The operation returns descriptions of all registered Amazon RDS instances.',
    ),
  ),
  'RdsDbInstanceArns?': type(StringsSchema).and(
    type('unknown').describe('An array containing the ARNs of the instances to be described.'),
  ),
})

export type DescribeRdsDbInstancesRequest = typeof DescribeRdsDbInstancesRequestSchema.infer

export const ServiceErrorSchema = type({
  'ServiceErrorId?': type(StringSchema).and(type('unknown').describe('The error ID.')),
  'StackId?': type(StringSchema).and(type('unknown').describe('The stack ID.')),
  'InstanceId?': type(StringSchema).and(type('unknown').describe('The instance ID.')),
  'Type?': type(StringSchema).and(type('unknown').describe('The error type.')),
  'Message?': type(StringSchema).and(
    type('unknown').describe('A message that describes the error.'),
  ),
  'CreatedAt?': type(DateTimeSchema).and(type('unknown').describe('When the error occurred.')),
}).describe('Describes an AWS OpsWorks Stacks service error.')

export type ServiceError = typeof ServiceErrorSchema.infer

export const ServiceErrorsSchema = type(ServiceErrorSchema).array()

export type ServiceErrors = typeof ServiceErrorsSchema.infer

export const DescribeServiceErrorsResultSchema = type({
  'ServiceErrors?': type(ServiceErrorsSchema).and(
    type('unknown').describe(
      'An array of <code>ServiceError</code> objects that describe the specified service errors.',
    ),
  ),
}).describe('Contains the response to a <code>DescribeServiceErrors</code> request.')

export type DescribeServiceErrorsResult = typeof DescribeServiceErrorsResultSchema.infer

export const DescribeServiceErrorsRequestSchema = type({
  'StackId?': type(StringSchema).and(
    type('unknown').describe(
      'The stack ID. If you use this parameter, <code>DescribeServiceErrors</code> returns descriptions of the errors associated with the specified stack.',
    ),
  ),
  'InstanceId?': type(StringSchema).and(
    type('unknown').describe(
      'The instance ID. If you use this parameter, <code>DescribeServiceErrors</code> returns descriptions of the errors associated with the specified instance.',
    ),
  ),
  'ServiceErrorIds?': type(StringsSchema).and(
    type('unknown').describe(
      'An array of service error IDs. If you use this parameter, <code>DescribeServiceErrors</code> returns descriptions of the specified errors. Otherwise, it returns a description of every error.',
    ),
  ),
})

export type DescribeServiceErrorsRequest = typeof DescribeServiceErrorsRequestSchema.infer

export const ParametersSchema = type({ '[string]': StringSchema })

export type Parameters = typeof ParametersSchema.infer

export const DescribeStackProvisioningParametersResultSchema = type({
  'AgentInstallerUrl?': type(StringSchema).and(
    type('unknown').describe("The AWS OpsWorks Stacks agent installer's URL."),
  ),
  'Parameters?': type(ParametersSchema).and(
    type('unknown').describe('An embedded object that contains the provisioning parameters.'),
  ),
}).describe('Contains the response to a <code>DescribeStackProvisioningParameters</code> request.')

export type DescribeStackProvisioningParametersResult =
  typeof DescribeStackProvisioningParametersResultSchema.infer

export const DescribeStackProvisioningParametersRequestSchema = type({
  StackId: type(StringSchema).and(type('unknown').describe('The stack ID.')),
})

export type DescribeStackProvisioningParametersRequest =
  typeof DescribeStackProvisioningParametersRequestSchema.infer

export const InstancesCountSchema = type({
  'Assigning?': type(IntegerSchema).and(
    type('unknown').describe('The number of instances in the Assigning state.'),
  ),
  'Booting?': type(IntegerSchema).and(
    type('unknown').describe('The number of instances with <code>booting</code> status.'),
  ),
  'ConnectionLost?': type(IntegerSchema).and(
    type('unknown').describe('The number of instances with <code>connection_lost</code> status.'),
  ),
  'Deregistering?': type(IntegerSchema).and(
    type('unknown').describe('The number of instances in the Deregistering state.'),
  ),
  'Online?': type(IntegerSchema).and(
    type('unknown').describe('The number of instances with <code>online</code> status.'),
  ),
  'Pending?': type(IntegerSchema).and(
    type('unknown').describe('The number of instances with <code>pending</code> status.'),
  ),
  'Rebooting?': type(IntegerSchema).and(
    type('unknown').describe('The number of instances with <code>rebooting</code> status.'),
  ),
  'Registered?': type(IntegerSchema).and(
    type('unknown').describe('The number of instances in the Registered state.'),
  ),
  'Registering?': type(IntegerSchema).and(
    type('unknown').describe('The number of instances in the Registering state.'),
  ),
  'Requested?': type(IntegerSchema).and(
    type('unknown').describe('The number of instances with <code>requested</code> status.'),
  ),
  'RunningSetup?': type(IntegerSchema).and(
    type('unknown').describe('The number of instances with <code>running_setup</code> status.'),
  ),
  'SetupFailed?': type(IntegerSchema).and(
    type('unknown').describe('The number of instances with <code>setup_failed</code> status.'),
  ),
  'ShuttingDown?': type(IntegerSchema).and(
    type('unknown').describe('The number of instances with <code>shutting_down</code> status.'),
  ),
  'StartFailed?': type(IntegerSchema).and(
    type('unknown').describe('The number of instances with <code>start_failed</code> status.'),
  ),
  'StopFailed?': type(IntegerSchema).and(
    type('unknown').describe('The number of instances with <code>stop_failed</code> status.'),
  ),
  'Stopped?': type(IntegerSchema).and(
    type('unknown').describe('The number of instances with <code>stopped</code> status.'),
  ),
  'Stopping?': type(IntegerSchema).and(
    type('unknown').describe('The number of instances with <code>stopping</code> status.'),
  ),
  'Terminated?': type(IntegerSchema).and(
    type('unknown').describe('The number of instances with <code>terminated</code> status.'),
  ),
  'Terminating?': type(IntegerSchema).and(
    type('unknown').describe('The number of instances with <code>terminating</code> status.'),
  ),
  'Unassigning?': type(IntegerSchema).and(
    type('unknown').describe('The number of instances in the Unassigning state.'),
  ),
}).describe('Describes how many instances a stack has for each status.')

export type InstancesCount = typeof InstancesCountSchema.infer

export const StackSummarySchema = type({
  'StackId?': type(StringSchema).and(type('unknown').describe('The stack ID.')),
  'Name?': type(StringSchema).and(type('unknown').describe('The stack name.')),
  'Arn?': type(StringSchema).and(type('unknown').describe("The stack's ARN.")),
  'LayersCount?': type(IntegerSchema).and(type('unknown').describe('The number of layers.')),
  'AppsCount?': type(IntegerSchema).and(type('unknown').describe('The number of apps.')),
  'InstancesCount?': type(InstancesCountSchema).and(
    type('unknown').describe(
      'An <code>InstancesCount</code> object with the number of instances in each status.',
    ),
  ),
}).describe('Summarizes the number of layers, instances, and apps in a stack.')

export type StackSummary = typeof StackSummarySchema.infer

export const DescribeStackSummaryResultSchema = type({
  'StackSummary?': type(StackSummarySchema).and(
    type('unknown').describe('A <code>StackSummary</code> object that contains the results.'),
  ),
}).describe('Contains the response to a <code>DescribeStackSummary</code> request.')

export type DescribeStackSummaryResult = typeof DescribeStackSummaryResultSchema.infer

export const DescribeStackSummaryRequestSchema = type({
  StackId: type(StringSchema).and(type('unknown').describe('The stack ID.')),
})

export type DescribeStackSummaryRequest = typeof DescribeStackSummaryRequestSchema.infer

export const StackSchema = type({
  'StackId?': type(StringSchema).and(type('unknown').describe('The stack ID.')),
  'Name?': type(StringSchema).and(type('unknown').describe('The stack name.')),
  'Arn?': type(StringSchema).and(type('unknown').describe("The stack's ARN.")),
  'Region?': type(StringSchema).and(
    type('unknown').describe(
      'The stack AWS region, such as "ap-northeast-2". For more information about AWS regions, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html">Regions and Endpoints</a>.',
    ),
  ),
  'VpcId?': type(StringSchema).and(
    type('unknown').describe('The VPC ID; applicable only if the stack is running in a VPC.'),
  ),
  'Attributes?': type(StackAttributesSchema).and(
    type('unknown').describe("The stack's attributes."),
  ),
  'ServiceRoleArn?': type(StringSchema).and(
    type('unknown').describe('The stack AWS Identity and Access Management (IAM) role.'),
  ),
  'DefaultInstanceProfileArn?': type(StringSchema).and(
    type('unknown').describe(
      'The ARN of an IAM profile that is the default profile for all of the stack\'s EC2 instances. For more information about IAM ARNs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">Using Identifiers</a>.',
    ),
  ),
  'DefaultOs?': type(StringSchema).and(
    type('unknown').describe("The stack's default operating system."),
  ),
  'HostnameTheme?': type(StringSchema).and(
    type('unknown').describe('The stack host name theme, with spaces replaced by underscores.'),
  ),
  'DefaultAvailabilityZone?': type(StringSchema).and(
    type('unknown').describe(
      'The stack\'s default Availability Zone. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html">Regions and Endpoints</a>.',
    ),
  ),
  'DefaultSubnetId?': type(StringSchema).and(
    type('unknown').describe(
      'The default subnet ID; applicable only if the stack is running in a VPC.',
    ),
  ),
  'CustomJson?': type(StringSchema).and(
    type('unknown').describe(
      '<p>A JSON object that contains user-defined attributes to be added to the stack configuration and deployment attributes. You can use custom JSON to override the corresponding default stack configuration attribute values or to pass data to recipes. The string should be in the following format:</p> <p> <code>"{\\"key1\\": \\"value1\\", \\"key2\\": \\"value2\\",...}"</code> </p> <p>For more information on custom JSON, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingstacks-json.html">Use Custom JSON to Modify the Stack Configuration Attributes</a>.</p>',
    ),
  ),
  'ConfigurationManager?': type(StackConfigurationManagerSchema).and(
    type('unknown').describe('The configuration manager.'),
  ),
  'ChefConfiguration?': type(ChefConfigurationSchema).and(
    type('unknown').describe(
      'A <code>ChefConfiguration</code> object that specifies whether to enable Berkshelf and the Berkshelf version. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingstacks-creating.html">Create a New Stack</a>.',
    ),
  ),
  'UseCustomCookbooks?': type(BooleanSchema).and(
    type('unknown').describe('Whether the stack uses custom cookbooks.'),
  ),
  'UseOpsworksSecurityGroups?': type(BooleanSchema).and(
    type('unknown').describe(
      "Whether the stack automatically associates the AWS OpsWorks Stacks built-in security groups with the stack's layers.",
    ),
  ),
  'CustomCookbooksSource?': type(SourceSchema).and(
    type('unknown').describe(
      'Contains the information required to retrieve an app or cookbook from a repository. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingapps-creating.html">Adding Apps</a> or <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingcookbook.html">Cookbooks and Recipes</a>.',
    ),
  ),
  'DefaultSshKeyName?': type(StringSchema).and(
    type('unknown').describe(
      "A default Amazon EC2 key pair for the stack's instances. You can override this value when you create or update an instance.",
    ),
  ),
  'CreatedAt?': type(DateTimeSchema).and(
    type('unknown').describe('The date when the stack was created.'),
  ),
  'DefaultRootDeviceType?': type(RootDeviceTypeSchema).and(
    type('unknown').describe(
      'The default root device type. This value is used by default for all instances in the stack, but you can override it when you create an instance. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ComponentsAMIs.html#storage-for-the-root-device">Storage for the Root Device</a>.',
    ),
  ),
  'AgentVersion?': type(StringSchema).and(
    type('unknown').describe(
      'The agent version. This parameter is set to <code>LATEST</code> for auto-update. or a version number for a fixed agent version.',
    ),
  ),
}).describe('Describes a stack.')

export type Stack = typeof StackSchema.infer

export const StacksSchema = type(StackSchema).array()

export type Stacks = typeof StacksSchema.infer

export const DescribeStacksResultSchema = type({
  'Stacks?': type(StacksSchema).and(
    type('unknown').describe('An array of <code>Stack</code> objects that describe the stacks.'),
  ),
}).describe('Contains the response to a <code>DescribeStacks</code> request.')

export type DescribeStacksResult = typeof DescribeStacksResultSchema.infer

export const DescribeStacksRequestSchema = type({
  'StackIds?': type(StringsSchema).and(
    type('unknown').describe(
      'An array of stack IDs that specify the stacks to be described. If you omit this parameter, <code>DescribeStacks</code> returns a description of every stack.',
    ),
  ),
})

export type DescribeStacksRequest = typeof DescribeStacksRequestSchema.infer

export const SwitchSchema = type('string')

export type Switch = typeof SwitchSchema.infer

export const DailyAutoScalingScheduleSchema = type({ '[string]': SwitchSchema })

export type DailyAutoScalingSchedule = typeof DailyAutoScalingScheduleSchema.infer

export const WeeklyAutoScalingScheduleSchema = type({
  'Monday?': type(DailyAutoScalingScheduleSchema).and(
    type('unknown').describe('The schedule for Monday.'),
  ),
  'Tuesday?': type(DailyAutoScalingScheduleSchema).and(
    type('unknown').describe('The schedule for Tuesday.'),
  ),
  'Wednesday?': type(DailyAutoScalingScheduleSchema).and(
    type('unknown').describe('The schedule for Wednesday.'),
  ),
  'Thursday?': type(DailyAutoScalingScheduleSchema).and(
    type('unknown').describe('The schedule for Thursday.'),
  ),
  'Friday?': type(DailyAutoScalingScheduleSchema).and(
    type('unknown').describe('The schedule for Friday.'),
  ),
  'Saturday?': type(DailyAutoScalingScheduleSchema).and(
    type('unknown').describe('The schedule for Saturday.'),
  ),
  'Sunday?': type(DailyAutoScalingScheduleSchema).and(
    type('unknown').describe('The schedule for Sunday.'),
  ),
}).describe(
  '<p>Describes a time-based instance\'s auto scaling schedule. The schedule consists of a set of key-value pairs.</p> <ul> <li> <p>The key is the time period (a UTC hour) and must be an integer from 0 - 23.</p> </li> <li> <p>The value indicates whether the instance should be online or offline for the specified period, and must be set to "on" or "off"</p> </li> </ul> <p>The default setting for all time periods is off, so you use the following parameters primarily to specify the online periods. You don\'t have to explicitly specify offline periods unless you want to change an online period to an offline period.</p> <p>The following example specifies that the instance should be online for four hours, from UTC 1200 - 1600. It will be off for the remainder of the day.</p> <p> <code> { "12":"on", "13":"on", "14":"on", "15":"on" } </code> </p>',
)

export type WeeklyAutoScalingSchedule = typeof WeeklyAutoScalingScheduleSchema.infer

export const TimeBasedAutoScalingConfigurationSchema = type({
  'InstanceId?': type(StringSchema).and(type('unknown').describe('The instance ID.')),
  'AutoScalingSchedule?': type(WeeklyAutoScalingScheduleSchema).and(
    type('unknown').describe(
      'A <code>WeeklyAutoScalingSchedule</code> object with the instance schedule.',
    ),
  ),
}).describe("Describes an instance's time-based auto scaling configuration.")

export type TimeBasedAutoScalingConfiguration = typeof TimeBasedAutoScalingConfigurationSchema.infer

export const TimeBasedAutoScalingConfigurationsSchema = type(
  TimeBasedAutoScalingConfigurationSchema,
).array()

export type TimeBasedAutoScalingConfigurations =
  typeof TimeBasedAutoScalingConfigurationsSchema.infer

export const DescribeTimeBasedAutoScalingResultSchema = type({
  'TimeBasedAutoScalingConfigurations?': type(TimeBasedAutoScalingConfigurationsSchema).and(
    type('unknown').describe(
      'An array of <code>TimeBasedAutoScalingConfiguration</code> objects that describe the configuration for the specified instances.',
    ),
  ),
}).describe('Contains the response to a <code>DescribeTimeBasedAutoScaling</code> request.')

export type DescribeTimeBasedAutoScalingResult =
  typeof DescribeTimeBasedAutoScalingResultSchema.infer

export const DescribeTimeBasedAutoScalingRequestSchema = type({
  InstanceIds: type(StringsSchema).and(type('unknown').describe('An array of instance IDs.')),
})

export type DescribeTimeBasedAutoScalingRequest =
  typeof DescribeTimeBasedAutoScalingRequestSchema.infer

export const UserProfileSchema = type({
  'IamUserArn?': type(StringSchema).and(type('unknown').describe("The user's IAM ARN.")),
  'Name?': type(StringSchema).and(type('unknown').describe("The user's name.")),
  'SshUsername?': type(StringSchema).and(type('unknown').describe("The user's SSH user name.")),
  'SshPublicKey?': type(StringSchema).and(type('unknown').describe("The user's SSH public key.")),
  'AllowSelfManagement?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether users can specify their own SSH public key through the My Settings page. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/security-settingsshkey.html">Managing User Permissions</a>.',
    ),
  ),
}).describe("Describes a user's SSH information.")

export type UserProfile = typeof UserProfileSchema.infer

export const UserProfilesSchema = type(UserProfileSchema).array()

export type UserProfiles = typeof UserProfilesSchema.infer

export const DescribeUserProfilesResultSchema = type({
  'UserProfiles?': type(UserProfilesSchema).and(
    type('unknown').describe('A <code>Users</code> object that describes the specified users.'),
  ),
}).describe('Contains the response to a <code>DescribeUserProfiles</code> request.')

export type DescribeUserProfilesResult = typeof DescribeUserProfilesResultSchema.infer

export const DescribeUserProfilesRequestSchema = type({
  'IamUserArns?': type(StringsSchema).and(
    type('unknown').describe(
      'An array of IAM or federated user ARNs that identify the users to be described.',
    ),
  ),
})

export type DescribeUserProfilesRequest = typeof DescribeUserProfilesRequestSchema.infer

export const VolumeSchema = type({
  'VolumeId?': type(StringSchema).and(type('unknown').describe('The volume ID.')),
  'Ec2VolumeId?': type(StringSchema).and(type('unknown').describe('The Amazon EC2 volume ID.')),
  'Name?': type(StringSchema).and(type('unknown').describe('The volume name.')),
  'RaidArrayId?': type(StringSchema).and(type('unknown').describe('The RAID array ID.')),
  'InstanceId?': type(StringSchema).and(type('unknown').describe('The instance ID.')),
  'Status?': type(StringSchema).and(
    type('unknown').describe(
      'The value returned by <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/ApiReference-query-DescribeVolumes.html">DescribeVolumes</a>.',
    ),
  ),
  'Size?': type(IntegerSchema).and(type('unknown').describe('The volume size.')),
  'Device?': type(StringSchema).and(type('unknown').describe('The device name.')),
  'MountPoint?': type(StringSchema).and(
    type('unknown').describe('The volume mount point. For example, "/mnt/disk1".'),
  ),
  'Region?': type(StringSchema).and(
    type('unknown').describe(
      'The AWS region. For more information about AWS regions, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html">Regions and Endpoints</a>.',
    ),
  ),
  'AvailabilityZone?': type(StringSchema).and(
    type('unknown').describe(
      'The volume Availability Zone. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html">Regions and Endpoints</a>.',
    ),
  ),
  'VolumeType?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The volume type. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSVolumeTypes.html"> Amazon EBS Volume Types</a>.</p> <ul> <li> <p> <code>standard</code> - Magnetic. Magnetic volumes must have a minimum size of 1 GiB and a maximum size of 1024 GiB.</p> </li> <li> <p> <code>io1</code> - Provisioned IOPS (SSD). PIOPS volumes must have a minimum size of 4 GiB and a maximum size of 16384 GiB.</p> </li> <li> <p> <code>gp2</code> - General Purpose (SSD). General purpose volumes must have a minimum size of 1 GiB and a maximum size of 16384 GiB.</p> </li> <li> <p> <code>st1</code> - Throughput Optimized hard disk drive (HDD). Throughput optimized HDD volumes must have a minimum size of 500 GiB and a maximum size of 16384 GiB.</p> </li> <li> <p> <code>sc1</code> - Cold HDD. Cold HDD volumes must have a minimum size of 500 GiB and a maximum size of 16384 GiB.</p> </li> </ul>',
    ),
  ),
  'Iops?': type(IntegerSchema).and(
    type('unknown').describe('For PIOPS volumes, the IOPS per disk.'),
  ),
  'Encrypted?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether an Amazon EBS volume is encrypted. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSEncryption.html">Amazon EBS Encryption</a>.',
    ),
  ),
}).describe("Describes an instance's Amazon EBS volume.")

export type Volume = typeof VolumeSchema.infer

export const VolumesSchema = type(VolumeSchema).array()

export type Volumes = typeof VolumesSchema.infer

export const DescribeVolumesResultSchema = type({
  'Volumes?': type(VolumesSchema).and(type('unknown').describe('An array of volume IDs.')),
}).describe('Contains the response to a <code>DescribeVolumes</code> request.')

export type DescribeVolumesResult = typeof DescribeVolumesResultSchema.infer

export const DescribeVolumesRequestSchema = type({
  'InstanceId?': type(StringSchema).and(
    type('unknown').describe(
      'The instance ID. If you use this parameter, <code>DescribeVolumes</code> returns descriptions of the volumes associated with the specified instance.',
    ),
  ),
  'StackId?': type(StringSchema).and(
    type('unknown').describe(
      "A stack ID. The action describes the stack's registered Amazon EBS volumes.",
    ),
  ),
  'RaidArrayId?': type(StringSchema).and(
    type('unknown').describe(
      'The RAID array ID. If you use this parameter, <code>DescribeVolumes</code> returns descriptions of the volumes associated with the specified RAID array.',
    ),
  ),
  'VolumeIds?': type(StringsSchema).and(
    type('unknown').describe(
      'Am array of volume IDs. If you use this parameter, <code>DescribeVolumes</code> returns descriptions of the specified volumes. Otherwise, it returns a description of every volume.',
    ),
  ),
})

export type DescribeVolumesRequest = typeof DescribeVolumesRequestSchema.infer

export const DetachElasticLoadBalancerRequestSchema = type({
  ElasticLoadBalancerName: type(StringSchema).and(
    type('unknown').describe("The Elastic Load Balancing instance's name."),
  ),
  LayerId: type(StringSchema).and(
    type('unknown').describe(
      'The ID of the layer that the Elastic Load Balancing instance is attached to.',
    ),
  ),
})

export type DetachElasticLoadBalancerRequest = typeof DetachElasticLoadBalancerRequestSchema.infer

export const DisassociateElasticIpRequestSchema = type({
  ElasticIp: type(StringSchema).and(type('unknown').describe('The Elastic IP address.')),
})

export type DisassociateElasticIpRequest = typeof DisassociateElasticIpRequestSchema.infer

export const GetHostnameSuggestionResultSchema = type({
  'LayerId?': type(StringSchema).and(type('unknown').describe('The layer ID.')),
  'Hostname?': type(StringSchema).and(type('unknown').describe('The generated host name.')),
}).describe('Contains the response to a <code>GetHostnameSuggestion</code> request.')

export type GetHostnameSuggestionResult = typeof GetHostnameSuggestionResultSchema.infer

export const GetHostnameSuggestionRequestSchema = type({
  LayerId: type(StringSchema).and(type('unknown').describe('The layer ID.')),
})

export type GetHostnameSuggestionRequest = typeof GetHostnameSuggestionRequestSchema.infer

export const TemporaryCredentialSchema = type({
  'Username?': type(StringSchema).and(type('unknown').describe('The user name.')),
  'Password?': type(StringSchema).and(type('unknown').describe('The password.')),
  'ValidForInMinutes?': type(IntegerSchema).and(
    type('unknown').describe(
      'The length of time (in minutes) that the grant is valid. When the grant expires, at the end of this period, the user will no longer be able to use the credentials to log in. If they are logged in at the time, they will be automatically logged out.',
    ),
  ),
  'InstanceId?': type(StringSchema).and(
    type('unknown').describe("The instance's AWS OpsWorks Stacks ID."),
  ),
}).describe(
  'Contains the data needed by RDP clients such as the Microsoft Remote Desktop Connection to log in to the instance.',
)

export type TemporaryCredential = typeof TemporaryCredentialSchema.infer

export const GrantAccessResultSchema = type({
  'TemporaryCredential?': type(TemporaryCredentialSchema).and(
    type('unknown').describe(
      'A <code>TemporaryCredential</code> object that contains the data needed to log in to the instance by RDP clients, such as the Microsoft Remote Desktop Connection.',
    ),
  ),
}).describe('Contains the response to a <code>GrantAccess</code> request.')

export type GrantAccessResult = typeof GrantAccessResultSchema.infer

export const ValidForInMinutesSchema = type('number.integer >= 60 & number.integer <= 1440')

export type ValidForInMinutes = typeof ValidForInMinutesSchema.infer

export const GrantAccessRequestSchema = type({
  InstanceId: type(StringSchema).and(
    type('unknown').describe("The instance's AWS OpsWorks Stacks ID."),
  ),
  'ValidForInMinutes?': type(ValidForInMinutesSchema).and(
    type('unknown').describe(
      'The length of time (in minutes) that the grant is valid. When the grant expires at the end of this period, the user will no longer be able to use the credentials to log in. If the user is logged in at the time, he or she automatically will be logged out.',
    ),
  ),
})

export type GrantAccessRequest = typeof GrantAccessRequestSchema.infer

export const TagValueSchema = type('string')

export type TagValue = typeof TagValueSchema.infer

export const TagsSchema = type({ '[string]': TagValueSchema })

export type Tags = typeof TagsSchema.infer

export const NextTokenSchema = type('string')

export type NextToken = typeof NextTokenSchema.infer

export const ListTagsResultSchema = type({
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      'A set of key-value pairs that contain tag keys and tag values that are attached to a stack or layer.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "If a paginated request does not return all of the remaining results, this parameter is set to a token that you can assign to the request object's <code>NextToken</code> parameter to get the next set of results. If the previous paginated request returned all of the remaining results, this parameter is set to <code>null</code>. ",
    ),
  ),
}).describe('Contains the response to a <code>ListTags</code> request.')

export type ListTagsResult = typeof ListTagsResultSchema.infer

export const ResourceArnSchema = type('string')

export type ResourceArn = typeof ResourceArnSchema.infer

export const MaxResultsSchema = type('number.integer')

export type MaxResults = typeof MaxResultsSchema.infer

export const ListTagsRequestSchema = type({
  ResourceArn: type(ResourceArnSchema).and(
    type('unknown').describe("The stack or layer's Amazon Resource Number (ARN)."),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'Do not use. A validation exception occurs if you add a <code>MaxResults</code> parameter to a <code>ListTagsRequest</code> call. ',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'Do not use. A validation exception occurs if you add a <code>NextToken</code> parameter to a <code>ListTagsRequest</code> call. ',
    ),
  ),
})

export type ListTagsRequest = typeof ListTagsRequestSchema.infer

export const RebootInstanceRequestSchema = type({
  InstanceId: type(StringSchema).and(type('unknown').describe('The instance ID.')),
})

export type RebootInstanceRequest = typeof RebootInstanceRequestSchema.infer

export const RegisterEcsClusterResultSchema = type({
  'EcsClusterArn?': type(StringSchema).and(type('unknown').describe("The cluster's ARN.")),
}).describe('Contains the response to a <code>RegisterEcsCluster</code> request.')

export type RegisterEcsClusterResult = typeof RegisterEcsClusterResultSchema.infer

export const RegisterEcsClusterRequestSchema = type({
  EcsClusterArn: type(StringSchema).and(type('unknown').describe("The cluster's ARN.")),
  StackId: type(StringSchema).and(type('unknown').describe('The stack ID.')),
})

export type RegisterEcsClusterRequest = typeof RegisterEcsClusterRequestSchema.infer

export const RegisterElasticIpResultSchema = type({
  'ElasticIp?': type(StringSchema).and(type('unknown').describe('The Elastic IP address.')),
}).describe('Contains the response to a <code>RegisterElasticIp</code> request.')

export type RegisterElasticIpResult = typeof RegisterElasticIpResultSchema.infer

export const RegisterElasticIpRequestSchema = type({
  ElasticIp: type(StringSchema).and(type('unknown').describe('The Elastic IP address.')),
  StackId: type(StringSchema).and(type('unknown').describe('The stack ID.')),
})

export type RegisterElasticIpRequest = typeof RegisterElasticIpRequestSchema.infer

export const RegisterInstanceResultSchema = type({
  'InstanceId?': type(StringSchema).and(
    type('unknown').describe("The registered instance's AWS OpsWorks Stacks ID."),
  ),
}).describe('Contains the response to a <code>RegisterInstanceResult</code> request.')

export type RegisterInstanceResult = typeof RegisterInstanceResultSchema.infer

export const InstanceIdentitySchema = type({
  'Document?': type(StringSchema).and(
    type('unknown').describe('A JSON document that contains the metadata.'),
  ),
  'Signature?': type(StringSchema).and(
    type('unknown').describe(
      "A signature that can be used to verify the document's accuracy and authenticity.",
    ),
  ),
}).describe(
  'Contains a description of an Amazon EC2 instance from the Amazon EC2 metadata service. For more information, see <a href="https://docs.aws.amazon.com/sdkfornet/latest/apidocs/Index.html">Instance Metadata and User Data</a>.',
)

export type InstanceIdentity = typeof InstanceIdentitySchema.infer

export const RegisterInstanceRequestSchema = type({
  StackId: type(StringSchema).and(
    type('unknown').describe('The ID of the stack that the instance is to be registered with.'),
  ),
  'Hostname?': type(StringSchema).and(type('unknown').describe("The instance's hostname.")),
  'PublicIp?': type(StringSchema).and(
    type('unknown').describe("The instance's public IP address."),
  ),
  'PrivateIp?': type(StringSchema).and(
    type('unknown').describe("The instance's private IP address."),
  ),
  'RsaPublicKey?': type(StringSchema).and(
    type('unknown').describe(
      'The instances public RSA key. This key is used to encrypt communication between the instance and the service.',
    ),
  ),
  'RsaPublicKeyFingerprint?': type(StringSchema).and(
    type('unknown').describe('The instances public RSA key fingerprint.'),
  ),
  'InstanceIdentity?': type(InstanceIdentitySchema).and(
    type('unknown').describe("An InstanceIdentity object that contains the instance's identity."),
  ),
})

export type RegisterInstanceRequest = typeof RegisterInstanceRequestSchema.infer

export const RegisterRdsDbInstanceRequestSchema = type({
  StackId: type(StringSchema).and(type('unknown').describe('The stack ID.')),
  RdsDbInstanceArn: type(StringSchema).and(
    type('unknown').describe("The Amazon RDS instance's ARN."),
  ),
  DbUser: type(StringSchema).and(type('unknown').describe("The database's master user name.")),
  DbPassword: type(StringSchema).and(type('unknown').describe('The database password.')),
})

export type RegisterRdsDbInstanceRequest = typeof RegisterRdsDbInstanceRequestSchema.infer

export const RegisterVolumeResultSchema = type({
  'VolumeId?': type(StringSchema).and(type('unknown').describe('The volume ID.')),
}).describe('Contains the response to a <code>RegisterVolume</code> request.')

export type RegisterVolumeResult = typeof RegisterVolumeResultSchema.infer

export const RegisterVolumeRequestSchema = type({
  'Ec2VolumeId?': type(StringSchema).and(type('unknown').describe('The Amazon EBS volume ID.')),
  StackId: type(StringSchema).and(type('unknown').describe('The stack ID.')),
})

export type RegisterVolumeRequest = typeof RegisterVolumeRequestSchema.infer

export const SetLoadBasedAutoScalingRequestSchema = type({
  LayerId: type(StringSchema).and(type('unknown').describe('The layer ID.')),
  'Enable?': type(BooleanSchema).and(
    type('unknown').describe('Enables load-based auto scaling for the layer.'),
  ),
  'UpScaling?': type(AutoScalingThresholdsSchema).and(
    type('unknown').describe(
      'An <code>AutoScalingThresholds</code> object with the upscaling threshold configuration. If the load exceeds these thresholds for a specified amount of time, AWS OpsWorks Stacks starts a specified number of instances.',
    ),
  ),
  'DownScaling?': type(AutoScalingThresholdsSchema).and(
    type('unknown').describe(
      'An <code>AutoScalingThresholds</code> object with the downscaling threshold configuration. If the load falls below these thresholds for a specified amount of time, AWS OpsWorks Stacks stops a specified number of instances.',
    ),
  ),
})

export type SetLoadBasedAutoScalingRequest = typeof SetLoadBasedAutoScalingRequestSchema.infer

export const SetPermissionRequestSchema = type({
  StackId: type(StringSchema).and(type('unknown').describe('The stack ID.')),
  IamUserArn: type(StringSchema).and(
    type('unknown').describe("The user's IAM ARN. This can also be a federated user's ARN."),
  ),
  'AllowSsh?': type(BooleanSchema).and(
    type('unknown').describe('The user is allowed to use SSH to communicate with the instance.'),
  ),
  'AllowSudo?': type(BooleanSchema).and(
    type('unknown').describe('The user is allowed to use <b>sudo</b> to elevate privileges.'),
  ),
  'Level?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The user\'s permission level, which must be set to one of the following strings. You cannot set your own permissions level.</p> <ul> <li> <p> <code>deny</code> </p> </li> <li> <p> <code>show</code> </p> </li> <li> <p> <code>deploy</code> </p> </li> <li> <p> <code>manage</code> </p> </li> <li> <p> <code>iam_only</code> </p> </li> </ul> <p>For more information about the permissions associated with these levels, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
    ),
  ),
})

export type SetPermissionRequest = typeof SetPermissionRequestSchema.infer

export const SetTimeBasedAutoScalingRequestSchema = type({
  InstanceId: type(StringSchema).and(type('unknown').describe('The instance ID.')),
  'AutoScalingSchedule?': type(WeeklyAutoScalingScheduleSchema).and(
    type('unknown').describe('An <code>AutoScalingSchedule</code> with the instance schedule.'),
  ),
})

export type SetTimeBasedAutoScalingRequest = typeof SetTimeBasedAutoScalingRequestSchema.infer

export const StartInstanceRequestSchema = type({
  InstanceId: type(StringSchema).and(type('unknown').describe('The instance ID.')),
})

export type StartInstanceRequest = typeof StartInstanceRequestSchema.infer

export const StartStackRequestSchema = type({
  StackId: type(StringSchema).and(type('unknown').describe('The stack ID.')),
})

export type StartStackRequest = typeof StartStackRequestSchema.infer

export const StopInstanceRequestSchema = type({
  InstanceId: type(StringSchema).and(type('unknown').describe('The instance ID.')),
  'Force?': type(BooleanSchema).and(
    type('unknown').describe(
      "Specifies whether to force an instance to stop. If the instance's root device type is <code>ebs</code>, or EBS-backed, adding the <code>Force</code> parameter to the <code>StopInstances</code> API call disassociates the AWS OpsWorks Stacks instance from EC2, and forces deletion of <i>only</i> the OpsWorks Stacks instance. You must also delete the formerly-associated instance in EC2 after troubleshooting and replacing the AWS OpsWorks Stacks instance with a new one.",
    ),
  ),
})

export type StopInstanceRequest = typeof StopInstanceRequestSchema.infer

export const StopStackRequestSchema = type({
  StackId: type(StringSchema).and(type('unknown').describe('The stack ID.')),
})

export type StopStackRequest = typeof StopStackRequestSchema.infer

export const TagResourceRequestSchema = type({
  ResourceArn: type(ResourceArnSchema).and(
    type('unknown').describe("The stack or layer's Amazon Resource Number (ARN)."),
  ),
  Tags: type(TagsSchema).and(
    type('unknown').describe(
      '<p>A map that contains tag keys and tag values that are attached to a stack or layer.</p> <ul> <li> <p>The key cannot be empty.</p> </li> <li> <p>The key can be a maximum of 127 characters, and can contain only Unicode letters, numbers, or separators, or the following special characters: <code>+ - = . _ : /</code> </p> </li> <li> <p>The value can be a maximum 255 characters, and contain only Unicode letters, numbers, or separators, or the following special characters: <code>+ - = . _ : /</code> </p> </li> <li> <p>Leading and trailing white spaces are trimmed from both the key and value.</p> </li> <li> <p>A maximum of 40 tags is allowed for any resource.</p> </li> </ul>',
    ),
  ),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UnassignInstanceRequestSchema = type({
  InstanceId: type(StringSchema).and(type('unknown').describe('The instance ID.')),
})

export type UnassignInstanceRequest = typeof UnassignInstanceRequestSchema.infer

export const UnassignVolumeRequestSchema = type({
  VolumeId: type(StringSchema).and(type('unknown').describe('The volume ID.')),
})

export type UnassignVolumeRequest = typeof UnassignVolumeRequestSchema.infer

export const TagKeySchema = type('string')

export type TagKey = typeof TagKeySchema.infer

export const TagKeysSchema = type(TagKeySchema).array()

export type TagKeys = typeof TagKeysSchema.infer

export const UntagResourceRequestSchema = type({
  ResourceArn: type(ResourceArnSchema).and(
    type('unknown').describe("The stack or layer's Amazon Resource Number (ARN)."),
  ),
  TagKeys: type(TagKeysSchema).and(
    type('unknown').describe('A list of the keys of tags to be removed from a stack or layer.'),
  ),
})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateAppRequestSchema = type({
  AppId: type(StringSchema).and(type('unknown').describe('The app ID.')),
  'Name?': type(StringSchema).and(type('unknown').describe('The app name.')),
  'Description?': type(StringSchema).and(type('unknown').describe('A description of the app.')),
  'DataSources?': type(DataSourcesSchema).and(type('unknown').describe("The app's data sources.")),
  'Type?': type(AppTypeSchema).and(type('unknown').describe('The app type.')),
  'AppSource?': type(SourceSchema).and(
    type('unknown').describe('A <code>Source</code> object that specifies the app repository.'),
  ),
  'Domains?': type(StringsSchema).and(
    type('unknown').describe(
      "The app's virtual host settings, with multiple domains separated by commas. For example: <code>'www.example.com, example.com'</code> ",
    ),
  ),
  'EnableSsl?': type(BooleanSchema).and(
    type('unknown').describe('Whether SSL is enabled for the app.'),
  ),
  'SslConfiguration?': type(SslConfigurationSchema).and(
    type('unknown').describe('An <code>SslConfiguration</code> object with the SSL configuration.'),
  ),
  'Attributes?': type(AppAttributesSchema).and(
    type('unknown').describe(
      'One or more user-defined key/value pairs to be added to the stack attributes.',
    ),
  ),
  'Environment?': type(EnvironmentVariablesSchema).and(
    type('unknown').describe(
      '<p>An array of <code>EnvironmentVariable</code> objects that specify environment variables to be associated with the app. After you deploy the app, these variables are defined on the associated app server instances.For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingapps-creating.html#workingapps-creating-environment"> Environment Variables</a>.</p> <p>There is no specific limit on the number of environment variables. However, the size of the associated data structure - which includes the variables\' names, values, and protected flag values - cannot exceed 20 KB. This limit should accommodate most if not all use cases. Exceeding it will cause an exception with the message, "Environment: is too large (maximum is 20 KB)."</p> <note> <p>If you have specified one or more environment variables, you cannot modify the stack\'s Chef version.</p> </note>',
    ),
  ),
})

export type UpdateAppRequest = typeof UpdateAppRequestSchema.infer

export const UpdateElasticIpRequestSchema = type({
  ElasticIp: type(StringSchema).and(
    type('unknown').describe('The IP address for which you want to update the name.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The new name.')),
})

export type UpdateElasticIpRequest = typeof UpdateElasticIpRequestSchema.infer

export const UpdateInstanceRequestSchema = type({
  InstanceId: type(StringSchema).and(type('unknown').describe('The instance ID.')),
  'LayerIds?': type(StringsSchema).and(type('unknown').describe("The instance's layer IDs.")),
  'InstanceType?': type(StringSchema).and(
    type('unknown').describe(
      'The instance type, such as <code>t2.micro</code>. For a list of supported instance types, open the stack in the console, choose <b>Instances</b>, and choose <b>+ Instance</b>. The <b>Size</b> list contains the currently supported types. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html">Instance Families and Types</a>. The parameter values that you use to specify the various types are in the <b>API Name</b> column of the <b>Available Instance Types</b> table.',
    ),
  ),
  'AutoScalingType?': type(AutoScalingTypeSchema).and(
    type('unknown').describe(
      'For load-based or time-based instances, the type. Windows stacks can use only time-based instances.',
    ),
  ),
  'Hostname?': type(StringSchema).and(type('unknown').describe('The instance host name.')),
  'Os?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The instance\'s operating system, which must be set to one of the following. You cannot update an instance that is using a custom AMI.</p> <ul> <li> <p>A supported Linux operating system: An Amazon Linux version, such as <code>Amazon Linux 2018.03</code>, <code>Amazon Linux 2017.09</code>, <code>Amazon Linux 2017.03</code>, <code>Amazon Linux 2016.09</code>, <code>Amazon Linux 2016.03</code>, <code>Amazon Linux 2015.09</code>, or <code>Amazon Linux 2015.03</code>.</p> </li> <li> <p>A supported Ubuntu operating system, such as <code>Ubuntu 16.04 LTS</code>, <code>Ubuntu 14.04 LTS</code>, or <code>Ubuntu 12.04 LTS</code>.</p> </li> <li> <p> <code>CentOS Linux 7</code> </p> </li> <li> <p> <code>Red Hat Enterprise Linux 7</code> </p> </li> <li> <p>A supported Windows operating system, such as <code>Microsoft Windows Server 2012 R2 Base</code>, <code>Microsoft Windows Server 2012 R2 with SQL Server Express</code>, <code>Microsoft Windows Server 2012 R2 with SQL Server Standard</code>, or <code>Microsoft Windows Server 2012 R2 with SQL Server Web</code>.</p> </li> </ul> <p>For more information about supported operating systems, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-os.html">AWS OpsWorks Stacks Operating Systems</a>.</p> <p>The default option is the current Amazon Linux version. If you set this parameter to <code>Custom</code>, you must use the AmiId parameter to specify the custom AMI that you want to use. For more information about supported operating systems, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-os.html">Operating Systems</a>. For more information about how to use custom AMIs with OpsWorks, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-custom-ami.html">Using Custom AMIs</a>.</p> <note> <p>You can specify a different Linux operating system for the updated stack, but you cannot change from Linux to Windows or Windows to Linux.</p> </note>',
    ),
  ),
  'AmiId?': type(StringSchema).and(
    type('unknown').describe(
      'The ID of the AMI that was used to create the instance. The value of this parameter must be the same AMI ID that the instance is already using. You cannot apply a new AMI to an instance by running UpdateInstance. UpdateInstance does not work on instances that are using custom AMIs. ',
    ),
  ),
  'SshKeyName?': type(StringSchema).and(
    type('unknown').describe("The instance's Amazon EC2 key name."),
  ),
  'Architecture?': type(ArchitectureSchema).and(
    type('unknown').describe(
      'The instance architecture. Instance types do not necessarily support both architectures. For a list of the architectures that are supported by the different instance types, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html">Instance Families and Types</a>.',
    ),
  ),
  'InstallUpdatesOnBoot?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Whether to install operating system and package updates when the instance boots. The default value is <code>true</code>. To control when updates are installed, set this value to <code>false</code>. You must then update your instances manually by using <a>CreateDeployment</a> to run the <code>update_dependencies</code> stack command or by manually running <code>yum</code> (Amazon Linux) or <code>apt-get</code> (Ubuntu) on the instances. </p> <note> <p>We strongly recommend using the default value of <code>true</code>, to ensure that your instances have the latest security updates.</p> </note>',
    ),
  ),
  'EbsOptimized?': type(BooleanSchema).and(
    type('unknown').describe('This property cannot be updated.'),
  ),
  'AgentVersion?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The default AWS OpsWorks Stacks agent version. You have the following options:</p> <ul> <li> <p> <code>INHERIT</code> - Use the stack's default agent version setting.</p> </li> <li> <p> <i>version_number</i> - Use the specified agent version. This value overrides the stack's default setting. To update the agent version, you must edit the instance configuration and specify a new version. AWS OpsWorks Stacks then automatically installs that version on the instance.</p> </li> </ul> <p>The default setting is <code>INHERIT</code>. To specify an agent version, you must use the complete version number, not the abbreviated number shown on the console. For a list of available agent version numbers, call <a>DescribeAgentVersions</a>.</p> <p>AgentVersion cannot be set to Chef 12.2.</p>",
    ),
  ),
})

export type UpdateInstanceRequest = typeof UpdateInstanceRequestSchema.infer

export const UpdateLayerRequestSchema = type({
  LayerId: type(StringSchema).and(type('unknown').describe('The layer ID.')),
  'Name?': type(StringSchema).and(
    type('unknown').describe('The layer name, which is used by the console.'),
  ),
  'Shortname?': type(StringSchema).and(
    type('unknown').describe(
      '<p>For custom layers only, use this parameter to specify the layer\'s short name, which is used internally by AWS OpsWorks Stacks and by Chef. The short name is also used as the name for the directory where your app files are installed. It can have a maximum of 200 characters and must be in the following format: /\\A[a-z0-9\\-\\_\\.]+\\Z/.</p> <p>The built-in layers\' short names are defined by AWS OpsWorks Stacks. For more information, see the <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/layers.html">Layer Reference</a> </p>',
    ),
  ),
  'Attributes?': type(LayerAttributesSchema).and(
    type('unknown').describe(
      'One or more user-defined key/value pairs to be added to the stack attributes.',
    ),
  ),
  'CloudWatchLogsConfiguration?': type(CloudWatchLogsConfigurationSchema).and(
    type('unknown').describe(
      'Specifies CloudWatch Logs configuration options for the layer. For more information, see <a>CloudWatchLogsLogStream</a>.',
    ),
  ),
  'CustomInstanceProfileArn?': type(StringSchema).and(
    type('unknown').describe(
      'The ARN of an IAM profile to be used for all of the layer\'s EC2 instances. For more information about IAM ARNs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">Using Identifiers</a>.',
    ),
  ),
  'CustomJson?': type(StringSchema).and(
    type('unknown').describe(
      'A JSON-formatted string containing custom stack configuration and deployment attributes to be installed on the layer\'s instances. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingcookbook-json-override.html"> Using Custom JSON</a>. ',
    ),
  ),
  'CustomSecurityGroupIds?': type(StringsSchema).and(
    type('unknown').describe("An array containing the layer's custom security group IDs."),
  ),
  'Packages?': type(StringsSchema).and(
    type('unknown').describe(
      "An array of <code>Package</code> objects that describe the layer's packages.",
    ),
  ),
  'VolumeConfigurations?': type(VolumeConfigurationsSchema).and(
    type('unknown').describe(
      "A <code>VolumeConfigurations</code> object that describes the layer's Amazon EBS volumes.",
    ),
  ),
  'EnableAutoHealing?': type(BooleanSchema).and(
    type('unknown').describe('Whether to disable auto healing for the layer.'),
  ),
  'AutoAssignElasticIps?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether to automatically assign an <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/elastic-ip-addresses-eip.html">Elastic IP address</a> to the layer\'s instances. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinglayers-basics-edit.html">How to Edit a Layer</a>.',
    ),
  ),
  'AutoAssignPublicIps?': type(BooleanSchema).and(
    type('unknown').describe(
      'For stacks that are running in a VPC, whether to automatically assign a public IP address to the layer\'s instances. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinglayers-basics-edit.html">How to Edit a Layer</a>.',
    ),
  ),
  'CustomRecipes?': type(RecipesSchema).and(
    type('unknown').describe(
      "A <code>LayerCustomRecipes</code> object that specifies the layer's custom recipes.",
    ),
  ),
  'InstallUpdatesOnBoot?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Whether to install operating system and package updates when the instance boots. The default value is <code>true</code>. To control when updates are installed, set this value to <code>false</code>. You must then update your instances manually by using <a>CreateDeployment</a> to run the <code>update_dependencies</code> stack command or manually running <code>yum</code> (Amazon Linux) or <code>apt-get</code> (Ubuntu) on the instances. </p> <note> <p>We strongly recommend using the default value of <code>true</code>, to ensure that your instances have the latest security updates.</p> </note>',
    ),
  ),
  'UseEbsOptimizedInstances?': type(BooleanSchema).and(
    type('unknown').describe('Whether to use Amazon EBS-optimized instances.'),
  ),
  'LifecycleEventConfiguration?': type(LifecycleEventConfigurationSchema).and(
    type('unknown').describe('<p/>'),
  ),
})

export type UpdateLayerRequest = typeof UpdateLayerRequestSchema.infer

export const UpdateMyUserProfileRequestSchema = type({
  'SshPublicKey?': type(StringSchema).and(type('unknown').describe("The user's SSH public key.")),
})

export type UpdateMyUserProfileRequest = typeof UpdateMyUserProfileRequestSchema.infer

export const UpdateRdsDbInstanceRequestSchema = type({
  RdsDbInstanceArn: type(StringSchema).and(
    type('unknown').describe("The Amazon RDS instance's ARN."),
  ),
  'DbUser?': type(StringSchema).and(type('unknown').describe('The master user name.')),
  'DbPassword?': type(StringSchema).and(type('unknown').describe('The database password.')),
})

export type UpdateRdsDbInstanceRequest = typeof UpdateRdsDbInstanceRequestSchema.infer

export const UpdateStackRequestSchema = type({
  StackId: type(StringSchema).and(type('unknown').describe('The stack ID.')),
  'Name?': type(StringSchema).and(type('unknown').describe("The stack's new name.")),
  'Attributes?': type(StackAttributesSchema).and(
    type('unknown').describe(
      'One or more user-defined key-value pairs to be added to the stack attributes.',
    ),
  ),
  'ServiceRoleArn?': type(StringSchema).and(
    type('unknown').describe(
      "Do not use this parameter. You cannot update a stack's service role.",
    ),
  ),
  'DefaultInstanceProfileArn?': type(StringSchema).and(
    type('unknown').describe(
      'The ARN of an IAM profile that is the default profile for all of the stack\'s EC2 instances. For more information about IAM ARNs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">Using Identifiers</a>.',
    ),
  ),
  'DefaultOs?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The stack\'s operating system, which must be set to one of the following:</p> <ul> <li> <p>A supported Linux operating system: An Amazon Linux version, such as <code>Amazon Linux 2018.03</code>, <code>Amazon Linux 2017.09</code>, <code>Amazon Linux 2017.03</code>, <code>Amazon Linux 2016.09</code>, <code>Amazon Linux 2016.03</code>, <code>Amazon Linux 2015.09</code>, or <code>Amazon Linux 2015.03</code>.</p> </li> <li> <p>A supported Ubuntu operating system, such as <code>Ubuntu 16.04 LTS</code>, <code>Ubuntu 14.04 LTS</code>, or <code>Ubuntu 12.04 LTS</code>.</p> </li> <li> <p> <code>CentOS Linux 7</code> </p> </li> <li> <p> <code>Red Hat Enterprise Linux 7</code> </p> </li> <li> <p>A supported Windows operating system, such as <code>Microsoft Windows Server 2012 R2 Base</code>, <code>Microsoft Windows Server 2012 R2 with SQL Server Express</code>, <code>Microsoft Windows Server 2012 R2 with SQL Server Standard</code>, or <code>Microsoft Windows Server 2012 R2 with SQL Server Web</code>.</p> </li> <li> <p>A custom AMI: <code>Custom</code>. You specify the custom AMI you want to use when you create instances. For more information about how to use custom AMIs with OpsWorks, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-custom-ami.html">Using Custom AMIs</a>.</p> </li> </ul> <p>The default option is the stack\'s current operating system. For more information about supported operating systems, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-os.html">AWS OpsWorks Stacks Operating Systems</a>.</p>',
    ),
  ),
  'HostnameTheme?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The stack's new host name theme, with spaces replaced by underscores. The theme is used to generate host names for the stack's instances. By default, <code>HostnameTheme</code> is set to <code>Layer_Dependent</code>, which creates host names by appending integers to the layer's short name. The other themes are:</p> <ul> <li> <p> <code>Baked_Goods</code> </p> </li> <li> <p> <code>Clouds</code> </p> </li> <li> <p> <code>Europe_Cities</code> </p> </li> <li> <p> <code>Fruits</code> </p> </li> <li> <p> <code>Greek_Deities_and_Titans</code> </p> </li> <li> <p> <code>Legendary_creatures_from_Japan</code> </p> </li> <li> <p> <code>Planets_and_Moons</code> </p> </li> <li> <p> <code>Roman_Deities</code> </p> </li> <li> <p> <code>Scottish_Islands</code> </p> </li> <li> <p> <code>US_Cities</code> </p> </li> <li> <p> <code>Wild_Cats</code> </p> </li> </ul> <p>To obtain a generated host name, call <code>GetHostNameSuggestion</code>, which returns a host name based on the current theme.</p>",
    ),
  ),
  'DefaultAvailabilityZone?': type(StringSchema).and(
    type('unknown').describe(
      'The stack\'s default Availability Zone, which must be in the stack\'s region. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html">Regions and Endpoints</a>. If you also specify a value for <code>DefaultSubnetId</code>, the subnet must be in the same zone. For more information, see <a>CreateStack</a>. ',
    ),
  ),
  'DefaultSubnetId?': type(StringSchema).and(
    type('unknown').describe(
      "The stack's default VPC subnet ID. This parameter is required if you specify a value for the <code>VpcId</code> parameter. All instances are launched into this subnet unless you specify otherwise when you create the instance. If you also specify a value for <code>DefaultAvailabilityZone</code>, the subnet must be in that zone. For information on default values and when this parameter is required, see the <code>VpcId</code> parameter description. ",
    ),
  ),
  'CustomJson?': type(StringSchema).and(
    type('unknown').describe(
      '<p>A string that contains user-defined, custom JSON. It can be used to override the corresponding default stack configuration JSON values or to pass data to recipes. The string should be in the following format:</p> <p> <code>"{\\"key1\\": \\"value1\\", \\"key2\\": \\"value2\\",...}"</code> </p> <p>For more information about custom JSON, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingstacks-json.html">Use Custom JSON to Modify the Stack Configuration Attributes</a>.</p>',
    ),
  ),
  'ConfigurationManager?': type(StackConfigurationManagerSchema).and(
    type('unknown').describe(
      'The configuration manager. When you update a stack, we recommend that you use the configuration manager to specify the Chef version: 12, 11.10, or 11.4 for Linux stacks, or 12.2 for Windows stacks. The default value for Linux stacks is currently 12.',
    ),
  ),
  'ChefConfiguration?': type(ChefConfigurationSchema).and(
    type('unknown').describe(
      'A <code>ChefConfiguration</code> object that specifies whether to enable Berkshelf and the Berkshelf version on Chef 11.10 stacks. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingstacks-creating.html">Create a New Stack</a>.',
    ),
  ),
  'UseCustomCookbooks?': type(BooleanSchema).and(
    type('unknown').describe('Whether the stack uses custom cookbooks.'),
  ),
  'CustomCookbooksSource?': type(SourceSchema).and(
    type('unknown').describe(
      'Contains the information required to retrieve an app or cookbook from a repository. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingapps-creating.html">Adding Apps</a> or <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingcookbook.html">Cookbooks and Recipes</a>.',
    ),
  ),
  'DefaultSshKeyName?': type(StringSchema).and(
    type('unknown').describe(
      'A default Amazon EC2 key-pair name. The default value is <code>none</code>. If you specify a key-pair name, AWS OpsWorks Stacks installs the public key on the instance and you can use the private key with an SSH client to log in to the instance. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-ssh.html"> Using SSH to Communicate with an Instance</a> and <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/security-ssh-access.html"> Managing SSH Access</a>. You can override this setting by specifying a different key pair, or no key pair, when you <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-add.html"> create an instance</a>. ',
    ),
  ),
  'DefaultRootDeviceType?': type(RootDeviceTypeSchema).and(
    type('unknown').describe(
      'The default root device type. This value is used by default for all instances in the stack, but you can override it when you create an instance. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ComponentsAMIs.html#storage-for-the-root-device">Storage for the Root Device</a>.',
    ),
  ),
  'UseOpsworksSecurityGroups?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Whether to associate the AWS OpsWorks Stacks built-in security groups with the stack\'s layers.</p> <p>AWS OpsWorks Stacks provides a standard set of built-in security groups, one for each layer, which are associated with layers by default. <code>UseOpsworksSecurityGroups</code> allows you to provide your own custom security groups instead of using the built-in groups. <code>UseOpsworksSecurityGroups</code> has the following settings: </p> <ul> <li> <p>True - AWS OpsWorks Stacks automatically associates the appropriate built-in security group with each layer (default setting). You can associate additional security groups with a layer after you create it, but you cannot delete the built-in security group.</p> </li> <li> <p>False - AWS OpsWorks Stacks does not associate built-in security groups with layers. You must create appropriate EC2 security groups and associate a security group with each layer that you create. However, you can still manually associate a built-in security group with a layer on. Custom security groups are required only for those layers that need custom settings.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingstacks-creating.html">Create a New Stack</a>.</p>',
    ),
  ),
  'AgentVersion?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The default AWS OpsWorks Stacks agent version. You have the following options:</p> <ul> <li> <p>Auto-update - Set this parameter to <code>LATEST</code>. AWS OpsWorks Stacks automatically installs new agent versions on the stack's instances as soon as they are available.</p> </li> <li> <p>Fixed version - Set this parameter to your preferred agent version. To update the agent version, you must edit the stack configuration and specify a new version. AWS OpsWorks Stacks then automatically installs that version on the stack's instances.</p> </li> </ul> <p>The default setting is <code>LATEST</code>. To specify an agent version, you must use the complete version number, not the abbreviated number shown on the console. For a list of available agent version numbers, call <a>DescribeAgentVersions</a>. AgentVersion cannot be set to Chef 12.2.</p> <note> <p>You can also specify an agent version when you create or update an instance, which overrides the stack's default setting.</p> </note>",
    ),
  ),
})

export type UpdateStackRequest = typeof UpdateStackRequestSchema.infer

export const UpdateUserProfileRequestSchema = type({
  IamUserArn: type(StringSchema).and(
    type('unknown').describe("The user IAM ARN. This can also be a federated user's ARN."),
  ),
  'SshUsername?': type(StringSchema).and(
    type('unknown').describe(
      "The user's SSH user name. The allowable characters are [a-z], [A-Z], [0-9], '-', and '_'. If the specified name includes other punctuation marks, AWS OpsWorks Stacks removes them. For example, <code>my.name</code> will be changed to <code>myname</code>. If you do not specify an SSH user name, AWS OpsWorks Stacks generates one from the IAM user name. ",
    ),
  ),
  'SshPublicKey?': type(StringSchema).and(
    type('unknown').describe("The user's new SSH public key."),
  ),
  'AllowSelfManagement?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether users can specify their own SSH public key through the My Settings page. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/security-settingsshkey.html">Managing User Permissions</a>.',
    ),
  ),
})

export type UpdateUserProfileRequest = typeof UpdateUserProfileRequestSchema.infer

export const UpdateVolumeRequestSchema = type({
  VolumeId: type(StringSchema).and(type('unknown').describe('The volume ID.')),
  'Name?': type(StringSchema).and(type('unknown').describe('The new name.')),
  'MountPoint?': type(StringSchema).and(type('unknown').describe('The new mount point.')),
})

export type UpdateVolumeRequest = typeof UpdateVolumeRequestSchema.infer

export const AppAttributesKeysSchema = type(
  "'DocumentRoot' | 'RailsEnv' | 'AutoBundleOnDeploy' | 'AwsFlowRubySettings'",
)

export type AppAttributesKeys = typeof AppAttributesKeysSchema.infer

export const HourSchema = type('string')

export type Hour = typeof HourSchema.infer

export const LayerAttributesKeysSchema = type.enumerated(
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
)

export type LayerAttributesKeys = typeof LayerAttributesKeysSchema.infer

export const StackAttributesKeysSchema = type("'Color'")

export type StackAttributesKeys = typeof StackAttributesKeysSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetOpsWorks20130218AssignInstanceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.AssignInstance'",
    })['~standard'],
  },
  json: { '~standard': AssignInstanceRequestSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218AssignVolumeHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.AssignVolume'",
    })['~standard'],
  },
  json: { '~standard': AssignVolumeRequestSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218AssociateElasticIpHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.AssociateElasticIp'",
    })['~standard'],
  },
  json: { '~standard': AssociateElasticIpRequestSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218AttachElasticLoadBalancerHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.AttachElasticLoadBalancer'",
    })['~standard'],
  },
  json: { '~standard': AttachElasticLoadBalancerRequestSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218CloneStackHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.CloneStack'",
    })['~standard'],
  },
  json: { '~standard': CloneStackRequestSchema['~standard'] },
  response: { '~standard': CloneStackResultSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218CreateAppHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.CreateApp'",
    })['~standard'],
  },
  json: { '~standard': CreateAppRequestSchema['~standard'] },
  response: { '~standard': CreateAppResultSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218CreateDeploymentHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.CreateDeployment'",
    })['~standard'],
  },
  json: { '~standard': CreateDeploymentRequestSchema['~standard'] },
  response: { '~standard': CreateDeploymentResultSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218CreateInstanceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.CreateInstance'",
    })['~standard'],
  },
  json: { '~standard': CreateInstanceRequestSchema['~standard'] },
  response: { '~standard': CreateInstanceResultSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218CreateLayerHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.CreateLayer'",
    })['~standard'],
  },
  json: { '~standard': CreateLayerRequestSchema['~standard'] },
  response: { '~standard': CreateLayerResultSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218CreateStackHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.CreateStack'",
    })['~standard'],
  },
  json: { '~standard': CreateStackRequestSchema['~standard'] },
  response: { '~standard': CreateStackResultSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218CreateUserProfileHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.CreateUserProfile'",
    })['~standard'],
  },
  json: { '~standard': CreateUserProfileRequestSchema['~standard'] },
  response: { '~standard': CreateUserProfileResultSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218DeleteAppHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.DeleteApp'",
    })['~standard'],
  },
  json: { '~standard': DeleteAppRequestSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218DeleteInstanceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.DeleteInstance'",
    })['~standard'],
  },
  json: { '~standard': DeleteInstanceRequestSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218DeleteLayerHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.DeleteLayer'",
    })['~standard'],
  },
  json: { '~standard': DeleteLayerRequestSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218DeleteStackHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.DeleteStack'",
    })['~standard'],
  },
  json: { '~standard': DeleteStackRequestSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218DeleteUserProfileHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.DeleteUserProfile'",
    })['~standard'],
  },
  json: { '~standard': DeleteUserProfileRequestSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218DeregisterEcsClusterHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.DeregisterEcsCluster'",
    })['~standard'],
  },
  json: { '~standard': DeregisterEcsClusterRequestSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218DeregisterElasticIpHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.DeregisterElasticIp'",
    })['~standard'],
  },
  json: { '~standard': DeregisterElasticIpRequestSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218DeregisterInstanceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.DeregisterInstance'",
    })['~standard'],
  },
  json: { '~standard': DeregisterInstanceRequestSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218DeregisterRdsDbInstanceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.DeregisterRdsDbInstance'",
    })['~standard'],
  },
  json: { '~standard': DeregisterRdsDbInstanceRequestSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218DeregisterVolumeHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.DeregisterVolume'",
    })['~standard'],
  },
  json: { '~standard': DeregisterVolumeRequestSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218DescribeAgentVersionsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.DescribeAgentVersions'",
    })['~standard'],
  },
  json: { '~standard': DescribeAgentVersionsRequestSchema['~standard'] },
  response: { '~standard': DescribeAgentVersionsResultSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218DescribeAppsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.DescribeApps'",
    })['~standard'],
  },
  json: { '~standard': DescribeAppsRequestSchema['~standard'] },
  response: { '~standard': DescribeAppsResultSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218DescribeCommandsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.DescribeCommands'",
    })['~standard'],
  },
  json: { '~standard': DescribeCommandsRequestSchema['~standard'] },
  response: { '~standard': DescribeCommandsResultSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218DescribeDeploymentsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.DescribeDeployments'",
    })['~standard'],
  },
  json: { '~standard': DescribeDeploymentsRequestSchema['~standard'] },
  response: { '~standard': DescribeDeploymentsResultSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218DescribeEcsClustersHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.DescribeEcsClusters'",
    })['~standard'],
  },
  json: { '~standard': DescribeEcsClustersRequestSchema['~standard'] },
  response: { '~standard': DescribeEcsClustersResultSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218DescribeElasticIpsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.DescribeElasticIps'",
    })['~standard'],
  },
  json: { '~standard': DescribeElasticIpsRequestSchema['~standard'] },
  response: { '~standard': DescribeElasticIpsResultSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218DescribeElasticLoadBalancersHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.DescribeElasticLoadBalancers'",
    })['~standard'],
  },
  json: { '~standard': DescribeElasticLoadBalancersRequestSchema['~standard'] },
  response: { '~standard': DescribeElasticLoadBalancersResultSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218DescribeInstancesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.DescribeInstances'",
    })['~standard'],
  },
  json: { '~standard': DescribeInstancesRequestSchema['~standard'] },
  response: { '~standard': DescribeInstancesResultSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218DescribeLayersHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.DescribeLayers'",
    })['~standard'],
  },
  json: { '~standard': DescribeLayersRequestSchema['~standard'] },
  response: { '~standard': DescribeLayersResultSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218DescribeLoadBasedAutoScalingHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.DescribeLoadBasedAutoScaling'",
    })['~standard'],
  },
  json: { '~standard': DescribeLoadBasedAutoScalingRequestSchema['~standard'] },
  response: { '~standard': DescribeLoadBasedAutoScalingResultSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218DescribeMyUserProfileHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.DescribeMyUserProfile'",
    })['~standard'],
  },
  response: { '~standard': DescribeMyUserProfileResultSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218DescribeOperatingSystemsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.DescribeOperatingSystems'",
    })['~standard'],
  },
  response: { '~standard': DescribeOperatingSystemsResponseSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218DescribePermissionsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.DescribePermissions'",
    })['~standard'],
  },
  json: { '~standard': DescribePermissionsRequestSchema['~standard'] },
  response: { '~standard': DescribePermissionsResultSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218DescribeRaidArraysHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.DescribeRaidArrays'",
    })['~standard'],
  },
  json: { '~standard': DescribeRaidArraysRequestSchema['~standard'] },
  response: { '~standard': DescribeRaidArraysResultSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218DescribeRdsDbInstancesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.DescribeRdsDbInstances'",
    })['~standard'],
  },
  json: { '~standard': DescribeRdsDbInstancesRequestSchema['~standard'] },
  response: { '~standard': DescribeRdsDbInstancesResultSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218DescribeServiceErrorsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.DescribeServiceErrors'",
    })['~standard'],
  },
  json: { '~standard': DescribeServiceErrorsRequestSchema['~standard'] },
  response: { '~standard': DescribeServiceErrorsResultSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218DescribeStackProvisioningParametersHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'OpsWorks_20130218.DescribeStackProvisioningParameters'",
      })['~standard'],
    },
    json: { '~standard': DescribeStackProvisioningParametersRequestSchema['~standard'] },
    response: { '~standard': DescribeStackProvisioningParametersResultSchema['~standard'] },
  })

export const postXAmzTargetOpsWorks20130218DescribeStackSummaryHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.DescribeStackSummary'",
    })['~standard'],
  },
  json: { '~standard': DescribeStackSummaryRequestSchema['~standard'] },
  response: { '~standard': DescribeStackSummaryResultSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218DescribeStacksHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.DescribeStacks'",
    })['~standard'],
  },
  json: { '~standard': DescribeStacksRequestSchema['~standard'] },
  response: { '~standard': DescribeStacksResultSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218DescribeTimeBasedAutoScalingHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.DescribeTimeBasedAutoScaling'",
    })['~standard'],
  },
  json: { '~standard': DescribeTimeBasedAutoScalingRequestSchema['~standard'] },
  response: { '~standard': DescribeTimeBasedAutoScalingResultSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218DescribeUserProfilesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.DescribeUserProfiles'",
    })['~standard'],
  },
  json: { '~standard': DescribeUserProfilesRequestSchema['~standard'] },
  response: { '~standard': DescribeUserProfilesResultSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218DescribeVolumesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.DescribeVolumes'",
    })['~standard'],
  },
  json: { '~standard': DescribeVolumesRequestSchema['~standard'] },
  response: { '~standard': DescribeVolumesResultSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218DetachElasticLoadBalancerHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.DetachElasticLoadBalancer'",
    })['~standard'],
  },
  json: { '~standard': DetachElasticLoadBalancerRequestSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218DisassociateElasticIpHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.DisassociateElasticIp'",
    })['~standard'],
  },
  json: { '~standard': DisassociateElasticIpRequestSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218GetHostnameSuggestionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.GetHostnameSuggestion'",
    })['~standard'],
  },
  json: { '~standard': GetHostnameSuggestionRequestSchema['~standard'] },
  response: { '~standard': GetHostnameSuggestionResultSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218GrantAccessHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.GrantAccess'",
    })['~standard'],
  },
  json: { '~standard': GrantAccessRequestSchema['~standard'] },
  response: { '~standard': GrantAccessResultSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218ListTagsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.ListTags'",
    })['~standard'],
  },
  json: { '~standard': ListTagsRequestSchema['~standard'] },
  response: { '~standard': ListTagsResultSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218RebootInstanceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.RebootInstance'",
    })['~standard'],
  },
  json: { '~standard': RebootInstanceRequestSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218RegisterEcsClusterHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.RegisterEcsCluster'",
    })['~standard'],
  },
  json: { '~standard': RegisterEcsClusterRequestSchema['~standard'] },
  response: { '~standard': RegisterEcsClusterResultSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218RegisterElasticIpHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.RegisterElasticIp'",
    })['~standard'],
  },
  json: { '~standard': RegisterElasticIpRequestSchema['~standard'] },
  response: { '~standard': RegisterElasticIpResultSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218RegisterInstanceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.RegisterInstance'",
    })['~standard'],
  },
  json: { '~standard': RegisterInstanceRequestSchema['~standard'] },
  response: { '~standard': RegisterInstanceResultSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218RegisterRdsDbInstanceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.RegisterRdsDbInstance'",
    })['~standard'],
  },
  json: { '~standard': RegisterRdsDbInstanceRequestSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218RegisterVolumeHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.RegisterVolume'",
    })['~standard'],
  },
  json: { '~standard': RegisterVolumeRequestSchema['~standard'] },
  response: { '~standard': RegisterVolumeResultSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218SetLoadBasedAutoScalingHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.SetLoadBasedAutoScaling'",
    })['~standard'],
  },
  json: { '~standard': SetLoadBasedAutoScalingRequestSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218SetPermissionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.SetPermission'",
    })['~standard'],
  },
  json: { '~standard': SetPermissionRequestSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218SetTimeBasedAutoScalingHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.SetTimeBasedAutoScaling'",
    })['~standard'],
  },
  json: { '~standard': SetTimeBasedAutoScalingRequestSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218StartInstanceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.StartInstance'",
    })['~standard'],
  },
  json: { '~standard': StartInstanceRequestSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218StartStackHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.StartStack'",
    })['~standard'],
  },
  json: { '~standard': StartStackRequestSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218StopInstanceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.StopInstance'",
    })['~standard'],
  },
  json: { '~standard': StopInstanceRequestSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218StopStackHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.StopStack'",
    })['~standard'],
  },
  json: { '~standard': StopStackRequestSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218TagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.TagResource'",
    })['~standard'],
  },
  json: { '~standard': TagResourceRequestSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218UnassignInstanceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.UnassignInstance'",
    })['~standard'],
  },
  json: { '~standard': UnassignInstanceRequestSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218UnassignVolumeHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.UnassignVolume'",
    })['~standard'],
  },
  json: { '~standard': UnassignVolumeRequestSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218UntagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.UntagResource'",
    })['~standard'],
  },
  json: { '~standard': UntagResourceRequestSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218UpdateAppHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.UpdateApp'",
    })['~standard'],
  },
  json: { '~standard': UpdateAppRequestSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218UpdateElasticIpHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.UpdateElasticIp'",
    })['~standard'],
  },
  json: { '~standard': UpdateElasticIpRequestSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218UpdateInstanceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.UpdateInstance'",
    })['~standard'],
  },
  json: { '~standard': UpdateInstanceRequestSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218UpdateLayerHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.UpdateLayer'",
    })['~standard'],
  },
  json: { '~standard': UpdateLayerRequestSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218UpdateMyUserProfileHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.UpdateMyUserProfile'",
    })['~standard'],
  },
  json: { '~standard': UpdateMyUserProfileRequestSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218UpdateRdsDbInstanceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.UpdateRdsDbInstance'",
    })['~standard'],
  },
  json: { '~standard': UpdateRdsDbInstanceRequestSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218UpdateStackHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.UpdateStack'",
    })['~standard'],
  },
  json: { '~standard': UpdateStackRequestSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218UpdateUserProfileHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.UpdateUserProfile'",
    })['~standard'],
  },
  json: { '~standard': UpdateUserProfileRequestSchema['~standard'] },
})

export const postXAmzTargetOpsWorks20130218UpdateVolumeHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.UpdateVolume'",
    })['~standard'],
  },
  json: { '~standard': UpdateVolumeRequestSchema['~standard'] },
})
