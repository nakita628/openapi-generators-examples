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

export const KeySchema = Type.String({ ref: 'Key' })

export type Key = Static<typeof KeySchema>

export const ValueSchema = Type.String({ ref: 'Value' })

export type Value = Static<typeof ValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Optional(Type.Intersect([KeySchema, Type.Any({ description: "The tag's key." })])),
    Value: Type.Optional(
      Type.Intersect([ValueSchema, Type.Any({ description: "The tag's value." })]),
    ),
  },
  { ref: 'Tag', description: 'Information about a tag.' },
)

export type Tag = Static<typeof TagSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'TagList' })

export type TagList = Static<typeof TagListSchema>

export const InstanceNameSchema = Type.String({ ref: 'InstanceName' })

export type InstanceName = Static<typeof InstanceNameSchema>

export const InstanceNameListSchema = Type.Array(InstanceNameSchema, { ref: 'InstanceNameList' })

export type InstanceNameList = Static<typeof InstanceNameListSchema>

export const AddTagsToOnPremisesInstancesInputSchema = Type.Object(
  {
    tags: Type.Intersect([
      TagListSchema,
      Type.Any({
        description:
          '<p>The tag key-value pairs to add to the on-premises instances.</p> <p>Keys and values are both required. Keys cannot be null or empty strings. Value-only tags are not allowed.</p>',
      }),
    ]),
    instanceNames: Type.Intersect([
      InstanceNameListSchema,
      Type.Any({ description: 'The names of the on-premises instances to which to add tags.' }),
    ]),
  },
  {
    ref: 'AddTagsToOnPremisesInstancesInput',
    description: 'Represents the input of, and adds tags to, an on-premises instance operation.',
  },
)

export type AddTagsToOnPremisesInstancesInput = Static<
  typeof AddTagsToOnPremisesInstancesInputSchema
>

export const InstanceNameRequiredExceptionSchema = Type.Any({
  ref: 'InstanceNameRequiredException',
})

export type InstanceNameRequiredException = Static<typeof InstanceNameRequiredExceptionSchema>

export const InvalidInstanceNameExceptionSchema = Type.Any({ ref: 'InvalidInstanceNameException' })

export type InvalidInstanceNameException = Static<typeof InvalidInstanceNameExceptionSchema>

export const TagRequiredExceptionSchema = Type.Any({ ref: 'TagRequiredException' })

export type TagRequiredException = Static<typeof TagRequiredExceptionSchema>

export const InvalidTagExceptionSchema = Type.Any({ ref: 'InvalidTagException' })

export type InvalidTagException = Static<typeof InvalidTagExceptionSchema>

export const TagLimitExceededExceptionSchema = Type.Any({ ref: 'TagLimitExceededException' })

export type TagLimitExceededException = Static<typeof TagLimitExceededExceptionSchema>

export const InstanceLimitExceededExceptionSchema = Type.Any({
  ref: 'InstanceLimitExceededException',
})

export type InstanceLimitExceededException = Static<typeof InstanceLimitExceededExceptionSchema>

export const InstanceNotRegisteredExceptionSchema = Type.Any({
  ref: 'InstanceNotRegisteredException',
})

export type InstanceNotRegisteredException = Static<typeof InstanceNotRegisteredExceptionSchema>

export const ApplicationNameSchema = Type.String({
  ref: 'ApplicationName',
  minLength: 1,
  maxLength: 100,
})

export type ApplicationName = Static<typeof ApplicationNameSchema>

export const ErrorMessageSchema = Type.String({ ref: 'ErrorMessage' })

export type ErrorMessage = Static<typeof ErrorMessageSchema>

export const RevisionLocationTypeSchema = Type.Union(
  [
    Type.Literal('S3'),
    Type.Literal('GitHub'),
    Type.Literal('String'),
    Type.Literal('AppSpecContent'),
  ],
  { ref: 'RevisionLocationType' },
)

export type RevisionLocationType = Static<typeof RevisionLocationTypeSchema>

export const S3BucketSchema = Type.String({ ref: 'S3Bucket' })

export type S3Bucket = Static<typeof S3BucketSchema>

export const S3KeySchema = Type.String({ ref: 'S3Key' })

export type S3Key = Static<typeof S3KeySchema>

export const BundleTypeSchema = Type.Union(
  [
    Type.Literal('tar'),
    Type.Literal('tgz'),
    Type.Literal('zip'),
    Type.Literal('YAML'),
    Type.Literal('JSON'),
  ],
  { ref: 'BundleType' },
)

export type BundleType = Static<typeof BundleTypeSchema>

export const VersionIdSchema = Type.String({ ref: 'VersionId' })

export type VersionId = Static<typeof VersionIdSchema>

export const ETagSchema = Type.String({ ref: 'ETag' })

export type ETag = Static<typeof ETagSchema>

export const S3LocationSchema = Type.Object(
  {
    bucket: Type.Optional(
      Type.Intersect([
        S3BucketSchema,
        Type.Any({
          description: 'The name of the Amazon S3 bucket where the application revision is stored.',
        }),
      ]),
    ),
    key: Type.Optional(
      Type.Intersect([
        S3KeySchema,
        Type.Any({
          description:
            'The name of the Amazon S3 object that represents the bundled artifacts for the application revision.',
        }),
      ]),
    ),
    bundleType: Type.Optional(
      Type.Intersect([
        BundleTypeSchema,
        Type.Any({
          description:
            '<p>The file type of the application revision. Must be one of the following:</p> <ul> <li> <p> <code>tar</code>: A tar archive file.</p> </li> <li> <p> <code>tgz</code>: A compressed tar archive file.</p> </li> <li> <p> <code>zip</code>: A zip archive file.</p> </li> </ul>',
        }),
      ]),
    ),
    version: Type.Optional(
      Type.Intersect([
        VersionIdSchema,
        Type.Any({
          description:
            '<p>A specific version of the Amazon S3 object that represents the bundled artifacts for the application revision.</p> <p>If the version is not specified, the system uses the most recent version by default.</p>',
        }),
      ]),
    ),
    eTag: Type.Optional(
      Type.Intersect([
        ETagSchema,
        Type.Any({
          description:
            '<p>The ETag of the Amazon S3 object that represents the bundled artifacts for the application revision.</p> <p>If the ETag is not specified as an input parameter, ETag validation of the object is skipped.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'S3Location',
    description: 'Information about the location of application artifacts stored in Amazon S3.',
  },
)

export type S3Location = Static<typeof S3LocationSchema>

export const RepositorySchema = Type.String({ ref: 'Repository' })

export type Repository = Static<typeof RepositorySchema>

export const CommitIdSchema = Type.String({ ref: 'CommitId' })

export type CommitId = Static<typeof CommitIdSchema>

export const GitHubLocationSchema = Type.Object(
  {
    repository: Type.Optional(
      Type.Intersect([
        RepositorySchema,
        Type.Any({
          description:
            '<p>The GitHub account and repository pair that stores a reference to the commit that represents the bundled artifacts for the application revision. </p> <p>Specified as account/repository.</p>',
        }),
      ]),
    ),
    commitId: Type.Optional(
      Type.Intersect([
        CommitIdSchema,
        Type.Any({
          description:
            'The SHA1 commit ID of the GitHub commit that represents the bundled artifacts for the application revision.',
        }),
      ]),
    ),
  },
  {
    ref: 'GitHubLocation',
    description: 'Information about the location of application artifacts stored in GitHub.',
  },
)

export type GitHubLocation = Static<typeof GitHubLocationSchema>

export const RawStringContentSchema = Type.String({ ref: 'RawStringContent' })

export type RawStringContent = Static<typeof RawStringContentSchema>

export const RawStringSha256Schema = Type.String({ ref: 'RawStringSha256' })

export type RawStringSha256 = Static<typeof RawStringSha256Schema>

export const RawStringSchema = Type.Object(
  {
    content: Type.Optional(
      Type.Intersect([
        RawStringContentSchema,
        Type.Any({
          description:
            'The YAML-formatted or JSON-formatted revision string. It includes information about which Lambda function to update and optional Lambda functions that validate deployment lifecycle events.',
        }),
      ]),
    ),
    sha256: Type.Optional(
      Type.Intersect([
        RawStringSha256Schema,
        Type.Any({ description: 'The SHA256 hash value of the revision content.' }),
      ]),
    ),
  },
  {
    ref: 'RawString',
    description:
      'A revision for an Lambda deployment that is a YAML-formatted or JSON-formatted string. For Lambda deployments, the revision is the same as the AppSpec file.RawString and String revision type are deprecated, use AppSpecContent type instead.',
    deprecated: true,
  },
)

export type RawString = Static<typeof RawStringSchema>

export const AppSpecContentSchema = Type.Object(
  {
    content: Type.Optional(
      Type.Intersect([
        RawStringContentSchema,
        Type.Any({
          description:
            '<p> The YAML-formatted or JSON-formatted revision string. </p> <p> For an Lambda deployment, the content includes a Lambda function name, the alias for its original version, and the alias for its replacement version. The deployment shifts traffic from the original version of the Lambda function to the replacement version. </p> <p> For an Amazon ECS deployment, the content includes the task name, information about the load balancer that serves traffic to the container, and more. </p> <p> For both types of deployments, the content can specify Lambda functions that run at specified hooks, such as <code>BeforeInstall</code>, during a deployment. </p>',
        }),
      ]),
    ),
    sha256: Type.Optional(
      Type.Intersect([
        RawStringSha256Schema,
        Type.Any({ description: ' The SHA256 hash value of the revision content. ' }),
      ]),
    ),
  },
  {
    ref: 'AppSpecContent',
    description:
      ' A revision for an Lambda or Amazon ECS deployment that is a YAML-formatted or JSON-formatted string. For Lambda and Amazon ECS deployments, the revision is the same as the AppSpec file. This method replaces the deprecated <code>RawString</code> data type. ',
  },
)

export type AppSpecContent = Static<typeof AppSpecContentSchema>

export const RevisionLocationSchema = Type.Object(
  {
    revisionType: Type.Optional(
      Type.Intersect([
        RevisionLocationTypeSchema,
        Type.Any({
          description:
            '<p>The type of application revision:</p> <ul> <li> <p>S3: An application revision stored in Amazon S3.</p> </li> <li> <p>GitHub: An application revision stored in GitHub (EC2/On-premises deployments only).</p> </li> <li> <p>String: A YAML-formatted or JSON-formatted string (Lambda deployments only).</p> </li> <li> <p>AppSpecContent: An <code>AppSpecContent</code> object that contains the contents of an AppSpec file for an Lambda or Amazon ECS deployment. The content is formatted as JSON or YAML stored as a RawString.</p> </li> </ul>',
        }),
      ]),
    ),
    s3Location: Type.Optional(
      Type.Intersect([
        S3LocationSchema,
        Type.Any({
          description: 'Information about the location of a revision stored in Amazon S3. ',
        }),
      ]),
    ),
    gitHubLocation: Type.Optional(
      Type.Intersect([
        GitHubLocationSchema,
        Type.Any({
          description: 'Information about the location of application artifacts stored in GitHub.',
        }),
      ]),
    ),
    string: Type.Optional(
      Type.Intersect([
        RawStringSchema,
        Type.Any({
          description:
            'Information about the location of an Lambda deployment revision stored as a RawString.',
        }),
      ]),
    ),
    appSpecContent: Type.Optional(
      Type.Intersect([
        AppSpecContentSchema,
        Type.Any({
          description:
            ' The content of an AppSpec file for an Lambda or Amazon ECS deployment. The content is formatted as JSON or YAML and stored as a RawString. ',
        }),
      ]),
    ),
  },
  {
    ref: 'RevisionLocation',
    description: 'Information about the location of an application revision.',
  },
)

export type RevisionLocation = Static<typeof RevisionLocationSchema>

export const DescriptionSchema = Type.String({ ref: 'Description' })

export type Description = Static<typeof DescriptionSchema>

export const DeploymentGroupNameSchema = Type.String({
  ref: 'DeploymentGroupName',
  minLength: 1,
  maxLength: 100,
})

export type DeploymentGroupName = Static<typeof DeploymentGroupNameSchema>

export const DeploymentGroupsListSchema = Type.Array(DeploymentGroupNameSchema, {
  ref: 'DeploymentGroupsList',
})

export type DeploymentGroupsList = Static<typeof DeploymentGroupsListSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const GenericRevisionInfoSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A comment about the revision.' }),
      ]),
    ),
    deploymentGroups: Type.Optional(
      Type.Intersect([
        DeploymentGroupsListSchema,
        Type.Any({
          description: 'The deployment groups for which this is the current target revision.',
        }),
      ]),
    ),
    firstUsedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'When the revision was first used by CodeDeploy.' }),
      ]),
    ),
    lastUsedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'When the revision was last used by CodeDeploy.' }),
      ]),
    ),
    registerTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'When the revision was registered with CodeDeploy.' }),
      ]),
    ),
  },
  { ref: 'GenericRevisionInfo', description: 'Information about an application revision.' },
)

export type GenericRevisionInfo = Static<typeof GenericRevisionInfoSchema>

export const RevisionInfoSchema = Type.Object(
  {
    revisionLocation: Type.Optional(
      Type.Intersect([
        RevisionLocationSchema,
        Type.Any({
          description: 'Information about the location and type of an application revision.',
        }),
      ]),
    ),
    genericRevisionInfo: Type.Optional(
      Type.Intersect([
        GenericRevisionInfoSchema,
        Type.Any({
          description:
            'Information about an application revision, including usage details and associated deployment groups.',
        }),
      ]),
    ),
  },
  { ref: 'RevisionInfo', description: 'Information about an application revision.' },
)

export type RevisionInfo = Static<typeof RevisionInfoSchema>

export const RevisionInfoListSchema = Type.Array(RevisionInfoSchema, { ref: 'RevisionInfoList' })

export type RevisionInfoList = Static<typeof RevisionInfoListSchema>

export const BatchGetApplicationRevisionsOutputSchema = Type.Object(
  {
    applicationName: Type.Optional(
      Type.Intersect([
        ApplicationNameSchema,
        Type.Any({ description: 'The name of the application that corresponds to the revisions.' }),
      ]),
    ),
    errorMessage: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({
          description: 'Information about errors that might have occurred during the API call.',
        }),
      ]),
    ),
    revisions: Type.Optional(
      Type.Intersect([
        RevisionInfoListSchema,
        Type.Any({
          description:
            'Additional information about the revisions, including the type and location.',
        }),
      ]),
    ),
  },
  {
    ref: 'BatchGetApplicationRevisionsOutput',
    description: 'Represents the output of a <code>BatchGetApplicationRevisions</code> operation.',
  },
)

export type BatchGetApplicationRevisionsOutput = Static<
  typeof BatchGetApplicationRevisionsOutputSchema
>

export const RevisionLocationListSchema = Type.Array(RevisionLocationSchema, {
  ref: 'RevisionLocationList',
})

export type RevisionLocationList = Static<typeof RevisionLocationListSchema>

export const BatchGetApplicationRevisionsInputSchema = Type.Object(
  {
    applicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({
        description:
          'The name of an CodeDeploy application about which to get revision information.',
      }),
    ]),
    revisions: Type.Intersect([
      RevisionLocationListSchema,
      Type.Any({
        description:
          'An array of <code>RevisionLocation</code> objects that specify information to get about the application revisions, including type and location. The maximum number of <code>RevisionLocation</code> objects you can specify is 25.',
      }),
    ]),
  },
  {
    ref: 'BatchGetApplicationRevisionsInput',
    description: 'Represents the input of a <code>BatchGetApplicationRevisions</code> operation.',
  },
)

export type BatchGetApplicationRevisionsInput = Static<
  typeof BatchGetApplicationRevisionsInputSchema
>

export const ApplicationDoesNotExistExceptionSchema = Type.Any({
  ref: 'ApplicationDoesNotExistException',
})

export type ApplicationDoesNotExistException = Static<typeof ApplicationDoesNotExistExceptionSchema>

export const ApplicationNameRequiredExceptionSchema = Type.Any({
  ref: 'ApplicationNameRequiredException',
})

export type ApplicationNameRequiredException = Static<typeof ApplicationNameRequiredExceptionSchema>

export const InvalidApplicationNameExceptionSchema = Type.Any({
  ref: 'InvalidApplicationNameException',
})

export type InvalidApplicationNameException = Static<typeof InvalidApplicationNameExceptionSchema>

export const RevisionRequiredExceptionSchema = Type.Any({ ref: 'RevisionRequiredException' })

export type RevisionRequiredException = Static<typeof RevisionRequiredExceptionSchema>

export const InvalidRevisionExceptionSchema = Type.Any({ ref: 'InvalidRevisionException' })

export type InvalidRevisionException = Static<typeof InvalidRevisionExceptionSchema>

export const BatchLimitExceededExceptionSchema = Type.Any({ ref: 'BatchLimitExceededException' })

export type BatchLimitExceededException = Static<typeof BatchLimitExceededExceptionSchema>

export const ApplicationIdSchema = Type.String({ ref: 'ApplicationId' })

export type ApplicationId = Static<typeof ApplicationIdSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const GitHubAccountTokenNameSchema = Type.String({ ref: 'GitHubAccountTokenName' })

export type GitHubAccountTokenName = Static<typeof GitHubAccountTokenNameSchema>

export const ComputePlatformSchema = Type.Union(
  [Type.Literal('Server'), Type.Literal('Lambda'), Type.Literal('ECS')],
  { ref: 'ComputePlatform' },
)

export type ComputePlatform = Static<typeof ComputePlatformSchema>

export const ApplicationInfoSchema = Type.Object(
  {
    applicationId: Type.Optional(
      Type.Intersect([ApplicationIdSchema, Type.Any({ description: 'The application ID.' })]),
    ),
    applicationName: Type.Optional(
      Type.Intersect([ApplicationNameSchema, Type.Any({ description: 'The application name.' })]),
    ),
    createTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time at which the application was created.' }),
      ]),
    ),
    linkedToGitHub: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'True if the user has authenticated with GitHub for the specified application. Otherwise, false.',
        }),
      ]),
    ),
    gitHubAccountName: Type.Optional(
      Type.Intersect([
        GitHubAccountTokenNameSchema,
        Type.Any({ description: 'The name for a connection to a GitHub account.' }),
      ]),
    ),
    computePlatform: Type.Optional(
      Type.Intersect([
        ComputePlatformSchema,
        Type.Any({
          description:
            'The destination platform type for deployment of the application (<code>Lambda</code> or <code>Server</code>).',
        }),
      ]),
    ),
  },
  { ref: 'ApplicationInfo', description: 'Information about an application.' },
)

export type ApplicationInfo = Static<typeof ApplicationInfoSchema>

export const ApplicationsInfoListSchema = Type.Array(ApplicationInfoSchema, {
  ref: 'ApplicationsInfoList',
})

export type ApplicationsInfoList = Static<typeof ApplicationsInfoListSchema>

export const BatchGetApplicationsOutputSchema = Type.Object(
  {
    applicationsInfo: Type.Optional(
      Type.Intersect([
        ApplicationsInfoListSchema,
        Type.Any({ description: 'Information about the applications.' }),
      ]),
    ),
  },
  {
    ref: 'BatchGetApplicationsOutput',
    description: 'Represents the output of a <code>BatchGetApplications</code> operation.',
  },
)

export type BatchGetApplicationsOutput = Static<typeof BatchGetApplicationsOutputSchema>

export const ApplicationsListSchema = Type.Array(ApplicationNameSchema, { ref: 'ApplicationsList' })

export type ApplicationsList = Static<typeof ApplicationsListSchema>

export const BatchGetApplicationsInputSchema = Type.Object(
  {
    applicationNames: Type.Intersect([
      ApplicationsListSchema,
      Type.Any({
        description:
          'A list of application names separated by spaces. The maximum number of application names you can specify is 100.',
      }),
    ]),
  },
  {
    ref: 'BatchGetApplicationsInput',
    description: 'Represents the input of a <code>BatchGetApplications</code> operation.',
  },
)

export type BatchGetApplicationsInput = Static<typeof BatchGetApplicationsInputSchema>

export const DeploymentGroupIdSchema = Type.String({ ref: 'DeploymentGroupId' })

export type DeploymentGroupId = Static<typeof DeploymentGroupIdSchema>

export const DeploymentConfigNameSchema = Type.String({
  ref: 'DeploymentConfigName',
  minLength: 1,
  maxLength: 100,
})

export type DeploymentConfigName = Static<typeof DeploymentConfigNameSchema>

export const EC2TagFilterTypeSchema = Type.Union(
  [Type.Literal('KEY_ONLY'), Type.Literal('VALUE_ONLY'), Type.Literal('KEY_AND_VALUE')],
  { ref: 'EC2TagFilterType' },
)

export type EC2TagFilterType = Static<typeof EC2TagFilterTypeSchema>

export const EC2TagFilterSchema = Type.Object(
  {
    Key: Type.Optional(
      Type.Intersect([KeySchema, Type.Any({ description: 'The tag filter key.' })]),
    ),
    Value: Type.Optional(
      Type.Intersect([ValueSchema, Type.Any({ description: 'The tag filter value.' })]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        EC2TagFilterTypeSchema,
        Type.Any({
          description:
            '<p>The tag filter type:</p> <ul> <li> <p> <code>KEY_ONLY</code>: Key only.</p> </li> <li> <p> <code>VALUE_ONLY</code>: Value only.</p> </li> <li> <p> <code>KEY_AND_VALUE</code>: Key and value.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'EC2TagFilter', description: 'Information about an EC2 tag filter.' },
)

export type EC2TagFilter = Static<typeof EC2TagFilterSchema>

export const EC2TagFilterListSchema = Type.Array(EC2TagFilterSchema, { ref: 'EC2TagFilterList' })

export type EC2TagFilterList = Static<typeof EC2TagFilterListSchema>

export const TagFilterTypeSchema = Type.Union(
  [Type.Literal('KEY_ONLY'), Type.Literal('VALUE_ONLY'), Type.Literal('KEY_AND_VALUE')],
  { ref: 'TagFilterType' },
)

export type TagFilterType = Static<typeof TagFilterTypeSchema>

export const TagFilterSchema = Type.Object(
  {
    Key: Type.Optional(
      Type.Intersect([
        KeySchema,
        Type.Any({ description: 'The on-premises instance tag filter key.' }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([
        ValueSchema,
        Type.Any({ description: 'The on-premises instance tag filter value.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        TagFilterTypeSchema,
        Type.Any({
          description:
            '<p>The on-premises instance tag filter type:</p> <ul> <li> <p>KEY_ONLY: Key only.</p> </li> <li> <p>VALUE_ONLY: Value only.</p> </li> <li> <p>KEY_AND_VALUE: Key and value.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'TagFilter', description: 'Information about an on-premises instance tag filter.' },
)

export type TagFilter = Static<typeof TagFilterSchema>

export const TagFilterListSchema = Type.Array(TagFilterSchema, { ref: 'TagFilterList' })

export type TagFilterList = Static<typeof TagFilterListSchema>

export const AutoScalingGroupNameSchema = Type.String({ ref: 'AutoScalingGroupName' })

export type AutoScalingGroupName = Static<typeof AutoScalingGroupNameSchema>

export const AutoScalingGroupHookSchema = Type.String({ ref: 'AutoScalingGroupHook' })

export type AutoScalingGroupHook = Static<typeof AutoScalingGroupHookSchema>

export const AutoScalingGroupSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        AutoScalingGroupNameSchema,
        Type.Any({ description: 'The Auto Scaling group name.' }),
      ]),
    ),
    hook: Type.Optional(
      Type.Intersect([
        AutoScalingGroupHookSchema,
        Type.Any({ description: 'An Auto Scaling lifecycle event hook name.' }),
      ]),
    ),
  },
  { ref: 'AutoScalingGroup', description: 'Information about an Auto Scaling group.' },
)

export type AutoScalingGroup = Static<typeof AutoScalingGroupSchema>

export const AutoScalingGroupListSchema = Type.Array(AutoScalingGroupSchema, {
  ref: 'AutoScalingGroupList',
})

export type AutoScalingGroupList = Static<typeof AutoScalingGroupListSchema>

export const RoleSchema = Type.String({ ref: 'Role' })

export type Role = Static<typeof RoleSchema>

export const TriggerNameSchema = Type.String({ ref: 'TriggerName' })

export type TriggerName = Static<typeof TriggerNameSchema>

export const TriggerTargetArnSchema = Type.String({ ref: 'TriggerTargetArn' })

export type TriggerTargetArn = Static<typeof TriggerTargetArnSchema>

export const TriggerEventTypeSchema = Type.Union(
  [
    Type.Literal('DeploymentStart'),
    Type.Literal('DeploymentSuccess'),
    Type.Literal('DeploymentFailure'),
    Type.Literal('DeploymentStop'),
    Type.Literal('DeploymentRollback'),
    Type.Literal('DeploymentReady'),
    Type.Literal('InstanceStart'),
    Type.Literal('InstanceSuccess'),
    Type.Literal('InstanceFailure'),
    Type.Literal('InstanceReady'),
  ],
  { ref: 'TriggerEventType' },
)

export type TriggerEventType = Static<typeof TriggerEventTypeSchema>

export const TriggerEventTypeListSchema = Type.Array(TriggerEventTypeSchema, {
  ref: 'TriggerEventTypeList',
})

export type TriggerEventTypeList = Static<typeof TriggerEventTypeListSchema>

export const TriggerConfigSchema = Type.Object(
  {
    triggerName: Type.Optional(
      Type.Intersect([
        TriggerNameSchema,
        Type.Any({ description: 'The name of the notification trigger.' }),
      ]),
    ),
    triggerTargetArn: Type.Optional(
      Type.Intersect([
        TriggerTargetArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the Amazon Simple Notification Service topic through which notifications about deployment or instance events are sent.',
        }),
      ]),
    ),
    triggerEvents: Type.Optional(
      Type.Intersect([
        TriggerEventTypeListSchema,
        Type.Any({ description: 'The event type or types for which notifications are triggered.' }),
      ]),
    ),
  },
  {
    ref: 'TriggerConfig',
    description: 'Information about notification triggers for the deployment group.',
  },
)

export type TriggerConfig = Static<typeof TriggerConfigSchema>

export const TriggerConfigListSchema = Type.Array(TriggerConfigSchema, { ref: 'TriggerConfigList' })

export type TriggerConfigList = Static<typeof TriggerConfigListSchema>

export const AlarmNameSchema = Type.String({ ref: 'AlarmName' })

export type AlarmName = Static<typeof AlarmNameSchema>

export const AlarmSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        AlarmNameSchema,
        Type.Any({
          description:
            'The name of the alarm. Maximum length is 255 characters. Each alarm name can be used only once in a list of alarms.',
        }),
      ]),
    ),
  },
  { ref: 'Alarm', description: 'Information about an alarm.' },
)

export type Alarm = Static<typeof AlarmSchema>

export const AlarmListSchema = Type.Array(AlarmSchema, { ref: 'AlarmList' })

export type AlarmList = Static<typeof AlarmListSchema>

export const AlarmConfigurationSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Indicates whether the alarm configuration is enabled.' }),
      ]),
    ),
    ignorePollAlarmFailure: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "<p>Indicates whether a deployment should continue if information about the current state of alarms cannot be retrieved from Amazon CloudWatch. The default value is false.</p> <ul> <li> <p> <code>true</code>: The deployment proceeds even if alarm status information can't be retrieved from Amazon CloudWatch.</p> </li> <li> <p> <code>false</code>: The deployment stops if alarm status information can't be retrieved from Amazon CloudWatch.</p> </li> </ul>",
        }),
      ]),
    ),
    alarms: Type.Optional(
      Type.Intersect([
        AlarmListSchema,
        Type.Any({
          description:
            'A list of alarms configured for the deployment or deployment group. A maximum of 10 alarms can be added.',
        }),
      ]),
    ),
  },
  {
    ref: 'AlarmConfiguration',
    description: 'Information about alarms associated with a deployment or deployment group.',
  },
)

export type AlarmConfiguration = Static<typeof AlarmConfigurationSchema>

export const AutoRollbackEventSchema = Type.Union(
  [
    Type.Literal('DEPLOYMENT_FAILURE'),
    Type.Literal('DEPLOYMENT_STOP_ON_ALARM'),
    Type.Literal('DEPLOYMENT_STOP_ON_REQUEST'),
  ],
  { ref: 'AutoRollbackEvent' },
)

export type AutoRollbackEvent = Static<typeof AutoRollbackEventSchema>

export const AutoRollbackEventsListSchema = Type.Array(AutoRollbackEventSchema, {
  ref: 'AutoRollbackEventsList',
})

export type AutoRollbackEventsList = Static<typeof AutoRollbackEventsListSchema>

export const AutoRollbackConfigurationSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether a defined automatic rollback configuration is currently enabled.',
        }),
      ]),
    ),
    events: Type.Optional(
      Type.Intersect([
        AutoRollbackEventsListSchema,
        Type.Any({ description: 'The event type or types that trigger a rollback.' }),
      ]),
    ),
  },
  {
    ref: 'AutoRollbackConfiguration',
    description:
      'Information about a configuration for automatically rolling back to a previous version of an application revision when a deployment is not completed successfully.',
  },
)

export type AutoRollbackConfiguration = Static<typeof AutoRollbackConfigurationSchema>

export const DeploymentTypeSchema = Type.Union(
  [Type.Literal('IN_PLACE'), Type.Literal('BLUE_GREEN')],
  { ref: 'DeploymentType' },
)

export type DeploymentType = Static<typeof DeploymentTypeSchema>

export const DeploymentOptionSchema = Type.Union(
  [Type.Literal('WITH_TRAFFIC_CONTROL'), Type.Literal('WITHOUT_TRAFFIC_CONTROL')],
  { ref: 'DeploymentOption' },
)

export type DeploymentOption = Static<typeof DeploymentOptionSchema>

export const DeploymentStyleSchema = Type.Object(
  {
    deploymentType: Type.Optional(
      Type.Intersect([
        DeploymentTypeSchema,
        Type.Any({
          description:
            'Indicates whether to run an in-place deployment or a blue/green deployment.',
        }),
      ]),
    ),
    deploymentOption: Type.Optional(
      Type.Intersect([
        DeploymentOptionSchema,
        Type.Any({
          description: 'Indicates whether to route deployment traffic behind a load balancer.',
        }),
      ]),
    ),
  },
  {
    ref: 'DeploymentStyle',
    description:
      'Information about the type of deployment, either in-place or blue/green, you want to run and whether to route deployment traffic behind a load balancer.',
  },
)

export type DeploymentStyle = Static<typeof DeploymentStyleSchema>

export const OutdatedInstancesStrategySchema = Type.Union(
  [Type.Literal('UPDATE'), Type.Literal('IGNORE')],
  { ref: 'OutdatedInstancesStrategy' },
)

export type OutdatedInstancesStrategy = Static<typeof OutdatedInstancesStrategySchema>

export const InstanceActionSchema = Type.Union(
  [Type.Literal('TERMINATE'), Type.Literal('KEEP_ALIVE')],
  { ref: 'InstanceAction' },
)

export type InstanceAction = Static<typeof InstanceActionSchema>

export const DurationSchema = Type.Integer({ ref: 'Duration' })

export type Duration = Static<typeof DurationSchema>

export const BlueInstanceTerminationOptionSchema = Type.Object(
  {
    action: Type.Optional(
      Type.Intersect([
        InstanceActionSchema,
        Type.Any({
          description:
            '<p>The action to take on instances in the original environment after a successful blue/green deployment.</p> <ul> <li> <p> <code>TERMINATE</code>: Instances are terminated after a specified wait time.</p> </li> <li> <p> <code>KEEP_ALIVE</code>: Instances are left running after they are deregistered from the load balancer and removed from the deployment group.</p> </li> </ul>',
        }),
      ]),
    ),
    terminationWaitTimeInMinutes: Type.Optional(
      Type.Intersect([
        DurationSchema,
        Type.Any({
          description:
            '<p>For an Amazon EC2 deployment, the number of minutes to wait after a successful blue/green deployment before terminating instances from the original environment.</p> <p> For an Amazon ECS deployment, the number of minutes before deleting the original (blue) task set. During an Amazon ECS deployment, CodeDeploy shifts traffic from the original (blue) task set to a replacement (green) task set. </p> <p> The maximum setting is 2880 minutes (2 days). </p>',
        }),
      ]),
    ),
  },
  {
    ref: 'BlueInstanceTerminationOption',
    description:
      'Information about whether instances in the original environment are terminated when a blue/green deployment is successful. <code>BlueInstanceTerminationOption</code> does not apply to Lambda deployments. ',
  },
)

export type BlueInstanceTerminationOption = Static<typeof BlueInstanceTerminationOptionSchema>

export const DeploymentReadyActionSchema = Type.Union(
  [Type.Literal('CONTINUE_DEPLOYMENT'), Type.Literal('STOP_DEPLOYMENT')],
  { ref: 'DeploymentReadyAction' },
)

export type DeploymentReadyAction = Static<typeof DeploymentReadyActionSchema>

export const DeploymentReadyOptionSchema = Type.Object(
  {
    actionOnTimeout: Type.Optional(
      Type.Intersect([
        DeploymentReadyActionSchema,
        Type.Any({
          description:
            '<p>Information about when to reroute traffic from an original environment to a replacement environment in a blue/green deployment.</p> <ul> <li> <p>CONTINUE_DEPLOYMENT: Register new instances with the load balancer immediately after the new application revision is installed on the instances in the replacement environment.</p> </li> <li> <p>STOP_DEPLOYMENT: Do not register new instances with a load balancer unless traffic rerouting is started using <a>ContinueDeployment</a>. If traffic rerouting is not started before the end of the specified wait period, the deployment status is changed to Stopped.</p> </li> </ul>',
        }),
      ]),
    ),
    waitTimeInMinutes: Type.Optional(
      Type.Intersect([
        DurationSchema,
        Type.Any({
          description:
            'The number of minutes to wait before the status of a blue/green deployment is changed to Stopped if rerouting is not started manually. Applies only to the <code>STOP_DEPLOYMENT</code> option for <code>actionOnTimeout</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'DeploymentReadyOption',
    description:
      'Information about how traffic is rerouted to instances in a replacement environment in a blue/green deployment.',
  },
)

export type DeploymentReadyOption = Static<typeof DeploymentReadyOptionSchema>

export const GreenFleetProvisioningActionSchema = Type.Union(
  [Type.Literal('DISCOVER_EXISTING'), Type.Literal('COPY_AUTO_SCALING_GROUP')],
  { ref: 'GreenFleetProvisioningAction' },
)

export type GreenFleetProvisioningAction = Static<typeof GreenFleetProvisioningActionSchema>

export const GreenFleetProvisioningOptionSchema = Type.Object(
  {
    action: Type.Optional(
      Type.Intersect([
        GreenFleetProvisioningActionSchema,
        Type.Any({
          description:
            '<p>The method used to add instances to a replacement environment.</p> <ul> <li> <p> <code>DISCOVER_EXISTING</code>: Use instances that already exist or will be created manually.</p> </li> <li> <p> <code>COPY_AUTO_SCALING_GROUP</code>: Use settings from a specified Auto Scaling group to define and create instances in a new Auto Scaling group.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'GreenFleetProvisioningOption',
    description:
      'Information about the instances that belong to the replacement environment in a blue/green deployment.',
  },
)

export type GreenFleetProvisioningOption = Static<typeof GreenFleetProvisioningOptionSchema>

export const BlueGreenDeploymentConfigurationSchema = Type.Object(
  {
    terminateBlueInstancesOnDeploymentSuccess: Type.Optional(
      Type.Intersect([
        BlueInstanceTerminationOptionSchema,
        Type.Any({
          description:
            'Information about whether to terminate instances in the original fleet during a blue/green deployment.',
        }),
      ]),
    ),
    deploymentReadyOption: Type.Optional(
      Type.Intersect([
        DeploymentReadyOptionSchema,
        Type.Any({
          description:
            'Information about the action to take when newly provisioned instances are ready to receive traffic in a blue/green deployment.',
        }),
      ]),
    ),
    greenFleetProvisioningOption: Type.Optional(
      Type.Intersect([
        GreenFleetProvisioningOptionSchema,
        Type.Any({
          description:
            'Information about how instances are provisioned for a replacement environment in a blue/green deployment.',
        }),
      ]),
    ),
  },
  {
    ref: 'BlueGreenDeploymentConfiguration',
    description: 'Information about blue/green deployment options for a deployment group.',
  },
)

export type BlueGreenDeploymentConfiguration = Static<typeof BlueGreenDeploymentConfigurationSchema>

export const ELBNameSchema = Type.String({ ref: 'ELBName' })

export type ELBName = Static<typeof ELBNameSchema>

export const ELBInfoSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        ELBNameSchema,
        Type.Any({
          description:
            'For blue/green deployments, the name of the load balancer that is used to route traffic from original instances to replacement instances in a blue/green deployment. For in-place deployments, the name of the load balancer that instances are deregistered from so they are not serving traffic during a deployment, and then re-registered with after the deployment is complete.',
        }),
      ]),
    ),
  },
  {
    ref: 'ELBInfo',
    description:
      'Information about a load balancer in Elastic Load Balancing to use in a deployment. Instances are registered directly with a load balancer, and traffic is routed to the load balancer.',
  },
)

export type ELBInfo = Static<typeof ELBInfoSchema>

export const ELBInfoListSchema = Type.Array(ELBInfoSchema, { ref: 'ELBInfoList' })

export type ELBInfoList = Static<typeof ELBInfoListSchema>

export const TargetGroupNameSchema = Type.String({ ref: 'TargetGroupName' })

export type TargetGroupName = Static<typeof TargetGroupNameSchema>

export const TargetGroupInfoSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        TargetGroupNameSchema,
        Type.Any({
          description:
            'For blue/green deployments, the name of the target group that instances in the original environment are deregistered from, and instances in the replacement environment are registered with. For in-place deployments, the name of the target group that instances are deregistered from, so they are not serving traffic during a deployment, and then re-registered with after the deployment is complete. ',
        }),
      ]),
    ),
  },
  {
    ref: 'TargetGroupInfo',
    description:
      'Information about a target group in Elastic Load Balancing to use in a deployment. Instances are registered as targets in a target group, and traffic is routed to the target group.',
  },
)

export type TargetGroupInfo = Static<typeof TargetGroupInfoSchema>

export const TargetGroupInfoListSchema = Type.Array(TargetGroupInfoSchema, {
  ref: 'TargetGroupInfoList',
})

export type TargetGroupInfoList = Static<typeof TargetGroupInfoListSchema>

export const ListenerArnSchema = Type.String({ ref: 'ListenerArn' })

export type ListenerArn = Static<typeof ListenerArnSchema>

export const ListenerArnListSchema = Type.Array(ListenerArnSchema, { ref: 'ListenerArnList' })

export type ListenerArnList = Static<typeof ListenerArnListSchema>

export const TrafficRouteSchema = Type.Object(
  {
    listenerArns: Type.Optional(
      Type.Intersect([
        ListenerArnListSchema,
        Type.Any({
          description:
            ' The Amazon Resource Name (ARN) of one listener. The listener identifies the route between a target group and a load balancer. This is an array of strings with a maximum size of one. ',
        }),
      ]),
    ),
  },
  {
    ref: 'TrafficRoute',
    description:
      ' Information about a listener. The listener contains the path used to route traffic that is received from the load balancer to a target group. ',
  },
)

export type TrafficRoute = Static<typeof TrafficRouteSchema>

export const TargetGroupPairInfoSchema = Type.Object(
  {
    targetGroups: Type.Optional(
      Type.Intersect([
        TargetGroupInfoListSchema,
        Type.Any({
          description:
            ' One pair of target groups. One is associated with the original task set. The second is associated with the task set that serves traffic after the deployment is complete. ',
        }),
      ]),
    ),
    prodTrafficRoute: Type.Optional(
      Type.Intersect([
        TrafficRouteSchema,
        Type.Any({
          description:
            ' The path used by a load balancer to route production traffic when an Amazon ECS deployment is complete. ',
        }),
      ]),
    ),
    testTrafficRoute: Type.Optional(
      Type.Intersect([
        TrafficRouteSchema,
        Type.Any({
          description:
            ' An optional path used by a load balancer to route test traffic after an Amazon ECS deployment. Validation can occur while test traffic is served during a deployment. ',
        }),
      ]),
    ),
  },
  {
    ref: 'TargetGroupPairInfo',
    description:
      ' Information about two target groups and how traffic is routed during an Amazon ECS deployment. An optional test traffic route can be specified. ',
  },
)

export type TargetGroupPairInfo = Static<typeof TargetGroupPairInfoSchema>

export const TargetGroupPairInfoListSchema = Type.Array(TargetGroupPairInfoSchema, {
  ref: 'TargetGroupPairInfoList',
})

export type TargetGroupPairInfoList = Static<typeof TargetGroupPairInfoListSchema>

export const LoadBalancerInfoSchema = Type.Object(
  {
    elbInfoList: Type.Optional(
      Type.Intersect([
        ELBInfoListSchema,
        Type.Any({
          description:
            '<p>An array that contains information about the load balancer to use for load balancing in a deployment. In Elastic Load Balancing, load balancers are used with Classic Load Balancers.</p> <note> <p> Adding more than one load balancer to the array is not supported. </p> </note>',
        }),
      ]),
    ),
    targetGroupInfoList: Type.Optional(
      Type.Intersect([
        TargetGroupInfoListSchema,
        Type.Any({
          description:
            '<p>An array that contains information about the target group to use for load balancing in a deployment. In Elastic Load Balancing, target groups are used with Application Load Balancers.</p> <note> <p> Adding more than one target group to the array is not supported. </p> </note>',
        }),
      ]),
    ),
    targetGroupPairInfoList: Type.Optional(
      Type.Intersect([
        TargetGroupPairInfoListSchema,
        Type.Any({
          description:
            ' The target group pair information. This is an array of <code>TargeGroupPairInfo</code> objects with a maximum size of one. ',
        }),
      ]),
    ),
  },
  {
    ref: 'LoadBalancerInfo',
    description:
      'Information about the Elastic Load Balancing load balancer or target group used in a deployment.',
  },
)

export type LoadBalancerInfo = Static<typeof LoadBalancerInfoSchema>

export const DeploymentIdSchema = Type.String({ ref: 'DeploymentId' })

export type DeploymentId = Static<typeof DeploymentIdSchema>

export const DeploymentStatusSchema = Type.Union(
  [
    Type.Literal('Created'),
    Type.Literal('Queued'),
    Type.Literal('InProgress'),
    Type.Literal('Baking'),
    Type.Literal('Succeeded'),
    Type.Literal('Failed'),
    Type.Literal('Stopped'),
    Type.Literal('Ready'),
  ],
  { ref: 'DeploymentStatus' },
)

export type DeploymentStatus = Static<typeof DeploymentStatusSchema>

export const LastDeploymentInfoSchema = Type.Object(
  {
    deploymentId: Type.Optional(
      Type.Intersect([
        DeploymentIdSchema,
        Type.Any({ description: ' The unique ID of a deployment. ' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        DeploymentStatusSchema,
        Type.Any({ description: 'The status of the most recent deployment.' }),
      ]),
    ),
    endTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'A timestamp that indicates when the most recent deployment to the deployment group was complete.',
        }),
      ]),
    ),
    createTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'A timestamp that indicates when the most recent deployment to the deployment group started.',
        }),
      ]),
    ),
  },
  {
    ref: 'LastDeploymentInfo',
    description:
      'Information about the most recent attempted or successful deployment to a deployment group.',
  },
)

export type LastDeploymentInfo = Static<typeof LastDeploymentInfoSchema>

export const EC2TagSetListSchema = Type.Array(EC2TagFilterListSchema, { ref: 'EC2TagSetList' })

export type EC2TagSetList = Static<typeof EC2TagSetListSchema>

export const EC2TagSetSchema = Type.Object(
  {
    ec2TagSetList: Type.Optional(
      Type.Intersect([
        EC2TagSetListSchema,
        Type.Any({
          description:
            'A list that contains other lists of Amazon EC2 instance tag groups. For an instance to be included in the deployment group, it must be identified by all of the tag groups in the list.',
        }),
      ]),
    ),
  },
  { ref: 'EC2TagSet', description: 'Information about groups of Amazon EC2 instance tags.' },
)

export type EC2TagSet = Static<typeof EC2TagSetSchema>

export const OnPremisesTagSetListSchema = Type.Array(TagFilterListSchema, {
  ref: 'OnPremisesTagSetList',
})

export type OnPremisesTagSetList = Static<typeof OnPremisesTagSetListSchema>

export const OnPremisesTagSetSchema = Type.Object(
  {
    onPremisesTagSetList: Type.Optional(
      Type.Intersect([
        OnPremisesTagSetListSchema,
        Type.Any({
          description:
            'A list that contains other lists of on-premises instance tag groups. For an instance to be included in the deployment group, it must be identified by all of the tag groups in the list.',
        }),
      ]),
    ),
  },
  {
    ref: 'OnPremisesTagSet',
    description: 'Information about groups of on-premises instance tags.',
  },
)

export type OnPremisesTagSet = Static<typeof OnPremisesTagSetSchema>

export const ECSServiceNameSchema = Type.String({ ref: 'ECSServiceName' })

export type ECSServiceName = Static<typeof ECSServiceNameSchema>

export const ECSClusterNameSchema = Type.String({ ref: 'ECSClusterName' })

export type ECSClusterName = Static<typeof ECSClusterNameSchema>

export const ECSServiceSchema = Type.Object(
  {
    serviceName: Type.Optional(
      Type.Intersect([
        ECSServiceNameSchema,
        Type.Any({ description: ' The name of the target Amazon ECS service. ' }),
      ]),
    ),
    clusterName: Type.Optional(
      Type.Intersect([
        ECSClusterNameSchema,
        Type.Any({
          description: ' The name of the cluster that the Amazon ECS service is associated with. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ECSService',
    description:
      " Contains the service and cluster names used to identify an Amazon ECS deployment's target. ",
  },
)

export type ECSService = Static<typeof ECSServiceSchema>

export const ECSServiceListSchema = Type.Array(ECSServiceSchema, { ref: 'ECSServiceList' })

export type ECSServiceList = Static<typeof ECSServiceListSchema>

export const DeploymentGroupInfoSchema = Type.Object(
  {
    applicationName: Type.Optional(
      Type.Intersect([ApplicationNameSchema, Type.Any({ description: 'The application name.' })]),
    ),
    deploymentGroupId: Type.Optional(
      Type.Intersect([
        DeploymentGroupIdSchema,
        Type.Any({ description: 'The deployment group ID.' }),
      ]),
    ),
    deploymentGroupName: Type.Optional(
      Type.Intersect([
        DeploymentGroupNameSchema,
        Type.Any({ description: 'The deployment group name.' }),
      ]),
    ),
    deploymentConfigName: Type.Optional(
      Type.Intersect([
        DeploymentConfigNameSchema,
        Type.Any({ description: 'The deployment configuration name.' }),
      ]),
    ),
    ec2TagFilters: Type.Optional(
      Type.Intersect([
        EC2TagFilterListSchema,
        Type.Any({
          description:
            'The Amazon EC2 tags on which to filter. The deployment group includes EC2 instances with any of the specified tags.',
        }),
      ]),
    ),
    onPremisesInstanceTagFilters: Type.Optional(
      Type.Intersect([
        TagFilterListSchema,
        Type.Any({
          description:
            'The on-premises instance tags on which to filter. The deployment group includes on-premises instances with any of the specified tags.',
        }),
      ]),
    ),
    autoScalingGroups: Type.Optional(
      Type.Intersect([
        AutoScalingGroupListSchema,
        Type.Any({ description: 'A list of associated Auto Scaling groups.' }),
      ]),
    ),
    serviceRoleArn: Type.Optional(
      Type.Intersect([
        RoleSchema,
        Type.Any({
          description:
            'A service role Amazon Resource Name (ARN) that grants CodeDeploy permission to make calls to Amazon Web Services services on your behalf. For more information, see <a href="https://docs.aws.amazon.com/codedeploy/latest/userguide/getting-started-create-service-role.html">Create a Service Role for CodeDeploy</a> in the <i>CodeDeploy User Guide</i>.',
        }),
      ]),
    ),
    targetRevision: Type.Optional(
      Type.Intersect([
        RevisionLocationSchema,
        Type.Any({
          description:
            "Information about the deployment group's target revision, including type and location.",
        }),
      ]),
    ),
    triggerConfigurations: Type.Optional(
      Type.Intersect([
        TriggerConfigListSchema,
        Type.Any({
          description: 'Information about triggers associated with the deployment group.',
        }),
      ]),
    ),
    alarmConfiguration: Type.Optional(
      Type.Intersect([
        AlarmConfigurationSchema,
        Type.Any({ description: 'A list of alarms associated with the deployment group.' }),
      ]),
    ),
    autoRollbackConfiguration: Type.Optional(
      Type.Intersect([
        AutoRollbackConfigurationSchema,
        Type.Any({
          description:
            'Information about the automatic rollback configuration associated with the deployment group.',
        }),
      ]),
    ),
    deploymentStyle: Type.Optional(
      Type.Intersect([
        DeploymentStyleSchema,
        Type.Any({
          description:
            'Information about the type of deployment, either in-place or blue/green, you want to run and whether to route deployment traffic behind a load balancer.',
        }),
      ]),
    ),
    outdatedInstancesStrategy: Type.Optional(
      Type.Intersect([
        OutdatedInstancesStrategySchema,
        Type.Any({
          description:
            "<p>Indicates what happens when new Amazon EC2 instances are launched mid-deployment and do not receive the deployed application revision.</p> <p>If this option is set to <code>UPDATE</code> or is unspecified, CodeDeploy initiates one or more 'auto-update outdated instances' deployments to apply the deployed application revision to the new Amazon EC2 instances.</p> <p>If this option is set to <code>IGNORE</code>, CodeDeploy does not initiate a deployment to update the new Amazon EC2 instances. This may result in instances having different revisions.</p>",
        }),
      ]),
    ),
    blueGreenDeploymentConfiguration: Type.Optional(
      Type.Intersect([
        BlueGreenDeploymentConfigurationSchema,
        Type.Any({
          description: 'Information about blue/green deployment options for a deployment group.',
        }),
      ]),
    ),
    loadBalancerInfo: Type.Optional(
      Type.Intersect([
        LoadBalancerInfoSchema,
        Type.Any({ description: 'Information about the load balancer to use in a deployment.' }),
      ]),
    ),
    lastSuccessfulDeployment: Type.Optional(
      Type.Intersect([
        LastDeploymentInfoSchema,
        Type.Any({
          description:
            'Information about the most recent successful deployment to the deployment group.',
        }),
      ]),
    ),
    lastAttemptedDeployment: Type.Optional(
      Type.Intersect([
        LastDeploymentInfoSchema,
        Type.Any({
          description:
            'Information about the most recent attempted deployment to the deployment group.',
        }),
      ]),
    ),
    ec2TagSet: Type.Optional(
      Type.Intersect([
        EC2TagSetSchema,
        Type.Any({
          description:
            'Information about groups of tags applied to an Amazon EC2 instance. The deployment group includes only Amazon EC2 instances identified by all of the tag groups. Cannot be used in the same call as ec2TagFilters.',
        }),
      ]),
    ),
    onPremisesTagSet: Type.Optional(
      Type.Intersect([
        OnPremisesTagSetSchema,
        Type.Any({
          description:
            'Information about groups of tags applied to an on-premises instance. The deployment group includes only on-premises instances identified by all the tag groups. Cannot be used in the same call as onPremisesInstanceTagFilters.',
        }),
      ]),
    ),
    computePlatform: Type.Optional(
      Type.Intersect([
        ComputePlatformSchema,
        Type.Any({
          description:
            'The destination platform type for the deployment (<code>Lambda</code>, <code>Server</code>, or <code>ECS</code>).',
        }),
      ]),
    ),
    ecsServices: Type.Optional(
      Type.Intersect([
        ECSServiceListSchema,
        Type.Any({
          description:
            ' The target Amazon ECS services in the deployment group. This applies only to deployment groups that use the Amazon ECS compute platform. A target Amazon ECS service is specified as an Amazon ECS cluster and service name pair using the format <code>&lt;clustername&gt;:&lt;servicename&gt;</code>. ',
        }),
      ]),
    ),
  },
  { ref: 'DeploymentGroupInfo', description: 'Information about a deployment group.' },
)

export type DeploymentGroupInfo = Static<typeof DeploymentGroupInfoSchema>

export const DeploymentGroupInfoListSchema = Type.Array(DeploymentGroupInfoSchema, {
  ref: 'DeploymentGroupInfoList',
})

export type DeploymentGroupInfoList = Static<typeof DeploymentGroupInfoListSchema>

export const BatchGetDeploymentGroupsOutputSchema = Type.Object(
  {
    deploymentGroupsInfo: Type.Optional(
      Type.Intersect([
        DeploymentGroupInfoListSchema,
        Type.Any({ description: 'Information about the deployment groups.' }),
      ]),
    ),
    errorMessage: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({
          description: 'Information about errors that might have occurred during the API call.',
        }),
      ]),
    ),
  },
  {
    ref: 'BatchGetDeploymentGroupsOutput',
    description: 'Represents the output of a <code>BatchGetDeploymentGroups</code> operation.',
  },
)

export type BatchGetDeploymentGroupsOutput = Static<typeof BatchGetDeploymentGroupsOutputSchema>

export const BatchGetDeploymentGroupsInputSchema = Type.Object(
  {
    applicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({
        description:
          'The name of an CodeDeploy application associated with the applicable IAM or Amazon Web Services account.',
      }),
    ]),
    deploymentGroupNames: Type.Intersect([
      DeploymentGroupsListSchema,
      Type.Any({ description: 'The names of the deployment groups.' }),
    ]),
  },
  {
    ref: 'BatchGetDeploymentGroupsInput',
    description: 'Represents the input of a <code>BatchGetDeploymentGroups</code> operation.',
  },
)

export type BatchGetDeploymentGroupsInput = Static<typeof BatchGetDeploymentGroupsInputSchema>

export const DeploymentGroupNameRequiredExceptionSchema = Type.Any({
  ref: 'DeploymentGroupNameRequiredException',
})

export type DeploymentGroupNameRequiredException = Static<
  typeof DeploymentGroupNameRequiredExceptionSchema
>

export const InvalidDeploymentGroupNameExceptionSchema = Type.Any({
  ref: 'InvalidDeploymentGroupNameException',
})

export type InvalidDeploymentGroupNameException = Static<
  typeof InvalidDeploymentGroupNameExceptionSchema
>

export const DeploymentConfigDoesNotExistExceptionSchema = Type.Any({
  ref: 'DeploymentConfigDoesNotExistException',
})

export type DeploymentConfigDoesNotExistException = Static<
  typeof DeploymentConfigDoesNotExistExceptionSchema
>

export const InstanceIdSchema = Type.String({ ref: 'InstanceId' })

export type InstanceId = Static<typeof InstanceIdSchema>

export const InstanceStatusSchema = Type.Union(
  [
    Type.Literal('Pending'),
    Type.Literal('InProgress'),
    Type.Literal('Succeeded'),
    Type.Literal('Failed'),
    Type.Literal('Skipped'),
    Type.Literal('Unknown'),
    Type.Literal('Ready'),
  ],
  {
    ref: 'InstanceStatus',
    description: 'InstanceStatus is deprecated, use TargetStatus instead.',
    deprecated: true,
  },
)

export type InstanceStatus = Static<typeof InstanceStatusSchema>

export const LifecycleEventNameSchema = Type.String({ ref: 'LifecycleEventName' })

export type LifecycleEventName = Static<typeof LifecycleEventNameSchema>

export const LifecycleErrorCodeSchema = Type.Union(
  [
    Type.Literal('Success'),
    Type.Literal('ScriptMissing'),
    Type.Literal('ScriptNotExecutable'),
    Type.Literal('ScriptTimedOut'),
    Type.Literal('ScriptFailed'),
    Type.Literal('UnknownError'),
  ],
  { ref: 'LifecycleErrorCode' },
)

export type LifecycleErrorCode = Static<typeof LifecycleErrorCodeSchema>

export const ScriptNameSchema = Type.String({ ref: 'ScriptName' })

export type ScriptName = Static<typeof ScriptNameSchema>

export const LifecycleMessageSchema = Type.String({ ref: 'LifecycleMessage' })

export type LifecycleMessage = Static<typeof LifecycleMessageSchema>

export const LogTailSchema = Type.String({ ref: 'LogTail' })

export type LogTail = Static<typeof LogTailSchema>

export const DiagnosticsSchema = Type.Object(
  {
    errorCode: Type.Optional(
      Type.Intersect([
        LifecycleErrorCodeSchema,
        Type.Any({
          description:
            '<p>The associated error code:</p> <ul> <li> <p>Success: The specified script ran.</p> </li> <li> <p>ScriptMissing: The specified script was not found in the specified location.</p> </li> <li> <p>ScriptNotExecutable: The specified script is not a recognized executable file type.</p> </li> <li> <p>ScriptTimedOut: The specified script did not finish running in the specified time period.</p> </li> <li> <p>ScriptFailed: The specified script failed to run as expected.</p> </li> <li> <p>UnknownError: The specified script did not run for an unknown reason.</p> </li> </ul>',
        }),
      ]),
    ),
    scriptName: Type.Optional(
      Type.Intersect([ScriptNameSchema, Type.Any({ description: 'The name of the script.' })]),
    ),
    message: Type.Optional(
      Type.Intersect([
        LifecycleMessageSchema,
        Type.Any({ description: 'The message associated with the error.' }),
      ]),
    ),
    logTail: Type.Optional(
      Type.Intersect([
        LogTailSchema,
        Type.Any({
          description:
            '<p>The last portion of the diagnostic log.</p> <p>If available, CodeDeploy returns up to the last 4 KB of the diagnostic log.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'Diagnostics',
    description: 'Diagnostic information about executable scripts that are part of a deployment.',
  },
)

export type Diagnostics = Static<typeof DiagnosticsSchema>

export const LifecycleEventStatusSchema = Type.Union(
  [
    Type.Literal('Pending'),
    Type.Literal('InProgress'),
    Type.Literal('Succeeded'),
    Type.Literal('Failed'),
    Type.Literal('Skipped'),
    Type.Literal('Unknown'),
  ],
  { ref: 'LifecycleEventStatus' },
)

export type LifecycleEventStatus = Static<typeof LifecycleEventStatusSchema>

export const LifecycleEventSchema = Type.Object(
  {
    lifecycleEventName: Type.Optional(
      Type.Intersect([
        LifecycleEventNameSchema,
        Type.Any({
          description:
            'The deployment lifecycle event name, such as <code>ApplicationStop</code>, <code>BeforeInstall</code>, <code>AfterInstall</code>, <code>ApplicationStart</code>, or <code>ValidateService</code>.',
        }),
      ]),
    ),
    diagnostics: Type.Optional(
      Type.Intersect([
        DiagnosticsSchema,
        Type.Any({ description: 'Diagnostic information about the deployment lifecycle event.' }),
      ]),
    ),
    startTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'A timestamp that indicates when the deployment lifecycle event started.',
        }),
      ]),
    ),
    endTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'A timestamp that indicates when the deployment lifecycle event ended.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        LifecycleEventStatusSchema,
        Type.Any({
          description:
            '<p>The deployment lifecycle event status:</p> <ul> <li> <p>Pending: The deployment lifecycle event is pending.</p> </li> <li> <p>InProgress: The deployment lifecycle event is in progress.</p> </li> <li> <p>Succeeded: The deployment lifecycle event ran successfully.</p> </li> <li> <p>Failed: The deployment lifecycle event has failed.</p> </li> <li> <p>Skipped: The deployment lifecycle event has been skipped.</p> </li> <li> <p>Unknown: The deployment lifecycle event is unknown.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'LifecycleEvent', description: 'Information about a deployment lifecycle event.' },
)

export type LifecycleEvent = Static<typeof LifecycleEventSchema>

export const LifecycleEventListSchema = Type.Array(LifecycleEventSchema, {
  ref: 'LifecycleEventList',
})

export type LifecycleEventList = Static<typeof LifecycleEventListSchema>

export const InstanceTypeSchema = Type.Union([Type.Literal('Blue'), Type.Literal('Green')], {
  ref: 'InstanceType',
})

export type InstanceType = Static<typeof InstanceTypeSchema>

export const InstanceSummarySchema = Type.Object(
  {
    deploymentId: Type.Optional(
      Type.Intersect([
        DeploymentIdSchema,
        Type.Any({ description: ' The unique ID of a deployment. ' }),
      ]),
    ),
    instanceId: Type.Optional(
      Type.Intersect([InstanceIdSchema, Type.Any({ description: 'The instance ID.' })]),
    ),
    status: Type.Optional(
      Type.Intersect([
        InstanceStatusSchema,
        Type.Any({
          description:
            '<p>The deployment status for this instance:</p> <ul> <li> <p> <code>Pending</code>: The deployment is pending for this instance.</p> </li> <li> <p> <code>In Progress</code>: The deployment is in progress for this instance.</p> </li> <li> <p> <code>Succeeded</code>: The deployment has succeeded for this instance.</p> </li> <li> <p> <code>Failed</code>: The deployment has failed for this instance.</p> </li> <li> <p> <code>Skipped</code>: The deployment has been skipped for this instance.</p> </li> <li> <p> <code>Unknown</code>: The deployment status is unknown for this instance.</p> </li> </ul>',
        }),
      ]),
    ),
    lastUpdatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'A timestamp that indicates when the instance information was last updated.',
        }),
      ]),
    ),
    lifecycleEvents: Type.Optional(
      Type.Intersect([
        LifecycleEventListSchema,
        Type.Any({ description: 'A list of lifecycle events for this instance.' }),
      ]),
    ),
    instanceType: Type.Optional(
      Type.Intersect([
        InstanceTypeSchema,
        Type.Any({
          description:
            '<p>Information about which environment an instance belongs to in a blue/green deployment.</p> <ul> <li> <p>BLUE: The instance is part of the original environment.</p> </li> <li> <p>GREEN: The instance is part of the replacement environment.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'InstanceSummary',
    description:
      'Information about an instance in a deployment.InstanceSummary is deprecated, use DeploymentTarget instead.',
    deprecated: true,
  },
)

export type InstanceSummary = Static<typeof InstanceSummarySchema>

export const InstanceSummaryListSchema = Type.Array(InstanceSummarySchema, {
  ref: 'InstanceSummaryList',
})

export type InstanceSummaryList = Static<typeof InstanceSummaryListSchema>

export const BatchGetDeploymentInstancesOutputSchema = Type.Object(
  {
    instancesSummary: Type.Optional(
      Type.Intersect([
        InstanceSummaryListSchema,
        Type.Any({ description: 'Information about the instance.' }),
      ]),
    ),
    errorMessage: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({
          description: 'Information about errors that might have occurred during the API call.',
        }),
      ]),
    ),
  },
  {
    ref: 'BatchGetDeploymentInstancesOutput',
    description: 'Represents the output of a <code>BatchGetDeploymentInstances</code> operation.',
  },
)

export type BatchGetDeploymentInstancesOutput = Static<
  typeof BatchGetDeploymentInstancesOutputSchema
>

export const InstancesListSchema = Type.Array(InstanceIdSchema, { ref: 'InstancesList' })

export type InstancesList = Static<typeof InstancesListSchema>

export const BatchGetDeploymentInstancesInputSchema = Type.Object(
  {
    deploymentId: Type.Intersect([
      DeploymentIdSchema,
      Type.Any({ description: ' The unique ID of a deployment. ' }),
    ]),
    instanceIds: Type.Intersect([
      InstancesListSchema,
      Type.Any({
        description:
          'The unique IDs of instances used in the deployment. The maximum number of instance IDs you can specify is 25.',
      }),
    ]),
  },
  {
    ref: 'BatchGetDeploymentInstancesInput',
    description: ' Represents the input of a <code>BatchGetDeploymentInstances</code> operation. ',
  },
)

export type BatchGetDeploymentInstancesInput = Static<typeof BatchGetDeploymentInstancesInputSchema>

export const DeploymentIdRequiredExceptionSchema = Type.Any({
  ref: 'DeploymentIdRequiredException',
})

export type DeploymentIdRequiredException = Static<typeof DeploymentIdRequiredExceptionSchema>

export const DeploymentDoesNotExistExceptionSchema = Type.Any({
  ref: 'DeploymentDoesNotExistException',
})

export type DeploymentDoesNotExistException = Static<typeof DeploymentDoesNotExistExceptionSchema>

export const InstanceIdRequiredExceptionSchema = Type.Any({ ref: 'InstanceIdRequiredException' })

export type InstanceIdRequiredException = Static<typeof InstanceIdRequiredExceptionSchema>

export const InvalidDeploymentIdExceptionSchema = Type.Any({ ref: 'InvalidDeploymentIdException' })

export type InvalidDeploymentIdException = Static<typeof InvalidDeploymentIdExceptionSchema>

export const InvalidComputePlatformExceptionSchema = Type.Any({
  ref: 'InvalidComputePlatformException',
})

export type InvalidComputePlatformException = Static<typeof InvalidComputePlatformExceptionSchema>

export const DeploymentTargetTypeSchema = Type.Union(
  [
    Type.Literal('InstanceTarget'),
    Type.Literal('LambdaTarget'),
    Type.Literal('ECSTarget'),
    Type.Literal('CloudFormationTarget'),
  ],
  { ref: 'DeploymentTargetType' },
)

export type DeploymentTargetType = Static<typeof DeploymentTargetTypeSchema>

export const TargetIdSchema = Type.String({ ref: 'TargetId' })

export type TargetId = Static<typeof TargetIdSchema>

export const TargetArnSchema = Type.String({ ref: 'TargetArn' })

export type TargetArn = Static<typeof TargetArnSchema>

export const TargetStatusSchema = Type.Union(
  [
    Type.Literal('Pending'),
    Type.Literal('InProgress'),
    Type.Literal('Succeeded'),
    Type.Literal('Failed'),
    Type.Literal('Skipped'),
    Type.Literal('Unknown'),
    Type.Literal('Ready'),
  ],
  { ref: 'TargetStatus' },
)

export type TargetStatus = Static<typeof TargetStatusSchema>

export const TimeSchema = Type.String({ ref: 'Time', format: 'date-time' })

export type Time = Static<typeof TimeSchema>

export const TargetLabelSchema = Type.Union([Type.Literal('Blue'), Type.Literal('Green')], {
  ref: 'TargetLabel',
})

export type TargetLabel = Static<typeof TargetLabelSchema>

export const InstanceTargetSchema = Type.Object(
  {
    deploymentId: Type.Optional(
      Type.Intersect([
        DeploymentIdSchema,
        Type.Any({ description: ' The unique ID of a deployment. ' }),
      ]),
    ),
    targetId: Type.Optional(
      Type.Intersect([
        TargetIdSchema,
        Type.Any({
          description:
            ' The unique ID of a deployment target that has a type of <code>instanceTarget</code>. ',
        }),
      ]),
    ),
    targetArn: Type.Optional(
      Type.Intersect([
        TargetArnSchema,
        Type.Any({ description: ' The Amazon Resource Name (ARN) of the target. ' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        TargetStatusSchema,
        Type.Any({ description: " The status an EC2/On-premises deployment's target instance. " }),
      ]),
    ),
    lastUpdatedAt: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({
          description: ' The date and time when the target instance was updated by a deployment. ',
        }),
      ]),
    ),
    lifecycleEvents: Type.Optional(
      Type.Intersect([
        LifecycleEventListSchema,
        Type.Any({
          description: ' The lifecycle events of the deployment to this target instance. ',
        }),
      ]),
    ),
    instanceLabel: Type.Optional(
      Type.Intersect([
        TargetLabelSchema,
        Type.Any({
          description:
            ' A label that identifies whether the instance is an original target (<code>BLUE</code>) or a replacement target (<code>GREEN</code>). ',
        }),
      ]),
    ),
  },
  {
    ref: 'InstanceTarget',
    description:
      ' A target Amazon EC2 or on-premises instance during a deployment that uses the EC2/On-premises compute platform. ',
  },
)

export type InstanceTarget = Static<typeof InstanceTargetSchema>

export const LambdaFunctionNameSchema = Type.String({ ref: 'LambdaFunctionName' })

export type LambdaFunctionName = Static<typeof LambdaFunctionNameSchema>

export const LambdaFunctionAliasSchema = Type.String({ ref: 'LambdaFunctionAlias' })

export type LambdaFunctionAlias = Static<typeof LambdaFunctionAliasSchema>

export const VersionSchema = Type.String({ ref: 'Version' })

export type Version = Static<typeof VersionSchema>

export const TrafficWeightSchema = Type.Number({ ref: 'TrafficWeight' })

export type TrafficWeight = Static<typeof TrafficWeightSchema>

export const LambdaFunctionInfoSchema = Type.Object(
  {
    functionName: Type.Optional(
      Type.Intersect([
        LambdaFunctionNameSchema,
        Type.Any({ description: ' The name of a Lambda function. ' }),
      ]),
    ),
    functionAlias: Type.Optional(
      Type.Intersect([
        LambdaFunctionAliasSchema,
        Type.Any({
          description:
            ' The alias of a Lambda function. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/aliases-intro.html">Lambda Function Aliases</a> in the <i>Lambda Developer Guide</i>.',
        }),
      ]),
    ),
    currentVersion: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({
          description: ' The version of a Lambda function that production traffic points to. ',
        }),
      ]),
    ),
    targetVersion: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({
          description:
            ' The version of a Lambda function that production traffic points to after the Lambda function is deployed. ',
        }),
      ]),
    ),
    targetVersionWeight: Type.Optional(
      Type.Intersect([
        TrafficWeightSchema,
        Type.Any({
          description:
            ' The percentage of production traffic that the target version of a Lambda function receives. ',
        }),
      ]),
    ),
  },
  {
    ref: 'LambdaFunctionInfo',
    description: ' Information about a Lambda function specified in a deployment. ',
  },
)

export type LambdaFunctionInfo = Static<typeof LambdaFunctionInfoSchema>

export const LambdaTargetSchema = Type.Object(
  {
    deploymentId: Type.Optional(
      Type.Intersect([
        DeploymentIdSchema,
        Type.Any({ description: ' The unique ID of a deployment. ' }),
      ]),
    ),
    targetId: Type.Optional(
      Type.Intersect([
        TargetIdSchema,
        Type.Any({
          description:
            ' The unique ID of a deployment target that has a type of <code>lambdaTarget</code>. ',
        }),
      ]),
    ),
    targetArn: Type.Optional(
      Type.Intersect([
        TargetArnSchema,
        Type.Any({ description: ' The Amazon Resource Name (ARN) of the target. ' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        TargetStatusSchema,
        Type.Any({ description: " The status an Lambda deployment's target Lambda function. " }),
      ]),
    ),
    lastUpdatedAt: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({
          description:
            ' The date and time when the target Lambda function was updated by a deployment. ',
        }),
      ]),
    ),
    lifecycleEvents: Type.Optional(
      Type.Intersect([
        LifecycleEventListSchema,
        Type.Any({
          description: ' The lifecycle events of the deployment to this target Lambda function. ',
        }),
      ]),
    ),
    lambdaFunctionInfo: Type.Optional(
      Type.Intersect([
        LambdaFunctionInfoSchema,
        Type.Any({
          description:
            ' A <code>LambdaFunctionInfo</code> object that describes a target Lambda function. ',
        }),
      ]),
    ),
  },
  {
    ref: 'LambdaTarget',
    description: ' Information about the target Lambda function during an Lambda deployment. ',
  },
)

export type LambdaTarget = Static<typeof LambdaTargetSchema>

export const ECSTaskSetIdentifierSchema = Type.String({ ref: 'ECSTaskSetIdentifier' })

export type ECSTaskSetIdentifier = Static<typeof ECSTaskSetIdentifierSchema>

export const ECSTaskSetCountSchema = Type.Integer({ ref: 'ECSTaskSetCount' })

export type ECSTaskSetCount = Static<typeof ECSTaskSetCountSchema>

export const ECSTaskSetStatusSchema = Type.String({ ref: 'ECSTaskSetStatus' })

export type ECSTaskSetStatus = Static<typeof ECSTaskSetStatusSchema>

export const ECSTaskSetSchema = Type.Object(
  {
    identifer: Type.Optional(
      Type.Intersect([
        ECSTaskSetIdentifierSchema,
        Type.Any({ description: ' A unique ID of an <code>ECSTaskSet</code>. ' }),
      ]),
    ),
    desiredCount: Type.Optional(
      Type.Intersect([
        ECSTaskSetCountSchema,
        Type.Any({
          description:
            ' The number of tasks in a task set. During a deployment that uses the Amazon ECS compute type, CodeDeploy instructs Amazon ECS to create a new task set and uses this value to determine how many tasks to create. After the updated task set is created, CodeDeploy shifts traffic to the new task set. ',
        }),
      ]),
    ),
    pendingCount: Type.Optional(
      Type.Intersect([
        ECSTaskSetCountSchema,
        Type.Any({
          description:
            ' The number of tasks in the task set that are in the <code>PENDING</code> status during an Amazon ECS deployment. A task in the <code>PENDING</code> state is preparing to enter the <code>RUNNING</code> state. A task set enters the <code>PENDING</code> status when it launches for the first time, or when it is restarted after being in the <code>STOPPED</code> state. ',
        }),
      ]),
    ),
    runningCount: Type.Optional(
      Type.Intersect([
        ECSTaskSetCountSchema,
        Type.Any({
          description:
            ' The number of tasks in the task set that are in the <code>RUNNING</code> status during an Amazon ECS deployment. A task in the <code>RUNNING</code> state is running and ready for use. ',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        ECSTaskSetStatusSchema,
        Type.Any({
          description:
            '<p> The status of the task set. There are three valid task set statuses: </p> <ul> <li> <p> <code>PRIMARY</code>: Indicates the task set is serving production traffic. </p> </li> <li> <p> <code>ACTIVE</code>: Indicates the task set is not serving production traffic. </p> </li> <li> <p> <code>DRAINING</code>: Indicates the tasks in the task set are being stopped and their corresponding targets are being deregistered from their target group. </p> </li> </ul>',
        }),
      ]),
    ),
    trafficWeight: Type.Optional(
      Type.Intersect([
        TrafficWeightSchema,
        Type.Any({ description: ' The percentage of traffic served by this task set. ' }),
      ]),
    ),
    targetGroup: Type.Optional(
      Type.Intersect([
        TargetGroupInfoSchema,
        Type.Any({
          description:
            ' The target group associated with the task set. The target group is used by CodeDeploy to manage traffic to a task set. ',
        }),
      ]),
    ),
    taskSetLabel: Type.Optional(
      Type.Intersect([
        TargetLabelSchema,
        Type.Any({
          description:
            ' A label that identifies whether the ECS task set is an original target (<code>BLUE</code>) or a replacement target (<code>GREEN</code>). ',
        }),
      ]),
    ),
  },
  {
    ref: 'ECSTaskSet',
    description:
      ' Information about a set of Amazon ECS tasks in an CodeDeploy deployment. An Amazon ECS task set includes details such as the desired number of tasks, how many tasks are running, and whether the task set serves production traffic. An CodeDeploy application that uses the Amazon ECS compute platform deploys a containerized application in an Amazon ECS service as a task set. ',
  },
)

export type ECSTaskSet = Static<typeof ECSTaskSetSchema>

export const ECSTaskSetListSchema = Type.Array(ECSTaskSetSchema, { ref: 'ECSTaskSetList' })

export type ECSTaskSetList = Static<typeof ECSTaskSetListSchema>

export const ECSTargetSchema = Type.Object(
  {
    deploymentId: Type.Optional(
      Type.Intersect([
        DeploymentIdSchema,
        Type.Any({ description: ' The unique ID of a deployment. ' }),
      ]),
    ),
    targetId: Type.Optional(
      Type.Intersect([
        TargetIdSchema,
        Type.Any({
          description:
            ' The unique ID of a deployment target that has a type of <code>ecsTarget</code>. ',
        }),
      ]),
    ),
    targetArn: Type.Optional(
      Type.Intersect([
        TargetArnSchema,
        Type.Any({ description: ' The Amazon Resource Name (ARN) of the target. ' }),
      ]),
    ),
    lastUpdatedAt: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({
          description:
            ' The date and time when the target Amazon ECS application was updated by a deployment. ',
        }),
      ]),
    ),
    lifecycleEvents: Type.Optional(
      Type.Intersect([
        LifecycleEventListSchema,
        Type.Any({
          description:
            ' The lifecycle events of the deployment to this target Amazon ECS application. ',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        TargetStatusSchema,
        Type.Any({
          description: " The status an Amazon ECS deployment's target ECS application. ",
        }),
      ]),
    ),
    taskSetsInfo: Type.Optional(
      Type.Intersect([
        ECSTaskSetListSchema,
        Type.Any({
          description: ' The <code>ECSTaskSet</code> objects associated with the ECS target. ',
        }),
      ]),
    ),
  },
  { ref: 'ECSTarget', description: ' Information about the target of an Amazon ECS deployment. ' },
)

export type ECSTarget = Static<typeof ECSTargetSchema>

export const CloudFormationResourceTypeSchema = Type.String({ ref: 'CloudFormationResourceType' })

export type CloudFormationResourceType = Static<typeof CloudFormationResourceTypeSchema>

export const CloudFormationTargetSchema = Type.Object(
  {
    deploymentId: Type.Optional(
      Type.Intersect([
        DeploymentIdSchema,
        Type.Any({ description: 'The unique ID of an CloudFormation blue/green deployment.' }),
      ]),
    ),
    targetId: Type.Optional(
      Type.Intersect([
        TargetIdSchema,
        Type.Any({
          description:
            ' The unique ID of a deployment target that has a type of <code>CloudFormationTarget</code>. ',
        }),
      ]),
    ),
    lastUpdatedAt: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({
          description:
            ' The date and time when the target application was updated by an CloudFormation blue/green deployment. ',
        }),
      ]),
    ),
    lifecycleEvents: Type.Optional(
      Type.Intersect([
        LifecycleEventListSchema,
        Type.Any({
          description:
            ' The lifecycle events of the CloudFormation blue/green deployment to this target application. ',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        TargetStatusSchema,
        Type.Any({
          description:
            " The status of an CloudFormation blue/green deployment's target application. ",
        }),
      ]),
    ),
    resourceType: Type.Optional(
      Type.Intersect([
        CloudFormationResourceTypeSchema,
        Type.Any({
          description: 'The resource type for the CloudFormation blue/green deployment.',
        }),
      ]),
    ),
    targetVersionWeight: Type.Optional(
      Type.Intersect([
        TrafficWeightSchema,
        Type.Any({
          description:
            'The percentage of production traffic that the target version of an CloudFormation blue/green deployment receives.',
        }),
      ]),
    ),
  },
  {
    ref: 'CloudFormationTarget',
    description:
      ' Information about the target to be updated by an CloudFormation blue/green deployment. This target type is used for all deployments initiated by a CloudFormation stack update.',
  },
)

export type CloudFormationTarget = Static<typeof CloudFormationTargetSchema>

export const DeploymentTargetSchema = Type.Object(
  {
    deploymentTargetType: Type.Optional(
      Type.Intersect([
        DeploymentTargetTypeSchema,
        Type.Any({
          description:
            "The deployment type that is specific to the deployment's compute platform or deployments initiated by a CloudFormation stack update.",
        }),
      ]),
    ),
    instanceTarget: Type.Optional(
      Type.Intersect([
        InstanceTargetSchema,
        Type.Any({
          description:
            ' Information about the target for a deployment that uses the EC2/On-premises compute platform. ',
        }),
      ]),
    ),
    lambdaTarget: Type.Optional(
      Type.Intersect([
        LambdaTargetSchema,
        Type.Any({
          description:
            ' Information about the target for a deployment that uses the Lambda compute platform. ',
        }),
      ]),
    ),
    ecsTarget: Type.Optional(
      Type.Intersect([
        ECSTargetSchema,
        Type.Any({
          description:
            ' Information about the target for a deployment that uses the Amazon ECS compute platform. ',
        }),
      ]),
    ),
    cloudFormationTarget: Type.Optional(CloudFormationTargetSchema),
  },
  { ref: 'DeploymentTarget', description: ' Information about the deployment target. ' },
)

export type DeploymentTarget = Static<typeof DeploymentTargetSchema>

export const DeploymentTargetListSchema = Type.Array(DeploymentTargetSchema, {
  ref: 'DeploymentTargetList',
})

export type DeploymentTargetList = Static<typeof DeploymentTargetListSchema>

export const BatchGetDeploymentTargetsOutputSchema = Type.Object(
  {
    deploymentTargets: Type.Optional(
      Type.Intersect([
        DeploymentTargetListSchema,
        Type.Any({
          description:
            "<p> A list of target objects for a deployment. Each target object contains details about the target, such as its status and lifecycle events. The type of the target objects depends on the deployment' compute platform. </p> <ul> <li> <p> <b>EC2/On-premises</b>: Each target object is an Amazon EC2 or on-premises instance. </p> </li> <li> <p> <b>Lambda</b>: The target object is a specific version of an Lambda function. </p> </li> <li> <p> <b>Amazon ECS</b>: The target object is an Amazon ECS service. </p> </li> <li> <p> <b>CloudFormation</b>: The target object is an CloudFormation blue/green deployment. </p> </li> </ul>",
        }),
      ]),
    ),
  },
  { ref: 'BatchGetDeploymentTargetsOutput' },
)

export type BatchGetDeploymentTargetsOutput = Static<typeof BatchGetDeploymentTargetsOutputSchema>

export const TargetIdListSchema = Type.Array(TargetIdSchema, { ref: 'TargetIdList' })

export type TargetIdList = Static<typeof TargetIdListSchema>

export const BatchGetDeploymentTargetsInputSchema = Type.Object(
  {
    deploymentId: Type.Optional(
      Type.Intersect([
        DeploymentIdSchema,
        Type.Any({ description: ' The unique ID of a deployment. ' }),
      ]),
    ),
    targetIds: Type.Optional(
      Type.Intersect([
        TargetIdListSchema,
        Type.Any({
          description:
            '<p> The unique IDs of the deployment targets. The compute platform of the deployment determines the type of the targets and their formats. The maximum number of deployment target IDs you can specify is 25.</p> <ul> <li> <p> For deployments that use the EC2/On-premises compute platform, the target IDs are Amazon EC2 or on-premises instances IDs, and their target type is <code>instanceTarget</code>. </p> </li> <li> <p> For deployments that use the Lambda compute platform, the target IDs are the names of Lambda functions, and their target type is <code>instanceTarget</code>. </p> </li> <li> <p> For deployments that use the Amazon ECS compute platform, the target IDs are pairs of Amazon ECS clusters and services specified using the format <code>&lt;clustername&gt;:&lt;servicename&gt;</code>. Their target type is <code>ecsTarget</code>. </p> </li> <li> <p> For deployments that are deployed with CloudFormation, the target IDs are CloudFormation stack IDs. Their target type is <code>cloudFormationTarget</code>. </p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'BatchGetDeploymentTargetsInput' },
)

export type BatchGetDeploymentTargetsInput = Static<typeof BatchGetDeploymentTargetsInputSchema>

export const DeploymentNotStartedExceptionSchema = Type.Any({
  ref: 'DeploymentNotStartedException',
})

export type DeploymentNotStartedException = Static<typeof DeploymentNotStartedExceptionSchema>

export const DeploymentTargetIdRequiredExceptionSchema = Type.Any({
  ref: 'DeploymentTargetIdRequiredException',
})

export type DeploymentTargetIdRequiredException = Static<
  typeof DeploymentTargetIdRequiredExceptionSchema
>

export const InvalidDeploymentTargetIdExceptionSchema = Type.Any({
  ref: 'InvalidDeploymentTargetIdException',
})

export type InvalidDeploymentTargetIdException = Static<
  typeof InvalidDeploymentTargetIdExceptionSchema
>

export const DeploymentTargetDoesNotExistExceptionSchema = Type.Any({
  ref: 'DeploymentTargetDoesNotExistException',
})

export type DeploymentTargetDoesNotExistException = Static<
  typeof DeploymentTargetDoesNotExistExceptionSchema
>

export const DeploymentTargetListSizeExceededExceptionSchema = Type.Any({
  ref: 'DeploymentTargetListSizeExceededException',
})

export type DeploymentTargetListSizeExceededException = Static<
  typeof DeploymentTargetListSizeExceededExceptionSchema
>

export const InstanceDoesNotExistExceptionSchema = Type.Any({
  ref: 'InstanceDoesNotExistException',
})

export type InstanceDoesNotExistException = Static<typeof InstanceDoesNotExistExceptionSchema>

export const ErrorCodeSchema = Type.Union(
  [
    Type.Literal('AGENT_ISSUE'),
    Type.Literal('ALARM_ACTIVE'),
    Type.Literal('APPLICATION_MISSING'),
    Type.Literal('AUTOSCALING_VALIDATION_ERROR'),
    Type.Literal('AUTO_SCALING_CONFIGURATION'),
    Type.Literal('AUTO_SCALING_IAM_ROLE_PERMISSIONS'),
    Type.Literal('CODEDEPLOY_RESOURCE_CANNOT_BE_FOUND'),
    Type.Literal('CUSTOMER_APPLICATION_UNHEALTHY'),
    Type.Literal('DEPLOYMENT_GROUP_MISSING'),
    Type.Literal('ECS_UPDATE_ERROR'),
    Type.Literal('ELASTIC_LOAD_BALANCING_INVALID'),
    Type.Literal('ELB_INVALID_INSTANCE'),
    Type.Literal('HEALTH_CONSTRAINTS'),
    Type.Literal('HEALTH_CONSTRAINTS_INVALID'),
    Type.Literal('HOOK_EXECUTION_FAILURE'),
    Type.Literal('IAM_ROLE_MISSING'),
    Type.Literal('IAM_ROLE_PERMISSIONS'),
    Type.Literal('INTERNAL_ERROR'),
    Type.Literal('INVALID_ECS_SERVICE'),
    Type.Literal('INVALID_LAMBDA_CONFIGURATION'),
    Type.Literal('INVALID_LAMBDA_FUNCTION'),
    Type.Literal('INVALID_REVISION'),
    Type.Literal('MANUAL_STOP'),
    Type.Literal('MISSING_BLUE_GREEN_DEPLOYMENT_CONFIGURATION'),
    Type.Literal('MISSING_ELB_INFORMATION'),
    Type.Literal('MISSING_GITHUB_TOKEN'),
    Type.Literal('NO_EC2_SUBSCRIPTION'),
    Type.Literal('NO_INSTANCES'),
    Type.Literal('OVER_MAX_INSTANCES'),
    Type.Literal('RESOURCE_LIMIT_EXCEEDED'),
    Type.Literal('REVISION_MISSING'),
    Type.Literal('THROTTLED'),
    Type.Literal('TIMEOUT'),
    Type.Literal('CLOUDFORMATION_STACK_FAILURE'),
  ],
  { ref: 'ErrorCode' },
)

export type ErrorCode = Static<typeof ErrorCodeSchema>

export const ErrorInformationSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Intersect([
        ErrorCodeSchema,
        Type.Any({
          description:
            '<p>For more information, see <a href="https://docs.aws.amazon.com/codedeploy/latest/userguide/error-codes.html">Error Codes for CodeDeploy</a> in the <a href="https://docs.aws.amazon.com/codedeploy/latest/userguide">CodeDeploy User Guide</a>.</p> <p>The error code:</p> <ul> <li> <p>APPLICATION_MISSING: The application was missing. This error code is most likely raised if the application is deleted after the deployment is created, but before it is started.</p> </li> <li> <p>DEPLOYMENT_GROUP_MISSING: The deployment group was missing. This error code is most likely raised if the deployment group is deleted after the deployment is created, but before it is started.</p> </li> <li> <p>HEALTH_CONSTRAINTS: The deployment failed on too many instances to be successfully deployed within the instance health constraints specified.</p> </li> <li> <p>HEALTH_CONSTRAINTS_INVALID: The revision cannot be successfully deployed within the instance health constraints specified.</p> </li> <li> <p>IAM_ROLE_MISSING: The service role cannot be accessed.</p> </li> <li> <p>IAM_ROLE_PERMISSIONS: The service role does not have the correct permissions.</p> </li> <li> <p>INTERNAL_ERROR: There was an internal error.</p> </li> <li> <p>NO_EC2_SUBSCRIPTION: The calling account is not subscribed to Amazon EC2.</p> </li> <li> <p>NO_INSTANCES: No instances were specified, or no instances can be found.</p> </li> <li> <p>OVER_MAX_INSTANCES: The maximum number of instances was exceeded.</p> </li> <li> <p>THROTTLED: The operation was throttled because the calling account exceeded the throttling limits of one or more Amazon Web Services services.</p> </li> <li> <p>TIMEOUT: The deployment has timed out.</p> </li> <li> <p>REVISION_MISSING: The revision ID was missing. This error code is most likely raised if the revision is deleted after the deployment is created, but before it is started.</p> </li> </ul>',
        }),
      ]),
    ),
    message: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({ description: 'An accompanying error message.' }),
      ]),
    ),
  },
  { ref: 'ErrorInformation', description: 'Information about a deployment error.' },
)

export type ErrorInformation = Static<typeof ErrorInformationSchema>

export const InstanceCountSchema = Type.Integer({ ref: 'InstanceCount' })

export type InstanceCount = Static<typeof InstanceCountSchema>

export const DeploymentOverviewSchema = Type.Object(
  {
    Pending: Type.Optional(
      Type.Intersect([
        InstanceCountSchema,
        Type.Any({ description: 'The number of instances in the deployment in a pending state.' }),
      ]),
    ),
    InProgress: Type.Optional(
      Type.Intersect([
        InstanceCountSchema,
        Type.Any({
          description: 'The number of instances in which the deployment is in progress.',
        }),
      ]),
    ),
    Succeeded: Type.Optional(
      Type.Intersect([
        InstanceCountSchema,
        Type.Any({
          description:
            'The number of instances in the deployment to which revisions have been successfully deployed.',
        }),
      ]),
    ),
    Failed: Type.Optional(
      Type.Intersect([
        InstanceCountSchema,
        Type.Any({ description: 'The number of instances in the deployment in a failed state.' }),
      ]),
    ),
    Skipped: Type.Optional(
      Type.Intersect([
        InstanceCountSchema,
        Type.Any({ description: 'The number of instances in the deployment in a skipped state.' }),
      ]),
    ),
    Ready: Type.Optional(
      Type.Intersect([
        InstanceCountSchema,
        Type.Any({
          description:
            'The number of instances in a replacement environment ready to receive traffic in a blue/green deployment.',
        }),
      ]),
    ),
  },
  {
    ref: 'DeploymentOverview',
    description: 'Information about the deployment status of the instances in the deployment.',
  },
)

export type DeploymentOverview = Static<typeof DeploymentOverviewSchema>

export const DeploymentCreatorSchema = Type.Union(
  [
    Type.Literal('user'),
    Type.Literal('autoscaling'),
    Type.Literal('codeDeployRollback'),
    Type.Literal('CodeDeploy'),
    Type.Literal('CodeDeployAutoUpdate'),
    Type.Literal('CloudFormation'),
    Type.Literal('CloudFormationRollback'),
  ],
  { ref: 'DeploymentCreator' },
)

export type DeploymentCreator = Static<typeof DeploymentCreatorSchema>

export const RollbackInfoSchema = Type.Object(
  {
    rollbackDeploymentId: Type.Optional(
      Type.Intersect([
        DeploymentIdSchema,
        Type.Any({ description: 'The ID of the deployment rollback.' }),
      ]),
    ),
    rollbackTriggeringDeploymentId: Type.Optional(
      Type.Intersect([
        DeploymentIdSchema,
        Type.Any({
          description:
            'The deployment ID of the deployment that was underway and triggered a rollback deployment because it failed or was stopped.',
        }),
      ]),
    ),
    rollbackMessage: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({
          description:
            "Information that describes the status of a deployment rollback (for example, whether the deployment can't be rolled back, is in progress, failed, or succeeded). ",
        }),
      ]),
    ),
  },
  { ref: 'RollbackInfo', description: 'Information about a deployment rollback.' },
)

export type RollbackInfo = Static<typeof RollbackInfoSchema>

export const AutoScalingGroupNameListSchema = Type.Array(AutoScalingGroupNameSchema, {
  ref: 'AutoScalingGroupNameList',
})

export type AutoScalingGroupNameList = Static<typeof AutoScalingGroupNameListSchema>

export const TargetInstancesSchema = Type.Object(
  {
    tagFilters: Type.Optional(
      Type.Intersect([
        EC2TagFilterListSchema,
        Type.Any({
          description:
            'The tag filter key, type, and value used to identify Amazon EC2 instances in a replacement environment for a blue/green deployment. Cannot be used in the same call as <code>ec2TagSet</code>.',
        }),
      ]),
    ),
    autoScalingGroups: Type.Optional(
      Type.Intersect([
        AutoScalingGroupNameListSchema,
        Type.Any({
          description:
            'The names of one or more Auto Scaling groups to identify a replacement environment for a blue/green deployment.',
        }),
      ]),
    ),
    ec2TagSet: Type.Optional(
      Type.Intersect([
        EC2TagSetSchema,
        Type.Any({
          description:
            'Information about the groups of Amazon EC2 instance tags that an instance must be identified by in order for it to be included in the replacement environment for a blue/green deployment. Cannot be used in the same call as <code>tagFilters</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'TargetInstances',
    description:
      'Information about the instances to be used in the replacement environment in a blue/green deployment.',
  },
)

export type TargetInstances = Static<typeof TargetInstancesSchema>

export const AdditionalDeploymentStatusInfoSchema = Type.String({
  ref: 'AdditionalDeploymentStatusInfo',
  description:
    'AdditionalDeploymentStatusInfo is deprecated, use DeploymentStatusMessageList instead.',
  deprecated: true,
})

export type AdditionalDeploymentStatusInfo = Static<typeof AdditionalDeploymentStatusInfoSchema>

export const FileExistsBehaviorSchema = Type.Union(
  [Type.Literal('DISALLOW'), Type.Literal('OVERWRITE'), Type.Literal('RETAIN')],
  { ref: 'FileExistsBehavior' },
)

export type FileExistsBehavior = Static<typeof FileExistsBehaviorSchema>

export const DeploymentStatusMessageListSchema = Type.Array(ErrorMessageSchema, {
  ref: 'DeploymentStatusMessageList',
})

export type DeploymentStatusMessageList = Static<typeof DeploymentStatusMessageListSchema>

export const ExternalIdSchema = Type.String({ ref: 'ExternalId' })

export type ExternalId = Static<typeof ExternalIdSchema>

export const DeploymentsListSchema = Type.Array(DeploymentIdSchema, { ref: 'DeploymentsList' })

export type DeploymentsList = Static<typeof DeploymentsListSchema>

export const RelatedDeploymentsSchema = Type.Object(
  {
    autoUpdateOutdatedInstancesRootDeploymentId: Type.Optional(
      Type.Intersect([
        DeploymentIdSchema,
        Type.Any({
          description: 'The deployment ID of the root deployment that triggered this deployment.',
        }),
      ]),
    ),
    autoUpdateOutdatedInstancesDeploymentIds: Type.Optional(
      Type.Intersect([
        DeploymentsListSchema,
        Type.Any({
          description:
            "The deployment IDs of 'auto-update outdated instances' deployments triggered by this deployment.",
        }),
      ]),
    ),
  },
  {
    ref: 'RelatedDeployments',
    description: 'Information about deployments related to the specified deployment.',
  },
)

export type RelatedDeployments = Static<typeof RelatedDeploymentsSchema>

export const DeploymentInfoSchema = Type.Object(
  {
    applicationName: Type.Optional(
      Type.Intersect([ApplicationNameSchema, Type.Any({ description: 'The application name.' })]),
    ),
    deploymentGroupName: Type.Optional(
      Type.Intersect([
        DeploymentGroupNameSchema,
        Type.Any({ description: ' The deployment group name. ' }),
      ]),
    ),
    deploymentConfigName: Type.Optional(
      Type.Intersect([
        DeploymentConfigNameSchema,
        Type.Any({ description: ' The deployment configuration name. ' }),
      ]),
    ),
    deploymentId: Type.Optional(
      Type.Intersect([
        DeploymentIdSchema,
        Type.Any({ description: ' The unique ID of a deployment. ' }),
      ]),
    ),
    previousRevision: Type.Optional(
      Type.Intersect([
        RevisionLocationSchema,
        Type.Any({
          description:
            'Information about the application revision that was deployed to the deployment group before the most recent successful deployment.',
        }),
      ]),
    ),
    revision: Type.Optional(
      Type.Intersect([
        RevisionLocationSchema,
        Type.Any({
          description:
            'Information about the location of stored application artifacts and the service from which to retrieve them.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        DeploymentStatusSchema,
        Type.Any({ description: 'The current state of the deployment as a whole.' }),
      ]),
    ),
    errorInformation: Type.Optional(
      Type.Intersect([
        ErrorInformationSchema,
        Type.Any({ description: 'Information about any error associated with this deployment.' }),
      ]),
    ),
    createTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'A timestamp that indicates when the deployment was created.' }),
      ]),
    ),
    startTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            '<p>A timestamp that indicates when the deployment was deployed to the deployment group.</p> <p>In some cases, the reported value of the start time might be later than the complete time. This is due to differences in the clock settings of backend servers that participate in the deployment process.</p>',
        }),
      ]),
    ),
    completeTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'A timestamp that indicates when the deployment was complete.' }),
      ]),
    ),
    deploymentOverview: Type.Optional(
      Type.Intersect([
        DeploymentOverviewSchema,
        Type.Any({
          description: 'A summary of the deployment status of the instances in the deployment.',
        }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A comment about the deployment.' }),
      ]),
    ),
    creator: Type.Optional(
      Type.Intersect([
        DeploymentCreatorSchema,
        Type.Any({
          description:
            '<p>The means by which the deployment was created:</p> <ul> <li> <p> <code>user</code>: A user created the deployment.</p> </li> <li> <p> <code>autoscaling</code>: Amazon EC2 Auto Scaling created the deployment.</p> </li> <li> <p> <code>codeDeployRollback</code>: A rollback process created the deployment.</p> </li> <li> <p> <code>CodeDeployAutoUpdate</code>: An auto-update process created the deployment when it detected outdated Amazon EC2 instances.</p> </li> </ul>',
        }),
      ]),
    ),
    ignoreApplicationStopFailures: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p> If true, then if an <code>ApplicationStop</code>, <code>BeforeBlockTraffic</code>, or <code>AfterBlockTraffic</code> deployment lifecycle event to an instance fails, then the deployment continues to the next deployment lifecycle event. For example, if <code>ApplicationStop</code> fails, the deployment continues with DownloadBundle. If <code>BeforeBlockTraffic</code> fails, the deployment continues with <code>BlockTraffic</code>. If <code>AfterBlockTraffic</code> fails, the deployment continues with <code>ApplicationStop</code>. </p> <p> If false or not specified, then if a lifecycle event fails during a deployment to an instance, that deployment fails. If deployment to that instance is part of an overall deployment and the number of healthy hosts is not less than the minimum number of healthy hosts, then a deployment to the next instance is attempted. </p> <p> During a deployment, the CodeDeploy agent runs the scripts specified for <code>ApplicationStop</code>, <code>BeforeBlockTraffic</code>, and <code>AfterBlockTraffic</code> in the AppSpec file from the previous successful deployment. (All other scripts are run from the AppSpec file in the current deployment.) If one of these scripts contains an error and does not run successfully, the deployment can fail. </p> <p> If the cause of the failure is a script from the last successful deployment that will never run successfully, create a new deployment and use <code>ignoreApplicationStopFailures</code> to specify that the <code>ApplicationStop</code>, <code>BeforeBlockTraffic</code>, and <code>AfterBlockTraffic</code> failures should be ignored. </p>',
        }),
      ]),
    ),
    autoRollbackConfiguration: Type.Optional(
      Type.Intersect([
        AutoRollbackConfigurationSchema,
        Type.Any({
          description:
            'Information about the automatic rollback configuration associated with the deployment.',
        }),
      ]),
    ),
    updateOutdatedInstancesOnly: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether only instances that are not running the latest application revision are to be deployed to.',
        }),
      ]),
    ),
    rollbackInfo: Type.Optional(
      Type.Intersect([
        RollbackInfoSchema,
        Type.Any({ description: 'Information about a deployment rollback.' }),
      ]),
    ),
    deploymentStyle: Type.Optional(
      Type.Intersect([
        DeploymentStyleSchema,
        Type.Any({
          description:
            'Information about the type of deployment, either in-place or blue/green, you want to run and whether to route deployment traffic behind a load balancer.',
        }),
      ]),
    ),
    targetInstances: Type.Optional(
      Type.Intersect([
        TargetInstancesSchema,
        Type.Any({
          description:
            'Information about the instances that belong to the replacement environment in a blue/green deployment.',
        }),
      ]),
    ),
    instanceTerminationWaitTimeStarted: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "Indicates whether the wait period set for the termination of instances in the original environment has started. Status is 'false' if the KEEP_ALIVE option is specified. Otherwise, 'true' as soon as the termination wait period starts.",
        }),
      ]),
    ),
    blueGreenDeploymentConfiguration: Type.Optional(
      Type.Intersect([
        BlueGreenDeploymentConfigurationSchema,
        Type.Any({
          description: 'Information about blue/green deployment options for this deployment.',
        }),
      ]),
    ),
    loadBalancerInfo: Type.Optional(
      Type.Intersect([
        LoadBalancerInfoSchema,
        Type.Any({ description: 'Information about the load balancer used in the deployment.' }),
      ]),
    ),
    additionalDeploymentStatusInfo: Type.Optional(
      Type.Intersect([
        AdditionalDeploymentStatusInfoSchema,
        Type.Any({
          description:
            'Provides information about the results of a deployment, such as whether instances in the original environment in a blue/green deployment were not terminated.',
        }),
      ]),
    ),
    fileExistsBehavior: Type.Optional(
      Type.Intersect([
        FileExistsBehaviorSchema,
        Type.Any({
          description:
            "<p>Information about how CodeDeploy handles files that already exist in a deployment target location but weren't part of the previous successful deployment.</p> <ul> <li> <p> <code>DISALLOW</code>: The deployment fails. This is also the default behavior if no option is specified.</p> </li> <li> <p> <code>OVERWRITE</code>: The version of the file from the application revision currently being deployed replaces the version already on the instance.</p> </li> <li> <p> <code>RETAIN</code>: The version of the file already on the instance is kept and used as part of the new deployment.</p> </li> </ul>",
        }),
      ]),
    ),
    deploymentStatusMessages: Type.Optional(
      Type.Intersect([
        DeploymentStatusMessageListSchema,
        Type.Any({
          description: 'Messages that contain information about the status of a deployment.',
        }),
      ]),
    ),
    computePlatform: Type.Optional(
      Type.Intersect([
        ComputePlatformSchema,
        Type.Any({
          description:
            'The destination platform type for the deployment (<code>Lambda</code>, <code>Server</code>, or <code>ECS</code>).',
        }),
      ]),
    ),
    externalId: Type.Optional(
      Type.Intersect([
        ExternalIdSchema,
        Type.Any({
          description:
            'The unique ID for an external resource (for example, a CloudFormation stack ID) that is linked to this deployment.',
        }),
      ]),
    ),
    relatedDeployments: Type.Optional(RelatedDeploymentsSchema),
    overrideAlarmConfiguration: Type.Optional(AlarmConfigurationSchema),
  },
  { ref: 'DeploymentInfo', description: 'Information about a deployment.' },
)

export type DeploymentInfo = Static<typeof DeploymentInfoSchema>

export const DeploymentsInfoListSchema = Type.Array(DeploymentInfoSchema, {
  ref: 'DeploymentsInfoList',
})

export type DeploymentsInfoList = Static<typeof DeploymentsInfoListSchema>

export const BatchGetDeploymentsOutputSchema = Type.Object(
  {
    deploymentsInfo: Type.Optional(
      Type.Intersect([
        DeploymentsInfoListSchema,
        Type.Any({ description: ' Information about the deployments. ' }),
      ]),
    ),
  },
  {
    ref: 'BatchGetDeploymentsOutput',
    description: ' Represents the output of a <code>BatchGetDeployments</code> operation. ',
  },
)

export type BatchGetDeploymentsOutput = Static<typeof BatchGetDeploymentsOutputSchema>

export const BatchGetDeploymentsInputSchema = Type.Object(
  {
    deploymentIds: Type.Intersect([
      DeploymentsListSchema,
      Type.Any({
        description:
          ' A list of deployment IDs, separated by spaces. The maximum number of deployment IDs you can specify is 25.',
      }),
    ]),
  },
  {
    ref: 'BatchGetDeploymentsInput',
    description: ' Represents the input of a <code>BatchGetDeployments</code> operation. ',
  },
)

export type BatchGetDeploymentsInput = Static<typeof BatchGetDeploymentsInputSchema>

export const IamSessionArnSchema = Type.String({ ref: 'IamSessionArn' })

export type IamSessionArn = Static<typeof IamSessionArnSchema>

export const IamUserArnSchema = Type.String({ ref: 'IamUserArn' })

export type IamUserArn = Static<typeof IamUserArnSchema>

export const InstanceArnSchema = Type.String({ ref: 'InstanceArn' })

export type InstanceArn = Static<typeof InstanceArnSchema>

export const InstanceInfoSchema = Type.Object(
  {
    instanceName: Type.Optional(
      Type.Intersect([
        InstanceNameSchema,
        Type.Any({ description: 'The name of the on-premises instance.' }),
      ]),
    ),
    iamSessionArn: Type.Optional(
      Type.Intersect([
        IamSessionArnSchema,
        Type.Any({
          description: 'The ARN of the IAM session associated with the on-premises instance.',
        }),
      ]),
    ),
    iamUserArn: Type.Optional(
      Type.Intersect([
        IamUserArnSchema,
        Type.Any({ description: 'The IAM user ARN associated with the on-premises instance.' }),
      ]),
    ),
    instanceArn: Type.Optional(
      Type.Intersect([
        InstanceArnSchema,
        Type.Any({ description: 'The ARN of the on-premises instance.' }),
      ]),
    ),
    registerTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time at which the on-premises instance was registered.' }),
      ]),
    ),
    deregisterTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'If the on-premises instance was deregistered, the time at which the on-premises instance was deregistered.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags currently associated with the on-premises instance.' }),
      ]),
    ),
  },
  { ref: 'InstanceInfo', description: 'Information about an on-premises instance.' },
)

export type InstanceInfo = Static<typeof InstanceInfoSchema>

export const InstanceInfoListSchema = Type.Array(InstanceInfoSchema, { ref: 'InstanceInfoList' })

export type InstanceInfoList = Static<typeof InstanceInfoListSchema>

export const BatchGetOnPremisesInstancesOutputSchema = Type.Object(
  {
    instanceInfos: Type.Optional(
      Type.Intersect([
        InstanceInfoListSchema,
        Type.Any({ description: 'Information about the on-premises instances.' }),
      ]),
    ),
  },
  {
    ref: 'BatchGetOnPremisesInstancesOutput',
    description: 'Represents the output of a <code>BatchGetOnPremisesInstances</code> operation.',
  },
)

export type BatchGetOnPremisesInstancesOutput = Static<
  typeof BatchGetOnPremisesInstancesOutputSchema
>

export const BatchGetOnPremisesInstancesInputSchema = Type.Object(
  {
    instanceNames: Type.Intersect([
      InstanceNameListSchema,
      Type.Any({
        description:
          'The names of the on-premises instances about which to get information. The maximum number of instance names you can specify is 25.',
      }),
    ]),
  },
  {
    ref: 'BatchGetOnPremisesInstancesInput',
    description: 'Represents the input of a <code>BatchGetOnPremisesInstances</code> operation.',
  },
)

export type BatchGetOnPremisesInstancesInput = Static<typeof BatchGetOnPremisesInstancesInputSchema>

export const DeploymentWaitTypeSchema = Type.Union(
  [Type.Literal('READY_WAIT'), Type.Literal('TERMINATION_WAIT')],
  { ref: 'DeploymentWaitType' },
)

export type DeploymentWaitType = Static<typeof DeploymentWaitTypeSchema>

export const ContinueDeploymentInputSchema = Type.Object(
  {
    deploymentId: Type.Optional(
      Type.Intersect([
        DeploymentIdSchema,
        Type.Any({
          description:
            ' The unique ID of a blue/green deployment for which you want to start rerouting traffic to the replacement environment. ',
        }),
      ]),
    ),
    deploymentWaitType: Type.Optional(
      Type.Intersect([
        DeploymentWaitTypeSchema,
        Type.Any({
          description:
            " The status of the deployment's waiting period. <code>READY_WAIT</code> indicates that the deployment is ready to start shifting traffic. <code>TERMINATION_WAIT</code> indicates that the traffic is shifted, but the original target is not terminated. ",
        }),
      ]),
    ),
  },
  { ref: 'ContinueDeploymentInput' },
)

export type ContinueDeploymentInput = Static<typeof ContinueDeploymentInputSchema>

export const DeploymentAlreadyCompletedExceptionSchema = Type.Any({
  ref: 'DeploymentAlreadyCompletedException',
})

export type DeploymentAlreadyCompletedException = Static<
  typeof DeploymentAlreadyCompletedExceptionSchema
>

export const DeploymentIsNotInReadyStateExceptionSchema = Type.Any({
  ref: 'DeploymentIsNotInReadyStateException',
})

export type DeploymentIsNotInReadyStateException = Static<
  typeof DeploymentIsNotInReadyStateExceptionSchema
>

export const UnsupportedActionForDeploymentTypeExceptionSchema = Type.Any({
  ref: 'UnsupportedActionForDeploymentTypeException',
})

export type UnsupportedActionForDeploymentTypeException = Static<
  typeof UnsupportedActionForDeploymentTypeExceptionSchema
>

export const InvalidDeploymentWaitTypeExceptionSchema = Type.Any({
  ref: 'InvalidDeploymentWaitTypeException',
})

export type InvalidDeploymentWaitTypeException = Static<
  typeof InvalidDeploymentWaitTypeExceptionSchema
>

export const InvalidDeploymentStatusExceptionSchema = Type.Any({
  ref: 'InvalidDeploymentStatusException',
})

export type InvalidDeploymentStatusException = Static<typeof InvalidDeploymentStatusExceptionSchema>

export const CreateApplicationOutputSchema = Type.Object(
  {
    applicationId: Type.Optional(
      Type.Intersect([ApplicationIdSchema, Type.Any({ description: 'A unique application ID.' })]),
    ),
  },
  {
    ref: 'CreateApplicationOutput',
    description: 'Represents the output of a <code>CreateApplication</code> operation.',
  },
)

export type CreateApplicationOutput = Static<typeof CreateApplicationOutputSchema>

export const CreateApplicationInputSchema = Type.Object(
  {
    applicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({
        description:
          'The name of the application. This name must be unique with the applicable IAM or Amazon Web Services account.',
      }),
    ]),
    computePlatform: Type.Optional(
      Type.Intersect([
        ComputePlatformSchema,
        Type.Any({
          description:
            ' The destination platform type for the deployment (<code>Lambda</code>, <code>Server</code>, or <code>ECS</code>).',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            ' The metadata that you apply to CodeDeploy applications to help you organize and categorize them. Each tag consists of a key and an optional value, both of which you define. ',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateApplicationInput',
    description: 'Represents the input of a <code>CreateApplication</code> operation.',
  },
)

export type CreateApplicationInput = Static<typeof CreateApplicationInputSchema>

export const ApplicationAlreadyExistsExceptionSchema = Type.Any({
  ref: 'ApplicationAlreadyExistsException',
})

export type ApplicationAlreadyExistsException = Static<
  typeof ApplicationAlreadyExistsExceptionSchema
>

export const ApplicationLimitExceededExceptionSchema = Type.Any({
  ref: 'ApplicationLimitExceededException',
})

export type ApplicationLimitExceededException = Static<
  typeof ApplicationLimitExceededExceptionSchema
>

export const InvalidTagsToAddExceptionSchema = Type.Any({ ref: 'InvalidTagsToAddException' })

export type InvalidTagsToAddException = Static<typeof InvalidTagsToAddExceptionSchema>

export const CreateDeploymentOutputSchema = Type.Object(
  {
    deploymentId: Type.Optional(
      Type.Intersect([
        DeploymentIdSchema,
        Type.Any({ description: ' The unique ID of a deployment. ' }),
      ]),
    ),
  },
  {
    ref: 'CreateDeploymentOutput',
    description: ' Represents the output of a <code>CreateDeployment</code> operation. ',
  },
)

export type CreateDeploymentOutput = Static<typeof CreateDeploymentOutputSchema>

export const CreateDeploymentInputSchema = Type.Object(
  {
    applicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({
        description:
          'The name of an CodeDeploy application associated with the IAM user or Amazon Web Services account.',
      }),
    ]),
    deploymentGroupName: Type.Optional(
      Type.Intersect([
        DeploymentGroupNameSchema,
        Type.Any({ description: 'The name of the deployment group.' }),
      ]),
    ),
    revision: Type.Optional(
      Type.Intersect([
        RevisionLocationSchema,
        Type.Any({ description: ' The type and location of the revision to deploy. ' }),
      ]),
    ),
    deploymentConfigName: Type.Optional(
      Type.Intersect([
        DeploymentConfigNameSchema,
        Type.Any({
          description:
            '<p>The name of a deployment configuration associated with the IAM user or Amazon Web Services account.</p> <p>If not specified, the value configured in the deployment group is used as the default. If the deployment group does not have a deployment configuration associated with it, <code>CodeDeployDefault</code>.<code>OneAtATime</code> is used by default.</p>',
        }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A comment about the deployment.' }),
      ]),
    ),
    ignoreApplicationStopFailures: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p> If true, then if an <code>ApplicationStop</code>, <code>BeforeBlockTraffic</code>, or <code>AfterBlockTraffic</code> deployment lifecycle event to an instance fails, then the deployment continues to the next deployment lifecycle event. For example, if <code>ApplicationStop</code> fails, the deployment continues with <code>DownloadBundle</code>. If <code>BeforeBlockTraffic</code> fails, the deployment continues with <code>BlockTraffic</code>. If <code>AfterBlockTraffic</code> fails, the deployment continues with <code>ApplicationStop</code>. </p> <p> If false or not specified, then if a lifecycle event fails during a deployment to an instance, that deployment fails. If deployment to that instance is part of an overall deployment and the number of healthy hosts is not less than the minimum number of healthy hosts, then a deployment to the next instance is attempted. </p> <p> During a deployment, the CodeDeploy agent runs the scripts specified for <code>ApplicationStop</code>, <code>BeforeBlockTraffic</code>, and <code>AfterBlockTraffic</code> in the AppSpec file from the previous successful deployment. (All other scripts are run from the AppSpec file in the current deployment.) If one of these scripts contains an error and does not run successfully, the deployment can fail. </p> <p> If the cause of the failure is a script from the last successful deployment that will never run successfully, create a new deployment and use <code>ignoreApplicationStopFailures</code> to specify that the <code>ApplicationStop</code>, <code>BeforeBlockTraffic</code>, and <code>AfterBlockTraffic</code> failures should be ignored. </p>',
        }),
      ]),
    ),
    targetInstances: Type.Optional(
      Type.Intersect([
        TargetInstancesSchema,
        Type.Any({
          description:
            ' Information about the instances that belong to the replacement environment in a blue/green deployment. ',
        }),
      ]),
    ),
    autoRollbackConfiguration: Type.Optional(
      Type.Intersect([
        AutoRollbackConfigurationSchema,
        Type.Any({
          description:
            'Configuration information for an automatic rollback that is added when a deployment is created.',
        }),
      ]),
    ),
    updateOutdatedInstancesOnly: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            ' Indicates whether to deploy to all instances or only to instances that are not running the latest application revision. ',
        }),
      ]),
    ),
    fileExistsBehavior: Type.Optional(
      Type.Intersect([
        FileExistsBehaviorSchema,
        Type.Any({
          description:
            "<p>Information about how CodeDeploy handles files that already exist in a deployment target location but weren't part of the previous successful deployment.</p> <p>The <code>fileExistsBehavior</code> parameter takes any of the following values:</p> <ul> <li> <p>DISALLOW: The deployment fails. This is also the default behavior if no option is specified.</p> </li> <li> <p>OVERWRITE: The version of the file from the application revision currently being deployed replaces the version already on the instance.</p> </li> <li> <p>RETAIN: The version of the file already on the instance is kept and used as part of the new deployment.</p> </li> </ul>",
        }),
      ]),
    ),
    overrideAlarmConfiguration: Type.Optional(
      Type.Intersect([
        AlarmConfigurationSchema,
        Type.Any({
          description:
            '<p>Allows you to specify information about alarms associated with a deployment. The alarm configuration that you specify here will override the alarm configuration at the deployment group level. Consider overriding the alarm configuration if you have set up alarms at the deployment group level that are causing deployment failures. In this case, you would call <code>CreateDeployment</code> to create a new deployment that uses a previous application revision that is known to work, and set its alarm configuration to turn off alarm polling. Turning off alarm polling ensures that the new deployment proceeds without being blocked by the alarm that was generated by the previous, failed, deployment.</p> <note> <p>If you specify an <code>overrideAlarmConfiguration</code>, you need the <code>UpdateDeploymentGroup</code> IAM permission when calling <code>CreateDeployment</code>.</p> </note>',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateDeploymentInput',
    description: 'Represents the input of a <code>CreateDeployment</code> operation.',
  },
)

export type CreateDeploymentInput = Static<typeof CreateDeploymentInputSchema>

export const DeploymentGroupDoesNotExistExceptionSchema = Type.Any({
  ref: 'DeploymentGroupDoesNotExistException',
})

export type DeploymentGroupDoesNotExistException = Static<
  typeof DeploymentGroupDoesNotExistExceptionSchema
>

export const RevisionDoesNotExistExceptionSchema = Type.Any({
  ref: 'RevisionDoesNotExistException',
})

export type RevisionDoesNotExistException = Static<typeof RevisionDoesNotExistExceptionSchema>

export const InvalidDeploymentConfigNameExceptionSchema = Type.Any({
  ref: 'InvalidDeploymentConfigNameException',
})

export type InvalidDeploymentConfigNameException = Static<
  typeof InvalidDeploymentConfigNameExceptionSchema
>

export const DescriptionTooLongExceptionSchema = Type.Any({ ref: 'DescriptionTooLongException' })

export type DescriptionTooLongException = Static<typeof DescriptionTooLongExceptionSchema>

export const DeploymentLimitExceededExceptionSchema = Type.Any({
  ref: 'DeploymentLimitExceededException',
})

export type DeploymentLimitExceededException = Static<typeof DeploymentLimitExceededExceptionSchema>

export const InvalidTargetInstancesExceptionSchema = Type.Any({
  ref: 'InvalidTargetInstancesException',
})

export type InvalidTargetInstancesException = Static<typeof InvalidTargetInstancesExceptionSchema>

export const InvalidAlarmConfigExceptionSchema = Type.Any({ ref: 'InvalidAlarmConfigException' })

export type InvalidAlarmConfigException = Static<typeof InvalidAlarmConfigExceptionSchema>

export const AlarmsLimitExceededExceptionSchema = Type.Any({ ref: 'AlarmsLimitExceededException' })

export type AlarmsLimitExceededException = Static<typeof AlarmsLimitExceededExceptionSchema>

export const InvalidAutoRollbackConfigExceptionSchema = Type.Any({
  ref: 'InvalidAutoRollbackConfigException',
})

export type InvalidAutoRollbackConfigException = Static<
  typeof InvalidAutoRollbackConfigExceptionSchema
>

export const InvalidLoadBalancerInfoExceptionSchema = Type.Any({
  ref: 'InvalidLoadBalancerInfoException',
})

export type InvalidLoadBalancerInfoException = Static<typeof InvalidLoadBalancerInfoExceptionSchema>

export const InvalidFileExistsBehaviorExceptionSchema = Type.Any({
  ref: 'InvalidFileExistsBehaviorException',
})

export type InvalidFileExistsBehaviorException = Static<
  typeof InvalidFileExistsBehaviorExceptionSchema
>

export const InvalidRoleExceptionSchema = Type.Any({ ref: 'InvalidRoleException' })

export type InvalidRoleException = Static<typeof InvalidRoleExceptionSchema>

export const InvalidAutoScalingGroupExceptionSchema = Type.Any({
  ref: 'InvalidAutoScalingGroupException',
})

export type InvalidAutoScalingGroupException = Static<typeof InvalidAutoScalingGroupExceptionSchema>

export const ThrottlingExceptionSchema = Type.Any({ ref: 'ThrottlingException' })

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const InvalidUpdateOutdatedInstancesOnlyValueExceptionSchema = Type.Any({
  ref: 'InvalidUpdateOutdatedInstancesOnlyValueException',
})

export type InvalidUpdateOutdatedInstancesOnlyValueException = Static<
  typeof InvalidUpdateOutdatedInstancesOnlyValueExceptionSchema
>

export const InvalidIgnoreApplicationStopFailuresValueExceptionSchema = Type.Any({
  ref: 'InvalidIgnoreApplicationStopFailuresValueException',
})

export type InvalidIgnoreApplicationStopFailuresValueException = Static<
  typeof InvalidIgnoreApplicationStopFailuresValueExceptionSchema
>

export const InvalidGitHubAccountTokenExceptionSchema = Type.Any({
  ref: 'InvalidGitHubAccountTokenException',
})

export type InvalidGitHubAccountTokenException = Static<
  typeof InvalidGitHubAccountTokenExceptionSchema
>

export const InvalidTrafficRoutingConfigurationExceptionSchema = Type.Any({
  ref: 'InvalidTrafficRoutingConfigurationException',
})

export type InvalidTrafficRoutingConfigurationException = Static<
  typeof InvalidTrafficRoutingConfigurationExceptionSchema
>

export const DeploymentConfigIdSchema = Type.String({ ref: 'DeploymentConfigId' })

export type DeploymentConfigId = Static<typeof DeploymentConfigIdSchema>

export const CreateDeploymentConfigOutputSchema = Type.Object(
  {
    deploymentConfigId: Type.Optional(
      Type.Intersect([
        DeploymentConfigIdSchema,
        Type.Any({ description: 'A unique deployment configuration ID.' }),
      ]),
    ),
  },
  {
    ref: 'CreateDeploymentConfigOutput',
    description: 'Represents the output of a <code>CreateDeploymentConfig</code> operation.',
  },
)

export type CreateDeploymentConfigOutput = Static<typeof CreateDeploymentConfigOutputSchema>

export const MinimumHealthyHostsTypeSchema = Type.Union(
  [Type.Literal('HOST_COUNT'), Type.Literal('FLEET_PERCENT')],
  { ref: 'MinimumHealthyHostsType' },
)

export type MinimumHealthyHostsType = Static<typeof MinimumHealthyHostsTypeSchema>

export const MinimumHealthyHostsValueSchema = Type.Integer({ ref: 'MinimumHealthyHostsValue' })

export type MinimumHealthyHostsValue = Static<typeof MinimumHealthyHostsValueSchema>

export const MinimumHealthyHostsSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Intersect([
        MinimumHealthyHostsTypeSchema,
        Type.Any({
          description:
            '<p>The minimum healthy instance type:</p> <ul> <li> <p> <code>HOST_COUNT</code>: The minimum number of healthy instances as an absolute value.</p> </li> <li> <p> <code>FLEET_PERCENT</code>: The minimum number of healthy instances as a percentage of the total number of instances in the deployment.</p> </li> </ul> <p>In an example of nine instances, if a HOST_COUNT of six is specified, deploy to up to three instances at a time. The deployment is successful if six or more instances are deployed to successfully. Otherwise, the deployment fails. If a FLEET_PERCENT of 40 is specified, deploy to up to five instances at a time. The deployment is successful if four or more instances are deployed to successfully. Otherwise, the deployment fails.</p> <note> <p>In a call to the <code>GetDeploymentConfig</code>, CodeDeployDefault.OneAtATime returns a minimum healthy instance type of MOST_CONCURRENCY and a value of 1. This means a deployment to only one instance at a time. (You cannot set the type to MOST_CONCURRENCY, only to HOST_COUNT or FLEET_PERCENT.) In addition, with CodeDeployDefault.OneAtATime, CodeDeploy attempts to ensure that all instances but one are kept in a healthy state during the deployment. Although this allows one instance at a time to be taken offline for a new deployment, it also means that if the deployment to the last instance fails, the overall deployment is still successful.</p> </note> <p>For more information, see <a href="https://docs.aws.amazon.com/codedeploy/latest/userguide/instances-health.html">CodeDeploy Instance Health</a> in the <i>CodeDeploy User Guide</i>.</p>',
        }),
      ]),
    ),
    value: Type.Optional(
      Type.Intersect([
        MinimumHealthyHostsValueSchema,
        Type.Any({ description: 'The minimum healthy instance value.' }),
      ]),
    ),
  },
  { ref: 'MinimumHealthyHosts', description: 'Information about minimum healthy instance.' },
)

export type MinimumHealthyHosts = Static<typeof MinimumHealthyHostsSchema>

export const TrafficRoutingTypeSchema = Type.Union(
  [Type.Literal('TimeBasedCanary'), Type.Literal('TimeBasedLinear'), Type.Literal('AllAtOnce')],
  { ref: 'TrafficRoutingType' },
)

export type TrafficRoutingType = Static<typeof TrafficRoutingTypeSchema>

export const PercentageSchema = Type.Integer({ ref: 'Percentage' })

export type Percentage = Static<typeof PercentageSchema>

export const WaitTimeInMinsSchema = Type.Integer({ ref: 'WaitTimeInMins' })

export type WaitTimeInMins = Static<typeof WaitTimeInMinsSchema>

export const TimeBasedCanarySchema = Type.Object(
  {
    canaryPercentage: Type.Optional(
      Type.Intersect([
        PercentageSchema,
        Type.Any({
          description:
            'The percentage of traffic to shift in the first increment of a <code>TimeBasedCanary</code> deployment.',
        }),
      ]),
    ),
    canaryInterval: Type.Optional(
      Type.Intersect([
        WaitTimeInMinsSchema,
        Type.Any({
          description:
            'The number of minutes between the first and second traffic shifts of a <code>TimeBasedCanary</code> deployment.',
        }),
      ]),
    ),
  },
  {
    ref: 'TimeBasedCanary',
    description:
      "A configuration that shifts traffic from one version of a Lambda function or Amazon ECS task set to another in two increments. The original and target Lambda function versions or ECS task sets are specified in the deployment's AppSpec file.",
  },
)

export type TimeBasedCanary = Static<typeof TimeBasedCanarySchema>

export const TimeBasedLinearSchema = Type.Object(
  {
    linearPercentage: Type.Optional(
      Type.Intersect([
        PercentageSchema,
        Type.Any({
          description:
            'The percentage of traffic that is shifted at the start of each increment of a <code>TimeBasedLinear</code> deployment.',
        }),
      ]),
    ),
    linearInterval: Type.Optional(
      Type.Intersect([
        WaitTimeInMinsSchema,
        Type.Any({
          description:
            'The number of minutes between each incremental traffic shift of a <code>TimeBasedLinear</code> deployment.',
        }),
      ]),
    ),
  },
  {
    ref: 'TimeBasedLinear',
    description:
      "A configuration that shifts traffic from one version of a Lambda function or ECS task set to another in equal increments, with an equal number of minutes between each increment. The original and target Lambda function versions or ECS task sets are specified in the deployment's AppSpec file.",
  },
)

export type TimeBasedLinear = Static<typeof TimeBasedLinearSchema>

export const TrafficRoutingConfigSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Intersect([
        TrafficRoutingTypeSchema,
        Type.Any({
          description:
            'The type of traffic shifting (<code>TimeBasedCanary</code> or <code>TimeBasedLinear</code>) used by a deployment configuration.',
        }),
      ]),
    ),
    timeBasedCanary: Type.Optional(
      Type.Intersect([
        TimeBasedCanarySchema,
        Type.Any({
          description:
            "A configuration that shifts traffic from one version of a Lambda function or ECS task set to another in two increments. The original and target Lambda function versions or ECS task sets are specified in the deployment's AppSpec file.",
        }),
      ]),
    ),
    timeBasedLinear: Type.Optional(
      Type.Intersect([
        TimeBasedLinearSchema,
        Type.Any({
          description:
            "A configuration that shifts traffic from one version of a Lambda function or Amazon ECS task set to another in equal increments, with an equal number of minutes between each increment. The original and target Lambda function versions or Amazon ECS task sets are specified in the deployment's AppSpec file.",
        }),
      ]),
    ),
  },
  {
    ref: 'TrafficRoutingConfig',
    description:
      'The configuration that specifies how traffic is shifted from one version of a Lambda function to another version during an Lambda deployment, or from one Amazon ECS task set to another during an Amazon ECS deployment.',
  },
)

export type TrafficRoutingConfig = Static<typeof TrafficRoutingConfigSchema>

export const CreateDeploymentConfigInputSchema = Type.Object(
  {
    deploymentConfigName: Type.Intersect([
      DeploymentConfigNameSchema,
      Type.Any({ description: 'The name of the deployment configuration to create.' }),
    ]),
    minimumHealthyHosts: Type.Optional(
      Type.Intersect([
        MinimumHealthyHostsSchema,
        Type.Any({
          description:
            '<p>The minimum number of healthy instances that should be available at any time during the deployment. There are two parameters expected in the input: type and value.</p> <p>The type parameter takes either of the following values:</p> <ul> <li> <p>HOST_COUNT: The value parameter represents the minimum number of healthy instances as an absolute value.</p> </li> <li> <p>FLEET_PERCENT: The value parameter represents the minimum number of healthy instances as a percentage of the total number of instances in the deployment. If you specify FLEET_PERCENT, at the start of the deployment, CodeDeploy converts the percentage to the equivalent number of instances and rounds up fractional instances.</p> </li> </ul> <p>The value parameter takes an integer.</p> <p>For example, to set a minimum of 95% healthy instance, specify a type of FLEET_PERCENT and a value of 95.</p>',
        }),
      ]),
    ),
    trafficRoutingConfig: Type.Optional(
      Type.Intersect([
        TrafficRoutingConfigSchema,
        Type.Any({
          description: 'The configuration that specifies how the deployment traffic is routed.',
        }),
      ]),
    ),
    computePlatform: Type.Optional(
      Type.Intersect([
        ComputePlatformSchema,
        Type.Any({
          description:
            'The destination platform type for the deployment (<code>Lambda</code>, <code>Server</code>, or <code>ECS</code>).',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateDeploymentConfigInput',
    description: 'Represents the input of a <code>CreateDeploymentConfig</code> operation.',
  },
)

export type CreateDeploymentConfigInput = Static<typeof CreateDeploymentConfigInputSchema>

export const DeploymentConfigNameRequiredExceptionSchema = Type.Any({
  ref: 'DeploymentConfigNameRequiredException',
})

export type DeploymentConfigNameRequiredException = Static<
  typeof DeploymentConfigNameRequiredExceptionSchema
>

export const DeploymentConfigAlreadyExistsExceptionSchema = Type.Any({
  ref: 'DeploymentConfigAlreadyExistsException',
})

export type DeploymentConfigAlreadyExistsException = Static<
  typeof DeploymentConfigAlreadyExistsExceptionSchema
>

export const InvalidMinimumHealthyHostValueExceptionSchema = Type.Any({
  ref: 'InvalidMinimumHealthyHostValueException',
})

export type InvalidMinimumHealthyHostValueException = Static<
  typeof InvalidMinimumHealthyHostValueExceptionSchema
>

export const DeploymentConfigLimitExceededExceptionSchema = Type.Any({
  ref: 'DeploymentConfigLimitExceededException',
})

export type DeploymentConfigLimitExceededException = Static<
  typeof DeploymentConfigLimitExceededExceptionSchema
>

export const CreateDeploymentGroupOutputSchema = Type.Object(
  {
    deploymentGroupId: Type.Optional(
      Type.Intersect([
        DeploymentGroupIdSchema,
        Type.Any({ description: 'A unique deployment group ID.' }),
      ]),
    ),
  },
  {
    ref: 'CreateDeploymentGroupOutput',
    description: 'Represents the output of a <code>CreateDeploymentGroup</code> operation.',
  },
)

export type CreateDeploymentGroupOutput = Static<typeof CreateDeploymentGroupOutputSchema>

export const CreateDeploymentGroupInputSchema = Type.Object(
  {
    applicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({
        description:
          'The name of an CodeDeploy application associated with the IAM user or Amazon Web Services account.',
      }),
    ]),
    deploymentGroupName: Type.Intersect([
      DeploymentGroupNameSchema,
      Type.Any({
        description: 'The name of a new deployment group for the specified application.',
      }),
    ]),
    deploymentConfigName: Type.Optional(
      Type.Intersect([
        DeploymentConfigNameSchema,
        Type.Any({
          description:
            '<p>If specified, the deployment configuration name can be either one of the predefined configurations provided with CodeDeploy or a custom deployment configuration that you create by calling the create deployment configuration operation.</p> <p> <code>CodeDeployDefault.OneAtATime</code> is the default deployment configuration. It is used if a configuration isn\'t specified for the deployment or deployment group.</p> <p>For more information about the predefined deployment configurations in CodeDeploy, see <a href="https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html">Working with Deployment Configurations in CodeDeploy</a> in the <i>CodeDeploy User Guide</i>.</p>',
        }),
      ]),
    ),
    ec2TagFilters: Type.Optional(
      Type.Intersect([
        EC2TagFilterListSchema,
        Type.Any({
          description:
            'The Amazon EC2 tags on which to filter. The deployment group includes Amazon EC2 instances with any of the specified tags. Cannot be used in the same call as ec2TagSet.',
        }),
      ]),
    ),
    onPremisesInstanceTagFilters: Type.Optional(
      Type.Intersect([
        TagFilterListSchema,
        Type.Any({
          description:
            'The on-premises instance tags on which to filter. The deployment group includes on-premises instances with any of the specified tags. Cannot be used in the same call as <code>OnPremisesTagSet</code>.',
        }),
      ]),
    ),
    autoScalingGroups: Type.Optional(
      Type.Intersect([
        AutoScalingGroupNameListSchema,
        Type.Any({ description: 'A list of associated Amazon EC2 Auto Scaling groups.' }),
      ]),
    ),
    serviceRoleArn: Type.Intersect([
      RoleSchema,
      Type.Any({
        description:
          "A service role Amazon Resource Name (ARN) that allows CodeDeploy to act on the user's behalf when interacting with Amazon Web Services services.",
      }),
    ]),
    triggerConfigurations: Type.Optional(
      Type.Intersect([
        TriggerConfigListSchema,
        Type.Any({
          description:
            'Information about triggers to create when the deployment group is created. For examples, see <a href="https://docs.aws.amazon.com/codedeploy/latest/userguide/how-to-notify-sns.html">Create a Trigger for an CodeDeploy Event</a> in the <i>CodeDeploy User Guide</i>.',
        }),
      ]),
    ),
    alarmConfiguration: Type.Optional(
      Type.Intersect([
        AlarmConfigurationSchema,
        Type.Any({
          description:
            'Information to add about Amazon CloudWatch alarms when the deployment group is created.',
        }),
      ]),
    ),
    autoRollbackConfiguration: Type.Optional(
      Type.Intersect([
        AutoRollbackConfigurationSchema,
        Type.Any({
          description:
            'Configuration information for an automatic rollback that is added when a deployment group is created.',
        }),
      ]),
    ),
    outdatedInstancesStrategy: Type.Optional(
      Type.Intersect([
        OutdatedInstancesStrategySchema,
        Type.Any({
          description:
            "<p>Indicates what happens when new Amazon EC2 instances are launched mid-deployment and do not receive the deployed application revision.</p> <p>If this option is set to <code>UPDATE</code> or is unspecified, CodeDeploy initiates one or more 'auto-update outdated instances' deployments to apply the deployed application revision to the new Amazon EC2 instances.</p> <p>If this option is set to <code>IGNORE</code>, CodeDeploy does not initiate a deployment to update the new Amazon EC2 instances. This may result in instances having different revisions.</p>",
        }),
      ]),
    ),
    deploymentStyle: Type.Optional(
      Type.Intersect([
        DeploymentStyleSchema,
        Type.Any({
          description:
            'Information about the type of deployment, in-place or blue/green, that you want to run and whether to route deployment traffic behind a load balancer.',
        }),
      ]),
    ),
    blueGreenDeploymentConfiguration: Type.Optional(
      Type.Intersect([
        BlueGreenDeploymentConfigurationSchema,
        Type.Any({
          description: 'Information about blue/green deployment options for a deployment group.',
        }),
      ]),
    ),
    loadBalancerInfo: Type.Optional(
      Type.Intersect([
        LoadBalancerInfoSchema,
        Type.Any({ description: 'Information about the load balancer used in a deployment.' }),
      ]),
    ),
    ec2TagSet: Type.Optional(
      Type.Intersect([
        EC2TagSetSchema,
        Type.Any({
          description:
            'Information about groups of tags applied to Amazon EC2 instances. The deployment group includes only Amazon EC2 instances identified by all the tag groups. Cannot be used in the same call as <code>ec2TagFilters</code>.',
        }),
      ]),
    ),
    ecsServices: Type.Optional(
      Type.Intersect([
        ECSServiceListSchema,
        Type.Any({
          description:
            ' The target Amazon ECS services in the deployment group. This applies only to deployment groups that use the Amazon ECS compute platform. A target Amazon ECS service is specified as an Amazon ECS cluster and service name pair using the format <code>&lt;clustername&gt;:&lt;servicename&gt;</code>. ',
        }),
      ]),
    ),
    onPremisesTagSet: Type.Optional(
      Type.Intersect([
        OnPremisesTagSetSchema,
        Type.Any({
          description:
            'Information about groups of tags applied to on-premises instances. The deployment group includes only on-premises instances identified by all of the tag groups. Cannot be used in the same call as <code>onPremisesInstanceTagFilters</code>.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            ' The metadata that you apply to CodeDeploy deployment groups to help you organize and categorize them. Each tag consists of a key and an optional value, both of which you define. ',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateDeploymentGroupInput',
    description: 'Represents the input of a <code>CreateDeploymentGroup</code> operation.',
  },
)

export type CreateDeploymentGroupInput = Static<typeof CreateDeploymentGroupInputSchema>

export const DeploymentGroupAlreadyExistsExceptionSchema = Type.Any({
  ref: 'DeploymentGroupAlreadyExistsException',
})

export type DeploymentGroupAlreadyExistsException = Static<
  typeof DeploymentGroupAlreadyExistsExceptionSchema
>

export const InvalidEC2TagExceptionSchema = Type.Any({ ref: 'InvalidEC2TagException' })

export type InvalidEC2TagException = Static<typeof InvalidEC2TagExceptionSchema>

export const RoleRequiredExceptionSchema = Type.Any({ ref: 'RoleRequiredException' })

export type RoleRequiredException = Static<typeof RoleRequiredExceptionSchema>

export const DeploymentGroupLimitExceededExceptionSchema = Type.Any({
  ref: 'DeploymentGroupLimitExceededException',
})

export type DeploymentGroupLimitExceededException = Static<
  typeof DeploymentGroupLimitExceededExceptionSchema
>

export const LifecycleHookLimitExceededExceptionSchema = Type.Any({
  ref: 'LifecycleHookLimitExceededException',
})

export type LifecycleHookLimitExceededException = Static<
  typeof LifecycleHookLimitExceededExceptionSchema
>

export const InvalidTriggerConfigExceptionSchema = Type.Any({
  ref: 'InvalidTriggerConfigException',
})

export type InvalidTriggerConfigException = Static<typeof InvalidTriggerConfigExceptionSchema>

export const TriggerTargetsLimitExceededExceptionSchema = Type.Any({
  ref: 'TriggerTargetsLimitExceededException',
})

export type TriggerTargetsLimitExceededException = Static<
  typeof TriggerTargetsLimitExceededExceptionSchema
>

export const InvalidDeploymentStyleExceptionSchema = Type.Any({
  ref: 'InvalidDeploymentStyleException',
})

export type InvalidDeploymentStyleException = Static<typeof InvalidDeploymentStyleExceptionSchema>

export const InvalidBlueGreenDeploymentConfigurationExceptionSchema = Type.Any({
  ref: 'InvalidBlueGreenDeploymentConfigurationException',
})

export type InvalidBlueGreenDeploymentConfigurationException = Static<
  typeof InvalidBlueGreenDeploymentConfigurationExceptionSchema
>

export const InvalidEC2TagCombinationExceptionSchema = Type.Any({
  ref: 'InvalidEC2TagCombinationException',
})

export type InvalidEC2TagCombinationException = Static<
  typeof InvalidEC2TagCombinationExceptionSchema
>

export const InvalidOnPremisesTagCombinationExceptionSchema = Type.Any({
  ref: 'InvalidOnPremisesTagCombinationException',
})

export type InvalidOnPremisesTagCombinationException = Static<
  typeof InvalidOnPremisesTagCombinationExceptionSchema
>

export const TagSetListLimitExceededExceptionSchema = Type.Any({
  ref: 'TagSetListLimitExceededException',
})

export type TagSetListLimitExceededException = Static<typeof TagSetListLimitExceededExceptionSchema>

export const InvalidInputExceptionSchema = Type.Any({ ref: 'InvalidInputException' })

export type InvalidInputException = Static<typeof InvalidInputExceptionSchema>

export const InvalidECSServiceExceptionSchema = Type.Any({ ref: 'InvalidECSServiceException' })

export type InvalidECSServiceException = Static<typeof InvalidECSServiceExceptionSchema>

export const InvalidTargetGroupPairExceptionSchema = Type.Any({
  ref: 'InvalidTargetGroupPairException',
})

export type InvalidTargetGroupPairException = Static<typeof InvalidTargetGroupPairExceptionSchema>

export const ECSServiceMappingLimitExceededExceptionSchema = Type.Any({
  ref: 'ECSServiceMappingLimitExceededException',
})

export type ECSServiceMappingLimitExceededException = Static<
  typeof ECSServiceMappingLimitExceededExceptionSchema
>

export const DeleteApplicationInputSchema = Type.Object(
  {
    applicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({
        description:
          'The name of an CodeDeploy application associated with the IAM user or Amazon Web Services account.',
      }),
    ]),
  },
  {
    ref: 'DeleteApplicationInput',
    description: 'Represents the input of a <code>DeleteApplication</code> operation.',
  },
)

export type DeleteApplicationInput = Static<typeof DeleteApplicationInputSchema>

export const DeleteDeploymentConfigInputSchema = Type.Object(
  {
    deploymentConfigName: Type.Intersect([
      DeploymentConfigNameSchema,
      Type.Any({
        description:
          'The name of a deployment configuration associated with the IAM user or Amazon Web Services account.',
      }),
    ]),
  },
  {
    ref: 'DeleteDeploymentConfigInput',
    description: 'Represents the input of a <code>DeleteDeploymentConfig</code> operation.',
  },
)

export type DeleteDeploymentConfigInput = Static<typeof DeleteDeploymentConfigInputSchema>

export const DeploymentConfigInUseExceptionSchema = Type.Any({
  ref: 'DeploymentConfigInUseException',
})

export type DeploymentConfigInUseException = Static<typeof DeploymentConfigInUseExceptionSchema>

export const InvalidOperationExceptionSchema = Type.Any({ ref: 'InvalidOperationException' })

export type InvalidOperationException = Static<typeof InvalidOperationExceptionSchema>

export const DeleteDeploymentGroupOutputSchema = Type.Object(
  {
    hooksNotCleanedUp: Type.Optional(
      Type.Intersect([
        AutoScalingGroupListSchema,
        Type.Any({
          description:
            'If the output contains no data, and the corresponding deployment group contained at least one Auto Scaling group, CodeDeploy successfully removed all corresponding Auto Scaling lifecycle event hooks from the Amazon EC2 instances in the Auto Scaling group. If the output contains data, CodeDeploy could not remove some Auto Scaling lifecycle event hooks from the Amazon EC2 instances in the Auto Scaling group.',
        }),
      ]),
    ),
  },
  {
    ref: 'DeleteDeploymentGroupOutput',
    description: 'Represents the output of a <code>DeleteDeploymentGroup</code> operation.',
  },
)

export type DeleteDeploymentGroupOutput = Static<typeof DeleteDeploymentGroupOutputSchema>

export const DeleteDeploymentGroupInputSchema = Type.Object(
  {
    applicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({
        description:
          'The name of an CodeDeploy application associated with the IAM user or Amazon Web Services account.',
      }),
    ]),
    deploymentGroupName: Type.Intersect([
      DeploymentGroupNameSchema,
      Type.Any({ description: 'The name of a deployment group for the specified application.' }),
    ]),
  },
  {
    ref: 'DeleteDeploymentGroupInput',
    description: 'Represents the input of a <code>DeleteDeploymentGroup</code> operation.',
  },
)

export type DeleteDeploymentGroupInput = Static<typeof DeleteDeploymentGroupInputSchema>

export const DeleteGitHubAccountTokenOutputSchema = Type.Object(
  {
    tokenName: Type.Optional(
      Type.Intersect([
        GitHubAccountTokenNameSchema,
        Type.Any({ description: 'The name of the GitHub account connection that was deleted.' }),
      ]),
    ),
  },
  {
    ref: 'DeleteGitHubAccountTokenOutput',
    description: 'Represents the output of a <code>DeleteGitHubAccountToken</code> operation.',
  },
)

export type DeleteGitHubAccountTokenOutput = Static<typeof DeleteGitHubAccountTokenOutputSchema>

export const DeleteGitHubAccountTokenInputSchema = Type.Object(
  {
    tokenName: Type.Optional(
      Type.Intersect([
        GitHubAccountTokenNameSchema,
        Type.Any({ description: 'The name of the GitHub account connection to delete.' }),
      ]),
    ),
  },
  {
    ref: 'DeleteGitHubAccountTokenInput',
    description: 'Represents the input of a <code>DeleteGitHubAccount</code> operation.',
  },
)

export type DeleteGitHubAccountTokenInput = Static<typeof DeleteGitHubAccountTokenInputSchema>

export const GitHubAccountTokenNameRequiredExceptionSchema = Type.Any({
  ref: 'GitHubAccountTokenNameRequiredException',
})

export type GitHubAccountTokenNameRequiredException = Static<
  typeof GitHubAccountTokenNameRequiredExceptionSchema
>

export const GitHubAccountTokenDoesNotExistExceptionSchema = Type.Any({
  ref: 'GitHubAccountTokenDoesNotExistException',
})

export type GitHubAccountTokenDoesNotExistException = Static<
  typeof GitHubAccountTokenDoesNotExistExceptionSchema
>

export const InvalidGitHubAccountTokenNameExceptionSchema = Type.Any({
  ref: 'InvalidGitHubAccountTokenNameException',
})

export type InvalidGitHubAccountTokenNameException = Static<
  typeof InvalidGitHubAccountTokenNameExceptionSchema
>

export const ResourceValidationExceptionSchema = Type.Any({ ref: 'ResourceValidationException' })

export type ResourceValidationException = Static<typeof ResourceValidationExceptionSchema>

export const OperationNotSupportedExceptionSchema = Type.Any({
  ref: 'OperationNotSupportedException',
})

export type OperationNotSupportedException = Static<typeof OperationNotSupportedExceptionSchema>

export const DeleteResourcesByExternalIdOutputSchema = Type.Object(
  {},
  { ref: 'DeleteResourcesByExternalIdOutput' },
)

export type DeleteResourcesByExternalIdOutput = Static<
  typeof DeleteResourcesByExternalIdOutputSchema
>

export const DeleteResourcesByExternalIdInputSchema = Type.Object(
  {
    externalId: Type.Optional(
      Type.Intersect([
        ExternalIdSchema,
        Type.Any({
          description:
            'The unique ID of an external resource (for example, a CloudFormation stack ID) that is linked to one or more CodeDeploy resources.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteResourcesByExternalIdInput' },
)

export type DeleteResourcesByExternalIdInput = Static<typeof DeleteResourcesByExternalIdInputSchema>

export const DeregisterOnPremisesInstanceInputSchema = Type.Object(
  {
    instanceName: Type.Intersect([
      InstanceNameSchema,
      Type.Any({ description: 'The name of the on-premises instance to deregister.' }),
    ]),
  },
  {
    ref: 'DeregisterOnPremisesInstanceInput',
    description: 'Represents the input of a <code>DeregisterOnPremisesInstance</code> operation.',
  },
)

export type DeregisterOnPremisesInstanceInput = Static<
  typeof DeregisterOnPremisesInstanceInputSchema
>

export const GetApplicationOutputSchema = Type.Object(
  {
    application: Type.Optional(
      Type.Intersect([
        ApplicationInfoSchema,
        Type.Any({ description: 'Information about the application.' }),
      ]),
    ),
  },
  {
    ref: 'GetApplicationOutput',
    description: 'Represents the output of a <code>GetApplication</code> operation.',
  },
)

export type GetApplicationOutput = Static<typeof GetApplicationOutputSchema>

export const GetApplicationInputSchema = Type.Object(
  {
    applicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({
        description:
          'The name of an CodeDeploy application associated with the IAM user or Amazon Web Services account.',
      }),
    ]),
  },
  {
    ref: 'GetApplicationInput',
    description: 'Represents the input of a <code>GetApplication</code> operation.',
  },
)

export type GetApplicationInput = Static<typeof GetApplicationInputSchema>

export const GetApplicationRevisionOutputSchema = Type.Object(
  {
    applicationName: Type.Optional(
      Type.Intersect([
        ApplicationNameSchema,
        Type.Any({ description: 'The name of the application that corresponds to the revision.' }),
      ]),
    ),
    revision: Type.Optional(
      Type.Intersect([
        RevisionLocationSchema,
        Type.Any({
          description: 'Additional information about the revision, including type and location.',
        }),
      ]),
    ),
    revisionInfo: Type.Optional(
      Type.Intersect([
        GenericRevisionInfoSchema,
        Type.Any({ description: 'General information about the revision.' }),
      ]),
    ),
  },
  {
    ref: 'GetApplicationRevisionOutput',
    description: 'Represents the output of a <code>GetApplicationRevision</code> operation.',
  },
)

export type GetApplicationRevisionOutput = Static<typeof GetApplicationRevisionOutputSchema>

export const GetApplicationRevisionInputSchema = Type.Object(
  {
    applicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({ description: 'The name of the application that corresponds to the revision.' }),
    ]),
    revision: Type.Intersect([
      RevisionLocationSchema,
      Type.Any({
        description:
          'Information about the application revision to get, including type and location.',
      }),
    ]),
  },
  {
    ref: 'GetApplicationRevisionInput',
    description: 'Represents the input of a <code>GetApplicationRevision</code> operation.',
  },
)

export type GetApplicationRevisionInput = Static<typeof GetApplicationRevisionInputSchema>

export const GetDeploymentOutputSchema = Type.Object(
  {
    deploymentInfo: Type.Optional(
      Type.Intersect([
        DeploymentInfoSchema,
        Type.Any({ description: 'Information about the deployment.' }),
      ]),
    ),
  },
  {
    ref: 'GetDeploymentOutput',
    description: 'Represents the output of a <code>GetDeployment</code> operation.',
  },
)

export type GetDeploymentOutput = Static<typeof GetDeploymentOutputSchema>

export const GetDeploymentInputSchema = Type.Object(
  {
    deploymentId: Type.Intersect([
      DeploymentIdSchema,
      Type.Any({
        description:
          ' The unique ID of a deployment associated with the IAM user or Amazon Web Services account. ',
      }),
    ]),
  },
  {
    ref: 'GetDeploymentInput',
    description: 'Represents the input of a <code>GetDeployment</code> operation.',
  },
)

export type GetDeploymentInput = Static<typeof GetDeploymentInputSchema>

export const DeploymentConfigInfoSchema = Type.Object(
  {
    deploymentConfigId: Type.Optional(
      Type.Intersect([
        DeploymentConfigIdSchema,
        Type.Any({ description: 'The deployment configuration ID.' }),
      ]),
    ),
    deploymentConfigName: Type.Optional(
      Type.Intersect([
        DeploymentConfigNameSchema,
        Type.Any({ description: 'The deployment configuration name.' }),
      ]),
    ),
    minimumHealthyHosts: Type.Optional(
      Type.Intersect([
        MinimumHealthyHostsSchema,
        Type.Any({
          description: 'Information about the number or percentage of minimum healthy instance.',
        }),
      ]),
    ),
    createTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time at which the deployment configuration was created.' }),
      ]),
    ),
    computePlatform: Type.Optional(
      Type.Intersect([
        ComputePlatformSchema,
        Type.Any({
          description:
            'The destination platform type for the deployment (<code>Lambda</code>, <code>Server</code>, or <code>ECS</code>).',
        }),
      ]),
    ),
    trafficRoutingConfig: Type.Optional(
      Type.Intersect([
        TrafficRoutingConfigSchema,
        Type.Any({
          description:
            'The configuration that specifies how the deployment traffic is routed. Used for deployments with a Lambda or Amazon ECS compute platform only.',
        }),
      ]),
    ),
  },
  { ref: 'DeploymentConfigInfo', description: 'Information about a deployment configuration.' },
)

export type DeploymentConfigInfo = Static<typeof DeploymentConfigInfoSchema>

export const GetDeploymentConfigOutputSchema = Type.Object(
  {
    deploymentConfigInfo: Type.Optional(
      Type.Intersect([
        DeploymentConfigInfoSchema,
        Type.Any({ description: 'Information about the deployment configuration.' }),
      ]),
    ),
  },
  {
    ref: 'GetDeploymentConfigOutput',
    description: 'Represents the output of a <code>GetDeploymentConfig</code> operation.',
  },
)

export type GetDeploymentConfigOutput = Static<typeof GetDeploymentConfigOutputSchema>

export const GetDeploymentConfigInputSchema = Type.Object(
  {
    deploymentConfigName: Type.Intersect([
      DeploymentConfigNameSchema,
      Type.Any({
        description:
          'The name of a deployment configuration associated with the IAM user or Amazon Web Services account.',
      }),
    ]),
  },
  {
    ref: 'GetDeploymentConfigInput',
    description: 'Represents the input of a <code>GetDeploymentConfig</code> operation.',
  },
)

export type GetDeploymentConfigInput = Static<typeof GetDeploymentConfigInputSchema>

export const GetDeploymentGroupOutputSchema = Type.Object(
  {
    deploymentGroupInfo: Type.Optional(
      Type.Intersect([
        DeploymentGroupInfoSchema,
        Type.Any({ description: 'Information about the deployment group.' }),
      ]),
    ),
  },
  {
    ref: 'GetDeploymentGroupOutput',
    description: 'Represents the output of a <code>GetDeploymentGroup</code> operation.',
  },
)

export type GetDeploymentGroupOutput = Static<typeof GetDeploymentGroupOutputSchema>

export const GetDeploymentGroupInputSchema = Type.Object(
  {
    applicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({
        description:
          'The name of an CodeDeploy application associated with the IAM user or Amazon Web Services account.',
      }),
    ]),
    deploymentGroupName: Type.Intersect([
      DeploymentGroupNameSchema,
      Type.Any({ description: 'The name of a deployment group for the specified application.' }),
    ]),
  },
  {
    ref: 'GetDeploymentGroupInput',
    description: 'Represents the input of a <code>GetDeploymentGroup</code> operation.',
  },
)

export type GetDeploymentGroupInput = Static<typeof GetDeploymentGroupInputSchema>

export const GetDeploymentInstanceOutputSchema = Type.Object(
  {
    instanceSummary: Type.Optional(
      Type.Intersect([
        InstanceSummarySchema,
        Type.Any({ description: ' Information about the instance. ' }),
      ]),
    ),
  },
  {
    ref: 'GetDeploymentInstanceOutput',
    description: ' Represents the output of a <code>GetDeploymentInstance</code> operation. ',
  },
)

export type GetDeploymentInstanceOutput = Static<typeof GetDeploymentInstanceOutputSchema>

export const GetDeploymentInstanceInputSchema = Type.Object(
  {
    deploymentId: Type.Intersect([
      DeploymentIdSchema,
      Type.Any({ description: ' The unique ID of a deployment. ' }),
    ]),
    instanceId: Type.Intersect([
      InstanceIdSchema,
      Type.Any({ description: ' The unique ID of an instance in the deployment group. ' }),
    ]),
  },
  {
    ref: 'GetDeploymentInstanceInput',
    description: ' Represents the input of a <code>GetDeploymentInstance</code> operation. ',
  },
)

export type GetDeploymentInstanceInput = Static<typeof GetDeploymentInstanceInputSchema>

export const GetDeploymentTargetOutputSchema = Type.Object(
  {
    deploymentTarget: Type.Optional(
      Type.Intersect([
        DeploymentTargetSchema,
        Type.Any({
          description:
            " A deployment target that contains information about a deployment such as its status, lifecycle events, and when it was last updated. It also contains metadata about the deployment target. The deployment target metadata depends on the deployment target's type (<code>instanceTarget</code>, <code>lambdaTarget</code>, or <code>ecsTarget</code>). ",
        }),
      ]),
    ),
  },
  { ref: 'GetDeploymentTargetOutput' },
)

export type GetDeploymentTargetOutput = Static<typeof GetDeploymentTargetOutputSchema>

export const GetDeploymentTargetInputSchema = Type.Object(
  {
    deploymentId: Type.Optional(
      Type.Intersect([
        DeploymentIdSchema,
        Type.Any({ description: ' The unique ID of a deployment. ' }),
      ]),
    ),
    targetId: Type.Optional(
      Type.Intersect([
        TargetIdSchema,
        Type.Any({ description: ' The unique ID of a deployment target. ' }),
      ]),
    ),
  },
  { ref: 'GetDeploymentTargetInput' },
)

export type GetDeploymentTargetInput = Static<typeof GetDeploymentTargetInputSchema>

export const GetOnPremisesInstanceOutputSchema = Type.Object(
  {
    instanceInfo: Type.Optional(
      Type.Intersect([
        InstanceInfoSchema,
        Type.Any({ description: ' Information about the on-premises instance. ' }),
      ]),
    ),
  },
  {
    ref: 'GetOnPremisesInstanceOutput',
    description: ' Represents the output of a <code>GetOnPremisesInstance</code> operation. ',
  },
)

export type GetOnPremisesInstanceOutput = Static<typeof GetOnPremisesInstanceOutputSchema>

export const GetOnPremisesInstanceInputSchema = Type.Object(
  {
    instanceName: Type.Intersect([
      InstanceNameSchema,
      Type.Any({
        description: ' The name of the on-premises instance about which to get information. ',
      }),
    ]),
  },
  {
    ref: 'GetOnPremisesInstanceInput',
    description: ' Represents the input of a <code>GetOnPremisesInstance</code> operation. ',
  },
)

export type GetOnPremisesInstanceInput = Static<typeof GetOnPremisesInstanceInputSchema>

export const NextTokenSchema = Type.String({ ref: 'NextToken' })

export type NextToken = Static<typeof NextTokenSchema>

export const ListApplicationRevisionsOutputSchema = Type.Object(
  {
    revisions: Type.Optional(
      Type.Intersect([
        RevisionLocationListSchema,
        Type.Any({ description: 'A list of locations that contain the matching revisions.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If a large amount of information is returned, an identifier is also returned. It can be used in a subsequent list application revisions call to return the next set of application revisions in the list.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListApplicationRevisionsOutput',
    description: 'Represents the output of a <code>ListApplicationRevisions</code> operation.',
  },
)

export type ListApplicationRevisionsOutput = Static<typeof ListApplicationRevisionsOutputSchema>

export const ApplicationRevisionSortBySchema = Type.Union(
  [Type.Literal('registerTime'), Type.Literal('firstUsedTime'), Type.Literal('lastUsedTime')],
  { ref: 'ApplicationRevisionSortBy' },
)

export type ApplicationRevisionSortBy = Static<typeof ApplicationRevisionSortBySchema>

export const SortOrderSchema = Type.Union([Type.Literal('ascending'), Type.Literal('descending')], {
  ref: 'SortOrder',
})

export type SortOrder = Static<typeof SortOrderSchema>

export const ListStateFilterActionSchema = Type.Union(
  [Type.Literal('include'), Type.Literal('exclude'), Type.Literal('ignore')],
  { ref: 'ListStateFilterAction' },
)

export type ListStateFilterAction = Static<typeof ListStateFilterActionSchema>

export const ListApplicationRevisionsInputSchema = Type.Object(
  {
    applicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({
        description:
          ' The name of an CodeDeploy application associated with the IAM user or Amazon Web Services account. ',
      }),
    ]),
    sortBy: Type.Optional(
      Type.Intersect([
        ApplicationRevisionSortBySchema,
        Type.Any({
          description:
            '<p>The column name to use to sort the list results:</p> <ul> <li> <p> <code>registerTime</code>: Sort by the time the revisions were registered with CodeDeploy.</p> </li> <li> <p> <code>firstUsedTime</code>: Sort by the time the revisions were first used in a deployment.</p> </li> <li> <p> <code>lastUsedTime</code>: Sort by the time the revisions were last used in a deployment.</p> </li> </ul> <p> If not specified or set to null, the results are returned in an arbitrary order. </p>',
        }),
      ]),
    ),
    sortOrder: Type.Optional(
      Type.Intersect([
        SortOrderSchema,
        Type.Any({
          description:
            '<p> The order in which to sort the list results: </p> <ul> <li> <p> <code>ascending</code>: ascending order.</p> </li> <li> <p> <code>descending</code>: descending order.</p> </li> </ul> <p>If not specified, the results are sorted in ascending order.</p> <p>If set to null, the results are sorted in an arbitrary order.</p>',
        }),
      ]),
    ),
    s3Bucket: Type.Optional(
      Type.Intersect([
        S3BucketSchema,
        Type.Any({
          description:
            "<p> An Amazon S3 bucket name to limit the search for revisions. </p> <p> If set to null, all of the user's buckets are searched. </p>",
        }),
      ]),
    ),
    s3KeyPrefix: Type.Optional(
      Type.Intersect([
        S3KeySchema,
        Type.Any({
          description:
            ' A key prefix for the set of Amazon S3 objects to limit the search for revisions. ',
        }),
      ]),
    ),
    deployed: Type.Optional(
      Type.Intersect([
        ListStateFilterActionSchema,
        Type.Any({
          description:
            '<p> Whether to list revisions based on whether the revision is the target revision of a deployment group: </p> <ul> <li> <p> <code>include</code>: List revisions that are target revisions of a deployment group.</p> </li> <li> <p> <code>exclude</code>: Do not list revisions that are target revisions of a deployment group.</p> </li> <li> <p> <code>ignore</code>: List all revisions.</p> </li> </ul>',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'An identifier returned from the previous <code>ListApplicationRevisions</code> call. It can be used to return the next set of applications in the list.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListApplicationRevisionsInput',
    description: ' Represents the input of a <code>ListApplicationRevisions</code> operation. ',
  },
)

export type ListApplicationRevisionsInput = Static<typeof ListApplicationRevisionsInputSchema>

export const InvalidSortByExceptionSchema = Type.Any({ ref: 'InvalidSortByException' })

export type InvalidSortByException = Static<typeof InvalidSortByExceptionSchema>

export const InvalidSortOrderExceptionSchema = Type.Any({ ref: 'InvalidSortOrderException' })

export type InvalidSortOrderException = Static<typeof InvalidSortOrderExceptionSchema>

export const InvalidBucketNameFilterExceptionSchema = Type.Any({
  ref: 'InvalidBucketNameFilterException',
})

export type InvalidBucketNameFilterException = Static<typeof InvalidBucketNameFilterExceptionSchema>

export const InvalidKeyPrefixFilterExceptionSchema = Type.Any({
  ref: 'InvalidKeyPrefixFilterException',
})

export type InvalidKeyPrefixFilterException = Static<typeof InvalidKeyPrefixFilterExceptionSchema>

export const BucketNameFilterRequiredExceptionSchema = Type.Any({
  ref: 'BucketNameFilterRequiredException',
})

export type BucketNameFilterRequiredException = Static<
  typeof BucketNameFilterRequiredExceptionSchema
>

export const InvalidDeployedStateFilterExceptionSchema = Type.Any({
  ref: 'InvalidDeployedStateFilterException',
})

export type InvalidDeployedStateFilterException = Static<
  typeof InvalidDeployedStateFilterExceptionSchema
>

export const InvalidNextTokenExceptionSchema = Type.Any({ ref: 'InvalidNextTokenException' })

export type InvalidNextTokenException = Static<typeof InvalidNextTokenExceptionSchema>

export const ListApplicationsOutputSchema = Type.Object(
  {
    applications: Type.Optional(
      Type.Intersect([
        ApplicationsListSchema,
        Type.Any({ description: 'A list of application names.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If a large amount of information is returned, an identifier is also returned. It can be used in a subsequent list applications call to return the next set of applications in the list.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListApplicationsOutput',
    description: 'Represents the output of a ListApplications operation.',
  },
)

export type ListApplicationsOutput = Static<typeof ListApplicationsOutputSchema>

export const ListApplicationsInputSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'An identifier returned from the previous list applications call. It can be used to return the next set of applications in the list.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListApplicationsInput',
    description: 'Represents the input of a <code>ListApplications</code> operation.',
  },
)

export type ListApplicationsInput = Static<typeof ListApplicationsInputSchema>

export const DeploymentConfigsListSchema = Type.Array(DeploymentConfigNameSchema, {
  ref: 'DeploymentConfigsList',
})

export type DeploymentConfigsList = Static<typeof DeploymentConfigsListSchema>

export const ListDeploymentConfigsOutputSchema = Type.Object(
  {
    deploymentConfigsList: Type.Optional(
      Type.Intersect([
        DeploymentConfigsListSchema,
        Type.Any({
          description:
            'A list of deployment configurations, including built-in configurations such as <code>CodeDeployDefault.OneAtATime</code>.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If a large amount of information is returned, an identifier is also returned. It can be used in a subsequent list deployment configurations call to return the next set of deployment configurations in the list.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListDeploymentConfigsOutput',
    description: 'Represents the output of a <code>ListDeploymentConfigs</code> operation.',
  },
)

export type ListDeploymentConfigsOutput = Static<typeof ListDeploymentConfigsOutputSchema>

export const ListDeploymentConfigsInputSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'An identifier returned from the previous <code>ListDeploymentConfigs</code> call. It can be used to return the next set of deployment configurations in the list. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ListDeploymentConfigsInput',
    description: 'Represents the input of a <code>ListDeploymentConfigs</code> operation.',
  },
)

export type ListDeploymentConfigsInput = Static<typeof ListDeploymentConfigsInputSchema>

export const ListDeploymentGroupsOutputSchema = Type.Object(
  {
    applicationName: Type.Optional(
      Type.Intersect([ApplicationNameSchema, Type.Any({ description: 'The application name.' })]),
    ),
    deploymentGroups: Type.Optional(
      Type.Intersect([
        DeploymentGroupsListSchema,
        Type.Any({ description: 'A list of deployment group names.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If a large amount of information is returned, an identifier is also returned. It can be used in a subsequent list deployment groups call to return the next set of deployment groups in the list.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListDeploymentGroupsOutput',
    description: 'Represents the output of a <code>ListDeploymentGroups</code> operation.',
  },
)

export type ListDeploymentGroupsOutput = Static<typeof ListDeploymentGroupsOutputSchema>

export const ListDeploymentGroupsInputSchema = Type.Object(
  {
    applicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({
        description:
          'The name of an CodeDeploy application associated with the IAM user or Amazon Web Services account.',
      }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'An identifier returned from the previous list deployment groups call. It can be used to return the next set of deployment groups in the list.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListDeploymentGroupsInput',
    description: 'Represents the input of a <code>ListDeploymentGroups</code> operation.',
  },
)

export type ListDeploymentGroupsInput = Static<typeof ListDeploymentGroupsInputSchema>

export const ListDeploymentInstancesOutputSchema = Type.Object(
  {
    instancesList: Type.Optional(
      Type.Intersect([InstancesListSchema, Type.Any({ description: 'A list of instance IDs.' })]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If a large amount of information is returned, an identifier is also returned. It can be used in a subsequent list deployment instances call to return the next set of deployment instances in the list.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListDeploymentInstancesOutput',
    description: 'Represents the output of a <code>ListDeploymentInstances</code> operation.',
  },
)

export type ListDeploymentInstancesOutput = Static<typeof ListDeploymentInstancesOutputSchema>

export const InstanceStatusListSchema = Type.Array(InstanceStatusSchema, {
  ref: 'InstanceStatusList',
})

export type InstanceStatusList = Static<typeof InstanceStatusListSchema>

export const InstanceTypeListSchema = Type.Array(InstanceTypeSchema, { ref: 'InstanceTypeList' })

export type InstanceTypeList = Static<typeof InstanceTypeListSchema>

export const ListDeploymentInstancesInputSchema = Type.Object(
  {
    deploymentId: Type.Intersect([
      DeploymentIdSchema,
      Type.Any({ description: ' The unique ID of a deployment. ' }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'An identifier returned from the previous list deployment instances call. It can be used to return the next set of deployment instances in the list.',
        }),
      ]),
    ),
    instanceStatusFilter: Type.Optional(
      Type.Intersect([
        InstanceStatusListSchema,
        Type.Any({
          description:
            '<p>A subset of instances to list by status:</p> <ul> <li> <p> <code>Pending</code>: Include those instances with pending deployments.</p> </li> <li> <p> <code>InProgress</code>: Include those instances where deployments are still in progress.</p> </li> <li> <p> <code>Succeeded</code>: Include those instances with successful deployments.</p> </li> <li> <p> <code>Failed</code>: Include those instances with failed deployments.</p> </li> <li> <p> <code>Skipped</code>: Include those instances with skipped deployments.</p> </li> <li> <p> <code>Unknown</code>: Include those instances with deployments in an unknown state.</p> </li> </ul>',
        }),
      ]),
    ),
    instanceTypeFilter: Type.Optional(
      Type.Intersect([
        InstanceTypeListSchema,
        Type.Any({
          description:
            'The set of instances in a blue/green deployment, either those in the original environment ("BLUE") or those in the replacement environment ("GREEN"), for which you want to view instance information.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListDeploymentInstancesInput',
    description: ' Represents the input of a <code>ListDeploymentInstances</code> operation. ',
  },
)

export type ListDeploymentInstancesInput = Static<typeof ListDeploymentInstancesInputSchema>

export const InvalidInstanceStatusExceptionSchema = Type.Any({
  ref: 'InvalidInstanceStatusException',
})

export type InvalidInstanceStatusException = Static<typeof InvalidInstanceStatusExceptionSchema>

export const InvalidInstanceTypeExceptionSchema = Type.Any({ ref: 'InvalidInstanceTypeException' })

export type InvalidInstanceTypeException = Static<typeof InvalidInstanceTypeExceptionSchema>

export const InvalidDeploymentInstanceTypeExceptionSchema = Type.Any({
  ref: 'InvalidDeploymentInstanceTypeException',
})

export type InvalidDeploymentInstanceTypeException = Static<
  typeof InvalidDeploymentInstanceTypeExceptionSchema
>

export const InvalidTargetFilterNameExceptionSchema = Type.Any({
  ref: 'InvalidTargetFilterNameException',
})

export type InvalidTargetFilterNameException = Static<typeof InvalidTargetFilterNameExceptionSchema>

export const ListDeploymentTargetsOutputSchema = Type.Object(
  {
    targetIds: Type.Optional(
      Type.Intersect([
        TargetIdListSchema,
        Type.Any({ description: ' The unique IDs of deployment targets. ' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            ' If a large amount of information is returned, a token identifier is also returned. It can be used in a subsequent <code>ListDeploymentTargets</code> call to return the next set of deployment targets in the list. ',
        }),
      ]),
    ),
  },
  { ref: 'ListDeploymentTargetsOutput' },
)

export type ListDeploymentTargetsOutput = Static<typeof ListDeploymentTargetsOutputSchema>

export const FilterValueSchema = Type.String({ ref: 'FilterValue' })

export type FilterValue = Static<typeof FilterValueSchema>

export const FilterValueListSchema = Type.Array(FilterValueSchema, { ref: 'FilterValueList' })

export type FilterValueList = Static<typeof FilterValueListSchema>

export const TargetFiltersSchema = Type.Record(Type.String(), FilterValueListSchema, {
  ref: 'TargetFilters',
})

export type TargetFilters = Static<typeof TargetFiltersSchema>

export const ListDeploymentTargetsInputSchema = Type.Object(
  {
    deploymentId: Type.Optional(
      Type.Intersect([
        DeploymentIdSchema,
        Type.Any({ description: ' The unique ID of a deployment. ' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            ' A token identifier returned from the previous <code>ListDeploymentTargets</code> call. It can be used to return the next set of deployment targets in the list. ',
        }),
      ]),
    ),
    targetFilters: Type.Optional(
      Type.Intersect([
        TargetFiltersSchema,
        Type.Any({
          description:
            '<p> A key used to filter the returned targets. The two valid values are:</p> <ul> <li> <p> <code>TargetStatus</code> - A <code>TargetStatus</code> filter string can be <code>Failed</code>, <code>InProgress</code>, <code>Pending</code>, <code>Ready</code>, <code>Skipped</code>, <code>Succeeded</code>, or <code>Unknown</code>. </p> </li> <li> <p> <code>ServerInstanceLabel</code> - A <code>ServerInstanceLabel</code> filter string can be <code>Blue</code> or <code>Green</code>. </p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'ListDeploymentTargetsInput' },
)

export type ListDeploymentTargetsInput = Static<typeof ListDeploymentTargetsInputSchema>

export const ListDeploymentsOutputSchema = Type.Object(
  {
    deployments: Type.Optional(
      Type.Intersect([
        DeploymentsListSchema,
        Type.Any({ description: 'A list of deployment IDs.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If a large amount of information is returned, an identifier is also returned. It can be used in a subsequent list deployments call to return the next set of deployments in the list.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListDeploymentsOutput',
    description: 'Represents the output of a <code>ListDeployments</code> operation.',
  },
)

export type ListDeploymentsOutput = Static<typeof ListDeploymentsOutputSchema>

export const DeploymentStatusListSchema = Type.Array(DeploymentStatusSchema, {
  ref: 'DeploymentStatusList',
})

export type DeploymentStatusList = Static<typeof DeploymentStatusListSchema>

export const TimeRangeSchema = Type.Object(
  {
    start: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            '<p>The start time of the time range.</p> <note> <p>Specify null to leave the start time open-ended.</p> </note>',
        }),
      ]),
    ),
    end: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            '<p>The end time of the time range.</p> <note> <p>Specify null to leave the end time open-ended.</p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'TimeRange', description: 'Information about a time range.' },
)

export type TimeRange = Static<typeof TimeRangeSchema>

export const ListDeploymentsInputSchema = Type.Object(
  {
    applicationName: Type.Optional(
      Type.Intersect([
        ApplicationNameSchema,
        Type.Any({
          description:
            '<p>The name of an CodeDeploy application associated with the IAM user or Amazon Web Services account.</p> <note> <p>If <code>applicationName</code> is specified, then <code>deploymentGroupName</code> must be specified. If it is not specified, then <code>deploymentGroupName</code> must not be specified. </p> </note>',
        }),
      ]),
    ),
    deploymentGroupName: Type.Optional(
      Type.Intersect([
        DeploymentGroupNameSchema,
        Type.Any({
          description:
            '<p>The name of a deployment group for the specified application.</p> <note> <p>If <code>deploymentGroupName</code> is specified, then <code>applicationName</code> must be specified. If it is not specified, then <code>applicationName</code> must not be specified. </p> </note>',
        }),
      ]),
    ),
    externalId: Type.Optional(
      Type.Intersect([
        ExternalIdSchema,
        Type.Any({
          description:
            'The unique ID of an external resource for returning deployments linked to the external resource.',
        }),
      ]),
    ),
    includeOnlyStatuses: Type.Optional(
      Type.Intersect([
        DeploymentStatusListSchema,
        Type.Any({
          description:
            '<p>A subset of deployments to list by status:</p> <ul> <li> <p> <code>Created</code>: Include created deployments in the resulting list.</p> </li> <li> <p> <code>Queued</code>: Include queued deployments in the resulting list.</p> </li> <li> <p> <code>In Progress</code>: Include in-progress deployments in the resulting list.</p> </li> <li> <p> <code>Succeeded</code>: Include successful deployments in the resulting list.</p> </li> <li> <p> <code>Failed</code>: Include failed deployments in the resulting list.</p> </li> <li> <p> <code>Stopped</code>: Include stopped deployments in the resulting list.</p> </li> </ul>',
        }),
      ]),
    ),
    createTimeRange: Type.Optional(
      Type.Intersect([
        TimeRangeSchema,
        Type.Any({
          description:
            'A time range (start and end) for returning a subset of the list of deployments.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'An identifier returned from the previous list deployments call. It can be used to return the next set of deployments in the list.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListDeploymentsInput',
    description: 'Represents the input of a <code>ListDeployments</code> operation.',
  },
)

export type ListDeploymentsInput = Static<typeof ListDeploymentsInputSchema>

export const InvalidTimeRangeExceptionSchema = Type.Any({ ref: 'InvalidTimeRangeException' })

export type InvalidTimeRangeException = Static<typeof InvalidTimeRangeExceptionSchema>

export const InvalidExternalIdExceptionSchema = Type.Any({ ref: 'InvalidExternalIdException' })

export type InvalidExternalIdException = Static<typeof InvalidExternalIdExceptionSchema>

export const GitHubAccountTokenNameListSchema = Type.Array(GitHubAccountTokenNameSchema, {
  ref: 'GitHubAccountTokenNameList',
})

export type GitHubAccountTokenNameList = Static<typeof GitHubAccountTokenNameListSchema>

export const ListGitHubAccountTokenNamesOutputSchema = Type.Object(
  {
    tokenNameList: Type.Optional(
      Type.Intersect([
        GitHubAccountTokenNameListSchema,
        Type.Any({ description: 'A list of names of connections to GitHub accounts.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If a large amount of information is returned, an identifier is also returned. It can be used in a subsequent <code>ListGitHubAccountTokenNames</code> call to return the next set of names in the list. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ListGitHubAccountTokenNamesOutput',
    description: 'Represents the output of a <code>ListGitHubAccountTokenNames</code> operation.',
  },
)

export type ListGitHubAccountTokenNamesOutput = Static<
  typeof ListGitHubAccountTokenNamesOutputSchema
>

export const ListGitHubAccountTokenNamesInputSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'An identifier returned from the previous <code>ListGitHubAccountTokenNames</code> call. It can be used to return the next set of names in the list. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ListGitHubAccountTokenNamesInput',
    description: 'Represents the input of a <code>ListGitHubAccountTokenNames</code> operation.',
  },
)

export type ListGitHubAccountTokenNamesInput = Static<typeof ListGitHubAccountTokenNamesInputSchema>

export const ListOnPremisesInstancesOutputSchema = Type.Object(
  {
    instanceNames: Type.Optional(
      Type.Intersect([
        InstanceNameListSchema,
        Type.Any({ description: 'The list of matching on-premises instance names.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If a large amount of information is returned, an identifier is also returned. It can be used in a subsequent list on-premises instances call to return the next set of on-premises instances in the list.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListOnPremisesInstancesOutput',
    description: 'Represents the output of the list on-premises instances operation.',
  },
)

export type ListOnPremisesInstancesOutput = Static<typeof ListOnPremisesInstancesOutputSchema>

export const RegistrationStatusSchema = Type.Union(
  [Type.Literal('Registered'), Type.Literal('Deregistered')],
  { ref: 'RegistrationStatus' },
)

export type RegistrationStatus = Static<typeof RegistrationStatusSchema>

export const ListOnPremisesInstancesInputSchema = Type.Object(
  {
    registrationStatus: Type.Optional(
      Type.Intersect([
        RegistrationStatusSchema,
        Type.Any({
          description:
            '<p>The registration status of the on-premises instances:</p> <ul> <li> <p> <code>Deregistered</code>: Include deregistered on-premises instances in the resulting list.</p> </li> <li> <p> <code>Registered</code>: Include registered on-premises instances in the resulting list.</p> </li> </ul>',
        }),
      ]),
    ),
    tagFilters: Type.Optional(
      Type.Intersect([
        TagFilterListSchema,
        Type.Any({
          description:
            'The on-premises instance tags that are used to restrict the on-premises instance names returned.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'An identifier returned from the previous list on-premises instances call. It can be used to return the next set of on-premises instances in the list.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListOnPremisesInstancesInput',
    description: 'Represents the input of a <code>ListOnPremisesInstances</code> operation.',
  },
)

export type ListOnPremisesInstancesInput = Static<typeof ListOnPremisesInstancesInputSchema>

export const InvalidRegistrationStatusExceptionSchema = Type.Any({
  ref: 'InvalidRegistrationStatusException',
})

export type InvalidRegistrationStatusException = Static<
  typeof InvalidRegistrationStatusExceptionSchema
>

export const InvalidTagFilterExceptionSchema = Type.Any({ ref: 'InvalidTagFilterException' })

export type InvalidTagFilterException = Static<typeof InvalidTagFilterExceptionSchema>

export const ListTagsForResourceOutputSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            ' A list of tags returned by <code>ListTagsForResource</code>. The tags are associated with the resource identified by the input <code>ResourceArn</code> parameter. ',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If a large amount of information is returned, an identifier is also returned. It can be used in a subsequent list application revisions call to return the next set of application revisions in the list.',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceOutput' },
)

export type ListTagsForResourceOutput = Static<typeof ListTagsForResourceOutputSchema>

export const ArnSchema = Type.String({ ref: 'Arn', minLength: 1, maxLength: 1011 })

export type Arn = Static<typeof ArnSchema>

export const ListTagsForResourceInputSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          ' The ARN of a CodeDeploy resource. <code>ListTagsForResource</code> returns all the tags associated with the resource that is identified by the <code>ResourceArn</code>. ',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'An identifier returned from the previous <code>ListTagsForResource</code> call. It can be used to return the next set of applications in the list.',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceInput' },
)

export type ListTagsForResourceInput = Static<typeof ListTagsForResourceInputSchema>

export const ArnNotSupportedExceptionSchema = Type.Any({ ref: 'ArnNotSupportedException' })

export type ArnNotSupportedException = Static<typeof ArnNotSupportedExceptionSchema>

export const InvalidArnExceptionSchema = Type.Any({ ref: 'InvalidArnException' })

export type InvalidArnException = Static<typeof InvalidArnExceptionSchema>

export const ResourceArnRequiredExceptionSchema = Type.Any({ ref: 'ResourceArnRequiredException' })

export type ResourceArnRequiredException = Static<typeof ResourceArnRequiredExceptionSchema>

export const LifecycleEventHookExecutionIdSchema = Type.String({
  ref: 'LifecycleEventHookExecutionId',
})

export type LifecycleEventHookExecutionId = Static<typeof LifecycleEventHookExecutionIdSchema>

export const PutLifecycleEventHookExecutionStatusOutputSchema = Type.Object(
  {
    lifecycleEventHookExecutionId: Type.Optional(
      Type.Intersect([
        LifecycleEventHookExecutionIdSchema,
        Type.Any({
          description:
            "The execution ID of the lifecycle event hook. A hook is specified in the <code>hooks</code> section of the deployment's AppSpec file.",
        }),
      ]),
    ),
  },
  { ref: 'PutLifecycleEventHookExecutionStatusOutput' },
)

export type PutLifecycleEventHookExecutionStatusOutput = Static<
  typeof PutLifecycleEventHookExecutionStatusOutputSchema
>

export const PutLifecycleEventHookExecutionStatusInputSchema = Type.Object(
  {
    deploymentId: Type.Optional(
      Type.Intersect([
        DeploymentIdSchema,
        Type.Any({
          description:
            ' The unique ID of a deployment. Pass this ID to a Lambda function that validates a deployment lifecycle event. ',
        }),
      ]),
    ),
    lifecycleEventHookExecutionId: Type.Optional(
      Type.Intersect([
        LifecycleEventHookExecutionIdSchema,
        Type.Any({
          description:
            " The execution ID of a deployment's lifecycle hook. A deployment lifecycle hook is specified in the <code>hooks</code> section of the AppSpec file. ",
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        LifecycleEventStatusSchema,
        Type.Any({
          description:
            'The result of a Lambda function that validates a deployment lifecycle event. The values listed in <b>Valid Values</b> are valid for lifecycle statuses in general; however, only <code>Succeeded</code> and <code>Failed</code> can be passed successfully in your API call.',
        }),
      ]),
    ),
  },
  { ref: 'PutLifecycleEventHookExecutionStatusInput' },
)

export type PutLifecycleEventHookExecutionStatusInput = Static<
  typeof PutLifecycleEventHookExecutionStatusInputSchema
>

export const InvalidLifecycleEventHookExecutionStatusExceptionSchema = Type.Any({
  ref: 'InvalidLifecycleEventHookExecutionStatusException',
})

export type InvalidLifecycleEventHookExecutionStatusException = Static<
  typeof InvalidLifecycleEventHookExecutionStatusExceptionSchema
>

export const InvalidLifecycleEventHookExecutionIdExceptionSchema = Type.Any({
  ref: 'InvalidLifecycleEventHookExecutionIdException',
})

export type InvalidLifecycleEventHookExecutionIdException = Static<
  typeof InvalidLifecycleEventHookExecutionIdExceptionSchema
>

export const LifecycleEventAlreadyCompletedExceptionSchema = Type.Any({
  ref: 'LifecycleEventAlreadyCompletedException',
})

export type LifecycleEventAlreadyCompletedException = Static<
  typeof LifecycleEventAlreadyCompletedExceptionSchema
>

export const RegisterApplicationRevisionInputSchema = Type.Object(
  {
    applicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({
        description:
          'The name of an CodeDeploy application associated with the IAM user or Amazon Web Services account.',
      }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A comment about the revision.' }),
      ]),
    ),
    revision: Type.Intersect([
      RevisionLocationSchema,
      Type.Any({
        description:
          'Information about the application revision to register, including type and location.',
      }),
    ]),
  },
  {
    ref: 'RegisterApplicationRevisionInput',
    description: 'Represents the input of a RegisterApplicationRevision operation.',
  },
)

export type RegisterApplicationRevisionInput = Static<typeof RegisterApplicationRevisionInputSchema>

export const RegisterOnPremisesInstanceInputSchema = Type.Object(
  {
    instanceName: Type.Intersect([
      InstanceNameSchema,
      Type.Any({ description: 'The name of the on-premises instance to register.' }),
    ]),
    iamSessionArn: Type.Optional(
      Type.Intersect([
        IamSessionArnSchema,
        Type.Any({
          description: 'The ARN of the IAM session to associate with the on-premises instance.',
        }),
      ]),
    ),
    iamUserArn: Type.Optional(
      Type.Intersect([
        IamUserArnSchema,
        Type.Any({
          description: 'The ARN of the IAM user to associate with the on-premises instance.',
        }),
      ]),
    ),
  },
  {
    ref: 'RegisterOnPremisesInstanceInput',
    description: 'Represents the input of the register on-premises instance operation.',
  },
)

export type RegisterOnPremisesInstanceInput = Static<typeof RegisterOnPremisesInstanceInputSchema>

export const InstanceNameAlreadyRegisteredExceptionSchema = Type.Any({
  ref: 'InstanceNameAlreadyRegisteredException',
})

export type InstanceNameAlreadyRegisteredException = Static<
  typeof InstanceNameAlreadyRegisteredExceptionSchema
>

export const IamArnRequiredExceptionSchema = Type.Any({ ref: 'IamArnRequiredException' })

export type IamArnRequiredException = Static<typeof IamArnRequiredExceptionSchema>

export const IamSessionArnAlreadyRegisteredExceptionSchema = Type.Any({
  ref: 'IamSessionArnAlreadyRegisteredException',
})

export type IamSessionArnAlreadyRegisteredException = Static<
  typeof IamSessionArnAlreadyRegisteredExceptionSchema
>

export const IamUserArnAlreadyRegisteredExceptionSchema = Type.Any({
  ref: 'IamUserArnAlreadyRegisteredException',
})

export type IamUserArnAlreadyRegisteredException = Static<
  typeof IamUserArnAlreadyRegisteredExceptionSchema
>

export const IamUserArnRequiredExceptionSchema = Type.Any({ ref: 'IamUserArnRequiredException' })

export type IamUserArnRequiredException = Static<typeof IamUserArnRequiredExceptionSchema>

export const InvalidIamSessionArnExceptionSchema = Type.Any({
  ref: 'InvalidIamSessionArnException',
})

export type InvalidIamSessionArnException = Static<typeof InvalidIamSessionArnExceptionSchema>

export const InvalidIamUserArnExceptionSchema = Type.Any({ ref: 'InvalidIamUserArnException' })

export type InvalidIamUserArnException = Static<typeof InvalidIamUserArnExceptionSchema>

export const MultipleIamArnsProvidedExceptionSchema = Type.Any({
  ref: 'MultipleIamArnsProvidedException',
})

export type MultipleIamArnsProvidedException = Static<typeof MultipleIamArnsProvidedExceptionSchema>

export const RemoveTagsFromOnPremisesInstancesInputSchema = Type.Object(
  {
    tags: Type.Intersect([
      TagListSchema,
      Type.Any({
        description: 'The tag key-value pairs to remove from the on-premises instances.',
      }),
    ]),
    instanceNames: Type.Intersect([
      InstanceNameListSchema,
      Type.Any({
        description: 'The names of the on-premises instances from which to remove tags.',
      }),
    ]),
  },
  {
    ref: 'RemoveTagsFromOnPremisesInstancesInput',
    description:
      'Represents the input of a <code>RemoveTagsFromOnPremisesInstances</code> operation.',
  },
)

export type RemoveTagsFromOnPremisesInstancesInput = Static<
  typeof RemoveTagsFromOnPremisesInstancesInputSchema
>

export const SkipWaitTimeForInstanceTerminationInputSchema = Type.Object(
  {
    deploymentId: Type.Optional(
      Type.Intersect([
        DeploymentIdSchema,
        Type.Any({
          description:
            ' The unique ID of a blue/green deployment for which you want to skip the instance termination wait time. ',
        }),
      ]),
    ),
  },
  { ref: 'SkipWaitTimeForInstanceTerminationInput' },
)

export type SkipWaitTimeForInstanceTerminationInput = Static<
  typeof SkipWaitTimeForInstanceTerminationInputSchema
>

export const StopStatusSchema = Type.Union([Type.Literal('Pending'), Type.Literal('Succeeded')], {
  ref: 'StopStatus',
})

export type StopStatus = Static<typeof StopStatusSchema>

export const MessageSchema = Type.String({ ref: 'Message' })

export type Message = Static<typeof MessageSchema>

export const StopDeploymentOutputSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Intersect([
        StopStatusSchema,
        Type.Any({
          description:
            '<p>The status of the stop deployment operation:</p> <ul> <li> <p>Pending: The stop operation is pending.</p> </li> <li> <p>Succeeded: The stop operation was successful.</p> </li> </ul>',
        }),
      ]),
    ),
    statusMessage: Type.Optional(
      Type.Intersect([MessageSchema, Type.Any({ description: 'An accompanying status message.' })]),
    ),
  },
  {
    ref: 'StopDeploymentOutput',
    description: ' Represents the output of a <code>StopDeployment</code> operation. ',
  },
)

export type StopDeploymentOutput = Static<typeof StopDeploymentOutputSchema>

export const NullableBooleanSchema = Type.Boolean({ ref: 'NullableBoolean' })

export type NullableBoolean = Static<typeof NullableBooleanSchema>

export const StopDeploymentInputSchema = Type.Object(
  {
    deploymentId: Type.Intersect([
      DeploymentIdSchema,
      Type.Any({ description: ' The unique ID of a deployment. ' }),
    ]),
    autoRollbackEnabled: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description:
            ' Indicates, when a deployment is stopped, whether instances that have been updated should be rolled back to the previous version of the application revision. ',
        }),
      ]),
    ),
  },
  {
    ref: 'StopDeploymentInput',
    description: ' Represents the input of a <code>StopDeployment</code> operation. ',
  },
)

export type StopDeploymentInput = Static<typeof StopDeploymentInputSchema>

export const TagResourceOutputSchema = Type.Object({}, { ref: 'TagResourceOutput' })

export type TagResourceOutput = Static<typeof TagResourceOutputSchema>

export const TagResourceInputSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          ' The ARN of a resource, such as a CodeDeploy application or deployment group. ',
      }),
    ]),
    Tags: Type.Intersect([
      TagListSchema,
      Type.Any({
        description:
          ' A list of tags that <code>TagResource</code> associates with a resource. The resource is identified by the <code>ResourceArn</code> input parameter. ',
      }),
    ]),
  },
  { ref: 'TagResourceInput' },
)

export type TagResourceInput = Static<typeof TagResourceInputSchema>

export const UntagResourceOutputSchema = Type.Object({}, { ref: 'UntagResourceOutput' })

export type UntagResourceOutput = Static<typeof UntagResourceOutputSchema>

export const TagKeyListSchema = Type.Array(KeySchema, { ref: 'TagKeyList' })

export type TagKeyList = Static<typeof TagKeyListSchema>

export const UntagResourceInputSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          ' The Amazon Resource Name (ARN) that specifies from which resource to disassociate the tags with the keys in the <code>TagKeys</code> input parameter. ',
      }),
    ]),
    TagKeys: Type.Intersect([
      TagKeyListSchema,
      Type.Any({
        description:
          ' A list of keys of <code>Tag</code> objects. The <code>Tag</code> objects identified by the keys are disassociated from the resource specified by the <code>ResourceArn</code> input parameter. ',
      }),
    ]),
  },
  { ref: 'UntagResourceInput' },
)

export type UntagResourceInput = Static<typeof UntagResourceInputSchema>

export const UpdateApplicationInputSchema = Type.Object(
  {
    applicationName: Type.Optional(
      Type.Intersect([
        ApplicationNameSchema,
        Type.Any({ description: 'The current name of the application you want to change.' }),
      ]),
    ),
    newApplicationName: Type.Optional(
      Type.Intersect([
        ApplicationNameSchema,
        Type.Any({ description: 'The new name to give the application.' }),
      ]),
    ),
  },
  {
    ref: 'UpdateApplicationInput',
    description: 'Represents the input of an <code>UpdateApplication</code> operation.',
  },
)

export type UpdateApplicationInput = Static<typeof UpdateApplicationInputSchema>

export const UpdateDeploymentGroupOutputSchema = Type.Object(
  {
    hooksNotCleanedUp: Type.Optional(
      Type.Intersect([
        AutoScalingGroupListSchema,
        Type.Any({
          description:
            'If the output contains no data, and the corresponding deployment group contained at least one Auto Scaling group, CodeDeploy successfully removed all corresponding Auto Scaling lifecycle event hooks from the Amazon Web Services account. If the output contains data, CodeDeploy could not remove some Auto Scaling lifecycle event hooks from the Amazon Web Services account.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateDeploymentGroupOutput',
    description: 'Represents the output of an <code>UpdateDeploymentGroup</code> operation.',
  },
)

export type UpdateDeploymentGroupOutput = Static<typeof UpdateDeploymentGroupOutputSchema>

export const UpdateDeploymentGroupInputSchema = Type.Object(
  {
    applicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({
        description: 'The application name that corresponds to the deployment group to update.',
      }),
    ]),
    currentDeploymentGroupName: Type.Intersect([
      DeploymentGroupNameSchema,
      Type.Any({ description: 'The current name of the deployment group.' }),
    ]),
    newDeploymentGroupName: Type.Optional(
      Type.Intersect([
        DeploymentGroupNameSchema,
        Type.Any({
          description: 'The new name of the deployment group, if you want to change it.',
        }),
      ]),
    ),
    deploymentConfigName: Type.Optional(
      Type.Intersect([
        DeploymentConfigNameSchema,
        Type.Any({
          description:
            'The replacement deployment configuration name to use, if you want to change it.',
        }),
      ]),
    ),
    ec2TagFilters: Type.Optional(
      Type.Intersect([
        EC2TagFilterListSchema,
        Type.Any({
          description:
            'The replacement set of Amazon EC2 tags on which to filter, if you want to change them. To keep the existing tags, enter their names. To remove tags, do not enter any tag names.',
        }),
      ]),
    ),
    onPremisesInstanceTagFilters: Type.Optional(
      Type.Intersect([
        TagFilterListSchema,
        Type.Any({
          description:
            'The replacement set of on-premises instance tags on which to filter, if you want to change them. To keep the existing tags, enter their names. To remove tags, do not enter any tag names.',
        }),
      ]),
    ),
    autoScalingGroups: Type.Optional(
      Type.Intersect([
        AutoScalingGroupNameListSchema,
        Type.Any({
          description:
            '<p>The replacement list of Auto Scaling groups to be included in the deployment group, if you want to change them.</p> <ul> <li> <p>To keep the Auto Scaling groups, enter their names or do not specify this parameter. </p> </li> <li> <p>To remove Auto Scaling groups, specify a non-null empty list of Auto Scaling group names to detach all CodeDeploy-managed Auto Scaling lifecycle hooks. For examples, see <a href="https://docs.aws.amazon.com/https:/docs.aws.amazon.com/codedeploy/latest/userguide/troubleshooting-auto-scaling.html#troubleshooting-auto-scaling-heartbeat">Amazon EC2 instances in an Amazon EC2 Auto Scaling group fail to launch and receive the error "Heartbeat Timeout"</a> in the <i>CodeDeploy User Guide</i>.</p> </li> </ul>',
        }),
      ]),
    ),
    serviceRoleArn: Type.Optional(
      Type.Intersect([
        RoleSchema,
        Type.Any({
          description: 'A replacement ARN for the service role, if you want to change it.',
        }),
      ]),
    ),
    triggerConfigurations: Type.Optional(
      Type.Intersect([
        TriggerConfigListSchema,
        Type.Any({
          description:
            'Information about triggers to change when the deployment group is updated. For examples, see <a href="https://docs.aws.amazon.com/codedeploy/latest/userguide/how-to-notify-edit.html">Edit a Trigger in a CodeDeploy Deployment Group</a> in the <i>CodeDeploy User Guide</i>.',
        }),
      ]),
    ),
    alarmConfiguration: Type.Optional(
      Type.Intersect([
        AlarmConfigurationSchema,
        Type.Any({
          description:
            'Information to add or change about Amazon CloudWatch alarms when the deployment group is updated.',
        }),
      ]),
    ),
    autoRollbackConfiguration: Type.Optional(
      Type.Intersect([
        AutoRollbackConfigurationSchema,
        Type.Any({
          description:
            'Information for an automatic rollback configuration that is added or changed when a deployment group is updated.',
        }),
      ]),
    ),
    outdatedInstancesStrategy: Type.Optional(
      Type.Intersect([
        OutdatedInstancesStrategySchema,
        Type.Any({
          description:
            "<p>Indicates what happens when new Amazon EC2 instances are launched mid-deployment and do not receive the deployed application revision.</p> <p>If this option is set to <code>UPDATE</code> or is unspecified, CodeDeploy initiates one or more 'auto-update outdated instances' deployments to apply the deployed application revision to the new Amazon EC2 instances.</p> <p>If this option is set to <code>IGNORE</code>, CodeDeploy does not initiate a deployment to update the new Amazon EC2 instances. This may result in instances having different revisions.</p>",
        }),
      ]),
    ),
    deploymentStyle: Type.Optional(
      Type.Intersect([
        DeploymentStyleSchema,
        Type.Any({
          description:
            'Information about the type of deployment, either in-place or blue/green, you want to run and whether to route deployment traffic behind a load balancer.',
        }),
      ]),
    ),
    blueGreenDeploymentConfiguration: Type.Optional(
      Type.Intersect([
        BlueGreenDeploymentConfigurationSchema,
        Type.Any({
          description: 'Information about blue/green deployment options for a deployment group.',
        }),
      ]),
    ),
    loadBalancerInfo: Type.Optional(
      Type.Intersect([
        LoadBalancerInfoSchema,
        Type.Any({ description: 'Information about the load balancer used in a deployment.' }),
      ]),
    ),
    ec2TagSet: Type.Optional(
      Type.Intersect([
        EC2TagSetSchema,
        Type.Any({
          description:
            'Information about groups of tags applied to on-premises instances. The deployment group includes only Amazon EC2 instances identified by all the tag groups.',
        }),
      ]),
    ),
    ecsServices: Type.Optional(
      Type.Intersect([
        ECSServiceListSchema,
        Type.Any({
          description:
            ' The target Amazon ECS services in the deployment group. This applies only to deployment groups that use the Amazon ECS compute platform. A target Amazon ECS service is specified as an Amazon ECS cluster and service name pair using the format <code>&lt;clustername&gt;:&lt;servicename&gt;</code>. ',
        }),
      ]),
    ),
    onPremisesTagSet: Type.Optional(
      Type.Intersect([
        OnPremisesTagSetSchema,
        Type.Any({
          description:
            'Information about an on-premises instance tag set. The deployment group includes only on-premises instances identified by all the tag groups.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateDeploymentGroupInput',
    description: 'Represents the input of an <code>UpdateDeploymentGroup</code> operation.',
  },
)

export type UpdateDeploymentGroupInput = Static<typeof UpdateDeploymentGroupInputSchema>

export const TargetFilterNameSchema = Type.Union(
  [Type.Literal('TargetStatus'), Type.Literal('ServerInstanceLabel')],
  { ref: 'TargetFilterName' },
)

export type TargetFilterName = Static<typeof TargetFilterNameSchema>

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
