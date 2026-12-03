import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const KeySchema = v.pipe(v.string(), v.metadata({ ref: 'Key' }))

export type Key = v.InferOutput<typeof KeySchema>

export const ValueSchema = v.pipe(v.string(), v.metadata({ ref: 'Value' }))

export type Value = v.InferOutput<typeof ValueSchema>

export const TagSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Key: v.intersect([KeySchema, v.pipe(v.any(), v.description("The tag's key."))]),
        Value: v.intersect([ValueSchema, v.pipe(v.any(), v.description("The tag's value."))]),
      }),
    ),
    v.description('Information about a tag.'),
  ),
  v.metadata({ ref: 'Tag' }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.pipe(v.array(TagSchema), v.metadata({ ref: 'TagList' }))

export type TagList = v.InferOutput<typeof TagListSchema>

export const InstanceNameSchema = v.pipe(v.string(), v.metadata({ ref: 'InstanceName' }))

export type InstanceName = v.InferOutput<typeof InstanceNameSchema>

export const InstanceNameListSchema = v.pipe(
  v.array(InstanceNameSchema),
  v.metadata({ ref: 'InstanceNameList' }),
)

export type InstanceNameList = v.InferOutput<typeof InstanceNameListSchema>

export const AddTagsToOnPremisesInstancesInputSchema = v.pipe(
  v.pipe(
    v.object({
      tags: v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The tag key-value pairs to add to the on-premises instances.</p> <p>Keys and values are both required. Keys cannot be null or empty strings. Value-only tags are not allowed.</p>',
          ),
        ),
      ]),
      instanceNames: v.intersect([
        InstanceNameListSchema,
        v.pipe(
          v.any(),
          v.description('The names of the on-premises instances to which to add tags.'),
        ),
      ]),
    }),
    v.description('Represents the input of, and adds tags to, an on-premises instance operation.'),
  ),
  v.metadata({ ref: 'AddTagsToOnPremisesInstancesInput' }),
)

export type AddTagsToOnPremisesInstancesInput = v.InferOutput<
  typeof AddTagsToOnPremisesInstancesInputSchema
>

export const InstanceNameRequiredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InstanceNameRequiredException' }),
)

export type InstanceNameRequiredException = v.InferOutput<
  typeof InstanceNameRequiredExceptionSchema
>

export const InvalidInstanceNameExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidInstanceNameException' }),
)

export type InvalidInstanceNameException = v.InferOutput<typeof InvalidInstanceNameExceptionSchema>

export const TagRequiredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TagRequiredException' }),
)

export type TagRequiredException = v.InferOutput<typeof TagRequiredExceptionSchema>

export const InvalidTagExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'InvalidTagException' }))

export type InvalidTagException = v.InferOutput<typeof InvalidTagExceptionSchema>

export const TagLimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TagLimitExceededException' }),
)

export type TagLimitExceededException = v.InferOutput<typeof TagLimitExceededExceptionSchema>

export const InstanceLimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InstanceLimitExceededException' }),
)

export type InstanceLimitExceededException = v.InferOutput<
  typeof InstanceLimitExceededExceptionSchema
>

export const InstanceNotRegisteredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InstanceNotRegisteredException' }),
)

export type InstanceNotRegisteredException = v.InferOutput<
  typeof InstanceNotRegisteredExceptionSchema
>

export const ApplicationNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'ApplicationName' }),
)

export type ApplicationName = v.InferOutput<typeof ApplicationNameSchema>

export const ErrorMessageSchema = v.pipe(v.string(), v.metadata({ ref: 'ErrorMessage' }))

export type ErrorMessage = v.InferOutput<typeof ErrorMessageSchema>

export const RevisionLocationTypeSchema = v.pipe(
  v.picklist(['S3', 'GitHub', 'String', 'AppSpecContent']),
  v.metadata({ ref: 'RevisionLocationType' }),
)

export type RevisionLocationType = v.InferOutput<typeof RevisionLocationTypeSchema>

export const S3BucketSchema = v.pipe(v.string(), v.metadata({ ref: 'S3Bucket' }))

export type S3Bucket = v.InferOutput<typeof S3BucketSchema>

export const S3KeySchema = v.pipe(v.string(), v.metadata({ ref: 'S3Key' }))

export type S3Key = v.InferOutput<typeof S3KeySchema>

export const BundleTypeSchema = v.pipe(
  v.picklist(['tar', 'tgz', 'zip', 'YAML', 'JSON']),
  v.metadata({ ref: 'BundleType' }),
)

export type BundleType = v.InferOutput<typeof BundleTypeSchema>

export const VersionIdSchema = v.pipe(v.string(), v.metadata({ ref: 'VersionId' }))

export type VersionId = v.InferOutput<typeof VersionIdSchema>

export const ETagSchema = v.pipe(v.string(), v.metadata({ ref: 'ETag' }))

export type ETag = v.InferOutput<typeof ETagSchema>

export const S3LocationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bucket: v.intersect([
          S3BucketSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the Amazon S3 bucket where the application revision is stored.',
            ),
          ),
        ]),
        key: v.intersect([
          S3KeySchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the Amazon S3 object that represents the bundled artifacts for the application revision.',
            ),
          ),
        ]),
        bundleType: v.intersect([
          BundleTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The file type of the application revision. Must be one of the following:</p> <ul> <li> <p> <code>tar</code>: A tar archive file.</p> </li> <li> <p> <code>tgz</code>: A compressed tar archive file.</p> </li> <li> <p> <code>zip</code>: A zip archive file.</p> </li> </ul>',
            ),
          ),
        ]),
        version: v.intersect([
          VersionIdSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A specific version of the Amazon S3 object that represents the bundled artifacts for the application revision.</p> <p>If the version is not specified, the system uses the most recent version by default.</p>',
            ),
          ),
        ]),
        eTag: v.intersect([
          ETagSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The ETag of the Amazon S3 object that represents the bundled artifacts for the application revision.</p> <p>If the ETag is not specified as an input parameter, ETag validation of the object is skipped.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description('Information about the location of application artifacts stored in Amazon S3.'),
  ),
  v.metadata({ ref: 'S3Location' }),
)

export type S3Location = v.InferOutput<typeof S3LocationSchema>

export const RepositorySchema = v.pipe(v.string(), v.metadata({ ref: 'Repository' }))

export type Repository = v.InferOutput<typeof RepositorySchema>

export const CommitIdSchema = v.pipe(v.string(), v.metadata({ ref: 'CommitId' }))

export type CommitId = v.InferOutput<typeof CommitIdSchema>

export const GitHubLocationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        repository: v.intersect([
          RepositorySchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The GitHub account and repository pair that stores a reference to the commit that represents the bundled artifacts for the application revision. </p> <p>Specified as account/repository.</p>',
            ),
          ),
        ]),
        commitId: v.intersect([
          CommitIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The SHA1 commit ID of the GitHub commit that represents the bundled artifacts for the application revision.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Information about the location of application artifacts stored in GitHub.'),
  ),
  v.metadata({ ref: 'GitHubLocation' }),
)

export type GitHubLocation = v.InferOutput<typeof GitHubLocationSchema>

export const RawStringContentSchema = v.pipe(v.string(), v.metadata({ ref: 'RawStringContent' }))

export type RawStringContent = v.InferOutput<typeof RawStringContentSchema>

export const RawStringSha256Schema = v.pipe(v.string(), v.metadata({ ref: 'RawStringSha256' }))

export type RawStringSha256 = v.InferOutput<typeof RawStringSha256Schema>

export const RawStringSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        content: v.intersect([
          RawStringContentSchema,
          v.pipe(
            v.any(),
            v.description(
              'The YAML-formatted or JSON-formatted revision string. It includes information about which Lambda function to update and optional Lambda functions that validate deployment lifecycle events.',
            ),
          ),
        ]),
        sha256: v.intersect([
          RawStringSha256Schema,
          v.pipe(v.any(), v.description('The SHA256 hash value of the revision content.')),
        ]),
      }),
    ),
    v.description(
      'A revision for an Lambda deployment that is a YAML-formatted or JSON-formatted string. For Lambda deployments, the revision is the same as the AppSpec file.RawString and String revision type are deprecated, use AppSpecContent type instead.',
    ),
    v.metadata({ deprecated: true }),
  ),
  v.metadata({ ref: 'RawString' }),
)

export type RawString = v.InferOutput<typeof RawStringSchema>

export const AppSpecContentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        content: v.intersect([
          RawStringContentSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p> The YAML-formatted or JSON-formatted revision string. </p> <p> For an Lambda deployment, the content includes a Lambda function name, the alias for its original version, and the alias for its replacement version. The deployment shifts traffic from the original version of the Lambda function to the replacement version. </p> <p> For an Amazon ECS deployment, the content includes the task name, information about the load balancer that serves traffic to the container, and more. </p> <p> For both types of deployments, the content can specify Lambda functions that run at specified hooks, such as <code>BeforeInstall</code>, during a deployment. </p>',
            ),
          ),
        ]),
        sha256: v.intersect([
          RawStringSha256Schema,
          v.pipe(v.any(), v.description(' The SHA256 hash value of the revision content. ')),
        ]),
      }),
    ),
    v.description(
      ' A revision for an Lambda or Amazon ECS deployment that is a YAML-formatted or JSON-formatted string. For Lambda and Amazon ECS deployments, the revision is the same as the AppSpec file. This method replaces the deprecated <code>RawString</code> data type. ',
    ),
  ),
  v.metadata({ ref: 'AppSpecContent' }),
)

export type AppSpecContent = v.InferOutput<typeof AppSpecContentSchema>

export const RevisionLocationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        revisionType: v.intersect([
          RevisionLocationTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The type of application revision:</p> <ul> <li> <p>S3: An application revision stored in Amazon S3.</p> </li> <li> <p>GitHub: An application revision stored in GitHub (EC2/On-premises deployments only).</p> </li> <li> <p>String: A YAML-formatted or JSON-formatted string (Lambda deployments only).</p> </li> <li> <p>AppSpecContent: An <code>AppSpecContent</code> object that contains the contents of an AppSpec file for an Lambda or Amazon ECS deployment. The content is formatted as JSON or YAML stored as a RawString.</p> </li> </ul>',
            ),
          ),
        ]),
        s3Location: v.intersect([
          S3LocationSchema,
          v.pipe(
            v.any(),
            v.description('Information about the location of a revision stored in Amazon S3. '),
          ),
        ]),
        gitHubLocation: v.intersect([
          GitHubLocationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about the location of application artifacts stored in GitHub.',
            ),
          ),
        ]),
        string: v.intersect([
          RawStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about the location of an Lambda deployment revision stored as a RawString.',
            ),
          ),
        ]),
        appSpecContent: v.intersect([
          AppSpecContentSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The content of an AppSpec file for an Lambda or Amazon ECS deployment. The content is formatted as JSON or YAML and stored as a RawString. ',
            ),
          ),
        ]),
      }),
    ),
    v.description('Information about the location of an application revision.'),
  ),
  v.metadata({ ref: 'RevisionLocation' }),
)

export type RevisionLocation = v.InferOutput<typeof RevisionLocationSchema>

export const DescriptionSchema = v.pipe(v.string(), v.metadata({ ref: 'Description' }))

export type Description = v.InferOutput<typeof DescriptionSchema>

export const DeploymentGroupNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'DeploymentGroupName' }),
)

export type DeploymentGroupName = v.InferOutput<typeof DeploymentGroupNameSchema>

export const DeploymentGroupsListSchema = v.pipe(
  v.array(DeploymentGroupNameSchema),
  v.metadata({ ref: 'DeploymentGroupsList' }),
)

export type DeploymentGroupsList = v.InferOutput<typeof DeploymentGroupsListSchema>

export const TimestampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'Timestamp' }),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const GenericRevisionInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.intersect([
          DescriptionSchema,
          v.pipe(v.any(), v.description('A comment about the revision.')),
        ]),
        deploymentGroups: v.intersect([
          DeploymentGroupsListSchema,
          v.pipe(
            v.any(),
            v.description('The deployment groups for which this is the current target revision.'),
          ),
        ]),
        firstUsedTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('When the revision was first used by CodeDeploy.')),
        ]),
        lastUsedTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('When the revision was last used by CodeDeploy.')),
        ]),
        registerTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('When the revision was registered with CodeDeploy.')),
        ]),
      }),
    ),
    v.description('Information about an application revision.'),
  ),
  v.metadata({ ref: 'GenericRevisionInfo' }),
)

export type GenericRevisionInfo = v.InferOutput<typeof GenericRevisionInfoSchema>

export const RevisionInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        revisionLocation: v.intersect([
          RevisionLocationSchema,
          v.pipe(
            v.any(),
            v.description('Information about the location and type of an application revision.'),
          ),
        ]),
        genericRevisionInfo: v.intersect([
          GenericRevisionInfoSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about an application revision, including usage details and associated deployment groups.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Information about an application revision.'),
  ),
  v.metadata({ ref: 'RevisionInfo' }),
)

export type RevisionInfo = v.InferOutput<typeof RevisionInfoSchema>

export const RevisionInfoListSchema = v.pipe(
  v.array(RevisionInfoSchema),
  v.metadata({ ref: 'RevisionInfoList' }),
)

export type RevisionInfoList = v.InferOutput<typeof RevisionInfoListSchema>

export const BatchGetApplicationRevisionsOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        applicationName: v.intersect([
          ApplicationNameSchema,
          v.pipe(
            v.any(),
            v.description('The name of the application that corresponds to the revisions.'),
          ),
        ]),
        errorMessage: v.intersect([
          ErrorMessageSchema,
          v.pipe(
            v.any(),
            v.description('Information about errors that might have occurred during the API call.'),
          ),
        ]),
        revisions: v.intersect([
          RevisionInfoListSchema,
          v.pipe(
            v.any(),
            v.description(
              'Additional information about the revisions, including the type and location.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Represents the output of a <code>BatchGetApplicationRevisions</code> operation.',
    ),
  ),
  v.metadata({ ref: 'BatchGetApplicationRevisionsOutput' }),
)

export type BatchGetApplicationRevisionsOutput = v.InferOutput<
  typeof BatchGetApplicationRevisionsOutputSchema
>

export const RevisionLocationListSchema = v.pipe(
  v.array(RevisionLocationSchema),
  v.metadata({ ref: 'RevisionLocationList' }),
)

export type RevisionLocationList = v.InferOutput<typeof RevisionLocationListSchema>

export const BatchGetApplicationRevisionsInputSchema = v.pipe(
  v.pipe(
    v.object({
      applicationName: v.intersect([
        ApplicationNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of an CodeDeploy application about which to get revision information.',
          ),
        ),
      ]),
      revisions: v.intersect([
        RevisionLocationListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of <code>RevisionLocation</code> objects that specify information to get about the application revisions, including type and location. The maximum number of <code>RevisionLocation</code> objects you can specify is 25.',
          ),
        ),
      ]),
    }),
    v.description('Represents the input of a <code>BatchGetApplicationRevisions</code> operation.'),
  ),
  v.metadata({ ref: 'BatchGetApplicationRevisionsInput' }),
)

export type BatchGetApplicationRevisionsInput = v.InferOutput<
  typeof BatchGetApplicationRevisionsInputSchema
>

export const ApplicationDoesNotExistExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ApplicationDoesNotExistException' }),
)

export type ApplicationDoesNotExistException = v.InferOutput<
  typeof ApplicationDoesNotExistExceptionSchema
>

export const ApplicationNameRequiredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ApplicationNameRequiredException' }),
)

export type ApplicationNameRequiredException = v.InferOutput<
  typeof ApplicationNameRequiredExceptionSchema
>

export const InvalidApplicationNameExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidApplicationNameException' }),
)

export type InvalidApplicationNameException = v.InferOutput<
  typeof InvalidApplicationNameExceptionSchema
>

export const RevisionRequiredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'RevisionRequiredException' }),
)

export type RevisionRequiredException = v.InferOutput<typeof RevisionRequiredExceptionSchema>

export const InvalidRevisionExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidRevisionException' }),
)

export type InvalidRevisionException = v.InferOutput<typeof InvalidRevisionExceptionSchema>

export const BatchLimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'BatchLimitExceededException' }),
)

export type BatchLimitExceededException = v.InferOutput<typeof BatchLimitExceededExceptionSchema>

export const ApplicationIdSchema = v.pipe(v.string(), v.metadata({ ref: 'ApplicationId' }))

export type ApplicationId = v.InferOutput<typeof ApplicationIdSchema>

export const BooleanSchema = v.pipe(v.boolean(), v.metadata({ ref: 'Boolean' }))

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const GitHubAccountTokenNameSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'GitHubAccountTokenName' }),
)

export type GitHubAccountTokenName = v.InferOutput<typeof GitHubAccountTokenNameSchema>

export const ComputePlatformSchema = v.pipe(
  v.picklist(['Server', 'Lambda', 'ECS']),
  v.metadata({ ref: 'ComputePlatform' }),
)

export type ComputePlatform = v.InferOutput<typeof ComputePlatformSchema>

export const ApplicationInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        applicationId: v.intersect([
          ApplicationIdSchema,
          v.pipe(v.any(), v.description('The application ID.')),
        ]),
        applicationName: v.intersect([
          ApplicationNameSchema,
          v.pipe(v.any(), v.description('The application name.')),
        ]),
        createTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The time at which the application was created.')),
        ]),
        linkedToGitHub: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'True if the user has authenticated with GitHub for the specified application. Otherwise, false.',
            ),
          ),
        ]),
        gitHubAccountName: v.intersect([
          GitHubAccountTokenNameSchema,
          v.pipe(v.any(), v.description('The name for a connection to a GitHub account.')),
        ]),
        computePlatform: v.intersect([
          ComputePlatformSchema,
          v.pipe(
            v.any(),
            v.description(
              'The destination platform type for deployment of the application (<code>Lambda</code> or <code>Server</code>).',
            ),
          ),
        ]),
      }),
    ),
    v.description('Information about an application.'),
  ),
  v.metadata({ ref: 'ApplicationInfo' }),
)

export type ApplicationInfo = v.InferOutput<typeof ApplicationInfoSchema>

export const ApplicationsInfoListSchema = v.pipe(
  v.array(ApplicationInfoSchema),
  v.metadata({ ref: 'ApplicationsInfoList' }),
)

export type ApplicationsInfoList = v.InferOutput<typeof ApplicationsInfoListSchema>

export const BatchGetApplicationsOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        applicationsInfo: v.intersect([
          ApplicationsInfoListSchema,
          v.pipe(v.any(), v.description('Information about the applications.')),
        ]),
      }),
    ),
    v.description('Represents the output of a <code>BatchGetApplications</code> operation.'),
  ),
  v.metadata({ ref: 'BatchGetApplicationsOutput' }),
)

export type BatchGetApplicationsOutput = v.InferOutput<typeof BatchGetApplicationsOutputSchema>

export const ApplicationsListSchema = v.pipe(
  v.array(ApplicationNameSchema),
  v.metadata({ ref: 'ApplicationsList' }),
)

export type ApplicationsList = v.InferOutput<typeof ApplicationsListSchema>

export const BatchGetApplicationsInputSchema = v.pipe(
  v.pipe(
    v.object({
      applicationNames: v.intersect([
        ApplicationsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of application names separated by spaces. The maximum number of application names you can specify is 100.',
          ),
        ),
      ]),
    }),
    v.description('Represents the input of a <code>BatchGetApplications</code> operation.'),
  ),
  v.metadata({ ref: 'BatchGetApplicationsInput' }),
)

export type BatchGetApplicationsInput = v.InferOutput<typeof BatchGetApplicationsInputSchema>

export const DeploymentGroupIdSchema = v.pipe(v.string(), v.metadata({ ref: 'DeploymentGroupId' }))

export type DeploymentGroupId = v.InferOutput<typeof DeploymentGroupIdSchema>

export const DeploymentConfigNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'DeploymentConfigName' }),
)

export type DeploymentConfigName = v.InferOutput<typeof DeploymentConfigNameSchema>

export const EC2TagFilterTypeSchema = v.pipe(
  v.picklist(['KEY_ONLY', 'VALUE_ONLY', 'KEY_AND_VALUE']),
  v.metadata({ ref: 'EC2TagFilterType' }),
)

export type EC2TagFilterType = v.InferOutput<typeof EC2TagFilterTypeSchema>

export const EC2TagFilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Key: v.intersect([KeySchema, v.pipe(v.any(), v.description('The tag filter key.'))]),
        Value: v.intersect([ValueSchema, v.pipe(v.any(), v.description('The tag filter value.'))]),
        Type: v.intersect([
          EC2TagFilterTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The tag filter type:</p> <ul> <li> <p> <code>KEY_ONLY</code>: Key only.</p> </li> <li> <p> <code>VALUE_ONLY</code>: Value only.</p> </li> <li> <p> <code>KEY_AND_VALUE</code>: Key and value.</p> </li> </ul>',
            ),
          ),
        ]),
      }),
    ),
    v.description('Information about an EC2 tag filter.'),
  ),
  v.metadata({ ref: 'EC2TagFilter' }),
)

export type EC2TagFilter = v.InferOutput<typeof EC2TagFilterSchema>

export const EC2TagFilterListSchema = v.pipe(
  v.array(EC2TagFilterSchema),
  v.metadata({ ref: 'EC2TagFilterList' }),
)

export type EC2TagFilterList = v.InferOutput<typeof EC2TagFilterListSchema>

export const TagFilterTypeSchema = v.pipe(
  v.picklist(['KEY_ONLY', 'VALUE_ONLY', 'KEY_AND_VALUE']),
  v.metadata({ ref: 'TagFilterType' }),
)

export type TagFilterType = v.InferOutput<typeof TagFilterTypeSchema>

export const TagFilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Key: v.intersect([
          KeySchema,
          v.pipe(v.any(), v.description('The on-premises instance tag filter key.')),
        ]),
        Value: v.intersect([
          ValueSchema,
          v.pipe(v.any(), v.description('The on-premises instance tag filter value.')),
        ]),
        Type: v.intersect([
          TagFilterTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The on-premises instance tag filter type:</p> <ul> <li> <p>KEY_ONLY: Key only.</p> </li> <li> <p>VALUE_ONLY: Value only.</p> </li> <li> <p>KEY_AND_VALUE: Key and value.</p> </li> </ul>',
            ),
          ),
        ]),
      }),
    ),
    v.description('Information about an on-premises instance tag filter.'),
  ),
  v.metadata({ ref: 'TagFilter' }),
)

export type TagFilter = v.InferOutput<typeof TagFilterSchema>

export const TagFilterListSchema = v.pipe(
  v.array(TagFilterSchema),
  v.metadata({ ref: 'TagFilterList' }),
)

export type TagFilterList = v.InferOutput<typeof TagFilterListSchema>

export const AutoScalingGroupNameSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'AutoScalingGroupName' }),
)

export type AutoScalingGroupName = v.InferOutput<typeof AutoScalingGroupNameSchema>

export const AutoScalingGroupHookSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'AutoScalingGroupHook' }),
)

export type AutoScalingGroupHook = v.InferOutput<typeof AutoScalingGroupHookSchema>

export const AutoScalingGroupSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          AutoScalingGroupNameSchema,
          v.pipe(v.any(), v.description('The Auto Scaling group name.')),
        ]),
        hook: v.intersect([
          AutoScalingGroupHookSchema,
          v.pipe(v.any(), v.description('An Auto Scaling lifecycle event hook name.')),
        ]),
      }),
    ),
    v.description('Information about an Auto Scaling group.'),
  ),
  v.metadata({ ref: 'AutoScalingGroup' }),
)

export type AutoScalingGroup = v.InferOutput<typeof AutoScalingGroupSchema>

export const AutoScalingGroupListSchema = v.pipe(
  v.array(AutoScalingGroupSchema),
  v.metadata({ ref: 'AutoScalingGroupList' }),
)

export type AutoScalingGroupList = v.InferOutput<typeof AutoScalingGroupListSchema>

export const RoleSchema = v.pipe(v.string(), v.metadata({ ref: 'Role' }))

export type Role = v.InferOutput<typeof RoleSchema>

export const TriggerNameSchema = v.pipe(v.string(), v.metadata({ ref: 'TriggerName' }))

export type TriggerName = v.InferOutput<typeof TriggerNameSchema>

export const TriggerTargetArnSchema = v.pipe(v.string(), v.metadata({ ref: 'TriggerTargetArn' }))

export type TriggerTargetArn = v.InferOutput<typeof TriggerTargetArnSchema>

export const TriggerEventTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'TriggerEventType' }),
)

export type TriggerEventType = v.InferOutput<typeof TriggerEventTypeSchema>

export const TriggerEventTypeListSchema = v.pipe(
  v.array(TriggerEventTypeSchema),
  v.metadata({ ref: 'TriggerEventTypeList' }),
)

export type TriggerEventTypeList = v.InferOutput<typeof TriggerEventTypeListSchema>

export const TriggerConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        triggerName: v.intersect([
          TriggerNameSchema,
          v.pipe(v.any(), v.description('The name of the notification trigger.')),
        ]),
        triggerTargetArn: v.intersect([
          TriggerTargetArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the Amazon Simple Notification Service topic through which notifications about deployment or instance events are sent.',
            ),
          ),
        ]),
        triggerEvents: v.intersect([
          TriggerEventTypeListSchema,
          v.pipe(
            v.any(),
            v.description('The event type or types for which notifications are triggered.'),
          ),
        ]),
      }),
    ),
    v.description('Information about notification triggers for the deployment group.'),
  ),
  v.metadata({ ref: 'TriggerConfig' }),
)

export type TriggerConfig = v.InferOutput<typeof TriggerConfigSchema>

export const TriggerConfigListSchema = v.pipe(
  v.array(TriggerConfigSchema),
  v.metadata({ ref: 'TriggerConfigList' }),
)

export type TriggerConfigList = v.InferOutput<typeof TriggerConfigListSchema>

export const AlarmNameSchema = v.pipe(v.string(), v.metadata({ ref: 'AlarmName' }))

export type AlarmName = v.InferOutput<typeof AlarmNameSchema>

export const AlarmSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          AlarmNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the alarm. Maximum length is 255 characters. Each alarm name can be used only once in a list of alarms.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Information about an alarm.'),
  ),
  v.metadata({ ref: 'Alarm' }),
)

export type Alarm = v.InferOutput<typeof AlarmSchema>

export const AlarmListSchema = v.pipe(v.array(AlarmSchema), v.metadata({ ref: 'AlarmList' }))

export type AlarmList = v.InferOutput<typeof AlarmListSchema>

export const AlarmConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        enabled: v.intersect([
          BooleanSchema,
          v.pipe(v.any(), v.description('Indicates whether the alarm configuration is enabled.')),
        ]),
        ignorePollAlarmFailure: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>Indicates whether a deployment should continue if information about the current state of alarms cannot be retrieved from Amazon CloudWatch. The default value is false.</p> <ul> <li> <p> <code>true</code>: The deployment proceeds even if alarm status information can't be retrieved from Amazon CloudWatch.</p> </li> <li> <p> <code>false</code>: The deployment stops if alarm status information can't be retrieved from Amazon CloudWatch.</p> </li> </ul>",
            ),
          ),
        ]),
        alarms: v.intersect([
          AlarmListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of alarms configured for the deployment or deployment group. A maximum of 10 alarms can be added.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Information about alarms associated with a deployment or deployment group.'),
  ),
  v.metadata({ ref: 'AlarmConfiguration' }),
)

export type AlarmConfiguration = v.InferOutput<typeof AlarmConfigurationSchema>

export const AutoRollbackEventSchema = v.pipe(
  v.picklist(['DEPLOYMENT_FAILURE', 'DEPLOYMENT_STOP_ON_ALARM', 'DEPLOYMENT_STOP_ON_REQUEST']),
  v.metadata({ ref: 'AutoRollbackEvent' }),
)

export type AutoRollbackEvent = v.InferOutput<typeof AutoRollbackEventSchema>

export const AutoRollbackEventsListSchema = v.pipe(
  v.array(AutoRollbackEventSchema),
  v.metadata({ ref: 'AutoRollbackEventsList' }),
)

export type AutoRollbackEventsList = v.InferOutput<typeof AutoRollbackEventsListSchema>

export const AutoRollbackConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        enabled: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether a defined automatic rollback configuration is currently enabled.',
            ),
          ),
        ]),
        events: v.intersect([
          AutoRollbackEventsListSchema,
          v.pipe(v.any(), v.description('The event type or types that trigger a rollback.')),
        ]),
      }),
    ),
    v.description(
      'Information about a configuration for automatically rolling back to a previous version of an application revision when a deployment is not completed successfully.',
    ),
  ),
  v.metadata({ ref: 'AutoRollbackConfiguration' }),
)

export type AutoRollbackConfiguration = v.InferOutput<typeof AutoRollbackConfigurationSchema>

export const DeploymentTypeSchema = v.pipe(
  v.picklist(['IN_PLACE', 'BLUE_GREEN']),
  v.metadata({ ref: 'DeploymentType' }),
)

export type DeploymentType = v.InferOutput<typeof DeploymentTypeSchema>

export const DeploymentOptionSchema = v.pipe(
  v.picklist(['WITH_TRAFFIC_CONTROL', 'WITHOUT_TRAFFIC_CONTROL']),
  v.metadata({ ref: 'DeploymentOption' }),
)

export type DeploymentOption = v.InferOutput<typeof DeploymentOptionSchema>

export const DeploymentStyleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        deploymentType: v.intersect([
          DeploymentTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether to run an in-place deployment or a blue/green deployment.',
            ),
          ),
        ]),
        deploymentOption: v.intersect([
          DeploymentOptionSchema,
          v.pipe(
            v.any(),
            v.description('Indicates whether to route deployment traffic behind a load balancer.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Information about the type of deployment, either in-place or blue/green, you want to run and whether to route deployment traffic behind a load balancer.',
    ),
  ),
  v.metadata({ ref: 'DeploymentStyle' }),
)

export type DeploymentStyle = v.InferOutput<typeof DeploymentStyleSchema>

export const OutdatedInstancesStrategySchema = v.pipe(
  v.picklist(['UPDATE', 'IGNORE']),
  v.metadata({ ref: 'OutdatedInstancesStrategy' }),
)

export type OutdatedInstancesStrategy = v.InferOutput<typeof OutdatedInstancesStrategySchema>

export const InstanceActionSchema = v.pipe(
  v.picklist(['TERMINATE', 'KEEP_ALIVE']),
  v.metadata({ ref: 'InstanceAction' }),
)

export type InstanceAction = v.InferOutput<typeof InstanceActionSchema>

export const DurationSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'Duration' }),
)

export type Duration = v.InferOutput<typeof DurationSchema>

export const BlueInstanceTerminationOptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        action: v.intersect([
          InstanceActionSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The action to take on instances in the original environment after a successful blue/green deployment.</p> <ul> <li> <p> <code>TERMINATE</code>: Instances are terminated after a specified wait time.</p> </li> <li> <p> <code>KEEP_ALIVE</code>: Instances are left running after they are deregistered from the load balancer and removed from the deployment group.</p> </li> </ul>',
            ),
          ),
        ]),
        terminationWaitTimeInMinutes: v.intersect([
          DurationSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>For an Amazon EC2 deployment, the number of minutes to wait after a successful blue/green deployment before terminating instances from the original environment.</p> <p> For an Amazon ECS deployment, the number of minutes before deleting the original (blue) task set. During an Amazon ECS deployment, CodeDeploy shifts traffic from the original (blue) task set to a replacement (green) task set. </p> <p> The maximum setting is 2880 minutes (2 days). </p>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Information about whether instances in the original environment are terminated when a blue/green deployment is successful. <code>BlueInstanceTerminationOption</code> does not apply to Lambda deployments. ',
    ),
  ),
  v.metadata({ ref: 'BlueInstanceTerminationOption' }),
)

export type BlueInstanceTerminationOption = v.InferOutput<
  typeof BlueInstanceTerminationOptionSchema
>

export const DeploymentReadyActionSchema = v.pipe(
  v.picklist(['CONTINUE_DEPLOYMENT', 'STOP_DEPLOYMENT']),
  v.metadata({ ref: 'DeploymentReadyAction' }),
)

export type DeploymentReadyAction = v.InferOutput<typeof DeploymentReadyActionSchema>

export const DeploymentReadyOptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        actionOnTimeout: v.intersect([
          DeploymentReadyActionSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Information about when to reroute traffic from an original environment to a replacement environment in a blue/green deployment.</p> <ul> <li> <p>CONTINUE_DEPLOYMENT: Register new instances with the load balancer immediately after the new application revision is installed on the instances in the replacement environment.</p> </li> <li> <p>STOP_DEPLOYMENT: Do not register new instances with a load balancer unless traffic rerouting is started using <a>ContinueDeployment</a>. If traffic rerouting is not started before the end of the specified wait period, the deployment status is changed to Stopped.</p> </li> </ul>',
            ),
          ),
        ]),
        waitTimeInMinutes: v.intersect([
          DurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of minutes to wait before the status of a blue/green deployment is changed to Stopped if rerouting is not started manually. Applies only to the <code>STOP_DEPLOYMENT</code> option for <code>actionOnTimeout</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Information about how traffic is rerouted to instances in a replacement environment in a blue/green deployment.',
    ),
  ),
  v.metadata({ ref: 'DeploymentReadyOption' }),
)

export type DeploymentReadyOption = v.InferOutput<typeof DeploymentReadyOptionSchema>

export const GreenFleetProvisioningActionSchema = v.pipe(
  v.picklist(['DISCOVER_EXISTING', 'COPY_AUTO_SCALING_GROUP']),
  v.metadata({ ref: 'GreenFleetProvisioningAction' }),
)

export type GreenFleetProvisioningAction = v.InferOutput<typeof GreenFleetProvisioningActionSchema>

export const GreenFleetProvisioningOptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        action: v.intersect([
          GreenFleetProvisioningActionSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The method used to add instances to a replacement environment.</p> <ul> <li> <p> <code>DISCOVER_EXISTING</code>: Use instances that already exist or will be created manually.</p> </li> <li> <p> <code>COPY_AUTO_SCALING_GROUP</code>: Use settings from a specified Auto Scaling group to define and create instances in a new Auto Scaling group.</p> </li> </ul>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Information about the instances that belong to the replacement environment in a blue/green deployment.',
    ),
  ),
  v.metadata({ ref: 'GreenFleetProvisioningOption' }),
)

export type GreenFleetProvisioningOption = v.InferOutput<typeof GreenFleetProvisioningOptionSchema>

export const BlueGreenDeploymentConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        terminateBlueInstancesOnDeploymentSuccess: v.intersect([
          BlueInstanceTerminationOptionSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about whether to terminate instances in the original fleet during a blue/green deployment.',
            ),
          ),
        ]),
        deploymentReadyOption: v.intersect([
          DeploymentReadyOptionSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about the action to take when newly provisioned instances are ready to receive traffic in a blue/green deployment.',
            ),
          ),
        ]),
        greenFleetProvisioningOption: v.intersect([
          GreenFleetProvisioningOptionSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about how instances are provisioned for a replacement environment in a blue/green deployment.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Information about blue/green deployment options for a deployment group.'),
  ),
  v.metadata({ ref: 'BlueGreenDeploymentConfiguration' }),
)

export type BlueGreenDeploymentConfiguration = v.InferOutput<
  typeof BlueGreenDeploymentConfigurationSchema
>

export const ELBNameSchema = v.pipe(v.string(), v.metadata({ ref: 'ELBName' }))

export type ELBName = v.InferOutput<typeof ELBNameSchema>

export const ELBInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          ELBNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'For blue/green deployments, the name of the load balancer that is used to route traffic from original instances to replacement instances in a blue/green deployment. For in-place deployments, the name of the load balancer that instances are deregistered from so they are not serving traffic during a deployment, and then re-registered with after the deployment is complete.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Information about a load balancer in Elastic Load Balancing to use in a deployment. Instances are registered directly with a load balancer, and traffic is routed to the load balancer.',
    ),
  ),
  v.metadata({ ref: 'ELBInfo' }),
)

export type ELBInfo = v.InferOutput<typeof ELBInfoSchema>

export const ELBInfoListSchema = v.pipe(v.array(ELBInfoSchema), v.metadata({ ref: 'ELBInfoList' }))

export type ELBInfoList = v.InferOutput<typeof ELBInfoListSchema>

export const TargetGroupNameSchema = v.pipe(v.string(), v.metadata({ ref: 'TargetGroupName' }))

export type TargetGroupName = v.InferOutput<typeof TargetGroupNameSchema>

export const TargetGroupInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          TargetGroupNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'For blue/green deployments, the name of the target group that instances in the original environment are deregistered from, and instances in the replacement environment are registered with. For in-place deployments, the name of the target group that instances are deregistered from, so they are not serving traffic during a deployment, and then re-registered with after the deployment is complete. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Information about a target group in Elastic Load Balancing to use in a deployment. Instances are registered as targets in a target group, and traffic is routed to the target group.',
    ),
  ),
  v.metadata({ ref: 'TargetGroupInfo' }),
)

export type TargetGroupInfo = v.InferOutput<typeof TargetGroupInfoSchema>

export const TargetGroupInfoListSchema = v.pipe(
  v.array(TargetGroupInfoSchema),
  v.metadata({ ref: 'TargetGroupInfoList' }),
)

export type TargetGroupInfoList = v.InferOutput<typeof TargetGroupInfoListSchema>

export const ListenerArnSchema = v.pipe(v.string(), v.metadata({ ref: 'ListenerArn' }))

export type ListenerArn = v.InferOutput<typeof ListenerArnSchema>

export const ListenerArnListSchema = v.pipe(
  v.array(ListenerArnSchema),
  v.metadata({ ref: 'ListenerArnList' }),
)

export type ListenerArnList = v.InferOutput<typeof ListenerArnListSchema>

export const TrafficRouteSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        listenerArns: v.intersect([
          ListenerArnListSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The Amazon Resource Name (ARN) of one listener. The listener identifies the route between a target group and a load balancer. This is an array of strings with a maximum size of one. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      ' Information about a listener. The listener contains the path used to route traffic that is received from the load balancer to a target group. ',
    ),
  ),
  v.metadata({ ref: 'TrafficRoute' }),
)

export type TrafficRoute = v.InferOutput<typeof TrafficRouteSchema>

export const TargetGroupPairInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        targetGroups: v.intersect([
          TargetGroupInfoListSchema,
          v.pipe(
            v.any(),
            v.description(
              ' One pair of target groups. One is associated with the original task set. The second is associated with the task set that serves traffic after the deployment is complete. ',
            ),
          ),
        ]),
        prodTrafficRoute: v.intersect([
          TrafficRouteSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The path used by a load balancer to route production traffic when an Amazon ECS deployment is complete. ',
            ),
          ),
        ]),
        testTrafficRoute: v.intersect([
          TrafficRouteSchema,
          v.pipe(
            v.any(),
            v.description(
              ' An optional path used by a load balancer to route test traffic after an Amazon ECS deployment. Validation can occur while test traffic is served during a deployment. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      ' Information about two target groups and how traffic is routed during an Amazon ECS deployment. An optional test traffic route can be specified. ',
    ),
  ),
  v.metadata({ ref: 'TargetGroupPairInfo' }),
)

export type TargetGroupPairInfo = v.InferOutput<typeof TargetGroupPairInfoSchema>

export const TargetGroupPairInfoListSchema = v.pipe(
  v.array(TargetGroupPairInfoSchema),
  v.metadata({ ref: 'TargetGroupPairInfoList' }),
)

export type TargetGroupPairInfoList = v.InferOutput<typeof TargetGroupPairInfoListSchema>

export const LoadBalancerInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        elbInfoList: v.intersect([
          ELBInfoListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>An array that contains information about the load balancer to use for load balancing in a deployment. In Elastic Load Balancing, load balancers are used with Classic Load Balancers.</p> <note> <p> Adding more than one load balancer to the array is not supported. </p> </note>',
            ),
          ),
        ]),
        targetGroupInfoList: v.intersect([
          TargetGroupInfoListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>An array that contains information about the target group to use for load balancing in a deployment. In Elastic Load Balancing, target groups are used with Application Load Balancers.</p> <note> <p> Adding more than one target group to the array is not supported. </p> </note>',
            ),
          ),
        ]),
        targetGroupPairInfoList: v.intersect([
          TargetGroupPairInfoListSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The target group pair information. This is an array of <code>TargeGroupPairInfo</code> objects with a maximum size of one. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Information about the Elastic Load Balancing load balancer or target group used in a deployment.',
    ),
  ),
  v.metadata({ ref: 'LoadBalancerInfo' }),
)

export type LoadBalancerInfo = v.InferOutput<typeof LoadBalancerInfoSchema>

export const DeploymentIdSchema = v.pipe(v.string(), v.metadata({ ref: 'DeploymentId' }))

export type DeploymentId = v.InferOutput<typeof DeploymentIdSchema>

export const DeploymentStatusSchema = v.pipe(
  v.picklist([
    'Created',
    'Queued',
    'InProgress',
    'Baking',
    'Succeeded',
    'Failed',
    'Stopped',
    'Ready',
  ]),
  v.metadata({ ref: 'DeploymentStatus' }),
)

export type DeploymentStatus = v.InferOutput<typeof DeploymentStatusSchema>

export const LastDeploymentInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        deploymentId: v.intersect([
          DeploymentIdSchema,
          v.pipe(v.any(), v.description(' The unique ID of a deployment. ')),
        ]),
        status: v.intersect([
          DeploymentStatusSchema,
          v.pipe(v.any(), v.description('The status of the most recent deployment.')),
        ]),
        endTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'A timestamp that indicates when the most recent deployment to the deployment group was complete.',
            ),
          ),
        ]),
        createTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'A timestamp that indicates when the most recent deployment to the deployment group started.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Information about the most recent attempted or successful deployment to a deployment group.',
    ),
  ),
  v.metadata({ ref: 'LastDeploymentInfo' }),
)

export type LastDeploymentInfo = v.InferOutput<typeof LastDeploymentInfoSchema>

export const EC2TagSetListSchema = v.pipe(
  v.array(EC2TagFilterListSchema),
  v.metadata({ ref: 'EC2TagSetList' }),
)

export type EC2TagSetList = v.InferOutput<typeof EC2TagSetListSchema>

export const EC2TagSetSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ec2TagSetList: v.intersect([
          EC2TagSetListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list that contains other lists of Amazon EC2 instance tag groups. For an instance to be included in the deployment group, it must be identified by all of the tag groups in the list.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Information about groups of Amazon EC2 instance tags.'),
  ),
  v.metadata({ ref: 'EC2TagSet' }),
)

export type EC2TagSet = v.InferOutput<typeof EC2TagSetSchema>

export const OnPremisesTagSetListSchema = v.pipe(
  v.array(TagFilterListSchema),
  v.metadata({ ref: 'OnPremisesTagSetList' }),
)

export type OnPremisesTagSetList = v.InferOutput<typeof OnPremisesTagSetListSchema>

export const OnPremisesTagSetSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        onPremisesTagSetList: v.intersect([
          OnPremisesTagSetListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list that contains other lists of on-premises instance tag groups. For an instance to be included in the deployment group, it must be identified by all of the tag groups in the list.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Information about groups of on-premises instance tags.'),
  ),
  v.metadata({ ref: 'OnPremisesTagSet' }),
)

export type OnPremisesTagSet = v.InferOutput<typeof OnPremisesTagSetSchema>

export const ECSServiceNameSchema = v.pipe(v.string(), v.metadata({ ref: 'ECSServiceName' }))

export type ECSServiceName = v.InferOutput<typeof ECSServiceNameSchema>

export const ECSClusterNameSchema = v.pipe(v.string(), v.metadata({ ref: 'ECSClusterName' }))

export type ECSClusterName = v.InferOutput<typeof ECSClusterNameSchema>

export const ECSServiceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        serviceName: v.intersect([
          ECSServiceNameSchema,
          v.pipe(v.any(), v.description(' The name of the target Amazon ECS service. ')),
        ]),
        clusterName: v.intersect([
          ECSClusterNameSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The name of the cluster that the Amazon ECS service is associated with. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      " Contains the service and cluster names used to identify an Amazon ECS deployment's target. ",
    ),
  ),
  v.metadata({ ref: 'ECSService' }),
)

export type ECSService = v.InferOutput<typeof ECSServiceSchema>

export const ECSServiceListSchema = v.pipe(
  v.array(ECSServiceSchema),
  v.metadata({ ref: 'ECSServiceList' }),
)

export type ECSServiceList = v.InferOutput<typeof ECSServiceListSchema>

export const DeploymentGroupInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        applicationName: v.intersect([
          ApplicationNameSchema,
          v.pipe(v.any(), v.description('The application name.')),
        ]),
        deploymentGroupId: v.intersect([
          DeploymentGroupIdSchema,
          v.pipe(v.any(), v.description('The deployment group ID.')),
        ]),
        deploymentGroupName: v.intersect([
          DeploymentGroupNameSchema,
          v.pipe(v.any(), v.description('The deployment group name.')),
        ]),
        deploymentConfigName: v.intersect([
          DeploymentConfigNameSchema,
          v.pipe(v.any(), v.description('The deployment configuration name.')),
        ]),
        ec2TagFilters: v.intersect([
          EC2TagFilterListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon EC2 tags on which to filter. The deployment group includes EC2 instances with any of the specified tags.',
            ),
          ),
        ]),
        onPremisesInstanceTagFilters: v.intersect([
          TagFilterListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The on-premises instance tags on which to filter. The deployment group includes on-premises instances with any of the specified tags.',
            ),
          ),
        ]),
        autoScalingGroups: v.intersect([
          AutoScalingGroupListSchema,
          v.pipe(v.any(), v.description('A list of associated Auto Scaling groups.')),
        ]),
        serviceRoleArn: v.intersect([
          RoleSchema,
          v.pipe(
            v.any(),
            v.description(
              'A service role Amazon Resource Name (ARN) that grants CodeDeploy permission to make calls to Amazon Web Services services on your behalf. For more information, see <a href="https://docs.aws.amazon.com/codedeploy/latest/userguide/getting-started-create-service-role.html">Create a Service Role for CodeDeploy</a> in the <i>CodeDeploy User Guide</i>.',
            ),
          ),
        ]),
        targetRevision: v.intersect([
          RevisionLocationSchema,
          v.pipe(
            v.any(),
            v.description(
              "Information about the deployment group's target revision, including type and location.",
            ),
          ),
        ]),
        triggerConfigurations: v.intersect([
          TriggerConfigListSchema,
          v.pipe(
            v.any(),
            v.description('Information about triggers associated with the deployment group.'),
          ),
        ]),
        alarmConfiguration: v.intersect([
          AlarmConfigurationSchema,
          v.pipe(v.any(), v.description('A list of alarms associated with the deployment group.')),
        ]),
        autoRollbackConfiguration: v.intersect([
          AutoRollbackConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about the automatic rollback configuration associated with the deployment group.',
            ),
          ),
        ]),
        deploymentStyle: v.intersect([
          DeploymentStyleSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about the type of deployment, either in-place or blue/green, you want to run and whether to route deployment traffic behind a load balancer.',
            ),
          ),
        ]),
        outdatedInstancesStrategy: v.intersect([
          OutdatedInstancesStrategySchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>Indicates what happens when new Amazon EC2 instances are launched mid-deployment and do not receive the deployed application revision.</p> <p>If this option is set to <code>UPDATE</code> or is unspecified, CodeDeploy initiates one or more 'auto-update outdated instances' deployments to apply the deployed application revision to the new Amazon EC2 instances.</p> <p>If this option is set to <code>IGNORE</code>, CodeDeploy does not initiate a deployment to update the new Amazon EC2 instances. This may result in instances having different revisions.</p>",
            ),
          ),
        ]),
        blueGreenDeploymentConfiguration: v.intersect([
          BlueGreenDeploymentConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about blue/green deployment options for a deployment group.',
            ),
          ),
        ]),
        loadBalancerInfo: v.intersect([
          LoadBalancerInfoSchema,
          v.pipe(
            v.any(),
            v.description('Information about the load balancer to use in a deployment.'),
          ),
        ]),
        lastSuccessfulDeployment: v.intersect([
          LastDeploymentInfoSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about the most recent successful deployment to the deployment group.',
            ),
          ),
        ]),
        lastAttemptedDeployment: v.intersect([
          LastDeploymentInfoSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about the most recent attempted deployment to the deployment group.',
            ),
          ),
        ]),
        ec2TagSet: v.intersect([
          EC2TagSetSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about groups of tags applied to an Amazon EC2 instance. The deployment group includes only Amazon EC2 instances identified by all of the tag groups. Cannot be used in the same call as ec2TagFilters.',
            ),
          ),
        ]),
        onPremisesTagSet: v.intersect([
          OnPremisesTagSetSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about groups of tags applied to an on-premises instance. The deployment group includes only on-premises instances identified by all the tag groups. Cannot be used in the same call as onPremisesInstanceTagFilters.',
            ),
          ),
        ]),
        computePlatform: v.intersect([
          ComputePlatformSchema,
          v.pipe(
            v.any(),
            v.description(
              'The destination platform type for the deployment (<code>Lambda</code>, <code>Server</code>, or <code>ECS</code>).',
            ),
          ),
        ]),
        ecsServices: v.intersect([
          ECSServiceListSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The target Amazon ECS services in the deployment group. This applies only to deployment groups that use the Amazon ECS compute platform. A target Amazon ECS service is specified as an Amazon ECS cluster and service name pair using the format <code>&lt;clustername&gt;:&lt;servicename&gt;</code>. ',
            ),
          ),
        ]),
      }),
    ),
    v.description('Information about a deployment group.'),
  ),
  v.metadata({ ref: 'DeploymentGroupInfo' }),
)

export type DeploymentGroupInfo = v.InferOutput<typeof DeploymentGroupInfoSchema>

export const DeploymentGroupInfoListSchema = v.pipe(
  v.array(DeploymentGroupInfoSchema),
  v.metadata({ ref: 'DeploymentGroupInfoList' }),
)

export type DeploymentGroupInfoList = v.InferOutput<typeof DeploymentGroupInfoListSchema>

export const BatchGetDeploymentGroupsOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        deploymentGroupsInfo: v.intersect([
          DeploymentGroupInfoListSchema,
          v.pipe(v.any(), v.description('Information about the deployment groups.')),
        ]),
        errorMessage: v.intersect([
          ErrorMessageSchema,
          v.pipe(
            v.any(),
            v.description('Information about errors that might have occurred during the API call.'),
          ),
        ]),
      }),
    ),
    v.description('Represents the output of a <code>BatchGetDeploymentGroups</code> operation.'),
  ),
  v.metadata({ ref: 'BatchGetDeploymentGroupsOutput' }),
)

export type BatchGetDeploymentGroupsOutput = v.InferOutput<
  typeof BatchGetDeploymentGroupsOutputSchema
>

export const BatchGetDeploymentGroupsInputSchema = v.pipe(
  v.pipe(
    v.object({
      applicationName: v.intersect([
        ApplicationNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of an CodeDeploy application associated with the applicable IAM or Amazon Web Services account.',
          ),
        ),
      ]),
      deploymentGroupNames: v.intersect([
        DeploymentGroupsListSchema,
        v.pipe(v.any(), v.description('The names of the deployment groups.')),
      ]),
    }),
    v.description('Represents the input of a <code>BatchGetDeploymentGroups</code> operation.'),
  ),
  v.metadata({ ref: 'BatchGetDeploymentGroupsInput' }),
)

export type BatchGetDeploymentGroupsInput = v.InferOutput<
  typeof BatchGetDeploymentGroupsInputSchema
>

export const DeploymentGroupNameRequiredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'DeploymentGroupNameRequiredException' }),
)

export type DeploymentGroupNameRequiredException = v.InferOutput<
  typeof DeploymentGroupNameRequiredExceptionSchema
>

export const InvalidDeploymentGroupNameExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidDeploymentGroupNameException' }),
)

export type InvalidDeploymentGroupNameException = v.InferOutput<
  typeof InvalidDeploymentGroupNameExceptionSchema
>

export const DeploymentConfigDoesNotExistExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'DeploymentConfigDoesNotExistException' }),
)

export type DeploymentConfigDoesNotExistException = v.InferOutput<
  typeof DeploymentConfigDoesNotExistExceptionSchema
>

export const InstanceIdSchema = v.pipe(v.string(), v.metadata({ ref: 'InstanceId' }))

export type InstanceId = v.InferOutput<typeof InstanceIdSchema>

export const InstanceStatusSchema = v.pipe(
  v.pipe(
    v.picklist(['Pending', 'InProgress', 'Succeeded', 'Failed', 'Skipped', 'Unknown', 'Ready']),
    v.description('InstanceStatus is deprecated, use TargetStatus instead.'),
    v.metadata({ deprecated: true }),
  ),
  v.metadata({ ref: 'InstanceStatus' }),
)

export type InstanceStatus = v.InferOutput<typeof InstanceStatusSchema>

export const LifecycleEventNameSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'LifecycleEventName' }),
)

export type LifecycleEventName = v.InferOutput<typeof LifecycleEventNameSchema>

export const LifecycleErrorCodeSchema = v.pipe(
  v.picklist([
    'Success',
    'ScriptMissing',
    'ScriptNotExecutable',
    'ScriptTimedOut',
    'ScriptFailed',
    'UnknownError',
  ]),
  v.metadata({ ref: 'LifecycleErrorCode' }),
)

export type LifecycleErrorCode = v.InferOutput<typeof LifecycleErrorCodeSchema>

export const ScriptNameSchema = v.pipe(v.string(), v.metadata({ ref: 'ScriptName' }))

export type ScriptName = v.InferOutput<typeof ScriptNameSchema>

export const LifecycleMessageSchema = v.pipe(v.string(), v.metadata({ ref: 'LifecycleMessage' }))

export type LifecycleMessage = v.InferOutput<typeof LifecycleMessageSchema>

export const LogTailSchema = v.pipe(v.string(), v.metadata({ ref: 'LogTail' }))

export type LogTail = v.InferOutput<typeof LogTailSchema>

export const DiagnosticsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        errorCode: v.intersect([
          LifecycleErrorCodeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The associated error code:</p> <ul> <li> <p>Success: The specified script ran.</p> </li> <li> <p>ScriptMissing: The specified script was not found in the specified location.</p> </li> <li> <p>ScriptNotExecutable: The specified script is not a recognized executable file type.</p> </li> <li> <p>ScriptTimedOut: The specified script did not finish running in the specified time period.</p> </li> <li> <p>ScriptFailed: The specified script failed to run as expected.</p> </li> <li> <p>UnknownError: The specified script did not run for an unknown reason.</p> </li> </ul>',
            ),
          ),
        ]),
        scriptName: v.intersect([
          ScriptNameSchema,
          v.pipe(v.any(), v.description('The name of the script.')),
        ]),
        message: v.intersect([
          LifecycleMessageSchema,
          v.pipe(v.any(), v.description('The message associated with the error.')),
        ]),
        logTail: v.intersect([
          LogTailSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The last portion of the diagnostic log.</p> <p>If available, CodeDeploy returns up to the last 4 KB of the diagnostic log.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description('Diagnostic information about executable scripts that are part of a deployment.'),
  ),
  v.metadata({ ref: 'Diagnostics' }),
)

export type Diagnostics = v.InferOutput<typeof DiagnosticsSchema>

export const LifecycleEventStatusSchema = v.pipe(
  v.picklist(['Pending', 'InProgress', 'Succeeded', 'Failed', 'Skipped', 'Unknown']),
  v.metadata({ ref: 'LifecycleEventStatus' }),
)

export type LifecycleEventStatus = v.InferOutput<typeof LifecycleEventStatusSchema>

export const LifecycleEventSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        lifecycleEventName: v.intersect([
          LifecycleEventNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The deployment lifecycle event name, such as <code>ApplicationStop</code>, <code>BeforeInstall</code>, <code>AfterInstall</code>, <code>ApplicationStart</code>, or <code>ValidateService</code>.',
            ),
          ),
        ]),
        diagnostics: v.intersect([
          DiagnosticsSchema,
          v.pipe(
            v.any(),
            v.description('Diagnostic information about the deployment lifecycle event.'),
          ),
        ]),
        startTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'A timestamp that indicates when the deployment lifecycle event started.',
            ),
          ),
        ]),
        endTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('A timestamp that indicates when the deployment lifecycle event ended.'),
          ),
        ]),
        status: v.intersect([
          LifecycleEventStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The deployment lifecycle event status:</p> <ul> <li> <p>Pending: The deployment lifecycle event is pending.</p> </li> <li> <p>InProgress: The deployment lifecycle event is in progress.</p> </li> <li> <p>Succeeded: The deployment lifecycle event ran successfully.</p> </li> <li> <p>Failed: The deployment lifecycle event has failed.</p> </li> <li> <p>Skipped: The deployment lifecycle event has been skipped.</p> </li> <li> <p>Unknown: The deployment lifecycle event is unknown.</p> </li> </ul>',
            ),
          ),
        ]),
      }),
    ),
    v.description('Information about a deployment lifecycle event.'),
  ),
  v.metadata({ ref: 'LifecycleEvent' }),
)

export type LifecycleEvent = v.InferOutput<typeof LifecycleEventSchema>

export const LifecycleEventListSchema = v.pipe(
  v.array(LifecycleEventSchema),
  v.metadata({ ref: 'LifecycleEventList' }),
)

export type LifecycleEventList = v.InferOutput<typeof LifecycleEventListSchema>

export const InstanceTypeSchema = v.pipe(
  v.picklist(['Blue', 'Green']),
  v.metadata({ ref: 'InstanceType' }),
)

export type InstanceType = v.InferOutput<typeof InstanceTypeSchema>

export const InstanceSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        deploymentId: v.intersect([
          DeploymentIdSchema,
          v.pipe(v.any(), v.description(' The unique ID of a deployment. ')),
        ]),
        instanceId: v.intersect([
          InstanceIdSchema,
          v.pipe(v.any(), v.description('The instance ID.')),
        ]),
        status: v.intersect([
          InstanceStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The deployment status for this instance:</p> <ul> <li> <p> <code>Pending</code>: The deployment is pending for this instance.</p> </li> <li> <p> <code>In Progress</code>: The deployment is in progress for this instance.</p> </li> <li> <p> <code>Succeeded</code>: The deployment has succeeded for this instance.</p> </li> <li> <p> <code>Failed</code>: The deployment has failed for this instance.</p> </li> <li> <p> <code>Skipped</code>: The deployment has been skipped for this instance.</p> </li> <li> <p> <code>Unknown</code>: The deployment status is unknown for this instance.</p> </li> </ul>',
            ),
          ),
        ]),
        lastUpdatedAt: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'A timestamp that indicates when the instance information was last updated.',
            ),
          ),
        ]),
        lifecycleEvents: v.intersect([
          LifecycleEventListSchema,
          v.pipe(v.any(), v.description('A list of lifecycle events for this instance.')),
        ]),
        instanceType: v.intersect([
          InstanceTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Information about which environment an instance belongs to in a blue/green deployment.</p> <ul> <li> <p>BLUE: The instance is part of the original environment.</p> </li> <li> <p>GREEN: The instance is part of the replacement environment.</p> </li> </ul>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Information about an instance in a deployment.InstanceSummary is deprecated, use DeploymentTarget instead.',
    ),
    v.metadata({ deprecated: true }),
  ),
  v.metadata({ ref: 'InstanceSummary' }),
)

export type InstanceSummary = v.InferOutput<typeof InstanceSummarySchema>

export const InstanceSummaryListSchema = v.pipe(
  v.array(InstanceSummarySchema),
  v.metadata({ ref: 'InstanceSummaryList' }),
)

export type InstanceSummaryList = v.InferOutput<typeof InstanceSummaryListSchema>

export const BatchGetDeploymentInstancesOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        instancesSummary: v.intersect([
          InstanceSummaryListSchema,
          v.pipe(v.any(), v.description('Information about the instance.')),
        ]),
        errorMessage: v.intersect([
          ErrorMessageSchema,
          v.pipe(
            v.any(),
            v.description('Information about errors that might have occurred during the API call.'),
          ),
        ]),
      }),
    ),
    v.description('Represents the output of a <code>BatchGetDeploymentInstances</code> operation.'),
  ),
  v.metadata({ ref: 'BatchGetDeploymentInstancesOutput' }),
)

export type BatchGetDeploymentInstancesOutput = v.InferOutput<
  typeof BatchGetDeploymentInstancesOutputSchema
>

export const InstancesListSchema = v.pipe(
  v.array(InstanceIdSchema),
  v.metadata({ ref: 'InstancesList' }),
)

export type InstancesList = v.InferOutput<typeof InstancesListSchema>

export const BatchGetDeploymentInstancesInputSchema = v.pipe(
  v.pipe(
    v.object({
      deploymentId: v.intersect([
        DeploymentIdSchema,
        v.pipe(v.any(), v.description(' The unique ID of a deployment. ')),
      ]),
      instanceIds: v.intersect([
        InstancesListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique IDs of instances used in the deployment. The maximum number of instance IDs you can specify is 25.',
          ),
        ),
      ]),
    }),
    v.description(
      ' Represents the input of a <code>BatchGetDeploymentInstances</code> operation. ',
    ),
  ),
  v.metadata({ ref: 'BatchGetDeploymentInstancesInput' }),
)

export type BatchGetDeploymentInstancesInput = v.InferOutput<
  typeof BatchGetDeploymentInstancesInputSchema
>

export const DeploymentIdRequiredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'DeploymentIdRequiredException' }),
)

export type DeploymentIdRequiredException = v.InferOutput<
  typeof DeploymentIdRequiredExceptionSchema
>

export const DeploymentDoesNotExistExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'DeploymentDoesNotExistException' }),
)

export type DeploymentDoesNotExistException = v.InferOutput<
  typeof DeploymentDoesNotExistExceptionSchema
>

export const InstanceIdRequiredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InstanceIdRequiredException' }),
)

export type InstanceIdRequiredException = v.InferOutput<typeof InstanceIdRequiredExceptionSchema>

export const InvalidDeploymentIdExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidDeploymentIdException' }),
)

export type InvalidDeploymentIdException = v.InferOutput<typeof InvalidDeploymentIdExceptionSchema>

export const InvalidComputePlatformExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidComputePlatformException' }),
)

export type InvalidComputePlatformException = v.InferOutput<
  typeof InvalidComputePlatformExceptionSchema
>

export const DeploymentTargetTypeSchema = v.pipe(
  v.picklist(['InstanceTarget', 'LambdaTarget', 'ECSTarget', 'CloudFormationTarget']),
  v.metadata({ ref: 'DeploymentTargetType' }),
)

export type DeploymentTargetType = v.InferOutput<typeof DeploymentTargetTypeSchema>

export const TargetIdSchema = v.pipe(v.string(), v.metadata({ ref: 'TargetId' }))

export type TargetId = v.InferOutput<typeof TargetIdSchema>

export const TargetArnSchema = v.pipe(v.string(), v.metadata({ ref: 'TargetArn' }))

export type TargetArn = v.InferOutput<typeof TargetArnSchema>

export const TargetStatusSchema = v.pipe(
  v.picklist(['Pending', 'InProgress', 'Succeeded', 'Failed', 'Skipped', 'Unknown', 'Ready']),
  v.metadata({ ref: 'TargetStatus' }),
)

export type TargetStatus = v.InferOutput<typeof TargetStatusSchema>

export const TimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'Time' }),
)

export type Time = v.InferOutput<typeof TimeSchema>

export const TargetLabelSchema = v.pipe(
  v.picklist(['Blue', 'Green']),
  v.metadata({ ref: 'TargetLabel' }),
)

export type TargetLabel = v.InferOutput<typeof TargetLabelSchema>

export const InstanceTargetSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        deploymentId: v.intersect([
          DeploymentIdSchema,
          v.pipe(v.any(), v.description(' The unique ID of a deployment. ')),
        ]),
        targetId: v.intersect([
          TargetIdSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The unique ID of a deployment target that has a type of <code>instanceTarget</code>. ',
            ),
          ),
        ]),
        targetArn: v.intersect([
          TargetArnSchema,
          v.pipe(v.any(), v.description(' The Amazon Resource Name (ARN) of the target. ')),
        ]),
        status: v.intersect([
          TargetStatusSchema,
          v.pipe(
            v.any(),
            v.description(" The status an EC2/On-premises deployment's target instance. "),
          ),
        ]),
        lastUpdatedAt: v.intersect([
          TimeSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The date and time when the target instance was updated by a deployment. ',
            ),
          ),
        ]),
        lifecycleEvents: v.intersect([
          LifecycleEventListSchema,
          v.pipe(
            v.any(),
            v.description(' The lifecycle events of the deployment to this target instance. '),
          ),
        ]),
        instanceLabel: v.intersect([
          TargetLabelSchema,
          v.pipe(
            v.any(),
            v.description(
              ' A label that identifies whether the instance is an original target (<code>BLUE</code>) or a replacement target (<code>GREEN</code>). ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      ' A target Amazon EC2 or on-premises instance during a deployment that uses the EC2/On-premises compute platform. ',
    ),
  ),
  v.metadata({ ref: 'InstanceTarget' }),
)

export type InstanceTarget = v.InferOutput<typeof InstanceTargetSchema>

export const LambdaFunctionNameSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'LambdaFunctionName' }),
)

export type LambdaFunctionName = v.InferOutput<typeof LambdaFunctionNameSchema>

export const LambdaFunctionAliasSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'LambdaFunctionAlias' }),
)

export type LambdaFunctionAlias = v.InferOutput<typeof LambdaFunctionAliasSchema>

export const VersionSchema = v.pipe(v.string(), v.metadata({ ref: 'Version' }))

export type Version = v.InferOutput<typeof VersionSchema>

export const TrafficWeightSchema = v.pipe(v.number(), v.metadata({ ref: 'TrafficWeight' }))

export type TrafficWeight = v.InferOutput<typeof TrafficWeightSchema>

export const LambdaFunctionInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        functionName: v.intersect([
          LambdaFunctionNameSchema,
          v.pipe(v.any(), v.description(' The name of a Lambda function. ')),
        ]),
        functionAlias: v.intersect([
          LambdaFunctionAliasSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The alias of a Lambda function. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/aliases-intro.html">Lambda Function Aliases</a> in the <i>Lambda Developer Guide</i>.',
            ),
          ),
        ]),
        currentVersion: v.intersect([
          VersionSchema,
          v.pipe(
            v.any(),
            v.description(' The version of a Lambda function that production traffic points to. '),
          ),
        ]),
        targetVersion: v.intersect([
          VersionSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The version of a Lambda function that production traffic points to after the Lambda function is deployed. ',
            ),
          ),
        ]),
        targetVersionWeight: v.intersect([
          TrafficWeightSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The percentage of production traffic that the target version of a Lambda function receives. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(' Information about a Lambda function specified in a deployment. '),
  ),
  v.metadata({ ref: 'LambdaFunctionInfo' }),
)

export type LambdaFunctionInfo = v.InferOutput<typeof LambdaFunctionInfoSchema>

export const LambdaTargetSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        deploymentId: v.intersect([
          DeploymentIdSchema,
          v.pipe(v.any(), v.description(' The unique ID of a deployment. ')),
        ]),
        targetId: v.intersect([
          TargetIdSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The unique ID of a deployment target that has a type of <code>lambdaTarget</code>. ',
            ),
          ),
        ]),
        targetArn: v.intersect([
          TargetArnSchema,
          v.pipe(v.any(), v.description(' The Amazon Resource Name (ARN) of the target. ')),
        ]),
        status: v.intersect([
          TargetStatusSchema,
          v.pipe(
            v.any(),
            v.description(" The status an Lambda deployment's target Lambda function. "),
          ),
        ]),
        lastUpdatedAt: v.intersect([
          TimeSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The date and time when the target Lambda function was updated by a deployment. ',
            ),
          ),
        ]),
        lifecycleEvents: v.intersect([
          LifecycleEventListSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The lifecycle events of the deployment to this target Lambda function. ',
            ),
          ),
        ]),
        lambdaFunctionInfo: v.intersect([
          LambdaFunctionInfoSchema,
          v.pipe(
            v.any(),
            v.description(
              ' A <code>LambdaFunctionInfo</code> object that describes a target Lambda function. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(' Information about the target Lambda function during an Lambda deployment. '),
  ),
  v.metadata({ ref: 'LambdaTarget' }),
)

export type LambdaTarget = v.InferOutput<typeof LambdaTargetSchema>

export const ECSTaskSetIdentifierSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'ECSTaskSetIdentifier' }),
)

export type ECSTaskSetIdentifier = v.InferOutput<typeof ECSTaskSetIdentifierSchema>

export const ECSTaskSetCountSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'ECSTaskSetCount' }),
)

export type ECSTaskSetCount = v.InferOutput<typeof ECSTaskSetCountSchema>

export const ECSTaskSetStatusSchema = v.pipe(v.string(), v.metadata({ ref: 'ECSTaskSetStatus' }))

export type ECSTaskSetStatus = v.InferOutput<typeof ECSTaskSetStatusSchema>

export const ECSTaskSetSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        identifer: v.intersect([
          ECSTaskSetIdentifierSchema,
          v.pipe(v.any(), v.description(' A unique ID of an <code>ECSTaskSet</code>. ')),
        ]),
        desiredCount: v.intersect([
          ECSTaskSetCountSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The number of tasks in a task set. During a deployment that uses the Amazon ECS compute type, CodeDeploy instructs Amazon ECS to create a new task set and uses this value to determine how many tasks to create. After the updated task set is created, CodeDeploy shifts traffic to the new task set. ',
            ),
          ),
        ]),
        pendingCount: v.intersect([
          ECSTaskSetCountSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The number of tasks in the task set that are in the <code>PENDING</code> status during an Amazon ECS deployment. A task in the <code>PENDING</code> state is preparing to enter the <code>RUNNING</code> state. A task set enters the <code>PENDING</code> status when it launches for the first time, or when it is restarted after being in the <code>STOPPED</code> state. ',
            ),
          ),
        ]),
        runningCount: v.intersect([
          ECSTaskSetCountSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The number of tasks in the task set that are in the <code>RUNNING</code> status during an Amazon ECS deployment. A task in the <code>RUNNING</code> state is running and ready for use. ',
            ),
          ),
        ]),
        status: v.intersect([
          ECSTaskSetStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p> The status of the task set. There are three valid task set statuses: </p> <ul> <li> <p> <code>PRIMARY</code>: Indicates the task set is serving production traffic. </p> </li> <li> <p> <code>ACTIVE</code>: Indicates the task set is not serving production traffic. </p> </li> <li> <p> <code>DRAINING</code>: Indicates the tasks in the task set are being stopped and their corresponding targets are being deregistered from their target group. </p> </li> </ul>',
            ),
          ),
        ]),
        trafficWeight: v.intersect([
          TrafficWeightSchema,
          v.pipe(v.any(), v.description(' The percentage of traffic served by this task set. ')),
        ]),
        targetGroup: v.intersect([
          TargetGroupInfoSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The target group associated with the task set. The target group is used by CodeDeploy to manage traffic to a task set. ',
            ),
          ),
        ]),
        taskSetLabel: v.intersect([
          TargetLabelSchema,
          v.pipe(
            v.any(),
            v.description(
              ' A label that identifies whether the ECS task set is an original target (<code>BLUE</code>) or a replacement target (<code>GREEN</code>). ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      ' Information about a set of Amazon ECS tasks in an CodeDeploy deployment. An Amazon ECS task set includes details such as the desired number of tasks, how many tasks are running, and whether the task set serves production traffic. An CodeDeploy application that uses the Amazon ECS compute platform deploys a containerized application in an Amazon ECS service as a task set. ',
    ),
  ),
  v.metadata({ ref: 'ECSTaskSet' }),
)

export type ECSTaskSet = v.InferOutput<typeof ECSTaskSetSchema>

export const ECSTaskSetListSchema = v.pipe(
  v.array(ECSTaskSetSchema),
  v.metadata({ ref: 'ECSTaskSetList' }),
)

export type ECSTaskSetList = v.InferOutput<typeof ECSTaskSetListSchema>

export const ECSTargetSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        deploymentId: v.intersect([
          DeploymentIdSchema,
          v.pipe(v.any(), v.description(' The unique ID of a deployment. ')),
        ]),
        targetId: v.intersect([
          TargetIdSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The unique ID of a deployment target that has a type of <code>ecsTarget</code>. ',
            ),
          ),
        ]),
        targetArn: v.intersect([
          TargetArnSchema,
          v.pipe(v.any(), v.description(' The Amazon Resource Name (ARN) of the target. ')),
        ]),
        lastUpdatedAt: v.intersect([
          TimeSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The date and time when the target Amazon ECS application was updated by a deployment. ',
            ),
          ),
        ]),
        lifecycleEvents: v.intersect([
          LifecycleEventListSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The lifecycle events of the deployment to this target Amazon ECS application. ',
            ),
          ),
        ]),
        status: v.intersect([
          TargetStatusSchema,
          v.pipe(
            v.any(),
            v.description(" The status an Amazon ECS deployment's target ECS application. "),
          ),
        ]),
        taskSetsInfo: v.intersect([
          ECSTaskSetListSchema,
          v.pipe(
            v.any(),
            v.description(' The <code>ECSTaskSet</code> objects associated with the ECS target. '),
          ),
        ]),
      }),
    ),
    v.description(' Information about the target of an Amazon ECS deployment. '),
  ),
  v.metadata({ ref: 'ECSTarget' }),
)

export type ECSTarget = v.InferOutput<typeof ECSTargetSchema>

export const CloudFormationResourceTypeSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'CloudFormationResourceType' }),
)

export type CloudFormationResourceType = v.InferOutput<typeof CloudFormationResourceTypeSchema>

export const CloudFormationTargetSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        deploymentId: v.intersect([
          DeploymentIdSchema,
          v.pipe(
            v.any(),
            v.description('The unique ID of an CloudFormation blue/green deployment.'),
          ),
        ]),
        targetId: v.intersect([
          TargetIdSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The unique ID of a deployment target that has a type of <code>CloudFormationTarget</code>. ',
            ),
          ),
        ]),
        lastUpdatedAt: v.intersect([
          TimeSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The date and time when the target application was updated by an CloudFormation blue/green deployment. ',
            ),
          ),
        ]),
        lifecycleEvents: v.intersect([
          LifecycleEventListSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The lifecycle events of the CloudFormation blue/green deployment to this target application. ',
            ),
          ),
        ]),
        status: v.intersect([
          TargetStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              " The status of an CloudFormation blue/green deployment's target application. ",
            ),
          ),
        ]),
        resourceType: v.intersect([
          CloudFormationResourceTypeSchema,
          v.pipe(
            v.any(),
            v.description('The resource type for the CloudFormation blue/green deployment.'),
          ),
        ]),
        targetVersionWeight: v.intersect([
          TrafficWeightSchema,
          v.pipe(
            v.any(),
            v.description(
              'The percentage of production traffic that the target version of an CloudFormation blue/green deployment receives.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      ' Information about the target to be updated by an CloudFormation blue/green deployment. This target type is used for all deployments initiated by a CloudFormation stack update.',
    ),
  ),
  v.metadata({ ref: 'CloudFormationTarget' }),
)

export type CloudFormationTarget = v.InferOutput<typeof CloudFormationTargetSchema>

export const DeploymentTargetSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        deploymentTargetType: v.intersect([
          DeploymentTargetTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              "The deployment type that is specific to the deployment's compute platform or deployments initiated by a CloudFormation stack update.",
            ),
          ),
        ]),
        instanceTarget: v.intersect([
          InstanceTargetSchema,
          v.pipe(
            v.any(),
            v.description(
              ' Information about the target for a deployment that uses the EC2/On-premises compute platform. ',
            ),
          ),
        ]),
        lambdaTarget: v.intersect([
          LambdaTargetSchema,
          v.pipe(
            v.any(),
            v.description(
              ' Information about the target for a deployment that uses the Lambda compute platform. ',
            ),
          ),
        ]),
        ecsTarget: v.intersect([
          ECSTargetSchema,
          v.pipe(
            v.any(),
            v.description(
              ' Information about the target for a deployment that uses the Amazon ECS compute platform. ',
            ),
          ),
        ]),
        cloudFormationTarget: CloudFormationTargetSchema,
      }),
    ),
    v.description(' Information about the deployment target. '),
  ),
  v.metadata({ ref: 'DeploymentTarget' }),
)

export type DeploymentTarget = v.InferOutput<typeof DeploymentTargetSchema>

export const DeploymentTargetListSchema = v.pipe(
  v.array(DeploymentTargetSchema),
  v.metadata({ ref: 'DeploymentTargetList' }),
)

export type DeploymentTargetList = v.InferOutput<typeof DeploymentTargetListSchema>

export const BatchGetDeploymentTargetsOutputSchema = v.pipe(
  v.partial(
    v.object({
      deploymentTargets: v.intersect([
        DeploymentTargetListSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p> A list of target objects for a deployment. Each target object contains details about the target, such as its status and lifecycle events. The type of the target objects depends on the deployment' compute platform. </p> <ul> <li> <p> <b>EC2/On-premises</b>: Each target object is an Amazon EC2 or on-premises instance. </p> </li> <li> <p> <b>Lambda</b>: The target object is a specific version of an Lambda function. </p> </li> <li> <p> <b>Amazon ECS</b>: The target object is an Amazon ECS service. </p> </li> <li> <p> <b>CloudFormation</b>: The target object is an CloudFormation blue/green deployment. </p> </li> </ul>",
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'BatchGetDeploymentTargetsOutput' }),
)

export type BatchGetDeploymentTargetsOutput = v.InferOutput<
  typeof BatchGetDeploymentTargetsOutputSchema
>

export const TargetIdListSchema = v.pipe(
  v.array(TargetIdSchema),
  v.metadata({ ref: 'TargetIdList' }),
)

export type TargetIdList = v.InferOutput<typeof TargetIdListSchema>

export const BatchGetDeploymentTargetsInputSchema = v.pipe(
  v.partial(
    v.object({
      deploymentId: v.intersect([
        DeploymentIdSchema,
        v.pipe(v.any(), v.description(' The unique ID of a deployment. ')),
      ]),
      targetIds: v.intersect([
        TargetIdListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The unique IDs of the deployment targets. The compute platform of the deployment determines the type of the targets and their formats. The maximum number of deployment target IDs you can specify is 25.</p> <ul> <li> <p> For deployments that use the EC2/On-premises compute platform, the target IDs are Amazon EC2 or on-premises instances IDs, and their target type is <code>instanceTarget</code>. </p> </li> <li> <p> For deployments that use the Lambda compute platform, the target IDs are the names of Lambda functions, and their target type is <code>instanceTarget</code>. </p> </li> <li> <p> For deployments that use the Amazon ECS compute platform, the target IDs are pairs of Amazon ECS clusters and services specified using the format <code>&lt;clustername&gt;:&lt;servicename&gt;</code>. Their target type is <code>ecsTarget</code>. </p> </li> <li> <p> For deployments that are deployed with CloudFormation, the target IDs are CloudFormation stack IDs. Their target type is <code>cloudFormationTarget</code>. </p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'BatchGetDeploymentTargetsInput' }),
)

export type BatchGetDeploymentTargetsInput = v.InferOutput<
  typeof BatchGetDeploymentTargetsInputSchema
>

export const DeploymentNotStartedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'DeploymentNotStartedException' }),
)

export type DeploymentNotStartedException = v.InferOutput<
  typeof DeploymentNotStartedExceptionSchema
>

export const DeploymentTargetIdRequiredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'DeploymentTargetIdRequiredException' }),
)

export type DeploymentTargetIdRequiredException = v.InferOutput<
  typeof DeploymentTargetIdRequiredExceptionSchema
>

export const InvalidDeploymentTargetIdExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidDeploymentTargetIdException' }),
)

export type InvalidDeploymentTargetIdException = v.InferOutput<
  typeof InvalidDeploymentTargetIdExceptionSchema
>

export const DeploymentTargetDoesNotExistExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'DeploymentTargetDoesNotExistException' }),
)

export type DeploymentTargetDoesNotExistException = v.InferOutput<
  typeof DeploymentTargetDoesNotExistExceptionSchema
>

export const DeploymentTargetListSizeExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'DeploymentTargetListSizeExceededException' }),
)

export type DeploymentTargetListSizeExceededException = v.InferOutput<
  typeof DeploymentTargetListSizeExceededExceptionSchema
>

export const InstanceDoesNotExistExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InstanceDoesNotExistException' }),
)

export type InstanceDoesNotExistException = v.InferOutput<
  typeof InstanceDoesNotExistExceptionSchema
>

export const ErrorCodeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'ErrorCode' }),
)

export type ErrorCode = v.InferOutput<typeof ErrorCodeSchema>

export const ErrorInformationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        code: v.intersect([
          ErrorCodeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>For more information, see <a href="https://docs.aws.amazon.com/codedeploy/latest/userguide/error-codes.html">Error Codes for CodeDeploy</a> in the <a href="https://docs.aws.amazon.com/codedeploy/latest/userguide">CodeDeploy User Guide</a>.</p> <p>The error code:</p> <ul> <li> <p>APPLICATION_MISSING: The application was missing. This error code is most likely raised if the application is deleted after the deployment is created, but before it is started.</p> </li> <li> <p>DEPLOYMENT_GROUP_MISSING: The deployment group was missing. This error code is most likely raised if the deployment group is deleted after the deployment is created, but before it is started.</p> </li> <li> <p>HEALTH_CONSTRAINTS: The deployment failed on too many instances to be successfully deployed within the instance health constraints specified.</p> </li> <li> <p>HEALTH_CONSTRAINTS_INVALID: The revision cannot be successfully deployed within the instance health constraints specified.</p> </li> <li> <p>IAM_ROLE_MISSING: The service role cannot be accessed.</p> </li> <li> <p>IAM_ROLE_PERMISSIONS: The service role does not have the correct permissions.</p> </li> <li> <p>INTERNAL_ERROR: There was an internal error.</p> </li> <li> <p>NO_EC2_SUBSCRIPTION: The calling account is not subscribed to Amazon EC2.</p> </li> <li> <p>NO_INSTANCES: No instances were specified, or no instances can be found.</p> </li> <li> <p>OVER_MAX_INSTANCES: The maximum number of instances was exceeded.</p> </li> <li> <p>THROTTLED: The operation was throttled because the calling account exceeded the throttling limits of one or more Amazon Web Services services.</p> </li> <li> <p>TIMEOUT: The deployment has timed out.</p> </li> <li> <p>REVISION_MISSING: The revision ID was missing. This error code is most likely raised if the revision is deleted after the deployment is created, but before it is started.</p> </li> </ul>',
            ),
          ),
        ]),
        message: v.intersect([
          ErrorMessageSchema,
          v.pipe(v.any(), v.description('An accompanying error message.')),
        ]),
      }),
    ),
    v.description('Information about a deployment error.'),
  ),
  v.metadata({ ref: 'ErrorInformation' }),
)

export type ErrorInformation = v.InferOutput<typeof ErrorInformationSchema>

export const InstanceCountSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'InstanceCount' }),
)

export type InstanceCount = v.InferOutput<typeof InstanceCountSchema>

export const DeploymentOverviewSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Pending: v.intersect([
          InstanceCountSchema,
          v.pipe(
            v.any(),
            v.description('The number of instances in the deployment in a pending state.'),
          ),
        ]),
        InProgress: v.intersect([
          InstanceCountSchema,
          v.pipe(
            v.any(),
            v.description('The number of instances in which the deployment is in progress.'),
          ),
        ]),
        Succeeded: v.intersect([
          InstanceCountSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of instances in the deployment to which revisions have been successfully deployed.',
            ),
          ),
        ]),
        Failed: v.intersect([
          InstanceCountSchema,
          v.pipe(
            v.any(),
            v.description('The number of instances in the deployment in a failed state.'),
          ),
        ]),
        Skipped: v.intersect([
          InstanceCountSchema,
          v.pipe(
            v.any(),
            v.description('The number of instances in the deployment in a skipped state.'),
          ),
        ]),
        Ready: v.intersect([
          InstanceCountSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of instances in a replacement environment ready to receive traffic in a blue/green deployment.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Information about the deployment status of the instances in the deployment.'),
  ),
  v.metadata({ ref: 'DeploymentOverview' }),
)

export type DeploymentOverview = v.InferOutput<typeof DeploymentOverviewSchema>

export const DeploymentCreatorSchema = v.pipe(
  v.picklist([
    'user',
    'autoscaling',
    'codeDeployRollback',
    'CodeDeploy',
    'CodeDeployAutoUpdate',
    'CloudFormation',
    'CloudFormationRollback',
  ]),
  v.metadata({ ref: 'DeploymentCreator' }),
)

export type DeploymentCreator = v.InferOutput<typeof DeploymentCreatorSchema>

export const RollbackInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        rollbackDeploymentId: v.intersect([
          DeploymentIdSchema,
          v.pipe(v.any(), v.description('The ID of the deployment rollback.')),
        ]),
        rollbackTriggeringDeploymentId: v.intersect([
          DeploymentIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The deployment ID of the deployment that was underway and triggered a rollback deployment because it failed or was stopped.',
            ),
          ),
        ]),
        rollbackMessage: v.intersect([
          DescriptionSchema,
          v.pipe(
            v.any(),
            v.description(
              "Information that describes the status of a deployment rollback (for example, whether the deployment can't be rolled back, is in progress, failed, or succeeded). ",
            ),
          ),
        ]),
      }),
    ),
    v.description('Information about a deployment rollback.'),
  ),
  v.metadata({ ref: 'RollbackInfo' }),
)

export type RollbackInfo = v.InferOutput<typeof RollbackInfoSchema>

export const AutoScalingGroupNameListSchema = v.pipe(
  v.array(AutoScalingGroupNameSchema),
  v.metadata({ ref: 'AutoScalingGroupNameList' }),
)

export type AutoScalingGroupNameList = v.InferOutput<typeof AutoScalingGroupNameListSchema>

export const TargetInstancesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        tagFilters: v.intersect([
          EC2TagFilterListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The tag filter key, type, and value used to identify Amazon EC2 instances in a replacement environment for a blue/green deployment. Cannot be used in the same call as <code>ec2TagSet</code>.',
            ),
          ),
        ]),
        autoScalingGroups: v.intersect([
          AutoScalingGroupNameListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The names of one or more Auto Scaling groups to identify a replacement environment for a blue/green deployment.',
            ),
          ),
        ]),
        ec2TagSet: v.intersect([
          EC2TagSetSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about the groups of Amazon EC2 instance tags that an instance must be identified by in order for it to be included in the replacement environment for a blue/green deployment. Cannot be used in the same call as <code>tagFilters</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Information about the instances to be used in the replacement environment in a blue/green deployment.',
    ),
  ),
  v.metadata({ ref: 'TargetInstances' }),
)

export type TargetInstances = v.InferOutput<typeof TargetInstancesSchema>

export const AdditionalDeploymentStatusInfoSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'AdditionalDeploymentStatusInfo is deprecated, use DeploymentStatusMessageList instead.',
    ),
    v.metadata({ deprecated: true }),
  ),
  v.metadata({ ref: 'AdditionalDeploymentStatusInfo' }),
)

export type AdditionalDeploymentStatusInfo = v.InferOutput<
  typeof AdditionalDeploymentStatusInfoSchema
>

export const FileExistsBehaviorSchema = v.pipe(
  v.picklist(['DISALLOW', 'OVERWRITE', 'RETAIN']),
  v.metadata({ ref: 'FileExistsBehavior' }),
)

export type FileExistsBehavior = v.InferOutput<typeof FileExistsBehaviorSchema>

export const DeploymentStatusMessageListSchema = v.pipe(
  v.array(ErrorMessageSchema),
  v.metadata({ ref: 'DeploymentStatusMessageList' }),
)

export type DeploymentStatusMessageList = v.InferOutput<typeof DeploymentStatusMessageListSchema>

export const ExternalIdSchema = v.pipe(v.string(), v.metadata({ ref: 'ExternalId' }))

export type ExternalId = v.InferOutput<typeof ExternalIdSchema>

export const DeploymentsListSchema = v.pipe(
  v.array(DeploymentIdSchema),
  v.metadata({ ref: 'DeploymentsList' }),
)

export type DeploymentsList = v.InferOutput<typeof DeploymentsListSchema>

export const RelatedDeploymentsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        autoUpdateOutdatedInstancesRootDeploymentId: v.intersect([
          DeploymentIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The deployment ID of the root deployment that triggered this deployment.',
            ),
          ),
        ]),
        autoUpdateOutdatedInstancesDeploymentIds: v.intersect([
          DeploymentsListSchema,
          v.pipe(
            v.any(),
            v.description(
              "The deployment IDs of 'auto-update outdated instances' deployments triggered by this deployment.",
            ),
          ),
        ]),
      }),
    ),
    v.description('Information about deployments related to the specified deployment.'),
  ),
  v.metadata({ ref: 'RelatedDeployments' }),
)

export type RelatedDeployments = v.InferOutput<typeof RelatedDeploymentsSchema>

export const DeploymentInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        applicationName: v.intersect([
          ApplicationNameSchema,
          v.pipe(v.any(), v.description('The application name.')),
        ]),
        deploymentGroupName: v.intersect([
          DeploymentGroupNameSchema,
          v.pipe(v.any(), v.description(' The deployment group name. ')),
        ]),
        deploymentConfigName: v.intersect([
          DeploymentConfigNameSchema,
          v.pipe(v.any(), v.description(' The deployment configuration name. ')),
        ]),
        deploymentId: v.intersect([
          DeploymentIdSchema,
          v.pipe(v.any(), v.description(' The unique ID of a deployment. ')),
        ]),
        previousRevision: v.intersect([
          RevisionLocationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about the application revision that was deployed to the deployment group before the most recent successful deployment.',
            ),
          ),
        ]),
        revision: v.intersect([
          RevisionLocationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about the location of stored application artifacts and the service from which to retrieve them.',
            ),
          ),
        ]),
        status: v.intersect([
          DeploymentStatusSchema,
          v.pipe(v.any(), v.description('The current state of the deployment as a whole.')),
        ]),
        errorInformation: v.intersect([
          ErrorInformationSchema,
          v.pipe(
            v.any(),
            v.description('Information about any error associated with this deployment.'),
          ),
        ]),
        createTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('A timestamp that indicates when the deployment was created.'),
          ),
        ]),
        startTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A timestamp that indicates when the deployment was deployed to the deployment group.</p> <p>In some cases, the reported value of the start time might be later than the complete time. This is due to differences in the clock settings of backend servers that participate in the deployment process.</p>',
            ),
          ),
        ]),
        completeTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('A timestamp that indicates when the deployment was complete.'),
          ),
        ]),
        deploymentOverview: v.intersect([
          DeploymentOverviewSchema,
          v.pipe(
            v.any(),
            v.description('A summary of the deployment status of the instances in the deployment.'),
          ),
        ]),
        description: v.intersect([
          DescriptionSchema,
          v.pipe(v.any(), v.description('A comment about the deployment.')),
        ]),
        creator: v.intersect([
          DeploymentCreatorSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The means by which the deployment was created:</p> <ul> <li> <p> <code>user</code>: A user created the deployment.</p> </li> <li> <p> <code>autoscaling</code>: Amazon EC2 Auto Scaling created the deployment.</p> </li> <li> <p> <code>codeDeployRollback</code>: A rollback process created the deployment.</p> </li> <li> <p> <code>CodeDeployAutoUpdate</code>: An auto-update process created the deployment when it detected outdated Amazon EC2 instances.</p> </li> </ul>',
            ),
          ),
        ]),
        ignoreApplicationStopFailures: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p> If true, then if an <code>ApplicationStop</code>, <code>BeforeBlockTraffic</code>, or <code>AfterBlockTraffic</code> deployment lifecycle event to an instance fails, then the deployment continues to the next deployment lifecycle event. For example, if <code>ApplicationStop</code> fails, the deployment continues with DownloadBundle. If <code>BeforeBlockTraffic</code> fails, the deployment continues with <code>BlockTraffic</code>. If <code>AfterBlockTraffic</code> fails, the deployment continues with <code>ApplicationStop</code>. </p> <p> If false or not specified, then if a lifecycle event fails during a deployment to an instance, that deployment fails. If deployment to that instance is part of an overall deployment and the number of healthy hosts is not less than the minimum number of healthy hosts, then a deployment to the next instance is attempted. </p> <p> During a deployment, the CodeDeploy agent runs the scripts specified for <code>ApplicationStop</code>, <code>BeforeBlockTraffic</code>, and <code>AfterBlockTraffic</code> in the AppSpec file from the previous successful deployment. (All other scripts are run from the AppSpec file in the current deployment.) If one of these scripts contains an error and does not run successfully, the deployment can fail. </p> <p> If the cause of the failure is a script from the last successful deployment that will never run successfully, create a new deployment and use <code>ignoreApplicationStopFailures</code> to specify that the <code>ApplicationStop</code>, <code>BeforeBlockTraffic</code>, and <code>AfterBlockTraffic</code> failures should be ignored. </p>',
            ),
          ),
        ]),
        autoRollbackConfiguration: v.intersect([
          AutoRollbackConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about the automatic rollback configuration associated with the deployment.',
            ),
          ),
        ]),
        updateOutdatedInstancesOnly: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether only instances that are not running the latest application revision are to be deployed to.',
            ),
          ),
        ]),
        rollbackInfo: v.intersect([
          RollbackInfoSchema,
          v.pipe(v.any(), v.description('Information about a deployment rollback.')),
        ]),
        deploymentStyle: v.intersect([
          DeploymentStyleSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about the type of deployment, either in-place or blue/green, you want to run and whether to route deployment traffic behind a load balancer.',
            ),
          ),
        ]),
        targetInstances: v.intersect([
          TargetInstancesSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about the instances that belong to the replacement environment in a blue/green deployment.',
            ),
          ),
        ]),
        instanceTerminationWaitTimeStarted: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              "Indicates whether the wait period set for the termination of instances in the original environment has started. Status is 'false' if the KEEP_ALIVE option is specified. Otherwise, 'true' as soon as the termination wait period starts.",
            ),
          ),
        ]),
        blueGreenDeploymentConfiguration: v.intersect([
          BlueGreenDeploymentConfigurationSchema,
          v.pipe(
            v.any(),
            v.description('Information about blue/green deployment options for this deployment.'),
          ),
        ]),
        loadBalancerInfo: v.intersect([
          LoadBalancerInfoSchema,
          v.pipe(
            v.any(),
            v.description('Information about the load balancer used in the deployment.'),
          ),
        ]),
        additionalDeploymentStatusInfo: v.intersect([
          AdditionalDeploymentStatusInfoSchema,
          v.pipe(
            v.any(),
            v.description(
              'Provides information about the results of a deployment, such as whether instances in the original environment in a blue/green deployment were not terminated.',
            ),
          ),
        ]),
        fileExistsBehavior: v.intersect([
          FileExistsBehaviorSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>Information about how CodeDeploy handles files that already exist in a deployment target location but weren't part of the previous successful deployment.</p> <ul> <li> <p> <code>DISALLOW</code>: The deployment fails. This is also the default behavior if no option is specified.</p> </li> <li> <p> <code>OVERWRITE</code>: The version of the file from the application revision currently being deployed replaces the version already on the instance.</p> </li> <li> <p> <code>RETAIN</code>: The version of the file already on the instance is kept and used as part of the new deployment.</p> </li> </ul>",
            ),
          ),
        ]),
        deploymentStatusMessages: v.intersect([
          DeploymentStatusMessageListSchema,
          v.pipe(
            v.any(),
            v.description('Messages that contain information about the status of a deployment.'),
          ),
        ]),
        computePlatform: v.intersect([
          ComputePlatformSchema,
          v.pipe(
            v.any(),
            v.description(
              'The destination platform type for the deployment (<code>Lambda</code>, <code>Server</code>, or <code>ECS</code>).',
            ),
          ),
        ]),
        externalId: v.intersect([
          ExternalIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The unique ID for an external resource (for example, a CloudFormation stack ID) that is linked to this deployment.',
            ),
          ),
        ]),
        relatedDeployments: RelatedDeploymentsSchema,
        overrideAlarmConfiguration: AlarmConfigurationSchema,
      }),
    ),
    v.description('Information about a deployment.'),
  ),
  v.metadata({ ref: 'DeploymentInfo' }),
)

export type DeploymentInfo = v.InferOutput<typeof DeploymentInfoSchema>

export const DeploymentsInfoListSchema = v.pipe(
  v.array(DeploymentInfoSchema),
  v.metadata({ ref: 'DeploymentsInfoList' }),
)

export type DeploymentsInfoList = v.InferOutput<typeof DeploymentsInfoListSchema>

export const BatchGetDeploymentsOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        deploymentsInfo: v.intersect([
          DeploymentsInfoListSchema,
          v.pipe(v.any(), v.description(' Information about the deployments. ')),
        ]),
      }),
    ),
    v.description(' Represents the output of a <code>BatchGetDeployments</code> operation. '),
  ),
  v.metadata({ ref: 'BatchGetDeploymentsOutput' }),
)

export type BatchGetDeploymentsOutput = v.InferOutput<typeof BatchGetDeploymentsOutputSchema>

export const BatchGetDeploymentsInputSchema = v.pipe(
  v.pipe(
    v.object({
      deploymentIds: v.intersect([
        DeploymentsListSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A list of deployment IDs, separated by spaces. The maximum number of deployment IDs you can specify is 25.',
          ),
        ),
      ]),
    }),
    v.description(' Represents the input of a <code>BatchGetDeployments</code> operation. '),
  ),
  v.metadata({ ref: 'BatchGetDeploymentsInput' }),
)

export type BatchGetDeploymentsInput = v.InferOutput<typeof BatchGetDeploymentsInputSchema>

export const IamSessionArnSchema = v.pipe(v.string(), v.metadata({ ref: 'IamSessionArn' }))

export type IamSessionArn = v.InferOutput<typeof IamSessionArnSchema>

export const IamUserArnSchema = v.pipe(v.string(), v.metadata({ ref: 'IamUserArn' }))

export type IamUserArn = v.InferOutput<typeof IamUserArnSchema>

export const InstanceArnSchema = v.pipe(v.string(), v.metadata({ ref: 'InstanceArn' }))

export type InstanceArn = v.InferOutput<typeof InstanceArnSchema>

export const InstanceInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        instanceName: v.intersect([
          InstanceNameSchema,
          v.pipe(v.any(), v.description('The name of the on-premises instance.')),
        ]),
        iamSessionArn: v.intersect([
          IamSessionArnSchema,
          v.pipe(
            v.any(),
            v.description('The ARN of the IAM session associated with the on-premises instance.'),
          ),
        ]),
        iamUserArn: v.intersect([
          IamUserArnSchema,
          v.pipe(
            v.any(),
            v.description('The IAM user ARN associated with the on-premises instance.'),
          ),
        ]),
        instanceArn: v.intersect([
          InstanceArnSchema,
          v.pipe(v.any(), v.description('The ARN of the on-premises instance.')),
        ]),
        registerTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The time at which the on-premises instance was registered.'),
          ),
        ]),
        deregisterTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'If the on-premises instance was deregistered, the time at which the on-premises instance was deregistered.',
            ),
          ),
        ]),
        tags: v.intersect([
          TagListSchema,
          v.pipe(
            v.any(),
            v.description('The tags currently associated with the on-premises instance.'),
          ),
        ]),
      }),
    ),
    v.description('Information about an on-premises instance.'),
  ),
  v.metadata({ ref: 'InstanceInfo' }),
)

export type InstanceInfo = v.InferOutput<typeof InstanceInfoSchema>

export const InstanceInfoListSchema = v.pipe(
  v.array(InstanceInfoSchema),
  v.metadata({ ref: 'InstanceInfoList' }),
)

export type InstanceInfoList = v.InferOutput<typeof InstanceInfoListSchema>

export const BatchGetOnPremisesInstancesOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        instanceInfos: v.intersect([
          InstanceInfoListSchema,
          v.pipe(v.any(), v.description('Information about the on-premises instances.')),
        ]),
      }),
    ),
    v.description('Represents the output of a <code>BatchGetOnPremisesInstances</code> operation.'),
  ),
  v.metadata({ ref: 'BatchGetOnPremisesInstancesOutput' }),
)

export type BatchGetOnPremisesInstancesOutput = v.InferOutput<
  typeof BatchGetOnPremisesInstancesOutputSchema
>

export const BatchGetOnPremisesInstancesInputSchema = v.pipe(
  v.pipe(
    v.object({
      instanceNames: v.intersect([
        InstanceNameListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The names of the on-premises instances about which to get information. The maximum number of instance names you can specify is 25.',
          ),
        ),
      ]),
    }),
    v.description('Represents the input of a <code>BatchGetOnPremisesInstances</code> operation.'),
  ),
  v.metadata({ ref: 'BatchGetOnPremisesInstancesInput' }),
)

export type BatchGetOnPremisesInstancesInput = v.InferOutput<
  typeof BatchGetOnPremisesInstancesInputSchema
>

export const DeploymentWaitTypeSchema = v.pipe(
  v.picklist(['READY_WAIT', 'TERMINATION_WAIT']),
  v.metadata({ ref: 'DeploymentWaitType' }),
)

export type DeploymentWaitType = v.InferOutput<typeof DeploymentWaitTypeSchema>

export const ContinueDeploymentInputSchema = v.pipe(
  v.partial(
    v.object({
      deploymentId: v.intersect([
        DeploymentIdSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The unique ID of a blue/green deployment for which you want to start rerouting traffic to the replacement environment. ',
          ),
        ),
      ]),
      deploymentWaitType: v.intersect([
        DeploymentWaitTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            " The status of the deployment's waiting period. <code>READY_WAIT</code> indicates that the deployment is ready to start shifting traffic. <code>TERMINATION_WAIT</code> indicates that the traffic is shifted, but the original target is not terminated. ",
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ContinueDeploymentInput' }),
)

export type ContinueDeploymentInput = v.InferOutput<typeof ContinueDeploymentInputSchema>

export const DeploymentAlreadyCompletedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'DeploymentAlreadyCompletedException' }),
)

export type DeploymentAlreadyCompletedException = v.InferOutput<
  typeof DeploymentAlreadyCompletedExceptionSchema
>

export const DeploymentIsNotInReadyStateExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'DeploymentIsNotInReadyStateException' }),
)

export type DeploymentIsNotInReadyStateException = v.InferOutput<
  typeof DeploymentIsNotInReadyStateExceptionSchema
>

export const UnsupportedActionForDeploymentTypeExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'UnsupportedActionForDeploymentTypeException' }),
)

export type UnsupportedActionForDeploymentTypeException = v.InferOutput<
  typeof UnsupportedActionForDeploymentTypeExceptionSchema
>

export const InvalidDeploymentWaitTypeExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidDeploymentWaitTypeException' }),
)

export type InvalidDeploymentWaitTypeException = v.InferOutput<
  typeof InvalidDeploymentWaitTypeExceptionSchema
>

export const InvalidDeploymentStatusExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidDeploymentStatusException' }),
)

export type InvalidDeploymentStatusException = v.InferOutput<
  typeof InvalidDeploymentStatusExceptionSchema
>

export const CreateApplicationOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        applicationId: v.intersect([
          ApplicationIdSchema,
          v.pipe(v.any(), v.description('A unique application ID.')),
        ]),
      }),
    ),
    v.description('Represents the output of a <code>CreateApplication</code> operation.'),
  ),
  v.metadata({ ref: 'CreateApplicationOutput' }),
)

export type CreateApplicationOutput = v.InferOutput<typeof CreateApplicationOutputSchema>

export const CreateApplicationInputSchema = v.pipe(
  v.pipe(
    v.object({
      applicationName: v.intersect([
        ApplicationNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the application. This name must be unique with the applicable IAM or Amazon Web Services account.',
          ),
        ),
      ]),
      computePlatform: v.optional(
        v.intersect([
          ComputePlatformSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The destination platform type for the deployment (<code>Lambda</code>, <code>Server</code>, or <code>ECS</code>).',
            ),
          ),
        ]),
      ),
      tags: v.optional(
        v.intersect([
          TagListSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The metadata that you apply to CodeDeploy applications to help you organize and categorize them. Each tag consists of a key and an optional value, both of which you define. ',
            ),
          ),
        ]),
      ),
    }),
    v.description('Represents the input of a <code>CreateApplication</code> operation.'),
  ),
  v.metadata({ ref: 'CreateApplicationInput' }),
)

export type CreateApplicationInput = v.InferOutput<typeof CreateApplicationInputSchema>

export const ApplicationAlreadyExistsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ApplicationAlreadyExistsException' }),
)

export type ApplicationAlreadyExistsException = v.InferOutput<
  typeof ApplicationAlreadyExistsExceptionSchema
>

export const ApplicationLimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ApplicationLimitExceededException' }),
)

export type ApplicationLimitExceededException = v.InferOutput<
  typeof ApplicationLimitExceededExceptionSchema
>

export const InvalidTagsToAddExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidTagsToAddException' }),
)

export type InvalidTagsToAddException = v.InferOutput<typeof InvalidTagsToAddExceptionSchema>

export const CreateDeploymentOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        deploymentId: v.intersect([
          DeploymentIdSchema,
          v.pipe(v.any(), v.description(' The unique ID of a deployment. ')),
        ]),
      }),
    ),
    v.description(' Represents the output of a <code>CreateDeployment</code> operation. '),
  ),
  v.metadata({ ref: 'CreateDeploymentOutput' }),
)

export type CreateDeploymentOutput = v.InferOutput<typeof CreateDeploymentOutputSchema>

export const CreateDeploymentInputSchema = v.pipe(
  v.pipe(
    v.object({
      applicationName: v.intersect([
        ApplicationNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of an CodeDeploy application associated with the IAM user or Amazon Web Services account.',
          ),
        ),
      ]),
      deploymentGroupName: v.optional(
        v.intersect([
          DeploymentGroupNameSchema,
          v.pipe(v.any(), v.description('The name of the deployment group.')),
        ]),
      ),
      revision: v.optional(
        v.intersect([
          RevisionLocationSchema,
          v.pipe(v.any(), v.description(' The type and location of the revision to deploy. ')),
        ]),
      ),
      deploymentConfigName: v.optional(
        v.intersect([
          DeploymentConfigNameSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The name of a deployment configuration associated with the IAM user or Amazon Web Services account.</p> <p>If not specified, the value configured in the deployment group is used as the default. If the deployment group does not have a deployment configuration associated with it, <code>CodeDeployDefault</code>.<code>OneAtATime</code> is used by default.</p>',
            ),
          ),
        ]),
      ),
      description: v.optional(
        v.intersect([
          DescriptionSchema,
          v.pipe(v.any(), v.description('A comment about the deployment.')),
        ]),
      ),
      ignoreApplicationStopFailures: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p> If true, then if an <code>ApplicationStop</code>, <code>BeforeBlockTraffic</code>, or <code>AfterBlockTraffic</code> deployment lifecycle event to an instance fails, then the deployment continues to the next deployment lifecycle event. For example, if <code>ApplicationStop</code> fails, the deployment continues with <code>DownloadBundle</code>. If <code>BeforeBlockTraffic</code> fails, the deployment continues with <code>BlockTraffic</code>. If <code>AfterBlockTraffic</code> fails, the deployment continues with <code>ApplicationStop</code>. </p> <p> If false or not specified, then if a lifecycle event fails during a deployment to an instance, that deployment fails. If deployment to that instance is part of an overall deployment and the number of healthy hosts is not less than the minimum number of healthy hosts, then a deployment to the next instance is attempted. </p> <p> During a deployment, the CodeDeploy agent runs the scripts specified for <code>ApplicationStop</code>, <code>BeforeBlockTraffic</code>, and <code>AfterBlockTraffic</code> in the AppSpec file from the previous successful deployment. (All other scripts are run from the AppSpec file in the current deployment.) If one of these scripts contains an error and does not run successfully, the deployment can fail. </p> <p> If the cause of the failure is a script from the last successful deployment that will never run successfully, create a new deployment and use <code>ignoreApplicationStopFailures</code> to specify that the <code>ApplicationStop</code>, <code>BeforeBlockTraffic</code>, and <code>AfterBlockTraffic</code> failures should be ignored. </p>',
            ),
          ),
        ]),
      ),
      targetInstances: v.optional(
        v.intersect([
          TargetInstancesSchema,
          v.pipe(
            v.any(),
            v.description(
              ' Information about the instances that belong to the replacement environment in a blue/green deployment. ',
            ),
          ),
        ]),
      ),
      autoRollbackConfiguration: v.optional(
        v.intersect([
          AutoRollbackConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Configuration information for an automatic rollback that is added when a deployment is created.',
            ),
          ),
        ]),
      ),
      updateOutdatedInstancesOnly: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              ' Indicates whether to deploy to all instances or only to instances that are not running the latest application revision. ',
            ),
          ),
        ]),
      ),
      fileExistsBehavior: v.optional(
        v.intersect([
          FileExistsBehaviorSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>Information about how CodeDeploy handles files that already exist in a deployment target location but weren't part of the previous successful deployment.</p> <p>The <code>fileExistsBehavior</code> parameter takes any of the following values:</p> <ul> <li> <p>DISALLOW: The deployment fails. This is also the default behavior if no option is specified.</p> </li> <li> <p>OVERWRITE: The version of the file from the application revision currently being deployed replaces the version already on the instance.</p> </li> <li> <p>RETAIN: The version of the file already on the instance is kept and used as part of the new deployment.</p> </li> </ul>",
            ),
          ),
        ]),
      ),
      overrideAlarmConfiguration: v.optional(
        v.intersect([
          AlarmConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Allows you to specify information about alarms associated with a deployment. The alarm configuration that you specify here will override the alarm configuration at the deployment group level. Consider overriding the alarm configuration if you have set up alarms at the deployment group level that are causing deployment failures. In this case, you would call <code>CreateDeployment</code> to create a new deployment that uses a previous application revision that is known to work, and set its alarm configuration to turn off alarm polling. Turning off alarm polling ensures that the new deployment proceeds without being blocked by the alarm that was generated by the previous, failed, deployment.</p> <note> <p>If you specify an <code>overrideAlarmConfiguration</code>, you need the <code>UpdateDeploymentGroup</code> IAM permission when calling <code>CreateDeployment</code>.</p> </note>',
            ),
          ),
        ]),
      ),
    }),
    v.description('Represents the input of a <code>CreateDeployment</code> operation.'),
  ),
  v.metadata({ ref: 'CreateDeploymentInput' }),
)

export type CreateDeploymentInput = v.InferOutput<typeof CreateDeploymentInputSchema>

export const DeploymentGroupDoesNotExistExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'DeploymentGroupDoesNotExistException' }),
)

export type DeploymentGroupDoesNotExistException = v.InferOutput<
  typeof DeploymentGroupDoesNotExistExceptionSchema
>

export const RevisionDoesNotExistExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'RevisionDoesNotExistException' }),
)

export type RevisionDoesNotExistException = v.InferOutput<
  typeof RevisionDoesNotExistExceptionSchema
>

export const InvalidDeploymentConfigNameExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidDeploymentConfigNameException' }),
)

export type InvalidDeploymentConfigNameException = v.InferOutput<
  typeof InvalidDeploymentConfigNameExceptionSchema
>

export const DescriptionTooLongExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'DescriptionTooLongException' }),
)

export type DescriptionTooLongException = v.InferOutput<typeof DescriptionTooLongExceptionSchema>

export const DeploymentLimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'DeploymentLimitExceededException' }),
)

export type DeploymentLimitExceededException = v.InferOutput<
  typeof DeploymentLimitExceededExceptionSchema
>

export const InvalidTargetInstancesExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidTargetInstancesException' }),
)

export type InvalidTargetInstancesException = v.InferOutput<
  typeof InvalidTargetInstancesExceptionSchema
>

export const InvalidAlarmConfigExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidAlarmConfigException' }),
)

export type InvalidAlarmConfigException = v.InferOutput<typeof InvalidAlarmConfigExceptionSchema>

export const AlarmsLimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AlarmsLimitExceededException' }),
)

export type AlarmsLimitExceededException = v.InferOutput<typeof AlarmsLimitExceededExceptionSchema>

export const InvalidAutoRollbackConfigExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidAutoRollbackConfigException' }),
)

export type InvalidAutoRollbackConfigException = v.InferOutput<
  typeof InvalidAutoRollbackConfigExceptionSchema
>

export const InvalidLoadBalancerInfoExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidLoadBalancerInfoException' }),
)

export type InvalidLoadBalancerInfoException = v.InferOutput<
  typeof InvalidLoadBalancerInfoExceptionSchema
>

export const InvalidFileExistsBehaviorExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidFileExistsBehaviorException' }),
)

export type InvalidFileExistsBehaviorException = v.InferOutput<
  typeof InvalidFileExistsBehaviorExceptionSchema
>

export const InvalidRoleExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidRoleException' }),
)

export type InvalidRoleException = v.InferOutput<typeof InvalidRoleExceptionSchema>

export const InvalidAutoScalingGroupExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidAutoScalingGroupException' }),
)

export type InvalidAutoScalingGroupException = v.InferOutput<
  typeof InvalidAutoScalingGroupExceptionSchema
>

export const ThrottlingExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ThrottlingException' }))

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const InvalidUpdateOutdatedInstancesOnlyValueExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidUpdateOutdatedInstancesOnlyValueException' }),
)

export type InvalidUpdateOutdatedInstancesOnlyValueException = v.InferOutput<
  typeof InvalidUpdateOutdatedInstancesOnlyValueExceptionSchema
>

export const InvalidIgnoreApplicationStopFailuresValueExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidIgnoreApplicationStopFailuresValueException' }),
)

export type InvalidIgnoreApplicationStopFailuresValueException = v.InferOutput<
  typeof InvalidIgnoreApplicationStopFailuresValueExceptionSchema
>

export const InvalidGitHubAccountTokenExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidGitHubAccountTokenException' }),
)

export type InvalidGitHubAccountTokenException = v.InferOutput<
  typeof InvalidGitHubAccountTokenExceptionSchema
>

export const InvalidTrafficRoutingConfigurationExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidTrafficRoutingConfigurationException' }),
)

export type InvalidTrafficRoutingConfigurationException = v.InferOutput<
  typeof InvalidTrafficRoutingConfigurationExceptionSchema
>

export const DeploymentConfigIdSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'DeploymentConfigId' }),
)

export type DeploymentConfigId = v.InferOutput<typeof DeploymentConfigIdSchema>

export const CreateDeploymentConfigOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        deploymentConfigId: v.intersect([
          DeploymentConfigIdSchema,
          v.pipe(v.any(), v.description('A unique deployment configuration ID.')),
        ]),
      }),
    ),
    v.description('Represents the output of a <code>CreateDeploymentConfig</code> operation.'),
  ),
  v.metadata({ ref: 'CreateDeploymentConfigOutput' }),
)

export type CreateDeploymentConfigOutput = v.InferOutput<typeof CreateDeploymentConfigOutputSchema>

export const MinimumHealthyHostsTypeSchema = v.pipe(
  v.picklist(['HOST_COUNT', 'FLEET_PERCENT']),
  v.metadata({ ref: 'MinimumHealthyHostsType' }),
)

export type MinimumHealthyHostsType = v.InferOutput<typeof MinimumHealthyHostsTypeSchema>

export const MinimumHealthyHostsValueSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'MinimumHealthyHostsValue' }),
)

export type MinimumHealthyHostsValue = v.InferOutput<typeof MinimumHealthyHostsValueSchema>

export const MinimumHealthyHostsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        type: v.intersect([
          MinimumHealthyHostsTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The minimum healthy instance type:</p> <ul> <li> <p> <code>HOST_COUNT</code>: The minimum number of healthy instances as an absolute value.</p> </li> <li> <p> <code>FLEET_PERCENT</code>: The minimum number of healthy instances as a percentage of the total number of instances in the deployment.</p> </li> </ul> <p>In an example of nine instances, if a HOST_COUNT of six is specified, deploy to up to three instances at a time. The deployment is successful if six or more instances are deployed to successfully. Otherwise, the deployment fails. If a FLEET_PERCENT of 40 is specified, deploy to up to five instances at a time. The deployment is successful if four or more instances are deployed to successfully. Otherwise, the deployment fails.</p> <note> <p>In a call to the <code>GetDeploymentConfig</code>, CodeDeployDefault.OneAtATime returns a minimum healthy instance type of MOST_CONCURRENCY and a value of 1. This means a deployment to only one instance at a time. (You cannot set the type to MOST_CONCURRENCY, only to HOST_COUNT or FLEET_PERCENT.) In addition, with CodeDeployDefault.OneAtATime, CodeDeploy attempts to ensure that all instances but one are kept in a healthy state during the deployment. Although this allows one instance at a time to be taken offline for a new deployment, it also means that if the deployment to the last instance fails, the overall deployment is still successful.</p> </note> <p>For more information, see <a href="https://docs.aws.amazon.com/codedeploy/latest/userguide/instances-health.html">CodeDeploy Instance Health</a> in the <i>CodeDeploy User Guide</i>.</p>',
            ),
          ),
        ]),
        value: v.intersect([
          MinimumHealthyHostsValueSchema,
          v.pipe(v.any(), v.description('The minimum healthy instance value.')),
        ]),
      }),
    ),
    v.description('Information about minimum healthy instance.'),
  ),
  v.metadata({ ref: 'MinimumHealthyHosts' }),
)

export type MinimumHealthyHosts = v.InferOutput<typeof MinimumHealthyHostsSchema>

export const TrafficRoutingTypeSchema = v.pipe(
  v.picklist(['TimeBasedCanary', 'TimeBasedLinear', 'AllAtOnce']),
  v.metadata({ ref: 'TrafficRoutingType' }),
)

export type TrafficRoutingType = v.InferOutput<typeof TrafficRoutingTypeSchema>

export const PercentageSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'Percentage' }),
)

export type Percentage = v.InferOutput<typeof PercentageSchema>

export const WaitTimeInMinsSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'WaitTimeInMins' }),
)

export type WaitTimeInMins = v.InferOutput<typeof WaitTimeInMinsSchema>

export const TimeBasedCanarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        canaryPercentage: v.intersect([
          PercentageSchema,
          v.pipe(
            v.any(),
            v.description(
              'The percentage of traffic to shift in the first increment of a <code>TimeBasedCanary</code> deployment.',
            ),
          ),
        ]),
        canaryInterval: v.intersect([
          WaitTimeInMinsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of minutes between the first and second traffic shifts of a <code>TimeBasedCanary</code> deployment.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      "A configuration that shifts traffic from one version of a Lambda function or Amazon ECS task set to another in two increments. The original and target Lambda function versions or ECS task sets are specified in the deployment's AppSpec file.",
    ),
  ),
  v.metadata({ ref: 'TimeBasedCanary' }),
)

export type TimeBasedCanary = v.InferOutput<typeof TimeBasedCanarySchema>

export const TimeBasedLinearSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        linearPercentage: v.intersect([
          PercentageSchema,
          v.pipe(
            v.any(),
            v.description(
              'The percentage of traffic that is shifted at the start of each increment of a <code>TimeBasedLinear</code> deployment.',
            ),
          ),
        ]),
        linearInterval: v.intersect([
          WaitTimeInMinsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of minutes between each incremental traffic shift of a <code>TimeBasedLinear</code> deployment.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      "A configuration that shifts traffic from one version of a Lambda function or ECS task set to another in equal increments, with an equal number of minutes between each increment. The original and target Lambda function versions or ECS task sets are specified in the deployment's AppSpec file.",
    ),
  ),
  v.metadata({ ref: 'TimeBasedLinear' }),
)

export type TimeBasedLinear = v.InferOutput<typeof TimeBasedLinearSchema>

export const TrafficRoutingConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        type: v.intersect([
          TrafficRoutingTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The type of traffic shifting (<code>TimeBasedCanary</code> or <code>TimeBasedLinear</code>) used by a deployment configuration.',
            ),
          ),
        ]),
        timeBasedCanary: v.intersect([
          TimeBasedCanarySchema,
          v.pipe(
            v.any(),
            v.description(
              "A configuration that shifts traffic from one version of a Lambda function or ECS task set to another in two increments. The original and target Lambda function versions or ECS task sets are specified in the deployment's AppSpec file.",
            ),
          ),
        ]),
        timeBasedLinear: v.intersect([
          TimeBasedLinearSchema,
          v.pipe(
            v.any(),
            v.description(
              "A configuration that shifts traffic from one version of a Lambda function or Amazon ECS task set to another in equal increments, with an equal number of minutes between each increment. The original and target Lambda function versions or Amazon ECS task sets are specified in the deployment's AppSpec file.",
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The configuration that specifies how traffic is shifted from one version of a Lambda function to another version during an Lambda deployment, or from one Amazon ECS task set to another during an Amazon ECS deployment.',
    ),
  ),
  v.metadata({ ref: 'TrafficRoutingConfig' }),
)

export type TrafficRoutingConfig = v.InferOutput<typeof TrafficRoutingConfigSchema>

export const CreateDeploymentConfigInputSchema = v.pipe(
  v.pipe(
    v.object({
      deploymentConfigName: v.intersect([
        DeploymentConfigNameSchema,
        v.pipe(v.any(), v.description('The name of the deployment configuration to create.')),
      ]),
      minimumHealthyHosts: v.optional(
        v.intersect([
          MinimumHealthyHostsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The minimum number of healthy instances that should be available at any time during the deployment. There are two parameters expected in the input: type and value.</p> <p>The type parameter takes either of the following values:</p> <ul> <li> <p>HOST_COUNT: The value parameter represents the minimum number of healthy instances as an absolute value.</p> </li> <li> <p>FLEET_PERCENT: The value parameter represents the minimum number of healthy instances as a percentage of the total number of instances in the deployment. If you specify FLEET_PERCENT, at the start of the deployment, CodeDeploy converts the percentage to the equivalent number of instances and rounds up fractional instances.</p> </li> </ul> <p>The value parameter takes an integer.</p> <p>For example, to set a minimum of 95% healthy instance, specify a type of FLEET_PERCENT and a value of 95.</p>',
            ),
          ),
        ]),
      ),
      trafficRoutingConfig: v.optional(
        v.intersect([
          TrafficRoutingConfigSchema,
          v.pipe(
            v.any(),
            v.description('The configuration that specifies how the deployment traffic is routed.'),
          ),
        ]),
      ),
      computePlatform: v.optional(
        v.intersect([
          ComputePlatformSchema,
          v.pipe(
            v.any(),
            v.description(
              'The destination platform type for the deployment (<code>Lambda</code>, <code>Server</code>, or <code>ECS</code>).',
            ),
          ),
        ]),
      ),
    }),
    v.description('Represents the input of a <code>CreateDeploymentConfig</code> operation.'),
  ),
  v.metadata({ ref: 'CreateDeploymentConfigInput' }),
)

export type CreateDeploymentConfigInput = v.InferOutput<typeof CreateDeploymentConfigInputSchema>

export const DeploymentConfigNameRequiredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'DeploymentConfigNameRequiredException' }),
)

export type DeploymentConfigNameRequiredException = v.InferOutput<
  typeof DeploymentConfigNameRequiredExceptionSchema
>

export const DeploymentConfigAlreadyExistsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'DeploymentConfigAlreadyExistsException' }),
)

export type DeploymentConfigAlreadyExistsException = v.InferOutput<
  typeof DeploymentConfigAlreadyExistsExceptionSchema
>

export const InvalidMinimumHealthyHostValueExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidMinimumHealthyHostValueException' }),
)

export type InvalidMinimumHealthyHostValueException = v.InferOutput<
  typeof InvalidMinimumHealthyHostValueExceptionSchema
>

export const DeploymentConfigLimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'DeploymentConfigLimitExceededException' }),
)

export type DeploymentConfigLimitExceededException = v.InferOutput<
  typeof DeploymentConfigLimitExceededExceptionSchema
>

export const CreateDeploymentGroupOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        deploymentGroupId: v.intersect([
          DeploymentGroupIdSchema,
          v.pipe(v.any(), v.description('A unique deployment group ID.')),
        ]),
      }),
    ),
    v.description('Represents the output of a <code>CreateDeploymentGroup</code> operation.'),
  ),
  v.metadata({ ref: 'CreateDeploymentGroupOutput' }),
)

export type CreateDeploymentGroupOutput = v.InferOutput<typeof CreateDeploymentGroupOutputSchema>

export const CreateDeploymentGroupInputSchema = v.pipe(
  v.pipe(
    v.object({
      applicationName: v.intersect([
        ApplicationNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of an CodeDeploy application associated with the IAM user or Amazon Web Services account.',
          ),
        ),
      ]),
      deploymentGroupName: v.intersect([
        DeploymentGroupNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of a new deployment group for the specified application.'),
        ),
      ]),
      deploymentConfigName: v.optional(
        v.intersect([
          DeploymentConfigNameSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>If specified, the deployment configuration name can be either one of the predefined configurations provided with CodeDeploy or a custom deployment configuration that you create by calling the create deployment configuration operation.</p> <p> <code>CodeDeployDefault.OneAtATime</code> is the default deployment configuration. It is used if a configuration isn\'t specified for the deployment or deployment group.</p> <p>For more information about the predefined deployment configurations in CodeDeploy, see <a href="https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html">Working with Deployment Configurations in CodeDeploy</a> in the <i>CodeDeploy User Guide</i>.</p>',
            ),
          ),
        ]),
      ),
      ec2TagFilters: v.optional(
        v.intersect([
          EC2TagFilterListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon EC2 tags on which to filter. The deployment group includes Amazon EC2 instances with any of the specified tags. Cannot be used in the same call as ec2TagSet.',
            ),
          ),
        ]),
      ),
      onPremisesInstanceTagFilters: v.optional(
        v.intersect([
          TagFilterListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The on-premises instance tags on which to filter. The deployment group includes on-premises instances with any of the specified tags. Cannot be used in the same call as <code>OnPremisesTagSet</code>.',
            ),
          ),
        ]),
      ),
      autoScalingGroups: v.optional(
        v.intersect([
          AutoScalingGroupNameListSchema,
          v.pipe(v.any(), v.description('A list of associated Amazon EC2 Auto Scaling groups.')),
        ]),
      ),
      serviceRoleArn: v.intersect([
        RoleSchema,
        v.pipe(
          v.any(),
          v.description(
            "A service role Amazon Resource Name (ARN) that allows CodeDeploy to act on the user's behalf when interacting with Amazon Web Services services.",
          ),
        ),
      ]),
      triggerConfigurations: v.optional(
        v.intersect([
          TriggerConfigListSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about triggers to create when the deployment group is created. For examples, see <a href="https://docs.aws.amazon.com/codedeploy/latest/userguide/how-to-notify-sns.html">Create a Trigger for an CodeDeploy Event</a> in the <i>CodeDeploy User Guide</i>.',
            ),
          ),
        ]),
      ),
      alarmConfiguration: v.optional(
        v.intersect([
          AlarmConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information to add about Amazon CloudWatch alarms when the deployment group is created.',
            ),
          ),
        ]),
      ),
      autoRollbackConfiguration: v.optional(
        v.intersect([
          AutoRollbackConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Configuration information for an automatic rollback that is added when a deployment group is created.',
            ),
          ),
        ]),
      ),
      outdatedInstancesStrategy: v.optional(
        v.intersect([
          OutdatedInstancesStrategySchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>Indicates what happens when new Amazon EC2 instances are launched mid-deployment and do not receive the deployed application revision.</p> <p>If this option is set to <code>UPDATE</code> or is unspecified, CodeDeploy initiates one or more 'auto-update outdated instances' deployments to apply the deployed application revision to the new Amazon EC2 instances.</p> <p>If this option is set to <code>IGNORE</code>, CodeDeploy does not initiate a deployment to update the new Amazon EC2 instances. This may result in instances having different revisions.</p>",
            ),
          ),
        ]),
      ),
      deploymentStyle: v.optional(
        v.intersect([
          DeploymentStyleSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about the type of deployment, in-place or blue/green, that you want to run and whether to route deployment traffic behind a load balancer.',
            ),
          ),
        ]),
      ),
      blueGreenDeploymentConfiguration: v.optional(
        v.intersect([
          BlueGreenDeploymentConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about blue/green deployment options for a deployment group.',
            ),
          ),
        ]),
      ),
      loadBalancerInfo: v.optional(
        v.intersect([
          LoadBalancerInfoSchema,
          v.pipe(
            v.any(),
            v.description('Information about the load balancer used in a deployment.'),
          ),
        ]),
      ),
      ec2TagSet: v.optional(
        v.intersect([
          EC2TagSetSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about groups of tags applied to Amazon EC2 instances. The deployment group includes only Amazon EC2 instances identified by all the tag groups. Cannot be used in the same call as <code>ec2TagFilters</code>.',
            ),
          ),
        ]),
      ),
      ecsServices: v.optional(
        v.intersect([
          ECSServiceListSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The target Amazon ECS services in the deployment group. This applies only to deployment groups that use the Amazon ECS compute platform. A target Amazon ECS service is specified as an Amazon ECS cluster and service name pair using the format <code>&lt;clustername&gt;:&lt;servicename&gt;</code>. ',
            ),
          ),
        ]),
      ),
      onPremisesTagSet: v.optional(
        v.intersect([
          OnPremisesTagSetSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about groups of tags applied to on-premises instances. The deployment group includes only on-premises instances identified by all of the tag groups. Cannot be used in the same call as <code>onPremisesInstanceTagFilters</code>.',
            ),
          ),
        ]),
      ),
      tags: v.optional(
        v.intersect([
          TagListSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The metadata that you apply to CodeDeploy deployment groups to help you organize and categorize them. Each tag consists of a key and an optional value, both of which you define. ',
            ),
          ),
        ]),
      ),
    }),
    v.description('Represents the input of a <code>CreateDeploymentGroup</code> operation.'),
  ),
  v.metadata({ ref: 'CreateDeploymentGroupInput' }),
)

export type CreateDeploymentGroupInput = v.InferOutput<typeof CreateDeploymentGroupInputSchema>

export const DeploymentGroupAlreadyExistsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'DeploymentGroupAlreadyExistsException' }),
)

export type DeploymentGroupAlreadyExistsException = v.InferOutput<
  typeof DeploymentGroupAlreadyExistsExceptionSchema
>

export const InvalidEC2TagExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidEC2TagException' }),
)

export type InvalidEC2TagException = v.InferOutput<typeof InvalidEC2TagExceptionSchema>

export const RoleRequiredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'RoleRequiredException' }),
)

export type RoleRequiredException = v.InferOutput<typeof RoleRequiredExceptionSchema>

export const DeploymentGroupLimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'DeploymentGroupLimitExceededException' }),
)

export type DeploymentGroupLimitExceededException = v.InferOutput<
  typeof DeploymentGroupLimitExceededExceptionSchema
>

export const LifecycleHookLimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'LifecycleHookLimitExceededException' }),
)

export type LifecycleHookLimitExceededException = v.InferOutput<
  typeof LifecycleHookLimitExceededExceptionSchema
>

export const InvalidTriggerConfigExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidTriggerConfigException' }),
)

export type InvalidTriggerConfigException = v.InferOutput<
  typeof InvalidTriggerConfigExceptionSchema
>

export const TriggerTargetsLimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TriggerTargetsLimitExceededException' }),
)

export type TriggerTargetsLimitExceededException = v.InferOutput<
  typeof TriggerTargetsLimitExceededExceptionSchema
>

export const InvalidDeploymentStyleExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidDeploymentStyleException' }),
)

export type InvalidDeploymentStyleException = v.InferOutput<
  typeof InvalidDeploymentStyleExceptionSchema
>

export const InvalidBlueGreenDeploymentConfigurationExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidBlueGreenDeploymentConfigurationException' }),
)

export type InvalidBlueGreenDeploymentConfigurationException = v.InferOutput<
  typeof InvalidBlueGreenDeploymentConfigurationExceptionSchema
>

export const InvalidEC2TagCombinationExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidEC2TagCombinationException' }),
)

export type InvalidEC2TagCombinationException = v.InferOutput<
  typeof InvalidEC2TagCombinationExceptionSchema
>

export const InvalidOnPremisesTagCombinationExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidOnPremisesTagCombinationException' }),
)

export type InvalidOnPremisesTagCombinationException = v.InferOutput<
  typeof InvalidOnPremisesTagCombinationExceptionSchema
>

export const TagSetListLimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TagSetListLimitExceededException' }),
)

export type TagSetListLimitExceededException = v.InferOutput<
  typeof TagSetListLimitExceededExceptionSchema
>

export const InvalidInputExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidInputException' }),
)

export type InvalidInputException = v.InferOutput<typeof InvalidInputExceptionSchema>

export const InvalidECSServiceExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidECSServiceException' }),
)

export type InvalidECSServiceException = v.InferOutput<typeof InvalidECSServiceExceptionSchema>

export const InvalidTargetGroupPairExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidTargetGroupPairException' }),
)

export type InvalidTargetGroupPairException = v.InferOutput<
  typeof InvalidTargetGroupPairExceptionSchema
>

export const ECSServiceMappingLimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ECSServiceMappingLimitExceededException' }),
)

export type ECSServiceMappingLimitExceededException = v.InferOutput<
  typeof ECSServiceMappingLimitExceededExceptionSchema
>

export const DeleteApplicationInputSchema = v.pipe(
  v.pipe(
    v.object({
      applicationName: v.intersect([
        ApplicationNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of an CodeDeploy application associated with the IAM user or Amazon Web Services account.',
          ),
        ),
      ]),
    }),
    v.description('Represents the input of a <code>DeleteApplication</code> operation.'),
  ),
  v.metadata({ ref: 'DeleteApplicationInput' }),
)

export type DeleteApplicationInput = v.InferOutput<typeof DeleteApplicationInputSchema>

export const DeleteDeploymentConfigInputSchema = v.pipe(
  v.pipe(
    v.object({
      deploymentConfigName: v.intersect([
        DeploymentConfigNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of a deployment configuration associated with the IAM user or Amazon Web Services account.',
          ),
        ),
      ]),
    }),
    v.description('Represents the input of a <code>DeleteDeploymentConfig</code> operation.'),
  ),
  v.metadata({ ref: 'DeleteDeploymentConfigInput' }),
)

export type DeleteDeploymentConfigInput = v.InferOutput<typeof DeleteDeploymentConfigInputSchema>

export const DeploymentConfigInUseExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'DeploymentConfigInUseException' }),
)

export type DeploymentConfigInUseException = v.InferOutput<
  typeof DeploymentConfigInUseExceptionSchema
>

export const InvalidOperationExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidOperationException' }),
)

export type InvalidOperationException = v.InferOutput<typeof InvalidOperationExceptionSchema>

export const DeleteDeploymentGroupOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        hooksNotCleanedUp: v.intersect([
          AutoScalingGroupListSchema,
          v.pipe(
            v.any(),
            v.description(
              'If the output contains no data, and the corresponding deployment group contained at least one Auto Scaling group, CodeDeploy successfully removed all corresponding Auto Scaling lifecycle event hooks from the Amazon EC2 instances in the Auto Scaling group. If the output contains data, CodeDeploy could not remove some Auto Scaling lifecycle event hooks from the Amazon EC2 instances in the Auto Scaling group.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents the output of a <code>DeleteDeploymentGroup</code> operation.'),
  ),
  v.metadata({ ref: 'DeleteDeploymentGroupOutput' }),
)

export type DeleteDeploymentGroupOutput = v.InferOutput<typeof DeleteDeploymentGroupOutputSchema>

export const DeleteDeploymentGroupInputSchema = v.pipe(
  v.pipe(
    v.object({
      applicationName: v.intersect([
        ApplicationNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of an CodeDeploy application associated with the IAM user or Amazon Web Services account.',
          ),
        ),
      ]),
      deploymentGroupName: v.intersect([
        DeploymentGroupNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of a deployment group for the specified application.'),
        ),
      ]),
    }),
    v.description('Represents the input of a <code>DeleteDeploymentGroup</code> operation.'),
  ),
  v.metadata({ ref: 'DeleteDeploymentGroupInput' }),
)

export type DeleteDeploymentGroupInput = v.InferOutput<typeof DeleteDeploymentGroupInputSchema>

export const DeleteGitHubAccountTokenOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        tokenName: v.intersect([
          GitHubAccountTokenNameSchema,
          v.pipe(
            v.any(),
            v.description('The name of the GitHub account connection that was deleted.'),
          ),
        ]),
      }),
    ),
    v.description('Represents the output of a <code>DeleteGitHubAccountToken</code> operation.'),
  ),
  v.metadata({ ref: 'DeleteGitHubAccountTokenOutput' }),
)

export type DeleteGitHubAccountTokenOutput = v.InferOutput<
  typeof DeleteGitHubAccountTokenOutputSchema
>

export const DeleteGitHubAccountTokenInputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        tokenName: v.intersect([
          GitHubAccountTokenNameSchema,
          v.pipe(v.any(), v.description('The name of the GitHub account connection to delete.')),
        ]),
      }),
    ),
    v.description('Represents the input of a <code>DeleteGitHubAccount</code> operation.'),
  ),
  v.metadata({ ref: 'DeleteGitHubAccountTokenInput' }),
)

export type DeleteGitHubAccountTokenInput = v.InferOutput<
  typeof DeleteGitHubAccountTokenInputSchema
>

export const GitHubAccountTokenNameRequiredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'GitHubAccountTokenNameRequiredException' }),
)

export type GitHubAccountTokenNameRequiredException = v.InferOutput<
  typeof GitHubAccountTokenNameRequiredExceptionSchema
>

export const GitHubAccountTokenDoesNotExistExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'GitHubAccountTokenDoesNotExistException' }),
)

export type GitHubAccountTokenDoesNotExistException = v.InferOutput<
  typeof GitHubAccountTokenDoesNotExistExceptionSchema
>

export const InvalidGitHubAccountTokenNameExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidGitHubAccountTokenNameException' }),
)

export type InvalidGitHubAccountTokenNameException = v.InferOutput<
  typeof InvalidGitHubAccountTokenNameExceptionSchema
>

export const ResourceValidationExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceValidationException' }),
)

export type ResourceValidationException = v.InferOutput<typeof ResourceValidationExceptionSchema>

export const OperationNotSupportedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'OperationNotSupportedException' }),
)

export type OperationNotSupportedException = v.InferOutput<
  typeof OperationNotSupportedExceptionSchema
>

export const DeleteResourcesByExternalIdOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteResourcesByExternalIdOutput' }),
)

export type DeleteResourcesByExternalIdOutput = v.InferOutput<
  typeof DeleteResourcesByExternalIdOutputSchema
>

export const DeleteResourcesByExternalIdInputSchema = v.pipe(
  v.partial(
    v.object({
      externalId: v.intersect([
        ExternalIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique ID of an external resource (for example, a CloudFormation stack ID) that is linked to one or more CodeDeploy resources.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteResourcesByExternalIdInput' }),
)

export type DeleteResourcesByExternalIdInput = v.InferOutput<
  typeof DeleteResourcesByExternalIdInputSchema
>

export const DeregisterOnPremisesInstanceInputSchema = v.pipe(
  v.pipe(
    v.object({
      instanceName: v.intersect([
        InstanceNameSchema,
        v.pipe(v.any(), v.description('The name of the on-premises instance to deregister.')),
      ]),
    }),
    v.description('Represents the input of a <code>DeregisterOnPremisesInstance</code> operation.'),
  ),
  v.metadata({ ref: 'DeregisterOnPremisesInstanceInput' }),
)

export type DeregisterOnPremisesInstanceInput = v.InferOutput<
  typeof DeregisterOnPremisesInstanceInputSchema
>

export const GetApplicationOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        application: v.intersect([
          ApplicationInfoSchema,
          v.pipe(v.any(), v.description('Information about the application.')),
        ]),
      }),
    ),
    v.description('Represents the output of a <code>GetApplication</code> operation.'),
  ),
  v.metadata({ ref: 'GetApplicationOutput' }),
)

export type GetApplicationOutput = v.InferOutput<typeof GetApplicationOutputSchema>

export const GetApplicationInputSchema = v.pipe(
  v.pipe(
    v.object({
      applicationName: v.intersect([
        ApplicationNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of an CodeDeploy application associated with the IAM user or Amazon Web Services account.',
          ),
        ),
      ]),
    }),
    v.description('Represents the input of a <code>GetApplication</code> operation.'),
  ),
  v.metadata({ ref: 'GetApplicationInput' }),
)

export type GetApplicationInput = v.InferOutput<typeof GetApplicationInputSchema>

export const GetApplicationRevisionOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        applicationName: v.intersect([
          ApplicationNameSchema,
          v.pipe(
            v.any(),
            v.description('The name of the application that corresponds to the revision.'),
          ),
        ]),
        revision: v.intersect([
          RevisionLocationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Additional information about the revision, including type and location.',
            ),
          ),
        ]),
        revisionInfo: v.intersect([
          GenericRevisionInfoSchema,
          v.pipe(v.any(), v.description('General information about the revision.')),
        ]),
      }),
    ),
    v.description('Represents the output of a <code>GetApplicationRevision</code> operation.'),
  ),
  v.metadata({ ref: 'GetApplicationRevisionOutput' }),
)

export type GetApplicationRevisionOutput = v.InferOutput<typeof GetApplicationRevisionOutputSchema>

export const GetApplicationRevisionInputSchema = v.pipe(
  v.pipe(
    v.object({
      applicationName: v.intersect([
        ApplicationNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the application that corresponds to the revision.'),
        ),
      ]),
      revision: v.intersect([
        RevisionLocationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about the application revision to get, including type and location.',
          ),
        ),
      ]),
    }),
    v.description('Represents the input of a <code>GetApplicationRevision</code> operation.'),
  ),
  v.metadata({ ref: 'GetApplicationRevisionInput' }),
)

export type GetApplicationRevisionInput = v.InferOutput<typeof GetApplicationRevisionInputSchema>

export const GetDeploymentOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        deploymentInfo: v.intersect([
          DeploymentInfoSchema,
          v.pipe(v.any(), v.description('Information about the deployment.')),
        ]),
      }),
    ),
    v.description('Represents the output of a <code>GetDeployment</code> operation.'),
  ),
  v.metadata({ ref: 'GetDeploymentOutput' }),
)

export type GetDeploymentOutput = v.InferOutput<typeof GetDeploymentOutputSchema>

export const GetDeploymentInputSchema = v.pipe(
  v.pipe(
    v.object({
      deploymentId: v.intersect([
        DeploymentIdSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The unique ID of a deployment associated with the IAM user or Amazon Web Services account. ',
          ),
        ),
      ]),
    }),
    v.description('Represents the input of a <code>GetDeployment</code> operation.'),
  ),
  v.metadata({ ref: 'GetDeploymentInput' }),
)

export type GetDeploymentInput = v.InferOutput<typeof GetDeploymentInputSchema>

export const DeploymentConfigInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        deploymentConfigId: v.intersect([
          DeploymentConfigIdSchema,
          v.pipe(v.any(), v.description('The deployment configuration ID.')),
        ]),
        deploymentConfigName: v.intersect([
          DeploymentConfigNameSchema,
          v.pipe(v.any(), v.description('The deployment configuration name.')),
        ]),
        minimumHealthyHosts: v.intersect([
          MinimumHealthyHostsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about the number or percentage of minimum healthy instance.',
            ),
          ),
        ]),
        createTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The time at which the deployment configuration was created.'),
          ),
        ]),
        computePlatform: v.intersect([
          ComputePlatformSchema,
          v.pipe(
            v.any(),
            v.description(
              'The destination platform type for the deployment (<code>Lambda</code>, <code>Server</code>, or <code>ECS</code>).',
            ),
          ),
        ]),
        trafficRoutingConfig: v.intersect([
          TrafficRoutingConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              'The configuration that specifies how the deployment traffic is routed. Used for deployments with a Lambda or Amazon ECS compute platform only.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Information about a deployment configuration.'),
  ),
  v.metadata({ ref: 'DeploymentConfigInfo' }),
)

export type DeploymentConfigInfo = v.InferOutput<typeof DeploymentConfigInfoSchema>

export const GetDeploymentConfigOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        deploymentConfigInfo: v.intersect([
          DeploymentConfigInfoSchema,
          v.pipe(v.any(), v.description('Information about the deployment configuration.')),
        ]),
      }),
    ),
    v.description('Represents the output of a <code>GetDeploymentConfig</code> operation.'),
  ),
  v.metadata({ ref: 'GetDeploymentConfigOutput' }),
)

export type GetDeploymentConfigOutput = v.InferOutput<typeof GetDeploymentConfigOutputSchema>

export const GetDeploymentConfigInputSchema = v.pipe(
  v.pipe(
    v.object({
      deploymentConfigName: v.intersect([
        DeploymentConfigNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of a deployment configuration associated with the IAM user or Amazon Web Services account.',
          ),
        ),
      ]),
    }),
    v.description('Represents the input of a <code>GetDeploymentConfig</code> operation.'),
  ),
  v.metadata({ ref: 'GetDeploymentConfigInput' }),
)

export type GetDeploymentConfigInput = v.InferOutput<typeof GetDeploymentConfigInputSchema>

export const GetDeploymentGroupOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        deploymentGroupInfo: v.intersect([
          DeploymentGroupInfoSchema,
          v.pipe(v.any(), v.description('Information about the deployment group.')),
        ]),
      }),
    ),
    v.description('Represents the output of a <code>GetDeploymentGroup</code> operation.'),
  ),
  v.metadata({ ref: 'GetDeploymentGroupOutput' }),
)

export type GetDeploymentGroupOutput = v.InferOutput<typeof GetDeploymentGroupOutputSchema>

export const GetDeploymentGroupInputSchema = v.pipe(
  v.pipe(
    v.object({
      applicationName: v.intersect([
        ApplicationNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of an CodeDeploy application associated with the IAM user or Amazon Web Services account.',
          ),
        ),
      ]),
      deploymentGroupName: v.intersect([
        DeploymentGroupNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of a deployment group for the specified application.'),
        ),
      ]),
    }),
    v.description('Represents the input of a <code>GetDeploymentGroup</code> operation.'),
  ),
  v.metadata({ ref: 'GetDeploymentGroupInput' }),
)

export type GetDeploymentGroupInput = v.InferOutput<typeof GetDeploymentGroupInputSchema>

export const GetDeploymentInstanceOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        instanceSummary: v.intersect([
          InstanceSummarySchema,
          v.pipe(v.any(), v.description(' Information about the instance. ')),
        ]),
      }),
    ),
    v.description(' Represents the output of a <code>GetDeploymentInstance</code> operation. '),
  ),
  v.metadata({ ref: 'GetDeploymentInstanceOutput' }),
)

export type GetDeploymentInstanceOutput = v.InferOutput<typeof GetDeploymentInstanceOutputSchema>

export const GetDeploymentInstanceInputSchema = v.pipe(
  v.pipe(
    v.object({
      deploymentId: v.intersect([
        DeploymentIdSchema,
        v.pipe(v.any(), v.description(' The unique ID of a deployment. ')),
      ]),
      instanceId: v.intersect([
        InstanceIdSchema,
        v.pipe(v.any(), v.description(' The unique ID of an instance in the deployment group. ')),
      ]),
    }),
    v.description(' Represents the input of a <code>GetDeploymentInstance</code> operation. '),
  ),
  v.metadata({ ref: 'GetDeploymentInstanceInput' }),
)

export type GetDeploymentInstanceInput = v.InferOutput<typeof GetDeploymentInstanceInputSchema>

export const GetDeploymentTargetOutputSchema = v.pipe(
  v.partial(
    v.object({
      deploymentTarget: v.intersect([
        DeploymentTargetSchema,
        v.pipe(
          v.any(),
          v.description(
            " A deployment target that contains information about a deployment such as its status, lifecycle events, and when it was last updated. It also contains metadata about the deployment target. The deployment target metadata depends on the deployment target's type (<code>instanceTarget</code>, <code>lambdaTarget</code>, or <code>ecsTarget</code>). ",
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetDeploymentTargetOutput' }),
)

export type GetDeploymentTargetOutput = v.InferOutput<typeof GetDeploymentTargetOutputSchema>

export const GetDeploymentTargetInputSchema = v.pipe(
  v.partial(
    v.object({
      deploymentId: v.intersect([
        DeploymentIdSchema,
        v.pipe(v.any(), v.description(' The unique ID of a deployment. ')),
      ]),
      targetId: v.intersect([
        TargetIdSchema,
        v.pipe(v.any(), v.description(' The unique ID of a deployment target. ')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetDeploymentTargetInput' }),
)

export type GetDeploymentTargetInput = v.InferOutput<typeof GetDeploymentTargetInputSchema>

export const GetOnPremisesInstanceOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        instanceInfo: v.intersect([
          InstanceInfoSchema,
          v.pipe(v.any(), v.description(' Information about the on-premises instance. ')),
        ]),
      }),
    ),
    v.description(' Represents the output of a <code>GetOnPremisesInstance</code> operation. '),
  ),
  v.metadata({ ref: 'GetOnPremisesInstanceOutput' }),
)

export type GetOnPremisesInstanceOutput = v.InferOutput<typeof GetOnPremisesInstanceOutputSchema>

export const GetOnPremisesInstanceInputSchema = v.pipe(
  v.pipe(
    v.object({
      instanceName: v.intersect([
        InstanceNameSchema,
        v.pipe(
          v.any(),
          v.description(' The name of the on-premises instance about which to get information. '),
        ),
      ]),
    }),
    v.description(' Represents the input of a <code>GetOnPremisesInstance</code> operation. '),
  ),
  v.metadata({ ref: 'GetOnPremisesInstanceInput' }),
)

export type GetOnPremisesInstanceInput = v.InferOutput<typeof GetOnPremisesInstanceInputSchema>

export const NextTokenSchema = v.pipe(v.string(), v.metadata({ ref: 'NextToken' }))

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const ListApplicationRevisionsOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        revisions: v.intersect([
          RevisionLocationListSchema,
          v.pipe(
            v.any(),
            v.description('A list of locations that contain the matching revisions.'),
          ),
        ]),
        nextToken: v.intersect([
          NextTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'If a large amount of information is returned, an identifier is also returned. It can be used in a subsequent list application revisions call to return the next set of application revisions in the list.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents the output of a <code>ListApplicationRevisions</code> operation.'),
  ),
  v.metadata({ ref: 'ListApplicationRevisionsOutput' }),
)

export type ListApplicationRevisionsOutput = v.InferOutput<
  typeof ListApplicationRevisionsOutputSchema
>

export const ApplicationRevisionSortBySchema = v.pipe(
  v.picklist(['registerTime', 'firstUsedTime', 'lastUsedTime']),
  v.metadata({ ref: 'ApplicationRevisionSortBy' }),
)

export type ApplicationRevisionSortBy = v.InferOutput<typeof ApplicationRevisionSortBySchema>

export const SortOrderSchema = v.pipe(
  v.picklist(['ascending', 'descending']),
  v.metadata({ ref: 'SortOrder' }),
)

export type SortOrder = v.InferOutput<typeof SortOrderSchema>

export const ListStateFilterActionSchema = v.pipe(
  v.picklist(['include', 'exclude', 'ignore']),
  v.metadata({ ref: 'ListStateFilterAction' }),
)

export type ListStateFilterAction = v.InferOutput<typeof ListStateFilterActionSchema>

export const ListApplicationRevisionsInputSchema = v.pipe(
  v.pipe(
    v.object({
      applicationName: v.intersect([
        ApplicationNameSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The name of an CodeDeploy application associated with the IAM user or Amazon Web Services account. ',
          ),
        ),
      ]),
      sortBy: v.optional(
        v.intersect([
          ApplicationRevisionSortBySchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The column name to use to sort the list results:</p> <ul> <li> <p> <code>registerTime</code>: Sort by the time the revisions were registered with CodeDeploy.</p> </li> <li> <p> <code>firstUsedTime</code>: Sort by the time the revisions were first used in a deployment.</p> </li> <li> <p> <code>lastUsedTime</code>: Sort by the time the revisions were last used in a deployment.</p> </li> </ul> <p> If not specified or set to null, the results are returned in an arbitrary order. </p>',
            ),
          ),
        ]),
      ),
      sortOrder: v.optional(
        v.intersect([
          SortOrderSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p> The order in which to sort the list results: </p> <ul> <li> <p> <code>ascending</code>: ascending order.</p> </li> <li> <p> <code>descending</code>: descending order.</p> </li> </ul> <p>If not specified, the results are sorted in ascending order.</p> <p>If set to null, the results are sorted in an arbitrary order.</p>',
            ),
          ),
        ]),
      ),
      s3Bucket: v.optional(
        v.intersect([
          S3BucketSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p> An Amazon S3 bucket name to limit the search for revisions. </p> <p> If set to null, all of the user's buckets are searched. </p>",
            ),
          ),
        ]),
      ),
      s3KeyPrefix: v.optional(
        v.intersect([
          S3KeySchema,
          v.pipe(
            v.any(),
            v.description(
              ' A key prefix for the set of Amazon S3 objects to limit the search for revisions. ',
            ),
          ),
        ]),
      ),
      deployed: v.optional(
        v.intersect([
          ListStateFilterActionSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p> Whether to list revisions based on whether the revision is the target revision of a deployment group: </p> <ul> <li> <p> <code>include</code>: List revisions that are target revisions of a deployment group.</p> </li> <li> <p> <code>exclude</code>: Do not list revisions that are target revisions of a deployment group.</p> </li> <li> <p> <code>ignore</code>: List all revisions.</p> </li> </ul>',
            ),
          ),
        ]),
      ),
      nextToken: v.optional(
        v.intersect([
          NextTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'An identifier returned from the previous <code>ListApplicationRevisions</code> call. It can be used to return the next set of applications in the list.',
            ),
          ),
        ]),
      ),
    }),
    v.description(' Represents the input of a <code>ListApplicationRevisions</code> operation. '),
  ),
  v.metadata({ ref: 'ListApplicationRevisionsInput' }),
)

export type ListApplicationRevisionsInput = v.InferOutput<
  typeof ListApplicationRevisionsInputSchema
>

export const InvalidSortByExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidSortByException' }),
)

export type InvalidSortByException = v.InferOutput<typeof InvalidSortByExceptionSchema>

export const InvalidSortOrderExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidSortOrderException' }),
)

export type InvalidSortOrderException = v.InferOutput<typeof InvalidSortOrderExceptionSchema>

export const InvalidBucketNameFilterExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidBucketNameFilterException' }),
)

export type InvalidBucketNameFilterException = v.InferOutput<
  typeof InvalidBucketNameFilterExceptionSchema
>

export const InvalidKeyPrefixFilterExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidKeyPrefixFilterException' }),
)

export type InvalidKeyPrefixFilterException = v.InferOutput<
  typeof InvalidKeyPrefixFilterExceptionSchema
>

export const BucketNameFilterRequiredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'BucketNameFilterRequiredException' }),
)

export type BucketNameFilterRequiredException = v.InferOutput<
  typeof BucketNameFilterRequiredExceptionSchema
>

export const InvalidDeployedStateFilterExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidDeployedStateFilterException' }),
)

export type InvalidDeployedStateFilterException = v.InferOutput<
  typeof InvalidDeployedStateFilterExceptionSchema
>

export const InvalidNextTokenExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidNextTokenException' }),
)

export type InvalidNextTokenException = v.InferOutput<typeof InvalidNextTokenExceptionSchema>

export const ListApplicationsOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        applications: v.intersect([
          ApplicationsListSchema,
          v.pipe(v.any(), v.description('A list of application names.')),
        ]),
        nextToken: v.intersect([
          NextTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'If a large amount of information is returned, an identifier is also returned. It can be used in a subsequent list applications call to return the next set of applications in the list.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents the output of a ListApplications operation.'),
  ),
  v.metadata({ ref: 'ListApplicationsOutput' }),
)

export type ListApplicationsOutput = v.InferOutput<typeof ListApplicationsOutputSchema>

export const ListApplicationsInputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        nextToken: v.intersect([
          NextTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'An identifier returned from the previous list applications call. It can be used to return the next set of applications in the list.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents the input of a <code>ListApplications</code> operation.'),
  ),
  v.metadata({ ref: 'ListApplicationsInput' }),
)

export type ListApplicationsInput = v.InferOutput<typeof ListApplicationsInputSchema>

export const DeploymentConfigsListSchema = v.pipe(
  v.array(DeploymentConfigNameSchema),
  v.metadata({ ref: 'DeploymentConfigsList' }),
)

export type DeploymentConfigsList = v.InferOutput<typeof DeploymentConfigsListSchema>

export const ListDeploymentConfigsOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        deploymentConfigsList: v.intersect([
          DeploymentConfigsListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of deployment configurations, including built-in configurations such as <code>CodeDeployDefault.OneAtATime</code>.',
            ),
          ),
        ]),
        nextToken: v.intersect([
          NextTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'If a large amount of information is returned, an identifier is also returned. It can be used in a subsequent list deployment configurations call to return the next set of deployment configurations in the list.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents the output of a <code>ListDeploymentConfigs</code> operation.'),
  ),
  v.metadata({ ref: 'ListDeploymentConfigsOutput' }),
)

export type ListDeploymentConfigsOutput = v.InferOutput<typeof ListDeploymentConfigsOutputSchema>

export const ListDeploymentConfigsInputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        nextToken: v.intersect([
          NextTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'An identifier returned from the previous <code>ListDeploymentConfigs</code> call. It can be used to return the next set of deployment configurations in the list. ',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents the input of a <code>ListDeploymentConfigs</code> operation.'),
  ),
  v.metadata({ ref: 'ListDeploymentConfigsInput' }),
)

export type ListDeploymentConfigsInput = v.InferOutput<typeof ListDeploymentConfigsInputSchema>

export const ListDeploymentGroupsOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        applicationName: v.intersect([
          ApplicationNameSchema,
          v.pipe(v.any(), v.description('The application name.')),
        ]),
        deploymentGroups: v.intersect([
          DeploymentGroupsListSchema,
          v.pipe(v.any(), v.description('A list of deployment group names.')),
        ]),
        nextToken: v.intersect([
          NextTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'If a large amount of information is returned, an identifier is also returned. It can be used in a subsequent list deployment groups call to return the next set of deployment groups in the list.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents the output of a <code>ListDeploymentGroups</code> operation.'),
  ),
  v.metadata({ ref: 'ListDeploymentGroupsOutput' }),
)

export type ListDeploymentGroupsOutput = v.InferOutput<typeof ListDeploymentGroupsOutputSchema>

export const ListDeploymentGroupsInputSchema = v.pipe(
  v.pipe(
    v.object({
      applicationName: v.intersect([
        ApplicationNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of an CodeDeploy application associated with the IAM user or Amazon Web Services account.',
          ),
        ),
      ]),
      nextToken: v.optional(
        v.intersect([
          NextTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'An identifier returned from the previous list deployment groups call. It can be used to return the next set of deployment groups in the list.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Represents the input of a <code>ListDeploymentGroups</code> operation.'),
  ),
  v.metadata({ ref: 'ListDeploymentGroupsInput' }),
)

export type ListDeploymentGroupsInput = v.InferOutput<typeof ListDeploymentGroupsInputSchema>

export const ListDeploymentInstancesOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        instancesList: v.intersect([
          InstancesListSchema,
          v.pipe(v.any(), v.description('A list of instance IDs.')),
        ]),
        nextToken: v.intersect([
          NextTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'If a large amount of information is returned, an identifier is also returned. It can be used in a subsequent list deployment instances call to return the next set of deployment instances in the list.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents the output of a <code>ListDeploymentInstances</code> operation.'),
  ),
  v.metadata({ ref: 'ListDeploymentInstancesOutput' }),
)

export type ListDeploymentInstancesOutput = v.InferOutput<
  typeof ListDeploymentInstancesOutputSchema
>

export const InstanceStatusListSchema = v.pipe(
  v.array(InstanceStatusSchema),
  v.metadata({ ref: 'InstanceStatusList' }),
)

export type InstanceStatusList = v.InferOutput<typeof InstanceStatusListSchema>

export const InstanceTypeListSchema = v.pipe(
  v.array(InstanceTypeSchema),
  v.metadata({ ref: 'InstanceTypeList' }),
)

export type InstanceTypeList = v.InferOutput<typeof InstanceTypeListSchema>

export const ListDeploymentInstancesInputSchema = v.pipe(
  v.pipe(
    v.object({
      deploymentId: v.intersect([
        DeploymentIdSchema,
        v.pipe(v.any(), v.description(' The unique ID of a deployment. ')),
      ]),
      nextToken: v.optional(
        v.intersect([
          NextTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'An identifier returned from the previous list deployment instances call. It can be used to return the next set of deployment instances in the list.',
            ),
          ),
        ]),
      ),
      instanceStatusFilter: v.optional(
        v.intersect([
          InstanceStatusListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A subset of instances to list by status:</p> <ul> <li> <p> <code>Pending</code>: Include those instances with pending deployments.</p> </li> <li> <p> <code>InProgress</code>: Include those instances where deployments are still in progress.</p> </li> <li> <p> <code>Succeeded</code>: Include those instances with successful deployments.</p> </li> <li> <p> <code>Failed</code>: Include those instances with failed deployments.</p> </li> <li> <p> <code>Skipped</code>: Include those instances with skipped deployments.</p> </li> <li> <p> <code>Unknown</code>: Include those instances with deployments in an unknown state.</p> </li> </ul>',
            ),
          ),
        ]),
      ),
      instanceTypeFilter: v.optional(
        v.intersect([
          InstanceTypeListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The set of instances in a blue/green deployment, either those in the original environment ("BLUE") or those in the replacement environment ("GREEN"), for which you want to view instance information.',
            ),
          ),
        ]),
      ),
    }),
    v.description(' Represents the input of a <code>ListDeploymentInstances</code> operation. '),
  ),
  v.metadata({ ref: 'ListDeploymentInstancesInput' }),
)

export type ListDeploymentInstancesInput = v.InferOutput<typeof ListDeploymentInstancesInputSchema>

export const InvalidInstanceStatusExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidInstanceStatusException' }),
)

export type InvalidInstanceStatusException = v.InferOutput<
  typeof InvalidInstanceStatusExceptionSchema
>

export const InvalidInstanceTypeExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidInstanceTypeException' }),
)

export type InvalidInstanceTypeException = v.InferOutput<typeof InvalidInstanceTypeExceptionSchema>

export const InvalidDeploymentInstanceTypeExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidDeploymentInstanceTypeException' }),
)

export type InvalidDeploymentInstanceTypeException = v.InferOutput<
  typeof InvalidDeploymentInstanceTypeExceptionSchema
>

export const InvalidTargetFilterNameExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidTargetFilterNameException' }),
)

export type InvalidTargetFilterNameException = v.InferOutput<
  typeof InvalidTargetFilterNameExceptionSchema
>

export const ListDeploymentTargetsOutputSchema = v.pipe(
  v.partial(
    v.object({
      targetIds: v.intersect([
        TargetIdListSchema,
        v.pipe(v.any(), v.description(' The unique IDs of deployment targets. ')),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            ' If a large amount of information is returned, a token identifier is also returned. It can be used in a subsequent <code>ListDeploymentTargets</code> call to return the next set of deployment targets in the list. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListDeploymentTargetsOutput' }),
)

export type ListDeploymentTargetsOutput = v.InferOutput<typeof ListDeploymentTargetsOutputSchema>

export const FilterValueSchema = v.pipe(v.string(), v.metadata({ ref: 'FilterValue' }))

export type FilterValue = v.InferOutput<typeof FilterValueSchema>

export const FilterValueListSchema = v.pipe(
  v.array(FilterValueSchema),
  v.metadata({ ref: 'FilterValueList' }),
)

export type FilterValueList = v.InferOutput<typeof FilterValueListSchema>

export const TargetFiltersSchema = v.pipe(
  v.record(v.string(), FilterValueListSchema),
  v.metadata({ ref: 'TargetFilters' }),
)

export type TargetFilters = v.InferOutput<typeof TargetFiltersSchema>

export const ListDeploymentTargetsInputSchema = v.pipe(
  v.partial(
    v.object({
      deploymentId: v.intersect([
        DeploymentIdSchema,
        v.pipe(v.any(), v.description(' The unique ID of a deployment. ')),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A token identifier returned from the previous <code>ListDeploymentTargets</code> call. It can be used to return the next set of deployment targets in the list. ',
          ),
        ),
      ]),
      targetFilters: v.intersect([
        TargetFiltersSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> A key used to filter the returned targets. The two valid values are:</p> <ul> <li> <p> <code>TargetStatus</code> - A <code>TargetStatus</code> filter string can be <code>Failed</code>, <code>InProgress</code>, <code>Pending</code>, <code>Ready</code>, <code>Skipped</code>, <code>Succeeded</code>, or <code>Unknown</code>. </p> </li> <li> <p> <code>ServerInstanceLabel</code> - A <code>ServerInstanceLabel</code> filter string can be <code>Blue</code> or <code>Green</code>. </p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListDeploymentTargetsInput' }),
)

export type ListDeploymentTargetsInput = v.InferOutput<typeof ListDeploymentTargetsInputSchema>

export const ListDeploymentsOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        deployments: v.intersect([
          DeploymentsListSchema,
          v.pipe(v.any(), v.description('A list of deployment IDs.')),
        ]),
        nextToken: v.intersect([
          NextTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'If a large amount of information is returned, an identifier is also returned. It can be used in a subsequent list deployments call to return the next set of deployments in the list.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents the output of a <code>ListDeployments</code> operation.'),
  ),
  v.metadata({ ref: 'ListDeploymentsOutput' }),
)

export type ListDeploymentsOutput = v.InferOutput<typeof ListDeploymentsOutputSchema>

export const DeploymentStatusListSchema = v.pipe(
  v.array(DeploymentStatusSchema),
  v.metadata({ ref: 'DeploymentStatusList' }),
)

export type DeploymentStatusList = v.InferOutput<typeof DeploymentStatusListSchema>

export const TimeRangeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        start: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The start time of the time range.</p> <note> <p>Specify null to leave the start time open-ended.</p> </note>',
            ),
          ),
        ]),
        end: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The end time of the time range.</p> <note> <p>Specify null to leave the end time open-ended.</p> </note>',
            ),
          ),
        ]),
      }),
    ),
    v.description('Information about a time range.'),
  ),
  v.metadata({ ref: 'TimeRange' }),
)

export type TimeRange = v.InferOutput<typeof TimeRangeSchema>

export const ListDeploymentsInputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        applicationName: v.intersect([
          ApplicationNameSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The name of an CodeDeploy application associated with the IAM user or Amazon Web Services account.</p> <note> <p>If <code>applicationName</code> is specified, then <code>deploymentGroupName</code> must be specified. If it is not specified, then <code>deploymentGroupName</code> must not be specified. </p> </note>',
            ),
          ),
        ]),
        deploymentGroupName: v.intersect([
          DeploymentGroupNameSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The name of a deployment group for the specified application.</p> <note> <p>If <code>deploymentGroupName</code> is specified, then <code>applicationName</code> must be specified. If it is not specified, then <code>applicationName</code> must not be specified. </p> </note>',
            ),
          ),
        ]),
        externalId: v.intersect([
          ExternalIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The unique ID of an external resource for returning deployments linked to the external resource.',
            ),
          ),
        ]),
        includeOnlyStatuses: v.intersect([
          DeploymentStatusListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A subset of deployments to list by status:</p> <ul> <li> <p> <code>Created</code>: Include created deployments in the resulting list.</p> </li> <li> <p> <code>Queued</code>: Include queued deployments in the resulting list.</p> </li> <li> <p> <code>In Progress</code>: Include in-progress deployments in the resulting list.</p> </li> <li> <p> <code>Succeeded</code>: Include successful deployments in the resulting list.</p> </li> <li> <p> <code>Failed</code>: Include failed deployments in the resulting list.</p> </li> <li> <p> <code>Stopped</code>: Include stopped deployments in the resulting list.</p> </li> </ul>',
            ),
          ),
        ]),
        createTimeRange: v.intersect([
          TimeRangeSchema,
          v.pipe(
            v.any(),
            v.description(
              'A time range (start and end) for returning a subset of the list of deployments.',
            ),
          ),
        ]),
        nextToken: v.intersect([
          NextTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'An identifier returned from the previous list deployments call. It can be used to return the next set of deployments in the list.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents the input of a <code>ListDeployments</code> operation.'),
  ),
  v.metadata({ ref: 'ListDeploymentsInput' }),
)

export type ListDeploymentsInput = v.InferOutput<typeof ListDeploymentsInputSchema>

export const InvalidTimeRangeExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidTimeRangeException' }),
)

export type InvalidTimeRangeException = v.InferOutput<typeof InvalidTimeRangeExceptionSchema>

export const InvalidExternalIdExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidExternalIdException' }),
)

export type InvalidExternalIdException = v.InferOutput<typeof InvalidExternalIdExceptionSchema>

export const GitHubAccountTokenNameListSchema = v.pipe(
  v.array(GitHubAccountTokenNameSchema),
  v.metadata({ ref: 'GitHubAccountTokenNameList' }),
)

export type GitHubAccountTokenNameList = v.InferOutput<typeof GitHubAccountTokenNameListSchema>

export const ListGitHubAccountTokenNamesOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        tokenNameList: v.intersect([
          GitHubAccountTokenNameListSchema,
          v.pipe(v.any(), v.description('A list of names of connections to GitHub accounts.')),
        ]),
        nextToken: v.intersect([
          NextTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'If a large amount of information is returned, an identifier is also returned. It can be used in a subsequent <code>ListGitHubAccountTokenNames</code> call to return the next set of names in the list. ',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents the output of a <code>ListGitHubAccountTokenNames</code> operation.'),
  ),
  v.metadata({ ref: 'ListGitHubAccountTokenNamesOutput' }),
)

export type ListGitHubAccountTokenNamesOutput = v.InferOutput<
  typeof ListGitHubAccountTokenNamesOutputSchema
>

export const ListGitHubAccountTokenNamesInputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        nextToken: v.intersect([
          NextTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'An identifier returned from the previous <code>ListGitHubAccountTokenNames</code> call. It can be used to return the next set of names in the list. ',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents the input of a <code>ListGitHubAccountTokenNames</code> operation.'),
  ),
  v.metadata({ ref: 'ListGitHubAccountTokenNamesInput' }),
)

export type ListGitHubAccountTokenNamesInput = v.InferOutput<
  typeof ListGitHubAccountTokenNamesInputSchema
>

export const ListOnPremisesInstancesOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        instanceNames: v.intersect([
          InstanceNameListSchema,
          v.pipe(v.any(), v.description('The list of matching on-premises instance names.')),
        ]),
        nextToken: v.intersect([
          NextTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'If a large amount of information is returned, an identifier is also returned. It can be used in a subsequent list on-premises instances call to return the next set of on-premises instances in the list.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents the output of the list on-premises instances operation.'),
  ),
  v.metadata({ ref: 'ListOnPremisesInstancesOutput' }),
)

export type ListOnPremisesInstancesOutput = v.InferOutput<
  typeof ListOnPremisesInstancesOutputSchema
>

export const RegistrationStatusSchema = v.pipe(
  v.picklist(['Registered', 'Deregistered']),
  v.metadata({ ref: 'RegistrationStatus' }),
)

export type RegistrationStatus = v.InferOutput<typeof RegistrationStatusSchema>

export const ListOnPremisesInstancesInputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        registrationStatus: v.intersect([
          RegistrationStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The registration status of the on-premises instances:</p> <ul> <li> <p> <code>Deregistered</code>: Include deregistered on-premises instances in the resulting list.</p> </li> <li> <p> <code>Registered</code>: Include registered on-premises instances in the resulting list.</p> </li> </ul>',
            ),
          ),
        ]),
        tagFilters: v.intersect([
          TagFilterListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The on-premises instance tags that are used to restrict the on-premises instance names returned.',
            ),
          ),
        ]),
        nextToken: v.intersect([
          NextTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'An identifier returned from the previous list on-premises instances call. It can be used to return the next set of on-premises instances in the list.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents the input of a <code>ListOnPremisesInstances</code> operation.'),
  ),
  v.metadata({ ref: 'ListOnPremisesInstancesInput' }),
)

export type ListOnPremisesInstancesInput = v.InferOutput<typeof ListOnPremisesInstancesInputSchema>

export const InvalidRegistrationStatusExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidRegistrationStatusException' }),
)

export type InvalidRegistrationStatusException = v.InferOutput<
  typeof InvalidRegistrationStatusExceptionSchema
>

export const InvalidTagFilterExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidTagFilterException' }),
)

export type InvalidTagFilterException = v.InferOutput<typeof InvalidTagFilterExceptionSchema>

export const ListTagsForResourceOutputSchema = v.pipe(
  v.partial(
    v.object({
      Tags: v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A list of tags returned by <code>ListTagsForResource</code>. The tags are associated with the resource identified by the input <code>ResourceArn</code> parameter. ',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If a large amount of information is returned, an identifier is also returned. It can be used in a subsequent list application revisions call to return the next set of application revisions in the list.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTagsForResourceOutput' }),
)

export type ListTagsForResourceOutput = v.InferOutput<typeof ListTagsForResourceOutputSchema>

export const ArnSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1011)),
  v.metadata({ ref: 'Arn' }),
)

export type Arn = v.InferOutput<typeof ArnSchema>

export const ListTagsForResourceInputSchema = v.pipe(
  v.object({
    ResourceArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The ARN of a CodeDeploy resource. <code>ListTagsForResource</code> returns all the tags associated with the resource that is identified by the <code>ResourceArn</code>. ',
        ),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An identifier returned from the previous <code>ListTagsForResource</code> call. It can be used to return the next set of applications in the list.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListTagsForResourceInput' }),
)

export type ListTagsForResourceInput = v.InferOutput<typeof ListTagsForResourceInputSchema>

export const ArnNotSupportedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ArnNotSupportedException' }),
)

export type ArnNotSupportedException = v.InferOutput<typeof ArnNotSupportedExceptionSchema>

export const InvalidArnExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'InvalidArnException' }))

export type InvalidArnException = v.InferOutput<typeof InvalidArnExceptionSchema>

export const ResourceArnRequiredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceArnRequiredException' }),
)

export type ResourceArnRequiredException = v.InferOutput<typeof ResourceArnRequiredExceptionSchema>

export const LifecycleEventHookExecutionIdSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'LifecycleEventHookExecutionId' }),
)

export type LifecycleEventHookExecutionId = v.InferOutput<
  typeof LifecycleEventHookExecutionIdSchema
>

export const PutLifecycleEventHookExecutionStatusOutputSchema = v.pipe(
  v.partial(
    v.object({
      lifecycleEventHookExecutionId: v.intersect([
        LifecycleEventHookExecutionIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "The execution ID of the lifecycle event hook. A hook is specified in the <code>hooks</code> section of the deployment's AppSpec file.",
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'PutLifecycleEventHookExecutionStatusOutput' }),
)

export type PutLifecycleEventHookExecutionStatusOutput = v.InferOutput<
  typeof PutLifecycleEventHookExecutionStatusOutputSchema
>

export const PutLifecycleEventHookExecutionStatusInputSchema = v.pipe(
  v.partial(
    v.object({
      deploymentId: v.intersect([
        DeploymentIdSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The unique ID of a deployment. Pass this ID to a Lambda function that validates a deployment lifecycle event. ',
          ),
        ),
      ]),
      lifecycleEventHookExecutionId: v.intersect([
        LifecycleEventHookExecutionIdSchema,
        v.pipe(
          v.any(),
          v.description(
            " The execution ID of a deployment's lifecycle hook. A deployment lifecycle hook is specified in the <code>hooks</code> section of the AppSpec file. ",
          ),
        ),
      ]),
      status: v.intersect([
        LifecycleEventStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The result of a Lambda function that validates a deployment lifecycle event. The values listed in <b>Valid Values</b> are valid for lifecycle statuses in general; however, only <code>Succeeded</code> and <code>Failed</code> can be passed successfully in your API call.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'PutLifecycleEventHookExecutionStatusInput' }),
)

export type PutLifecycleEventHookExecutionStatusInput = v.InferOutput<
  typeof PutLifecycleEventHookExecutionStatusInputSchema
>

export const InvalidLifecycleEventHookExecutionStatusExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidLifecycleEventHookExecutionStatusException' }),
)

export type InvalidLifecycleEventHookExecutionStatusException = v.InferOutput<
  typeof InvalidLifecycleEventHookExecutionStatusExceptionSchema
>

export const InvalidLifecycleEventHookExecutionIdExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidLifecycleEventHookExecutionIdException' }),
)

export type InvalidLifecycleEventHookExecutionIdException = v.InferOutput<
  typeof InvalidLifecycleEventHookExecutionIdExceptionSchema
>

export const LifecycleEventAlreadyCompletedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'LifecycleEventAlreadyCompletedException' }),
)

export type LifecycleEventAlreadyCompletedException = v.InferOutput<
  typeof LifecycleEventAlreadyCompletedExceptionSchema
>

export const RegisterApplicationRevisionInputSchema = v.pipe(
  v.pipe(
    v.object({
      applicationName: v.intersect([
        ApplicationNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of an CodeDeploy application associated with the IAM user or Amazon Web Services account.',
          ),
        ),
      ]),
      description: v.optional(
        v.intersect([
          DescriptionSchema,
          v.pipe(v.any(), v.description('A comment about the revision.')),
        ]),
      ),
      revision: v.intersect([
        RevisionLocationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about the application revision to register, including type and location.',
          ),
        ),
      ]),
    }),
    v.description('Represents the input of a RegisterApplicationRevision operation.'),
  ),
  v.metadata({ ref: 'RegisterApplicationRevisionInput' }),
)

export type RegisterApplicationRevisionInput = v.InferOutput<
  typeof RegisterApplicationRevisionInputSchema
>

export const RegisterOnPremisesInstanceInputSchema = v.pipe(
  v.pipe(
    v.object({
      instanceName: v.intersect([
        InstanceNameSchema,
        v.pipe(v.any(), v.description('The name of the on-premises instance to register.')),
      ]),
      iamSessionArn: v.optional(
        v.intersect([
          IamSessionArnSchema,
          v.pipe(
            v.any(),
            v.description('The ARN of the IAM session to associate with the on-premises instance.'),
          ),
        ]),
      ),
      iamUserArn: v.optional(
        v.intersect([
          IamUserArnSchema,
          v.pipe(
            v.any(),
            v.description('The ARN of the IAM user to associate with the on-premises instance.'),
          ),
        ]),
      ),
    }),
    v.description('Represents the input of the register on-premises instance operation.'),
  ),
  v.metadata({ ref: 'RegisterOnPremisesInstanceInput' }),
)

export type RegisterOnPremisesInstanceInput = v.InferOutput<
  typeof RegisterOnPremisesInstanceInputSchema
>

export const InstanceNameAlreadyRegisteredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InstanceNameAlreadyRegisteredException' }),
)

export type InstanceNameAlreadyRegisteredException = v.InferOutput<
  typeof InstanceNameAlreadyRegisteredExceptionSchema
>

export const IamArnRequiredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'IamArnRequiredException' }),
)

export type IamArnRequiredException = v.InferOutput<typeof IamArnRequiredExceptionSchema>

export const IamSessionArnAlreadyRegisteredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'IamSessionArnAlreadyRegisteredException' }),
)

export type IamSessionArnAlreadyRegisteredException = v.InferOutput<
  typeof IamSessionArnAlreadyRegisteredExceptionSchema
>

export const IamUserArnAlreadyRegisteredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'IamUserArnAlreadyRegisteredException' }),
)

export type IamUserArnAlreadyRegisteredException = v.InferOutput<
  typeof IamUserArnAlreadyRegisteredExceptionSchema
>

export const IamUserArnRequiredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'IamUserArnRequiredException' }),
)

export type IamUserArnRequiredException = v.InferOutput<typeof IamUserArnRequiredExceptionSchema>

export const InvalidIamSessionArnExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidIamSessionArnException' }),
)

export type InvalidIamSessionArnException = v.InferOutput<
  typeof InvalidIamSessionArnExceptionSchema
>

export const InvalidIamUserArnExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidIamUserArnException' }),
)

export type InvalidIamUserArnException = v.InferOutput<typeof InvalidIamUserArnExceptionSchema>

export const MultipleIamArnsProvidedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'MultipleIamArnsProvidedException' }),
)

export type MultipleIamArnsProvidedException = v.InferOutput<
  typeof MultipleIamArnsProvidedExceptionSchema
>

export const RemoveTagsFromOnPremisesInstancesInputSchema = v.pipe(
  v.pipe(
    v.object({
      tags: v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description('The tag key-value pairs to remove from the on-premises instances.'),
        ),
      ]),
      instanceNames: v.intersect([
        InstanceNameListSchema,
        v.pipe(
          v.any(),
          v.description('The names of the on-premises instances from which to remove tags.'),
        ),
      ]),
    }),
    v.description(
      'Represents the input of a <code>RemoveTagsFromOnPremisesInstances</code> operation.',
    ),
  ),
  v.metadata({ ref: 'RemoveTagsFromOnPremisesInstancesInput' }),
)

export type RemoveTagsFromOnPremisesInstancesInput = v.InferOutput<
  typeof RemoveTagsFromOnPremisesInstancesInputSchema
>

export const SkipWaitTimeForInstanceTerminationInputSchema = v.pipe(
  v.partial(
    v.object({
      deploymentId: v.intersect([
        DeploymentIdSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The unique ID of a blue/green deployment for which you want to skip the instance termination wait time. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'SkipWaitTimeForInstanceTerminationInput' }),
)

export type SkipWaitTimeForInstanceTerminationInput = v.InferOutput<
  typeof SkipWaitTimeForInstanceTerminationInputSchema
>

export const StopStatusSchema = v.pipe(
  v.picklist(['Pending', 'Succeeded']),
  v.metadata({ ref: 'StopStatus' }),
)

export type StopStatus = v.InferOutput<typeof StopStatusSchema>

export const MessageSchema = v.pipe(v.string(), v.metadata({ ref: 'Message' }))

export type Message = v.InferOutput<typeof MessageSchema>

export const StopDeploymentOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        status: v.intersect([
          StopStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The status of the stop deployment operation:</p> <ul> <li> <p>Pending: The stop operation is pending.</p> </li> <li> <p>Succeeded: The stop operation was successful.</p> </li> </ul>',
            ),
          ),
        ]),
        statusMessage: v.intersect([
          MessageSchema,
          v.pipe(v.any(), v.description('An accompanying status message.')),
        ]),
      }),
    ),
    v.description(' Represents the output of a <code>StopDeployment</code> operation. '),
  ),
  v.metadata({ ref: 'StopDeploymentOutput' }),
)

export type StopDeploymentOutput = v.InferOutput<typeof StopDeploymentOutputSchema>

export const NullableBooleanSchema = v.pipe(v.boolean(), v.metadata({ ref: 'NullableBoolean' }))

export type NullableBoolean = v.InferOutput<typeof NullableBooleanSchema>

export const StopDeploymentInputSchema = v.pipe(
  v.pipe(
    v.object({
      deploymentId: v.intersect([
        DeploymentIdSchema,
        v.pipe(v.any(), v.description(' The unique ID of a deployment. ')),
      ]),
      autoRollbackEnabled: v.optional(
        v.intersect([
          NullableBooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              ' Indicates, when a deployment is stopped, whether instances that have been updated should be rolled back to the previous version of the application revision. ',
            ),
          ),
        ]),
      ),
    }),
    v.description(' Represents the input of a <code>StopDeployment</code> operation. '),
  ),
  v.metadata({ ref: 'StopDeploymentInput' }),
)

export type StopDeploymentInput = v.InferOutput<typeof StopDeploymentInputSchema>

export const TagResourceOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'TagResourceOutput' }),
)

export type TagResourceOutput = v.InferOutput<typeof TagResourceOutputSchema>

export const TagResourceInputSchema = v.pipe(
  v.object({
    ResourceArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The ARN of a resource, such as a CodeDeploy application or deployment group. ',
        ),
      ),
    ]),
    Tags: v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          ' A list of tags that <code>TagResource</code> associates with a resource. The resource is identified by the <code>ResourceArn</code> input parameter. ',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'TagResourceInput' }),
)

export type TagResourceInput = v.InferOutput<typeof TagResourceInputSchema>

export const UntagResourceOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceOutput' }),
)

export type UntagResourceOutput = v.InferOutput<typeof UntagResourceOutputSchema>

export const TagKeyListSchema = v.pipe(v.array(KeySchema), v.metadata({ ref: 'TagKeyList' }))

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const UntagResourceInputSchema = v.pipe(
  v.object({
    ResourceArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The Amazon Resource Name (ARN) that specifies from which resource to disassociate the tags with the keys in the <code>TagKeys</code> input parameter. ',
        ),
      ),
    ]),
    TagKeys: v.intersect([
      TagKeyListSchema,
      v.pipe(
        v.any(),
        v.description(
          ' A list of keys of <code>Tag</code> objects. The <code>Tag</code> objects identified by the keys are disassociated from the resource specified by the <code>ResourceArn</code> input parameter. ',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'UntagResourceInput' }),
)

export type UntagResourceInput = v.InferOutput<typeof UntagResourceInputSchema>

export const UpdateApplicationInputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        applicationName: v.intersect([
          ApplicationNameSchema,
          v.pipe(v.any(), v.description('The current name of the application you want to change.')),
        ]),
        newApplicationName: v.intersect([
          ApplicationNameSchema,
          v.pipe(v.any(), v.description('The new name to give the application.')),
        ]),
      }),
    ),
    v.description('Represents the input of an <code>UpdateApplication</code> operation.'),
  ),
  v.metadata({ ref: 'UpdateApplicationInput' }),
)

export type UpdateApplicationInput = v.InferOutput<typeof UpdateApplicationInputSchema>

export const UpdateDeploymentGroupOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        hooksNotCleanedUp: v.intersect([
          AutoScalingGroupListSchema,
          v.pipe(
            v.any(),
            v.description(
              'If the output contains no data, and the corresponding deployment group contained at least one Auto Scaling group, CodeDeploy successfully removed all corresponding Auto Scaling lifecycle event hooks from the Amazon Web Services account. If the output contains data, CodeDeploy could not remove some Auto Scaling lifecycle event hooks from the Amazon Web Services account.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents the output of an <code>UpdateDeploymentGroup</code> operation.'),
  ),
  v.metadata({ ref: 'UpdateDeploymentGroupOutput' }),
)

export type UpdateDeploymentGroupOutput = v.InferOutput<typeof UpdateDeploymentGroupOutputSchema>

export const UpdateDeploymentGroupInputSchema = v.pipe(
  v.pipe(
    v.object({
      applicationName: v.intersect([
        ApplicationNameSchema,
        v.pipe(
          v.any(),
          v.description('The application name that corresponds to the deployment group to update.'),
        ),
      ]),
      currentDeploymentGroupName: v.intersect([
        DeploymentGroupNameSchema,
        v.pipe(v.any(), v.description('The current name of the deployment group.')),
      ]),
      newDeploymentGroupName: v.optional(
        v.intersect([
          DeploymentGroupNameSchema,
          v.pipe(
            v.any(),
            v.description('The new name of the deployment group, if you want to change it.'),
          ),
        ]),
      ),
      deploymentConfigName: v.optional(
        v.intersect([
          DeploymentConfigNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The replacement deployment configuration name to use, if you want to change it.',
            ),
          ),
        ]),
      ),
      ec2TagFilters: v.optional(
        v.intersect([
          EC2TagFilterListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The replacement set of Amazon EC2 tags on which to filter, if you want to change them. To keep the existing tags, enter their names. To remove tags, do not enter any tag names.',
            ),
          ),
        ]),
      ),
      onPremisesInstanceTagFilters: v.optional(
        v.intersect([
          TagFilterListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The replacement set of on-premises instance tags on which to filter, if you want to change them. To keep the existing tags, enter their names. To remove tags, do not enter any tag names.',
            ),
          ),
        ]),
      ),
      autoScalingGroups: v.optional(
        v.intersect([
          AutoScalingGroupNameListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The replacement list of Auto Scaling groups to be included in the deployment group, if you want to change them.</p> <ul> <li> <p>To keep the Auto Scaling groups, enter their names or do not specify this parameter. </p> </li> <li> <p>To remove Auto Scaling groups, specify a non-null empty list of Auto Scaling group names to detach all CodeDeploy-managed Auto Scaling lifecycle hooks. For examples, see <a href="https://docs.aws.amazon.com/https:/docs.aws.amazon.com/codedeploy/latest/userguide/troubleshooting-auto-scaling.html#troubleshooting-auto-scaling-heartbeat">Amazon EC2 instances in an Amazon EC2 Auto Scaling group fail to launch and receive the error "Heartbeat Timeout"</a> in the <i>CodeDeploy User Guide</i>.</p> </li> </ul>',
            ),
          ),
        ]),
      ),
      serviceRoleArn: v.optional(
        v.intersect([
          RoleSchema,
          v.pipe(
            v.any(),
            v.description('A replacement ARN for the service role, if you want to change it.'),
          ),
        ]),
      ),
      triggerConfigurations: v.optional(
        v.intersect([
          TriggerConfigListSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about triggers to change when the deployment group is updated. For examples, see <a href="https://docs.aws.amazon.com/codedeploy/latest/userguide/how-to-notify-edit.html">Edit a Trigger in a CodeDeploy Deployment Group</a> in the <i>CodeDeploy User Guide</i>.',
            ),
          ),
        ]),
      ),
      alarmConfiguration: v.optional(
        v.intersect([
          AlarmConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information to add or change about Amazon CloudWatch alarms when the deployment group is updated.',
            ),
          ),
        ]),
      ),
      autoRollbackConfiguration: v.optional(
        v.intersect([
          AutoRollbackConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information for an automatic rollback configuration that is added or changed when a deployment group is updated.',
            ),
          ),
        ]),
      ),
      outdatedInstancesStrategy: v.optional(
        v.intersect([
          OutdatedInstancesStrategySchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>Indicates what happens when new Amazon EC2 instances are launched mid-deployment and do not receive the deployed application revision.</p> <p>If this option is set to <code>UPDATE</code> or is unspecified, CodeDeploy initiates one or more 'auto-update outdated instances' deployments to apply the deployed application revision to the new Amazon EC2 instances.</p> <p>If this option is set to <code>IGNORE</code>, CodeDeploy does not initiate a deployment to update the new Amazon EC2 instances. This may result in instances having different revisions.</p>",
            ),
          ),
        ]),
      ),
      deploymentStyle: v.optional(
        v.intersect([
          DeploymentStyleSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about the type of deployment, either in-place or blue/green, you want to run and whether to route deployment traffic behind a load balancer.',
            ),
          ),
        ]),
      ),
      blueGreenDeploymentConfiguration: v.optional(
        v.intersect([
          BlueGreenDeploymentConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about blue/green deployment options for a deployment group.',
            ),
          ),
        ]),
      ),
      loadBalancerInfo: v.optional(
        v.intersect([
          LoadBalancerInfoSchema,
          v.pipe(
            v.any(),
            v.description('Information about the load balancer used in a deployment.'),
          ),
        ]),
      ),
      ec2TagSet: v.optional(
        v.intersect([
          EC2TagSetSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about groups of tags applied to on-premises instances. The deployment group includes only Amazon EC2 instances identified by all the tag groups.',
            ),
          ),
        ]),
      ),
      ecsServices: v.optional(
        v.intersect([
          ECSServiceListSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The target Amazon ECS services in the deployment group. This applies only to deployment groups that use the Amazon ECS compute platform. A target Amazon ECS service is specified as an Amazon ECS cluster and service name pair using the format <code>&lt;clustername&gt;:&lt;servicename&gt;</code>. ',
            ),
          ),
        ]),
      ),
      onPremisesTagSet: v.optional(
        v.intersect([
          OnPremisesTagSetSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about an on-premises instance tag set. The deployment group includes only on-premises instances identified by all the tag groups.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Represents the input of an <code>UpdateDeploymentGroup</code> operation.'),
  ),
  v.metadata({ ref: 'UpdateDeploymentGroupInput' }),
)

export type UpdateDeploymentGroupInput = v.InferOutput<typeof UpdateDeploymentGroupInputSchema>

export const TargetFilterNameSchema = v.pipe(
  v.picklist(['TargetStatus', 'ServerInstanceLabel']),
  v.metadata({ ref: 'TargetFilterName' }),
)

export type TargetFilterName = v.InferOutput<typeof TargetFilterNameSchema>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
