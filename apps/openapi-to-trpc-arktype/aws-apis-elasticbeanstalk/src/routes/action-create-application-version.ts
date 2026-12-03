import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BoxedIntSchema,
  ComputeTypeSchema,
  NonEmptyStringSchema,
  S3BucketSchema,
  S3KeySchema,
  SourceLocationSchema,
  SourceRepositorySchema,
  SourceTypeSchema,
  StringSchema,
  TagSchema,
} from '../components'

const t = initTRPC.create()

export const ActionCreateApplicationVersionRouter = t.router({
  getActionCreateApplicationVersion: t.procedure
    .input(
      type({
        ApplicationName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        VersionLabel: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'Description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'SourceBuildInformation?': type({
          SourceType: type(SourceTypeSchema).and(
            type('unknown').describe(
              '<p>The type of repository.</p> <ul> <li> <p> <code>Git</code> </p> </li> <li> <p> <code>Zip</code> </p> </li> </ul>',
            ),
          ),
          SourceRepository: type(SourceRepositorySchema).and(
            type('unknown').describe(
              '<p>Location where the repository is stored.</p> <ul> <li> <p> <code>CodeCommit</code> </p> </li> <li> <p> <code>S3</code> </p> </li> </ul>',
            ),
          ),
          SourceLocation: type(SourceLocationSchema).and(
            type('unknown').describe(
              '<p>The location of the source code, as a formatted string, depending on the value of <code>SourceRepository</code> </p> <ul> <li> <p>For <code>CodeCommit</code>, the format is the repository name and commit ID, separated by a forward slash. For example, <code>my-git-repo/265cfa0cf6af46153527f55d6503ec030551f57a</code>.</p> </li> <li> <p>For <code>S3</code>, the format is the S3 bucket name and object key, separated by a forward slash. For example, <code>my-s3-bucket/Folders/my-source-file</code>.</p> </li> </ul>',
            ),
          ),
        }).describe('Location of the source code for an application version.'),
        'SourceBundle?': type({
          'S3Bucket?': type(S3BucketSchema).and(
            type('unknown').describe('The Amazon S3 bucket where the data is located.'),
          ),
          'S3Key?': type(S3KeySchema).and(
            type('unknown').describe('The Amazon S3 key where the data is located.'),
          ),
        }).describe('The bucket and key of an item stored in Amazon S3.'),
        'BuildConfiguration?': type({
          'ArtifactName?': type(StringSchema).and(
            type('unknown').describe(
              'The name of the artifact of the CodeBuild build. If provided, Elastic Beanstalk stores the build artifact in the S3 location <i>S3-bucket</i>/resources/<i>application-name</i>/codebuild/codebuild-<i>version-label</i>-<i>artifact-name</i>.zip. If not provided, Elastic Beanstalk stores the build artifact in the S3 location <i>S3-bucket</i>/resources/<i>application-name</i>/codebuild/codebuild-<i>version-label</i>.zip. ',
            ),
          ),
          CodeBuildServiceRole: type(NonEmptyStringSchema).and(
            type('unknown').describe(
              'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that enables AWS CodeBuild to interact with dependent AWS services on behalf of the AWS account.',
            ),
          ),
          'ComputeType?': type(ComputeTypeSchema).and(
            type('unknown').describe(
              '<p>Information about the compute resources the build project will use.</p> <ul> <li> <p> <code>BUILD_GENERAL1_SMALL: Use up to 3 GB memory and 2 vCPUs for builds</code> </p> </li> <li> <p> <code>BUILD_GENERAL1_MEDIUM: Use up to 7 GB memory and 4 vCPUs for builds</code> </p> </li> <li> <p> <code>BUILD_GENERAL1_LARGE: Use up to 15 GB memory and 8 vCPUs for builds</code> </p> </li> </ul>',
            ),
          ),
          Image: type(NonEmptyStringSchema).and(
            type('unknown').describe('The ID of the Docker image to use for this build project.'),
          ),
          'TimeoutInMinutes?': type(BoxedIntSchema).and(
            type('unknown').describe(
              'How long in minutes, from 5 to 480 (8 hours), for AWS CodeBuild to wait until timing out any related build that does not get marked as completed. The default is 60 minutes.',
            ),
          ),
        }).describe('Settings for an AWS CodeBuild build.'),
        'AutoCreateApplication?': 'boolean',
        'Process?': 'boolean',
        'Tags?': type(TagSchema).array(),
        Action: "'CreateApplicationVersion'",
        Version: "'2010-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateApplicationVersion: t.procedure
    .input(type({ Action: "'CreateApplicationVersion'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
