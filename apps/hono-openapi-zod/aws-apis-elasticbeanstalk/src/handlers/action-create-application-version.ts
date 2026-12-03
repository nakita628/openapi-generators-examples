import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InsufficientPrivilegesExceptionSchema,
  StringSchema,
  TagSchema,
  TooManyApplicationsExceptionSchema,
  ApplicationVersionDescriptionMessageSchema,
  SourceTypeSchema,
  SourceRepositorySchema,
  SourceLocationSchema,
  S3BucketSchema,
  S3KeySchema,
  NonEmptyStringSchema,
  ComputeTypeSchema,
  TooManyApplicationVersionsExceptionSchema,
  S3LocationNotInServiceRegionExceptionSchema,
  CodeBuildNotInServiceRegionExceptionSchema,
} from '../components'

export const actionCreateApplicationVersionHandler = new Hono()
  .get(
    '/#Action=CreateApplicationVersion',
    describeRoute({
      operationId: 'GET_CreateApplicationVersion',
      description:
        "<p>Creates an application version for the specified application. You can create an application version from a source bundle in Amazon S3, a commit in AWS CodeCommit, or the output of an AWS CodeBuild build as follows:</p> <p>Specify a commit in an AWS CodeCommit repository with <code>SourceBuildInformation</code>.</p> <p>Specify a build in an AWS CodeBuild with <code>SourceBuildInformation</code> and <code>BuildConfiguration</code>.</p> <p>Specify a source bundle in S3 with <code>SourceBundle</code> </p> <p>Omit both <code>SourceBuildInformation</code> and <code>SourceBundle</code> to use the default sample application.</p> <note> <p>After you create an application version with a specified Amazon S3 bucket and key location, you can't change that Amazon S3 location. If you change the Amazon S3 location, you receive an exception when you attempt to launch an environment from the application version.</p> </note>",
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ApplicationVersionDescriptionMessageSchema) } },
        },
        '480': {
          description: 'TooManyApplicationsException',
          content: { 'text/xml': { schema: resolver(TooManyApplicationsExceptionSchema) } },
        },
        '481': {
          description: 'TooManyApplicationVersionsException',
          content: { 'text/xml': { schema: resolver(TooManyApplicationVersionsExceptionSchema) } },
        },
        '482': {
          description: 'InsufficientPrivilegesException',
          content: { 'text/xml': { schema: resolver(InsufficientPrivilegesExceptionSchema) } },
        },
        '483': {
          description: 'S3LocationNotInServiceRegionException',
          content: {
            'text/xml': { schema: resolver(S3LocationNotInServiceRegionExceptionSchema) },
          },
        },
        '484': {
          description: 'CodeBuildNotInServiceRegionException',
          content: { 'text/xml': { schema: resolver(CodeBuildNotInServiceRegionExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        ApplicationName: z.string().min(1).max(100),
        VersionLabel: z.string().min(1).max(100),
        Description: z.string().max(200).exactOptional(),
        SourceBuildInformation: z
          .object({
            SourceType: z.intersection(
              SourceTypeSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>The type of repository.</p> <ul> <li> <p> <code>Git</code> </p> </li> <li> <p> <code>Zip</code> </p> </li> </ul>',
                }),
            ),
            SourceRepository: z.intersection(
              SourceRepositorySchema,
              z
                .any()
                .meta({
                  description:
                    '<p>Location where the repository is stored.</p> <ul> <li> <p> <code>CodeCommit</code> </p> </li> <li> <p> <code>S3</code> </p> </li> </ul>',
                }),
            ),
            SourceLocation: z.intersection(
              SourceLocationSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>The location of the source code, as a formatted string, depending on the value of <code>SourceRepository</code> </p> <ul> <li> <p>For <code>CodeCommit</code>, the format is the repository name and commit ID, separated by a forward slash. For example, <code>my-git-repo/265cfa0cf6af46153527f55d6503ec030551f57a</code>.</p> </li> <li> <p>For <code>S3</code>, the format is the S3 bucket name and object key, separated by a forward slash. For example, <code>my-s3-bucket/Folders/my-source-file</code>.</p> </li> </ul>',
                }),
            ),
          })
          .meta({ description: 'Location of the source code for an application version.' })
          .exactOptional(),
        SourceBundle: z
          .object({
            S3Bucket: z
              .intersection(
                S3BucketSchema,
                z.any().meta({ description: 'The Amazon S3 bucket where the data is located.' }),
              )
              .exactOptional(),
            S3Key: z
              .intersection(
                S3KeySchema,
                z.any().meta({ description: 'The Amazon S3 key where the data is located.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The bucket and key of an item stored in Amazon S3.' })
          .exactOptional(),
        BuildConfiguration: z
          .object({
            ArtifactName: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The name of the artifact of the CodeBuild build. If provided, Elastic Beanstalk stores the build artifact in the S3 location <i>S3-bucket</i>/resources/<i>application-name</i>/codebuild/codebuild-<i>version-label</i>-<i>artifact-name</i>.zip. If not provided, Elastic Beanstalk stores the build artifact in the S3 location <i>S3-bucket</i>/resources/<i>application-name</i>/codebuild/codebuild-<i>version-label</i>.zip. ',
                  }),
              )
              .exactOptional(),
            CodeBuildServiceRole: z.intersection(
              NonEmptyStringSchema,
              z
                .any()
                .meta({
                  description:
                    'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that enables AWS CodeBuild to interact with dependent AWS services on behalf of the AWS account.',
                }),
            ),
            ComputeType: z
              .intersection(
                ComputeTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>Information about the compute resources the build project will use.</p> <ul> <li> <p> <code>BUILD_GENERAL1_SMALL: Use up to 3 GB memory and 2 vCPUs for builds</code> </p> </li> <li> <p> <code>BUILD_GENERAL1_MEDIUM: Use up to 7 GB memory and 4 vCPUs for builds</code> </p> </li> <li> <p> <code>BUILD_GENERAL1_LARGE: Use up to 15 GB memory and 8 vCPUs for builds</code> </p> </li> </ul>',
                  }),
              )
              .exactOptional(),
            Image: z.intersection(
              NonEmptyStringSchema,
              z
                .any()
                .meta({ description: 'The ID of the Docker image to use for this build project.' }),
            ),
            TimeoutInMinutes: z
              .intersection(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z
                  .any()
                  .meta({
                    description:
                      'How long in minutes, from 5 to 480 (8 hours), for AWS CodeBuild to wait until timing out any related build that does not get marked as completed. The default is 60 minutes.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Settings for an AWS CodeBuild build.' })
          .exactOptional(),
        AutoCreateApplication: z.stringbool().exactOptional(),
        Process: z.stringbool().exactOptional(),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TagSchema),
          )
          .exactOptional(),
        Action: z.literal('CreateApplicationVersion'),
        Version: z.literal('2010-12-01'),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=CreateApplicationVersion',
    describeRoute({
      operationId: 'POST_CreateApplicationVersion',
      description:
        "<p>Creates an application version for the specified application. You can create an application version from a source bundle in Amazon S3, a commit in AWS CodeCommit, or the output of an AWS CodeBuild build as follows:</p> <p>Specify a commit in an AWS CodeCommit repository with <code>SourceBuildInformation</code>.</p> <p>Specify a build in an AWS CodeBuild with <code>SourceBuildInformation</code> and <code>BuildConfiguration</code>.</p> <p>Specify a source bundle in S3 with <code>SourceBundle</code> </p> <p>Omit both <code>SourceBuildInformation</code> and <code>SourceBundle</code> to use the default sample application.</p> <note> <p>After you create an application version with a specified Amazon S3 bucket and key location, you can't change that Amazon S3 location. If you change the Amazon S3 location, you receive an exception when you attempt to launch an environment from the application version.</p> </note>",
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ApplicationVersionDescriptionMessageSchema) } },
        },
        '480': {
          description: 'TooManyApplicationsException',
          content: { 'text/xml': { schema: resolver(TooManyApplicationsExceptionSchema) } },
        },
        '481': {
          description: 'TooManyApplicationVersionsException',
          content: { 'text/xml': { schema: resolver(TooManyApplicationVersionsExceptionSchema) } },
        },
        '482': {
          description: 'InsufficientPrivilegesException',
          content: { 'text/xml': { schema: resolver(InsufficientPrivilegesExceptionSchema) } },
        },
        '483': {
          description: 'S3LocationNotInServiceRegionException',
          content: {
            'text/xml': { schema: resolver(S3LocationNotInServiceRegionExceptionSchema) },
          },
        },
        '484': {
          description: 'CodeBuildNotInServiceRegionException',
          content: { 'text/xml': { schema: resolver(CodeBuildNotInServiceRegionExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('CreateApplicationVersion'), Version: z.literal('2010-12-01') }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
