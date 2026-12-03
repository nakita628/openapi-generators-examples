import { Elysia, t } from 'elysia'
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
  TagKeySchema,
  TagValueSchema,
} from '../../components/schemas'
import { ActionCreateapplicationversionModel } from './model'

export const actionCreateapplicationversion = new Elysia()
  .model({
    BoxedInt: BoxedIntSchema,
    ComputeType: ComputeTypeSchema,
    NonEmptyString: NonEmptyStringSchema,
    S3Bucket: S3BucketSchema,
    S3Key: S3KeySchema,
    SourceLocation: SourceLocationSchema,
    SourceRepository: SourceRepositorySchema,
    SourceType: SourceTypeSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
  })
  .get('/#Action=CreateApplicationVersion', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateapplicationversionModel.GET_CreateApplicationVersionQuery,
    headers: ActionCreateapplicationversionModel.GET_CreateApplicationVersionHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description:
        "<p>Creates an application version for the specified application. You can create an application version from a source bundle in Amazon S3, a commit in AWS CodeCommit, or the output of an AWS CodeBuild build as follows:</p> <p>Specify a commit in an AWS CodeCommit repository with <code>SourceBuildInformation</code>.</p> <p>Specify a build in an AWS CodeBuild with <code>SourceBuildInformation</code> and <code>BuildConfiguration</code>.</p> <p>Specify a source bundle in S3 with <code>SourceBundle</code> </p> <p>Omit both <code>SourceBuildInformation</code> and <code>SourceBundle</code> to use the default sample application.</p> <note> <p>After you create an application version with a specified Amazon S3 bucket and key location, you can't change that Amazon S3 location. If you change the Amazon S3 location, you receive an exception when you attempt to launch an environment from the application version.</p> </note>",
      operationId: 'GET_CreateApplicationVersion',
    },
  })
  .post('/#Action=CreateApplicationVersion', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateapplicationversionModel.POST_CreateApplicationVersionQuery,
    headers: ActionCreateapplicationversionModel.POST_CreateApplicationVersionHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description:
        "<p>Creates an application version for the specified application. You can create an application version from a source bundle in Amazon S3, a commit in AWS CodeCommit, or the output of an AWS CodeBuild build as follows:</p> <p>Specify a commit in an AWS CodeCommit repository with <code>SourceBuildInformation</code>.</p> <p>Specify a build in an AWS CodeBuild with <code>SourceBuildInformation</code> and <code>BuildConfiguration</code>.</p> <p>Specify a source bundle in S3 with <code>SourceBundle</code> </p> <p>Omit both <code>SourceBuildInformation</code> and <code>SourceBundle</code> to use the default sample application.</p> <note> <p>After you create an application version with a specified Amazon S3 bucket and key location, you can't change that Amazon S3 location. If you change the Amazon S3 location, you receive an exception when you attempt to launch an environment from the application version.</p> </note>",
      operationId: 'POST_CreateApplicationVersion',
    },
  })
