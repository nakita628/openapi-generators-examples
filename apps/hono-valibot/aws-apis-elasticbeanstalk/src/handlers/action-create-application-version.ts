import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  StringSchema,
  TagSchema,
  SourceTypeSchema,
  SourceRepositorySchema,
  SourceLocationSchema,
  S3BucketSchema,
  S3KeySchema,
  NonEmptyStringSchema,
  ComputeTypeSchema,
} from '../components'

export const actionCreateApplicationVersionHandler = new Hono()
  .get(
    '/#Action=CreateApplicationVersion',
    sValidator(
      'query',
      v.object({
        ApplicationName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        VersionLabel: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        Description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        SourceBuildInformation: v.optional(
          v.pipe(
            v.object({
              SourceType: v.intersect([
                SourceTypeSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>The type of repository.</p> <ul> <li> <p> <code>Git</code> </p> </li> <li> <p> <code>Zip</code> </p> </li> </ul>',
                  ),
                ),
              ]),
              SourceRepository: v.intersect([
                SourceRepositorySchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>Location where the repository is stored.</p> <ul> <li> <p> <code>CodeCommit</code> </p> </li> <li> <p> <code>S3</code> </p> </li> </ul>',
                  ),
                ),
              ]),
              SourceLocation: v.intersect([
                SourceLocationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>The location of the source code, as a formatted string, depending on the value of <code>SourceRepository</code> </p> <ul> <li> <p>For <code>CodeCommit</code>, the format is the repository name and commit ID, separated by a forward slash. For example, <code>my-git-repo/265cfa0cf6af46153527f55d6503ec030551f57a</code>.</p> </li> <li> <p>For <code>S3</code>, the format is the S3 bucket name and object key, separated by a forward slash. For example, <code>my-s3-bucket/Folders/my-source-file</code>.</p> </li> </ul>',
                  ),
                ),
              ]),
            }),
            v.description('Location of the source code for an application version.'),
          ),
        ),
        SourceBundle: v.optional(
          v.pipe(
            v.partial(
              v.object({
                S3Bucket: v.intersect([
                  S3BucketSchema,
                  v.pipe(v.any(), v.description('The Amazon S3 bucket where the data is located.')),
                ]),
                S3Key: v.intersect([
                  S3KeySchema,
                  v.pipe(v.any(), v.description('The Amazon S3 key where the data is located.')),
                ]),
              }),
            ),
            v.description('The bucket and key of an item stored in Amazon S3.'),
          ),
        ),
        BuildConfiguration: v.optional(
          v.pipe(
            v.object({
              ArtifactName: v.optional(
                v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The name of the artifact of the CodeBuild build. If provided, Elastic Beanstalk stores the build artifact in the S3 location <i>S3-bucket</i>/resources/<i>application-name</i>/codebuild/codebuild-<i>version-label</i>-<i>artifact-name</i>.zip. If not provided, Elastic Beanstalk stores the build artifact in the S3 location <i>S3-bucket</i>/resources/<i>application-name</i>/codebuild/codebuild-<i>version-label</i>.zip. ',
                    ),
                  ),
                ]),
              ),
              CodeBuildServiceRole: v.intersect([
                NonEmptyStringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that enables AWS CodeBuild to interact with dependent AWS services on behalf of the AWS account.',
                  ),
                ),
              ]),
              ComputeType: v.optional(
                v.intersect([
                  ComputeTypeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>Information about the compute resources the build project will use.</p> <ul> <li> <p> <code>BUILD_GENERAL1_SMALL: Use up to 3 GB memory and 2 vCPUs for builds</code> </p> </li> <li> <p> <code>BUILD_GENERAL1_MEDIUM: Use up to 7 GB memory and 4 vCPUs for builds</code> </p> </li> <li> <p> <code>BUILD_GENERAL1_LARGE: Use up to 15 GB memory and 8 vCPUs for builds</code> </p> </li> </ul>',
                    ),
                  ),
                ]),
              ),
              Image: v.intersect([
                NonEmptyStringSchema,
                v.pipe(
                  v.any(),
                  v.description('The ID of the Docker image to use for this build project.'),
                ),
              ]),
              TimeoutInMinutes: v.optional(
                v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'How long in minutes, from 5 to 480 (8 hours), for AWS CodeBuild to wait until timing out any related build that does not get marked as completed. The default is 60 minutes.',
                    ),
                  ),
                ]),
              ),
            }),
            v.description('Settings for an AWS CodeBuild build.'),
          ),
        ),
        AutoCreateApplication: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Process: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TagSchema),
          ),
        ),
        Action: v.literal('CreateApplicationVersion'),
        Version: v.literal('2010-12-01'),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=CreateApplicationVersion',
    sValidator(
      'query',
      v.object({ Action: v.literal('CreateApplicationVersion'), Version: v.literal('2010-12-01') }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
