import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const KeySchema = type('string')

export type Key = typeof KeySchema.infer

export const ValueSchema = type('string')

export type Value = typeof ValueSchema.infer

export const TagSchema = type({
  'Key?': type(KeySchema).and(type('unknown').describe("The tag's key.")),
  'Value?': type(ValueSchema).and(type('unknown').describe("The tag's value.")),
}).describe('Information about a tag.')

export type Tag = typeof TagSchema.infer

export const TagListSchema = type(TagSchema).array()

export type TagList = typeof TagListSchema.infer

export const InstanceNameSchema = type('string')

export type InstanceName = typeof InstanceNameSchema.infer

export const InstanceNameListSchema = type(InstanceNameSchema).array()

export type InstanceNameList = typeof InstanceNameListSchema.infer

export const AddTagsToOnPremisesInstancesInputSchema = type({
  tags: type(TagListSchema).and(
    type('unknown').describe(
      '<p>The tag key-value pairs to add to the on-premises instances.</p> <p>Keys and values are both required. Keys cannot be null or empty strings. Value-only tags are not allowed.</p>',
    ),
  ),
  instanceNames: type(InstanceNameListSchema).and(
    type('unknown').describe('The names of the on-premises instances to which to add tags.'),
  ),
}).describe('Represents the input of, and adds tags to, an on-premises instance operation.')

export type AddTagsToOnPremisesInstancesInput = typeof AddTagsToOnPremisesInstancesInputSchema.infer

export const InstanceNameRequiredExceptionSchema = type('unknown')

export type InstanceNameRequiredException = typeof InstanceNameRequiredExceptionSchema.infer

export const InvalidInstanceNameExceptionSchema = type('unknown')

export type InvalidInstanceNameException = typeof InvalidInstanceNameExceptionSchema.infer

export const TagRequiredExceptionSchema = type('unknown')

export type TagRequiredException = typeof TagRequiredExceptionSchema.infer

export const InvalidTagExceptionSchema = type('unknown')

export type InvalidTagException = typeof InvalidTagExceptionSchema.infer

export const TagLimitExceededExceptionSchema = type('unknown')

export type TagLimitExceededException = typeof TagLimitExceededExceptionSchema.infer

export const InstanceLimitExceededExceptionSchema = type('unknown')

export type InstanceLimitExceededException = typeof InstanceLimitExceededExceptionSchema.infer

export const InstanceNotRegisteredExceptionSchema = type('unknown')

export type InstanceNotRegisteredException = typeof InstanceNotRegisteredExceptionSchema.infer

export const ApplicationNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type ApplicationName = typeof ApplicationNameSchema.infer

export const ErrorMessageSchema = type('string')

export type ErrorMessage = typeof ErrorMessageSchema.infer

export const RevisionLocationTypeSchema = type("'S3' | 'GitHub' | 'String' | 'AppSpecContent'")

export type RevisionLocationType = typeof RevisionLocationTypeSchema.infer

export const S3BucketSchema = type('string')

export type S3Bucket = typeof S3BucketSchema.infer

export const S3KeySchema = type('string')

export type S3Key = typeof S3KeySchema.infer

export const BundleTypeSchema = type("'tar' | 'tgz' | 'zip' | 'YAML' | 'JSON'")

export type BundleType = typeof BundleTypeSchema.infer

export const VersionIdSchema = type('string')

export type VersionId = typeof VersionIdSchema.infer

export const ETagSchema = type('string')

export type ETag = typeof ETagSchema.infer

export const S3LocationSchema = type({
  'bucket?': type(S3BucketSchema).and(
    type('unknown').describe(
      'The name of the Amazon S3 bucket where the application revision is stored.',
    ),
  ),
  'key?': type(S3KeySchema).and(
    type('unknown').describe(
      'The name of the Amazon S3 object that represents the bundled artifacts for the application revision.',
    ),
  ),
  'bundleType?': type(BundleTypeSchema).and(
    type('unknown').describe(
      '<p>The file type of the application revision. Must be one of the following:</p> <ul> <li> <p> <code>tar</code>: A tar archive file.</p> </li> <li> <p> <code>tgz</code>: A compressed tar archive file.</p> </li> <li> <p> <code>zip</code>: A zip archive file.</p> </li> </ul>',
    ),
  ),
  'version?': type(VersionIdSchema).and(
    type('unknown').describe(
      '<p>A specific version of the Amazon S3 object that represents the bundled artifacts for the application revision.</p> <p>If the version is not specified, the system uses the most recent version by default.</p>',
    ),
  ),
  'eTag?': type(ETagSchema).and(
    type('unknown').describe(
      '<p>The ETag of the Amazon S3 object that represents the bundled artifacts for the application revision.</p> <p>If the ETag is not specified as an input parameter, ETag validation of the object is skipped.</p>',
    ),
  ),
}).describe('Information about the location of application artifacts stored in Amazon S3.')

export type S3Location = typeof S3LocationSchema.infer

export const RepositorySchema = type('string')

export type Repository = typeof RepositorySchema.infer

export const CommitIdSchema = type('string')

export type CommitId = typeof CommitIdSchema.infer

export const GitHubLocationSchema = type({
  'repository?': type(RepositorySchema).and(
    type('unknown').describe(
      '<p>The GitHub account and repository pair that stores a reference to the commit that represents the bundled artifacts for the application revision. </p> <p>Specified as account/repository.</p>',
    ),
  ),
  'commitId?': type(CommitIdSchema).and(
    type('unknown').describe(
      'The SHA1 commit ID of the GitHub commit that represents the bundled artifacts for the application revision.',
    ),
  ),
}).describe('Information about the location of application artifacts stored in GitHub.')

export type GitHubLocation = typeof GitHubLocationSchema.infer

export const RawStringContentSchema = type('string')

export type RawStringContent = typeof RawStringContentSchema.infer

export const RawStringSha256Schema = type('string')

export type RawStringSha256 = typeof RawStringSha256Schema.infer

export const RawStringSchema = type({
  'content?': type(RawStringContentSchema).and(
    type('unknown').describe(
      'The YAML-formatted or JSON-formatted revision string. It includes information about which Lambda function to update and optional Lambda functions that validate deployment lifecycle events.',
    ),
  ),
  'sha256?': type(RawStringSha256Schema).and(
    type('unknown').describe('The SHA256 hash value of the revision content.'),
  ),
}).describe(
  'A revision for an Lambda deployment that is a YAML-formatted or JSON-formatted string. For Lambda deployments, the revision is the same as the AppSpec file.RawString and String revision type are deprecated, use AppSpecContent type instead.',
)

export type RawString = typeof RawStringSchema.infer

export const AppSpecContentSchema = type({
  'content?': type(RawStringContentSchema).and(
    type('unknown').describe(
      '<p> The YAML-formatted or JSON-formatted revision string. </p> <p> For an Lambda deployment, the content includes a Lambda function name, the alias for its original version, and the alias for its replacement version. The deployment shifts traffic from the original version of the Lambda function to the replacement version. </p> <p> For an Amazon ECS deployment, the content includes the task name, information about the load balancer that serves traffic to the container, and more. </p> <p> For both types of deployments, the content can specify Lambda functions that run at specified hooks, such as <code>BeforeInstall</code>, during a deployment. </p>',
    ),
  ),
  'sha256?': type(RawStringSha256Schema).and(
    type('unknown').describe(' The SHA256 hash value of the revision content. '),
  ),
}).describe(
  ' A revision for an Lambda or Amazon ECS deployment that is a YAML-formatted or JSON-formatted string. For Lambda and Amazon ECS deployments, the revision is the same as the AppSpec file. This method replaces the deprecated <code>RawString</code> data type. ',
)

export type AppSpecContent = typeof AppSpecContentSchema.infer

export const RevisionLocationSchema = type({
  'revisionType?': type(RevisionLocationTypeSchema).and(
    type('unknown').describe(
      '<p>The type of application revision:</p> <ul> <li> <p>S3: An application revision stored in Amazon S3.</p> </li> <li> <p>GitHub: An application revision stored in GitHub (EC2/On-premises deployments only).</p> </li> <li> <p>String: A YAML-formatted or JSON-formatted string (Lambda deployments only).</p> </li> <li> <p>AppSpecContent: An <code>AppSpecContent</code> object that contains the contents of an AppSpec file for an Lambda or Amazon ECS deployment. The content is formatted as JSON or YAML stored as a RawString.</p> </li> </ul>',
    ),
  ),
  's3Location?': type(S3LocationSchema).and(
    type('unknown').describe('Information about the location of a revision stored in Amazon S3. '),
  ),
  'gitHubLocation?': type(GitHubLocationSchema).and(
    type('unknown').describe(
      'Information about the location of application artifacts stored in GitHub.',
    ),
  ),
  'string?': type(RawStringSchema).and(
    type('unknown').describe(
      'Information about the location of an Lambda deployment revision stored as a RawString.',
    ),
  ),
  'appSpecContent?': type(AppSpecContentSchema).and(
    type('unknown').describe(
      ' The content of an AppSpec file for an Lambda or Amazon ECS deployment. The content is formatted as JSON or YAML and stored as a RawString. ',
    ),
  ),
}).describe('Information about the location of an application revision.')

export type RevisionLocation = typeof RevisionLocationSchema.infer

export const DescriptionSchema = type('string')

export type Description = typeof DescriptionSchema.infer

export const DeploymentGroupNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type DeploymentGroupName = typeof DeploymentGroupNameSchema.infer

export const DeploymentGroupsListSchema = type(DeploymentGroupNameSchema).array()

export type DeploymentGroupsList = typeof DeploymentGroupsListSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const GenericRevisionInfoSchema = type({
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('A comment about the revision.'),
  ),
  'deploymentGroups?': type(DeploymentGroupsListSchema).and(
    type('unknown').describe(
      'The deployment groups for which this is the current target revision.',
    ),
  ),
  'firstUsedTime?': type(TimestampSchema).and(
    type('unknown').describe('When the revision was first used by CodeDeploy.'),
  ),
  'lastUsedTime?': type(TimestampSchema).and(
    type('unknown').describe('When the revision was last used by CodeDeploy.'),
  ),
  'registerTime?': type(TimestampSchema).and(
    type('unknown').describe('When the revision was registered with CodeDeploy.'),
  ),
}).describe('Information about an application revision.')

export type GenericRevisionInfo = typeof GenericRevisionInfoSchema.infer

export const RevisionInfoSchema = type({
  'revisionLocation?': type(RevisionLocationSchema).and(
    type('unknown').describe('Information about the location and type of an application revision.'),
  ),
  'genericRevisionInfo?': type(GenericRevisionInfoSchema).and(
    type('unknown').describe(
      'Information about an application revision, including usage details and associated deployment groups.',
    ),
  ),
}).describe('Information about an application revision.')

export type RevisionInfo = typeof RevisionInfoSchema.infer

export const RevisionInfoListSchema = type(RevisionInfoSchema).array()

export type RevisionInfoList = typeof RevisionInfoListSchema.infer

export const BatchGetApplicationRevisionsOutputSchema = type({
  'applicationName?': type(ApplicationNameSchema).and(
    type('unknown').describe('The name of the application that corresponds to the revisions.'),
  ),
  'errorMessage?': type(ErrorMessageSchema).and(
    type('unknown').describe(
      'Information about errors that might have occurred during the API call.',
    ),
  ),
  'revisions?': type(RevisionInfoListSchema).and(
    type('unknown').describe(
      'Additional information about the revisions, including the type and location.',
    ),
  ),
}).describe('Represents the output of a <code>BatchGetApplicationRevisions</code> operation.')

export type BatchGetApplicationRevisionsOutput =
  typeof BatchGetApplicationRevisionsOutputSchema.infer

export const RevisionLocationListSchema = type(RevisionLocationSchema).array()

export type RevisionLocationList = typeof RevisionLocationListSchema.infer

export const BatchGetApplicationRevisionsInputSchema = type({
  applicationName: type(ApplicationNameSchema).and(
    type('unknown').describe(
      'The name of an CodeDeploy application about which to get revision information.',
    ),
  ),
  revisions: type(RevisionLocationListSchema).and(
    type('unknown').describe(
      'An array of <code>RevisionLocation</code> objects that specify information to get about the application revisions, including type and location. The maximum number of <code>RevisionLocation</code> objects you can specify is 25.',
    ),
  ),
}).describe('Represents the input of a <code>BatchGetApplicationRevisions</code> operation.')

export type BatchGetApplicationRevisionsInput = typeof BatchGetApplicationRevisionsInputSchema.infer

export const ApplicationDoesNotExistExceptionSchema = type('unknown')

export type ApplicationDoesNotExistException = typeof ApplicationDoesNotExistExceptionSchema.infer

export const ApplicationNameRequiredExceptionSchema = type('unknown')

export type ApplicationNameRequiredException = typeof ApplicationNameRequiredExceptionSchema.infer

export const InvalidApplicationNameExceptionSchema = type('unknown')

export type InvalidApplicationNameException = typeof InvalidApplicationNameExceptionSchema.infer

export const RevisionRequiredExceptionSchema = type('unknown')

export type RevisionRequiredException = typeof RevisionRequiredExceptionSchema.infer

export const InvalidRevisionExceptionSchema = type('unknown')

export type InvalidRevisionException = typeof InvalidRevisionExceptionSchema.infer

export const BatchLimitExceededExceptionSchema = type('unknown')

export type BatchLimitExceededException = typeof BatchLimitExceededExceptionSchema.infer

export const ApplicationIdSchema = type('string')

export type ApplicationId = typeof ApplicationIdSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const GitHubAccountTokenNameSchema = type('string')

export type GitHubAccountTokenName = typeof GitHubAccountTokenNameSchema.infer

export const ComputePlatformSchema = type("'Server' | 'Lambda' | 'ECS'")

export type ComputePlatform = typeof ComputePlatformSchema.infer

export const ApplicationInfoSchema = type({
  'applicationId?': type(ApplicationIdSchema).and(type('unknown').describe('The application ID.')),
  'applicationName?': type(ApplicationNameSchema).and(
    type('unknown').describe('The application name.'),
  ),
  'createTime?': type(TimestampSchema).and(
    type('unknown').describe('The time at which the application was created.'),
  ),
  'linkedToGitHub?': type(BooleanSchema).and(
    type('unknown').describe(
      'True if the user has authenticated with GitHub for the specified application. Otherwise, false.',
    ),
  ),
  'gitHubAccountName?': type(GitHubAccountTokenNameSchema).and(
    type('unknown').describe('The name for a connection to a GitHub account.'),
  ),
  'computePlatform?': type(ComputePlatformSchema).and(
    type('unknown').describe(
      'The destination platform type for deployment of the application (<code>Lambda</code> or <code>Server</code>).',
    ),
  ),
}).describe('Information about an application.')

export type ApplicationInfo = typeof ApplicationInfoSchema.infer

export const ApplicationsInfoListSchema = type(ApplicationInfoSchema).array()

export type ApplicationsInfoList = typeof ApplicationsInfoListSchema.infer

export const BatchGetApplicationsOutputSchema = type({
  'applicationsInfo?': type(ApplicationsInfoListSchema).and(
    type('unknown').describe('Information about the applications.'),
  ),
}).describe('Represents the output of a <code>BatchGetApplications</code> operation.')

export type BatchGetApplicationsOutput = typeof BatchGetApplicationsOutputSchema.infer

export const ApplicationsListSchema = type(ApplicationNameSchema).array()

export type ApplicationsList = typeof ApplicationsListSchema.infer

export const BatchGetApplicationsInputSchema = type({
  applicationNames: type(ApplicationsListSchema).and(
    type('unknown').describe(
      'A list of application names separated by spaces. The maximum number of application names you can specify is 100.',
    ),
  ),
}).describe('Represents the input of a <code>BatchGetApplications</code> operation.')

export type BatchGetApplicationsInput = typeof BatchGetApplicationsInputSchema.infer

export const DeploymentGroupIdSchema = type('string')

export type DeploymentGroupId = typeof DeploymentGroupIdSchema.infer

export const DeploymentConfigNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type DeploymentConfigName = typeof DeploymentConfigNameSchema.infer

export const EC2TagFilterTypeSchema = type("'KEY_ONLY' | 'VALUE_ONLY' | 'KEY_AND_VALUE'")

export type EC2TagFilterType = typeof EC2TagFilterTypeSchema.infer

export const EC2TagFilterSchema = type({
  'Key?': type(KeySchema).and(type('unknown').describe('The tag filter key.')),
  'Value?': type(ValueSchema).and(type('unknown').describe('The tag filter value.')),
  'Type?': type(EC2TagFilterTypeSchema).and(
    type('unknown').describe(
      '<p>The tag filter type:</p> <ul> <li> <p> <code>KEY_ONLY</code>: Key only.</p> </li> <li> <p> <code>VALUE_ONLY</code>: Value only.</p> </li> <li> <p> <code>KEY_AND_VALUE</code>: Key and value.</p> </li> </ul>',
    ),
  ),
}).describe('Information about an EC2 tag filter.')

export type EC2TagFilter = typeof EC2TagFilterSchema.infer

export const EC2TagFilterListSchema = type(EC2TagFilterSchema).array()

export type EC2TagFilterList = typeof EC2TagFilterListSchema.infer

export const TagFilterTypeSchema = type("'KEY_ONLY' | 'VALUE_ONLY' | 'KEY_AND_VALUE'")

export type TagFilterType = typeof TagFilterTypeSchema.infer

export const TagFilterSchema = type({
  'Key?': type(KeySchema).and(type('unknown').describe('The on-premises instance tag filter key.')),
  'Value?': type(ValueSchema).and(
    type('unknown').describe('The on-premises instance tag filter value.'),
  ),
  'Type?': type(TagFilterTypeSchema).and(
    type('unknown').describe(
      '<p>The on-premises instance tag filter type:</p> <ul> <li> <p>KEY_ONLY: Key only.</p> </li> <li> <p>VALUE_ONLY: Value only.</p> </li> <li> <p>KEY_AND_VALUE: Key and value.</p> </li> </ul>',
    ),
  ),
}).describe('Information about an on-premises instance tag filter.')

export type TagFilter = typeof TagFilterSchema.infer

export const TagFilterListSchema = type(TagFilterSchema).array()

export type TagFilterList = typeof TagFilterListSchema.infer

export const AutoScalingGroupNameSchema = type('string')

export type AutoScalingGroupName = typeof AutoScalingGroupNameSchema.infer

export const AutoScalingGroupHookSchema = type('string')

export type AutoScalingGroupHook = typeof AutoScalingGroupHookSchema.infer

export const AutoScalingGroupSchema = type({
  'name?': type(AutoScalingGroupNameSchema).and(
    type('unknown').describe('The Auto Scaling group name.'),
  ),
  'hook?': type(AutoScalingGroupHookSchema).and(
    type('unknown').describe('An Auto Scaling lifecycle event hook name.'),
  ),
}).describe('Information about an Auto Scaling group.')

export type AutoScalingGroup = typeof AutoScalingGroupSchema.infer

export const AutoScalingGroupListSchema = type(AutoScalingGroupSchema).array()

export type AutoScalingGroupList = typeof AutoScalingGroupListSchema.infer

export const RoleSchema = type('string')

export type Role = typeof RoleSchema.infer

export const TriggerNameSchema = type('string')

export type TriggerName = typeof TriggerNameSchema.infer

export const TriggerTargetArnSchema = type('string')

export type TriggerTargetArn = typeof TriggerTargetArnSchema.infer

export const TriggerEventTypeSchema = type(
  "'DeploymentStart' | 'DeploymentSuccess' | 'DeploymentFailure' | 'DeploymentStop' | 'DeploymentRollback' | 'DeploymentReady' | 'InstanceStart' | 'InstanceSuccess' | 'InstanceFailure' | 'InstanceReady'",
)

export type TriggerEventType = typeof TriggerEventTypeSchema.infer

export const TriggerEventTypeListSchema = type(TriggerEventTypeSchema).array()

export type TriggerEventTypeList = typeof TriggerEventTypeListSchema.infer

export const TriggerConfigSchema = type({
  'triggerName?': type(TriggerNameSchema).and(
    type('unknown').describe('The name of the notification trigger.'),
  ),
  'triggerTargetArn?': type(TriggerTargetArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Amazon Simple Notification Service topic through which notifications about deployment or instance events are sent.',
    ),
  ),
  'triggerEvents?': type(TriggerEventTypeListSchema).and(
    type('unknown').describe('The event type or types for which notifications are triggered.'),
  ),
}).describe('Information about notification triggers for the deployment group.')

export type TriggerConfig = typeof TriggerConfigSchema.infer

export const TriggerConfigListSchema = type(TriggerConfigSchema).array()

export type TriggerConfigList = typeof TriggerConfigListSchema.infer

export const AlarmNameSchema = type('string')

export type AlarmName = typeof AlarmNameSchema.infer

export const AlarmSchema = type({
  'name?': type(AlarmNameSchema).and(
    type('unknown').describe(
      'The name of the alarm. Maximum length is 255 characters. Each alarm name can be used only once in a list of alarms.',
    ),
  ),
}).describe('Information about an alarm.')

export type Alarm = typeof AlarmSchema.infer

export const AlarmListSchema = type(AlarmSchema).array()

export type AlarmList = typeof AlarmListSchema.infer

export const AlarmConfigurationSchema = type({
  'enabled?': type(BooleanSchema).and(
    type('unknown').describe('Indicates whether the alarm configuration is enabled.'),
  ),
  'ignorePollAlarmFailure?': type(BooleanSchema).and(
    type('unknown').describe(
      "<p>Indicates whether a deployment should continue if information about the current state of alarms cannot be retrieved from Amazon CloudWatch. The default value is false.</p> <ul> <li> <p> <code>true</code>: The deployment proceeds even if alarm status information can't be retrieved from Amazon CloudWatch.</p> </li> <li> <p> <code>false</code>: The deployment stops if alarm status information can't be retrieved from Amazon CloudWatch.</p> </li> </ul>",
    ),
  ),
  'alarms?': type(AlarmListSchema).and(
    type('unknown').describe(
      'A list of alarms configured for the deployment or deployment group. A maximum of 10 alarms can be added.',
    ),
  ),
}).describe('Information about alarms associated with a deployment or deployment group.')

export type AlarmConfiguration = typeof AlarmConfigurationSchema.infer

export const AutoRollbackEventSchema = type(
  "'DEPLOYMENT_FAILURE' | 'DEPLOYMENT_STOP_ON_ALARM' | 'DEPLOYMENT_STOP_ON_REQUEST'",
)

export type AutoRollbackEvent = typeof AutoRollbackEventSchema.infer

export const AutoRollbackEventsListSchema = type(AutoRollbackEventSchema).array()

export type AutoRollbackEventsList = typeof AutoRollbackEventsListSchema.infer

export const AutoRollbackConfigurationSchema = type({
  'enabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether a defined automatic rollback configuration is currently enabled.',
    ),
  ),
  'events?': type(AutoRollbackEventsListSchema).and(
    type('unknown').describe('The event type or types that trigger a rollback.'),
  ),
}).describe(
  'Information about a configuration for automatically rolling back to a previous version of an application revision when a deployment is not completed successfully.',
)

export type AutoRollbackConfiguration = typeof AutoRollbackConfigurationSchema.infer

export const DeploymentTypeSchema = type("'IN_PLACE' | 'BLUE_GREEN'")

export type DeploymentType = typeof DeploymentTypeSchema.infer

export const DeploymentOptionSchema = type("'WITH_TRAFFIC_CONTROL' | 'WITHOUT_TRAFFIC_CONTROL'")

export type DeploymentOption = typeof DeploymentOptionSchema.infer

export const DeploymentStyleSchema = type({
  'deploymentType?': type(DeploymentTypeSchema).and(
    type('unknown').describe(
      'Indicates whether to run an in-place deployment or a blue/green deployment.',
    ),
  ),
  'deploymentOption?': type(DeploymentOptionSchema).and(
    type('unknown').describe(
      'Indicates whether to route deployment traffic behind a load balancer.',
    ),
  ),
}).describe(
  'Information about the type of deployment, either in-place or blue/green, you want to run and whether to route deployment traffic behind a load balancer.',
)

export type DeploymentStyle = typeof DeploymentStyleSchema.infer

export const OutdatedInstancesStrategySchema = type("'UPDATE' | 'IGNORE'")

export type OutdatedInstancesStrategy = typeof OutdatedInstancesStrategySchema.infer

export const InstanceActionSchema = type("'TERMINATE' | 'KEEP_ALIVE'")

export type InstanceAction = typeof InstanceActionSchema.infer

export const DurationSchema = type('number.integer')

export type Duration = typeof DurationSchema.infer

export const BlueInstanceTerminationOptionSchema = type({
  'action?': type(InstanceActionSchema).and(
    type('unknown').describe(
      '<p>The action to take on instances in the original environment after a successful blue/green deployment.</p> <ul> <li> <p> <code>TERMINATE</code>: Instances are terminated after a specified wait time.</p> </li> <li> <p> <code>KEEP_ALIVE</code>: Instances are left running after they are deregistered from the load balancer and removed from the deployment group.</p> </li> </ul>',
    ),
  ),
  'terminationWaitTimeInMinutes?': type(DurationSchema).and(
    type('unknown').describe(
      '<p>For an Amazon EC2 deployment, the number of minutes to wait after a successful blue/green deployment before terminating instances from the original environment.</p> <p> For an Amazon ECS deployment, the number of minutes before deleting the original (blue) task set. During an Amazon ECS deployment, CodeDeploy shifts traffic from the original (blue) task set to a replacement (green) task set. </p> <p> The maximum setting is 2880 minutes (2 days). </p>',
    ),
  ),
}).describe(
  'Information about whether instances in the original environment are terminated when a blue/green deployment is successful. <code>BlueInstanceTerminationOption</code> does not apply to Lambda deployments. ',
)

export type BlueInstanceTerminationOption = typeof BlueInstanceTerminationOptionSchema.infer

export const DeploymentReadyActionSchema = type("'CONTINUE_DEPLOYMENT' | 'STOP_DEPLOYMENT'")

export type DeploymentReadyAction = typeof DeploymentReadyActionSchema.infer

export const DeploymentReadyOptionSchema = type({
  'actionOnTimeout?': type(DeploymentReadyActionSchema).and(
    type('unknown').describe(
      '<p>Information about when to reroute traffic from an original environment to a replacement environment in a blue/green deployment.</p> <ul> <li> <p>CONTINUE_DEPLOYMENT: Register new instances with the load balancer immediately after the new application revision is installed on the instances in the replacement environment.</p> </li> <li> <p>STOP_DEPLOYMENT: Do not register new instances with a load balancer unless traffic rerouting is started using <a>ContinueDeployment</a>. If traffic rerouting is not started before the end of the specified wait period, the deployment status is changed to Stopped.</p> </li> </ul>',
    ),
  ),
  'waitTimeInMinutes?': type(DurationSchema).and(
    type('unknown').describe(
      'The number of minutes to wait before the status of a blue/green deployment is changed to Stopped if rerouting is not started manually. Applies only to the <code>STOP_DEPLOYMENT</code> option for <code>actionOnTimeout</code>.',
    ),
  ),
}).describe(
  'Information about how traffic is rerouted to instances in a replacement environment in a blue/green deployment.',
)

export type DeploymentReadyOption = typeof DeploymentReadyOptionSchema.infer

export const GreenFleetProvisioningActionSchema = type(
  "'DISCOVER_EXISTING' | 'COPY_AUTO_SCALING_GROUP'",
)

export type GreenFleetProvisioningAction = typeof GreenFleetProvisioningActionSchema.infer

export const GreenFleetProvisioningOptionSchema = type({
  'action?': type(GreenFleetProvisioningActionSchema).and(
    type('unknown').describe(
      '<p>The method used to add instances to a replacement environment.</p> <ul> <li> <p> <code>DISCOVER_EXISTING</code>: Use instances that already exist or will be created manually.</p> </li> <li> <p> <code>COPY_AUTO_SCALING_GROUP</code>: Use settings from a specified Auto Scaling group to define and create instances in a new Auto Scaling group.</p> </li> </ul>',
    ),
  ),
}).describe(
  'Information about the instances that belong to the replacement environment in a blue/green deployment.',
)

export type GreenFleetProvisioningOption = typeof GreenFleetProvisioningOptionSchema.infer

export const BlueGreenDeploymentConfigurationSchema = type({
  'terminateBlueInstancesOnDeploymentSuccess?': type(BlueInstanceTerminationOptionSchema).and(
    type('unknown').describe(
      'Information about whether to terminate instances in the original fleet during a blue/green deployment.',
    ),
  ),
  'deploymentReadyOption?': type(DeploymentReadyOptionSchema).and(
    type('unknown').describe(
      'Information about the action to take when newly provisioned instances are ready to receive traffic in a blue/green deployment.',
    ),
  ),
  'greenFleetProvisioningOption?': type(GreenFleetProvisioningOptionSchema).and(
    type('unknown').describe(
      'Information about how instances are provisioned for a replacement environment in a blue/green deployment.',
    ),
  ),
}).describe('Information about blue/green deployment options for a deployment group.')

export type BlueGreenDeploymentConfiguration = typeof BlueGreenDeploymentConfigurationSchema.infer

export const ELBNameSchema = type('string')

export type ELBName = typeof ELBNameSchema.infer

export const ELBInfoSchema = type({
  'name?': type(ELBNameSchema).and(
    type('unknown').describe(
      'For blue/green deployments, the name of the load balancer that is used to route traffic from original instances to replacement instances in a blue/green deployment. For in-place deployments, the name of the load balancer that instances are deregistered from so they are not serving traffic during a deployment, and then re-registered with after the deployment is complete.',
    ),
  ),
}).describe(
  'Information about a load balancer in Elastic Load Balancing to use in a deployment. Instances are registered directly with a load balancer, and traffic is routed to the load balancer.',
)

export type ELBInfo = typeof ELBInfoSchema.infer

export const ELBInfoListSchema = type(ELBInfoSchema).array()

export type ELBInfoList = typeof ELBInfoListSchema.infer

export const TargetGroupNameSchema = type('string')

export type TargetGroupName = typeof TargetGroupNameSchema.infer

export const TargetGroupInfoSchema = type({
  'name?': type(TargetGroupNameSchema).and(
    type('unknown').describe(
      'For blue/green deployments, the name of the target group that instances in the original environment are deregistered from, and instances in the replacement environment are registered with. For in-place deployments, the name of the target group that instances are deregistered from, so they are not serving traffic during a deployment, and then re-registered with after the deployment is complete. ',
    ),
  ),
}).describe(
  'Information about a target group in Elastic Load Balancing to use in a deployment. Instances are registered as targets in a target group, and traffic is routed to the target group.',
)

export type TargetGroupInfo = typeof TargetGroupInfoSchema.infer

export const TargetGroupInfoListSchema = type(TargetGroupInfoSchema).array()

export type TargetGroupInfoList = typeof TargetGroupInfoListSchema.infer

export const ListenerArnSchema = type('string')

export type ListenerArn = typeof ListenerArnSchema.infer

export const ListenerArnListSchema = type(ListenerArnSchema).array()

export type ListenerArnList = typeof ListenerArnListSchema.infer

export const TrafficRouteSchema = type({
  'listenerArns?': type(ListenerArnListSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Name (ARN) of one listener. The listener identifies the route between a target group and a load balancer. This is an array of strings with a maximum size of one. ',
    ),
  ),
}).describe(
  ' Information about a listener. The listener contains the path used to route traffic that is received from the load balancer to a target group. ',
)

export type TrafficRoute = typeof TrafficRouteSchema.infer

export const TargetGroupPairInfoSchema = type({
  'targetGroups?': type(TargetGroupInfoListSchema).and(
    type('unknown').describe(
      ' One pair of target groups. One is associated with the original task set. The second is associated with the task set that serves traffic after the deployment is complete. ',
    ),
  ),
  'prodTrafficRoute?': type(TrafficRouteSchema).and(
    type('unknown').describe(
      ' The path used by a load balancer to route production traffic when an Amazon ECS deployment is complete. ',
    ),
  ),
  'testTrafficRoute?': type(TrafficRouteSchema).and(
    type('unknown').describe(
      ' An optional path used by a load balancer to route test traffic after an Amazon ECS deployment. Validation can occur while test traffic is served during a deployment. ',
    ),
  ),
}).describe(
  ' Information about two target groups and how traffic is routed during an Amazon ECS deployment. An optional test traffic route can be specified. ',
)

export type TargetGroupPairInfo = typeof TargetGroupPairInfoSchema.infer

export const TargetGroupPairInfoListSchema = type(TargetGroupPairInfoSchema).array()

export type TargetGroupPairInfoList = typeof TargetGroupPairInfoListSchema.infer

export const LoadBalancerInfoSchema = type({
  'elbInfoList?': type(ELBInfoListSchema).and(
    type('unknown').describe(
      '<p>An array that contains information about the load balancer to use for load balancing in a deployment. In Elastic Load Balancing, load balancers are used with Classic Load Balancers.</p> <note> <p> Adding more than one load balancer to the array is not supported. </p> </note>',
    ),
  ),
  'targetGroupInfoList?': type(TargetGroupInfoListSchema).and(
    type('unknown').describe(
      '<p>An array that contains information about the target group to use for load balancing in a deployment. In Elastic Load Balancing, target groups are used with Application Load Balancers.</p> <note> <p> Adding more than one target group to the array is not supported. </p> </note>',
    ),
  ),
  'targetGroupPairInfoList?': type(TargetGroupPairInfoListSchema).and(
    type('unknown').describe(
      ' The target group pair information. This is an array of <code>TargeGroupPairInfo</code> objects with a maximum size of one. ',
    ),
  ),
}).describe(
  'Information about the Elastic Load Balancing load balancer or target group used in a deployment.',
)

export type LoadBalancerInfo = typeof LoadBalancerInfoSchema.infer

export const DeploymentIdSchema = type('string')

export type DeploymentId = typeof DeploymentIdSchema.infer

export const DeploymentStatusSchema = type(
  "'Created' | 'Queued' | 'InProgress' | 'Baking' | 'Succeeded' | 'Failed' | 'Stopped' | 'Ready'",
)

export type DeploymentStatus = typeof DeploymentStatusSchema.infer

export const LastDeploymentInfoSchema = type({
  'deploymentId?': type(DeploymentIdSchema).and(
    type('unknown').describe(' The unique ID of a deployment. '),
  ),
  'status?': type(DeploymentStatusSchema).and(
    type('unknown').describe('The status of the most recent deployment.'),
  ),
  'endTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'A timestamp that indicates when the most recent deployment to the deployment group was complete.',
    ),
  ),
  'createTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'A timestamp that indicates when the most recent deployment to the deployment group started.',
    ),
  ),
}).describe(
  'Information about the most recent attempted or successful deployment to a deployment group.',
)

export type LastDeploymentInfo = typeof LastDeploymentInfoSchema.infer

export const EC2TagSetListSchema = type(EC2TagFilterListSchema).array()

export type EC2TagSetList = typeof EC2TagSetListSchema.infer

export const EC2TagSetSchema = type({
  'ec2TagSetList?': type(EC2TagSetListSchema).and(
    type('unknown').describe(
      'A list that contains other lists of Amazon EC2 instance tag groups. For an instance to be included in the deployment group, it must be identified by all of the tag groups in the list.',
    ),
  ),
}).describe('Information about groups of Amazon EC2 instance tags.')

export type EC2TagSet = typeof EC2TagSetSchema.infer

export const OnPremisesTagSetListSchema = type(TagFilterListSchema).array()

export type OnPremisesTagSetList = typeof OnPremisesTagSetListSchema.infer

export const OnPremisesTagSetSchema = type({
  'onPremisesTagSetList?': type(OnPremisesTagSetListSchema).and(
    type('unknown').describe(
      'A list that contains other lists of on-premises instance tag groups. For an instance to be included in the deployment group, it must be identified by all of the tag groups in the list.',
    ),
  ),
}).describe('Information about groups of on-premises instance tags.')

export type OnPremisesTagSet = typeof OnPremisesTagSetSchema.infer

export const ECSServiceNameSchema = type('string')

export type ECSServiceName = typeof ECSServiceNameSchema.infer

export const ECSClusterNameSchema = type('string')

export type ECSClusterName = typeof ECSClusterNameSchema.infer

export const ECSServiceSchema = type({
  'serviceName?': type(ECSServiceNameSchema).and(
    type('unknown').describe(' The name of the target Amazon ECS service. '),
  ),
  'clusterName?': type(ECSClusterNameSchema).and(
    type('unknown').describe(
      ' The name of the cluster that the Amazon ECS service is associated with. ',
    ),
  ),
}).describe(
  " Contains the service and cluster names used to identify an Amazon ECS deployment's target. ",
)

export type ECSService = typeof ECSServiceSchema.infer

export const ECSServiceListSchema = type(ECSServiceSchema).array()

export type ECSServiceList = typeof ECSServiceListSchema.infer

export const DeploymentGroupInfoSchema = type({
  'applicationName?': type(ApplicationNameSchema).and(
    type('unknown').describe('The application name.'),
  ),
  'deploymentGroupId?': type(DeploymentGroupIdSchema).and(
    type('unknown').describe('The deployment group ID.'),
  ),
  'deploymentGroupName?': type(DeploymentGroupNameSchema).and(
    type('unknown').describe('The deployment group name.'),
  ),
  'deploymentConfigName?': type(DeploymentConfigNameSchema).and(
    type('unknown').describe('The deployment configuration name.'),
  ),
  'ec2TagFilters?': type(EC2TagFilterListSchema).and(
    type('unknown').describe(
      'The Amazon EC2 tags on which to filter. The deployment group includes EC2 instances with any of the specified tags.',
    ),
  ),
  'onPremisesInstanceTagFilters?': type(TagFilterListSchema).and(
    type('unknown').describe(
      'The on-premises instance tags on which to filter. The deployment group includes on-premises instances with any of the specified tags.',
    ),
  ),
  'autoScalingGroups?': type(AutoScalingGroupListSchema).and(
    type('unknown').describe('A list of associated Auto Scaling groups.'),
  ),
  'serviceRoleArn?': type(RoleSchema).and(
    type('unknown').describe(
      'A service role Amazon Resource Name (ARN) that grants CodeDeploy permission to make calls to Amazon Web Services services on your behalf. For more information, see <a href="https://docs.aws.amazon.com/codedeploy/latest/userguide/getting-started-create-service-role.html">Create a Service Role for CodeDeploy</a> in the <i>CodeDeploy User Guide</i>.',
    ),
  ),
  'targetRevision?': type(RevisionLocationSchema).and(
    type('unknown').describe(
      "Information about the deployment group's target revision, including type and location.",
    ),
  ),
  'triggerConfigurations?': type(TriggerConfigListSchema).and(
    type('unknown').describe('Information about triggers associated with the deployment group.'),
  ),
  'alarmConfiguration?': type(AlarmConfigurationSchema).and(
    type('unknown').describe('A list of alarms associated with the deployment group.'),
  ),
  'autoRollbackConfiguration?': type(AutoRollbackConfigurationSchema).and(
    type('unknown').describe(
      'Information about the automatic rollback configuration associated with the deployment group.',
    ),
  ),
  'deploymentStyle?': type(DeploymentStyleSchema).and(
    type('unknown').describe(
      'Information about the type of deployment, either in-place or blue/green, you want to run and whether to route deployment traffic behind a load balancer.',
    ),
  ),
  'outdatedInstancesStrategy?': type(OutdatedInstancesStrategySchema).and(
    type('unknown').describe(
      "<p>Indicates what happens when new Amazon EC2 instances are launched mid-deployment and do not receive the deployed application revision.</p> <p>If this option is set to <code>UPDATE</code> or is unspecified, CodeDeploy initiates one or more 'auto-update outdated instances' deployments to apply the deployed application revision to the new Amazon EC2 instances.</p> <p>If this option is set to <code>IGNORE</code>, CodeDeploy does not initiate a deployment to update the new Amazon EC2 instances. This may result in instances having different revisions.</p>",
    ),
  ),
  'blueGreenDeploymentConfiguration?': type(BlueGreenDeploymentConfigurationSchema).and(
    type('unknown').describe(
      'Information about blue/green deployment options for a deployment group.',
    ),
  ),
  'loadBalancerInfo?': type(LoadBalancerInfoSchema).and(
    type('unknown').describe('Information about the load balancer to use in a deployment.'),
  ),
  'lastSuccessfulDeployment?': type(LastDeploymentInfoSchema).and(
    type('unknown').describe(
      'Information about the most recent successful deployment to the deployment group.',
    ),
  ),
  'lastAttemptedDeployment?': type(LastDeploymentInfoSchema).and(
    type('unknown').describe(
      'Information about the most recent attempted deployment to the deployment group.',
    ),
  ),
  'ec2TagSet?': type(EC2TagSetSchema).and(
    type('unknown').describe(
      'Information about groups of tags applied to an Amazon EC2 instance. The deployment group includes only Amazon EC2 instances identified by all of the tag groups. Cannot be used in the same call as ec2TagFilters.',
    ),
  ),
  'onPremisesTagSet?': type(OnPremisesTagSetSchema).and(
    type('unknown').describe(
      'Information about groups of tags applied to an on-premises instance. The deployment group includes only on-premises instances identified by all the tag groups. Cannot be used in the same call as onPremisesInstanceTagFilters.',
    ),
  ),
  'computePlatform?': type(ComputePlatformSchema).and(
    type('unknown').describe(
      'The destination platform type for the deployment (<code>Lambda</code>, <code>Server</code>, or <code>ECS</code>).',
    ),
  ),
  'ecsServices?': type(ECSServiceListSchema).and(
    type('unknown').describe(
      ' The target Amazon ECS services in the deployment group. This applies only to deployment groups that use the Amazon ECS compute platform. A target Amazon ECS service is specified as an Amazon ECS cluster and service name pair using the format <code>&lt;clustername&gt;:&lt;servicename&gt;</code>. ',
    ),
  ),
}).describe('Information about a deployment group.')

export type DeploymentGroupInfo = typeof DeploymentGroupInfoSchema.infer

export const DeploymentGroupInfoListSchema = type(DeploymentGroupInfoSchema).array()

export type DeploymentGroupInfoList = typeof DeploymentGroupInfoListSchema.infer

export const BatchGetDeploymentGroupsOutputSchema = type({
  'deploymentGroupsInfo?': type(DeploymentGroupInfoListSchema).and(
    type('unknown').describe('Information about the deployment groups.'),
  ),
  'errorMessage?': type(ErrorMessageSchema).and(
    type('unknown').describe(
      'Information about errors that might have occurred during the API call.',
    ),
  ),
}).describe('Represents the output of a <code>BatchGetDeploymentGroups</code> operation.')

export type BatchGetDeploymentGroupsOutput = typeof BatchGetDeploymentGroupsOutputSchema.infer

export const BatchGetDeploymentGroupsInputSchema = type({
  applicationName: type(ApplicationNameSchema).and(
    type('unknown').describe(
      'The name of an CodeDeploy application associated with the applicable IAM or Amazon Web Services account.',
    ),
  ),
  deploymentGroupNames: type(DeploymentGroupsListSchema).and(
    type('unknown').describe('The names of the deployment groups.'),
  ),
}).describe('Represents the input of a <code>BatchGetDeploymentGroups</code> operation.')

export type BatchGetDeploymentGroupsInput = typeof BatchGetDeploymentGroupsInputSchema.infer

export const DeploymentGroupNameRequiredExceptionSchema = type('unknown')

export type DeploymentGroupNameRequiredException =
  typeof DeploymentGroupNameRequiredExceptionSchema.infer

export const InvalidDeploymentGroupNameExceptionSchema = type('unknown')

export type InvalidDeploymentGroupNameException =
  typeof InvalidDeploymentGroupNameExceptionSchema.infer

export const DeploymentConfigDoesNotExistExceptionSchema = type('unknown')

export type DeploymentConfigDoesNotExistException =
  typeof DeploymentConfigDoesNotExistExceptionSchema.infer

export const InstanceIdSchema = type('string')

export type InstanceId = typeof InstanceIdSchema.infer

export const InstanceStatusSchema = type(
  "'Pending' | 'InProgress' | 'Succeeded' | 'Failed' | 'Skipped' | 'Unknown' | 'Ready'",
).describe('InstanceStatus is deprecated, use TargetStatus instead.')

export type InstanceStatus = typeof InstanceStatusSchema.infer

export const LifecycleEventNameSchema = type('string')

export type LifecycleEventName = typeof LifecycleEventNameSchema.infer

export const LifecycleErrorCodeSchema = type(
  "'Success' | 'ScriptMissing' | 'ScriptNotExecutable' | 'ScriptTimedOut' | 'ScriptFailed' | 'UnknownError'",
)

export type LifecycleErrorCode = typeof LifecycleErrorCodeSchema.infer

export const ScriptNameSchema = type('string')

export type ScriptName = typeof ScriptNameSchema.infer

export const LifecycleMessageSchema = type('string')

export type LifecycleMessage = typeof LifecycleMessageSchema.infer

export const LogTailSchema = type('string')

export type LogTail = typeof LogTailSchema.infer

export const DiagnosticsSchema = type({
  'errorCode?': type(LifecycleErrorCodeSchema).and(
    type('unknown').describe(
      '<p>The associated error code:</p> <ul> <li> <p>Success: The specified script ran.</p> </li> <li> <p>ScriptMissing: The specified script was not found in the specified location.</p> </li> <li> <p>ScriptNotExecutable: The specified script is not a recognized executable file type.</p> </li> <li> <p>ScriptTimedOut: The specified script did not finish running in the specified time period.</p> </li> <li> <p>ScriptFailed: The specified script failed to run as expected.</p> </li> <li> <p>UnknownError: The specified script did not run for an unknown reason.</p> </li> </ul>',
    ),
  ),
  'scriptName?': type(ScriptNameSchema).and(type('unknown').describe('The name of the script.')),
  'message?': type(LifecycleMessageSchema).and(
    type('unknown').describe('The message associated with the error.'),
  ),
  'logTail?': type(LogTailSchema).and(
    type('unknown').describe(
      '<p>The last portion of the diagnostic log.</p> <p>If available, CodeDeploy returns up to the last 4 KB of the diagnostic log.</p>',
    ),
  ),
}).describe('Diagnostic information about executable scripts that are part of a deployment.')

export type Diagnostics = typeof DiagnosticsSchema.infer

export const LifecycleEventStatusSchema = type(
  "'Pending' | 'InProgress' | 'Succeeded' | 'Failed' | 'Skipped' | 'Unknown'",
)

export type LifecycleEventStatus = typeof LifecycleEventStatusSchema.infer

export const LifecycleEventSchema = type({
  'lifecycleEventName?': type(LifecycleEventNameSchema).and(
    type('unknown').describe(
      'The deployment lifecycle event name, such as <code>ApplicationStop</code>, <code>BeforeInstall</code>, <code>AfterInstall</code>, <code>ApplicationStart</code>, or <code>ValidateService</code>.',
    ),
  ),
  'diagnostics?': type(DiagnosticsSchema).and(
    type('unknown').describe('Diagnostic information about the deployment lifecycle event.'),
  ),
  'startTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'A timestamp that indicates when the deployment lifecycle event started.',
    ),
  ),
  'endTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'A timestamp that indicates when the deployment lifecycle event ended.',
    ),
  ),
  'status?': type(LifecycleEventStatusSchema).and(
    type('unknown').describe(
      '<p>The deployment lifecycle event status:</p> <ul> <li> <p>Pending: The deployment lifecycle event is pending.</p> </li> <li> <p>InProgress: The deployment lifecycle event is in progress.</p> </li> <li> <p>Succeeded: The deployment lifecycle event ran successfully.</p> </li> <li> <p>Failed: The deployment lifecycle event has failed.</p> </li> <li> <p>Skipped: The deployment lifecycle event has been skipped.</p> </li> <li> <p>Unknown: The deployment lifecycle event is unknown.</p> </li> </ul>',
    ),
  ),
}).describe('Information about a deployment lifecycle event.')

export type LifecycleEvent = typeof LifecycleEventSchema.infer

export const LifecycleEventListSchema = type(LifecycleEventSchema).array()

export type LifecycleEventList = typeof LifecycleEventListSchema.infer

export const InstanceTypeSchema = type("'Blue' | 'Green'")

export type InstanceType = typeof InstanceTypeSchema.infer

export const InstanceSummarySchema = type({
  'deploymentId?': type(DeploymentIdSchema).and(
    type('unknown').describe(' The unique ID of a deployment. '),
  ),
  'instanceId?': type(InstanceIdSchema).and(type('unknown').describe('The instance ID.')),
  'status?': type(InstanceStatusSchema).and(
    type('unknown').describe(
      '<p>The deployment status for this instance:</p> <ul> <li> <p> <code>Pending</code>: The deployment is pending for this instance.</p> </li> <li> <p> <code>In Progress</code>: The deployment is in progress for this instance.</p> </li> <li> <p> <code>Succeeded</code>: The deployment has succeeded for this instance.</p> </li> <li> <p> <code>Failed</code>: The deployment has failed for this instance.</p> </li> <li> <p> <code>Skipped</code>: The deployment has been skipped for this instance.</p> </li> <li> <p> <code>Unknown</code>: The deployment status is unknown for this instance.</p> </li> </ul>',
    ),
  ),
  'lastUpdatedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'A timestamp that indicates when the instance information was last updated.',
    ),
  ),
  'lifecycleEvents?': type(LifecycleEventListSchema).and(
    type('unknown').describe('A list of lifecycle events for this instance.'),
  ),
  'instanceType?': type(InstanceTypeSchema).and(
    type('unknown').describe(
      '<p>Information about which environment an instance belongs to in a blue/green deployment.</p> <ul> <li> <p>BLUE: The instance is part of the original environment.</p> </li> <li> <p>GREEN: The instance is part of the replacement environment.</p> </li> </ul>',
    ),
  ),
}).describe(
  'Information about an instance in a deployment.InstanceSummary is deprecated, use DeploymentTarget instead.',
)

export type InstanceSummary = typeof InstanceSummarySchema.infer

export const InstanceSummaryListSchema = type(InstanceSummarySchema).array()

export type InstanceSummaryList = typeof InstanceSummaryListSchema.infer

export const BatchGetDeploymentInstancesOutputSchema = type({
  'instancesSummary?': type(InstanceSummaryListSchema).and(
    type('unknown').describe('Information about the instance.'),
  ),
  'errorMessage?': type(ErrorMessageSchema).and(
    type('unknown').describe(
      'Information about errors that might have occurred during the API call.',
    ),
  ),
}).describe('Represents the output of a <code>BatchGetDeploymentInstances</code> operation.')

export type BatchGetDeploymentInstancesOutput = typeof BatchGetDeploymentInstancesOutputSchema.infer

export const InstancesListSchema = type(InstanceIdSchema).array()

export type InstancesList = typeof InstancesListSchema.infer

export const BatchGetDeploymentInstancesInputSchema = type({
  deploymentId: type(DeploymentIdSchema).and(
    type('unknown').describe(' The unique ID of a deployment. '),
  ),
  instanceIds: type(InstancesListSchema).and(
    type('unknown').describe(
      'The unique IDs of instances used in the deployment. The maximum number of instance IDs you can specify is 25.',
    ),
  ),
}).describe(' Represents the input of a <code>BatchGetDeploymentInstances</code> operation. ')

export type BatchGetDeploymentInstancesInput = typeof BatchGetDeploymentInstancesInputSchema.infer

export const DeploymentIdRequiredExceptionSchema = type('unknown')

export type DeploymentIdRequiredException = typeof DeploymentIdRequiredExceptionSchema.infer

export const DeploymentDoesNotExistExceptionSchema = type('unknown')

export type DeploymentDoesNotExistException = typeof DeploymentDoesNotExistExceptionSchema.infer

export const InstanceIdRequiredExceptionSchema = type('unknown')

export type InstanceIdRequiredException = typeof InstanceIdRequiredExceptionSchema.infer

export const InvalidDeploymentIdExceptionSchema = type('unknown')

export type InvalidDeploymentIdException = typeof InvalidDeploymentIdExceptionSchema.infer

export const InvalidComputePlatformExceptionSchema = type('unknown')

export type InvalidComputePlatformException = typeof InvalidComputePlatformExceptionSchema.infer

export const DeploymentTargetTypeSchema = type(
  "'InstanceTarget' | 'LambdaTarget' | 'ECSTarget' | 'CloudFormationTarget'",
)

export type DeploymentTargetType = typeof DeploymentTargetTypeSchema.infer

export const TargetIdSchema = type('string')

export type TargetId = typeof TargetIdSchema.infer

export const TargetArnSchema = type('string')

export type TargetArn = typeof TargetArnSchema.infer

export const TargetStatusSchema = type(
  "'Pending' | 'InProgress' | 'Succeeded' | 'Failed' | 'Skipped' | 'Unknown' | 'Ready'",
)

export type TargetStatus = typeof TargetStatusSchema.infer

export const TimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Time = typeof TimeSchema.infer

export const TargetLabelSchema = type("'Blue' | 'Green'")

export type TargetLabel = typeof TargetLabelSchema.infer

export const InstanceTargetSchema = type({
  'deploymentId?': type(DeploymentIdSchema).and(
    type('unknown').describe(' The unique ID of a deployment. '),
  ),
  'targetId?': type(TargetIdSchema).and(
    type('unknown').describe(
      ' The unique ID of a deployment target that has a type of <code>instanceTarget</code>. ',
    ),
  ),
  'targetArn?': type(TargetArnSchema).and(
    type('unknown').describe(' The Amazon Resource Name (ARN) of the target. '),
  ),
  'status?': type(TargetStatusSchema).and(
    type('unknown').describe(" The status an EC2/On-premises deployment's target instance. "),
  ),
  'lastUpdatedAt?': type(TimeSchema).and(
    type('unknown').describe(
      ' The date and time when the target instance was updated by a deployment. ',
    ),
  ),
  'lifecycleEvents?': type(LifecycleEventListSchema).and(
    type('unknown').describe(' The lifecycle events of the deployment to this target instance. '),
  ),
  'instanceLabel?': type(TargetLabelSchema).and(
    type('unknown').describe(
      ' A label that identifies whether the instance is an original target (<code>BLUE</code>) or a replacement target (<code>GREEN</code>). ',
    ),
  ),
}).describe(
  ' A target Amazon EC2 or on-premises instance during a deployment that uses the EC2/On-premises compute platform. ',
)

export type InstanceTarget = typeof InstanceTargetSchema.infer

export const LambdaFunctionNameSchema = type('string')

export type LambdaFunctionName = typeof LambdaFunctionNameSchema.infer

export const LambdaFunctionAliasSchema = type('string')

export type LambdaFunctionAlias = typeof LambdaFunctionAliasSchema.infer

export const VersionSchema = type('string')

export type Version = typeof VersionSchema.infer

export const TrafficWeightSchema = type('number')

export type TrafficWeight = typeof TrafficWeightSchema.infer

export const LambdaFunctionInfoSchema = type({
  'functionName?': type(LambdaFunctionNameSchema).and(
    type('unknown').describe(' The name of a Lambda function. '),
  ),
  'functionAlias?': type(LambdaFunctionAliasSchema).and(
    type('unknown').describe(
      ' The alias of a Lambda function. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/aliases-intro.html">Lambda Function Aliases</a> in the <i>Lambda Developer Guide</i>.',
    ),
  ),
  'currentVersion?': type(VersionSchema).and(
    type('unknown').describe(
      ' The version of a Lambda function that production traffic points to. ',
    ),
  ),
  'targetVersion?': type(VersionSchema).and(
    type('unknown').describe(
      ' The version of a Lambda function that production traffic points to after the Lambda function is deployed. ',
    ),
  ),
  'targetVersionWeight?': type(TrafficWeightSchema).and(
    type('unknown').describe(
      ' The percentage of production traffic that the target version of a Lambda function receives. ',
    ),
  ),
}).describe(' Information about a Lambda function specified in a deployment. ')

export type LambdaFunctionInfo = typeof LambdaFunctionInfoSchema.infer

export const LambdaTargetSchema = type({
  'deploymentId?': type(DeploymentIdSchema).and(
    type('unknown').describe(' The unique ID of a deployment. '),
  ),
  'targetId?': type(TargetIdSchema).and(
    type('unknown').describe(
      ' The unique ID of a deployment target that has a type of <code>lambdaTarget</code>. ',
    ),
  ),
  'targetArn?': type(TargetArnSchema).and(
    type('unknown').describe(' The Amazon Resource Name (ARN) of the target. '),
  ),
  'status?': type(TargetStatusSchema).and(
    type('unknown').describe(" The status an Lambda deployment's target Lambda function. "),
  ),
  'lastUpdatedAt?': type(TimeSchema).and(
    type('unknown').describe(
      ' The date and time when the target Lambda function was updated by a deployment. ',
    ),
  ),
  'lifecycleEvents?': type(LifecycleEventListSchema).and(
    type('unknown').describe(
      ' The lifecycle events of the deployment to this target Lambda function. ',
    ),
  ),
  'lambdaFunctionInfo?': type(LambdaFunctionInfoSchema).and(
    type('unknown').describe(
      ' A <code>LambdaFunctionInfo</code> object that describes a target Lambda function. ',
    ),
  ),
}).describe(' Information about the target Lambda function during an Lambda deployment. ')

export type LambdaTarget = typeof LambdaTargetSchema.infer

export const ECSTaskSetIdentifierSchema = type('string')

export type ECSTaskSetIdentifier = typeof ECSTaskSetIdentifierSchema.infer

export const ECSTaskSetCountSchema = type('number.integer')

export type ECSTaskSetCount = typeof ECSTaskSetCountSchema.infer

export const ECSTaskSetStatusSchema = type('string')

export type ECSTaskSetStatus = typeof ECSTaskSetStatusSchema.infer

export const ECSTaskSetSchema = type({
  'identifer?': type(ECSTaskSetIdentifierSchema).and(
    type('unknown').describe(' A unique ID of an <code>ECSTaskSet</code>. '),
  ),
  'desiredCount?': type(ECSTaskSetCountSchema).and(
    type('unknown').describe(
      ' The number of tasks in a task set. During a deployment that uses the Amazon ECS compute type, CodeDeploy instructs Amazon ECS to create a new task set and uses this value to determine how many tasks to create. After the updated task set is created, CodeDeploy shifts traffic to the new task set. ',
    ),
  ),
  'pendingCount?': type(ECSTaskSetCountSchema).and(
    type('unknown').describe(
      ' The number of tasks in the task set that are in the <code>PENDING</code> status during an Amazon ECS deployment. A task in the <code>PENDING</code> state is preparing to enter the <code>RUNNING</code> state. A task set enters the <code>PENDING</code> status when it launches for the first time, or when it is restarted after being in the <code>STOPPED</code> state. ',
    ),
  ),
  'runningCount?': type(ECSTaskSetCountSchema).and(
    type('unknown').describe(
      ' The number of tasks in the task set that are in the <code>RUNNING</code> status during an Amazon ECS deployment. A task in the <code>RUNNING</code> state is running and ready for use. ',
    ),
  ),
  'status?': type(ECSTaskSetStatusSchema).and(
    type('unknown').describe(
      '<p> The status of the task set. There are three valid task set statuses: </p> <ul> <li> <p> <code>PRIMARY</code>: Indicates the task set is serving production traffic. </p> </li> <li> <p> <code>ACTIVE</code>: Indicates the task set is not serving production traffic. </p> </li> <li> <p> <code>DRAINING</code>: Indicates the tasks in the task set are being stopped and their corresponding targets are being deregistered from their target group. </p> </li> </ul>',
    ),
  ),
  'trafficWeight?': type(TrafficWeightSchema).and(
    type('unknown').describe(' The percentage of traffic served by this task set. '),
  ),
  'targetGroup?': type(TargetGroupInfoSchema).and(
    type('unknown').describe(
      ' The target group associated with the task set. The target group is used by CodeDeploy to manage traffic to a task set. ',
    ),
  ),
  'taskSetLabel?': type(TargetLabelSchema).and(
    type('unknown').describe(
      ' A label that identifies whether the ECS task set is an original target (<code>BLUE</code>) or a replacement target (<code>GREEN</code>). ',
    ),
  ),
}).describe(
  ' Information about a set of Amazon ECS tasks in an CodeDeploy deployment. An Amazon ECS task set includes details such as the desired number of tasks, how many tasks are running, and whether the task set serves production traffic. An CodeDeploy application that uses the Amazon ECS compute platform deploys a containerized application in an Amazon ECS service as a task set. ',
)

export type ECSTaskSet = typeof ECSTaskSetSchema.infer

export const ECSTaskSetListSchema = type(ECSTaskSetSchema).array()

export type ECSTaskSetList = typeof ECSTaskSetListSchema.infer

export const ECSTargetSchema = type({
  'deploymentId?': type(DeploymentIdSchema).and(
    type('unknown').describe(' The unique ID of a deployment. '),
  ),
  'targetId?': type(TargetIdSchema).and(
    type('unknown').describe(
      ' The unique ID of a deployment target that has a type of <code>ecsTarget</code>. ',
    ),
  ),
  'targetArn?': type(TargetArnSchema).and(
    type('unknown').describe(' The Amazon Resource Name (ARN) of the target. '),
  ),
  'lastUpdatedAt?': type(TimeSchema).and(
    type('unknown').describe(
      ' The date and time when the target Amazon ECS application was updated by a deployment. ',
    ),
  ),
  'lifecycleEvents?': type(LifecycleEventListSchema).and(
    type('unknown').describe(
      ' The lifecycle events of the deployment to this target Amazon ECS application. ',
    ),
  ),
  'status?': type(TargetStatusSchema).and(
    type('unknown').describe(" The status an Amazon ECS deployment's target ECS application. "),
  ),
  'taskSetsInfo?': type(ECSTaskSetListSchema).and(
    type('unknown').describe(
      ' The <code>ECSTaskSet</code> objects associated with the ECS target. ',
    ),
  ),
}).describe(' Information about the target of an Amazon ECS deployment. ')

export type ECSTarget = typeof ECSTargetSchema.infer

export const CloudFormationResourceTypeSchema = type('string')

export type CloudFormationResourceType = typeof CloudFormationResourceTypeSchema.infer

export const CloudFormationTargetSchema = type({
  'deploymentId?': type(DeploymentIdSchema).and(
    type('unknown').describe('The unique ID of an CloudFormation blue/green deployment.'),
  ),
  'targetId?': type(TargetIdSchema).and(
    type('unknown').describe(
      ' The unique ID of a deployment target that has a type of <code>CloudFormationTarget</code>. ',
    ),
  ),
  'lastUpdatedAt?': type(TimeSchema).and(
    type('unknown').describe(
      ' The date and time when the target application was updated by an CloudFormation blue/green deployment. ',
    ),
  ),
  'lifecycleEvents?': type(LifecycleEventListSchema).and(
    type('unknown').describe(
      ' The lifecycle events of the CloudFormation blue/green deployment to this target application. ',
    ),
  ),
  'status?': type(TargetStatusSchema).and(
    type('unknown').describe(
      " The status of an CloudFormation blue/green deployment's target application. ",
    ),
  ),
  'resourceType?': type(CloudFormationResourceTypeSchema).and(
    type('unknown').describe('The resource type for the CloudFormation blue/green deployment.'),
  ),
  'targetVersionWeight?': type(TrafficWeightSchema).and(
    type('unknown').describe(
      'The percentage of production traffic that the target version of an CloudFormation blue/green deployment receives.',
    ),
  ),
}).describe(
  ' Information about the target to be updated by an CloudFormation blue/green deployment. This target type is used for all deployments initiated by a CloudFormation stack update.',
)

export type CloudFormationTarget = typeof CloudFormationTargetSchema.infer

export const DeploymentTargetSchema = type({
  'deploymentTargetType?': type(DeploymentTargetTypeSchema).and(
    type('unknown').describe(
      "The deployment type that is specific to the deployment's compute platform or deployments initiated by a CloudFormation stack update.",
    ),
  ),
  'instanceTarget?': type(InstanceTargetSchema).and(
    type('unknown').describe(
      ' Information about the target for a deployment that uses the EC2/On-premises compute platform. ',
    ),
  ),
  'lambdaTarget?': type(LambdaTargetSchema).and(
    type('unknown').describe(
      ' Information about the target for a deployment that uses the Lambda compute platform. ',
    ),
  ),
  'ecsTarget?': type(ECSTargetSchema).and(
    type('unknown').describe(
      ' Information about the target for a deployment that uses the Amazon ECS compute platform. ',
    ),
  ),
  'cloudFormationTarget?': CloudFormationTargetSchema,
}).describe(' Information about the deployment target. ')

export type DeploymentTarget = typeof DeploymentTargetSchema.infer

export const DeploymentTargetListSchema = type(DeploymentTargetSchema).array()

export type DeploymentTargetList = typeof DeploymentTargetListSchema.infer

export const BatchGetDeploymentTargetsOutputSchema = type({
  'deploymentTargets?': type(DeploymentTargetListSchema).and(
    type('unknown').describe(
      "<p> A list of target objects for a deployment. Each target object contains details about the target, such as its status and lifecycle events. The type of the target objects depends on the deployment' compute platform. </p> <ul> <li> <p> <b>EC2/On-premises</b>: Each target object is an Amazon EC2 or on-premises instance. </p> </li> <li> <p> <b>Lambda</b>: The target object is a specific version of an Lambda function. </p> </li> <li> <p> <b>Amazon ECS</b>: The target object is an Amazon ECS service. </p> </li> <li> <p> <b>CloudFormation</b>: The target object is an CloudFormation blue/green deployment. </p> </li> </ul>",
    ),
  ),
})

export type BatchGetDeploymentTargetsOutput = typeof BatchGetDeploymentTargetsOutputSchema.infer

export const TargetIdListSchema = type(TargetIdSchema).array()

export type TargetIdList = typeof TargetIdListSchema.infer

export const BatchGetDeploymentTargetsInputSchema = type({
  'deploymentId?': type(DeploymentIdSchema).and(
    type('unknown').describe(' The unique ID of a deployment. '),
  ),
  'targetIds?': type(TargetIdListSchema).and(
    type('unknown').describe(
      '<p> The unique IDs of the deployment targets. The compute platform of the deployment determines the type of the targets and their formats. The maximum number of deployment target IDs you can specify is 25.</p> <ul> <li> <p> For deployments that use the EC2/On-premises compute platform, the target IDs are Amazon EC2 or on-premises instances IDs, and their target type is <code>instanceTarget</code>. </p> </li> <li> <p> For deployments that use the Lambda compute platform, the target IDs are the names of Lambda functions, and their target type is <code>instanceTarget</code>. </p> </li> <li> <p> For deployments that use the Amazon ECS compute platform, the target IDs are pairs of Amazon ECS clusters and services specified using the format <code>&lt;clustername&gt;:&lt;servicename&gt;</code>. Their target type is <code>ecsTarget</code>. </p> </li> <li> <p> For deployments that are deployed with CloudFormation, the target IDs are CloudFormation stack IDs. Their target type is <code>cloudFormationTarget</code>. </p> </li> </ul>',
    ),
  ),
})

export type BatchGetDeploymentTargetsInput = typeof BatchGetDeploymentTargetsInputSchema.infer

export const DeploymentNotStartedExceptionSchema = type('unknown')

export type DeploymentNotStartedException = typeof DeploymentNotStartedExceptionSchema.infer

export const DeploymentTargetIdRequiredExceptionSchema = type('unknown')

export type DeploymentTargetIdRequiredException =
  typeof DeploymentTargetIdRequiredExceptionSchema.infer

export const InvalidDeploymentTargetIdExceptionSchema = type('unknown')

export type InvalidDeploymentTargetIdException =
  typeof InvalidDeploymentTargetIdExceptionSchema.infer

export const DeploymentTargetDoesNotExistExceptionSchema = type('unknown')

export type DeploymentTargetDoesNotExistException =
  typeof DeploymentTargetDoesNotExistExceptionSchema.infer

export const DeploymentTargetListSizeExceededExceptionSchema = type('unknown')

export type DeploymentTargetListSizeExceededException =
  typeof DeploymentTargetListSizeExceededExceptionSchema.infer

export const InstanceDoesNotExistExceptionSchema = type('unknown')

export type InstanceDoesNotExistException = typeof InstanceDoesNotExistExceptionSchema.infer

export const ErrorCodeSchema = type.enumerated(
  'AGENT_ISSUE',
  'ALARM_ACTIVE',
  'APPLICATION_MISSING',
  'AUTOSCALING_VALIDATION_ERROR',
  'AUTO_SCALING_CONFIGURATION',
  'AUTO_SCALING_IAM_ROLE_PERMISSIONS',
  'CODEDEPLOY_RESOURCE_CANNOT_BE_FOUND',
  'CUSTOMER_APPLICATION_UNHEALTHY',
  'DEPLOYMENT_GROUP_MISSING',
  'ECS_UPDATE_ERROR',
  'ELASTIC_LOAD_BALANCING_INVALID',
  'ELB_INVALID_INSTANCE',
  'HEALTH_CONSTRAINTS',
  'HEALTH_CONSTRAINTS_INVALID',
  'HOOK_EXECUTION_FAILURE',
  'IAM_ROLE_MISSING',
  'IAM_ROLE_PERMISSIONS',
  'INTERNAL_ERROR',
  'INVALID_ECS_SERVICE',
  'INVALID_LAMBDA_CONFIGURATION',
  'INVALID_LAMBDA_FUNCTION',
  'INVALID_REVISION',
  'MANUAL_STOP',
  'MISSING_BLUE_GREEN_DEPLOYMENT_CONFIGURATION',
  'MISSING_ELB_INFORMATION',
  'MISSING_GITHUB_TOKEN',
  'NO_EC2_SUBSCRIPTION',
  'NO_INSTANCES',
  'OVER_MAX_INSTANCES',
  'RESOURCE_LIMIT_EXCEEDED',
  'REVISION_MISSING',
  'THROTTLED',
  'TIMEOUT',
  'CLOUDFORMATION_STACK_FAILURE',
)

export type ErrorCode = typeof ErrorCodeSchema.infer

export const ErrorInformationSchema = type({
  'code?': type(ErrorCodeSchema).and(
    type('unknown').describe(
      '<p>For more information, see <a href="https://docs.aws.amazon.com/codedeploy/latest/userguide/error-codes.html">Error Codes for CodeDeploy</a> in the <a href="https://docs.aws.amazon.com/codedeploy/latest/userguide">CodeDeploy User Guide</a>.</p> <p>The error code:</p> <ul> <li> <p>APPLICATION_MISSING: The application was missing. This error code is most likely raised if the application is deleted after the deployment is created, but before it is started.</p> </li> <li> <p>DEPLOYMENT_GROUP_MISSING: The deployment group was missing. This error code is most likely raised if the deployment group is deleted after the deployment is created, but before it is started.</p> </li> <li> <p>HEALTH_CONSTRAINTS: The deployment failed on too many instances to be successfully deployed within the instance health constraints specified.</p> </li> <li> <p>HEALTH_CONSTRAINTS_INVALID: The revision cannot be successfully deployed within the instance health constraints specified.</p> </li> <li> <p>IAM_ROLE_MISSING: The service role cannot be accessed.</p> </li> <li> <p>IAM_ROLE_PERMISSIONS: The service role does not have the correct permissions.</p> </li> <li> <p>INTERNAL_ERROR: There was an internal error.</p> </li> <li> <p>NO_EC2_SUBSCRIPTION: The calling account is not subscribed to Amazon EC2.</p> </li> <li> <p>NO_INSTANCES: No instances were specified, or no instances can be found.</p> </li> <li> <p>OVER_MAX_INSTANCES: The maximum number of instances was exceeded.</p> </li> <li> <p>THROTTLED: The operation was throttled because the calling account exceeded the throttling limits of one or more Amazon Web Services services.</p> </li> <li> <p>TIMEOUT: The deployment has timed out.</p> </li> <li> <p>REVISION_MISSING: The revision ID was missing. This error code is most likely raised if the revision is deleted after the deployment is created, but before it is started.</p> </li> </ul>',
    ),
  ),
  'message?': type(ErrorMessageSchema).and(
    type('unknown').describe('An accompanying error message.'),
  ),
}).describe('Information about a deployment error.')

export type ErrorInformation = typeof ErrorInformationSchema.infer

export const InstanceCountSchema = type('number.integer')

export type InstanceCount = typeof InstanceCountSchema.infer

export const DeploymentOverviewSchema = type({
  'Pending?': type(InstanceCountSchema).and(
    type('unknown').describe('The number of instances in the deployment in a pending state.'),
  ),
  'InProgress?': type(InstanceCountSchema).and(
    type('unknown').describe('The number of instances in which the deployment is in progress.'),
  ),
  'Succeeded?': type(InstanceCountSchema).and(
    type('unknown').describe(
      'The number of instances in the deployment to which revisions have been successfully deployed.',
    ),
  ),
  'Failed?': type(InstanceCountSchema).and(
    type('unknown').describe('The number of instances in the deployment in a failed state.'),
  ),
  'Skipped?': type(InstanceCountSchema).and(
    type('unknown').describe('The number of instances in the deployment in a skipped state.'),
  ),
  'Ready?': type(InstanceCountSchema).and(
    type('unknown').describe(
      'The number of instances in a replacement environment ready to receive traffic in a blue/green deployment.',
    ),
  ),
}).describe('Information about the deployment status of the instances in the deployment.')

export type DeploymentOverview = typeof DeploymentOverviewSchema.infer

export const DeploymentCreatorSchema = type(
  "'user' | 'autoscaling' | 'codeDeployRollback' | 'CodeDeploy' | 'CodeDeployAutoUpdate' | 'CloudFormation' | 'CloudFormationRollback'",
)

export type DeploymentCreator = typeof DeploymentCreatorSchema.infer

export const RollbackInfoSchema = type({
  'rollbackDeploymentId?': type(DeploymentIdSchema).and(
    type('unknown').describe('The ID of the deployment rollback.'),
  ),
  'rollbackTriggeringDeploymentId?': type(DeploymentIdSchema).and(
    type('unknown').describe(
      'The deployment ID of the deployment that was underway and triggered a rollback deployment because it failed or was stopped.',
    ),
  ),
  'rollbackMessage?': type(DescriptionSchema).and(
    type('unknown').describe(
      "Information that describes the status of a deployment rollback (for example, whether the deployment can't be rolled back, is in progress, failed, or succeeded). ",
    ),
  ),
}).describe('Information about a deployment rollback.')

export type RollbackInfo = typeof RollbackInfoSchema.infer

export const AutoScalingGroupNameListSchema = type(AutoScalingGroupNameSchema).array()

export type AutoScalingGroupNameList = typeof AutoScalingGroupNameListSchema.infer

export const TargetInstancesSchema = type({
  'tagFilters?': type(EC2TagFilterListSchema).and(
    type('unknown').describe(
      'The tag filter key, type, and value used to identify Amazon EC2 instances in a replacement environment for a blue/green deployment. Cannot be used in the same call as <code>ec2TagSet</code>.',
    ),
  ),
  'autoScalingGroups?': type(AutoScalingGroupNameListSchema).and(
    type('unknown').describe(
      'The names of one or more Auto Scaling groups to identify a replacement environment for a blue/green deployment.',
    ),
  ),
  'ec2TagSet?': type(EC2TagSetSchema).and(
    type('unknown').describe(
      'Information about the groups of Amazon EC2 instance tags that an instance must be identified by in order for it to be included in the replacement environment for a blue/green deployment. Cannot be used in the same call as <code>tagFilters</code>.',
    ),
  ),
}).describe(
  'Information about the instances to be used in the replacement environment in a blue/green deployment.',
)

export type TargetInstances = typeof TargetInstancesSchema.infer

export const AdditionalDeploymentStatusInfoSchema = type('string').describe(
  'AdditionalDeploymentStatusInfo is deprecated, use DeploymentStatusMessageList instead.',
)

export type AdditionalDeploymentStatusInfo = typeof AdditionalDeploymentStatusInfoSchema.infer

export const FileExistsBehaviorSchema = type("'DISALLOW' | 'OVERWRITE' | 'RETAIN'")

export type FileExistsBehavior = typeof FileExistsBehaviorSchema.infer

export const DeploymentStatusMessageListSchema = type(ErrorMessageSchema).array()

export type DeploymentStatusMessageList = typeof DeploymentStatusMessageListSchema.infer

export const ExternalIdSchema = type('string')

export type ExternalId = typeof ExternalIdSchema.infer

export const DeploymentsListSchema = type(DeploymentIdSchema).array()

export type DeploymentsList = typeof DeploymentsListSchema.infer

export const RelatedDeploymentsSchema = type({
  'autoUpdateOutdatedInstancesRootDeploymentId?': type(DeploymentIdSchema).and(
    type('unknown').describe(
      'The deployment ID of the root deployment that triggered this deployment.',
    ),
  ),
  'autoUpdateOutdatedInstancesDeploymentIds?': type(DeploymentsListSchema).and(
    type('unknown').describe(
      "The deployment IDs of 'auto-update outdated instances' deployments triggered by this deployment.",
    ),
  ),
}).describe('Information about deployments related to the specified deployment.')

export type RelatedDeployments = typeof RelatedDeploymentsSchema.infer

export const DeploymentInfoSchema = type({
  'applicationName?': type(ApplicationNameSchema).and(
    type('unknown').describe('The application name.'),
  ),
  'deploymentGroupName?': type(DeploymentGroupNameSchema).and(
    type('unknown').describe(' The deployment group name. '),
  ),
  'deploymentConfigName?': type(DeploymentConfigNameSchema).and(
    type('unknown').describe(' The deployment configuration name. '),
  ),
  'deploymentId?': type(DeploymentIdSchema).and(
    type('unknown').describe(' The unique ID of a deployment. '),
  ),
  'previousRevision?': type(RevisionLocationSchema).and(
    type('unknown').describe(
      'Information about the application revision that was deployed to the deployment group before the most recent successful deployment.',
    ),
  ),
  'revision?': type(RevisionLocationSchema).and(
    type('unknown').describe(
      'Information about the location of stored application artifacts and the service from which to retrieve them.',
    ),
  ),
  'status?': type(DeploymentStatusSchema).and(
    type('unknown').describe('The current state of the deployment as a whole.'),
  ),
  'errorInformation?': type(ErrorInformationSchema).and(
    type('unknown').describe('Information about any error associated with this deployment.'),
  ),
  'createTime?': type(TimestampSchema).and(
    type('unknown').describe('A timestamp that indicates when the deployment was created.'),
  ),
  'startTime?': type(TimestampSchema).and(
    type('unknown').describe(
      '<p>A timestamp that indicates when the deployment was deployed to the deployment group.</p> <p>In some cases, the reported value of the start time might be later than the complete time. This is due to differences in the clock settings of backend servers that participate in the deployment process.</p>',
    ),
  ),
  'completeTime?': type(TimestampSchema).and(
    type('unknown').describe('A timestamp that indicates when the deployment was complete.'),
  ),
  'deploymentOverview?': type(DeploymentOverviewSchema).and(
    type('unknown').describe(
      'A summary of the deployment status of the instances in the deployment.',
    ),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('A comment about the deployment.'),
  ),
  'creator?': type(DeploymentCreatorSchema).and(
    type('unknown').describe(
      '<p>The means by which the deployment was created:</p> <ul> <li> <p> <code>user</code>: A user created the deployment.</p> </li> <li> <p> <code>autoscaling</code>: Amazon EC2 Auto Scaling created the deployment.</p> </li> <li> <p> <code>codeDeployRollback</code>: A rollback process created the deployment.</p> </li> <li> <p> <code>CodeDeployAutoUpdate</code>: An auto-update process created the deployment when it detected outdated Amazon EC2 instances.</p> </li> </ul>',
    ),
  ),
  'ignoreApplicationStopFailures?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p> If true, then if an <code>ApplicationStop</code>, <code>BeforeBlockTraffic</code>, or <code>AfterBlockTraffic</code> deployment lifecycle event to an instance fails, then the deployment continues to the next deployment lifecycle event. For example, if <code>ApplicationStop</code> fails, the deployment continues with DownloadBundle. If <code>BeforeBlockTraffic</code> fails, the deployment continues with <code>BlockTraffic</code>. If <code>AfterBlockTraffic</code> fails, the deployment continues with <code>ApplicationStop</code>. </p> <p> If false or not specified, then if a lifecycle event fails during a deployment to an instance, that deployment fails. If deployment to that instance is part of an overall deployment and the number of healthy hosts is not less than the minimum number of healthy hosts, then a deployment to the next instance is attempted. </p> <p> During a deployment, the CodeDeploy agent runs the scripts specified for <code>ApplicationStop</code>, <code>BeforeBlockTraffic</code>, and <code>AfterBlockTraffic</code> in the AppSpec file from the previous successful deployment. (All other scripts are run from the AppSpec file in the current deployment.) If one of these scripts contains an error and does not run successfully, the deployment can fail. </p> <p> If the cause of the failure is a script from the last successful deployment that will never run successfully, create a new deployment and use <code>ignoreApplicationStopFailures</code> to specify that the <code>ApplicationStop</code>, <code>BeforeBlockTraffic</code>, and <code>AfterBlockTraffic</code> failures should be ignored. </p>',
    ),
  ),
  'autoRollbackConfiguration?': type(AutoRollbackConfigurationSchema).and(
    type('unknown').describe(
      'Information about the automatic rollback configuration associated with the deployment.',
    ),
  ),
  'updateOutdatedInstancesOnly?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether only instances that are not running the latest application revision are to be deployed to.',
    ),
  ),
  'rollbackInfo?': type(RollbackInfoSchema).and(
    type('unknown').describe('Information about a deployment rollback.'),
  ),
  'deploymentStyle?': type(DeploymentStyleSchema).and(
    type('unknown').describe(
      'Information about the type of deployment, either in-place or blue/green, you want to run and whether to route deployment traffic behind a load balancer.',
    ),
  ),
  'targetInstances?': type(TargetInstancesSchema).and(
    type('unknown').describe(
      'Information about the instances that belong to the replacement environment in a blue/green deployment.',
    ),
  ),
  'instanceTerminationWaitTimeStarted?': type(BooleanSchema).and(
    type('unknown').describe(
      "Indicates whether the wait period set for the termination of instances in the original environment has started. Status is 'false' if the KEEP_ALIVE option is specified. Otherwise, 'true' as soon as the termination wait period starts.",
    ),
  ),
  'blueGreenDeploymentConfiguration?': type(BlueGreenDeploymentConfigurationSchema).and(
    type('unknown').describe(
      'Information about blue/green deployment options for this deployment.',
    ),
  ),
  'loadBalancerInfo?': type(LoadBalancerInfoSchema).and(
    type('unknown').describe('Information about the load balancer used in the deployment.'),
  ),
  'additionalDeploymentStatusInfo?': type(AdditionalDeploymentStatusInfoSchema).and(
    type('unknown').describe(
      'Provides information about the results of a deployment, such as whether instances in the original environment in a blue/green deployment were not terminated.',
    ),
  ),
  'fileExistsBehavior?': type(FileExistsBehaviorSchema).and(
    type('unknown').describe(
      "<p>Information about how CodeDeploy handles files that already exist in a deployment target location but weren't part of the previous successful deployment.</p> <ul> <li> <p> <code>DISALLOW</code>: The deployment fails. This is also the default behavior if no option is specified.</p> </li> <li> <p> <code>OVERWRITE</code>: The version of the file from the application revision currently being deployed replaces the version already on the instance.</p> </li> <li> <p> <code>RETAIN</code>: The version of the file already on the instance is kept and used as part of the new deployment.</p> </li> </ul>",
    ),
  ),
  'deploymentStatusMessages?': type(DeploymentStatusMessageListSchema).and(
    type('unknown').describe('Messages that contain information about the status of a deployment.'),
  ),
  'computePlatform?': type(ComputePlatformSchema).and(
    type('unknown').describe(
      'The destination platform type for the deployment (<code>Lambda</code>, <code>Server</code>, or <code>ECS</code>).',
    ),
  ),
  'externalId?': type(ExternalIdSchema).and(
    type('unknown').describe(
      'The unique ID for an external resource (for example, a CloudFormation stack ID) that is linked to this deployment.',
    ),
  ),
  'relatedDeployments?': RelatedDeploymentsSchema,
  'overrideAlarmConfiguration?': AlarmConfigurationSchema,
}).describe('Information about a deployment.')

export type DeploymentInfo = typeof DeploymentInfoSchema.infer

export const DeploymentsInfoListSchema = type(DeploymentInfoSchema).array()

export type DeploymentsInfoList = typeof DeploymentsInfoListSchema.infer

export const BatchGetDeploymentsOutputSchema = type({
  'deploymentsInfo?': type(DeploymentsInfoListSchema).and(
    type('unknown').describe(' Information about the deployments. '),
  ),
}).describe(' Represents the output of a <code>BatchGetDeployments</code> operation. ')

export type BatchGetDeploymentsOutput = typeof BatchGetDeploymentsOutputSchema.infer

export const BatchGetDeploymentsInputSchema = type({
  deploymentIds: type(DeploymentsListSchema).and(
    type('unknown').describe(
      ' A list of deployment IDs, separated by spaces. The maximum number of deployment IDs you can specify is 25.',
    ),
  ),
}).describe(' Represents the input of a <code>BatchGetDeployments</code> operation. ')

export type BatchGetDeploymentsInput = typeof BatchGetDeploymentsInputSchema.infer

export const IamSessionArnSchema = type('string')

export type IamSessionArn = typeof IamSessionArnSchema.infer

export const IamUserArnSchema = type('string')

export type IamUserArn = typeof IamUserArnSchema.infer

export const InstanceArnSchema = type('string')

export type InstanceArn = typeof InstanceArnSchema.infer

export const InstanceInfoSchema = type({
  'instanceName?': type(InstanceNameSchema).and(
    type('unknown').describe('The name of the on-premises instance.'),
  ),
  'iamSessionArn?': type(IamSessionArnSchema).and(
    type('unknown').describe(
      'The ARN of the IAM session associated with the on-premises instance.',
    ),
  ),
  'iamUserArn?': type(IamUserArnSchema).and(
    type('unknown').describe('The IAM user ARN associated with the on-premises instance.'),
  ),
  'instanceArn?': type(InstanceArnSchema).and(
    type('unknown').describe('The ARN of the on-premises instance.'),
  ),
  'registerTime?': type(TimestampSchema).and(
    type('unknown').describe('The time at which the on-premises instance was registered.'),
  ),
  'deregisterTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'If the on-premises instance was deregistered, the time at which the on-premises instance was deregistered.',
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe('The tags currently associated with the on-premises instance.'),
  ),
}).describe('Information about an on-premises instance.')

export type InstanceInfo = typeof InstanceInfoSchema.infer

export const InstanceInfoListSchema = type(InstanceInfoSchema).array()

export type InstanceInfoList = typeof InstanceInfoListSchema.infer

export const BatchGetOnPremisesInstancesOutputSchema = type({
  'instanceInfos?': type(InstanceInfoListSchema).and(
    type('unknown').describe('Information about the on-premises instances.'),
  ),
}).describe('Represents the output of a <code>BatchGetOnPremisesInstances</code> operation.')

export type BatchGetOnPremisesInstancesOutput = typeof BatchGetOnPremisesInstancesOutputSchema.infer

export const BatchGetOnPremisesInstancesInputSchema = type({
  instanceNames: type(InstanceNameListSchema).and(
    type('unknown').describe(
      'The names of the on-premises instances about which to get information. The maximum number of instance names you can specify is 25.',
    ),
  ),
}).describe('Represents the input of a <code>BatchGetOnPremisesInstances</code> operation.')

export type BatchGetOnPremisesInstancesInput = typeof BatchGetOnPremisesInstancesInputSchema.infer

export const DeploymentWaitTypeSchema = type("'READY_WAIT' | 'TERMINATION_WAIT'")

export type DeploymentWaitType = typeof DeploymentWaitTypeSchema.infer

export const ContinueDeploymentInputSchema = type({
  'deploymentId?': type(DeploymentIdSchema).and(
    type('unknown').describe(
      ' The unique ID of a blue/green deployment for which you want to start rerouting traffic to the replacement environment. ',
    ),
  ),
  'deploymentWaitType?': type(DeploymentWaitTypeSchema).and(
    type('unknown').describe(
      " The status of the deployment's waiting period. <code>READY_WAIT</code> indicates that the deployment is ready to start shifting traffic. <code>TERMINATION_WAIT</code> indicates that the traffic is shifted, but the original target is not terminated. ",
    ),
  ),
})

export type ContinueDeploymentInput = typeof ContinueDeploymentInputSchema.infer

export const DeploymentAlreadyCompletedExceptionSchema = type('unknown')

export type DeploymentAlreadyCompletedException =
  typeof DeploymentAlreadyCompletedExceptionSchema.infer

export const DeploymentIsNotInReadyStateExceptionSchema = type('unknown')

export type DeploymentIsNotInReadyStateException =
  typeof DeploymentIsNotInReadyStateExceptionSchema.infer

export const UnsupportedActionForDeploymentTypeExceptionSchema = type('unknown')

export type UnsupportedActionForDeploymentTypeException =
  typeof UnsupportedActionForDeploymentTypeExceptionSchema.infer

export const InvalidDeploymentWaitTypeExceptionSchema = type('unknown')

export type InvalidDeploymentWaitTypeException =
  typeof InvalidDeploymentWaitTypeExceptionSchema.infer

export const InvalidDeploymentStatusExceptionSchema = type('unknown')

export type InvalidDeploymentStatusException = typeof InvalidDeploymentStatusExceptionSchema.infer

export const CreateApplicationOutputSchema = type({
  'applicationId?': type(ApplicationIdSchema).and(
    type('unknown').describe('A unique application ID.'),
  ),
}).describe('Represents the output of a <code>CreateApplication</code> operation.')

export type CreateApplicationOutput = typeof CreateApplicationOutputSchema.infer

export const CreateApplicationInputSchema = type({
  applicationName: type(ApplicationNameSchema).and(
    type('unknown').describe(
      'The name of the application. This name must be unique with the applicable IAM or Amazon Web Services account.',
    ),
  ),
  'computePlatform?': type(ComputePlatformSchema).and(
    type('unknown').describe(
      ' The destination platform type for the deployment (<code>Lambda</code>, <code>Server</code>, or <code>ECS</code>).',
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      ' The metadata that you apply to CodeDeploy applications to help you organize and categorize them. Each tag consists of a key and an optional value, both of which you define. ',
    ),
  ),
}).describe('Represents the input of a <code>CreateApplication</code> operation.')

export type CreateApplicationInput = typeof CreateApplicationInputSchema.infer

export const ApplicationAlreadyExistsExceptionSchema = type('unknown')

export type ApplicationAlreadyExistsException = typeof ApplicationAlreadyExistsExceptionSchema.infer

export const ApplicationLimitExceededExceptionSchema = type('unknown')

export type ApplicationLimitExceededException = typeof ApplicationLimitExceededExceptionSchema.infer

export const InvalidTagsToAddExceptionSchema = type('unknown')

export type InvalidTagsToAddException = typeof InvalidTagsToAddExceptionSchema.infer

export const CreateDeploymentOutputSchema = type({
  'deploymentId?': type(DeploymentIdSchema).and(
    type('unknown').describe(' The unique ID of a deployment. '),
  ),
}).describe(' Represents the output of a <code>CreateDeployment</code> operation. ')

export type CreateDeploymentOutput = typeof CreateDeploymentOutputSchema.infer

export const CreateDeploymentInputSchema = type({
  applicationName: type(ApplicationNameSchema).and(
    type('unknown').describe(
      'The name of an CodeDeploy application associated with the IAM user or Amazon Web Services account.',
    ),
  ),
  'deploymentGroupName?': type(DeploymentGroupNameSchema).and(
    type('unknown').describe('The name of the deployment group.'),
  ),
  'revision?': type(RevisionLocationSchema).and(
    type('unknown').describe(' The type and location of the revision to deploy. '),
  ),
  'deploymentConfigName?': type(DeploymentConfigNameSchema).and(
    type('unknown').describe(
      '<p>The name of a deployment configuration associated with the IAM user or Amazon Web Services account.</p> <p>If not specified, the value configured in the deployment group is used as the default. If the deployment group does not have a deployment configuration associated with it, <code>CodeDeployDefault</code>.<code>OneAtATime</code> is used by default.</p>',
    ),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('A comment about the deployment.'),
  ),
  'ignoreApplicationStopFailures?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p> If true, then if an <code>ApplicationStop</code>, <code>BeforeBlockTraffic</code>, or <code>AfterBlockTraffic</code> deployment lifecycle event to an instance fails, then the deployment continues to the next deployment lifecycle event. For example, if <code>ApplicationStop</code> fails, the deployment continues with <code>DownloadBundle</code>. If <code>BeforeBlockTraffic</code> fails, the deployment continues with <code>BlockTraffic</code>. If <code>AfterBlockTraffic</code> fails, the deployment continues with <code>ApplicationStop</code>. </p> <p> If false or not specified, then if a lifecycle event fails during a deployment to an instance, that deployment fails. If deployment to that instance is part of an overall deployment and the number of healthy hosts is not less than the minimum number of healthy hosts, then a deployment to the next instance is attempted. </p> <p> During a deployment, the CodeDeploy agent runs the scripts specified for <code>ApplicationStop</code>, <code>BeforeBlockTraffic</code>, and <code>AfterBlockTraffic</code> in the AppSpec file from the previous successful deployment. (All other scripts are run from the AppSpec file in the current deployment.) If one of these scripts contains an error and does not run successfully, the deployment can fail. </p> <p> If the cause of the failure is a script from the last successful deployment that will never run successfully, create a new deployment and use <code>ignoreApplicationStopFailures</code> to specify that the <code>ApplicationStop</code>, <code>BeforeBlockTraffic</code>, and <code>AfterBlockTraffic</code> failures should be ignored. </p>',
    ),
  ),
  'targetInstances?': type(TargetInstancesSchema).and(
    type('unknown').describe(
      ' Information about the instances that belong to the replacement environment in a blue/green deployment. ',
    ),
  ),
  'autoRollbackConfiguration?': type(AutoRollbackConfigurationSchema).and(
    type('unknown').describe(
      'Configuration information for an automatic rollback that is added when a deployment is created.',
    ),
  ),
  'updateOutdatedInstancesOnly?': type(BooleanSchema).and(
    type('unknown').describe(
      ' Indicates whether to deploy to all instances or only to instances that are not running the latest application revision. ',
    ),
  ),
  'fileExistsBehavior?': type(FileExistsBehaviorSchema).and(
    type('unknown').describe(
      "<p>Information about how CodeDeploy handles files that already exist in a deployment target location but weren't part of the previous successful deployment.</p> <p>The <code>fileExistsBehavior</code> parameter takes any of the following values:</p> <ul> <li> <p>DISALLOW: The deployment fails. This is also the default behavior if no option is specified.</p> </li> <li> <p>OVERWRITE: The version of the file from the application revision currently being deployed replaces the version already on the instance.</p> </li> <li> <p>RETAIN: The version of the file already on the instance is kept and used as part of the new deployment.</p> </li> </ul>",
    ),
  ),
  'overrideAlarmConfiguration?': type(AlarmConfigurationSchema).and(
    type('unknown').describe(
      '<p>Allows you to specify information about alarms associated with a deployment. The alarm configuration that you specify here will override the alarm configuration at the deployment group level. Consider overriding the alarm configuration if you have set up alarms at the deployment group level that are causing deployment failures. In this case, you would call <code>CreateDeployment</code> to create a new deployment that uses a previous application revision that is known to work, and set its alarm configuration to turn off alarm polling. Turning off alarm polling ensures that the new deployment proceeds without being blocked by the alarm that was generated by the previous, failed, deployment.</p> <note> <p>If you specify an <code>overrideAlarmConfiguration</code>, you need the <code>UpdateDeploymentGroup</code> IAM permission when calling <code>CreateDeployment</code>.</p> </note>',
    ),
  ),
}).describe('Represents the input of a <code>CreateDeployment</code> operation.')

export type CreateDeploymentInput = typeof CreateDeploymentInputSchema.infer

export const DeploymentGroupDoesNotExistExceptionSchema = type('unknown')

export type DeploymentGroupDoesNotExistException =
  typeof DeploymentGroupDoesNotExistExceptionSchema.infer

export const RevisionDoesNotExistExceptionSchema = type('unknown')

export type RevisionDoesNotExistException = typeof RevisionDoesNotExistExceptionSchema.infer

export const InvalidDeploymentConfigNameExceptionSchema = type('unknown')

export type InvalidDeploymentConfigNameException =
  typeof InvalidDeploymentConfigNameExceptionSchema.infer

export const DescriptionTooLongExceptionSchema = type('unknown')

export type DescriptionTooLongException = typeof DescriptionTooLongExceptionSchema.infer

export const DeploymentLimitExceededExceptionSchema = type('unknown')

export type DeploymentLimitExceededException = typeof DeploymentLimitExceededExceptionSchema.infer

export const InvalidTargetInstancesExceptionSchema = type('unknown')

export type InvalidTargetInstancesException = typeof InvalidTargetInstancesExceptionSchema.infer

export const InvalidAlarmConfigExceptionSchema = type('unknown')

export type InvalidAlarmConfigException = typeof InvalidAlarmConfigExceptionSchema.infer

export const AlarmsLimitExceededExceptionSchema = type('unknown')

export type AlarmsLimitExceededException = typeof AlarmsLimitExceededExceptionSchema.infer

export const InvalidAutoRollbackConfigExceptionSchema = type('unknown')

export type InvalidAutoRollbackConfigException =
  typeof InvalidAutoRollbackConfigExceptionSchema.infer

export const InvalidLoadBalancerInfoExceptionSchema = type('unknown')

export type InvalidLoadBalancerInfoException = typeof InvalidLoadBalancerInfoExceptionSchema.infer

export const InvalidFileExistsBehaviorExceptionSchema = type('unknown')

export type InvalidFileExistsBehaviorException =
  typeof InvalidFileExistsBehaviorExceptionSchema.infer

export const InvalidRoleExceptionSchema = type('unknown')

export type InvalidRoleException = typeof InvalidRoleExceptionSchema.infer

export const InvalidAutoScalingGroupExceptionSchema = type('unknown')

export type InvalidAutoScalingGroupException = typeof InvalidAutoScalingGroupExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown')

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const InvalidUpdateOutdatedInstancesOnlyValueExceptionSchema = type('unknown')

export type InvalidUpdateOutdatedInstancesOnlyValueException =
  typeof InvalidUpdateOutdatedInstancesOnlyValueExceptionSchema.infer

export const InvalidIgnoreApplicationStopFailuresValueExceptionSchema = type('unknown')

export type InvalidIgnoreApplicationStopFailuresValueException =
  typeof InvalidIgnoreApplicationStopFailuresValueExceptionSchema.infer

export const InvalidGitHubAccountTokenExceptionSchema = type('unknown')

export type InvalidGitHubAccountTokenException =
  typeof InvalidGitHubAccountTokenExceptionSchema.infer

export const InvalidTrafficRoutingConfigurationExceptionSchema = type('unknown')

export type InvalidTrafficRoutingConfigurationException =
  typeof InvalidTrafficRoutingConfigurationExceptionSchema.infer

export const DeploymentConfigIdSchema = type('string')

export type DeploymentConfigId = typeof DeploymentConfigIdSchema.infer

export const CreateDeploymentConfigOutputSchema = type({
  'deploymentConfigId?': type(DeploymentConfigIdSchema).and(
    type('unknown').describe('A unique deployment configuration ID.'),
  ),
}).describe('Represents the output of a <code>CreateDeploymentConfig</code> operation.')

export type CreateDeploymentConfigOutput = typeof CreateDeploymentConfigOutputSchema.infer

export const MinimumHealthyHostsTypeSchema = type("'HOST_COUNT' | 'FLEET_PERCENT'")

export type MinimumHealthyHostsType = typeof MinimumHealthyHostsTypeSchema.infer

export const MinimumHealthyHostsValueSchema = type('number.integer')

export type MinimumHealthyHostsValue = typeof MinimumHealthyHostsValueSchema.infer

export const MinimumHealthyHostsSchema = type({
  'type?': type(MinimumHealthyHostsTypeSchema).and(
    type('unknown').describe(
      '<p>The minimum healthy instance type:</p> <ul> <li> <p> <code>HOST_COUNT</code>: The minimum number of healthy instances as an absolute value.</p> </li> <li> <p> <code>FLEET_PERCENT</code>: The minimum number of healthy instances as a percentage of the total number of instances in the deployment.</p> </li> </ul> <p>In an example of nine instances, if a HOST_COUNT of six is specified, deploy to up to three instances at a time. The deployment is successful if six or more instances are deployed to successfully. Otherwise, the deployment fails. If a FLEET_PERCENT of 40 is specified, deploy to up to five instances at a time. The deployment is successful if four or more instances are deployed to successfully. Otherwise, the deployment fails.</p> <note> <p>In a call to the <code>GetDeploymentConfig</code>, CodeDeployDefault.OneAtATime returns a minimum healthy instance type of MOST_CONCURRENCY and a value of 1. This means a deployment to only one instance at a time. (You cannot set the type to MOST_CONCURRENCY, only to HOST_COUNT or FLEET_PERCENT.) In addition, with CodeDeployDefault.OneAtATime, CodeDeploy attempts to ensure that all instances but one are kept in a healthy state during the deployment. Although this allows one instance at a time to be taken offline for a new deployment, it also means that if the deployment to the last instance fails, the overall deployment is still successful.</p> </note> <p>For more information, see <a href="https://docs.aws.amazon.com/codedeploy/latest/userguide/instances-health.html">CodeDeploy Instance Health</a> in the <i>CodeDeploy User Guide</i>.</p>',
    ),
  ),
  'value?': type(MinimumHealthyHostsValueSchema).and(
    type('unknown').describe('The minimum healthy instance value.'),
  ),
}).describe('Information about minimum healthy instance.')

export type MinimumHealthyHosts = typeof MinimumHealthyHostsSchema.infer

export const TrafficRoutingTypeSchema = type("'TimeBasedCanary' | 'TimeBasedLinear' | 'AllAtOnce'")

export type TrafficRoutingType = typeof TrafficRoutingTypeSchema.infer

export const PercentageSchema = type('number.integer')

export type Percentage = typeof PercentageSchema.infer

export const WaitTimeInMinsSchema = type('number.integer')

export type WaitTimeInMins = typeof WaitTimeInMinsSchema.infer

export const TimeBasedCanarySchema = type({
  'canaryPercentage?': type(PercentageSchema).and(
    type('unknown').describe(
      'The percentage of traffic to shift in the first increment of a <code>TimeBasedCanary</code> deployment.',
    ),
  ),
  'canaryInterval?': type(WaitTimeInMinsSchema).and(
    type('unknown').describe(
      'The number of minutes between the first and second traffic shifts of a <code>TimeBasedCanary</code> deployment.',
    ),
  ),
}).describe(
  "A configuration that shifts traffic from one version of a Lambda function or Amazon ECS task set to another in two increments. The original and target Lambda function versions or ECS task sets are specified in the deployment's AppSpec file.",
)

export type TimeBasedCanary = typeof TimeBasedCanarySchema.infer

export const TimeBasedLinearSchema = type({
  'linearPercentage?': type(PercentageSchema).and(
    type('unknown').describe(
      'The percentage of traffic that is shifted at the start of each increment of a <code>TimeBasedLinear</code> deployment.',
    ),
  ),
  'linearInterval?': type(WaitTimeInMinsSchema).and(
    type('unknown').describe(
      'The number of minutes between each incremental traffic shift of a <code>TimeBasedLinear</code> deployment.',
    ),
  ),
}).describe(
  "A configuration that shifts traffic from one version of a Lambda function or ECS task set to another in equal increments, with an equal number of minutes between each increment. The original and target Lambda function versions or ECS task sets are specified in the deployment's AppSpec file.",
)

export type TimeBasedLinear = typeof TimeBasedLinearSchema.infer

export const TrafficRoutingConfigSchema = type({
  'type?': type(TrafficRoutingTypeSchema).and(
    type('unknown').describe(
      'The type of traffic shifting (<code>TimeBasedCanary</code> or <code>TimeBasedLinear</code>) used by a deployment configuration.',
    ),
  ),
  'timeBasedCanary?': type(TimeBasedCanarySchema).and(
    type('unknown').describe(
      "A configuration that shifts traffic from one version of a Lambda function or ECS task set to another in two increments. The original and target Lambda function versions or ECS task sets are specified in the deployment's AppSpec file.",
    ),
  ),
  'timeBasedLinear?': type(TimeBasedLinearSchema).and(
    type('unknown').describe(
      "A configuration that shifts traffic from one version of a Lambda function or Amazon ECS task set to another in equal increments, with an equal number of minutes between each increment. The original and target Lambda function versions or Amazon ECS task sets are specified in the deployment's AppSpec file.",
    ),
  ),
}).describe(
  'The configuration that specifies how traffic is shifted from one version of a Lambda function to another version during an Lambda deployment, or from one Amazon ECS task set to another during an Amazon ECS deployment.',
)

export type TrafficRoutingConfig = typeof TrafficRoutingConfigSchema.infer

export const CreateDeploymentConfigInputSchema = type({
  deploymentConfigName: type(DeploymentConfigNameSchema).and(
    type('unknown').describe('The name of the deployment configuration to create.'),
  ),
  'minimumHealthyHosts?': type(MinimumHealthyHostsSchema).and(
    type('unknown').describe(
      '<p>The minimum number of healthy instances that should be available at any time during the deployment. There are two parameters expected in the input: type and value.</p> <p>The type parameter takes either of the following values:</p> <ul> <li> <p>HOST_COUNT: The value parameter represents the minimum number of healthy instances as an absolute value.</p> </li> <li> <p>FLEET_PERCENT: The value parameter represents the minimum number of healthy instances as a percentage of the total number of instances in the deployment. If you specify FLEET_PERCENT, at the start of the deployment, CodeDeploy converts the percentage to the equivalent number of instances and rounds up fractional instances.</p> </li> </ul> <p>The value parameter takes an integer.</p> <p>For example, to set a minimum of 95% healthy instance, specify a type of FLEET_PERCENT and a value of 95.</p>',
    ),
  ),
  'trafficRoutingConfig?': type(TrafficRoutingConfigSchema).and(
    type('unknown').describe(
      'The configuration that specifies how the deployment traffic is routed.',
    ),
  ),
  'computePlatform?': type(ComputePlatformSchema).and(
    type('unknown').describe(
      'The destination platform type for the deployment (<code>Lambda</code>, <code>Server</code>, or <code>ECS</code>).',
    ),
  ),
}).describe('Represents the input of a <code>CreateDeploymentConfig</code> operation.')

export type CreateDeploymentConfigInput = typeof CreateDeploymentConfigInputSchema.infer

export const DeploymentConfigNameRequiredExceptionSchema = type('unknown')

export type DeploymentConfigNameRequiredException =
  typeof DeploymentConfigNameRequiredExceptionSchema.infer

export const DeploymentConfigAlreadyExistsExceptionSchema = type('unknown')

export type DeploymentConfigAlreadyExistsException =
  typeof DeploymentConfigAlreadyExistsExceptionSchema.infer

export const InvalidMinimumHealthyHostValueExceptionSchema = type('unknown')

export type InvalidMinimumHealthyHostValueException =
  typeof InvalidMinimumHealthyHostValueExceptionSchema.infer

export const DeploymentConfigLimitExceededExceptionSchema = type('unknown')

export type DeploymentConfigLimitExceededException =
  typeof DeploymentConfigLimitExceededExceptionSchema.infer

export const CreateDeploymentGroupOutputSchema = type({
  'deploymentGroupId?': type(DeploymentGroupIdSchema).and(
    type('unknown').describe('A unique deployment group ID.'),
  ),
}).describe('Represents the output of a <code>CreateDeploymentGroup</code> operation.')

export type CreateDeploymentGroupOutput = typeof CreateDeploymentGroupOutputSchema.infer

export const CreateDeploymentGroupInputSchema = type({
  applicationName: type(ApplicationNameSchema).and(
    type('unknown').describe(
      'The name of an CodeDeploy application associated with the IAM user or Amazon Web Services account.',
    ),
  ),
  deploymentGroupName: type(DeploymentGroupNameSchema).and(
    type('unknown').describe('The name of a new deployment group for the specified application.'),
  ),
  'deploymentConfigName?': type(DeploymentConfigNameSchema).and(
    type('unknown').describe(
      '<p>If specified, the deployment configuration name can be either one of the predefined configurations provided with CodeDeploy or a custom deployment configuration that you create by calling the create deployment configuration operation.</p> <p> <code>CodeDeployDefault.OneAtATime</code> is the default deployment configuration. It is used if a configuration isn\'t specified for the deployment or deployment group.</p> <p>For more information about the predefined deployment configurations in CodeDeploy, see <a href="https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html">Working with Deployment Configurations in CodeDeploy</a> in the <i>CodeDeploy User Guide</i>.</p>',
    ),
  ),
  'ec2TagFilters?': type(EC2TagFilterListSchema).and(
    type('unknown').describe(
      'The Amazon EC2 tags on which to filter. The deployment group includes Amazon EC2 instances with any of the specified tags. Cannot be used in the same call as ec2TagSet.',
    ),
  ),
  'onPremisesInstanceTagFilters?': type(TagFilterListSchema).and(
    type('unknown').describe(
      'The on-premises instance tags on which to filter. The deployment group includes on-premises instances with any of the specified tags. Cannot be used in the same call as <code>OnPremisesTagSet</code>.',
    ),
  ),
  'autoScalingGroups?': type(AutoScalingGroupNameListSchema).and(
    type('unknown').describe('A list of associated Amazon EC2 Auto Scaling groups.'),
  ),
  serviceRoleArn: type(RoleSchema).and(
    type('unknown').describe(
      "A service role Amazon Resource Name (ARN) that allows CodeDeploy to act on the user's behalf when interacting with Amazon Web Services services.",
    ),
  ),
  'triggerConfigurations?': type(TriggerConfigListSchema).and(
    type('unknown').describe(
      'Information about triggers to create when the deployment group is created. For examples, see <a href="https://docs.aws.amazon.com/codedeploy/latest/userguide/how-to-notify-sns.html">Create a Trigger for an CodeDeploy Event</a> in the <i>CodeDeploy User Guide</i>.',
    ),
  ),
  'alarmConfiguration?': type(AlarmConfigurationSchema).and(
    type('unknown').describe(
      'Information to add about Amazon CloudWatch alarms when the deployment group is created.',
    ),
  ),
  'autoRollbackConfiguration?': type(AutoRollbackConfigurationSchema).and(
    type('unknown').describe(
      'Configuration information for an automatic rollback that is added when a deployment group is created.',
    ),
  ),
  'outdatedInstancesStrategy?': type(OutdatedInstancesStrategySchema).and(
    type('unknown').describe(
      "<p>Indicates what happens when new Amazon EC2 instances are launched mid-deployment and do not receive the deployed application revision.</p> <p>If this option is set to <code>UPDATE</code> or is unspecified, CodeDeploy initiates one or more 'auto-update outdated instances' deployments to apply the deployed application revision to the new Amazon EC2 instances.</p> <p>If this option is set to <code>IGNORE</code>, CodeDeploy does not initiate a deployment to update the new Amazon EC2 instances. This may result in instances having different revisions.</p>",
    ),
  ),
  'deploymentStyle?': type(DeploymentStyleSchema).and(
    type('unknown').describe(
      'Information about the type of deployment, in-place or blue/green, that you want to run and whether to route deployment traffic behind a load balancer.',
    ),
  ),
  'blueGreenDeploymentConfiguration?': type(BlueGreenDeploymentConfigurationSchema).and(
    type('unknown').describe(
      'Information about blue/green deployment options for a deployment group.',
    ),
  ),
  'loadBalancerInfo?': type(LoadBalancerInfoSchema).and(
    type('unknown').describe('Information about the load balancer used in a deployment.'),
  ),
  'ec2TagSet?': type(EC2TagSetSchema).and(
    type('unknown').describe(
      'Information about groups of tags applied to Amazon EC2 instances. The deployment group includes only Amazon EC2 instances identified by all the tag groups. Cannot be used in the same call as <code>ec2TagFilters</code>.',
    ),
  ),
  'ecsServices?': type(ECSServiceListSchema).and(
    type('unknown').describe(
      ' The target Amazon ECS services in the deployment group. This applies only to deployment groups that use the Amazon ECS compute platform. A target Amazon ECS service is specified as an Amazon ECS cluster and service name pair using the format <code>&lt;clustername&gt;:&lt;servicename&gt;</code>. ',
    ),
  ),
  'onPremisesTagSet?': type(OnPremisesTagSetSchema).and(
    type('unknown').describe(
      'Information about groups of tags applied to on-premises instances. The deployment group includes only on-premises instances identified by all of the tag groups. Cannot be used in the same call as <code>onPremisesInstanceTagFilters</code>.',
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      ' The metadata that you apply to CodeDeploy deployment groups to help you organize and categorize them. Each tag consists of a key and an optional value, both of which you define. ',
    ),
  ),
}).describe('Represents the input of a <code>CreateDeploymentGroup</code> operation.')

export type CreateDeploymentGroupInput = typeof CreateDeploymentGroupInputSchema.infer

export const DeploymentGroupAlreadyExistsExceptionSchema = type('unknown')

export type DeploymentGroupAlreadyExistsException =
  typeof DeploymentGroupAlreadyExistsExceptionSchema.infer

export const InvalidEC2TagExceptionSchema = type('unknown')

export type InvalidEC2TagException = typeof InvalidEC2TagExceptionSchema.infer

export const RoleRequiredExceptionSchema = type('unknown')

export type RoleRequiredException = typeof RoleRequiredExceptionSchema.infer

export const DeploymentGroupLimitExceededExceptionSchema = type('unknown')

export type DeploymentGroupLimitExceededException =
  typeof DeploymentGroupLimitExceededExceptionSchema.infer

export const LifecycleHookLimitExceededExceptionSchema = type('unknown')

export type LifecycleHookLimitExceededException =
  typeof LifecycleHookLimitExceededExceptionSchema.infer

export const InvalidTriggerConfigExceptionSchema = type('unknown')

export type InvalidTriggerConfigException = typeof InvalidTriggerConfigExceptionSchema.infer

export const TriggerTargetsLimitExceededExceptionSchema = type('unknown')

export type TriggerTargetsLimitExceededException =
  typeof TriggerTargetsLimitExceededExceptionSchema.infer

export const InvalidDeploymentStyleExceptionSchema = type('unknown')

export type InvalidDeploymentStyleException = typeof InvalidDeploymentStyleExceptionSchema.infer

export const InvalidBlueGreenDeploymentConfigurationExceptionSchema = type('unknown')

export type InvalidBlueGreenDeploymentConfigurationException =
  typeof InvalidBlueGreenDeploymentConfigurationExceptionSchema.infer

export const InvalidEC2TagCombinationExceptionSchema = type('unknown')

export type InvalidEC2TagCombinationException = typeof InvalidEC2TagCombinationExceptionSchema.infer

export const InvalidOnPremisesTagCombinationExceptionSchema = type('unknown')

export type InvalidOnPremisesTagCombinationException =
  typeof InvalidOnPremisesTagCombinationExceptionSchema.infer

export const TagSetListLimitExceededExceptionSchema = type('unknown')

export type TagSetListLimitExceededException = typeof TagSetListLimitExceededExceptionSchema.infer

export const InvalidInputExceptionSchema = type('unknown')

export type InvalidInputException = typeof InvalidInputExceptionSchema.infer

export const InvalidECSServiceExceptionSchema = type('unknown')

export type InvalidECSServiceException = typeof InvalidECSServiceExceptionSchema.infer

export const InvalidTargetGroupPairExceptionSchema = type('unknown')

export type InvalidTargetGroupPairException = typeof InvalidTargetGroupPairExceptionSchema.infer

export const ECSServiceMappingLimitExceededExceptionSchema = type('unknown')

export type ECSServiceMappingLimitExceededException =
  typeof ECSServiceMappingLimitExceededExceptionSchema.infer

export const DeleteApplicationInputSchema = type({
  applicationName: type(ApplicationNameSchema).and(
    type('unknown').describe(
      'The name of an CodeDeploy application associated with the IAM user or Amazon Web Services account.',
    ),
  ),
}).describe('Represents the input of a <code>DeleteApplication</code> operation.')

export type DeleteApplicationInput = typeof DeleteApplicationInputSchema.infer

export const DeleteDeploymentConfigInputSchema = type({
  deploymentConfigName: type(DeploymentConfigNameSchema).and(
    type('unknown').describe(
      'The name of a deployment configuration associated with the IAM user or Amazon Web Services account.',
    ),
  ),
}).describe('Represents the input of a <code>DeleteDeploymentConfig</code> operation.')

export type DeleteDeploymentConfigInput = typeof DeleteDeploymentConfigInputSchema.infer

export const DeploymentConfigInUseExceptionSchema = type('unknown')

export type DeploymentConfigInUseException = typeof DeploymentConfigInUseExceptionSchema.infer

export const InvalidOperationExceptionSchema = type('unknown')

export type InvalidOperationException = typeof InvalidOperationExceptionSchema.infer

export const DeleteDeploymentGroupOutputSchema = type({
  'hooksNotCleanedUp?': type(AutoScalingGroupListSchema).and(
    type('unknown').describe(
      'If the output contains no data, and the corresponding deployment group contained at least one Auto Scaling group, CodeDeploy successfully removed all corresponding Auto Scaling lifecycle event hooks from the Amazon EC2 instances in the Auto Scaling group. If the output contains data, CodeDeploy could not remove some Auto Scaling lifecycle event hooks from the Amazon EC2 instances in the Auto Scaling group.',
    ),
  ),
}).describe('Represents the output of a <code>DeleteDeploymentGroup</code> operation.')

export type DeleteDeploymentGroupOutput = typeof DeleteDeploymentGroupOutputSchema.infer

export const DeleteDeploymentGroupInputSchema = type({
  applicationName: type(ApplicationNameSchema).and(
    type('unknown').describe(
      'The name of an CodeDeploy application associated with the IAM user or Amazon Web Services account.',
    ),
  ),
  deploymentGroupName: type(DeploymentGroupNameSchema).and(
    type('unknown').describe('The name of a deployment group for the specified application.'),
  ),
}).describe('Represents the input of a <code>DeleteDeploymentGroup</code> operation.')

export type DeleteDeploymentGroupInput = typeof DeleteDeploymentGroupInputSchema.infer

export const DeleteGitHubAccountTokenOutputSchema = type({
  'tokenName?': type(GitHubAccountTokenNameSchema).and(
    type('unknown').describe('The name of the GitHub account connection that was deleted.'),
  ),
}).describe('Represents the output of a <code>DeleteGitHubAccountToken</code> operation.')

export type DeleteGitHubAccountTokenOutput = typeof DeleteGitHubAccountTokenOutputSchema.infer

export const DeleteGitHubAccountTokenInputSchema = type({
  'tokenName?': type(GitHubAccountTokenNameSchema).and(
    type('unknown').describe('The name of the GitHub account connection to delete.'),
  ),
}).describe('Represents the input of a <code>DeleteGitHubAccount</code> operation.')

export type DeleteGitHubAccountTokenInput = typeof DeleteGitHubAccountTokenInputSchema.infer

export const GitHubAccountTokenNameRequiredExceptionSchema = type('unknown')

export type GitHubAccountTokenNameRequiredException =
  typeof GitHubAccountTokenNameRequiredExceptionSchema.infer

export const GitHubAccountTokenDoesNotExistExceptionSchema = type('unknown')

export type GitHubAccountTokenDoesNotExistException =
  typeof GitHubAccountTokenDoesNotExistExceptionSchema.infer

export const InvalidGitHubAccountTokenNameExceptionSchema = type('unknown')

export type InvalidGitHubAccountTokenNameException =
  typeof InvalidGitHubAccountTokenNameExceptionSchema.infer

export const ResourceValidationExceptionSchema = type('unknown')

export type ResourceValidationException = typeof ResourceValidationExceptionSchema.infer

export const OperationNotSupportedExceptionSchema = type('unknown')

export type OperationNotSupportedException = typeof OperationNotSupportedExceptionSchema.infer

export const DeleteResourcesByExternalIdOutputSchema = type({})

export type DeleteResourcesByExternalIdOutput = typeof DeleteResourcesByExternalIdOutputSchema.infer

export const DeleteResourcesByExternalIdInputSchema = type({
  'externalId?': type(ExternalIdSchema).and(
    type('unknown').describe(
      'The unique ID of an external resource (for example, a CloudFormation stack ID) that is linked to one or more CodeDeploy resources.',
    ),
  ),
})

export type DeleteResourcesByExternalIdInput = typeof DeleteResourcesByExternalIdInputSchema.infer

export const DeregisterOnPremisesInstanceInputSchema = type({
  instanceName: type(InstanceNameSchema).and(
    type('unknown').describe('The name of the on-premises instance to deregister.'),
  ),
}).describe('Represents the input of a <code>DeregisterOnPremisesInstance</code> operation.')

export type DeregisterOnPremisesInstanceInput = typeof DeregisterOnPremisesInstanceInputSchema.infer

export const GetApplicationOutputSchema = type({
  'application?': type(ApplicationInfoSchema).and(
    type('unknown').describe('Information about the application.'),
  ),
}).describe('Represents the output of a <code>GetApplication</code> operation.')

export type GetApplicationOutput = typeof GetApplicationOutputSchema.infer

export const GetApplicationInputSchema = type({
  applicationName: type(ApplicationNameSchema).and(
    type('unknown').describe(
      'The name of an CodeDeploy application associated with the IAM user or Amazon Web Services account.',
    ),
  ),
}).describe('Represents the input of a <code>GetApplication</code> operation.')

export type GetApplicationInput = typeof GetApplicationInputSchema.infer

export const GetApplicationRevisionOutputSchema = type({
  'applicationName?': type(ApplicationNameSchema).and(
    type('unknown').describe('The name of the application that corresponds to the revision.'),
  ),
  'revision?': type(RevisionLocationSchema).and(
    type('unknown').describe(
      'Additional information about the revision, including type and location.',
    ),
  ),
  'revisionInfo?': type(GenericRevisionInfoSchema).and(
    type('unknown').describe('General information about the revision.'),
  ),
}).describe('Represents the output of a <code>GetApplicationRevision</code> operation.')

export type GetApplicationRevisionOutput = typeof GetApplicationRevisionOutputSchema.infer

export const GetApplicationRevisionInputSchema = type({
  applicationName: type(ApplicationNameSchema).and(
    type('unknown').describe('The name of the application that corresponds to the revision.'),
  ),
  revision: type(RevisionLocationSchema).and(
    type('unknown').describe(
      'Information about the application revision to get, including type and location.',
    ),
  ),
}).describe('Represents the input of a <code>GetApplicationRevision</code> operation.')

export type GetApplicationRevisionInput = typeof GetApplicationRevisionInputSchema.infer

export const GetDeploymentOutputSchema = type({
  'deploymentInfo?': type(DeploymentInfoSchema).and(
    type('unknown').describe('Information about the deployment.'),
  ),
}).describe('Represents the output of a <code>GetDeployment</code> operation.')

export type GetDeploymentOutput = typeof GetDeploymentOutputSchema.infer

export const GetDeploymentInputSchema = type({
  deploymentId: type(DeploymentIdSchema).and(
    type('unknown').describe(
      ' The unique ID of a deployment associated with the IAM user or Amazon Web Services account. ',
    ),
  ),
}).describe('Represents the input of a <code>GetDeployment</code> operation.')

export type GetDeploymentInput = typeof GetDeploymentInputSchema.infer

export const DeploymentConfigInfoSchema = type({
  'deploymentConfigId?': type(DeploymentConfigIdSchema).and(
    type('unknown').describe('The deployment configuration ID.'),
  ),
  'deploymentConfigName?': type(DeploymentConfigNameSchema).and(
    type('unknown').describe('The deployment configuration name.'),
  ),
  'minimumHealthyHosts?': type(MinimumHealthyHostsSchema).and(
    type('unknown').describe(
      'Information about the number or percentage of minimum healthy instance.',
    ),
  ),
  'createTime?': type(TimestampSchema).and(
    type('unknown').describe('The time at which the deployment configuration was created.'),
  ),
  'computePlatform?': type(ComputePlatformSchema).and(
    type('unknown').describe(
      'The destination platform type for the deployment (<code>Lambda</code>, <code>Server</code>, or <code>ECS</code>).',
    ),
  ),
  'trafficRoutingConfig?': type(TrafficRoutingConfigSchema).and(
    type('unknown').describe(
      'The configuration that specifies how the deployment traffic is routed. Used for deployments with a Lambda or Amazon ECS compute platform only.',
    ),
  ),
}).describe('Information about a deployment configuration.')

export type DeploymentConfigInfo = typeof DeploymentConfigInfoSchema.infer

export const GetDeploymentConfigOutputSchema = type({
  'deploymentConfigInfo?': type(DeploymentConfigInfoSchema).and(
    type('unknown').describe('Information about the deployment configuration.'),
  ),
}).describe('Represents the output of a <code>GetDeploymentConfig</code> operation.')

export type GetDeploymentConfigOutput = typeof GetDeploymentConfigOutputSchema.infer

export const GetDeploymentConfigInputSchema = type({
  deploymentConfigName: type(DeploymentConfigNameSchema).and(
    type('unknown').describe(
      'The name of a deployment configuration associated with the IAM user or Amazon Web Services account.',
    ),
  ),
}).describe('Represents the input of a <code>GetDeploymentConfig</code> operation.')

export type GetDeploymentConfigInput = typeof GetDeploymentConfigInputSchema.infer

export const GetDeploymentGroupOutputSchema = type({
  'deploymentGroupInfo?': type(DeploymentGroupInfoSchema).and(
    type('unknown').describe('Information about the deployment group.'),
  ),
}).describe('Represents the output of a <code>GetDeploymentGroup</code> operation.')

export type GetDeploymentGroupOutput = typeof GetDeploymentGroupOutputSchema.infer

export const GetDeploymentGroupInputSchema = type({
  applicationName: type(ApplicationNameSchema).and(
    type('unknown').describe(
      'The name of an CodeDeploy application associated with the IAM user or Amazon Web Services account.',
    ),
  ),
  deploymentGroupName: type(DeploymentGroupNameSchema).and(
    type('unknown').describe('The name of a deployment group for the specified application.'),
  ),
}).describe('Represents the input of a <code>GetDeploymentGroup</code> operation.')

export type GetDeploymentGroupInput = typeof GetDeploymentGroupInputSchema.infer

export const GetDeploymentInstanceOutputSchema = type({
  'instanceSummary?': type(InstanceSummarySchema).and(
    type('unknown').describe(' Information about the instance. '),
  ),
}).describe(' Represents the output of a <code>GetDeploymentInstance</code> operation. ')

export type GetDeploymentInstanceOutput = typeof GetDeploymentInstanceOutputSchema.infer

export const GetDeploymentInstanceInputSchema = type({
  deploymentId: type(DeploymentIdSchema).and(
    type('unknown').describe(' The unique ID of a deployment. '),
  ),
  instanceId: type(InstanceIdSchema).and(
    type('unknown').describe(' The unique ID of an instance in the deployment group. '),
  ),
}).describe(' Represents the input of a <code>GetDeploymentInstance</code> operation. ')

export type GetDeploymentInstanceInput = typeof GetDeploymentInstanceInputSchema.infer

export const GetDeploymentTargetOutputSchema = type({
  'deploymentTarget?': type(DeploymentTargetSchema).and(
    type('unknown').describe(
      " A deployment target that contains information about a deployment such as its status, lifecycle events, and when it was last updated. It also contains metadata about the deployment target. The deployment target metadata depends on the deployment target's type (<code>instanceTarget</code>, <code>lambdaTarget</code>, or <code>ecsTarget</code>). ",
    ),
  ),
})

export type GetDeploymentTargetOutput = typeof GetDeploymentTargetOutputSchema.infer

export const GetDeploymentTargetInputSchema = type({
  'deploymentId?': type(DeploymentIdSchema).and(
    type('unknown').describe(' The unique ID of a deployment. '),
  ),
  'targetId?': type(TargetIdSchema).and(
    type('unknown').describe(' The unique ID of a deployment target. '),
  ),
})

export type GetDeploymentTargetInput = typeof GetDeploymentTargetInputSchema.infer

export const GetOnPremisesInstanceOutputSchema = type({
  'instanceInfo?': type(InstanceInfoSchema).and(
    type('unknown').describe(' Information about the on-premises instance. '),
  ),
}).describe(' Represents the output of a <code>GetOnPremisesInstance</code> operation. ')

export type GetOnPremisesInstanceOutput = typeof GetOnPremisesInstanceOutputSchema.infer

export const GetOnPremisesInstanceInputSchema = type({
  instanceName: type(InstanceNameSchema).and(
    type('unknown').describe(
      ' The name of the on-premises instance about which to get information. ',
    ),
  ),
}).describe(' Represents the input of a <code>GetOnPremisesInstance</code> operation. ')

export type GetOnPremisesInstanceInput = typeof GetOnPremisesInstanceInputSchema.infer

export const NextTokenSchema = type('string')

export type NextToken = typeof NextTokenSchema.infer

export const ListApplicationRevisionsOutputSchema = type({
  'revisions?': type(RevisionLocationListSchema).and(
    type('unknown').describe('A list of locations that contain the matching revisions.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If a large amount of information is returned, an identifier is also returned. It can be used in a subsequent list application revisions call to return the next set of application revisions in the list.',
    ),
  ),
}).describe('Represents the output of a <code>ListApplicationRevisions</code> operation.')

export type ListApplicationRevisionsOutput = typeof ListApplicationRevisionsOutputSchema.infer

export const ApplicationRevisionSortBySchema = type(
  "'registerTime' | 'firstUsedTime' | 'lastUsedTime'",
)

export type ApplicationRevisionSortBy = typeof ApplicationRevisionSortBySchema.infer

export const SortOrderSchema = type("'ascending' | 'descending'")

export type SortOrder = typeof SortOrderSchema.infer

export const ListStateFilterActionSchema = type("'include' | 'exclude' | 'ignore'")

export type ListStateFilterAction = typeof ListStateFilterActionSchema.infer

export const ListApplicationRevisionsInputSchema = type({
  applicationName: type(ApplicationNameSchema).and(
    type('unknown').describe(
      ' The name of an CodeDeploy application associated with the IAM user or Amazon Web Services account. ',
    ),
  ),
  'sortBy?': type(ApplicationRevisionSortBySchema).and(
    type('unknown').describe(
      '<p>The column name to use to sort the list results:</p> <ul> <li> <p> <code>registerTime</code>: Sort by the time the revisions were registered with CodeDeploy.</p> </li> <li> <p> <code>firstUsedTime</code>: Sort by the time the revisions were first used in a deployment.</p> </li> <li> <p> <code>lastUsedTime</code>: Sort by the time the revisions were last used in a deployment.</p> </li> </ul> <p> If not specified or set to null, the results are returned in an arbitrary order. </p>',
    ),
  ),
  'sortOrder?': type(SortOrderSchema).and(
    type('unknown').describe(
      '<p> The order in which to sort the list results: </p> <ul> <li> <p> <code>ascending</code>: ascending order.</p> </li> <li> <p> <code>descending</code>: descending order.</p> </li> </ul> <p>If not specified, the results are sorted in ascending order.</p> <p>If set to null, the results are sorted in an arbitrary order.</p>',
    ),
  ),
  's3Bucket?': type(S3BucketSchema).and(
    type('unknown').describe(
      "<p> An Amazon S3 bucket name to limit the search for revisions. </p> <p> If set to null, all of the user's buckets are searched. </p>",
    ),
  ),
  's3KeyPrefix?': type(S3KeySchema).and(
    type('unknown').describe(
      ' A key prefix for the set of Amazon S3 objects to limit the search for revisions. ',
    ),
  ),
  'deployed?': type(ListStateFilterActionSchema).and(
    type('unknown').describe(
      '<p> Whether to list revisions based on whether the revision is the target revision of a deployment group: </p> <ul> <li> <p> <code>include</code>: List revisions that are target revisions of a deployment group.</p> </li> <li> <p> <code>exclude</code>: Do not list revisions that are target revisions of a deployment group.</p> </li> <li> <p> <code>ignore</code>: List all revisions.</p> </li> </ul>',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An identifier returned from the previous <code>ListApplicationRevisions</code> call. It can be used to return the next set of applications in the list.',
    ),
  ),
}).describe(' Represents the input of a <code>ListApplicationRevisions</code> operation. ')

export type ListApplicationRevisionsInput = typeof ListApplicationRevisionsInputSchema.infer

export const InvalidSortByExceptionSchema = type('unknown')

export type InvalidSortByException = typeof InvalidSortByExceptionSchema.infer

export const InvalidSortOrderExceptionSchema = type('unknown')

export type InvalidSortOrderException = typeof InvalidSortOrderExceptionSchema.infer

export const InvalidBucketNameFilterExceptionSchema = type('unknown')

export type InvalidBucketNameFilterException = typeof InvalidBucketNameFilterExceptionSchema.infer

export const InvalidKeyPrefixFilterExceptionSchema = type('unknown')

export type InvalidKeyPrefixFilterException = typeof InvalidKeyPrefixFilterExceptionSchema.infer

export const BucketNameFilterRequiredExceptionSchema = type('unknown')

export type BucketNameFilterRequiredException = typeof BucketNameFilterRequiredExceptionSchema.infer

export const InvalidDeployedStateFilterExceptionSchema = type('unknown')

export type InvalidDeployedStateFilterException =
  typeof InvalidDeployedStateFilterExceptionSchema.infer

export const InvalidNextTokenExceptionSchema = type('unknown')

export type InvalidNextTokenException = typeof InvalidNextTokenExceptionSchema.infer

export const ListApplicationsOutputSchema = type({
  'applications?': type(ApplicationsListSchema).and(
    type('unknown').describe('A list of application names.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If a large amount of information is returned, an identifier is also returned. It can be used in a subsequent list applications call to return the next set of applications in the list.',
    ),
  ),
}).describe('Represents the output of a ListApplications operation.')

export type ListApplicationsOutput = typeof ListApplicationsOutputSchema.infer

export const ListApplicationsInputSchema = type({
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An identifier returned from the previous list applications call. It can be used to return the next set of applications in the list.',
    ),
  ),
}).describe('Represents the input of a <code>ListApplications</code> operation.')

export type ListApplicationsInput = typeof ListApplicationsInputSchema.infer

export const DeploymentConfigsListSchema = type(DeploymentConfigNameSchema).array()

export type DeploymentConfigsList = typeof DeploymentConfigsListSchema.infer

export const ListDeploymentConfigsOutputSchema = type({
  'deploymentConfigsList?': type(DeploymentConfigsListSchema).and(
    type('unknown').describe(
      'A list of deployment configurations, including built-in configurations such as <code>CodeDeployDefault.OneAtATime</code>.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If a large amount of information is returned, an identifier is also returned. It can be used in a subsequent list deployment configurations call to return the next set of deployment configurations in the list.',
    ),
  ),
}).describe('Represents the output of a <code>ListDeploymentConfigs</code> operation.')

export type ListDeploymentConfigsOutput = typeof ListDeploymentConfigsOutputSchema.infer

export const ListDeploymentConfigsInputSchema = type({
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An identifier returned from the previous <code>ListDeploymentConfigs</code> call. It can be used to return the next set of deployment configurations in the list. ',
    ),
  ),
}).describe('Represents the input of a <code>ListDeploymentConfigs</code> operation.')

export type ListDeploymentConfigsInput = typeof ListDeploymentConfigsInputSchema.infer

export const ListDeploymentGroupsOutputSchema = type({
  'applicationName?': type(ApplicationNameSchema).and(
    type('unknown').describe('The application name.'),
  ),
  'deploymentGroups?': type(DeploymentGroupsListSchema).and(
    type('unknown').describe('A list of deployment group names.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If a large amount of information is returned, an identifier is also returned. It can be used in a subsequent list deployment groups call to return the next set of deployment groups in the list.',
    ),
  ),
}).describe('Represents the output of a <code>ListDeploymentGroups</code> operation.')

export type ListDeploymentGroupsOutput = typeof ListDeploymentGroupsOutputSchema.infer

export const ListDeploymentGroupsInputSchema = type({
  applicationName: type(ApplicationNameSchema).and(
    type('unknown').describe(
      'The name of an CodeDeploy application associated with the IAM user or Amazon Web Services account.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An identifier returned from the previous list deployment groups call. It can be used to return the next set of deployment groups in the list.',
    ),
  ),
}).describe('Represents the input of a <code>ListDeploymentGroups</code> operation.')

export type ListDeploymentGroupsInput = typeof ListDeploymentGroupsInputSchema.infer

export const ListDeploymentInstancesOutputSchema = type({
  'instancesList?': type(InstancesListSchema).and(
    type('unknown').describe('A list of instance IDs.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If a large amount of information is returned, an identifier is also returned. It can be used in a subsequent list deployment instances call to return the next set of deployment instances in the list.',
    ),
  ),
}).describe('Represents the output of a <code>ListDeploymentInstances</code> operation.')

export type ListDeploymentInstancesOutput = typeof ListDeploymentInstancesOutputSchema.infer

export const InstanceStatusListSchema = type(InstanceStatusSchema).array()

export type InstanceStatusList = typeof InstanceStatusListSchema.infer

export const InstanceTypeListSchema = type(InstanceTypeSchema).array()

export type InstanceTypeList = typeof InstanceTypeListSchema.infer

export const ListDeploymentInstancesInputSchema = type({
  deploymentId: type(DeploymentIdSchema).and(
    type('unknown').describe(' The unique ID of a deployment. '),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An identifier returned from the previous list deployment instances call. It can be used to return the next set of deployment instances in the list.',
    ),
  ),
  'instanceStatusFilter?': type(InstanceStatusListSchema).and(
    type('unknown').describe(
      '<p>A subset of instances to list by status:</p> <ul> <li> <p> <code>Pending</code>: Include those instances with pending deployments.</p> </li> <li> <p> <code>InProgress</code>: Include those instances where deployments are still in progress.</p> </li> <li> <p> <code>Succeeded</code>: Include those instances with successful deployments.</p> </li> <li> <p> <code>Failed</code>: Include those instances with failed deployments.</p> </li> <li> <p> <code>Skipped</code>: Include those instances with skipped deployments.</p> </li> <li> <p> <code>Unknown</code>: Include those instances with deployments in an unknown state.</p> </li> </ul>',
    ),
  ),
  'instanceTypeFilter?': type(InstanceTypeListSchema).and(
    type('unknown').describe(
      'The set of instances in a blue/green deployment, either those in the original environment ("BLUE") or those in the replacement environment ("GREEN"), for which you want to view instance information.',
    ),
  ),
}).describe(' Represents the input of a <code>ListDeploymentInstances</code> operation. ')

export type ListDeploymentInstancesInput = typeof ListDeploymentInstancesInputSchema.infer

export const InvalidInstanceStatusExceptionSchema = type('unknown')

export type InvalidInstanceStatusException = typeof InvalidInstanceStatusExceptionSchema.infer

export const InvalidInstanceTypeExceptionSchema = type('unknown')

export type InvalidInstanceTypeException = typeof InvalidInstanceTypeExceptionSchema.infer

export const InvalidDeploymentInstanceTypeExceptionSchema = type('unknown')

export type InvalidDeploymentInstanceTypeException =
  typeof InvalidDeploymentInstanceTypeExceptionSchema.infer

export const InvalidTargetFilterNameExceptionSchema = type('unknown')

export type InvalidTargetFilterNameException = typeof InvalidTargetFilterNameExceptionSchema.infer

export const ListDeploymentTargetsOutputSchema = type({
  'targetIds?': type(TargetIdListSchema).and(
    type('unknown').describe(' The unique IDs of deployment targets. '),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      ' If a large amount of information is returned, a token identifier is also returned. It can be used in a subsequent <code>ListDeploymentTargets</code> call to return the next set of deployment targets in the list. ',
    ),
  ),
})

export type ListDeploymentTargetsOutput = typeof ListDeploymentTargetsOutputSchema.infer

export const FilterValueSchema = type('string')

export type FilterValue = typeof FilterValueSchema.infer

export const FilterValueListSchema = type(FilterValueSchema).array()

export type FilterValueList = typeof FilterValueListSchema.infer

export const TargetFiltersSchema = type({ '[string]': FilterValueListSchema })

export type TargetFilters = typeof TargetFiltersSchema.infer

export const ListDeploymentTargetsInputSchema = type({
  'deploymentId?': type(DeploymentIdSchema).and(
    type('unknown').describe(' The unique ID of a deployment. '),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      ' A token identifier returned from the previous <code>ListDeploymentTargets</code> call. It can be used to return the next set of deployment targets in the list. ',
    ),
  ),
  'targetFilters?': type(TargetFiltersSchema).and(
    type('unknown').describe(
      '<p> A key used to filter the returned targets. The two valid values are:</p> <ul> <li> <p> <code>TargetStatus</code> - A <code>TargetStatus</code> filter string can be <code>Failed</code>, <code>InProgress</code>, <code>Pending</code>, <code>Ready</code>, <code>Skipped</code>, <code>Succeeded</code>, or <code>Unknown</code>. </p> </li> <li> <p> <code>ServerInstanceLabel</code> - A <code>ServerInstanceLabel</code> filter string can be <code>Blue</code> or <code>Green</code>. </p> </li> </ul>',
    ),
  ),
})

export type ListDeploymentTargetsInput = typeof ListDeploymentTargetsInputSchema.infer

export const ListDeploymentsOutputSchema = type({
  'deployments?': type(DeploymentsListSchema).and(
    type('unknown').describe('A list of deployment IDs.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If a large amount of information is returned, an identifier is also returned. It can be used in a subsequent list deployments call to return the next set of deployments in the list.',
    ),
  ),
}).describe('Represents the output of a <code>ListDeployments</code> operation.')

export type ListDeploymentsOutput = typeof ListDeploymentsOutputSchema.infer

export const DeploymentStatusListSchema = type(DeploymentStatusSchema).array()

export type DeploymentStatusList = typeof DeploymentStatusListSchema.infer

export const TimeRangeSchema = type({
  'start?': type(TimestampSchema).and(
    type('unknown').describe(
      '<p>The start time of the time range.</p> <note> <p>Specify null to leave the start time open-ended.</p> </note>',
    ),
  ),
  'end?': type(TimestampSchema).and(
    type('unknown').describe(
      '<p>The end time of the time range.</p> <note> <p>Specify null to leave the end time open-ended.</p> </note>',
    ),
  ),
}).describe('Information about a time range.')

export type TimeRange = typeof TimeRangeSchema.infer

export const ListDeploymentsInputSchema = type({
  'applicationName?': type(ApplicationNameSchema).and(
    type('unknown').describe(
      '<p>The name of an CodeDeploy application associated with the IAM user or Amazon Web Services account.</p> <note> <p>If <code>applicationName</code> is specified, then <code>deploymentGroupName</code> must be specified. If it is not specified, then <code>deploymentGroupName</code> must not be specified. </p> </note>',
    ),
  ),
  'deploymentGroupName?': type(DeploymentGroupNameSchema).and(
    type('unknown').describe(
      '<p>The name of a deployment group for the specified application.</p> <note> <p>If <code>deploymentGroupName</code> is specified, then <code>applicationName</code> must be specified. If it is not specified, then <code>applicationName</code> must not be specified. </p> </note>',
    ),
  ),
  'externalId?': type(ExternalIdSchema).and(
    type('unknown').describe(
      'The unique ID of an external resource for returning deployments linked to the external resource.',
    ),
  ),
  'includeOnlyStatuses?': type(DeploymentStatusListSchema).and(
    type('unknown').describe(
      '<p>A subset of deployments to list by status:</p> <ul> <li> <p> <code>Created</code>: Include created deployments in the resulting list.</p> </li> <li> <p> <code>Queued</code>: Include queued deployments in the resulting list.</p> </li> <li> <p> <code>In Progress</code>: Include in-progress deployments in the resulting list.</p> </li> <li> <p> <code>Succeeded</code>: Include successful deployments in the resulting list.</p> </li> <li> <p> <code>Failed</code>: Include failed deployments in the resulting list.</p> </li> <li> <p> <code>Stopped</code>: Include stopped deployments in the resulting list.</p> </li> </ul>',
    ),
  ),
  'createTimeRange?': type(TimeRangeSchema).and(
    type('unknown').describe(
      'A time range (start and end) for returning a subset of the list of deployments.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An identifier returned from the previous list deployments call. It can be used to return the next set of deployments in the list.',
    ),
  ),
}).describe('Represents the input of a <code>ListDeployments</code> operation.')

export type ListDeploymentsInput = typeof ListDeploymentsInputSchema.infer

export const InvalidTimeRangeExceptionSchema = type('unknown')

export type InvalidTimeRangeException = typeof InvalidTimeRangeExceptionSchema.infer

export const InvalidExternalIdExceptionSchema = type('unknown')

export type InvalidExternalIdException = typeof InvalidExternalIdExceptionSchema.infer

export const GitHubAccountTokenNameListSchema = type(GitHubAccountTokenNameSchema).array()

export type GitHubAccountTokenNameList = typeof GitHubAccountTokenNameListSchema.infer

export const ListGitHubAccountTokenNamesOutputSchema = type({
  'tokenNameList?': type(GitHubAccountTokenNameListSchema).and(
    type('unknown').describe('A list of names of connections to GitHub accounts.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If a large amount of information is returned, an identifier is also returned. It can be used in a subsequent <code>ListGitHubAccountTokenNames</code> call to return the next set of names in the list. ',
    ),
  ),
}).describe('Represents the output of a <code>ListGitHubAccountTokenNames</code> operation.')

export type ListGitHubAccountTokenNamesOutput = typeof ListGitHubAccountTokenNamesOutputSchema.infer

export const ListGitHubAccountTokenNamesInputSchema = type({
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An identifier returned from the previous <code>ListGitHubAccountTokenNames</code> call. It can be used to return the next set of names in the list. ',
    ),
  ),
}).describe('Represents the input of a <code>ListGitHubAccountTokenNames</code> operation.')

export type ListGitHubAccountTokenNamesInput = typeof ListGitHubAccountTokenNamesInputSchema.infer

export const ListOnPremisesInstancesOutputSchema = type({
  'instanceNames?': type(InstanceNameListSchema).and(
    type('unknown').describe('The list of matching on-premises instance names.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If a large amount of information is returned, an identifier is also returned. It can be used in a subsequent list on-premises instances call to return the next set of on-premises instances in the list.',
    ),
  ),
}).describe('Represents the output of the list on-premises instances operation.')

export type ListOnPremisesInstancesOutput = typeof ListOnPremisesInstancesOutputSchema.infer

export const RegistrationStatusSchema = type("'Registered' | 'Deregistered'")

export type RegistrationStatus = typeof RegistrationStatusSchema.infer

export const ListOnPremisesInstancesInputSchema = type({
  'registrationStatus?': type(RegistrationStatusSchema).and(
    type('unknown').describe(
      '<p>The registration status of the on-premises instances:</p> <ul> <li> <p> <code>Deregistered</code>: Include deregistered on-premises instances in the resulting list.</p> </li> <li> <p> <code>Registered</code>: Include registered on-premises instances in the resulting list.</p> </li> </ul>',
    ),
  ),
  'tagFilters?': type(TagFilterListSchema).and(
    type('unknown').describe(
      'The on-premises instance tags that are used to restrict the on-premises instance names returned.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An identifier returned from the previous list on-premises instances call. It can be used to return the next set of on-premises instances in the list.',
    ),
  ),
}).describe('Represents the input of a <code>ListOnPremisesInstances</code> operation.')

export type ListOnPremisesInstancesInput = typeof ListOnPremisesInstancesInputSchema.infer

export const InvalidRegistrationStatusExceptionSchema = type('unknown')

export type InvalidRegistrationStatusException =
  typeof InvalidRegistrationStatusExceptionSchema.infer

export const InvalidTagFilterExceptionSchema = type('unknown')

export type InvalidTagFilterException = typeof InvalidTagFilterExceptionSchema.infer

export const ListTagsForResourceOutputSchema = type({
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      ' A list of tags returned by <code>ListTagsForResource</code>. The tags are associated with the resource identified by the input <code>ResourceArn</code> parameter. ',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If a large amount of information is returned, an identifier is also returned. It can be used in a subsequent list application revisions call to return the next set of application revisions in the list.',
    ),
  ),
})

export type ListTagsForResourceOutput = typeof ListTagsForResourceOutputSchema.infer

export const ArnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters'))

export type Arn = typeof ArnSchema.infer

export const ListTagsForResourceInputSchema = type({
  ResourceArn: type(ArnSchema).and(
    type('unknown').describe(
      ' The ARN of a CodeDeploy resource. <code>ListTagsForResource</code> returns all the tags associated with the resource that is identified by the <code>ResourceArn</code>. ',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An identifier returned from the previous <code>ListTagsForResource</code> call. It can be used to return the next set of applications in the list.',
    ),
  ),
})

export type ListTagsForResourceInput = typeof ListTagsForResourceInputSchema.infer

export const ArnNotSupportedExceptionSchema = type('unknown')

export type ArnNotSupportedException = typeof ArnNotSupportedExceptionSchema.infer

export const InvalidArnExceptionSchema = type('unknown')

export type InvalidArnException = typeof InvalidArnExceptionSchema.infer

export const ResourceArnRequiredExceptionSchema = type('unknown')

export type ResourceArnRequiredException = typeof ResourceArnRequiredExceptionSchema.infer

export const LifecycleEventHookExecutionIdSchema = type('string')

export type LifecycleEventHookExecutionId = typeof LifecycleEventHookExecutionIdSchema.infer

export const PutLifecycleEventHookExecutionStatusOutputSchema = type({
  'lifecycleEventHookExecutionId?': type(LifecycleEventHookExecutionIdSchema).and(
    type('unknown').describe(
      "The execution ID of the lifecycle event hook. A hook is specified in the <code>hooks</code> section of the deployment's AppSpec file.",
    ),
  ),
})

export type PutLifecycleEventHookExecutionStatusOutput =
  typeof PutLifecycleEventHookExecutionStatusOutputSchema.infer

export const PutLifecycleEventHookExecutionStatusInputSchema = type({
  'deploymentId?': type(DeploymentIdSchema).and(
    type('unknown').describe(
      ' The unique ID of a deployment. Pass this ID to a Lambda function that validates a deployment lifecycle event. ',
    ),
  ),
  'lifecycleEventHookExecutionId?': type(LifecycleEventHookExecutionIdSchema).and(
    type('unknown').describe(
      " The execution ID of a deployment's lifecycle hook. A deployment lifecycle hook is specified in the <code>hooks</code> section of the AppSpec file. ",
    ),
  ),
  'status?': type(LifecycleEventStatusSchema).and(
    type('unknown').describe(
      'The result of a Lambda function that validates a deployment lifecycle event. The values listed in <b>Valid Values</b> are valid for lifecycle statuses in general; however, only <code>Succeeded</code> and <code>Failed</code> can be passed successfully in your API call.',
    ),
  ),
})

export type PutLifecycleEventHookExecutionStatusInput =
  typeof PutLifecycleEventHookExecutionStatusInputSchema.infer

export const InvalidLifecycleEventHookExecutionStatusExceptionSchema = type('unknown')

export type InvalidLifecycleEventHookExecutionStatusException =
  typeof InvalidLifecycleEventHookExecutionStatusExceptionSchema.infer

export const InvalidLifecycleEventHookExecutionIdExceptionSchema = type('unknown')

export type InvalidLifecycleEventHookExecutionIdException =
  typeof InvalidLifecycleEventHookExecutionIdExceptionSchema.infer

export const LifecycleEventAlreadyCompletedExceptionSchema = type('unknown')

export type LifecycleEventAlreadyCompletedException =
  typeof LifecycleEventAlreadyCompletedExceptionSchema.infer

export const RegisterApplicationRevisionInputSchema = type({
  applicationName: type(ApplicationNameSchema).and(
    type('unknown').describe(
      'The name of an CodeDeploy application associated with the IAM user or Amazon Web Services account.',
    ),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('A comment about the revision.'),
  ),
  revision: type(RevisionLocationSchema).and(
    type('unknown').describe(
      'Information about the application revision to register, including type and location.',
    ),
  ),
}).describe('Represents the input of a RegisterApplicationRevision operation.')

export type RegisterApplicationRevisionInput = typeof RegisterApplicationRevisionInputSchema.infer

export const RegisterOnPremisesInstanceInputSchema = type({
  instanceName: type(InstanceNameSchema).and(
    type('unknown').describe('The name of the on-premises instance to register.'),
  ),
  'iamSessionArn?': type(IamSessionArnSchema).and(
    type('unknown').describe(
      'The ARN of the IAM session to associate with the on-premises instance.',
    ),
  ),
  'iamUserArn?': type(IamUserArnSchema).and(
    type('unknown').describe('The ARN of the IAM user to associate with the on-premises instance.'),
  ),
}).describe('Represents the input of the register on-premises instance operation.')

export type RegisterOnPremisesInstanceInput = typeof RegisterOnPremisesInstanceInputSchema.infer

export const InstanceNameAlreadyRegisteredExceptionSchema = type('unknown')

export type InstanceNameAlreadyRegisteredException =
  typeof InstanceNameAlreadyRegisteredExceptionSchema.infer

export const IamArnRequiredExceptionSchema = type('unknown')

export type IamArnRequiredException = typeof IamArnRequiredExceptionSchema.infer

export const IamSessionArnAlreadyRegisteredExceptionSchema = type('unknown')

export type IamSessionArnAlreadyRegisteredException =
  typeof IamSessionArnAlreadyRegisteredExceptionSchema.infer

export const IamUserArnAlreadyRegisteredExceptionSchema = type('unknown')

export type IamUserArnAlreadyRegisteredException =
  typeof IamUserArnAlreadyRegisteredExceptionSchema.infer

export const IamUserArnRequiredExceptionSchema = type('unknown')

export type IamUserArnRequiredException = typeof IamUserArnRequiredExceptionSchema.infer

export const InvalidIamSessionArnExceptionSchema = type('unknown')

export type InvalidIamSessionArnException = typeof InvalidIamSessionArnExceptionSchema.infer

export const InvalidIamUserArnExceptionSchema = type('unknown')

export type InvalidIamUserArnException = typeof InvalidIamUserArnExceptionSchema.infer

export const MultipleIamArnsProvidedExceptionSchema = type('unknown')

export type MultipleIamArnsProvidedException = typeof MultipleIamArnsProvidedExceptionSchema.infer

export const RemoveTagsFromOnPremisesInstancesInputSchema = type({
  tags: type(TagListSchema).and(
    type('unknown').describe('The tag key-value pairs to remove from the on-premises instances.'),
  ),
  instanceNames: type(InstanceNameListSchema).and(
    type('unknown').describe('The names of the on-premises instances from which to remove tags.'),
  ),
}).describe('Represents the input of a <code>RemoveTagsFromOnPremisesInstances</code> operation.')

export type RemoveTagsFromOnPremisesInstancesInput =
  typeof RemoveTagsFromOnPremisesInstancesInputSchema.infer

export const SkipWaitTimeForInstanceTerminationInputSchema = type({
  'deploymentId?': type(DeploymentIdSchema).and(
    type('unknown').describe(
      ' The unique ID of a blue/green deployment for which you want to skip the instance termination wait time. ',
    ),
  ),
})

export type SkipWaitTimeForInstanceTerminationInput =
  typeof SkipWaitTimeForInstanceTerminationInputSchema.infer

export const StopStatusSchema = type("'Pending' | 'Succeeded'")

export type StopStatus = typeof StopStatusSchema.infer

export const MessageSchema = type('string')

export type Message = typeof MessageSchema.infer

export const StopDeploymentOutputSchema = type({
  'status?': type(StopStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the stop deployment operation:</p> <ul> <li> <p>Pending: The stop operation is pending.</p> </li> <li> <p>Succeeded: The stop operation was successful.</p> </li> </ul>',
    ),
  ),
  'statusMessage?': type(MessageSchema).and(
    type('unknown').describe('An accompanying status message.'),
  ),
}).describe(' Represents the output of a <code>StopDeployment</code> operation. ')

export type StopDeploymentOutput = typeof StopDeploymentOutputSchema.infer

export const NullableBooleanSchema = type('boolean')

export type NullableBoolean = typeof NullableBooleanSchema.infer

export const StopDeploymentInputSchema = type({
  deploymentId: type(DeploymentIdSchema).and(
    type('unknown').describe(' The unique ID of a deployment. '),
  ),
  'autoRollbackEnabled?': type(NullableBooleanSchema).and(
    type('unknown').describe(
      ' Indicates, when a deployment is stopped, whether instances that have been updated should be rolled back to the previous version of the application revision. ',
    ),
  ),
}).describe(' Represents the input of a <code>StopDeployment</code> operation. ')

export type StopDeploymentInput = typeof StopDeploymentInputSchema.infer

export const TagResourceOutputSchema = type({})

export type TagResourceOutput = typeof TagResourceOutputSchema.infer

export const TagResourceInputSchema = type({
  ResourceArn: type(ArnSchema).and(
    type('unknown').describe(
      ' The ARN of a resource, such as a CodeDeploy application or deployment group. ',
    ),
  ),
  Tags: type(TagListSchema).and(
    type('unknown').describe(
      ' A list of tags that <code>TagResource</code> associates with a resource. The resource is identified by the <code>ResourceArn</code> input parameter. ',
    ),
  ),
})

export type TagResourceInput = typeof TagResourceInputSchema.infer

export const UntagResourceOutputSchema = type({})

export type UntagResourceOutput = typeof UntagResourceOutputSchema.infer

export const TagKeyListSchema = type(KeySchema).array()

export type TagKeyList = typeof TagKeyListSchema.infer

export const UntagResourceInputSchema = type({
  ResourceArn: type(ArnSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Name (ARN) that specifies from which resource to disassociate the tags with the keys in the <code>TagKeys</code> input parameter. ',
    ),
  ),
  TagKeys: type(TagKeyListSchema).and(
    type('unknown').describe(
      ' A list of keys of <code>Tag</code> objects. The <code>Tag</code> objects identified by the keys are disassociated from the resource specified by the <code>ResourceArn</code> input parameter. ',
    ),
  ),
})

export type UntagResourceInput = typeof UntagResourceInputSchema.infer

export const UpdateApplicationInputSchema = type({
  'applicationName?': type(ApplicationNameSchema).and(
    type('unknown').describe('The current name of the application you want to change.'),
  ),
  'newApplicationName?': type(ApplicationNameSchema).and(
    type('unknown').describe('The new name to give the application.'),
  ),
}).describe('Represents the input of an <code>UpdateApplication</code> operation.')

export type UpdateApplicationInput = typeof UpdateApplicationInputSchema.infer

export const UpdateDeploymentGroupOutputSchema = type({
  'hooksNotCleanedUp?': type(AutoScalingGroupListSchema).and(
    type('unknown').describe(
      'If the output contains no data, and the corresponding deployment group contained at least one Auto Scaling group, CodeDeploy successfully removed all corresponding Auto Scaling lifecycle event hooks from the Amazon Web Services account. If the output contains data, CodeDeploy could not remove some Auto Scaling lifecycle event hooks from the Amazon Web Services account.',
    ),
  ),
}).describe('Represents the output of an <code>UpdateDeploymentGroup</code> operation.')

export type UpdateDeploymentGroupOutput = typeof UpdateDeploymentGroupOutputSchema.infer

export const UpdateDeploymentGroupInputSchema = type({
  applicationName: type(ApplicationNameSchema).and(
    type('unknown').describe(
      'The application name that corresponds to the deployment group to update.',
    ),
  ),
  currentDeploymentGroupName: type(DeploymentGroupNameSchema).and(
    type('unknown').describe('The current name of the deployment group.'),
  ),
  'newDeploymentGroupName?': type(DeploymentGroupNameSchema).and(
    type('unknown').describe('The new name of the deployment group, if you want to change it.'),
  ),
  'deploymentConfigName?': type(DeploymentConfigNameSchema).and(
    type('unknown').describe(
      'The replacement deployment configuration name to use, if you want to change it.',
    ),
  ),
  'ec2TagFilters?': type(EC2TagFilterListSchema).and(
    type('unknown').describe(
      'The replacement set of Amazon EC2 tags on which to filter, if you want to change them. To keep the existing tags, enter their names. To remove tags, do not enter any tag names.',
    ),
  ),
  'onPremisesInstanceTagFilters?': type(TagFilterListSchema).and(
    type('unknown').describe(
      'The replacement set of on-premises instance tags on which to filter, if you want to change them. To keep the existing tags, enter their names. To remove tags, do not enter any tag names.',
    ),
  ),
  'autoScalingGroups?': type(AutoScalingGroupNameListSchema).and(
    type('unknown').describe(
      '<p>The replacement list of Auto Scaling groups to be included in the deployment group, if you want to change them.</p> <ul> <li> <p>To keep the Auto Scaling groups, enter their names or do not specify this parameter. </p> </li> <li> <p>To remove Auto Scaling groups, specify a non-null empty list of Auto Scaling group names to detach all CodeDeploy-managed Auto Scaling lifecycle hooks. For examples, see <a href="https://docs.aws.amazon.com/https:/docs.aws.amazon.com/codedeploy/latest/userguide/troubleshooting-auto-scaling.html#troubleshooting-auto-scaling-heartbeat">Amazon EC2 instances in an Amazon EC2 Auto Scaling group fail to launch and receive the error "Heartbeat Timeout"</a> in the <i>CodeDeploy User Guide</i>.</p> </li> </ul>',
    ),
  ),
  'serviceRoleArn?': type(RoleSchema).and(
    type('unknown').describe('A replacement ARN for the service role, if you want to change it.'),
  ),
  'triggerConfigurations?': type(TriggerConfigListSchema).and(
    type('unknown').describe(
      'Information about triggers to change when the deployment group is updated. For examples, see <a href="https://docs.aws.amazon.com/codedeploy/latest/userguide/how-to-notify-edit.html">Edit a Trigger in a CodeDeploy Deployment Group</a> in the <i>CodeDeploy User Guide</i>.',
    ),
  ),
  'alarmConfiguration?': type(AlarmConfigurationSchema).and(
    type('unknown').describe(
      'Information to add or change about Amazon CloudWatch alarms when the deployment group is updated.',
    ),
  ),
  'autoRollbackConfiguration?': type(AutoRollbackConfigurationSchema).and(
    type('unknown').describe(
      'Information for an automatic rollback configuration that is added or changed when a deployment group is updated.',
    ),
  ),
  'outdatedInstancesStrategy?': type(OutdatedInstancesStrategySchema).and(
    type('unknown').describe(
      "<p>Indicates what happens when new Amazon EC2 instances are launched mid-deployment and do not receive the deployed application revision.</p> <p>If this option is set to <code>UPDATE</code> or is unspecified, CodeDeploy initiates one or more 'auto-update outdated instances' deployments to apply the deployed application revision to the new Amazon EC2 instances.</p> <p>If this option is set to <code>IGNORE</code>, CodeDeploy does not initiate a deployment to update the new Amazon EC2 instances. This may result in instances having different revisions.</p>",
    ),
  ),
  'deploymentStyle?': type(DeploymentStyleSchema).and(
    type('unknown').describe(
      'Information about the type of deployment, either in-place or blue/green, you want to run and whether to route deployment traffic behind a load balancer.',
    ),
  ),
  'blueGreenDeploymentConfiguration?': type(BlueGreenDeploymentConfigurationSchema).and(
    type('unknown').describe(
      'Information about blue/green deployment options for a deployment group.',
    ),
  ),
  'loadBalancerInfo?': type(LoadBalancerInfoSchema).and(
    type('unknown').describe('Information about the load balancer used in a deployment.'),
  ),
  'ec2TagSet?': type(EC2TagSetSchema).and(
    type('unknown').describe(
      'Information about groups of tags applied to on-premises instances. The deployment group includes only Amazon EC2 instances identified by all the tag groups.',
    ),
  ),
  'ecsServices?': type(ECSServiceListSchema).and(
    type('unknown').describe(
      ' The target Amazon ECS services in the deployment group. This applies only to deployment groups that use the Amazon ECS compute platform. A target Amazon ECS service is specified as an Amazon ECS cluster and service name pair using the format <code>&lt;clustername&gt;:&lt;servicename&gt;</code>. ',
    ),
  ),
  'onPremisesTagSet?': type(OnPremisesTagSetSchema).and(
    type('unknown').describe(
      'Information about an on-premises instance tag set. The deployment group includes only on-premises instances identified by all the tag groups.',
    ),
  ),
}).describe('Represents the input of an <code>UpdateDeploymentGroup</code> operation.')

export type UpdateDeploymentGroupInput = typeof UpdateDeploymentGroupInputSchema.infer

export const TargetFilterNameSchema = type("'TargetStatus' | 'ServerInstanceLabel'")

export type TargetFilterName = typeof TargetFilterNameSchema.infer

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

export const postXAmzTargetCodeDeploy20141006AddTagsToOnPremisesInstancesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeDeploy_20141006.AddTagsToOnPremisesInstances'",
    })['~standard'],
  },
  json: { '~standard': AddTagsToOnPremisesInstancesInputSchema['~standard'] },
})

export const postXAmzTargetCodeDeploy20141006BatchGetApplicationRevisionsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeDeploy_20141006.BatchGetApplicationRevisions'",
    })['~standard'],
  },
  json: { '~standard': BatchGetApplicationRevisionsInputSchema['~standard'] },
  response: { '~standard': BatchGetApplicationRevisionsOutputSchema['~standard'] },
})

export const postXAmzTargetCodeDeploy20141006BatchGetApplicationsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeDeploy_20141006.BatchGetApplications'",
    })['~standard'],
  },
  json: { '~standard': BatchGetApplicationsInputSchema['~standard'] },
  response: { '~standard': BatchGetApplicationsOutputSchema['~standard'] },
})

export const postXAmzTargetCodeDeploy20141006BatchGetDeploymentGroupsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeDeploy_20141006.BatchGetDeploymentGroups'",
    })['~standard'],
  },
  json: { '~standard': BatchGetDeploymentGroupsInputSchema['~standard'] },
  response: { '~standard': BatchGetDeploymentGroupsOutputSchema['~standard'] },
})

export const postXAmzTargetCodeDeploy20141006BatchGetDeploymentInstancesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeDeploy_20141006.BatchGetDeploymentInstances'",
    })['~standard'],
  },
  json: { '~standard': BatchGetDeploymentInstancesInputSchema['~standard'] },
  response: { '~standard': BatchGetDeploymentInstancesOutputSchema['~standard'] },
})

export const postXAmzTargetCodeDeploy20141006BatchGetDeploymentTargetsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeDeploy_20141006.BatchGetDeploymentTargets'",
    })['~standard'],
  },
  json: { '~standard': BatchGetDeploymentTargetsInputSchema['~standard'] },
  response: { '~standard': BatchGetDeploymentTargetsOutputSchema['~standard'] },
})

export const postXAmzTargetCodeDeploy20141006BatchGetDeploymentsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeDeploy_20141006.BatchGetDeployments'",
    })['~standard'],
  },
  json: { '~standard': BatchGetDeploymentsInputSchema['~standard'] },
  response: { '~standard': BatchGetDeploymentsOutputSchema['~standard'] },
})

export const postXAmzTargetCodeDeploy20141006BatchGetOnPremisesInstancesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeDeploy_20141006.BatchGetOnPremisesInstances'",
    })['~standard'],
  },
  json: { '~standard': BatchGetOnPremisesInstancesInputSchema['~standard'] },
  response: { '~standard': BatchGetOnPremisesInstancesOutputSchema['~standard'] },
})

export const postXAmzTargetCodeDeploy20141006ContinueDeploymentHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeDeploy_20141006.ContinueDeployment'",
    })['~standard'],
  },
  json: { '~standard': ContinueDeploymentInputSchema['~standard'] },
})

export const postXAmzTargetCodeDeploy20141006CreateApplicationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeDeploy_20141006.CreateApplication'",
    })['~standard'],
  },
  json: { '~standard': CreateApplicationInputSchema['~standard'] },
  response: { '~standard': CreateApplicationOutputSchema['~standard'] },
})

export const postXAmzTargetCodeDeploy20141006CreateDeploymentHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeDeploy_20141006.CreateDeployment'",
    })['~standard'],
  },
  json: { '~standard': CreateDeploymentInputSchema['~standard'] },
  response: { '~standard': CreateDeploymentOutputSchema['~standard'] },
})

export const postXAmzTargetCodeDeploy20141006CreateDeploymentConfigHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeDeploy_20141006.CreateDeploymentConfig'",
    })['~standard'],
  },
  json: { '~standard': CreateDeploymentConfigInputSchema['~standard'] },
  response: { '~standard': CreateDeploymentConfigOutputSchema['~standard'] },
})

export const postXAmzTargetCodeDeploy20141006CreateDeploymentGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeDeploy_20141006.CreateDeploymentGroup'",
    })['~standard'],
  },
  json: { '~standard': CreateDeploymentGroupInputSchema['~standard'] },
  response: { '~standard': CreateDeploymentGroupOutputSchema['~standard'] },
})

export const postXAmzTargetCodeDeploy20141006DeleteApplicationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeDeploy_20141006.DeleteApplication'",
    })['~standard'],
  },
  json: { '~standard': DeleteApplicationInputSchema['~standard'] },
})

export const postXAmzTargetCodeDeploy20141006DeleteDeploymentConfigHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeDeploy_20141006.DeleteDeploymentConfig'",
    })['~standard'],
  },
  json: { '~standard': DeleteDeploymentConfigInputSchema['~standard'] },
})

export const postXAmzTargetCodeDeploy20141006DeleteDeploymentGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeDeploy_20141006.DeleteDeploymentGroup'",
    })['~standard'],
  },
  json: { '~standard': DeleteDeploymentGroupInputSchema['~standard'] },
  response: { '~standard': DeleteDeploymentGroupOutputSchema['~standard'] },
})

export const postXAmzTargetCodeDeploy20141006DeleteGitHubAccountTokenHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeDeploy_20141006.DeleteGitHubAccountToken'",
    })['~standard'],
  },
  json: { '~standard': DeleteGitHubAccountTokenInputSchema['~standard'] },
  response: { '~standard': DeleteGitHubAccountTokenOutputSchema['~standard'] },
})

export const postXAmzTargetCodeDeploy20141006DeleteResourcesByExternalIdHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeDeploy_20141006.DeleteResourcesByExternalId'",
    })['~standard'],
  },
  json: { '~standard': DeleteResourcesByExternalIdInputSchema['~standard'] },
  response: { '~standard': DeleteResourcesByExternalIdOutputSchema['~standard'] },
})

export const postXAmzTargetCodeDeploy20141006DeregisterOnPremisesInstanceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeDeploy_20141006.DeregisterOnPremisesInstance'",
    })['~standard'],
  },
  json: { '~standard': DeregisterOnPremisesInstanceInputSchema['~standard'] },
})

export const postXAmzTargetCodeDeploy20141006GetApplicationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeDeploy_20141006.GetApplication'",
    })['~standard'],
  },
  json: { '~standard': GetApplicationInputSchema['~standard'] },
  response: { '~standard': GetApplicationOutputSchema['~standard'] },
})

export const postXAmzTargetCodeDeploy20141006GetApplicationRevisionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeDeploy_20141006.GetApplicationRevision'",
    })['~standard'],
  },
  json: { '~standard': GetApplicationRevisionInputSchema['~standard'] },
  response: { '~standard': GetApplicationRevisionOutputSchema['~standard'] },
})

export const postXAmzTargetCodeDeploy20141006GetDeploymentHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeDeploy_20141006.GetDeployment'",
    })['~standard'],
  },
  json: { '~standard': GetDeploymentInputSchema['~standard'] },
  response: { '~standard': GetDeploymentOutputSchema['~standard'] },
})

export const postXAmzTargetCodeDeploy20141006GetDeploymentConfigHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeDeploy_20141006.GetDeploymentConfig'",
    })['~standard'],
  },
  json: { '~standard': GetDeploymentConfigInputSchema['~standard'] },
  response: { '~standard': GetDeploymentConfigOutputSchema['~standard'] },
})

export const postXAmzTargetCodeDeploy20141006GetDeploymentGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeDeploy_20141006.GetDeploymentGroup'",
    })['~standard'],
  },
  json: { '~standard': GetDeploymentGroupInputSchema['~standard'] },
  response: { '~standard': GetDeploymentGroupOutputSchema['~standard'] },
})

export const postXAmzTargetCodeDeploy20141006GetDeploymentInstanceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeDeploy_20141006.GetDeploymentInstance'",
    })['~standard'],
  },
  json: { '~standard': GetDeploymentInstanceInputSchema['~standard'] },
  response: { '~standard': GetDeploymentInstanceOutputSchema['~standard'] },
})

export const postXAmzTargetCodeDeploy20141006GetDeploymentTargetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeDeploy_20141006.GetDeploymentTarget'",
    })['~standard'],
  },
  json: { '~standard': GetDeploymentTargetInputSchema['~standard'] },
  response: { '~standard': GetDeploymentTargetOutputSchema['~standard'] },
})

export const postXAmzTargetCodeDeploy20141006GetOnPremisesInstanceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeDeploy_20141006.GetOnPremisesInstance'",
    })['~standard'],
  },
  json: { '~standard': GetOnPremisesInstanceInputSchema['~standard'] },
  response: { '~standard': GetOnPremisesInstanceOutputSchema['~standard'] },
})

export const postXAmzTargetCodeDeploy20141006ListApplicationRevisionsHandler = defineHandler({
  query: { '~standard': type({ 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeDeploy_20141006.ListApplicationRevisions'",
    })['~standard'],
  },
  json: { '~standard': ListApplicationRevisionsInputSchema['~standard'] },
  response: { '~standard': ListApplicationRevisionsOutputSchema['~standard'] },
})

export const postXAmzTargetCodeDeploy20141006ListApplicationsHandler = defineHandler({
  query: { '~standard': type({ 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeDeploy_20141006.ListApplications'",
    })['~standard'],
  },
  json: { '~standard': ListApplicationsInputSchema['~standard'] },
  response: { '~standard': ListApplicationsOutputSchema['~standard'] },
})

export const postXAmzTargetCodeDeploy20141006ListDeploymentConfigsHandler = defineHandler({
  query: { '~standard': type({ 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeDeploy_20141006.ListDeploymentConfigs'",
    })['~standard'],
  },
  json: { '~standard': ListDeploymentConfigsInputSchema['~standard'] },
  response: { '~standard': ListDeploymentConfigsOutputSchema['~standard'] },
})

export const postXAmzTargetCodeDeploy20141006ListDeploymentGroupsHandler = defineHandler({
  query: { '~standard': type({ 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeDeploy_20141006.ListDeploymentGroups'",
    })['~standard'],
  },
  json: { '~standard': ListDeploymentGroupsInputSchema['~standard'] },
  response: { '~standard': ListDeploymentGroupsOutputSchema['~standard'] },
})

export const postXAmzTargetCodeDeploy20141006ListDeploymentInstancesHandler = defineHandler({
  query: { '~standard': type({ 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeDeploy_20141006.ListDeploymentInstances'",
    })['~standard'],
  },
  json: { '~standard': ListDeploymentInstancesInputSchema['~standard'] },
  response: { '~standard': ListDeploymentInstancesOutputSchema['~standard'] },
})

export const postXAmzTargetCodeDeploy20141006ListDeploymentTargetsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeDeploy_20141006.ListDeploymentTargets'",
    })['~standard'],
  },
  json: { '~standard': ListDeploymentTargetsInputSchema['~standard'] },
  response: { '~standard': ListDeploymentTargetsOutputSchema['~standard'] },
})

export const postXAmzTargetCodeDeploy20141006ListDeploymentsHandler = defineHandler({
  query: { '~standard': type({ 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeDeploy_20141006.ListDeployments'",
    })['~standard'],
  },
  json: { '~standard': ListDeploymentsInputSchema['~standard'] },
  response: { '~standard': ListDeploymentsOutputSchema['~standard'] },
})

export const postXAmzTargetCodeDeploy20141006ListGitHubAccountTokenNamesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeDeploy_20141006.ListGitHubAccountTokenNames'",
    })['~standard'],
  },
  json: { '~standard': ListGitHubAccountTokenNamesInputSchema['~standard'] },
  response: { '~standard': ListGitHubAccountTokenNamesOutputSchema['~standard'] },
})

export const postXAmzTargetCodeDeploy20141006ListOnPremisesInstancesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeDeploy_20141006.ListOnPremisesInstances'",
    })['~standard'],
  },
  json: { '~standard': ListOnPremisesInstancesInputSchema['~standard'] },
  response: { '~standard': ListOnPremisesInstancesOutputSchema['~standard'] },
})

export const postXAmzTargetCodeDeploy20141006ListTagsForResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeDeploy_20141006.ListTagsForResource'",
    })['~standard'],
  },
  json: { '~standard': ListTagsForResourceInputSchema['~standard'] },
  response: { '~standard': ListTagsForResourceOutputSchema['~standard'] },
})

export const postXAmzTargetCodeDeploy20141006PutLifecycleEventHookExecutionStatusHandler =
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
        'x-amz-target': "'CodeDeploy_20141006.PutLifecycleEventHookExecutionStatus'",
      })['~standard'],
    },
    json: { '~standard': PutLifecycleEventHookExecutionStatusInputSchema['~standard'] },
    response: { '~standard': PutLifecycleEventHookExecutionStatusOutputSchema['~standard'] },
  })

export const postXAmzTargetCodeDeploy20141006RegisterApplicationRevisionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeDeploy_20141006.RegisterApplicationRevision'",
    })['~standard'],
  },
  json: { '~standard': RegisterApplicationRevisionInputSchema['~standard'] },
})

export const postXAmzTargetCodeDeploy20141006RegisterOnPremisesInstanceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeDeploy_20141006.RegisterOnPremisesInstance'",
    })['~standard'],
  },
  json: { '~standard': RegisterOnPremisesInstanceInputSchema['~standard'] },
})

export const postXAmzTargetCodeDeploy20141006RemoveTagsFromOnPremisesInstancesHandler =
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
        'x-amz-target': "'CodeDeploy_20141006.RemoveTagsFromOnPremisesInstances'",
      })['~standard'],
    },
    json: { '~standard': RemoveTagsFromOnPremisesInstancesInputSchema['~standard'] },
  })

export const postXAmzTargetCodeDeploy20141006SkipWaitTimeForInstanceTerminationHandler =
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
        'x-amz-target': "'CodeDeploy_20141006.SkipWaitTimeForInstanceTermination'",
      })['~standard'],
    },
    json: { '~standard': SkipWaitTimeForInstanceTerminationInputSchema['~standard'] },
  })

export const postXAmzTargetCodeDeploy20141006StopDeploymentHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeDeploy_20141006.StopDeployment'",
    })['~standard'],
  },
  json: { '~standard': StopDeploymentInputSchema['~standard'] },
  response: { '~standard': StopDeploymentOutputSchema['~standard'] },
})

export const postXAmzTargetCodeDeploy20141006TagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeDeploy_20141006.TagResource'",
    })['~standard'],
  },
  json: { '~standard': TagResourceInputSchema['~standard'] },
  response: { '~standard': TagResourceOutputSchema['~standard'] },
})

export const postXAmzTargetCodeDeploy20141006UntagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeDeploy_20141006.UntagResource'",
    })['~standard'],
  },
  json: { '~standard': UntagResourceInputSchema['~standard'] },
  response: { '~standard': UntagResourceOutputSchema['~standard'] },
})

export const postXAmzTargetCodeDeploy20141006UpdateApplicationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeDeploy_20141006.UpdateApplication'",
    })['~standard'],
  },
  json: { '~standard': UpdateApplicationInputSchema['~standard'] },
})

export const postXAmzTargetCodeDeploy20141006UpdateDeploymentGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeDeploy_20141006.UpdateDeploymentGroup'",
    })['~standard'],
  },
  json: { '~standard': UpdateDeploymentGroupInputSchema['~standard'] },
  response: { '~standard': UpdateDeploymentGroupOutputSchema['~standard'] },
})
