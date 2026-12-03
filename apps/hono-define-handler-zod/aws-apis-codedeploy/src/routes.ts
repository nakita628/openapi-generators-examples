import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const KeySchema = z.string()

export type Key = z.infer<typeof KeySchema>

export const ValueSchema = z.string()

export type Value = z.infer<typeof ValueSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(KeySchema, z.any().meta({ description: "The tag's key." })).exactOptional(),
    Value: z
      .intersection(ValueSchema, z.any().meta({ description: "The tag's value." }))
      .exactOptional(),
  })
  .meta({ description: 'Information about a tag.' })

export type Tag = z.infer<typeof TagSchema>

export const TagListSchema = z.array(TagSchema)

export type TagList = z.infer<typeof TagListSchema>

export const InstanceNameSchema = z.string()

export type InstanceName = z.infer<typeof InstanceNameSchema>

export const InstanceNameListSchema = z.array(InstanceNameSchema)

export type InstanceNameList = z.infer<typeof InstanceNameListSchema>

export const AddTagsToOnPremisesInstancesInputSchema = z
  .object({
    tags: z.intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            '<p>The tag key-value pairs to add to the on-premises instances.</p> <p>Keys and values are both required. Keys cannot be null or empty strings. Value-only tags are not allowed.</p>',
        }),
    ),
    instanceNames: z.intersection(
      InstanceNameListSchema,
      z.any().meta({ description: 'The names of the on-premises instances to which to add tags.' }),
    ),
  })
  .meta({
    description: 'Represents the input of, and adds tags to, an on-premises instance operation.',
  })

export type AddTagsToOnPremisesInstancesInput = z.infer<
  typeof AddTagsToOnPremisesInstancesInputSchema
>

export const InstanceNameRequiredExceptionSchema = z.any()

export type InstanceNameRequiredException = z.infer<typeof InstanceNameRequiredExceptionSchema>

export const InvalidInstanceNameExceptionSchema = z.any()

export type InvalidInstanceNameException = z.infer<typeof InvalidInstanceNameExceptionSchema>

export const TagRequiredExceptionSchema = z.any()

export type TagRequiredException = z.infer<typeof TagRequiredExceptionSchema>

export const InvalidTagExceptionSchema = z.any()

export type InvalidTagException = z.infer<typeof InvalidTagExceptionSchema>

export const TagLimitExceededExceptionSchema = z.any()

export type TagLimitExceededException = z.infer<typeof TagLimitExceededExceptionSchema>

export const InstanceLimitExceededExceptionSchema = z.any()

export type InstanceLimitExceededException = z.infer<typeof InstanceLimitExceededExceptionSchema>

export const InstanceNotRegisteredExceptionSchema = z.any()

export type InstanceNotRegisteredException = z.infer<typeof InstanceNotRegisteredExceptionSchema>

export const ApplicationNameSchema = z.string().min(1).max(100)

export type ApplicationName = z.infer<typeof ApplicationNameSchema>

export const ErrorMessageSchema = z.string()

export type ErrorMessage = z.infer<typeof ErrorMessageSchema>

export const RevisionLocationTypeSchema = z.enum(['S3', 'GitHub', 'String', 'AppSpecContent'])

export type RevisionLocationType = z.infer<typeof RevisionLocationTypeSchema>

export const S3BucketSchema = z.string()

export type S3Bucket = z.infer<typeof S3BucketSchema>

export const S3KeySchema = z.string()

export type S3Key = z.infer<typeof S3KeySchema>

export const BundleTypeSchema = z.enum(['tar', 'tgz', 'zip', 'YAML', 'JSON'])

export type BundleType = z.infer<typeof BundleTypeSchema>

export const VersionIdSchema = z.string()

export type VersionId = z.infer<typeof VersionIdSchema>

export const ETagSchema = z.string()

export type ETag = z.infer<typeof ETagSchema>

export const S3LocationSchema = z
  .object({
    bucket: z
      .intersection(
        S3BucketSchema,
        z
          .any()
          .meta({
            description:
              'The name of the Amazon S3 bucket where the application revision is stored.',
          }),
      )
      .exactOptional(),
    key: z
      .intersection(
        S3KeySchema,
        z
          .any()
          .meta({
            description:
              'The name of the Amazon S3 object that represents the bundled artifacts for the application revision.',
          }),
      )
      .exactOptional(),
    bundleType: z
      .intersection(
        BundleTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The file type of the application revision. Must be one of the following:</p> <ul> <li> <p> <code>tar</code>: A tar archive file.</p> </li> <li> <p> <code>tgz</code>: A compressed tar archive file.</p> </li> <li> <p> <code>zip</code>: A zip archive file.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    version: z
      .intersection(
        VersionIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>A specific version of the Amazon S3 object that represents the bundled artifacts for the application revision.</p> <p>If the version is not specified, the system uses the most recent version by default.</p>',
          }),
      )
      .exactOptional(),
    eTag: z
      .intersection(
        ETagSchema,
        z
          .any()
          .meta({
            description:
              '<p>The ETag of the Amazon S3 object that represents the bundled artifacts for the application revision.</p> <p>If the ETag is not specified as an input parameter, ETag validation of the object is skipped.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Information about the location of application artifacts stored in Amazon S3.',
  })

export type S3Location = z.infer<typeof S3LocationSchema>

export const RepositorySchema = z.string()

export type Repository = z.infer<typeof RepositorySchema>

export const CommitIdSchema = z.string()

export type CommitId = z.infer<typeof CommitIdSchema>

export const GitHubLocationSchema = z
  .object({
    repository: z
      .intersection(
        RepositorySchema,
        z
          .any()
          .meta({
            description:
              '<p>The GitHub account and repository pair that stores a reference to the commit that represents the bundled artifacts for the application revision. </p> <p>Specified as account/repository.</p>',
          }),
      )
      .exactOptional(),
    commitId: z
      .intersection(
        CommitIdSchema,
        z
          .any()
          .meta({
            description:
              'The SHA1 commit ID of the GitHub commit that represents the bundled artifacts for the application revision.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Information about the location of application artifacts stored in GitHub.',
  })

export type GitHubLocation = z.infer<typeof GitHubLocationSchema>

export const RawStringContentSchema = z.string()

export type RawStringContent = z.infer<typeof RawStringContentSchema>

export const RawStringSha256Schema = z.string()

export type RawStringSha256 = z.infer<typeof RawStringSha256Schema>

export const RawStringSchema = z
  .object({
    content: z
      .intersection(
        RawStringContentSchema,
        z
          .any()
          .meta({
            description:
              'The YAML-formatted or JSON-formatted revision string. It includes information about which Lambda function to update and optional Lambda functions that validate deployment lifecycle events.',
          }),
      )
      .exactOptional(),
    sha256: z
      .intersection(
        RawStringSha256Schema,
        z.any().meta({ description: 'The SHA256 hash value of the revision content.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A revision for an Lambda deployment that is a YAML-formatted or JSON-formatted string. For Lambda deployments, the revision is the same as the AppSpec file.RawString and String revision type are deprecated, use AppSpecContent type instead.',
    deprecated: true,
  })

export type RawString = z.infer<typeof RawStringSchema>

export const AppSpecContentSchema = z
  .object({
    content: z
      .intersection(
        RawStringContentSchema,
        z
          .any()
          .meta({
            description:
              '<p> The YAML-formatted or JSON-formatted revision string. </p> <p> For an Lambda deployment, the content includes a Lambda function name, the alias for its original version, and the alias for its replacement version. The deployment shifts traffic from the original version of the Lambda function to the replacement version. </p> <p> For an Amazon ECS deployment, the content includes the task name, information about the load balancer that serves traffic to the container, and more. </p> <p> For both types of deployments, the content can specify Lambda functions that run at specified hooks, such as <code>BeforeInstall</code>, during a deployment. </p>',
          }),
      )
      .exactOptional(),
    sha256: z
      .intersection(
        RawStringSha256Schema,
        z.any().meta({ description: ' The SHA256 hash value of the revision content. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' A revision for an Lambda or Amazon ECS deployment that is a YAML-formatted or JSON-formatted string. For Lambda and Amazon ECS deployments, the revision is the same as the AppSpec file. This method replaces the deprecated <code>RawString</code> data type. ',
  })

export type AppSpecContent = z.infer<typeof AppSpecContentSchema>

export const RevisionLocationSchema = z
  .object({
    revisionType: z
      .intersection(
        RevisionLocationTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of application revision:</p> <ul> <li> <p>S3: An application revision stored in Amazon S3.</p> </li> <li> <p>GitHub: An application revision stored in GitHub (EC2/On-premises deployments only).</p> </li> <li> <p>String: A YAML-formatted or JSON-formatted string (Lambda deployments only).</p> </li> <li> <p>AppSpecContent: An <code>AppSpecContent</code> object that contains the contents of an AppSpec file for an Lambda or Amazon ECS deployment. The content is formatted as JSON or YAML stored as a RawString.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    s3Location: z
      .intersection(
        S3LocationSchema,
        z
          .any()
          .meta({
            description: 'Information about the location of a revision stored in Amazon S3. ',
          }),
      )
      .exactOptional(),
    gitHubLocation: z
      .intersection(
        GitHubLocationSchema,
        z
          .any()
          .meta({
            description:
              'Information about the location of application artifacts stored in GitHub.',
          }),
      )
      .exactOptional(),
    string: z
      .intersection(
        RawStringSchema,
        z
          .any()
          .meta({
            description:
              'Information about the location of an Lambda deployment revision stored as a RawString.',
          }),
      )
      .exactOptional(),
    appSpecContent: z
      .intersection(
        AppSpecContentSchema,
        z
          .any()
          .meta({
            description:
              ' The content of an AppSpec file for an Lambda or Amazon ECS deployment. The content is formatted as JSON or YAML and stored as a RawString. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the location of an application revision.' })

export type RevisionLocation = z.infer<typeof RevisionLocationSchema>

export const DescriptionSchema = z.string()

export type Description = z.infer<typeof DescriptionSchema>

export const DeploymentGroupNameSchema = z.string().min(1).max(100)

export type DeploymentGroupName = z.infer<typeof DeploymentGroupNameSchema>

export const DeploymentGroupsListSchema = z.array(DeploymentGroupNameSchema)

export type DeploymentGroupsList = z.infer<typeof DeploymentGroupsListSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type Timestamp = z.infer<typeof TimestampSchema>

export const GenericRevisionInfoSchema = z
  .object({
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'A comment about the revision.' }),
      )
      .exactOptional(),
    deploymentGroups: z
      .intersection(
        DeploymentGroupsListSchema,
        z
          .any()
          .meta({
            description: 'The deployment groups for which this is the current target revision.',
          }),
      )
      .exactOptional(),
    firstUsedTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'When the revision was first used by CodeDeploy.' }),
      )
      .exactOptional(),
    lastUsedTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'When the revision was last used by CodeDeploy.' }),
      )
      .exactOptional(),
    registerTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'When the revision was registered with CodeDeploy.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about an application revision.' })

export type GenericRevisionInfo = z.infer<typeof GenericRevisionInfoSchema>

export const RevisionInfoSchema = z
  .object({
    revisionLocation: z
      .intersection(
        RevisionLocationSchema,
        z
          .any()
          .meta({
            description: 'Information about the location and type of an application revision.',
          }),
      )
      .exactOptional(),
    genericRevisionInfo: z
      .intersection(
        GenericRevisionInfoSchema,
        z
          .any()
          .meta({
            description:
              'Information about an application revision, including usage details and associated deployment groups.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about an application revision.' })

export type RevisionInfo = z.infer<typeof RevisionInfoSchema>

export const RevisionInfoListSchema = z.array(RevisionInfoSchema)

export type RevisionInfoList = z.infer<typeof RevisionInfoListSchema>

export const BatchGetApplicationRevisionsOutputSchema = z
  .object({
    applicationName: z
      .intersection(
        ApplicationNameSchema,
        z
          .any()
          .meta({ description: 'The name of the application that corresponds to the revisions.' }),
      )
      .exactOptional(),
    errorMessage: z
      .intersection(
        ErrorMessageSchema,
        z
          .any()
          .meta({
            description: 'Information about errors that might have occurred during the API call.',
          }),
      )
      .exactOptional(),
    revisions: z
      .intersection(
        RevisionInfoListSchema,
        z
          .any()
          .meta({
            description:
              'Additional information about the revisions, including the type and location.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the output of a <code>BatchGetApplicationRevisions</code> operation.',
  })

export type BatchGetApplicationRevisionsOutput = z.infer<
  typeof BatchGetApplicationRevisionsOutputSchema
>

export const RevisionLocationListSchema = z.array(RevisionLocationSchema)

export type RevisionLocationList = z.infer<typeof RevisionLocationListSchema>

export const BatchGetApplicationRevisionsInputSchema = z
  .object({
    applicationName: z.intersection(
      ApplicationNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of an CodeDeploy application about which to get revision information.',
        }),
    ),
    revisions: z.intersection(
      RevisionLocationListSchema,
      z
        .any()
        .meta({
          description:
            'An array of <code>RevisionLocation</code> objects that specify information to get about the application revisions, including type and location. The maximum number of <code>RevisionLocation</code> objects you can specify is 25.',
        }),
    ),
  })
  .meta({
    description: 'Represents the input of a <code>BatchGetApplicationRevisions</code> operation.',
  })

export type BatchGetApplicationRevisionsInput = z.infer<
  typeof BatchGetApplicationRevisionsInputSchema
>

export const ApplicationDoesNotExistExceptionSchema = z.any()

export type ApplicationDoesNotExistException = z.infer<
  typeof ApplicationDoesNotExistExceptionSchema
>

export const ApplicationNameRequiredExceptionSchema = z.any()

export type ApplicationNameRequiredException = z.infer<
  typeof ApplicationNameRequiredExceptionSchema
>

export const InvalidApplicationNameExceptionSchema = z.any()

export type InvalidApplicationNameException = z.infer<typeof InvalidApplicationNameExceptionSchema>

export const RevisionRequiredExceptionSchema = z.any()

export type RevisionRequiredException = z.infer<typeof RevisionRequiredExceptionSchema>

export const InvalidRevisionExceptionSchema = z.any()

export type InvalidRevisionException = z.infer<typeof InvalidRevisionExceptionSchema>

export const BatchLimitExceededExceptionSchema = z.any()

export type BatchLimitExceededException = z.infer<typeof BatchLimitExceededExceptionSchema>

export const ApplicationIdSchema = z.string()

export type ApplicationId = z.infer<typeof ApplicationIdSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const GitHubAccountTokenNameSchema = z.string()

export type GitHubAccountTokenName = z.infer<typeof GitHubAccountTokenNameSchema>

export const ComputePlatformSchema = z.enum(['Server', 'Lambda', 'ECS'])

export type ComputePlatform = z.infer<typeof ComputePlatformSchema>

export const ApplicationInfoSchema = z
  .object({
    applicationId: z
      .intersection(ApplicationIdSchema, z.any().meta({ description: 'The application ID.' }))
      .exactOptional(),
    applicationName: z
      .intersection(ApplicationNameSchema, z.any().meta({ description: 'The application name.' }))
      .exactOptional(),
    createTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time at which the application was created.' }),
      )
      .exactOptional(),
    linkedToGitHub: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'True if the user has authenticated with GitHub for the specified application. Otherwise, false.',
          }),
      )
      .exactOptional(),
    gitHubAccountName: z
      .intersection(
        GitHubAccountTokenNameSchema,
        z.any().meta({ description: 'The name for a connection to a GitHub account.' }),
      )
      .exactOptional(),
    computePlatform: z
      .intersection(
        ComputePlatformSchema,
        z
          .any()
          .meta({
            description:
              'The destination platform type for deployment of the application (<code>Lambda</code> or <code>Server</code>).',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about an application.' })

export type ApplicationInfo = z.infer<typeof ApplicationInfoSchema>

export const ApplicationsInfoListSchema = z.array(ApplicationInfoSchema)

export type ApplicationsInfoList = z.infer<typeof ApplicationsInfoListSchema>

export const BatchGetApplicationsOutputSchema = z
  .object({
    applicationsInfo: z
      .intersection(
        ApplicationsInfoListSchema,
        z.any().meta({ description: 'Information about the applications.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of a <code>BatchGetApplications</code> operation.' })

export type BatchGetApplicationsOutput = z.infer<typeof BatchGetApplicationsOutputSchema>

export const ApplicationsListSchema = z.array(ApplicationNameSchema)

export type ApplicationsList = z.infer<typeof ApplicationsListSchema>

export const BatchGetApplicationsInputSchema = z
  .object({
    applicationNames: z.intersection(
      ApplicationsListSchema,
      z
        .any()
        .meta({
          description:
            'A list of application names separated by spaces. The maximum number of application names you can specify is 100.',
        }),
    ),
  })
  .meta({ description: 'Represents the input of a <code>BatchGetApplications</code> operation.' })

export type BatchGetApplicationsInput = z.infer<typeof BatchGetApplicationsInputSchema>

export const DeploymentGroupIdSchema = z.string()

export type DeploymentGroupId = z.infer<typeof DeploymentGroupIdSchema>

export const DeploymentConfigNameSchema = z.string().min(1).max(100)

export type DeploymentConfigName = z.infer<typeof DeploymentConfigNameSchema>

export const EC2TagFilterTypeSchema = z.enum(['KEY_ONLY', 'VALUE_ONLY', 'KEY_AND_VALUE'])

export type EC2TagFilterType = z.infer<typeof EC2TagFilterTypeSchema>

export const EC2TagFilterSchema = z
  .object({
    Key: z
      .intersection(KeySchema, z.any().meta({ description: 'The tag filter key.' }))
      .exactOptional(),
    Value: z
      .intersection(ValueSchema, z.any().meta({ description: 'The tag filter value.' }))
      .exactOptional(),
    Type: z
      .intersection(
        EC2TagFilterTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The tag filter type:</p> <ul> <li> <p> <code>KEY_ONLY</code>: Key only.</p> </li> <li> <p> <code>VALUE_ONLY</code>: Value only.</p> </li> <li> <p> <code>KEY_AND_VALUE</code>: Key and value.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about an EC2 tag filter.' })

export type EC2TagFilter = z.infer<typeof EC2TagFilterSchema>

export const EC2TagFilterListSchema = z.array(EC2TagFilterSchema)

export type EC2TagFilterList = z.infer<typeof EC2TagFilterListSchema>

export const TagFilterTypeSchema = z.enum(['KEY_ONLY', 'VALUE_ONLY', 'KEY_AND_VALUE'])

export type TagFilterType = z.infer<typeof TagFilterTypeSchema>

export const TagFilterSchema = z
  .object({
    Key: z
      .intersection(
        KeySchema,
        z.any().meta({ description: 'The on-premises instance tag filter key.' }),
      )
      .exactOptional(),
    Value: z
      .intersection(
        ValueSchema,
        z.any().meta({ description: 'The on-premises instance tag filter value.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        TagFilterTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The on-premises instance tag filter type:</p> <ul> <li> <p>KEY_ONLY: Key only.</p> </li> <li> <p>VALUE_ONLY: Value only.</p> </li> <li> <p>KEY_AND_VALUE: Key and value.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about an on-premises instance tag filter.' })

export type TagFilter = z.infer<typeof TagFilterSchema>

export const TagFilterListSchema = z.array(TagFilterSchema)

export type TagFilterList = z.infer<typeof TagFilterListSchema>

export const AutoScalingGroupNameSchema = z.string()

export type AutoScalingGroupName = z.infer<typeof AutoScalingGroupNameSchema>

export const AutoScalingGroupHookSchema = z.string()

export type AutoScalingGroupHook = z.infer<typeof AutoScalingGroupHookSchema>

export const AutoScalingGroupSchema = z
  .object({
    name: z
      .intersection(
        AutoScalingGroupNameSchema,
        z.any().meta({ description: 'The Auto Scaling group name.' }),
      )
      .exactOptional(),
    hook: z
      .intersection(
        AutoScalingGroupHookSchema,
        z.any().meta({ description: 'An Auto Scaling lifecycle event hook name.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about an Auto Scaling group.' })

export type AutoScalingGroup = z.infer<typeof AutoScalingGroupSchema>

export const AutoScalingGroupListSchema = z.array(AutoScalingGroupSchema)

export type AutoScalingGroupList = z.infer<typeof AutoScalingGroupListSchema>

export const RoleSchema = z.string()

export type Role = z.infer<typeof RoleSchema>

export const TriggerNameSchema = z.string()

export type TriggerName = z.infer<typeof TriggerNameSchema>

export const TriggerTargetArnSchema = z.string()

export type TriggerTargetArn = z.infer<typeof TriggerTargetArnSchema>

export const TriggerEventTypeSchema = z.enum([
  'DeploymentStart',
  'DeploymentSuccess',
  'DeploymentFailure',
  'DeploymentStop',
  'DeploymentRollback',
  'DeploymentReady',
  'InstanceStart',
  'InstanceSuccess',
  'InstanceFailure',
  'InstanceReady',
])

export type TriggerEventType = z.infer<typeof TriggerEventTypeSchema>

export const TriggerEventTypeListSchema = z.array(TriggerEventTypeSchema)

export type TriggerEventTypeList = z.infer<typeof TriggerEventTypeListSchema>

export const TriggerConfigSchema = z
  .object({
    triggerName: z
      .intersection(
        TriggerNameSchema,
        z.any().meta({ description: 'The name of the notification trigger.' }),
      )
      .exactOptional(),
    triggerTargetArn: z
      .intersection(
        TriggerTargetArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the Amazon Simple Notification Service topic through which notifications about deployment or instance events are sent.',
          }),
      )
      .exactOptional(),
    triggerEvents: z
      .intersection(
        TriggerEventTypeListSchema,
        z
          .any()
          .meta({ description: 'The event type or types for which notifications are triggered.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about notification triggers for the deployment group.' })

export type TriggerConfig = z.infer<typeof TriggerConfigSchema>

export const TriggerConfigListSchema = z.array(TriggerConfigSchema)

export type TriggerConfigList = z.infer<typeof TriggerConfigListSchema>

export const AlarmNameSchema = z.string()

export type AlarmName = z.infer<typeof AlarmNameSchema>

export const AlarmSchema = z
  .object({
    name: z
      .intersection(
        AlarmNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the alarm. Maximum length is 255 characters. Each alarm name can be used only once in a list of alarms.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about an alarm.' })

export type Alarm = z.infer<typeof AlarmSchema>

export const AlarmListSchema = z.array(AlarmSchema)

export type AlarmList = z.infer<typeof AlarmListSchema>

export const AlarmConfigurationSchema = z
  .object({
    enabled: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Indicates whether the alarm configuration is enabled.' }),
      )
      .exactOptional(),
    ignorePollAlarmFailure: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              "<p>Indicates whether a deployment should continue if information about the current state of alarms cannot be retrieved from Amazon CloudWatch. The default value is false.</p> <ul> <li> <p> <code>true</code>: The deployment proceeds even if alarm status information can't be retrieved from Amazon CloudWatch.</p> </li> <li> <p> <code>false</code>: The deployment stops if alarm status information can't be retrieved from Amazon CloudWatch.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    alarms: z
      .intersection(
        AlarmListSchema,
        z
          .any()
          .meta({
            description:
              'A list of alarms configured for the deployment or deployment group. A maximum of 10 alarms can be added.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Information about alarms associated with a deployment or deployment group.',
  })

export type AlarmConfiguration = z.infer<typeof AlarmConfigurationSchema>

export const AutoRollbackEventSchema = z.enum([
  'DEPLOYMENT_FAILURE',
  'DEPLOYMENT_STOP_ON_ALARM',
  'DEPLOYMENT_STOP_ON_REQUEST',
])

export type AutoRollbackEvent = z.infer<typeof AutoRollbackEventSchema>

export const AutoRollbackEventsListSchema = z.array(AutoRollbackEventSchema)

export type AutoRollbackEventsList = z.infer<typeof AutoRollbackEventsListSchema>

export const AutoRollbackConfigurationSchema = z
  .object({
    enabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether a defined automatic rollback configuration is currently enabled.',
          }),
      )
      .exactOptional(),
    events: z
      .intersection(
        AutoRollbackEventsListSchema,
        z.any().meta({ description: 'The event type or types that trigger a rollback.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about a configuration for automatically rolling back to a previous version of an application revision when a deployment is not completed successfully.',
  })

export type AutoRollbackConfiguration = z.infer<typeof AutoRollbackConfigurationSchema>

export const DeploymentTypeSchema = z.enum(['IN_PLACE', 'BLUE_GREEN'])

export type DeploymentType = z.infer<typeof DeploymentTypeSchema>

export const DeploymentOptionSchema = z.enum(['WITH_TRAFFIC_CONTROL', 'WITHOUT_TRAFFIC_CONTROL'])

export type DeploymentOption = z.infer<typeof DeploymentOptionSchema>

export const DeploymentStyleSchema = z
  .object({
    deploymentType: z
      .intersection(
        DeploymentTypeSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether to run an in-place deployment or a blue/green deployment.',
          }),
      )
      .exactOptional(),
    deploymentOption: z
      .intersection(
        DeploymentOptionSchema,
        z
          .any()
          .meta({
            description: 'Indicates whether to route deployment traffic behind a load balancer.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about the type of deployment, either in-place or blue/green, you want to run and whether to route deployment traffic behind a load balancer.',
  })

export type DeploymentStyle = z.infer<typeof DeploymentStyleSchema>

export const OutdatedInstancesStrategySchema = z.enum(['UPDATE', 'IGNORE'])

export type OutdatedInstancesStrategy = z.infer<typeof OutdatedInstancesStrategySchema>

export const InstanceActionSchema = z.enum(['TERMINATE', 'KEEP_ALIVE'])

export type InstanceAction = z.infer<typeof InstanceActionSchema>

export const DurationSchema = z.int()

export type Duration = z.infer<typeof DurationSchema>

export const BlueInstanceTerminationOptionSchema = z
  .object({
    action: z
      .intersection(
        InstanceActionSchema,
        z
          .any()
          .meta({
            description:
              '<p>The action to take on instances in the original environment after a successful blue/green deployment.</p> <ul> <li> <p> <code>TERMINATE</code>: Instances are terminated after a specified wait time.</p> </li> <li> <p> <code>KEEP_ALIVE</code>: Instances are left running after they are deregistered from the load balancer and removed from the deployment group.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    terminationWaitTimeInMinutes: z
      .intersection(
        DurationSchema,
        z
          .any()
          .meta({
            description:
              '<p>For an Amazon EC2 deployment, the number of minutes to wait after a successful blue/green deployment before terminating instances from the original environment.</p> <p> For an Amazon ECS deployment, the number of minutes before deleting the original (blue) task set. During an Amazon ECS deployment, CodeDeploy shifts traffic from the original (blue) task set to a replacement (green) task set. </p> <p> The maximum setting is 2880 minutes (2 days). </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about whether instances in the original environment are terminated when a blue/green deployment is successful. <code>BlueInstanceTerminationOption</code> does not apply to Lambda deployments. ',
  })

export type BlueInstanceTerminationOption = z.infer<typeof BlueInstanceTerminationOptionSchema>

export const DeploymentReadyActionSchema = z.enum(['CONTINUE_DEPLOYMENT', 'STOP_DEPLOYMENT'])

export type DeploymentReadyAction = z.infer<typeof DeploymentReadyActionSchema>

export const DeploymentReadyOptionSchema = z
  .object({
    actionOnTimeout: z
      .intersection(
        DeploymentReadyActionSchema,
        z
          .any()
          .meta({
            description:
              '<p>Information about when to reroute traffic from an original environment to a replacement environment in a blue/green deployment.</p> <ul> <li> <p>CONTINUE_DEPLOYMENT: Register new instances with the load balancer immediately after the new application revision is installed on the instances in the replacement environment.</p> </li> <li> <p>STOP_DEPLOYMENT: Do not register new instances with a load balancer unless traffic rerouting is started using <a>ContinueDeployment</a>. If traffic rerouting is not started before the end of the specified wait period, the deployment status is changed to Stopped.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    waitTimeInMinutes: z
      .intersection(
        DurationSchema,
        z
          .any()
          .meta({
            description:
              'The number of minutes to wait before the status of a blue/green deployment is changed to Stopped if rerouting is not started manually. Applies only to the <code>STOP_DEPLOYMENT</code> option for <code>actionOnTimeout</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about how traffic is rerouted to instances in a replacement environment in a blue/green deployment.',
  })

export type DeploymentReadyOption = z.infer<typeof DeploymentReadyOptionSchema>

export const GreenFleetProvisioningActionSchema = z.enum([
  'DISCOVER_EXISTING',
  'COPY_AUTO_SCALING_GROUP',
])

export type GreenFleetProvisioningAction = z.infer<typeof GreenFleetProvisioningActionSchema>

export const GreenFleetProvisioningOptionSchema = z
  .object({
    action: z
      .intersection(
        GreenFleetProvisioningActionSchema,
        z
          .any()
          .meta({
            description:
              '<p>The method used to add instances to a replacement environment.</p> <ul> <li> <p> <code>DISCOVER_EXISTING</code>: Use instances that already exist or will be created manually.</p> </li> <li> <p> <code>COPY_AUTO_SCALING_GROUP</code>: Use settings from a specified Auto Scaling group to define and create instances in a new Auto Scaling group.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about the instances that belong to the replacement environment in a blue/green deployment.',
  })

export type GreenFleetProvisioningOption = z.infer<typeof GreenFleetProvisioningOptionSchema>

export const BlueGreenDeploymentConfigurationSchema = z
  .object({
    terminateBlueInstancesOnDeploymentSuccess: z
      .intersection(
        BlueInstanceTerminationOptionSchema,
        z
          .any()
          .meta({
            description:
              'Information about whether to terminate instances in the original fleet during a blue/green deployment.',
          }),
      )
      .exactOptional(),
    deploymentReadyOption: z
      .intersection(
        DeploymentReadyOptionSchema,
        z
          .any()
          .meta({
            description:
              'Information about the action to take when newly provisioned instances are ready to receive traffic in a blue/green deployment.',
          }),
      )
      .exactOptional(),
    greenFleetProvisioningOption: z
      .intersection(
        GreenFleetProvisioningOptionSchema,
        z
          .any()
          .meta({
            description:
              'Information about how instances are provisioned for a replacement environment in a blue/green deployment.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about blue/green deployment options for a deployment group.' })

export type BlueGreenDeploymentConfiguration = z.infer<
  typeof BlueGreenDeploymentConfigurationSchema
>

export const ELBNameSchema = z.string()

export type ELBName = z.infer<typeof ELBNameSchema>

export const ELBInfoSchema = z
  .object({
    name: z
      .intersection(
        ELBNameSchema,
        z
          .any()
          .meta({
            description:
              'For blue/green deployments, the name of the load balancer that is used to route traffic from original instances to replacement instances in a blue/green deployment. For in-place deployments, the name of the load balancer that instances are deregistered from so they are not serving traffic during a deployment, and then re-registered with after the deployment is complete.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about a load balancer in Elastic Load Balancing to use in a deployment. Instances are registered directly with a load balancer, and traffic is routed to the load balancer.',
  })

export type ELBInfo = z.infer<typeof ELBInfoSchema>

export const ELBInfoListSchema = z.array(ELBInfoSchema)

export type ELBInfoList = z.infer<typeof ELBInfoListSchema>

export const TargetGroupNameSchema = z.string()

export type TargetGroupName = z.infer<typeof TargetGroupNameSchema>

export const TargetGroupInfoSchema = z
  .object({
    name: z
      .intersection(
        TargetGroupNameSchema,
        z
          .any()
          .meta({
            description:
              'For blue/green deployments, the name of the target group that instances in the original environment are deregistered from, and instances in the replacement environment are registered with. For in-place deployments, the name of the target group that instances are deregistered from, so they are not serving traffic during a deployment, and then re-registered with after the deployment is complete. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about a target group in Elastic Load Balancing to use in a deployment. Instances are registered as targets in a target group, and traffic is routed to the target group.',
  })

export type TargetGroupInfo = z.infer<typeof TargetGroupInfoSchema>

export const TargetGroupInfoListSchema = z.array(TargetGroupInfoSchema)

export type TargetGroupInfoList = z.infer<typeof TargetGroupInfoListSchema>

export const ListenerArnSchema = z.string()

export type ListenerArn = z.infer<typeof ListenerArnSchema>

export const ListenerArnListSchema = z.array(ListenerArnSchema)

export type ListenerArnList = z.infer<typeof ListenerArnListSchema>

export const TrafficRouteSchema = z
  .object({
    listenerArns: z
      .intersection(
        ListenerArnListSchema,
        z
          .any()
          .meta({
            description:
              ' The Amazon Resource Name (ARN) of one listener. The listener identifies the route between a target group and a load balancer. This is an array of strings with a maximum size of one. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Information about a listener. The listener contains the path used to route traffic that is received from the load balancer to a target group. ',
  })

export type TrafficRoute = z.infer<typeof TrafficRouteSchema>

export const TargetGroupPairInfoSchema = z
  .object({
    targetGroups: z
      .intersection(
        TargetGroupInfoListSchema,
        z
          .any()
          .meta({
            description:
              ' One pair of target groups. One is associated with the original task set. The second is associated with the task set that serves traffic after the deployment is complete. ',
          }),
      )
      .exactOptional(),
    prodTrafficRoute: z
      .intersection(
        TrafficRouteSchema,
        z
          .any()
          .meta({
            description:
              ' The path used by a load balancer to route production traffic when an Amazon ECS deployment is complete. ',
          }),
      )
      .exactOptional(),
    testTrafficRoute: z
      .intersection(
        TrafficRouteSchema,
        z
          .any()
          .meta({
            description:
              ' An optional path used by a load balancer to route test traffic after an Amazon ECS deployment. Validation can occur while test traffic is served during a deployment. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Information about two target groups and how traffic is routed during an Amazon ECS deployment. An optional test traffic route can be specified. ',
  })

export type TargetGroupPairInfo = z.infer<typeof TargetGroupPairInfoSchema>

export const TargetGroupPairInfoListSchema = z.array(TargetGroupPairInfoSchema)

export type TargetGroupPairInfoList = z.infer<typeof TargetGroupPairInfoListSchema>

export const LoadBalancerInfoSchema = z
  .object({
    elbInfoList: z
      .intersection(
        ELBInfoListSchema,
        z
          .any()
          .meta({
            description:
              '<p>An array that contains information about the load balancer to use for load balancing in a deployment. In Elastic Load Balancing, load balancers are used with Classic Load Balancers.</p> <note> <p> Adding more than one load balancer to the array is not supported. </p> </note>',
          }),
      )
      .exactOptional(),
    targetGroupInfoList: z
      .intersection(
        TargetGroupInfoListSchema,
        z
          .any()
          .meta({
            description:
              '<p>An array that contains information about the target group to use for load balancing in a deployment. In Elastic Load Balancing, target groups are used with Application Load Balancers.</p> <note> <p> Adding more than one target group to the array is not supported. </p> </note>',
          }),
      )
      .exactOptional(),
    targetGroupPairInfoList: z
      .intersection(
        TargetGroupPairInfoListSchema,
        z
          .any()
          .meta({
            description:
              ' The target group pair information. This is an array of <code>TargeGroupPairInfo</code> objects with a maximum size of one. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about the Elastic Load Balancing load balancer or target group used in a deployment.',
  })

export type LoadBalancerInfo = z.infer<typeof LoadBalancerInfoSchema>

export const DeploymentIdSchema = z.string()

export type DeploymentId = z.infer<typeof DeploymentIdSchema>

export const DeploymentStatusSchema = z.enum([
  'Created',
  'Queued',
  'InProgress',
  'Baking',
  'Succeeded',
  'Failed',
  'Stopped',
  'Ready',
])

export type DeploymentStatus = z.infer<typeof DeploymentStatusSchema>

export const LastDeploymentInfoSchema = z
  .object({
    deploymentId: z
      .intersection(
        DeploymentIdSchema,
        z.any().meta({ description: ' The unique ID of a deployment. ' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        DeploymentStatusSchema,
        z.any().meta({ description: 'The status of the most recent deployment.' }),
      )
      .exactOptional(),
    endTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'A timestamp that indicates when the most recent deployment to the deployment group was complete.',
          }),
      )
      .exactOptional(),
    createTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'A timestamp that indicates when the most recent deployment to the deployment group started.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about the most recent attempted or successful deployment to a deployment group.',
  })

export type LastDeploymentInfo = z.infer<typeof LastDeploymentInfoSchema>

export const EC2TagSetListSchema = z.array(EC2TagFilterListSchema)

export type EC2TagSetList = z.infer<typeof EC2TagSetListSchema>

export const EC2TagSetSchema = z
  .object({
    ec2TagSetList: z
      .intersection(
        EC2TagSetListSchema,
        z
          .any()
          .meta({
            description:
              'A list that contains other lists of Amazon EC2 instance tag groups. For an instance to be included in the deployment group, it must be identified by all of the tag groups in the list.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about groups of Amazon EC2 instance tags.' })

export type EC2TagSet = z.infer<typeof EC2TagSetSchema>

export const OnPremisesTagSetListSchema = z.array(TagFilterListSchema)

export type OnPremisesTagSetList = z.infer<typeof OnPremisesTagSetListSchema>

export const OnPremisesTagSetSchema = z
  .object({
    onPremisesTagSetList: z
      .intersection(
        OnPremisesTagSetListSchema,
        z
          .any()
          .meta({
            description:
              'A list that contains other lists of on-premises instance tag groups. For an instance to be included in the deployment group, it must be identified by all of the tag groups in the list.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about groups of on-premises instance tags.' })

export type OnPremisesTagSet = z.infer<typeof OnPremisesTagSetSchema>

export const ECSServiceNameSchema = z.string()

export type ECSServiceName = z.infer<typeof ECSServiceNameSchema>

export const ECSClusterNameSchema = z.string()

export type ECSClusterName = z.infer<typeof ECSClusterNameSchema>

export const ECSServiceSchema = z
  .object({
    serviceName: z
      .intersection(
        ECSServiceNameSchema,
        z.any().meta({ description: ' The name of the target Amazon ECS service. ' }),
      )
      .exactOptional(),
    clusterName: z
      .intersection(
        ECSClusterNameSchema,
        z
          .any()
          .meta({
            description:
              ' The name of the cluster that the Amazon ECS service is associated with. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      " Contains the service and cluster names used to identify an Amazon ECS deployment's target. ",
  })

export type ECSService = z.infer<typeof ECSServiceSchema>

export const ECSServiceListSchema = z.array(ECSServiceSchema)

export type ECSServiceList = z.infer<typeof ECSServiceListSchema>

export const DeploymentGroupInfoSchema = z
  .object({
    applicationName: z
      .intersection(ApplicationNameSchema, z.any().meta({ description: 'The application name.' }))
      .exactOptional(),
    deploymentGroupId: z
      .intersection(
        DeploymentGroupIdSchema,
        z.any().meta({ description: 'The deployment group ID.' }),
      )
      .exactOptional(),
    deploymentGroupName: z
      .intersection(
        DeploymentGroupNameSchema,
        z.any().meta({ description: 'The deployment group name.' }),
      )
      .exactOptional(),
    deploymentConfigName: z
      .intersection(
        DeploymentConfigNameSchema,
        z.any().meta({ description: 'The deployment configuration name.' }),
      )
      .exactOptional(),
    ec2TagFilters: z
      .intersection(
        EC2TagFilterListSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon EC2 tags on which to filter. The deployment group includes EC2 instances with any of the specified tags.',
          }),
      )
      .exactOptional(),
    onPremisesInstanceTagFilters: z
      .intersection(
        TagFilterListSchema,
        z
          .any()
          .meta({
            description:
              'The on-premises instance tags on which to filter. The deployment group includes on-premises instances with any of the specified tags.',
          }),
      )
      .exactOptional(),
    autoScalingGroups: z
      .intersection(
        AutoScalingGroupListSchema,
        z.any().meta({ description: 'A list of associated Auto Scaling groups.' }),
      )
      .exactOptional(),
    serviceRoleArn: z
      .intersection(
        RoleSchema,
        z
          .any()
          .meta({
            description:
              'A service role Amazon Resource Name (ARN) that grants CodeDeploy permission to make calls to Amazon Web Services services on your behalf. For more information, see <a href="https://docs.aws.amazon.com/codedeploy/latest/userguide/getting-started-create-service-role.html">Create a Service Role for CodeDeploy</a> in the <i>CodeDeploy User Guide</i>.',
          }),
      )
      .exactOptional(),
    targetRevision: z
      .intersection(
        RevisionLocationSchema,
        z
          .any()
          .meta({
            description:
              "Information about the deployment group's target revision, including type and location.",
          }),
      )
      .exactOptional(),
    triggerConfigurations: z
      .intersection(
        TriggerConfigListSchema,
        z
          .any()
          .meta({
            description: 'Information about triggers associated with the deployment group.',
          }),
      )
      .exactOptional(),
    alarmConfiguration: z
      .intersection(
        AlarmConfigurationSchema,
        z.any().meta({ description: 'A list of alarms associated with the deployment group.' }),
      )
      .exactOptional(),
    autoRollbackConfiguration: z
      .intersection(
        AutoRollbackConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Information about the automatic rollback configuration associated with the deployment group.',
          }),
      )
      .exactOptional(),
    deploymentStyle: z
      .intersection(
        DeploymentStyleSchema,
        z
          .any()
          .meta({
            description:
              'Information about the type of deployment, either in-place or blue/green, you want to run and whether to route deployment traffic behind a load balancer.',
          }),
      )
      .exactOptional(),
    outdatedInstancesStrategy: z
      .intersection(
        OutdatedInstancesStrategySchema,
        z
          .any()
          .meta({
            description:
              "<p>Indicates what happens when new Amazon EC2 instances are launched mid-deployment and do not receive the deployed application revision.</p> <p>If this option is set to <code>UPDATE</code> or is unspecified, CodeDeploy initiates one or more 'auto-update outdated instances' deployments to apply the deployed application revision to the new Amazon EC2 instances.</p> <p>If this option is set to <code>IGNORE</code>, CodeDeploy does not initiate a deployment to update the new Amazon EC2 instances. This may result in instances having different revisions.</p>",
          }),
      )
      .exactOptional(),
    blueGreenDeploymentConfiguration: z
      .intersection(
        BlueGreenDeploymentConfigurationSchema,
        z
          .any()
          .meta({
            description: 'Information about blue/green deployment options for a deployment group.',
          }),
      )
      .exactOptional(),
    loadBalancerInfo: z
      .intersection(
        LoadBalancerInfoSchema,
        z
          .any()
          .meta({ description: 'Information about the load balancer to use in a deployment.' }),
      )
      .exactOptional(),
    lastSuccessfulDeployment: z
      .intersection(
        LastDeploymentInfoSchema,
        z
          .any()
          .meta({
            description:
              'Information about the most recent successful deployment to the deployment group.',
          }),
      )
      .exactOptional(),
    lastAttemptedDeployment: z
      .intersection(
        LastDeploymentInfoSchema,
        z
          .any()
          .meta({
            description:
              'Information about the most recent attempted deployment to the deployment group.',
          }),
      )
      .exactOptional(),
    ec2TagSet: z
      .intersection(
        EC2TagSetSchema,
        z
          .any()
          .meta({
            description:
              'Information about groups of tags applied to an Amazon EC2 instance. The deployment group includes only Amazon EC2 instances identified by all of the tag groups. Cannot be used in the same call as ec2TagFilters.',
          }),
      )
      .exactOptional(),
    onPremisesTagSet: z
      .intersection(
        OnPremisesTagSetSchema,
        z
          .any()
          .meta({
            description:
              'Information about groups of tags applied to an on-premises instance. The deployment group includes only on-premises instances identified by all the tag groups. Cannot be used in the same call as onPremisesInstanceTagFilters.',
          }),
      )
      .exactOptional(),
    computePlatform: z
      .intersection(
        ComputePlatformSchema,
        z
          .any()
          .meta({
            description:
              'The destination platform type for the deployment (<code>Lambda</code>, <code>Server</code>, or <code>ECS</code>).',
          }),
      )
      .exactOptional(),
    ecsServices: z
      .intersection(
        ECSServiceListSchema,
        z
          .any()
          .meta({
            description:
              ' The target Amazon ECS services in the deployment group. This applies only to deployment groups that use the Amazon ECS compute platform. A target Amazon ECS service is specified as an Amazon ECS cluster and service name pair using the format <code>&lt;clustername&gt;:&lt;servicename&gt;</code>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a deployment group.' })

export type DeploymentGroupInfo = z.infer<typeof DeploymentGroupInfoSchema>

export const DeploymentGroupInfoListSchema = z.array(DeploymentGroupInfoSchema)

export type DeploymentGroupInfoList = z.infer<typeof DeploymentGroupInfoListSchema>

export const BatchGetDeploymentGroupsOutputSchema = z
  .object({
    deploymentGroupsInfo: z
      .intersection(
        DeploymentGroupInfoListSchema,
        z.any().meta({ description: 'Information about the deployment groups.' }),
      )
      .exactOptional(),
    errorMessage: z
      .intersection(
        ErrorMessageSchema,
        z
          .any()
          .meta({
            description: 'Information about errors that might have occurred during the API call.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the output of a <code>BatchGetDeploymentGroups</code> operation.',
  })

export type BatchGetDeploymentGroupsOutput = z.infer<typeof BatchGetDeploymentGroupsOutputSchema>

export const BatchGetDeploymentGroupsInputSchema = z
  .object({
    applicationName: z.intersection(
      ApplicationNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of an CodeDeploy application associated with the applicable IAM or Amazon Web Services account.',
        }),
    ),
    deploymentGroupNames: z.intersection(
      DeploymentGroupsListSchema,
      z.any().meta({ description: 'The names of the deployment groups.' }),
    ),
  })
  .meta({
    description: 'Represents the input of a <code>BatchGetDeploymentGroups</code> operation.',
  })

export type BatchGetDeploymentGroupsInput = z.infer<typeof BatchGetDeploymentGroupsInputSchema>

export const DeploymentGroupNameRequiredExceptionSchema = z.any()

export type DeploymentGroupNameRequiredException = z.infer<
  typeof DeploymentGroupNameRequiredExceptionSchema
>

export const InvalidDeploymentGroupNameExceptionSchema = z.any()

export type InvalidDeploymentGroupNameException = z.infer<
  typeof InvalidDeploymentGroupNameExceptionSchema
>

export const DeploymentConfigDoesNotExistExceptionSchema = z.any()

export type DeploymentConfigDoesNotExistException = z.infer<
  typeof DeploymentConfigDoesNotExistExceptionSchema
>

export const InstanceIdSchema = z.string()

export type InstanceId = z.infer<typeof InstanceIdSchema>

export const InstanceStatusSchema = z
  .enum(['Pending', 'InProgress', 'Succeeded', 'Failed', 'Skipped', 'Unknown', 'Ready'])
  .meta({
    description: 'InstanceStatus is deprecated, use TargetStatus instead.',
    deprecated: true,
  })

export type InstanceStatus = z.infer<typeof InstanceStatusSchema>

export const LifecycleEventNameSchema = z.string()

export type LifecycleEventName = z.infer<typeof LifecycleEventNameSchema>

export const LifecycleErrorCodeSchema = z.enum([
  'Success',
  'ScriptMissing',
  'ScriptNotExecutable',
  'ScriptTimedOut',
  'ScriptFailed',
  'UnknownError',
])

export type LifecycleErrorCode = z.infer<typeof LifecycleErrorCodeSchema>

export const ScriptNameSchema = z.string()

export type ScriptName = z.infer<typeof ScriptNameSchema>

export const LifecycleMessageSchema = z.string()

export type LifecycleMessage = z.infer<typeof LifecycleMessageSchema>

export const LogTailSchema = z.string()

export type LogTail = z.infer<typeof LogTailSchema>

export const DiagnosticsSchema = z
  .object({
    errorCode: z
      .intersection(
        LifecycleErrorCodeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The associated error code:</p> <ul> <li> <p>Success: The specified script ran.</p> </li> <li> <p>ScriptMissing: The specified script was not found in the specified location.</p> </li> <li> <p>ScriptNotExecutable: The specified script is not a recognized executable file type.</p> </li> <li> <p>ScriptTimedOut: The specified script did not finish running in the specified time period.</p> </li> <li> <p>ScriptFailed: The specified script failed to run as expected.</p> </li> <li> <p>UnknownError: The specified script did not run for an unknown reason.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    scriptName: z
      .intersection(ScriptNameSchema, z.any().meta({ description: 'The name of the script.' }))
      .exactOptional(),
    message: z
      .intersection(
        LifecycleMessageSchema,
        z.any().meta({ description: 'The message associated with the error.' }),
      )
      .exactOptional(),
    logTail: z
      .intersection(
        LogTailSchema,
        z
          .any()
          .meta({
            description:
              '<p>The last portion of the diagnostic log.</p> <p>If available, CodeDeploy returns up to the last 4 KB of the diagnostic log.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Diagnostic information about executable scripts that are part of a deployment.',
  })

export type Diagnostics = z.infer<typeof DiagnosticsSchema>

export const LifecycleEventStatusSchema = z.enum([
  'Pending',
  'InProgress',
  'Succeeded',
  'Failed',
  'Skipped',
  'Unknown',
])

export type LifecycleEventStatus = z.infer<typeof LifecycleEventStatusSchema>

export const LifecycleEventSchema = z
  .object({
    lifecycleEventName: z
      .intersection(
        LifecycleEventNameSchema,
        z
          .any()
          .meta({
            description:
              'The deployment lifecycle event name, such as <code>ApplicationStop</code>, <code>BeforeInstall</code>, <code>AfterInstall</code>, <code>ApplicationStart</code>, or <code>ValidateService</code>.',
          }),
      )
      .exactOptional(),
    diagnostics: z
      .intersection(
        DiagnosticsSchema,
        z
          .any()
          .meta({ description: 'Diagnostic information about the deployment lifecycle event.' }),
      )
      .exactOptional(),
    startTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'A timestamp that indicates when the deployment lifecycle event started.',
          }),
      )
      .exactOptional(),
    endTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'A timestamp that indicates when the deployment lifecycle event ended.',
          }),
      )
      .exactOptional(),
    status: z
      .intersection(
        LifecycleEventStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The deployment lifecycle event status:</p> <ul> <li> <p>Pending: The deployment lifecycle event is pending.</p> </li> <li> <p>InProgress: The deployment lifecycle event is in progress.</p> </li> <li> <p>Succeeded: The deployment lifecycle event ran successfully.</p> </li> <li> <p>Failed: The deployment lifecycle event has failed.</p> </li> <li> <p>Skipped: The deployment lifecycle event has been skipped.</p> </li> <li> <p>Unknown: The deployment lifecycle event is unknown.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a deployment lifecycle event.' })

export type LifecycleEvent = z.infer<typeof LifecycleEventSchema>

export const LifecycleEventListSchema = z.array(LifecycleEventSchema)

export type LifecycleEventList = z.infer<typeof LifecycleEventListSchema>

export const InstanceTypeSchema = z.enum(['Blue', 'Green'])

export type InstanceType = z.infer<typeof InstanceTypeSchema>

export const InstanceSummarySchema = z
  .object({
    deploymentId: z
      .intersection(
        DeploymentIdSchema,
        z.any().meta({ description: ' The unique ID of a deployment. ' }),
      )
      .exactOptional(),
    instanceId: z
      .intersection(InstanceIdSchema, z.any().meta({ description: 'The instance ID.' }))
      .exactOptional(),
    status: z
      .intersection(
        InstanceStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The deployment status for this instance:</p> <ul> <li> <p> <code>Pending</code>: The deployment is pending for this instance.</p> </li> <li> <p> <code>In Progress</code>: The deployment is in progress for this instance.</p> </li> <li> <p> <code>Succeeded</code>: The deployment has succeeded for this instance.</p> </li> <li> <p> <code>Failed</code>: The deployment has failed for this instance.</p> </li> <li> <p> <code>Skipped</code>: The deployment has been skipped for this instance.</p> </li> <li> <p> <code>Unknown</code>: The deployment status is unknown for this instance.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    lastUpdatedAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'A timestamp that indicates when the instance information was last updated.',
          }),
      )
      .exactOptional(),
    lifecycleEvents: z
      .intersection(
        LifecycleEventListSchema,
        z.any().meta({ description: 'A list of lifecycle events for this instance.' }),
      )
      .exactOptional(),
    instanceType: z
      .intersection(
        InstanceTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Information about which environment an instance belongs to in a blue/green deployment.</p> <ul> <li> <p>BLUE: The instance is part of the original environment.</p> </li> <li> <p>GREEN: The instance is part of the replacement environment.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about an instance in a deployment.InstanceSummary is deprecated, use DeploymentTarget instead.',
    deprecated: true,
  })

export type InstanceSummary = z.infer<typeof InstanceSummarySchema>

export const InstanceSummaryListSchema = z.array(InstanceSummarySchema)

export type InstanceSummaryList = z.infer<typeof InstanceSummaryListSchema>

export const BatchGetDeploymentInstancesOutputSchema = z
  .object({
    instancesSummary: z
      .intersection(
        InstanceSummaryListSchema,
        z.any().meta({ description: 'Information about the instance.' }),
      )
      .exactOptional(),
    errorMessage: z
      .intersection(
        ErrorMessageSchema,
        z
          .any()
          .meta({
            description: 'Information about errors that might have occurred during the API call.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the output of a <code>BatchGetDeploymentInstances</code> operation.',
  })

export type BatchGetDeploymentInstancesOutput = z.infer<
  typeof BatchGetDeploymentInstancesOutputSchema
>

export const InstancesListSchema = z.array(InstanceIdSchema)

export type InstancesList = z.infer<typeof InstancesListSchema>

export const BatchGetDeploymentInstancesInputSchema = z
  .object({
    deploymentId: z.intersection(
      DeploymentIdSchema,
      z.any().meta({ description: ' The unique ID of a deployment. ' }),
    ),
    instanceIds: z.intersection(
      InstancesListSchema,
      z
        .any()
        .meta({
          description:
            'The unique IDs of instances used in the deployment. The maximum number of instance IDs you can specify is 25.',
        }),
    ),
  })
  .meta({
    description: ' Represents the input of a <code>BatchGetDeploymentInstances</code> operation. ',
  })

export type BatchGetDeploymentInstancesInput = z.infer<
  typeof BatchGetDeploymentInstancesInputSchema
>

export const DeploymentIdRequiredExceptionSchema = z.any()

export type DeploymentIdRequiredException = z.infer<typeof DeploymentIdRequiredExceptionSchema>

export const DeploymentDoesNotExistExceptionSchema = z.any()

export type DeploymentDoesNotExistException = z.infer<typeof DeploymentDoesNotExistExceptionSchema>

export const InstanceIdRequiredExceptionSchema = z.any()

export type InstanceIdRequiredException = z.infer<typeof InstanceIdRequiredExceptionSchema>

export const InvalidDeploymentIdExceptionSchema = z.any()

export type InvalidDeploymentIdException = z.infer<typeof InvalidDeploymentIdExceptionSchema>

export const InvalidComputePlatformExceptionSchema = z.any()

export type InvalidComputePlatformException = z.infer<typeof InvalidComputePlatformExceptionSchema>

export const DeploymentTargetTypeSchema = z.enum([
  'InstanceTarget',
  'LambdaTarget',
  'ECSTarget',
  'CloudFormationTarget',
])

export type DeploymentTargetType = z.infer<typeof DeploymentTargetTypeSchema>

export const TargetIdSchema = z.string()

export type TargetId = z.infer<typeof TargetIdSchema>

export const TargetArnSchema = z.string()

export type TargetArn = z.infer<typeof TargetArnSchema>

export const TargetStatusSchema = z.enum([
  'Pending',
  'InProgress',
  'Succeeded',
  'Failed',
  'Skipped',
  'Unknown',
  'Ready',
])

export type TargetStatus = z.infer<typeof TargetStatusSchema>

export const TimeSchema = z.iso.datetime({ offset: true })

export type Time = z.infer<typeof TimeSchema>

export const TargetLabelSchema = z.enum(['Blue', 'Green'])

export type TargetLabel = z.infer<typeof TargetLabelSchema>

export const InstanceTargetSchema = z
  .object({
    deploymentId: z
      .intersection(
        DeploymentIdSchema,
        z.any().meta({ description: ' The unique ID of a deployment. ' }),
      )
      .exactOptional(),
    targetId: z
      .intersection(
        TargetIdSchema,
        z
          .any()
          .meta({
            description:
              ' The unique ID of a deployment target that has a type of <code>instanceTarget</code>. ',
          }),
      )
      .exactOptional(),
    targetArn: z
      .intersection(
        TargetArnSchema,
        z.any().meta({ description: ' The Amazon Resource Name (ARN) of the target. ' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        TargetStatusSchema,
        z
          .any()
          .meta({ description: " The status an EC2/On-premises deployment's target instance. " }),
      )
      .exactOptional(),
    lastUpdatedAt: z
      .intersection(
        TimeSchema,
        z
          .any()
          .meta({
            description:
              ' The date and time when the target instance was updated by a deployment. ',
          }),
      )
      .exactOptional(),
    lifecycleEvents: z
      .intersection(
        LifecycleEventListSchema,
        z
          .any()
          .meta({
            description: ' The lifecycle events of the deployment to this target instance. ',
          }),
      )
      .exactOptional(),
    instanceLabel: z
      .intersection(
        TargetLabelSchema,
        z
          .any()
          .meta({
            description:
              ' A label that identifies whether the instance is an original target (<code>BLUE</code>) or a replacement target (<code>GREEN</code>). ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' A target Amazon EC2 or on-premises instance during a deployment that uses the EC2/On-premises compute platform. ',
  })

export type InstanceTarget = z.infer<typeof InstanceTargetSchema>

export const LambdaFunctionNameSchema = z.string()

export type LambdaFunctionName = z.infer<typeof LambdaFunctionNameSchema>

export const LambdaFunctionAliasSchema = z.string()

export type LambdaFunctionAlias = z.infer<typeof LambdaFunctionAliasSchema>

export const VersionSchema = z.string()

export type Version = z.infer<typeof VersionSchema>

export const TrafficWeightSchema = z.number()

export type TrafficWeight = z.infer<typeof TrafficWeightSchema>

export const LambdaFunctionInfoSchema = z
  .object({
    functionName: z
      .intersection(
        LambdaFunctionNameSchema,
        z.any().meta({ description: ' The name of a Lambda function. ' }),
      )
      .exactOptional(),
    functionAlias: z
      .intersection(
        LambdaFunctionAliasSchema,
        z
          .any()
          .meta({
            description:
              ' The alias of a Lambda function. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/aliases-intro.html">Lambda Function Aliases</a> in the <i>Lambda Developer Guide</i>.',
          }),
      )
      .exactOptional(),
    currentVersion: z
      .intersection(
        VersionSchema,
        z
          .any()
          .meta({
            description: ' The version of a Lambda function that production traffic points to. ',
          }),
      )
      .exactOptional(),
    targetVersion: z
      .intersection(
        VersionSchema,
        z
          .any()
          .meta({
            description:
              ' The version of a Lambda function that production traffic points to after the Lambda function is deployed. ',
          }),
      )
      .exactOptional(),
    targetVersionWeight: z
      .intersection(
        TrafficWeightSchema,
        z
          .any()
          .meta({
            description:
              ' The percentage of production traffic that the target version of a Lambda function receives. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Information about a Lambda function specified in a deployment. ' })

export type LambdaFunctionInfo = z.infer<typeof LambdaFunctionInfoSchema>

export const LambdaTargetSchema = z
  .object({
    deploymentId: z
      .intersection(
        DeploymentIdSchema,
        z.any().meta({ description: ' The unique ID of a deployment. ' }),
      )
      .exactOptional(),
    targetId: z
      .intersection(
        TargetIdSchema,
        z
          .any()
          .meta({
            description:
              ' The unique ID of a deployment target that has a type of <code>lambdaTarget</code>. ',
          }),
      )
      .exactOptional(),
    targetArn: z
      .intersection(
        TargetArnSchema,
        z.any().meta({ description: ' The Amazon Resource Name (ARN) of the target. ' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        TargetStatusSchema,
        z
          .any()
          .meta({ description: " The status an Lambda deployment's target Lambda function. " }),
      )
      .exactOptional(),
    lastUpdatedAt: z
      .intersection(
        TimeSchema,
        z
          .any()
          .meta({
            description:
              ' The date and time when the target Lambda function was updated by a deployment. ',
          }),
      )
      .exactOptional(),
    lifecycleEvents: z
      .intersection(
        LifecycleEventListSchema,
        z
          .any()
          .meta({
            description: ' The lifecycle events of the deployment to this target Lambda function. ',
          }),
      )
      .exactOptional(),
    lambdaFunctionInfo: z
      .intersection(
        LambdaFunctionInfoSchema,
        z
          .any()
          .meta({
            description:
              ' A <code>LambdaFunctionInfo</code> object that describes a target Lambda function. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: ' Information about the target Lambda function during an Lambda deployment. ',
  })

export type LambdaTarget = z.infer<typeof LambdaTargetSchema>

export const ECSTaskSetIdentifierSchema = z.string()

export type ECSTaskSetIdentifier = z.infer<typeof ECSTaskSetIdentifierSchema>

export const ECSTaskSetCountSchema = z.int()

export type ECSTaskSetCount = z.infer<typeof ECSTaskSetCountSchema>

export const ECSTaskSetStatusSchema = z.string()

export type ECSTaskSetStatus = z.infer<typeof ECSTaskSetStatusSchema>

export const ECSTaskSetSchema = z
  .object({
    identifer: z
      .intersection(
        ECSTaskSetIdentifierSchema,
        z.any().meta({ description: ' A unique ID of an <code>ECSTaskSet</code>. ' }),
      )
      .exactOptional(),
    desiredCount: z
      .intersection(
        ECSTaskSetCountSchema,
        z
          .any()
          .meta({
            description:
              ' The number of tasks in a task set. During a deployment that uses the Amazon ECS compute type, CodeDeploy instructs Amazon ECS to create a new task set and uses this value to determine how many tasks to create. After the updated task set is created, CodeDeploy shifts traffic to the new task set. ',
          }),
      )
      .exactOptional(),
    pendingCount: z
      .intersection(
        ECSTaskSetCountSchema,
        z
          .any()
          .meta({
            description:
              ' The number of tasks in the task set that are in the <code>PENDING</code> status during an Amazon ECS deployment. A task in the <code>PENDING</code> state is preparing to enter the <code>RUNNING</code> state. A task set enters the <code>PENDING</code> status when it launches for the first time, or when it is restarted after being in the <code>STOPPED</code> state. ',
          }),
      )
      .exactOptional(),
    runningCount: z
      .intersection(
        ECSTaskSetCountSchema,
        z
          .any()
          .meta({
            description:
              ' The number of tasks in the task set that are in the <code>RUNNING</code> status during an Amazon ECS deployment. A task in the <code>RUNNING</code> state is running and ready for use. ',
          }),
      )
      .exactOptional(),
    status: z
      .intersection(
        ECSTaskSetStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p> The status of the task set. There are three valid task set statuses: </p> <ul> <li> <p> <code>PRIMARY</code>: Indicates the task set is serving production traffic. </p> </li> <li> <p> <code>ACTIVE</code>: Indicates the task set is not serving production traffic. </p> </li> <li> <p> <code>DRAINING</code>: Indicates the tasks in the task set are being stopped and their corresponding targets are being deregistered from their target group. </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    trafficWeight: z
      .intersection(
        TrafficWeightSchema,
        z.any().meta({ description: ' The percentage of traffic served by this task set. ' }),
      )
      .exactOptional(),
    targetGroup: z
      .intersection(
        TargetGroupInfoSchema,
        z
          .any()
          .meta({
            description:
              ' The target group associated with the task set. The target group is used by CodeDeploy to manage traffic to a task set. ',
          }),
      )
      .exactOptional(),
    taskSetLabel: z
      .intersection(
        TargetLabelSchema,
        z
          .any()
          .meta({
            description:
              ' A label that identifies whether the ECS task set is an original target (<code>BLUE</code>) or a replacement target (<code>GREEN</code>). ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Information about a set of Amazon ECS tasks in an CodeDeploy deployment. An Amazon ECS task set includes details such as the desired number of tasks, how many tasks are running, and whether the task set serves production traffic. An CodeDeploy application that uses the Amazon ECS compute platform deploys a containerized application in an Amazon ECS service as a task set. ',
  })

export type ECSTaskSet = z.infer<typeof ECSTaskSetSchema>

export const ECSTaskSetListSchema = z.array(ECSTaskSetSchema)

export type ECSTaskSetList = z.infer<typeof ECSTaskSetListSchema>

export const ECSTargetSchema = z
  .object({
    deploymentId: z
      .intersection(
        DeploymentIdSchema,
        z.any().meta({ description: ' The unique ID of a deployment. ' }),
      )
      .exactOptional(),
    targetId: z
      .intersection(
        TargetIdSchema,
        z
          .any()
          .meta({
            description:
              ' The unique ID of a deployment target that has a type of <code>ecsTarget</code>. ',
          }),
      )
      .exactOptional(),
    targetArn: z
      .intersection(
        TargetArnSchema,
        z.any().meta({ description: ' The Amazon Resource Name (ARN) of the target. ' }),
      )
      .exactOptional(),
    lastUpdatedAt: z
      .intersection(
        TimeSchema,
        z
          .any()
          .meta({
            description:
              ' The date and time when the target Amazon ECS application was updated by a deployment. ',
          }),
      )
      .exactOptional(),
    lifecycleEvents: z
      .intersection(
        LifecycleEventListSchema,
        z
          .any()
          .meta({
            description:
              ' The lifecycle events of the deployment to this target Amazon ECS application. ',
          }),
      )
      .exactOptional(),
    status: z
      .intersection(
        TargetStatusSchema,
        z
          .any()
          .meta({ description: " The status an Amazon ECS deployment's target ECS application. " }),
      )
      .exactOptional(),
    taskSetsInfo: z
      .intersection(
        ECSTaskSetListSchema,
        z
          .any()
          .meta({
            description: ' The <code>ECSTaskSet</code> objects associated with the ECS target. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Information about the target of an Amazon ECS deployment. ' })

export type ECSTarget = z.infer<typeof ECSTargetSchema>

export const CloudFormationResourceTypeSchema = z.string()

export type CloudFormationResourceType = z.infer<typeof CloudFormationResourceTypeSchema>

export const CloudFormationTargetSchema = z
  .object({
    deploymentId: z
      .intersection(
        DeploymentIdSchema,
        z.any().meta({ description: 'The unique ID of an CloudFormation blue/green deployment.' }),
      )
      .exactOptional(),
    targetId: z
      .intersection(
        TargetIdSchema,
        z
          .any()
          .meta({
            description:
              ' The unique ID of a deployment target that has a type of <code>CloudFormationTarget</code>. ',
          }),
      )
      .exactOptional(),
    lastUpdatedAt: z
      .intersection(
        TimeSchema,
        z
          .any()
          .meta({
            description:
              ' The date and time when the target application was updated by an CloudFormation blue/green deployment. ',
          }),
      )
      .exactOptional(),
    lifecycleEvents: z
      .intersection(
        LifecycleEventListSchema,
        z
          .any()
          .meta({
            description:
              ' The lifecycle events of the CloudFormation blue/green deployment to this target application. ',
          }),
      )
      .exactOptional(),
    status: z
      .intersection(
        TargetStatusSchema,
        z
          .any()
          .meta({
            description:
              " The status of an CloudFormation blue/green deployment's target application. ",
          }),
      )
      .exactOptional(),
    resourceType: z
      .intersection(
        CloudFormationResourceTypeSchema,
        z
          .any()
          .meta({ description: 'The resource type for the CloudFormation blue/green deployment.' }),
      )
      .exactOptional(),
    targetVersionWeight: z
      .intersection(
        TrafficWeightSchema,
        z
          .any()
          .meta({
            description:
              'The percentage of production traffic that the target version of an CloudFormation blue/green deployment receives.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Information about the target to be updated by an CloudFormation blue/green deployment. This target type is used for all deployments initiated by a CloudFormation stack update.',
  })

export type CloudFormationTarget = z.infer<typeof CloudFormationTargetSchema>

export const DeploymentTargetSchema = z
  .object({
    deploymentTargetType: z
      .intersection(
        DeploymentTargetTypeSchema,
        z
          .any()
          .meta({
            description:
              "The deployment type that is specific to the deployment's compute platform or deployments initiated by a CloudFormation stack update.",
          }),
      )
      .exactOptional(),
    instanceTarget: z
      .intersection(
        InstanceTargetSchema,
        z
          .any()
          .meta({
            description:
              ' Information about the target for a deployment that uses the EC2/On-premises compute platform. ',
          }),
      )
      .exactOptional(),
    lambdaTarget: z
      .intersection(
        LambdaTargetSchema,
        z
          .any()
          .meta({
            description:
              ' Information about the target for a deployment that uses the Lambda compute platform. ',
          }),
      )
      .exactOptional(),
    ecsTarget: z
      .intersection(
        ECSTargetSchema,
        z
          .any()
          .meta({
            description:
              ' Information about the target for a deployment that uses the Amazon ECS compute platform. ',
          }),
      )
      .exactOptional(),
    cloudFormationTarget: CloudFormationTargetSchema.exactOptional(),
  })
  .meta({ description: ' Information about the deployment target. ' })

export type DeploymentTarget = z.infer<typeof DeploymentTargetSchema>

export const DeploymentTargetListSchema = z.array(DeploymentTargetSchema)

export type DeploymentTargetList = z.infer<typeof DeploymentTargetListSchema>

export const BatchGetDeploymentTargetsOutputSchema = z.object({
  deploymentTargets: z
    .intersection(
      DeploymentTargetListSchema,
      z
        .any()
        .meta({
          description:
            "<p> A list of target objects for a deployment. Each target object contains details about the target, such as its status and lifecycle events. The type of the target objects depends on the deployment' compute platform. </p> <ul> <li> <p> <b>EC2/On-premises</b>: Each target object is an Amazon EC2 or on-premises instance. </p> </li> <li> <p> <b>Lambda</b>: The target object is a specific version of an Lambda function. </p> </li> <li> <p> <b>Amazon ECS</b>: The target object is an Amazon ECS service. </p> </li> <li> <p> <b>CloudFormation</b>: The target object is an CloudFormation blue/green deployment. </p> </li> </ul>",
        }),
    )
    .exactOptional(),
})

export type BatchGetDeploymentTargetsOutput = z.infer<typeof BatchGetDeploymentTargetsOutputSchema>

export const TargetIdListSchema = z.array(TargetIdSchema)

export type TargetIdList = z.infer<typeof TargetIdListSchema>

export const BatchGetDeploymentTargetsInputSchema = z.object({
  deploymentId: z
    .intersection(
      DeploymentIdSchema,
      z.any().meta({ description: ' The unique ID of a deployment. ' }),
    )
    .exactOptional(),
  targetIds: z
    .intersection(
      TargetIdListSchema,
      z
        .any()
        .meta({
          description:
            '<p> The unique IDs of the deployment targets. The compute platform of the deployment determines the type of the targets and their formats. The maximum number of deployment target IDs you can specify is 25.</p> <ul> <li> <p> For deployments that use the EC2/On-premises compute platform, the target IDs are Amazon EC2 or on-premises instances IDs, and their target type is <code>instanceTarget</code>. </p> </li> <li> <p> For deployments that use the Lambda compute platform, the target IDs are the names of Lambda functions, and their target type is <code>instanceTarget</code>. </p> </li> <li> <p> For deployments that use the Amazon ECS compute platform, the target IDs are pairs of Amazon ECS clusters and services specified using the format <code>&lt;clustername&gt;:&lt;servicename&gt;</code>. Their target type is <code>ecsTarget</code>. </p> </li> <li> <p> For deployments that are deployed with CloudFormation, the target IDs are CloudFormation stack IDs. Their target type is <code>cloudFormationTarget</code>. </p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type BatchGetDeploymentTargetsInput = z.infer<typeof BatchGetDeploymentTargetsInputSchema>

export const DeploymentNotStartedExceptionSchema = z.any()

export type DeploymentNotStartedException = z.infer<typeof DeploymentNotStartedExceptionSchema>

export const DeploymentTargetIdRequiredExceptionSchema = z.any()

export type DeploymentTargetIdRequiredException = z.infer<
  typeof DeploymentTargetIdRequiredExceptionSchema
>

export const InvalidDeploymentTargetIdExceptionSchema = z.any()

export type InvalidDeploymentTargetIdException = z.infer<
  typeof InvalidDeploymentTargetIdExceptionSchema
>

export const DeploymentTargetDoesNotExistExceptionSchema = z.any()

export type DeploymentTargetDoesNotExistException = z.infer<
  typeof DeploymentTargetDoesNotExistExceptionSchema
>

export const DeploymentTargetListSizeExceededExceptionSchema = z.any()

export type DeploymentTargetListSizeExceededException = z.infer<
  typeof DeploymentTargetListSizeExceededExceptionSchema
>

export const InstanceDoesNotExistExceptionSchema = z.any()

export type InstanceDoesNotExistException = z.infer<typeof InstanceDoesNotExistExceptionSchema>

export const ErrorCodeSchema = z.enum([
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
])

export type ErrorCode = z.infer<typeof ErrorCodeSchema>

export const ErrorInformationSchema = z
  .object({
    code: z
      .intersection(
        ErrorCodeSchema,
        z
          .any()
          .meta({
            description:
              '<p>For more information, see <a href="https://docs.aws.amazon.com/codedeploy/latest/userguide/error-codes.html">Error Codes for CodeDeploy</a> in the <a href="https://docs.aws.amazon.com/codedeploy/latest/userguide">CodeDeploy User Guide</a>.</p> <p>The error code:</p> <ul> <li> <p>APPLICATION_MISSING: The application was missing. This error code is most likely raised if the application is deleted after the deployment is created, but before it is started.</p> </li> <li> <p>DEPLOYMENT_GROUP_MISSING: The deployment group was missing. This error code is most likely raised if the deployment group is deleted after the deployment is created, but before it is started.</p> </li> <li> <p>HEALTH_CONSTRAINTS: The deployment failed on too many instances to be successfully deployed within the instance health constraints specified.</p> </li> <li> <p>HEALTH_CONSTRAINTS_INVALID: The revision cannot be successfully deployed within the instance health constraints specified.</p> </li> <li> <p>IAM_ROLE_MISSING: The service role cannot be accessed.</p> </li> <li> <p>IAM_ROLE_PERMISSIONS: The service role does not have the correct permissions.</p> </li> <li> <p>INTERNAL_ERROR: There was an internal error.</p> </li> <li> <p>NO_EC2_SUBSCRIPTION: The calling account is not subscribed to Amazon EC2.</p> </li> <li> <p>NO_INSTANCES: No instances were specified, or no instances can be found.</p> </li> <li> <p>OVER_MAX_INSTANCES: The maximum number of instances was exceeded.</p> </li> <li> <p>THROTTLED: The operation was throttled because the calling account exceeded the throttling limits of one or more Amazon Web Services services.</p> </li> <li> <p>TIMEOUT: The deployment has timed out.</p> </li> <li> <p>REVISION_MISSING: The revision ID was missing. This error code is most likely raised if the revision is deleted after the deployment is created, but before it is started.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    message: z
      .intersection(
        ErrorMessageSchema,
        z.any().meta({ description: 'An accompanying error message.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a deployment error.' })

export type ErrorInformation = z.infer<typeof ErrorInformationSchema>

export const InstanceCountSchema = z.int()

export type InstanceCount = z.infer<typeof InstanceCountSchema>

export const DeploymentOverviewSchema = z
  .object({
    Pending: z
      .intersection(
        InstanceCountSchema,
        z
          .any()
          .meta({ description: 'The number of instances in the deployment in a pending state.' }),
      )
      .exactOptional(),
    InProgress: z
      .intersection(
        InstanceCountSchema,
        z
          .any()
          .meta({ description: 'The number of instances in which the deployment is in progress.' }),
      )
      .exactOptional(),
    Succeeded: z
      .intersection(
        InstanceCountSchema,
        z
          .any()
          .meta({
            description:
              'The number of instances in the deployment to which revisions have been successfully deployed.',
          }),
      )
      .exactOptional(),
    Failed: z
      .intersection(
        InstanceCountSchema,
        z
          .any()
          .meta({ description: 'The number of instances in the deployment in a failed state.' }),
      )
      .exactOptional(),
    Skipped: z
      .intersection(
        InstanceCountSchema,
        z
          .any()
          .meta({ description: 'The number of instances in the deployment in a skipped state.' }),
      )
      .exactOptional(),
    Ready: z
      .intersection(
        InstanceCountSchema,
        z
          .any()
          .meta({
            description:
              'The number of instances in a replacement environment ready to receive traffic in a blue/green deployment.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Information about the deployment status of the instances in the deployment.',
  })

export type DeploymentOverview = z.infer<typeof DeploymentOverviewSchema>

export const DeploymentCreatorSchema = z.enum([
  'user',
  'autoscaling',
  'codeDeployRollback',
  'CodeDeploy',
  'CodeDeployAutoUpdate',
  'CloudFormation',
  'CloudFormationRollback',
])

export type DeploymentCreator = z.infer<typeof DeploymentCreatorSchema>

export const RollbackInfoSchema = z
  .object({
    rollbackDeploymentId: z
      .intersection(
        DeploymentIdSchema,
        z.any().meta({ description: 'The ID of the deployment rollback.' }),
      )
      .exactOptional(),
    rollbackTriggeringDeploymentId: z
      .intersection(
        DeploymentIdSchema,
        z
          .any()
          .meta({
            description:
              'The deployment ID of the deployment that was underway and triggered a rollback deployment because it failed or was stopped.',
          }),
      )
      .exactOptional(),
    rollbackMessage: z
      .intersection(
        DescriptionSchema,
        z
          .any()
          .meta({
            description:
              "Information that describes the status of a deployment rollback (for example, whether the deployment can't be rolled back, is in progress, failed, or succeeded). ",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a deployment rollback.' })

export type RollbackInfo = z.infer<typeof RollbackInfoSchema>

export const AutoScalingGroupNameListSchema = z.array(AutoScalingGroupNameSchema)

export type AutoScalingGroupNameList = z.infer<typeof AutoScalingGroupNameListSchema>

export const TargetInstancesSchema = z
  .object({
    tagFilters: z
      .intersection(
        EC2TagFilterListSchema,
        z
          .any()
          .meta({
            description:
              'The tag filter key, type, and value used to identify Amazon EC2 instances in a replacement environment for a blue/green deployment. Cannot be used in the same call as <code>ec2TagSet</code>.',
          }),
      )
      .exactOptional(),
    autoScalingGroups: z
      .intersection(
        AutoScalingGroupNameListSchema,
        z
          .any()
          .meta({
            description:
              'The names of one or more Auto Scaling groups to identify a replacement environment for a blue/green deployment.',
          }),
      )
      .exactOptional(),
    ec2TagSet: z
      .intersection(
        EC2TagSetSchema,
        z
          .any()
          .meta({
            description:
              'Information about the groups of Amazon EC2 instance tags that an instance must be identified by in order for it to be included in the replacement environment for a blue/green deployment. Cannot be used in the same call as <code>tagFilters</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about the instances to be used in the replacement environment in a blue/green deployment.',
  })

export type TargetInstances = z.infer<typeof TargetInstancesSchema>

export const AdditionalDeploymentStatusInfoSchema = z
  .string()
  .meta({
    description:
      'AdditionalDeploymentStatusInfo is deprecated, use DeploymentStatusMessageList instead.',
    deprecated: true,
  })

export type AdditionalDeploymentStatusInfo = z.infer<typeof AdditionalDeploymentStatusInfoSchema>

export const FileExistsBehaviorSchema = z.enum(['DISALLOW', 'OVERWRITE', 'RETAIN'])

export type FileExistsBehavior = z.infer<typeof FileExistsBehaviorSchema>

export const DeploymentStatusMessageListSchema = z.array(ErrorMessageSchema)

export type DeploymentStatusMessageList = z.infer<typeof DeploymentStatusMessageListSchema>

export const ExternalIdSchema = z.string()

export type ExternalId = z.infer<typeof ExternalIdSchema>

export const DeploymentsListSchema = z.array(DeploymentIdSchema)

export type DeploymentsList = z.infer<typeof DeploymentsListSchema>

export const RelatedDeploymentsSchema = z
  .object({
    autoUpdateOutdatedInstancesRootDeploymentId: z
      .intersection(
        DeploymentIdSchema,
        z
          .any()
          .meta({
            description: 'The deployment ID of the root deployment that triggered this deployment.',
          }),
      )
      .exactOptional(),
    autoUpdateOutdatedInstancesDeploymentIds: z
      .intersection(
        DeploymentsListSchema,
        z
          .any()
          .meta({
            description:
              "The deployment IDs of 'auto-update outdated instances' deployments triggered by this deployment.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about deployments related to the specified deployment.' })

export type RelatedDeployments = z.infer<typeof RelatedDeploymentsSchema>

export const DeploymentInfoSchema = z
  .object({
    applicationName: z
      .intersection(ApplicationNameSchema, z.any().meta({ description: 'The application name.' }))
      .exactOptional(),
    deploymentGroupName: z
      .intersection(
        DeploymentGroupNameSchema,
        z.any().meta({ description: ' The deployment group name. ' }),
      )
      .exactOptional(),
    deploymentConfigName: z
      .intersection(
        DeploymentConfigNameSchema,
        z.any().meta({ description: ' The deployment configuration name. ' }),
      )
      .exactOptional(),
    deploymentId: z
      .intersection(
        DeploymentIdSchema,
        z.any().meta({ description: ' The unique ID of a deployment. ' }),
      )
      .exactOptional(),
    previousRevision: z
      .intersection(
        RevisionLocationSchema,
        z
          .any()
          .meta({
            description:
              'Information about the application revision that was deployed to the deployment group before the most recent successful deployment.',
          }),
      )
      .exactOptional(),
    revision: z
      .intersection(
        RevisionLocationSchema,
        z
          .any()
          .meta({
            description:
              'Information about the location of stored application artifacts and the service from which to retrieve them.',
          }),
      )
      .exactOptional(),
    status: z
      .intersection(
        DeploymentStatusSchema,
        z.any().meta({ description: 'The current state of the deployment as a whole.' }),
      )
      .exactOptional(),
    errorInformation: z
      .intersection(
        ErrorInformationSchema,
        z
          .any()
          .meta({ description: 'Information about any error associated with this deployment.' }),
      )
      .exactOptional(),
    createTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'A timestamp that indicates when the deployment was created.' }),
      )
      .exactOptional(),
    startTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              '<p>A timestamp that indicates when the deployment was deployed to the deployment group.</p> <p>In some cases, the reported value of the start time might be later than the complete time. This is due to differences in the clock settings of backend servers that participate in the deployment process.</p>',
          }),
      )
      .exactOptional(),
    completeTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'A timestamp that indicates when the deployment was complete.' }),
      )
      .exactOptional(),
    deploymentOverview: z
      .intersection(
        DeploymentOverviewSchema,
        z
          .any()
          .meta({
            description: 'A summary of the deployment status of the instances in the deployment.',
          }),
      )
      .exactOptional(),
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'A comment about the deployment.' }),
      )
      .exactOptional(),
    creator: z
      .intersection(
        DeploymentCreatorSchema,
        z
          .any()
          .meta({
            description:
              '<p>The means by which the deployment was created:</p> <ul> <li> <p> <code>user</code>: A user created the deployment.</p> </li> <li> <p> <code>autoscaling</code>: Amazon EC2 Auto Scaling created the deployment.</p> </li> <li> <p> <code>codeDeployRollback</code>: A rollback process created the deployment.</p> </li> <li> <p> <code>CodeDeployAutoUpdate</code>: An auto-update process created the deployment when it detected outdated Amazon EC2 instances.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ignoreApplicationStopFailures: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p> If true, then if an <code>ApplicationStop</code>, <code>BeforeBlockTraffic</code>, or <code>AfterBlockTraffic</code> deployment lifecycle event to an instance fails, then the deployment continues to the next deployment lifecycle event. For example, if <code>ApplicationStop</code> fails, the deployment continues with DownloadBundle. If <code>BeforeBlockTraffic</code> fails, the deployment continues with <code>BlockTraffic</code>. If <code>AfterBlockTraffic</code> fails, the deployment continues with <code>ApplicationStop</code>. </p> <p> If false or not specified, then if a lifecycle event fails during a deployment to an instance, that deployment fails. If deployment to that instance is part of an overall deployment and the number of healthy hosts is not less than the minimum number of healthy hosts, then a deployment to the next instance is attempted. </p> <p> During a deployment, the CodeDeploy agent runs the scripts specified for <code>ApplicationStop</code>, <code>BeforeBlockTraffic</code>, and <code>AfterBlockTraffic</code> in the AppSpec file from the previous successful deployment. (All other scripts are run from the AppSpec file in the current deployment.) If one of these scripts contains an error and does not run successfully, the deployment can fail. </p> <p> If the cause of the failure is a script from the last successful deployment that will never run successfully, create a new deployment and use <code>ignoreApplicationStopFailures</code> to specify that the <code>ApplicationStop</code>, <code>BeforeBlockTraffic</code>, and <code>AfterBlockTraffic</code> failures should be ignored. </p>',
          }),
      )
      .exactOptional(),
    autoRollbackConfiguration: z
      .intersection(
        AutoRollbackConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Information about the automatic rollback configuration associated with the deployment.',
          }),
      )
      .exactOptional(),
    updateOutdatedInstancesOnly: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether only instances that are not running the latest application revision are to be deployed to.',
          }),
      )
      .exactOptional(),
    rollbackInfo: z
      .intersection(
        RollbackInfoSchema,
        z.any().meta({ description: 'Information about a deployment rollback.' }),
      )
      .exactOptional(),
    deploymentStyle: z
      .intersection(
        DeploymentStyleSchema,
        z
          .any()
          .meta({
            description:
              'Information about the type of deployment, either in-place or blue/green, you want to run and whether to route deployment traffic behind a load balancer.',
          }),
      )
      .exactOptional(),
    targetInstances: z
      .intersection(
        TargetInstancesSchema,
        z
          .any()
          .meta({
            description:
              'Information about the instances that belong to the replacement environment in a blue/green deployment.',
          }),
      )
      .exactOptional(),
    instanceTerminationWaitTimeStarted: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              "Indicates whether the wait period set for the termination of instances in the original environment has started. Status is 'false' if the KEEP_ALIVE option is specified. Otherwise, 'true' as soon as the termination wait period starts.",
          }),
      )
      .exactOptional(),
    blueGreenDeploymentConfiguration: z
      .intersection(
        BlueGreenDeploymentConfigurationSchema,
        z
          .any()
          .meta({
            description: 'Information about blue/green deployment options for this deployment.',
          }),
      )
      .exactOptional(),
    loadBalancerInfo: z
      .intersection(
        LoadBalancerInfoSchema,
        z
          .any()
          .meta({ description: 'Information about the load balancer used in the deployment.' }),
      )
      .exactOptional(),
    additionalDeploymentStatusInfo: z
      .intersection(
        AdditionalDeploymentStatusInfoSchema,
        z
          .any()
          .meta({
            description:
              'Provides information about the results of a deployment, such as whether instances in the original environment in a blue/green deployment were not terminated.',
          }),
      )
      .exactOptional(),
    fileExistsBehavior: z
      .intersection(
        FileExistsBehaviorSchema,
        z
          .any()
          .meta({
            description:
              "<p>Information about how CodeDeploy handles files that already exist in a deployment target location but weren't part of the previous successful deployment.</p> <ul> <li> <p> <code>DISALLOW</code>: The deployment fails. This is also the default behavior if no option is specified.</p> </li> <li> <p> <code>OVERWRITE</code>: The version of the file from the application revision currently being deployed replaces the version already on the instance.</p> </li> <li> <p> <code>RETAIN</code>: The version of the file already on the instance is kept and used as part of the new deployment.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    deploymentStatusMessages: z
      .intersection(
        DeploymentStatusMessageListSchema,
        z
          .any()
          .meta({
            description: 'Messages that contain information about the status of a deployment.',
          }),
      )
      .exactOptional(),
    computePlatform: z
      .intersection(
        ComputePlatformSchema,
        z
          .any()
          .meta({
            description:
              'The destination platform type for the deployment (<code>Lambda</code>, <code>Server</code>, or <code>ECS</code>).',
          }),
      )
      .exactOptional(),
    externalId: z
      .intersection(
        ExternalIdSchema,
        z
          .any()
          .meta({
            description:
              'The unique ID for an external resource (for example, a CloudFormation stack ID) that is linked to this deployment.',
          }),
      )
      .exactOptional(),
    relatedDeployments: RelatedDeploymentsSchema.exactOptional(),
    overrideAlarmConfiguration: AlarmConfigurationSchema.exactOptional(),
  })
  .meta({ description: 'Information about a deployment.' })

export type DeploymentInfo = z.infer<typeof DeploymentInfoSchema>

export const DeploymentsInfoListSchema = z.array(DeploymentInfoSchema)

export type DeploymentsInfoList = z.infer<typeof DeploymentsInfoListSchema>

export const BatchGetDeploymentsOutputSchema = z
  .object({
    deploymentsInfo: z
      .intersection(
        DeploymentsInfoListSchema,
        z.any().meta({ description: ' Information about the deployments. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Represents the output of a <code>BatchGetDeployments</code> operation. ' })

export type BatchGetDeploymentsOutput = z.infer<typeof BatchGetDeploymentsOutputSchema>

export const BatchGetDeploymentsInputSchema = z
  .object({
    deploymentIds: z.intersection(
      DeploymentsListSchema,
      z
        .any()
        .meta({
          description:
            ' A list of deployment IDs, separated by spaces. The maximum number of deployment IDs you can specify is 25.',
        }),
    ),
  })
  .meta({ description: ' Represents the input of a <code>BatchGetDeployments</code> operation. ' })

export type BatchGetDeploymentsInput = z.infer<typeof BatchGetDeploymentsInputSchema>

export const IamSessionArnSchema = z.string()

export type IamSessionArn = z.infer<typeof IamSessionArnSchema>

export const IamUserArnSchema = z.string()

export type IamUserArn = z.infer<typeof IamUserArnSchema>

export const InstanceArnSchema = z.string()

export type InstanceArn = z.infer<typeof InstanceArnSchema>

export const InstanceInfoSchema = z
  .object({
    instanceName: z
      .intersection(
        InstanceNameSchema,
        z.any().meta({ description: 'The name of the on-premises instance.' }),
      )
      .exactOptional(),
    iamSessionArn: z
      .intersection(
        IamSessionArnSchema,
        z
          .any()
          .meta({
            description: 'The ARN of the IAM session associated with the on-premises instance.',
          }),
      )
      .exactOptional(),
    iamUserArn: z
      .intersection(
        IamUserArnSchema,
        z.any().meta({ description: 'The IAM user ARN associated with the on-premises instance.' }),
      )
      .exactOptional(),
    instanceArn: z
      .intersection(
        InstanceArnSchema,
        z.any().meta({ description: 'The ARN of the on-premises instance.' }),
      )
      .exactOptional(),
    registerTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time at which the on-premises instance was registered.' }),
      )
      .exactOptional(),
    deregisterTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'If the on-premises instance was deregistered, the time at which the on-premises instance was deregistered.',
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({ description: 'The tags currently associated with the on-premises instance.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about an on-premises instance.' })

export type InstanceInfo = z.infer<typeof InstanceInfoSchema>

export const InstanceInfoListSchema = z.array(InstanceInfoSchema)

export type InstanceInfoList = z.infer<typeof InstanceInfoListSchema>

export const BatchGetOnPremisesInstancesOutputSchema = z
  .object({
    instanceInfos: z
      .intersection(
        InstanceInfoListSchema,
        z.any().meta({ description: 'Information about the on-premises instances.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the output of a <code>BatchGetOnPremisesInstances</code> operation.',
  })

export type BatchGetOnPremisesInstancesOutput = z.infer<
  typeof BatchGetOnPremisesInstancesOutputSchema
>

export const BatchGetOnPremisesInstancesInputSchema = z
  .object({
    instanceNames: z.intersection(
      InstanceNameListSchema,
      z
        .any()
        .meta({
          description:
            'The names of the on-premises instances about which to get information. The maximum number of instance names you can specify is 25.',
        }),
    ),
  })
  .meta({
    description: 'Represents the input of a <code>BatchGetOnPremisesInstances</code> operation.',
  })

export type BatchGetOnPremisesInstancesInput = z.infer<
  typeof BatchGetOnPremisesInstancesInputSchema
>

export const DeploymentWaitTypeSchema = z.enum(['READY_WAIT', 'TERMINATION_WAIT'])

export type DeploymentWaitType = z.infer<typeof DeploymentWaitTypeSchema>

export const ContinueDeploymentInputSchema = z.object({
  deploymentId: z
    .intersection(
      DeploymentIdSchema,
      z
        .any()
        .meta({
          description:
            ' The unique ID of a blue/green deployment for which you want to start rerouting traffic to the replacement environment. ',
        }),
    )
    .exactOptional(),
  deploymentWaitType: z
    .intersection(
      DeploymentWaitTypeSchema,
      z
        .any()
        .meta({
          description:
            " The status of the deployment's waiting period. <code>READY_WAIT</code> indicates that the deployment is ready to start shifting traffic. <code>TERMINATION_WAIT</code> indicates that the traffic is shifted, but the original target is not terminated. ",
        }),
    )
    .exactOptional(),
})

export type ContinueDeploymentInput = z.infer<typeof ContinueDeploymentInputSchema>

export const DeploymentAlreadyCompletedExceptionSchema = z.any()

export type DeploymentAlreadyCompletedException = z.infer<
  typeof DeploymentAlreadyCompletedExceptionSchema
>

export const DeploymentIsNotInReadyStateExceptionSchema = z.any()

export type DeploymentIsNotInReadyStateException = z.infer<
  typeof DeploymentIsNotInReadyStateExceptionSchema
>

export const UnsupportedActionForDeploymentTypeExceptionSchema = z.any()

export type UnsupportedActionForDeploymentTypeException = z.infer<
  typeof UnsupportedActionForDeploymentTypeExceptionSchema
>

export const InvalidDeploymentWaitTypeExceptionSchema = z.any()

export type InvalidDeploymentWaitTypeException = z.infer<
  typeof InvalidDeploymentWaitTypeExceptionSchema
>

export const InvalidDeploymentStatusExceptionSchema = z.any()

export type InvalidDeploymentStatusException = z.infer<
  typeof InvalidDeploymentStatusExceptionSchema
>

export const CreateApplicationOutputSchema = z
  .object({
    applicationId: z
      .intersection(ApplicationIdSchema, z.any().meta({ description: 'A unique application ID.' }))
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of a <code>CreateApplication</code> operation.' })

export type CreateApplicationOutput = z.infer<typeof CreateApplicationOutputSchema>

export const CreateApplicationInputSchema = z
  .object({
    applicationName: z.intersection(
      ApplicationNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the application. This name must be unique with the applicable IAM or Amazon Web Services account.',
        }),
    ),
    computePlatform: z
      .intersection(
        ComputePlatformSchema,
        z
          .any()
          .meta({
            description:
              ' The destination platform type for the deployment (<code>Lambda</code>, <code>Server</code>, or <code>ECS</code>).',
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              ' The metadata that you apply to CodeDeploy applications to help you organize and categorize them. Each tag consists of a key and an optional value, both of which you define. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input of a <code>CreateApplication</code> operation.' })

export type CreateApplicationInput = z.infer<typeof CreateApplicationInputSchema>

export const ApplicationAlreadyExistsExceptionSchema = z.any()

export type ApplicationAlreadyExistsException = z.infer<
  typeof ApplicationAlreadyExistsExceptionSchema
>

export const ApplicationLimitExceededExceptionSchema = z.any()

export type ApplicationLimitExceededException = z.infer<
  typeof ApplicationLimitExceededExceptionSchema
>

export const InvalidTagsToAddExceptionSchema = z.any()

export type InvalidTagsToAddException = z.infer<typeof InvalidTagsToAddExceptionSchema>

export const CreateDeploymentOutputSchema = z
  .object({
    deploymentId: z
      .intersection(
        DeploymentIdSchema,
        z.any().meta({ description: ' The unique ID of a deployment. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Represents the output of a <code>CreateDeployment</code> operation. ' })

export type CreateDeploymentOutput = z.infer<typeof CreateDeploymentOutputSchema>

export const CreateDeploymentInputSchema = z
  .object({
    applicationName: z.intersection(
      ApplicationNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of an CodeDeploy application associated with the IAM user or Amazon Web Services account.',
        }),
    ),
    deploymentGroupName: z
      .intersection(
        DeploymentGroupNameSchema,
        z.any().meta({ description: 'The name of the deployment group.' }),
      )
      .exactOptional(),
    revision: z
      .intersection(
        RevisionLocationSchema,
        z.any().meta({ description: ' The type and location of the revision to deploy. ' }),
      )
      .exactOptional(),
    deploymentConfigName: z
      .intersection(
        DeploymentConfigNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of a deployment configuration associated with the IAM user or Amazon Web Services account.</p> <p>If not specified, the value configured in the deployment group is used as the default. If the deployment group does not have a deployment configuration associated with it, <code>CodeDeployDefault</code>.<code>OneAtATime</code> is used by default.</p>',
          }),
      )
      .exactOptional(),
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'A comment about the deployment.' }),
      )
      .exactOptional(),
    ignoreApplicationStopFailures: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p> If true, then if an <code>ApplicationStop</code>, <code>BeforeBlockTraffic</code>, or <code>AfterBlockTraffic</code> deployment lifecycle event to an instance fails, then the deployment continues to the next deployment lifecycle event. For example, if <code>ApplicationStop</code> fails, the deployment continues with <code>DownloadBundle</code>. If <code>BeforeBlockTraffic</code> fails, the deployment continues with <code>BlockTraffic</code>. If <code>AfterBlockTraffic</code> fails, the deployment continues with <code>ApplicationStop</code>. </p> <p> If false or not specified, then if a lifecycle event fails during a deployment to an instance, that deployment fails. If deployment to that instance is part of an overall deployment and the number of healthy hosts is not less than the minimum number of healthy hosts, then a deployment to the next instance is attempted. </p> <p> During a deployment, the CodeDeploy agent runs the scripts specified for <code>ApplicationStop</code>, <code>BeforeBlockTraffic</code>, and <code>AfterBlockTraffic</code> in the AppSpec file from the previous successful deployment. (All other scripts are run from the AppSpec file in the current deployment.) If one of these scripts contains an error and does not run successfully, the deployment can fail. </p> <p> If the cause of the failure is a script from the last successful deployment that will never run successfully, create a new deployment and use <code>ignoreApplicationStopFailures</code> to specify that the <code>ApplicationStop</code>, <code>BeforeBlockTraffic</code>, and <code>AfterBlockTraffic</code> failures should be ignored. </p>',
          }),
      )
      .exactOptional(),
    targetInstances: z
      .intersection(
        TargetInstancesSchema,
        z
          .any()
          .meta({
            description:
              ' Information about the instances that belong to the replacement environment in a blue/green deployment. ',
          }),
      )
      .exactOptional(),
    autoRollbackConfiguration: z
      .intersection(
        AutoRollbackConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Configuration information for an automatic rollback that is added when a deployment is created.',
          }),
      )
      .exactOptional(),
    updateOutdatedInstancesOnly: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              ' Indicates whether to deploy to all instances or only to instances that are not running the latest application revision. ',
          }),
      )
      .exactOptional(),
    fileExistsBehavior: z
      .intersection(
        FileExistsBehaviorSchema,
        z
          .any()
          .meta({
            description:
              "<p>Information about how CodeDeploy handles files that already exist in a deployment target location but weren't part of the previous successful deployment.</p> <p>The <code>fileExistsBehavior</code> parameter takes any of the following values:</p> <ul> <li> <p>DISALLOW: The deployment fails. This is also the default behavior if no option is specified.</p> </li> <li> <p>OVERWRITE: The version of the file from the application revision currently being deployed replaces the version already on the instance.</p> </li> <li> <p>RETAIN: The version of the file already on the instance is kept and used as part of the new deployment.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    overrideAlarmConfiguration: z
      .intersection(
        AlarmConfigurationSchema,
        z
          .any()
          .meta({
            description:
              '<p>Allows you to specify information about alarms associated with a deployment. The alarm configuration that you specify here will override the alarm configuration at the deployment group level. Consider overriding the alarm configuration if you have set up alarms at the deployment group level that are causing deployment failures. In this case, you would call <code>CreateDeployment</code> to create a new deployment that uses a previous application revision that is known to work, and set its alarm configuration to turn off alarm polling. Turning off alarm polling ensures that the new deployment proceeds without being blocked by the alarm that was generated by the previous, failed, deployment.</p> <note> <p>If you specify an <code>overrideAlarmConfiguration</code>, you need the <code>UpdateDeploymentGroup</code> IAM permission when calling <code>CreateDeployment</code>.</p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input of a <code>CreateDeployment</code> operation.' })

export type CreateDeploymentInput = z.infer<typeof CreateDeploymentInputSchema>

export const DeploymentGroupDoesNotExistExceptionSchema = z.any()

export type DeploymentGroupDoesNotExistException = z.infer<
  typeof DeploymentGroupDoesNotExistExceptionSchema
>

export const RevisionDoesNotExistExceptionSchema = z.any()

export type RevisionDoesNotExistException = z.infer<typeof RevisionDoesNotExistExceptionSchema>

export const InvalidDeploymentConfigNameExceptionSchema = z.any()

export type InvalidDeploymentConfigNameException = z.infer<
  typeof InvalidDeploymentConfigNameExceptionSchema
>

export const DescriptionTooLongExceptionSchema = z.any()

export type DescriptionTooLongException = z.infer<typeof DescriptionTooLongExceptionSchema>

export const DeploymentLimitExceededExceptionSchema = z.any()

export type DeploymentLimitExceededException = z.infer<
  typeof DeploymentLimitExceededExceptionSchema
>

export const InvalidTargetInstancesExceptionSchema = z.any()

export type InvalidTargetInstancesException = z.infer<typeof InvalidTargetInstancesExceptionSchema>

export const InvalidAlarmConfigExceptionSchema = z.any()

export type InvalidAlarmConfigException = z.infer<typeof InvalidAlarmConfigExceptionSchema>

export const AlarmsLimitExceededExceptionSchema = z.any()

export type AlarmsLimitExceededException = z.infer<typeof AlarmsLimitExceededExceptionSchema>

export const InvalidAutoRollbackConfigExceptionSchema = z.any()

export type InvalidAutoRollbackConfigException = z.infer<
  typeof InvalidAutoRollbackConfigExceptionSchema
>

export const InvalidLoadBalancerInfoExceptionSchema = z.any()

export type InvalidLoadBalancerInfoException = z.infer<
  typeof InvalidLoadBalancerInfoExceptionSchema
>

export const InvalidFileExistsBehaviorExceptionSchema = z.any()

export type InvalidFileExistsBehaviorException = z.infer<
  typeof InvalidFileExistsBehaviorExceptionSchema
>

export const InvalidRoleExceptionSchema = z.any()

export type InvalidRoleException = z.infer<typeof InvalidRoleExceptionSchema>

export const InvalidAutoScalingGroupExceptionSchema = z.any()

export type InvalidAutoScalingGroupException = z.infer<
  typeof InvalidAutoScalingGroupExceptionSchema
>

export const ThrottlingExceptionSchema = z.any()

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const InvalidUpdateOutdatedInstancesOnlyValueExceptionSchema = z.any()

export type InvalidUpdateOutdatedInstancesOnlyValueException = z.infer<
  typeof InvalidUpdateOutdatedInstancesOnlyValueExceptionSchema
>

export const InvalidIgnoreApplicationStopFailuresValueExceptionSchema = z.any()

export type InvalidIgnoreApplicationStopFailuresValueException = z.infer<
  typeof InvalidIgnoreApplicationStopFailuresValueExceptionSchema
>

export const InvalidGitHubAccountTokenExceptionSchema = z.any()

export type InvalidGitHubAccountTokenException = z.infer<
  typeof InvalidGitHubAccountTokenExceptionSchema
>

export const InvalidTrafficRoutingConfigurationExceptionSchema = z.any()

export type InvalidTrafficRoutingConfigurationException = z.infer<
  typeof InvalidTrafficRoutingConfigurationExceptionSchema
>

export const DeploymentConfigIdSchema = z.string()

export type DeploymentConfigId = z.infer<typeof DeploymentConfigIdSchema>

export const CreateDeploymentConfigOutputSchema = z
  .object({
    deploymentConfigId: z
      .intersection(
        DeploymentConfigIdSchema,
        z.any().meta({ description: 'A unique deployment configuration ID.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the output of a <code>CreateDeploymentConfig</code> operation.',
  })

export type CreateDeploymentConfigOutput = z.infer<typeof CreateDeploymentConfigOutputSchema>

export const MinimumHealthyHostsTypeSchema = z.enum(['HOST_COUNT', 'FLEET_PERCENT'])

export type MinimumHealthyHostsType = z.infer<typeof MinimumHealthyHostsTypeSchema>

export const MinimumHealthyHostsValueSchema = z.int()

export type MinimumHealthyHostsValue = z.infer<typeof MinimumHealthyHostsValueSchema>

export const MinimumHealthyHostsSchema = z
  .object({
    type: z
      .intersection(
        MinimumHealthyHostsTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The minimum healthy instance type:</p> <ul> <li> <p> <code>HOST_COUNT</code>: The minimum number of healthy instances as an absolute value.</p> </li> <li> <p> <code>FLEET_PERCENT</code>: The minimum number of healthy instances as a percentage of the total number of instances in the deployment.</p> </li> </ul> <p>In an example of nine instances, if a HOST_COUNT of six is specified, deploy to up to three instances at a time. The deployment is successful if six or more instances are deployed to successfully. Otherwise, the deployment fails. If a FLEET_PERCENT of 40 is specified, deploy to up to five instances at a time. The deployment is successful if four or more instances are deployed to successfully. Otherwise, the deployment fails.</p> <note> <p>In a call to the <code>GetDeploymentConfig</code>, CodeDeployDefault.OneAtATime returns a minimum healthy instance type of MOST_CONCURRENCY and a value of 1. This means a deployment to only one instance at a time. (You cannot set the type to MOST_CONCURRENCY, only to HOST_COUNT or FLEET_PERCENT.) In addition, with CodeDeployDefault.OneAtATime, CodeDeploy attempts to ensure that all instances but one are kept in a healthy state during the deployment. Although this allows one instance at a time to be taken offline for a new deployment, it also means that if the deployment to the last instance fails, the overall deployment is still successful.</p> </note> <p>For more information, see <a href="https://docs.aws.amazon.com/codedeploy/latest/userguide/instances-health.html">CodeDeploy Instance Health</a> in the <i>CodeDeploy User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    value: z
      .intersection(
        MinimumHealthyHostsValueSchema,
        z.any().meta({ description: 'The minimum healthy instance value.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about minimum healthy instance.' })

export type MinimumHealthyHosts = z.infer<typeof MinimumHealthyHostsSchema>

export const TrafficRoutingTypeSchema = z.enum(['TimeBasedCanary', 'TimeBasedLinear', 'AllAtOnce'])

export type TrafficRoutingType = z.infer<typeof TrafficRoutingTypeSchema>

export const PercentageSchema = z.int()

export type Percentage = z.infer<typeof PercentageSchema>

export const WaitTimeInMinsSchema = z.int()

export type WaitTimeInMins = z.infer<typeof WaitTimeInMinsSchema>

export const TimeBasedCanarySchema = z
  .object({
    canaryPercentage: z
      .intersection(
        PercentageSchema,
        z
          .any()
          .meta({
            description:
              'The percentage of traffic to shift in the first increment of a <code>TimeBasedCanary</code> deployment.',
          }),
      )
      .exactOptional(),
    canaryInterval: z
      .intersection(
        WaitTimeInMinsSchema,
        z
          .any()
          .meta({
            description:
              'The number of minutes between the first and second traffic shifts of a <code>TimeBasedCanary</code> deployment.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "A configuration that shifts traffic from one version of a Lambda function or Amazon ECS task set to another in two increments. The original and target Lambda function versions or ECS task sets are specified in the deployment's AppSpec file.",
  })

export type TimeBasedCanary = z.infer<typeof TimeBasedCanarySchema>

export const TimeBasedLinearSchema = z
  .object({
    linearPercentage: z
      .intersection(
        PercentageSchema,
        z
          .any()
          .meta({
            description:
              'The percentage of traffic that is shifted at the start of each increment of a <code>TimeBasedLinear</code> deployment.',
          }),
      )
      .exactOptional(),
    linearInterval: z
      .intersection(
        WaitTimeInMinsSchema,
        z
          .any()
          .meta({
            description:
              'The number of minutes between each incremental traffic shift of a <code>TimeBasedLinear</code> deployment.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "A configuration that shifts traffic from one version of a Lambda function or ECS task set to another in equal increments, with an equal number of minutes between each increment. The original and target Lambda function versions or ECS task sets are specified in the deployment's AppSpec file.",
  })

export type TimeBasedLinear = z.infer<typeof TimeBasedLinearSchema>

export const TrafficRoutingConfigSchema = z
  .object({
    type: z
      .intersection(
        TrafficRoutingTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of traffic shifting (<code>TimeBasedCanary</code> or <code>TimeBasedLinear</code>) used by a deployment configuration.',
          }),
      )
      .exactOptional(),
    timeBasedCanary: z
      .intersection(
        TimeBasedCanarySchema,
        z
          .any()
          .meta({
            description:
              "A configuration that shifts traffic from one version of a Lambda function or ECS task set to another in two increments. The original and target Lambda function versions or ECS task sets are specified in the deployment's AppSpec file.",
          }),
      )
      .exactOptional(),
    timeBasedLinear: z
      .intersection(
        TimeBasedLinearSchema,
        z
          .any()
          .meta({
            description:
              "A configuration that shifts traffic from one version of a Lambda function or Amazon ECS task set to another in equal increments, with an equal number of minutes between each increment. The original and target Lambda function versions or Amazon ECS task sets are specified in the deployment's AppSpec file.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The configuration that specifies how traffic is shifted from one version of a Lambda function to another version during an Lambda deployment, or from one Amazon ECS task set to another during an Amazon ECS deployment.',
  })

export type TrafficRoutingConfig = z.infer<typeof TrafficRoutingConfigSchema>

export const CreateDeploymentConfigInputSchema = z
  .object({
    deploymentConfigName: z.intersection(
      DeploymentConfigNameSchema,
      z.any().meta({ description: 'The name of the deployment configuration to create.' }),
    ),
    minimumHealthyHosts: z
      .intersection(
        MinimumHealthyHostsSchema,
        z
          .any()
          .meta({
            description:
              '<p>The minimum number of healthy instances that should be available at any time during the deployment. There are two parameters expected in the input: type and value.</p> <p>The type parameter takes either of the following values:</p> <ul> <li> <p>HOST_COUNT: The value parameter represents the minimum number of healthy instances as an absolute value.</p> </li> <li> <p>FLEET_PERCENT: The value parameter represents the minimum number of healthy instances as a percentage of the total number of instances in the deployment. If you specify FLEET_PERCENT, at the start of the deployment, CodeDeploy converts the percentage to the equivalent number of instances and rounds up fractional instances.</p> </li> </ul> <p>The value parameter takes an integer.</p> <p>For example, to set a minimum of 95% healthy instance, specify a type of FLEET_PERCENT and a value of 95.</p>',
          }),
      )
      .exactOptional(),
    trafficRoutingConfig: z
      .intersection(
        TrafficRoutingConfigSchema,
        z
          .any()
          .meta({
            description: 'The configuration that specifies how the deployment traffic is routed.',
          }),
      )
      .exactOptional(),
    computePlatform: z
      .intersection(
        ComputePlatformSchema,
        z
          .any()
          .meta({
            description:
              'The destination platform type for the deployment (<code>Lambda</code>, <code>Server</code>, or <code>ECS</code>).',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input of a <code>CreateDeploymentConfig</code> operation.' })

export type CreateDeploymentConfigInput = z.infer<typeof CreateDeploymentConfigInputSchema>

export const DeploymentConfigNameRequiredExceptionSchema = z.any()

export type DeploymentConfigNameRequiredException = z.infer<
  typeof DeploymentConfigNameRequiredExceptionSchema
>

export const DeploymentConfigAlreadyExistsExceptionSchema = z.any()

export type DeploymentConfigAlreadyExistsException = z.infer<
  typeof DeploymentConfigAlreadyExistsExceptionSchema
>

export const InvalidMinimumHealthyHostValueExceptionSchema = z.any()

export type InvalidMinimumHealthyHostValueException = z.infer<
  typeof InvalidMinimumHealthyHostValueExceptionSchema
>

export const DeploymentConfigLimitExceededExceptionSchema = z.any()

export type DeploymentConfigLimitExceededException = z.infer<
  typeof DeploymentConfigLimitExceededExceptionSchema
>

export const CreateDeploymentGroupOutputSchema = z
  .object({
    deploymentGroupId: z
      .intersection(
        DeploymentGroupIdSchema,
        z.any().meta({ description: 'A unique deployment group ID.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of a <code>CreateDeploymentGroup</code> operation.' })

export type CreateDeploymentGroupOutput = z.infer<typeof CreateDeploymentGroupOutputSchema>

export const CreateDeploymentGroupInputSchema = z
  .object({
    applicationName: z.intersection(
      ApplicationNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of an CodeDeploy application associated with the IAM user or Amazon Web Services account.',
        }),
    ),
    deploymentGroupName: z.intersection(
      DeploymentGroupNameSchema,
      z
        .any()
        .meta({ description: 'The name of a new deployment group for the specified application.' }),
    ),
    deploymentConfigName: z
      .intersection(
        DeploymentConfigNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>If specified, the deployment configuration name can be either one of the predefined configurations provided with CodeDeploy or a custom deployment configuration that you create by calling the create deployment configuration operation.</p> <p> <code>CodeDeployDefault.OneAtATime</code> is the default deployment configuration. It is used if a configuration isn\'t specified for the deployment or deployment group.</p> <p>For more information about the predefined deployment configurations in CodeDeploy, see <a href="https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html">Working with Deployment Configurations in CodeDeploy</a> in the <i>CodeDeploy User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    ec2TagFilters: z
      .intersection(
        EC2TagFilterListSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon EC2 tags on which to filter. The deployment group includes Amazon EC2 instances with any of the specified tags. Cannot be used in the same call as ec2TagSet.',
          }),
      )
      .exactOptional(),
    onPremisesInstanceTagFilters: z
      .intersection(
        TagFilterListSchema,
        z
          .any()
          .meta({
            description:
              'The on-premises instance tags on which to filter. The deployment group includes on-premises instances with any of the specified tags. Cannot be used in the same call as <code>OnPremisesTagSet</code>.',
          }),
      )
      .exactOptional(),
    autoScalingGroups: z
      .intersection(
        AutoScalingGroupNameListSchema,
        z.any().meta({ description: 'A list of associated Amazon EC2 Auto Scaling groups.' }),
      )
      .exactOptional(),
    serviceRoleArn: z.intersection(
      RoleSchema,
      z
        .any()
        .meta({
          description:
            "A service role Amazon Resource Name (ARN) that allows CodeDeploy to act on the user's behalf when interacting with Amazon Web Services services.",
        }),
    ),
    triggerConfigurations: z
      .intersection(
        TriggerConfigListSchema,
        z
          .any()
          .meta({
            description:
              'Information about triggers to create when the deployment group is created. For examples, see <a href="https://docs.aws.amazon.com/codedeploy/latest/userguide/how-to-notify-sns.html">Create a Trigger for an CodeDeploy Event</a> in the <i>CodeDeploy User Guide</i>.',
          }),
      )
      .exactOptional(),
    alarmConfiguration: z
      .intersection(
        AlarmConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Information to add about Amazon CloudWatch alarms when the deployment group is created.',
          }),
      )
      .exactOptional(),
    autoRollbackConfiguration: z
      .intersection(
        AutoRollbackConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Configuration information for an automatic rollback that is added when a deployment group is created.',
          }),
      )
      .exactOptional(),
    outdatedInstancesStrategy: z
      .intersection(
        OutdatedInstancesStrategySchema,
        z
          .any()
          .meta({
            description:
              "<p>Indicates what happens when new Amazon EC2 instances are launched mid-deployment and do not receive the deployed application revision.</p> <p>If this option is set to <code>UPDATE</code> or is unspecified, CodeDeploy initiates one or more 'auto-update outdated instances' deployments to apply the deployed application revision to the new Amazon EC2 instances.</p> <p>If this option is set to <code>IGNORE</code>, CodeDeploy does not initiate a deployment to update the new Amazon EC2 instances. This may result in instances having different revisions.</p>",
          }),
      )
      .exactOptional(),
    deploymentStyle: z
      .intersection(
        DeploymentStyleSchema,
        z
          .any()
          .meta({
            description:
              'Information about the type of deployment, in-place or blue/green, that you want to run and whether to route deployment traffic behind a load balancer.',
          }),
      )
      .exactOptional(),
    blueGreenDeploymentConfiguration: z
      .intersection(
        BlueGreenDeploymentConfigurationSchema,
        z
          .any()
          .meta({
            description: 'Information about blue/green deployment options for a deployment group.',
          }),
      )
      .exactOptional(),
    loadBalancerInfo: z
      .intersection(
        LoadBalancerInfoSchema,
        z.any().meta({ description: 'Information about the load balancer used in a deployment.' }),
      )
      .exactOptional(),
    ec2TagSet: z
      .intersection(
        EC2TagSetSchema,
        z
          .any()
          .meta({
            description:
              'Information about groups of tags applied to Amazon EC2 instances. The deployment group includes only Amazon EC2 instances identified by all the tag groups. Cannot be used in the same call as <code>ec2TagFilters</code>.',
          }),
      )
      .exactOptional(),
    ecsServices: z
      .intersection(
        ECSServiceListSchema,
        z
          .any()
          .meta({
            description:
              ' The target Amazon ECS services in the deployment group. This applies only to deployment groups that use the Amazon ECS compute platform. A target Amazon ECS service is specified as an Amazon ECS cluster and service name pair using the format <code>&lt;clustername&gt;:&lt;servicename&gt;</code>. ',
          }),
      )
      .exactOptional(),
    onPremisesTagSet: z
      .intersection(
        OnPremisesTagSetSchema,
        z
          .any()
          .meta({
            description:
              'Information about groups of tags applied to on-premises instances. The deployment group includes only on-premises instances identified by all of the tag groups. Cannot be used in the same call as <code>onPremisesInstanceTagFilters</code>.',
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              ' The metadata that you apply to CodeDeploy deployment groups to help you organize and categorize them. Each tag consists of a key and an optional value, both of which you define. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input of a <code>CreateDeploymentGroup</code> operation.' })

export type CreateDeploymentGroupInput = z.infer<typeof CreateDeploymentGroupInputSchema>

export const DeploymentGroupAlreadyExistsExceptionSchema = z.any()

export type DeploymentGroupAlreadyExistsException = z.infer<
  typeof DeploymentGroupAlreadyExistsExceptionSchema
>

export const InvalidEC2TagExceptionSchema = z.any()

export type InvalidEC2TagException = z.infer<typeof InvalidEC2TagExceptionSchema>

export const RoleRequiredExceptionSchema = z.any()

export type RoleRequiredException = z.infer<typeof RoleRequiredExceptionSchema>

export const DeploymentGroupLimitExceededExceptionSchema = z.any()

export type DeploymentGroupLimitExceededException = z.infer<
  typeof DeploymentGroupLimitExceededExceptionSchema
>

export const LifecycleHookLimitExceededExceptionSchema = z.any()

export type LifecycleHookLimitExceededException = z.infer<
  typeof LifecycleHookLimitExceededExceptionSchema
>

export const InvalidTriggerConfigExceptionSchema = z.any()

export type InvalidTriggerConfigException = z.infer<typeof InvalidTriggerConfigExceptionSchema>

export const TriggerTargetsLimitExceededExceptionSchema = z.any()

export type TriggerTargetsLimitExceededException = z.infer<
  typeof TriggerTargetsLimitExceededExceptionSchema
>

export const InvalidDeploymentStyleExceptionSchema = z.any()

export type InvalidDeploymentStyleException = z.infer<typeof InvalidDeploymentStyleExceptionSchema>

export const InvalidBlueGreenDeploymentConfigurationExceptionSchema = z.any()

export type InvalidBlueGreenDeploymentConfigurationException = z.infer<
  typeof InvalidBlueGreenDeploymentConfigurationExceptionSchema
>

export const InvalidEC2TagCombinationExceptionSchema = z.any()

export type InvalidEC2TagCombinationException = z.infer<
  typeof InvalidEC2TagCombinationExceptionSchema
>

export const InvalidOnPremisesTagCombinationExceptionSchema = z.any()

export type InvalidOnPremisesTagCombinationException = z.infer<
  typeof InvalidOnPremisesTagCombinationExceptionSchema
>

export const TagSetListLimitExceededExceptionSchema = z.any()

export type TagSetListLimitExceededException = z.infer<
  typeof TagSetListLimitExceededExceptionSchema
>

export const InvalidInputExceptionSchema = z.any()

export type InvalidInputException = z.infer<typeof InvalidInputExceptionSchema>

export const InvalidECSServiceExceptionSchema = z.any()

export type InvalidECSServiceException = z.infer<typeof InvalidECSServiceExceptionSchema>

export const InvalidTargetGroupPairExceptionSchema = z.any()

export type InvalidTargetGroupPairException = z.infer<typeof InvalidTargetGroupPairExceptionSchema>

export const ECSServiceMappingLimitExceededExceptionSchema = z.any()

export type ECSServiceMappingLimitExceededException = z.infer<
  typeof ECSServiceMappingLimitExceededExceptionSchema
>

export const DeleteApplicationInputSchema = z
  .object({
    applicationName: z.intersection(
      ApplicationNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of an CodeDeploy application associated with the IAM user or Amazon Web Services account.',
        }),
    ),
  })
  .meta({ description: 'Represents the input of a <code>DeleteApplication</code> operation.' })

export type DeleteApplicationInput = z.infer<typeof DeleteApplicationInputSchema>

export const DeleteDeploymentConfigInputSchema = z
  .object({
    deploymentConfigName: z.intersection(
      DeploymentConfigNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of a deployment configuration associated with the IAM user or Amazon Web Services account.',
        }),
    ),
  })
  .meta({ description: 'Represents the input of a <code>DeleteDeploymentConfig</code> operation.' })

export type DeleteDeploymentConfigInput = z.infer<typeof DeleteDeploymentConfigInputSchema>

export const DeploymentConfigInUseExceptionSchema = z.any()

export type DeploymentConfigInUseException = z.infer<typeof DeploymentConfigInUseExceptionSchema>

export const InvalidOperationExceptionSchema = z.any()

export type InvalidOperationException = z.infer<typeof InvalidOperationExceptionSchema>

export const DeleteDeploymentGroupOutputSchema = z
  .object({
    hooksNotCleanedUp: z
      .intersection(
        AutoScalingGroupListSchema,
        z
          .any()
          .meta({
            description:
              'If the output contains no data, and the corresponding deployment group contained at least one Auto Scaling group, CodeDeploy successfully removed all corresponding Auto Scaling lifecycle event hooks from the Amazon EC2 instances in the Auto Scaling group. If the output contains data, CodeDeploy could not remove some Auto Scaling lifecycle event hooks from the Amazon EC2 instances in the Auto Scaling group.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of a <code>DeleteDeploymentGroup</code> operation.' })

export type DeleteDeploymentGroupOutput = z.infer<typeof DeleteDeploymentGroupOutputSchema>

export const DeleteDeploymentGroupInputSchema = z
  .object({
    applicationName: z.intersection(
      ApplicationNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of an CodeDeploy application associated with the IAM user or Amazon Web Services account.',
        }),
    ),
    deploymentGroupName: z.intersection(
      DeploymentGroupNameSchema,
      z
        .any()
        .meta({ description: 'The name of a deployment group for the specified application.' }),
    ),
  })
  .meta({ description: 'Represents the input of a <code>DeleteDeploymentGroup</code> operation.' })

export type DeleteDeploymentGroupInput = z.infer<typeof DeleteDeploymentGroupInputSchema>

export const DeleteGitHubAccountTokenOutputSchema = z
  .object({
    tokenName: z
      .intersection(
        GitHubAccountTokenNameSchema,
        z
          .any()
          .meta({ description: 'The name of the GitHub account connection that was deleted.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the output of a <code>DeleteGitHubAccountToken</code> operation.',
  })

export type DeleteGitHubAccountTokenOutput = z.infer<typeof DeleteGitHubAccountTokenOutputSchema>

export const DeleteGitHubAccountTokenInputSchema = z
  .object({
    tokenName: z
      .intersection(
        GitHubAccountTokenNameSchema,
        z.any().meta({ description: 'The name of the GitHub account connection to delete.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input of a <code>DeleteGitHubAccount</code> operation.' })

export type DeleteGitHubAccountTokenInput = z.infer<typeof DeleteGitHubAccountTokenInputSchema>

export const GitHubAccountTokenNameRequiredExceptionSchema = z.any()

export type GitHubAccountTokenNameRequiredException = z.infer<
  typeof GitHubAccountTokenNameRequiredExceptionSchema
>

export const GitHubAccountTokenDoesNotExistExceptionSchema = z.any()

export type GitHubAccountTokenDoesNotExistException = z.infer<
  typeof GitHubAccountTokenDoesNotExistExceptionSchema
>

export const InvalidGitHubAccountTokenNameExceptionSchema = z.any()

export type InvalidGitHubAccountTokenNameException = z.infer<
  typeof InvalidGitHubAccountTokenNameExceptionSchema
>

export const ResourceValidationExceptionSchema = z.any()

export type ResourceValidationException = z.infer<typeof ResourceValidationExceptionSchema>

export const OperationNotSupportedExceptionSchema = z.any()

export type OperationNotSupportedException = z.infer<typeof OperationNotSupportedExceptionSchema>

export const DeleteResourcesByExternalIdOutputSchema = z.object({})

export type DeleteResourcesByExternalIdOutput = z.infer<
  typeof DeleteResourcesByExternalIdOutputSchema
>

export const DeleteResourcesByExternalIdInputSchema = z.object({
  externalId: z
    .intersection(
      ExternalIdSchema,
      z
        .any()
        .meta({
          description:
            'The unique ID of an external resource (for example, a CloudFormation stack ID) that is linked to one or more CodeDeploy resources.',
        }),
    )
    .exactOptional(),
})

export type DeleteResourcesByExternalIdInput = z.infer<
  typeof DeleteResourcesByExternalIdInputSchema
>

export const DeregisterOnPremisesInstanceInputSchema = z
  .object({
    instanceName: z.intersection(
      InstanceNameSchema,
      z.any().meta({ description: 'The name of the on-premises instance to deregister.' }),
    ),
  })
  .meta({
    description: 'Represents the input of a <code>DeregisterOnPremisesInstance</code> operation.',
  })

export type DeregisterOnPremisesInstanceInput = z.infer<
  typeof DeregisterOnPremisesInstanceInputSchema
>

export const GetApplicationOutputSchema = z
  .object({
    application: z
      .intersection(
        ApplicationInfoSchema,
        z.any().meta({ description: 'Information about the application.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of a <code>GetApplication</code> operation.' })

export type GetApplicationOutput = z.infer<typeof GetApplicationOutputSchema>

export const GetApplicationInputSchema = z
  .object({
    applicationName: z.intersection(
      ApplicationNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of an CodeDeploy application associated with the IAM user or Amazon Web Services account.',
        }),
    ),
  })
  .meta({ description: 'Represents the input of a <code>GetApplication</code> operation.' })

export type GetApplicationInput = z.infer<typeof GetApplicationInputSchema>

export const GetApplicationRevisionOutputSchema = z
  .object({
    applicationName: z
      .intersection(
        ApplicationNameSchema,
        z
          .any()
          .meta({ description: 'The name of the application that corresponds to the revision.' }),
      )
      .exactOptional(),
    revision: z
      .intersection(
        RevisionLocationSchema,
        z
          .any()
          .meta({
            description: 'Additional information about the revision, including type and location.',
          }),
      )
      .exactOptional(),
    revisionInfo: z
      .intersection(
        GenericRevisionInfoSchema,
        z.any().meta({ description: 'General information about the revision.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the output of a <code>GetApplicationRevision</code> operation.',
  })

export type GetApplicationRevisionOutput = z.infer<typeof GetApplicationRevisionOutputSchema>

export const GetApplicationRevisionInputSchema = z
  .object({
    applicationName: z.intersection(
      ApplicationNameSchema,
      z
        .any()
        .meta({ description: 'The name of the application that corresponds to the revision.' }),
    ),
    revision: z.intersection(
      RevisionLocationSchema,
      z
        .any()
        .meta({
          description:
            'Information about the application revision to get, including type and location.',
        }),
    ),
  })
  .meta({ description: 'Represents the input of a <code>GetApplicationRevision</code> operation.' })

export type GetApplicationRevisionInput = z.infer<typeof GetApplicationRevisionInputSchema>

export const GetDeploymentOutputSchema = z
  .object({
    deploymentInfo: z
      .intersection(
        DeploymentInfoSchema,
        z.any().meta({ description: 'Information about the deployment.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of a <code>GetDeployment</code> operation.' })

export type GetDeploymentOutput = z.infer<typeof GetDeploymentOutputSchema>

export const GetDeploymentInputSchema = z
  .object({
    deploymentId: z.intersection(
      DeploymentIdSchema,
      z
        .any()
        .meta({
          description:
            ' The unique ID of a deployment associated with the IAM user or Amazon Web Services account. ',
        }),
    ),
  })
  .meta({ description: 'Represents the input of a <code>GetDeployment</code> operation.' })

export type GetDeploymentInput = z.infer<typeof GetDeploymentInputSchema>

export const DeploymentConfigInfoSchema = z
  .object({
    deploymentConfigId: z
      .intersection(
        DeploymentConfigIdSchema,
        z.any().meta({ description: 'The deployment configuration ID.' }),
      )
      .exactOptional(),
    deploymentConfigName: z
      .intersection(
        DeploymentConfigNameSchema,
        z.any().meta({ description: 'The deployment configuration name.' }),
      )
      .exactOptional(),
    minimumHealthyHosts: z
      .intersection(
        MinimumHealthyHostsSchema,
        z
          .any()
          .meta({
            description: 'Information about the number or percentage of minimum healthy instance.',
          }),
      )
      .exactOptional(),
    createTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The time at which the deployment configuration was created.' }),
      )
      .exactOptional(),
    computePlatform: z
      .intersection(
        ComputePlatformSchema,
        z
          .any()
          .meta({
            description:
              'The destination platform type for the deployment (<code>Lambda</code>, <code>Server</code>, or <code>ECS</code>).',
          }),
      )
      .exactOptional(),
    trafficRoutingConfig: z
      .intersection(
        TrafficRoutingConfigSchema,
        z
          .any()
          .meta({
            description:
              'The configuration that specifies how the deployment traffic is routed. Used for deployments with a Lambda or Amazon ECS compute platform only.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a deployment configuration.' })

export type DeploymentConfigInfo = z.infer<typeof DeploymentConfigInfoSchema>

export const GetDeploymentConfigOutputSchema = z
  .object({
    deploymentConfigInfo: z
      .intersection(
        DeploymentConfigInfoSchema,
        z.any().meta({ description: 'Information about the deployment configuration.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of a <code>GetDeploymentConfig</code> operation.' })

export type GetDeploymentConfigOutput = z.infer<typeof GetDeploymentConfigOutputSchema>

export const GetDeploymentConfigInputSchema = z
  .object({
    deploymentConfigName: z.intersection(
      DeploymentConfigNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of a deployment configuration associated with the IAM user or Amazon Web Services account.',
        }),
    ),
  })
  .meta({ description: 'Represents the input of a <code>GetDeploymentConfig</code> operation.' })

export type GetDeploymentConfigInput = z.infer<typeof GetDeploymentConfigInputSchema>

export const GetDeploymentGroupOutputSchema = z
  .object({
    deploymentGroupInfo: z
      .intersection(
        DeploymentGroupInfoSchema,
        z.any().meta({ description: 'Information about the deployment group.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of a <code>GetDeploymentGroup</code> operation.' })

export type GetDeploymentGroupOutput = z.infer<typeof GetDeploymentGroupOutputSchema>

export const GetDeploymentGroupInputSchema = z
  .object({
    applicationName: z.intersection(
      ApplicationNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of an CodeDeploy application associated with the IAM user or Amazon Web Services account.',
        }),
    ),
    deploymentGroupName: z.intersection(
      DeploymentGroupNameSchema,
      z
        .any()
        .meta({ description: 'The name of a deployment group for the specified application.' }),
    ),
  })
  .meta({ description: 'Represents the input of a <code>GetDeploymentGroup</code> operation.' })

export type GetDeploymentGroupInput = z.infer<typeof GetDeploymentGroupInputSchema>

export const GetDeploymentInstanceOutputSchema = z
  .object({
    instanceSummary: z
      .intersection(
        InstanceSummarySchema,
        z.any().meta({ description: ' Information about the instance. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description: ' Represents the output of a <code>GetDeploymentInstance</code> operation. ',
  })

export type GetDeploymentInstanceOutput = z.infer<typeof GetDeploymentInstanceOutputSchema>

export const GetDeploymentInstanceInputSchema = z
  .object({
    deploymentId: z.intersection(
      DeploymentIdSchema,
      z.any().meta({ description: ' The unique ID of a deployment. ' }),
    ),
    instanceId: z.intersection(
      InstanceIdSchema,
      z.any().meta({ description: ' The unique ID of an instance in the deployment group. ' }),
    ),
  })
  .meta({
    description: ' Represents the input of a <code>GetDeploymentInstance</code> operation. ',
  })

export type GetDeploymentInstanceInput = z.infer<typeof GetDeploymentInstanceInputSchema>

export const GetDeploymentTargetOutputSchema = z.object({
  deploymentTarget: z
    .intersection(
      DeploymentTargetSchema,
      z
        .any()
        .meta({
          description:
            " A deployment target that contains information about a deployment such as its status, lifecycle events, and when it was last updated. It also contains metadata about the deployment target. The deployment target metadata depends on the deployment target's type (<code>instanceTarget</code>, <code>lambdaTarget</code>, or <code>ecsTarget</code>). ",
        }),
    )
    .exactOptional(),
})

export type GetDeploymentTargetOutput = z.infer<typeof GetDeploymentTargetOutputSchema>

export const GetDeploymentTargetInputSchema = z.object({
  deploymentId: z
    .intersection(
      DeploymentIdSchema,
      z.any().meta({ description: ' The unique ID of a deployment. ' }),
    )
    .exactOptional(),
  targetId: z
    .intersection(
      TargetIdSchema,
      z.any().meta({ description: ' The unique ID of a deployment target. ' }),
    )
    .exactOptional(),
})

export type GetDeploymentTargetInput = z.infer<typeof GetDeploymentTargetInputSchema>

export const GetOnPremisesInstanceOutputSchema = z
  .object({
    instanceInfo: z
      .intersection(
        InstanceInfoSchema,
        z.any().meta({ description: ' Information about the on-premises instance. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description: ' Represents the output of a <code>GetOnPremisesInstance</code> operation. ',
  })

export type GetOnPremisesInstanceOutput = z.infer<typeof GetOnPremisesInstanceOutputSchema>

export const GetOnPremisesInstanceInputSchema = z
  .object({
    instanceName: z.intersection(
      InstanceNameSchema,
      z
        .any()
        .meta({
          description: ' The name of the on-premises instance about which to get information. ',
        }),
    ),
  })
  .meta({
    description: ' Represents the input of a <code>GetOnPremisesInstance</code> operation. ',
  })

export type GetOnPremisesInstanceInput = z.infer<typeof GetOnPremisesInstanceInputSchema>

export const NextTokenSchema = z.string()

export type NextToken = z.infer<typeof NextTokenSchema>

export const ListApplicationRevisionsOutputSchema = z
  .object({
    revisions: z
      .intersection(
        RevisionLocationListSchema,
        z.any().meta({ description: 'A list of locations that contain the matching revisions.' }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'If a large amount of information is returned, an identifier is also returned. It can be used in a subsequent list application revisions call to return the next set of application revisions in the list.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the output of a <code>ListApplicationRevisions</code> operation.',
  })

export type ListApplicationRevisionsOutput = z.infer<typeof ListApplicationRevisionsOutputSchema>

export const ApplicationRevisionSortBySchema = z.enum([
  'registerTime',
  'firstUsedTime',
  'lastUsedTime',
])

export type ApplicationRevisionSortBy = z.infer<typeof ApplicationRevisionSortBySchema>

export const SortOrderSchema = z.enum(['ascending', 'descending'])

export type SortOrder = z.infer<typeof SortOrderSchema>

export const ListStateFilterActionSchema = z.enum(['include', 'exclude', 'ignore'])

export type ListStateFilterAction = z.infer<typeof ListStateFilterActionSchema>

export const ListApplicationRevisionsInputSchema = z
  .object({
    applicationName: z.intersection(
      ApplicationNameSchema,
      z
        .any()
        .meta({
          description:
            ' The name of an CodeDeploy application associated with the IAM user or Amazon Web Services account. ',
        }),
    ),
    sortBy: z
      .intersection(
        ApplicationRevisionSortBySchema,
        z
          .any()
          .meta({
            description:
              '<p>The column name to use to sort the list results:</p> <ul> <li> <p> <code>registerTime</code>: Sort by the time the revisions were registered with CodeDeploy.</p> </li> <li> <p> <code>firstUsedTime</code>: Sort by the time the revisions were first used in a deployment.</p> </li> <li> <p> <code>lastUsedTime</code>: Sort by the time the revisions were last used in a deployment.</p> </li> </ul> <p> If not specified or set to null, the results are returned in an arbitrary order. </p>',
          }),
      )
      .exactOptional(),
    sortOrder: z
      .intersection(
        SortOrderSchema,
        z
          .any()
          .meta({
            description:
              '<p> The order in which to sort the list results: </p> <ul> <li> <p> <code>ascending</code>: ascending order.</p> </li> <li> <p> <code>descending</code>: descending order.</p> </li> </ul> <p>If not specified, the results are sorted in ascending order.</p> <p>If set to null, the results are sorted in an arbitrary order.</p>',
          }),
      )
      .exactOptional(),
    s3Bucket: z
      .intersection(
        S3BucketSchema,
        z
          .any()
          .meta({
            description:
              "<p> An Amazon S3 bucket name to limit the search for revisions. </p> <p> If set to null, all of the user's buckets are searched. </p>",
          }),
      )
      .exactOptional(),
    s3KeyPrefix: z
      .intersection(
        S3KeySchema,
        z
          .any()
          .meta({
            description:
              ' A key prefix for the set of Amazon S3 objects to limit the search for revisions. ',
          }),
      )
      .exactOptional(),
    deployed: z
      .intersection(
        ListStateFilterActionSchema,
        z
          .any()
          .meta({
            description:
              '<p> Whether to list revisions based on whether the revision is the target revision of a deployment group: </p> <ul> <li> <p> <code>include</code>: List revisions that are target revisions of a deployment group.</p> </li> <li> <p> <code>exclude</code>: Do not list revisions that are target revisions of a deployment group.</p> </li> <li> <p> <code>ignore</code>: List all revisions.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'An identifier returned from the previous <code>ListApplicationRevisions</code> call. It can be used to return the next set of applications in the list.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: ' Represents the input of a <code>ListApplicationRevisions</code> operation. ',
  })

export type ListApplicationRevisionsInput = z.infer<typeof ListApplicationRevisionsInputSchema>

export const InvalidSortByExceptionSchema = z.any()

export type InvalidSortByException = z.infer<typeof InvalidSortByExceptionSchema>

export const InvalidSortOrderExceptionSchema = z.any()

export type InvalidSortOrderException = z.infer<typeof InvalidSortOrderExceptionSchema>

export const InvalidBucketNameFilterExceptionSchema = z.any()

export type InvalidBucketNameFilterException = z.infer<
  typeof InvalidBucketNameFilterExceptionSchema
>

export const InvalidKeyPrefixFilterExceptionSchema = z.any()

export type InvalidKeyPrefixFilterException = z.infer<typeof InvalidKeyPrefixFilterExceptionSchema>

export const BucketNameFilterRequiredExceptionSchema = z.any()

export type BucketNameFilterRequiredException = z.infer<
  typeof BucketNameFilterRequiredExceptionSchema
>

export const InvalidDeployedStateFilterExceptionSchema = z.any()

export type InvalidDeployedStateFilterException = z.infer<
  typeof InvalidDeployedStateFilterExceptionSchema
>

export const InvalidNextTokenExceptionSchema = z.any()

export type InvalidNextTokenException = z.infer<typeof InvalidNextTokenExceptionSchema>

export const ListApplicationsOutputSchema = z
  .object({
    applications: z
      .intersection(
        ApplicationsListSchema,
        z.any().meta({ description: 'A list of application names.' }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'If a large amount of information is returned, an identifier is also returned. It can be used in a subsequent list applications call to return the next set of applications in the list.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of a ListApplications operation.' })

export type ListApplicationsOutput = z.infer<typeof ListApplicationsOutputSchema>

export const ListApplicationsInputSchema = z
  .object({
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'An identifier returned from the previous list applications call. It can be used to return the next set of applications in the list.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input of a <code>ListApplications</code> operation.' })

export type ListApplicationsInput = z.infer<typeof ListApplicationsInputSchema>

export const DeploymentConfigsListSchema = z.array(DeploymentConfigNameSchema)

export type DeploymentConfigsList = z.infer<typeof DeploymentConfigsListSchema>

export const ListDeploymentConfigsOutputSchema = z
  .object({
    deploymentConfigsList: z
      .intersection(
        DeploymentConfigsListSchema,
        z
          .any()
          .meta({
            description:
              'A list of deployment configurations, including built-in configurations such as <code>CodeDeployDefault.OneAtATime</code>.',
          }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'If a large amount of information is returned, an identifier is also returned. It can be used in a subsequent list deployment configurations call to return the next set of deployment configurations in the list.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of a <code>ListDeploymentConfigs</code> operation.' })

export type ListDeploymentConfigsOutput = z.infer<typeof ListDeploymentConfigsOutputSchema>

export const ListDeploymentConfigsInputSchema = z
  .object({
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'An identifier returned from the previous <code>ListDeploymentConfigs</code> call. It can be used to return the next set of deployment configurations in the list. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input of a <code>ListDeploymentConfigs</code> operation.' })

export type ListDeploymentConfigsInput = z.infer<typeof ListDeploymentConfigsInputSchema>

export const ListDeploymentGroupsOutputSchema = z
  .object({
    applicationName: z
      .intersection(ApplicationNameSchema, z.any().meta({ description: 'The application name.' }))
      .exactOptional(),
    deploymentGroups: z
      .intersection(
        DeploymentGroupsListSchema,
        z.any().meta({ description: 'A list of deployment group names.' }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'If a large amount of information is returned, an identifier is also returned. It can be used in a subsequent list deployment groups call to return the next set of deployment groups in the list.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of a <code>ListDeploymentGroups</code> operation.' })

export type ListDeploymentGroupsOutput = z.infer<typeof ListDeploymentGroupsOutputSchema>

export const ListDeploymentGroupsInputSchema = z
  .object({
    applicationName: z.intersection(
      ApplicationNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of an CodeDeploy application associated with the IAM user or Amazon Web Services account.',
        }),
    ),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'An identifier returned from the previous list deployment groups call. It can be used to return the next set of deployment groups in the list.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input of a <code>ListDeploymentGroups</code> operation.' })

export type ListDeploymentGroupsInput = z.infer<typeof ListDeploymentGroupsInputSchema>

export const ListDeploymentInstancesOutputSchema = z
  .object({
    instancesList: z
      .intersection(InstancesListSchema, z.any().meta({ description: 'A list of instance IDs.' }))
      .exactOptional(),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'If a large amount of information is returned, an identifier is also returned. It can be used in a subsequent list deployment instances call to return the next set of deployment instances in the list.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the output of a <code>ListDeploymentInstances</code> operation.',
  })

export type ListDeploymentInstancesOutput = z.infer<typeof ListDeploymentInstancesOutputSchema>

export const InstanceStatusListSchema = z.array(InstanceStatusSchema)

export type InstanceStatusList = z.infer<typeof InstanceStatusListSchema>

export const InstanceTypeListSchema = z.array(InstanceTypeSchema)

export type InstanceTypeList = z.infer<typeof InstanceTypeListSchema>

export const ListDeploymentInstancesInputSchema = z
  .object({
    deploymentId: z.intersection(
      DeploymentIdSchema,
      z.any().meta({ description: ' The unique ID of a deployment. ' }),
    ),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'An identifier returned from the previous list deployment instances call. It can be used to return the next set of deployment instances in the list.',
          }),
      )
      .exactOptional(),
    instanceStatusFilter: z
      .intersection(
        InstanceStatusListSchema,
        z
          .any()
          .meta({
            description:
              '<p>A subset of instances to list by status:</p> <ul> <li> <p> <code>Pending</code>: Include those instances with pending deployments.</p> </li> <li> <p> <code>InProgress</code>: Include those instances where deployments are still in progress.</p> </li> <li> <p> <code>Succeeded</code>: Include those instances with successful deployments.</p> </li> <li> <p> <code>Failed</code>: Include those instances with failed deployments.</p> </li> <li> <p> <code>Skipped</code>: Include those instances with skipped deployments.</p> </li> <li> <p> <code>Unknown</code>: Include those instances with deployments in an unknown state.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    instanceTypeFilter: z
      .intersection(
        InstanceTypeListSchema,
        z
          .any()
          .meta({
            description:
              'The set of instances in a blue/green deployment, either those in the original environment ("BLUE") or those in the replacement environment ("GREEN"), for which you want to view instance information.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: ' Represents the input of a <code>ListDeploymentInstances</code> operation. ',
  })

export type ListDeploymentInstancesInput = z.infer<typeof ListDeploymentInstancesInputSchema>

export const InvalidInstanceStatusExceptionSchema = z.any()

export type InvalidInstanceStatusException = z.infer<typeof InvalidInstanceStatusExceptionSchema>

export const InvalidInstanceTypeExceptionSchema = z.any()

export type InvalidInstanceTypeException = z.infer<typeof InvalidInstanceTypeExceptionSchema>

export const InvalidDeploymentInstanceTypeExceptionSchema = z.any()

export type InvalidDeploymentInstanceTypeException = z.infer<
  typeof InvalidDeploymentInstanceTypeExceptionSchema
>

export const InvalidTargetFilterNameExceptionSchema = z.any()

export type InvalidTargetFilterNameException = z.infer<
  typeof InvalidTargetFilterNameExceptionSchema
>

export const ListDeploymentTargetsOutputSchema = z.object({
  targetIds: z
    .intersection(
      TargetIdListSchema,
      z.any().meta({ description: ' The unique IDs of deployment targets. ' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            ' If a large amount of information is returned, a token identifier is also returned. It can be used in a subsequent <code>ListDeploymentTargets</code> call to return the next set of deployment targets in the list. ',
        }),
    )
    .exactOptional(),
})

export type ListDeploymentTargetsOutput = z.infer<typeof ListDeploymentTargetsOutputSchema>

export const FilterValueSchema = z.string()

export type FilterValue = z.infer<typeof FilterValueSchema>

export const FilterValueListSchema = z.array(FilterValueSchema)

export type FilterValueList = z.infer<typeof FilterValueListSchema>

export const TargetFiltersSchema = z.record(z.string(), FilterValueListSchema)

export type TargetFilters = z.infer<typeof TargetFiltersSchema>

export const ListDeploymentTargetsInputSchema = z.object({
  deploymentId: z
    .intersection(
      DeploymentIdSchema,
      z.any().meta({ description: ' The unique ID of a deployment. ' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            ' A token identifier returned from the previous <code>ListDeploymentTargets</code> call. It can be used to return the next set of deployment targets in the list. ',
        }),
    )
    .exactOptional(),
  targetFilters: z
    .intersection(
      TargetFiltersSchema,
      z
        .any()
        .meta({
          description:
            '<p> A key used to filter the returned targets. The two valid values are:</p> <ul> <li> <p> <code>TargetStatus</code> - A <code>TargetStatus</code> filter string can be <code>Failed</code>, <code>InProgress</code>, <code>Pending</code>, <code>Ready</code>, <code>Skipped</code>, <code>Succeeded</code>, or <code>Unknown</code>. </p> </li> <li> <p> <code>ServerInstanceLabel</code> - A <code>ServerInstanceLabel</code> filter string can be <code>Blue</code> or <code>Green</code>. </p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type ListDeploymentTargetsInput = z.infer<typeof ListDeploymentTargetsInputSchema>

export const ListDeploymentsOutputSchema = z
  .object({
    deployments: z
      .intersection(
        DeploymentsListSchema,
        z.any().meta({ description: 'A list of deployment IDs.' }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'If a large amount of information is returned, an identifier is also returned. It can be used in a subsequent list deployments call to return the next set of deployments in the list.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of a <code>ListDeployments</code> operation.' })

export type ListDeploymentsOutput = z.infer<typeof ListDeploymentsOutputSchema>

export const DeploymentStatusListSchema = z.array(DeploymentStatusSchema)

export type DeploymentStatusList = z.infer<typeof DeploymentStatusListSchema>

export const TimeRangeSchema = z
  .object({
    start: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              '<p>The start time of the time range.</p> <note> <p>Specify null to leave the start time open-ended.</p> </note>',
          }),
      )
      .exactOptional(),
    end: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              '<p>The end time of the time range.</p> <note> <p>Specify null to leave the end time open-ended.</p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a time range.' })

export type TimeRange = z.infer<typeof TimeRangeSchema>

export const ListDeploymentsInputSchema = z
  .object({
    applicationName: z
      .intersection(
        ApplicationNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of an CodeDeploy application associated with the IAM user or Amazon Web Services account.</p> <note> <p>If <code>applicationName</code> is specified, then <code>deploymentGroupName</code> must be specified. If it is not specified, then <code>deploymentGroupName</code> must not be specified. </p> </note>',
          }),
      )
      .exactOptional(),
    deploymentGroupName: z
      .intersection(
        DeploymentGroupNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of a deployment group for the specified application.</p> <note> <p>If <code>deploymentGroupName</code> is specified, then <code>applicationName</code> must be specified. If it is not specified, then <code>applicationName</code> must not be specified. </p> </note>',
          }),
      )
      .exactOptional(),
    externalId: z
      .intersection(
        ExternalIdSchema,
        z
          .any()
          .meta({
            description:
              'The unique ID of an external resource for returning deployments linked to the external resource.',
          }),
      )
      .exactOptional(),
    includeOnlyStatuses: z
      .intersection(
        DeploymentStatusListSchema,
        z
          .any()
          .meta({
            description:
              '<p>A subset of deployments to list by status:</p> <ul> <li> <p> <code>Created</code>: Include created deployments in the resulting list.</p> </li> <li> <p> <code>Queued</code>: Include queued deployments in the resulting list.</p> </li> <li> <p> <code>In Progress</code>: Include in-progress deployments in the resulting list.</p> </li> <li> <p> <code>Succeeded</code>: Include successful deployments in the resulting list.</p> </li> <li> <p> <code>Failed</code>: Include failed deployments in the resulting list.</p> </li> <li> <p> <code>Stopped</code>: Include stopped deployments in the resulting list.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    createTimeRange: z
      .intersection(
        TimeRangeSchema,
        z
          .any()
          .meta({
            description:
              'A time range (start and end) for returning a subset of the list of deployments.',
          }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'An identifier returned from the previous list deployments call. It can be used to return the next set of deployments in the list.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input of a <code>ListDeployments</code> operation.' })

export type ListDeploymentsInput = z.infer<typeof ListDeploymentsInputSchema>

export const InvalidTimeRangeExceptionSchema = z.any()

export type InvalidTimeRangeException = z.infer<typeof InvalidTimeRangeExceptionSchema>

export const InvalidExternalIdExceptionSchema = z.any()

export type InvalidExternalIdException = z.infer<typeof InvalidExternalIdExceptionSchema>

export const GitHubAccountTokenNameListSchema = z.array(GitHubAccountTokenNameSchema)

export type GitHubAccountTokenNameList = z.infer<typeof GitHubAccountTokenNameListSchema>

export const ListGitHubAccountTokenNamesOutputSchema = z
  .object({
    tokenNameList: z
      .intersection(
        GitHubAccountTokenNameListSchema,
        z.any().meta({ description: 'A list of names of connections to GitHub accounts.' }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'If a large amount of information is returned, an identifier is also returned. It can be used in a subsequent <code>ListGitHubAccountTokenNames</code> call to return the next set of names in the list. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the output of a <code>ListGitHubAccountTokenNames</code> operation.',
  })

export type ListGitHubAccountTokenNamesOutput = z.infer<
  typeof ListGitHubAccountTokenNamesOutputSchema
>

export const ListGitHubAccountTokenNamesInputSchema = z
  .object({
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'An identifier returned from the previous <code>ListGitHubAccountTokenNames</code> call. It can be used to return the next set of names in the list. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the input of a <code>ListGitHubAccountTokenNames</code> operation.',
  })

export type ListGitHubAccountTokenNamesInput = z.infer<
  typeof ListGitHubAccountTokenNamesInputSchema
>

export const ListOnPremisesInstancesOutputSchema = z
  .object({
    instanceNames: z
      .intersection(
        InstanceNameListSchema,
        z.any().meta({ description: 'The list of matching on-premises instance names.' }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'If a large amount of information is returned, an identifier is also returned. It can be used in a subsequent list on-premises instances call to return the next set of on-premises instances in the list.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of the list on-premises instances operation.' })

export type ListOnPremisesInstancesOutput = z.infer<typeof ListOnPremisesInstancesOutputSchema>

export const RegistrationStatusSchema = z.enum(['Registered', 'Deregistered'])

export type RegistrationStatus = z.infer<typeof RegistrationStatusSchema>

export const ListOnPremisesInstancesInputSchema = z
  .object({
    registrationStatus: z
      .intersection(
        RegistrationStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The registration status of the on-premises instances:</p> <ul> <li> <p> <code>Deregistered</code>: Include deregistered on-premises instances in the resulting list.</p> </li> <li> <p> <code>Registered</code>: Include registered on-premises instances in the resulting list.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    tagFilters: z
      .intersection(
        TagFilterListSchema,
        z
          .any()
          .meta({
            description:
              'The on-premises instance tags that are used to restrict the on-premises instance names returned.',
          }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'An identifier returned from the previous list on-premises instances call. It can be used to return the next set of on-premises instances in the list.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the input of a <code>ListOnPremisesInstances</code> operation.',
  })

export type ListOnPremisesInstancesInput = z.infer<typeof ListOnPremisesInstancesInputSchema>

export const InvalidRegistrationStatusExceptionSchema = z.any()

export type InvalidRegistrationStatusException = z.infer<
  typeof InvalidRegistrationStatusExceptionSchema
>

export const InvalidTagFilterExceptionSchema = z.any()

export type InvalidTagFilterException = z.infer<typeof InvalidTagFilterExceptionSchema>

export const ListTagsForResourceOutputSchema = z.object({
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            ' A list of tags returned by <code>ListTagsForResource</code>. The tags are associated with the resource identified by the input <code>ResourceArn</code> parameter. ',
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
            'If a large amount of information is returned, an identifier is also returned. It can be used in a subsequent list application revisions call to return the next set of application revisions in the list.',
        }),
    )
    .exactOptional(),
})

export type ListTagsForResourceOutput = z.infer<typeof ListTagsForResourceOutputSchema>

export const ArnSchema = z.string().min(1).max(1011)

export type Arn = z.infer<typeof ArnSchema>

export const ListTagsForResourceInputSchema = z.object({
  ResourceArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          ' The ARN of a CodeDeploy resource. <code>ListTagsForResource</code> returns all the tags associated with the resource that is identified by the <code>ResourceArn</code>. ',
      }),
  ),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'An identifier returned from the previous <code>ListTagsForResource</code> call. It can be used to return the next set of applications in the list.',
        }),
    )
    .exactOptional(),
})

export type ListTagsForResourceInput = z.infer<typeof ListTagsForResourceInputSchema>

export const ArnNotSupportedExceptionSchema = z.any()

export type ArnNotSupportedException = z.infer<typeof ArnNotSupportedExceptionSchema>

export const InvalidArnExceptionSchema = z.any()

export type InvalidArnException = z.infer<typeof InvalidArnExceptionSchema>

export const ResourceArnRequiredExceptionSchema = z.any()

export type ResourceArnRequiredException = z.infer<typeof ResourceArnRequiredExceptionSchema>

export const LifecycleEventHookExecutionIdSchema = z.string()

export type LifecycleEventHookExecutionId = z.infer<typeof LifecycleEventHookExecutionIdSchema>

export const PutLifecycleEventHookExecutionStatusOutputSchema = z.object({
  lifecycleEventHookExecutionId: z
    .intersection(
      LifecycleEventHookExecutionIdSchema,
      z
        .any()
        .meta({
          description:
            "The execution ID of the lifecycle event hook. A hook is specified in the <code>hooks</code> section of the deployment's AppSpec file.",
        }),
    )
    .exactOptional(),
})

export type PutLifecycleEventHookExecutionStatusOutput = z.infer<
  typeof PutLifecycleEventHookExecutionStatusOutputSchema
>

export const PutLifecycleEventHookExecutionStatusInputSchema = z.object({
  deploymentId: z
    .intersection(
      DeploymentIdSchema,
      z
        .any()
        .meta({
          description:
            ' The unique ID of a deployment. Pass this ID to a Lambda function that validates a deployment lifecycle event. ',
        }),
    )
    .exactOptional(),
  lifecycleEventHookExecutionId: z
    .intersection(
      LifecycleEventHookExecutionIdSchema,
      z
        .any()
        .meta({
          description:
            " The execution ID of a deployment's lifecycle hook. A deployment lifecycle hook is specified in the <code>hooks</code> section of the AppSpec file. ",
        }),
    )
    .exactOptional(),
  status: z
    .intersection(
      LifecycleEventStatusSchema,
      z
        .any()
        .meta({
          description:
            'The result of a Lambda function that validates a deployment lifecycle event. The values listed in <b>Valid Values</b> are valid for lifecycle statuses in general; however, only <code>Succeeded</code> and <code>Failed</code> can be passed successfully in your API call.',
        }),
    )
    .exactOptional(),
})

export type PutLifecycleEventHookExecutionStatusInput = z.infer<
  typeof PutLifecycleEventHookExecutionStatusInputSchema
>

export const InvalidLifecycleEventHookExecutionStatusExceptionSchema = z.any()

export type InvalidLifecycleEventHookExecutionStatusException = z.infer<
  typeof InvalidLifecycleEventHookExecutionStatusExceptionSchema
>

export const InvalidLifecycleEventHookExecutionIdExceptionSchema = z.any()

export type InvalidLifecycleEventHookExecutionIdException = z.infer<
  typeof InvalidLifecycleEventHookExecutionIdExceptionSchema
>

export const LifecycleEventAlreadyCompletedExceptionSchema = z.any()

export type LifecycleEventAlreadyCompletedException = z.infer<
  typeof LifecycleEventAlreadyCompletedExceptionSchema
>

export const RegisterApplicationRevisionInputSchema = z
  .object({
    applicationName: z.intersection(
      ApplicationNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of an CodeDeploy application associated with the IAM user or Amazon Web Services account.',
        }),
    ),
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'A comment about the revision.' }),
      )
      .exactOptional(),
    revision: z.intersection(
      RevisionLocationSchema,
      z
        .any()
        .meta({
          description:
            'Information about the application revision to register, including type and location.',
        }),
    ),
  })
  .meta({ description: 'Represents the input of a RegisterApplicationRevision operation.' })

export type RegisterApplicationRevisionInput = z.infer<
  typeof RegisterApplicationRevisionInputSchema
>

export const RegisterOnPremisesInstanceInputSchema = z
  .object({
    instanceName: z.intersection(
      InstanceNameSchema,
      z.any().meta({ description: 'The name of the on-premises instance to register.' }),
    ),
    iamSessionArn: z
      .intersection(
        IamSessionArnSchema,
        z
          .any()
          .meta({
            description: 'The ARN of the IAM session to associate with the on-premises instance.',
          }),
      )
      .exactOptional(),
    iamUserArn: z
      .intersection(
        IamUserArnSchema,
        z
          .any()
          .meta({
            description: 'The ARN of the IAM user to associate with the on-premises instance.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input of the register on-premises instance operation.' })

export type RegisterOnPremisesInstanceInput = z.infer<typeof RegisterOnPremisesInstanceInputSchema>

export const InstanceNameAlreadyRegisteredExceptionSchema = z.any()

export type InstanceNameAlreadyRegisteredException = z.infer<
  typeof InstanceNameAlreadyRegisteredExceptionSchema
>

export const IamArnRequiredExceptionSchema = z.any()

export type IamArnRequiredException = z.infer<typeof IamArnRequiredExceptionSchema>

export const IamSessionArnAlreadyRegisteredExceptionSchema = z.any()

export type IamSessionArnAlreadyRegisteredException = z.infer<
  typeof IamSessionArnAlreadyRegisteredExceptionSchema
>

export const IamUserArnAlreadyRegisteredExceptionSchema = z.any()

export type IamUserArnAlreadyRegisteredException = z.infer<
  typeof IamUserArnAlreadyRegisteredExceptionSchema
>

export const IamUserArnRequiredExceptionSchema = z.any()

export type IamUserArnRequiredException = z.infer<typeof IamUserArnRequiredExceptionSchema>

export const InvalidIamSessionArnExceptionSchema = z.any()

export type InvalidIamSessionArnException = z.infer<typeof InvalidIamSessionArnExceptionSchema>

export const InvalidIamUserArnExceptionSchema = z.any()

export type InvalidIamUserArnException = z.infer<typeof InvalidIamUserArnExceptionSchema>

export const MultipleIamArnsProvidedExceptionSchema = z.any()

export type MultipleIamArnsProvidedException = z.infer<
  typeof MultipleIamArnsProvidedExceptionSchema
>

export const RemoveTagsFromOnPremisesInstancesInputSchema = z
  .object({
    tags: z.intersection(
      TagListSchema,
      z
        .any()
        .meta({ description: 'The tag key-value pairs to remove from the on-premises instances.' }),
    ),
    instanceNames: z.intersection(
      InstanceNameListSchema,
      z
        .any()
        .meta({ description: 'The names of the on-premises instances from which to remove tags.' }),
    ),
  })
  .meta({
    description:
      'Represents the input of a <code>RemoveTagsFromOnPremisesInstances</code> operation.',
  })

export type RemoveTagsFromOnPremisesInstancesInput = z.infer<
  typeof RemoveTagsFromOnPremisesInstancesInputSchema
>

export const SkipWaitTimeForInstanceTerminationInputSchema = z.object({
  deploymentId: z
    .intersection(
      DeploymentIdSchema,
      z
        .any()
        .meta({
          description:
            ' The unique ID of a blue/green deployment for which you want to skip the instance termination wait time. ',
        }),
    )
    .exactOptional(),
})

export type SkipWaitTimeForInstanceTerminationInput = z.infer<
  typeof SkipWaitTimeForInstanceTerminationInputSchema
>

export const StopStatusSchema = z.enum(['Pending', 'Succeeded'])

export type StopStatus = z.infer<typeof StopStatusSchema>

export const MessageSchema = z.string()

export type Message = z.infer<typeof MessageSchema>

export const StopDeploymentOutputSchema = z
  .object({
    status: z
      .intersection(
        StopStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the stop deployment operation:</p> <ul> <li> <p>Pending: The stop operation is pending.</p> </li> <li> <p>Succeeded: The stop operation was successful.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    statusMessage: z
      .intersection(MessageSchema, z.any().meta({ description: 'An accompanying status message.' }))
      .exactOptional(),
  })
  .meta({ description: ' Represents the output of a <code>StopDeployment</code> operation. ' })

export type StopDeploymentOutput = z.infer<typeof StopDeploymentOutputSchema>

export const NullableBooleanSchema = z.boolean()

export type NullableBoolean = z.infer<typeof NullableBooleanSchema>

export const StopDeploymentInputSchema = z
  .object({
    deploymentId: z.intersection(
      DeploymentIdSchema,
      z.any().meta({ description: ' The unique ID of a deployment. ' }),
    ),
    autoRollbackEnabled: z
      .intersection(
        NullableBooleanSchema,
        z
          .any()
          .meta({
            description:
              ' Indicates, when a deployment is stopped, whether instances that have been updated should be rolled back to the previous version of the application revision. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Represents the input of a <code>StopDeployment</code> operation. ' })

export type StopDeploymentInput = z.infer<typeof StopDeploymentInputSchema>

export const TagResourceOutputSchema = z.object({})

export type TagResourceOutput = z.infer<typeof TagResourceOutputSchema>

export const TagResourceInputSchema = z.object({
  ResourceArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          ' The ARN of a resource, such as a CodeDeploy application or deployment group. ',
      }),
  ),
  Tags: z.intersection(
    TagListSchema,
    z
      .any()
      .meta({
        description:
          ' A list of tags that <code>TagResource</code> associates with a resource. The resource is identified by the <code>ResourceArn</code> input parameter. ',
      }),
  ),
})

export type TagResourceInput = z.infer<typeof TagResourceInputSchema>

export const UntagResourceOutputSchema = z.object({})

export type UntagResourceOutput = z.infer<typeof UntagResourceOutputSchema>

export const TagKeyListSchema = z.array(KeySchema)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const UntagResourceInputSchema = z.object({
  ResourceArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          ' The Amazon Resource Name (ARN) that specifies from which resource to disassociate the tags with the keys in the <code>TagKeys</code> input parameter. ',
      }),
  ),
  TagKeys: z.intersection(
    TagKeyListSchema,
    z
      .any()
      .meta({
        description:
          ' A list of keys of <code>Tag</code> objects. The <code>Tag</code> objects identified by the keys are disassociated from the resource specified by the <code>ResourceArn</code> input parameter. ',
      }),
  ),
})

export type UntagResourceInput = z.infer<typeof UntagResourceInputSchema>

export const UpdateApplicationInputSchema = z
  .object({
    applicationName: z
      .intersection(
        ApplicationNameSchema,
        z.any().meta({ description: 'The current name of the application you want to change.' }),
      )
      .exactOptional(),
    newApplicationName: z
      .intersection(
        ApplicationNameSchema,
        z.any().meta({ description: 'The new name to give the application.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input of an <code>UpdateApplication</code> operation.' })

export type UpdateApplicationInput = z.infer<typeof UpdateApplicationInputSchema>

export const UpdateDeploymentGroupOutputSchema = z
  .object({
    hooksNotCleanedUp: z
      .intersection(
        AutoScalingGroupListSchema,
        z
          .any()
          .meta({
            description:
              'If the output contains no data, and the corresponding deployment group contained at least one Auto Scaling group, CodeDeploy successfully removed all corresponding Auto Scaling lifecycle event hooks from the Amazon Web Services account. If the output contains data, CodeDeploy could not remove some Auto Scaling lifecycle event hooks from the Amazon Web Services account.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the output of an <code>UpdateDeploymentGroup</code> operation.',
  })

export type UpdateDeploymentGroupOutput = z.infer<typeof UpdateDeploymentGroupOutputSchema>

export const UpdateDeploymentGroupInputSchema = z
  .object({
    applicationName: z.intersection(
      ApplicationNameSchema,
      z
        .any()
        .meta({
          description: 'The application name that corresponds to the deployment group to update.',
        }),
    ),
    currentDeploymentGroupName: z.intersection(
      DeploymentGroupNameSchema,
      z.any().meta({ description: 'The current name of the deployment group.' }),
    ),
    newDeploymentGroupName: z
      .intersection(
        DeploymentGroupNameSchema,
        z
          .any()
          .meta({ description: 'The new name of the deployment group, if you want to change it.' }),
      )
      .exactOptional(),
    deploymentConfigName: z
      .intersection(
        DeploymentConfigNameSchema,
        z
          .any()
          .meta({
            description:
              'The replacement deployment configuration name to use, if you want to change it.',
          }),
      )
      .exactOptional(),
    ec2TagFilters: z
      .intersection(
        EC2TagFilterListSchema,
        z
          .any()
          .meta({
            description:
              'The replacement set of Amazon EC2 tags on which to filter, if you want to change them. To keep the existing tags, enter their names. To remove tags, do not enter any tag names.',
          }),
      )
      .exactOptional(),
    onPremisesInstanceTagFilters: z
      .intersection(
        TagFilterListSchema,
        z
          .any()
          .meta({
            description:
              'The replacement set of on-premises instance tags on which to filter, if you want to change them. To keep the existing tags, enter their names. To remove tags, do not enter any tag names.',
          }),
      )
      .exactOptional(),
    autoScalingGroups: z
      .intersection(
        AutoScalingGroupNameListSchema,
        z
          .any()
          .meta({
            description:
              '<p>The replacement list of Auto Scaling groups to be included in the deployment group, if you want to change them.</p> <ul> <li> <p>To keep the Auto Scaling groups, enter their names or do not specify this parameter. </p> </li> <li> <p>To remove Auto Scaling groups, specify a non-null empty list of Auto Scaling group names to detach all CodeDeploy-managed Auto Scaling lifecycle hooks. For examples, see <a href="https://docs.aws.amazon.com/https:/docs.aws.amazon.com/codedeploy/latest/userguide/troubleshooting-auto-scaling.html#troubleshooting-auto-scaling-heartbeat">Amazon EC2 instances in an Amazon EC2 Auto Scaling group fail to launch and receive the error "Heartbeat Timeout"</a> in the <i>CodeDeploy User Guide</i>.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    serviceRoleArn: z
      .intersection(
        RoleSchema,
        z
          .any()
          .meta({
            description: 'A replacement ARN for the service role, if you want to change it.',
          }),
      )
      .exactOptional(),
    triggerConfigurations: z
      .intersection(
        TriggerConfigListSchema,
        z
          .any()
          .meta({
            description:
              'Information about triggers to change when the deployment group is updated. For examples, see <a href="https://docs.aws.amazon.com/codedeploy/latest/userguide/how-to-notify-edit.html">Edit a Trigger in a CodeDeploy Deployment Group</a> in the <i>CodeDeploy User Guide</i>.',
          }),
      )
      .exactOptional(),
    alarmConfiguration: z
      .intersection(
        AlarmConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Information to add or change about Amazon CloudWatch alarms when the deployment group is updated.',
          }),
      )
      .exactOptional(),
    autoRollbackConfiguration: z
      .intersection(
        AutoRollbackConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Information for an automatic rollback configuration that is added or changed when a deployment group is updated.',
          }),
      )
      .exactOptional(),
    outdatedInstancesStrategy: z
      .intersection(
        OutdatedInstancesStrategySchema,
        z
          .any()
          .meta({
            description:
              "<p>Indicates what happens when new Amazon EC2 instances are launched mid-deployment and do not receive the deployed application revision.</p> <p>If this option is set to <code>UPDATE</code> or is unspecified, CodeDeploy initiates one or more 'auto-update outdated instances' deployments to apply the deployed application revision to the new Amazon EC2 instances.</p> <p>If this option is set to <code>IGNORE</code>, CodeDeploy does not initiate a deployment to update the new Amazon EC2 instances. This may result in instances having different revisions.</p>",
          }),
      )
      .exactOptional(),
    deploymentStyle: z
      .intersection(
        DeploymentStyleSchema,
        z
          .any()
          .meta({
            description:
              'Information about the type of deployment, either in-place or blue/green, you want to run and whether to route deployment traffic behind a load balancer.',
          }),
      )
      .exactOptional(),
    blueGreenDeploymentConfiguration: z
      .intersection(
        BlueGreenDeploymentConfigurationSchema,
        z
          .any()
          .meta({
            description: 'Information about blue/green deployment options for a deployment group.',
          }),
      )
      .exactOptional(),
    loadBalancerInfo: z
      .intersection(
        LoadBalancerInfoSchema,
        z.any().meta({ description: 'Information about the load balancer used in a deployment.' }),
      )
      .exactOptional(),
    ec2TagSet: z
      .intersection(
        EC2TagSetSchema,
        z
          .any()
          .meta({
            description:
              'Information about groups of tags applied to on-premises instances. The deployment group includes only Amazon EC2 instances identified by all the tag groups.',
          }),
      )
      .exactOptional(),
    ecsServices: z
      .intersection(
        ECSServiceListSchema,
        z
          .any()
          .meta({
            description:
              ' The target Amazon ECS services in the deployment group. This applies only to deployment groups that use the Amazon ECS compute platform. A target Amazon ECS service is specified as an Amazon ECS cluster and service name pair using the format <code>&lt;clustername&gt;:&lt;servicename&gt;</code>. ',
          }),
      )
      .exactOptional(),
    onPremisesTagSet: z
      .intersection(
        OnPremisesTagSetSchema,
        z
          .any()
          .meta({
            description:
              'Information about an on-premises instance tag set. The deployment group includes only on-premises instances identified by all the tag groups.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input of an <code>UpdateDeploymentGroup</code> operation.' })

export type UpdateDeploymentGroupInput = z.infer<typeof UpdateDeploymentGroupInputSchema>

export const TargetFilterNameSchema = z.enum(['TargetStatus', 'ServerInstanceLabel'])

export type TargetFilterName = z.infer<typeof TargetFilterNameSchema>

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

export const postXAmzTargetCodeDeploy20141006AddTagsToOnPremisesInstancesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeDeploy_20141006.AddTagsToOnPremisesInstances'),
  }),
  json: AddTagsToOnPremisesInstancesInputSchema,
})

export const postXAmzTargetCodeDeploy20141006BatchGetApplicationRevisionsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeDeploy_20141006.BatchGetApplicationRevisions'),
  }),
  json: BatchGetApplicationRevisionsInputSchema,
  response: BatchGetApplicationRevisionsOutputSchema,
})

export const postXAmzTargetCodeDeploy20141006BatchGetApplicationsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeDeploy_20141006.BatchGetApplications'),
  }),
  json: BatchGetApplicationsInputSchema,
  response: BatchGetApplicationsOutputSchema,
})

export const postXAmzTargetCodeDeploy20141006BatchGetDeploymentGroupsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeDeploy_20141006.BatchGetDeploymentGroups'),
  }),
  json: BatchGetDeploymentGroupsInputSchema,
  response: BatchGetDeploymentGroupsOutputSchema,
})

export const postXAmzTargetCodeDeploy20141006BatchGetDeploymentInstancesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeDeploy_20141006.BatchGetDeploymentInstances'),
  }),
  json: BatchGetDeploymentInstancesInputSchema,
  response: BatchGetDeploymentInstancesOutputSchema,
})

export const postXAmzTargetCodeDeploy20141006BatchGetDeploymentTargetsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeDeploy_20141006.BatchGetDeploymentTargets'),
  }),
  json: BatchGetDeploymentTargetsInputSchema,
  response: BatchGetDeploymentTargetsOutputSchema,
})

export const postXAmzTargetCodeDeploy20141006BatchGetDeploymentsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeDeploy_20141006.BatchGetDeployments'),
  }),
  json: BatchGetDeploymentsInputSchema,
  response: BatchGetDeploymentsOutputSchema,
})

export const postXAmzTargetCodeDeploy20141006BatchGetOnPremisesInstancesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeDeploy_20141006.BatchGetOnPremisesInstances'),
  }),
  json: BatchGetOnPremisesInstancesInputSchema,
  response: BatchGetOnPremisesInstancesOutputSchema,
})

export const postXAmzTargetCodeDeploy20141006ContinueDeploymentHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeDeploy_20141006.ContinueDeployment'),
  }),
  json: ContinueDeploymentInputSchema,
})

export const postXAmzTargetCodeDeploy20141006CreateApplicationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeDeploy_20141006.CreateApplication'),
  }),
  json: CreateApplicationInputSchema,
  response: CreateApplicationOutputSchema,
})

export const postXAmzTargetCodeDeploy20141006CreateDeploymentHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeDeploy_20141006.CreateDeployment'),
  }),
  json: CreateDeploymentInputSchema,
  response: CreateDeploymentOutputSchema,
})

export const postXAmzTargetCodeDeploy20141006CreateDeploymentConfigHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeDeploy_20141006.CreateDeploymentConfig'),
  }),
  json: CreateDeploymentConfigInputSchema,
  response: CreateDeploymentConfigOutputSchema,
})

export const postXAmzTargetCodeDeploy20141006CreateDeploymentGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeDeploy_20141006.CreateDeploymentGroup'),
  }),
  json: CreateDeploymentGroupInputSchema,
  response: CreateDeploymentGroupOutputSchema,
})

export const postXAmzTargetCodeDeploy20141006DeleteApplicationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeDeploy_20141006.DeleteApplication'),
  }),
  json: DeleteApplicationInputSchema,
})

export const postXAmzTargetCodeDeploy20141006DeleteDeploymentConfigHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeDeploy_20141006.DeleteDeploymentConfig'),
  }),
  json: DeleteDeploymentConfigInputSchema,
})

export const postXAmzTargetCodeDeploy20141006DeleteDeploymentGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeDeploy_20141006.DeleteDeploymentGroup'),
  }),
  json: DeleteDeploymentGroupInputSchema,
  response: DeleteDeploymentGroupOutputSchema,
})

export const postXAmzTargetCodeDeploy20141006DeleteGitHubAccountTokenHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeDeploy_20141006.DeleteGitHubAccountToken'),
  }),
  json: DeleteGitHubAccountTokenInputSchema,
  response: DeleteGitHubAccountTokenOutputSchema,
})

export const postXAmzTargetCodeDeploy20141006DeleteResourcesByExternalIdHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeDeploy_20141006.DeleteResourcesByExternalId'),
  }),
  json: DeleteResourcesByExternalIdInputSchema,
  response: DeleteResourcesByExternalIdOutputSchema,
})

export const postXAmzTargetCodeDeploy20141006DeregisterOnPremisesInstanceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeDeploy_20141006.DeregisterOnPremisesInstance'),
  }),
  json: DeregisterOnPremisesInstanceInputSchema,
})

export const postXAmzTargetCodeDeploy20141006GetApplicationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeDeploy_20141006.GetApplication'),
  }),
  json: GetApplicationInputSchema,
  response: GetApplicationOutputSchema,
})

export const postXAmzTargetCodeDeploy20141006GetApplicationRevisionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeDeploy_20141006.GetApplicationRevision'),
  }),
  json: GetApplicationRevisionInputSchema,
  response: GetApplicationRevisionOutputSchema,
})

export const postXAmzTargetCodeDeploy20141006GetDeploymentHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeDeploy_20141006.GetDeployment'),
  }),
  json: GetDeploymentInputSchema,
  response: GetDeploymentOutputSchema,
})

export const postXAmzTargetCodeDeploy20141006GetDeploymentConfigHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeDeploy_20141006.GetDeploymentConfig'),
  }),
  json: GetDeploymentConfigInputSchema,
  response: GetDeploymentConfigOutputSchema,
})

export const postXAmzTargetCodeDeploy20141006GetDeploymentGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeDeploy_20141006.GetDeploymentGroup'),
  }),
  json: GetDeploymentGroupInputSchema,
  response: GetDeploymentGroupOutputSchema,
})

export const postXAmzTargetCodeDeploy20141006GetDeploymentInstanceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeDeploy_20141006.GetDeploymentInstance'),
  }),
  json: GetDeploymentInstanceInputSchema,
  response: GetDeploymentInstanceOutputSchema,
})

export const postXAmzTargetCodeDeploy20141006GetDeploymentTargetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeDeploy_20141006.GetDeploymentTarget'),
  }),
  json: GetDeploymentTargetInputSchema,
  response: GetDeploymentTargetOutputSchema,
})

export const postXAmzTargetCodeDeploy20141006GetOnPremisesInstanceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeDeploy_20141006.GetOnPremisesInstance'),
  }),
  json: GetOnPremisesInstanceInputSchema,
  response: GetOnPremisesInstanceOutputSchema,
})

export const postXAmzTargetCodeDeploy20141006ListApplicationRevisionsHandler = defineHandler({
  query: z.object({ nextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeDeploy_20141006.ListApplicationRevisions'),
  }),
  json: ListApplicationRevisionsInputSchema,
  response: ListApplicationRevisionsOutputSchema,
})

export const postXAmzTargetCodeDeploy20141006ListApplicationsHandler = defineHandler({
  query: z.object({ nextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeDeploy_20141006.ListApplications'),
  }),
  json: ListApplicationsInputSchema,
  response: ListApplicationsOutputSchema,
})

export const postXAmzTargetCodeDeploy20141006ListDeploymentConfigsHandler = defineHandler({
  query: z.object({ nextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeDeploy_20141006.ListDeploymentConfigs'),
  }),
  json: ListDeploymentConfigsInputSchema,
  response: ListDeploymentConfigsOutputSchema,
})

export const postXAmzTargetCodeDeploy20141006ListDeploymentGroupsHandler = defineHandler({
  query: z.object({ nextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeDeploy_20141006.ListDeploymentGroups'),
  }),
  json: ListDeploymentGroupsInputSchema,
  response: ListDeploymentGroupsOutputSchema,
})

export const postXAmzTargetCodeDeploy20141006ListDeploymentInstancesHandler = defineHandler({
  query: z.object({ nextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeDeploy_20141006.ListDeploymentInstances'),
  }),
  json: ListDeploymentInstancesInputSchema,
  response: ListDeploymentInstancesOutputSchema,
})

export const postXAmzTargetCodeDeploy20141006ListDeploymentTargetsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeDeploy_20141006.ListDeploymentTargets'),
  }),
  json: ListDeploymentTargetsInputSchema,
  response: ListDeploymentTargetsOutputSchema,
})

export const postXAmzTargetCodeDeploy20141006ListDeploymentsHandler = defineHandler({
  query: z.object({ nextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeDeploy_20141006.ListDeployments'),
  }),
  json: ListDeploymentsInputSchema,
  response: ListDeploymentsOutputSchema,
})

export const postXAmzTargetCodeDeploy20141006ListGitHubAccountTokenNamesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeDeploy_20141006.ListGitHubAccountTokenNames'),
  }),
  json: ListGitHubAccountTokenNamesInputSchema,
  response: ListGitHubAccountTokenNamesOutputSchema,
})

export const postXAmzTargetCodeDeploy20141006ListOnPremisesInstancesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeDeploy_20141006.ListOnPremisesInstances'),
  }),
  json: ListOnPremisesInstancesInputSchema,
  response: ListOnPremisesInstancesOutputSchema,
})

export const postXAmzTargetCodeDeploy20141006ListTagsForResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeDeploy_20141006.ListTagsForResource'),
  }),
  json: ListTagsForResourceInputSchema,
  response: ListTagsForResourceOutputSchema,
})

export const postXAmzTargetCodeDeploy20141006PutLifecycleEventHookExecutionStatusHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('CodeDeploy_20141006.PutLifecycleEventHookExecutionStatus'),
    }),
    json: PutLifecycleEventHookExecutionStatusInputSchema,
    response: PutLifecycleEventHookExecutionStatusOutputSchema,
  })

export const postXAmzTargetCodeDeploy20141006RegisterApplicationRevisionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeDeploy_20141006.RegisterApplicationRevision'),
  }),
  json: RegisterApplicationRevisionInputSchema,
})

export const postXAmzTargetCodeDeploy20141006RegisterOnPremisesInstanceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeDeploy_20141006.RegisterOnPremisesInstance'),
  }),
  json: RegisterOnPremisesInstanceInputSchema,
})

export const postXAmzTargetCodeDeploy20141006RemoveTagsFromOnPremisesInstancesHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('CodeDeploy_20141006.RemoveTagsFromOnPremisesInstances'),
    }),
    json: RemoveTagsFromOnPremisesInstancesInputSchema,
  })

export const postXAmzTargetCodeDeploy20141006SkipWaitTimeForInstanceTerminationHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('CodeDeploy_20141006.SkipWaitTimeForInstanceTermination'),
    }),
    json: SkipWaitTimeForInstanceTerminationInputSchema,
  })

export const postXAmzTargetCodeDeploy20141006StopDeploymentHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeDeploy_20141006.StopDeployment'),
  }),
  json: StopDeploymentInputSchema,
  response: StopDeploymentOutputSchema,
})

export const postXAmzTargetCodeDeploy20141006TagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeDeploy_20141006.TagResource'),
  }),
  json: TagResourceInputSchema,
  response: TagResourceOutputSchema,
})

export const postXAmzTargetCodeDeploy20141006UntagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeDeploy_20141006.UntagResource'),
  }),
  json: UntagResourceInputSchema,
  response: UntagResourceOutputSchema,
})

export const postXAmzTargetCodeDeploy20141006UpdateApplicationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeDeploy_20141006.UpdateApplication'),
  }),
  json: UpdateApplicationInputSchema,
})

export const postXAmzTargetCodeDeploy20141006UpdateDeploymentGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeDeploy_20141006.UpdateDeploymentGroup'),
  }),
  json: UpdateDeploymentGroupInputSchema,
  response: UpdateDeploymentGroupOutputSchema,
})
