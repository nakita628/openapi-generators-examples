import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ApplicationVersionDescriptionMessageSchema)),
            },
          },
        },
        '480': {
          description: 'TooManyApplicationsException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(TooManyApplicationsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'TooManyApplicationVersionsException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(TooManyApplicationVersionsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InsufficientPrivilegesException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InsufficientPrivilegesExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'S3LocationNotInServiceRegionException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(S3LocationNotInServiceRegionExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'CodeBuildNotInServiceRegionException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(CodeBuildNotInServiceRegionExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ApplicationName: Type.String({ minLength: 1, maxLength: 100 }),
          VersionLabel: Type.String({ minLength: 1, maxLength: 100 }),
          Description: Type.Optional(Type.String({ maxLength: 200 })),
          SourceBuildInformation: Type.Optional(
            Type.Object(
              {
                SourceType: Type.Intersect([
                  SourceTypeSchema,
                  Type.Any({
                    description:
                      '<p>The type of repository.</p> <ul> <li> <p> <code>Git</code> </p> </li> <li> <p> <code>Zip</code> </p> </li> </ul>',
                  }),
                ]),
                SourceRepository: Type.Intersect([
                  SourceRepositorySchema,
                  Type.Any({
                    description:
                      '<p>Location where the repository is stored.</p> <ul> <li> <p> <code>CodeCommit</code> </p> </li> <li> <p> <code>S3</code> </p> </li> </ul>',
                  }),
                ]),
                SourceLocation: Type.Intersect([
                  SourceLocationSchema,
                  Type.Any({
                    description:
                      '<p>The location of the source code, as a formatted string, depending on the value of <code>SourceRepository</code> </p> <ul> <li> <p>For <code>CodeCommit</code>, the format is the repository name and commit ID, separated by a forward slash. For example, <code>my-git-repo/265cfa0cf6af46153527f55d6503ec030551f57a</code>.</p> </li> <li> <p>For <code>S3</code>, the format is the S3 bucket name and object key, separated by a forward slash. For example, <code>my-s3-bucket/Folders/my-source-file</code>.</p> </li> </ul>',
                  }),
                ]),
              },
              { description: 'Location of the source code for an application version.' },
            ),
          ),
          SourceBundle: Type.Optional(
            Type.Object(
              {
                S3Bucket: Type.Optional(
                  Type.Intersect([
                    S3BucketSchema,
                    Type.Any({ description: 'The Amazon S3 bucket where the data is located.' }),
                  ]),
                ),
                S3Key: Type.Optional(
                  Type.Intersect([
                    S3KeySchema,
                    Type.Any({ description: 'The Amazon S3 key where the data is located.' }),
                  ]),
                ),
              },
              { description: 'The bucket and key of an item stored in Amazon S3.' },
            ),
          ),
          BuildConfiguration: Type.Optional(
            Type.Object(
              {
                ArtifactName: Type.Optional(
                  Type.Intersect([
                    StringSchema,
                    Type.Any({
                      description:
                        'The name of the artifact of the CodeBuild build. If provided, Elastic Beanstalk stores the build artifact in the S3 location <i>S3-bucket</i>/resources/<i>application-name</i>/codebuild/codebuild-<i>version-label</i>-<i>artifact-name</i>.zip. If not provided, Elastic Beanstalk stores the build artifact in the S3 location <i>S3-bucket</i>/resources/<i>application-name</i>/codebuild/codebuild-<i>version-label</i>.zip. ',
                    }),
                  ]),
                ),
                CodeBuildServiceRole: Type.Intersect([
                  NonEmptyStringSchema,
                  Type.Any({
                    description:
                      'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that enables AWS CodeBuild to interact with dependent AWS services on behalf of the AWS account.',
                  }),
                ]),
                ComputeType: Type.Optional(
                  Type.Intersect([
                    ComputeTypeSchema,
                    Type.Any({
                      description:
                        '<p>Information about the compute resources the build project will use.</p> <ul> <li> <p> <code>BUILD_GENERAL1_SMALL: Use up to 3 GB memory and 2 vCPUs for builds</code> </p> </li> <li> <p> <code>BUILD_GENERAL1_MEDIUM: Use up to 7 GB memory and 4 vCPUs for builds</code> </p> </li> <li> <p> <code>BUILD_GENERAL1_LARGE: Use up to 15 GB memory and 8 vCPUs for builds</code> </p> </li> </ul>',
                    }),
                  ]),
                ),
                Image: Type.Intersect([
                  NonEmptyStringSchema,
                  Type.Any({
                    description: 'The ID of the Docker image to use for this build project.',
                  }),
                ]),
                TimeoutInMinutes: Type.Optional(
                  Type.Intersect([
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Any({
                      description:
                        'How long in minutes, from 5 to 480 (8 hours), for AWS CodeBuild to wait until timing out any related build that does not get marked as completed. The default is 60 minutes.',
                    }),
                  ]),
                ),
              },
              { description: 'Settings for an AWS CodeBuild build.' },
            ),
          ),
          AutoCreateApplication: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          Process: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          Tags: Type.Optional(Type.Array(TagSchema)),
          Action: Type.Literal('CreateApplicationVersion'),
          Version: Type.Literal('2010-12-01'),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ApplicationVersionDescriptionMessageSchema)),
            },
          },
        },
        '480': {
          description: 'TooManyApplicationsException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(TooManyApplicationsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'TooManyApplicationVersionsException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(TooManyApplicationVersionsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InsufficientPrivilegesException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InsufficientPrivilegesExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'S3LocationNotInServiceRegionException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(S3LocationNotInServiceRegionExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'CodeBuildNotInServiceRegionException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(CodeBuildNotInServiceRegionExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('CreateApplicationVersion'),
          Version: Type.Literal('2010-12-01'),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
