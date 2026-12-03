import { Elysia, t } from 'elysia'
import {
  ResourceTypeSchema,
  StringSchema,
  TagSchema,
  TagListSchema,
  TagSpecificationSchema,
} from '../../components/schemas'
import { ActionCreaterestoreimagetaskModel } from './model'

export const actionCreaterestoreimagetask = new Elysia()
  .model({
    ResourceType: ResourceTypeSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
    TagSpecification: TagSpecificationSchema,
  })
  .get('/#Action=CreateRestoreImageTask', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreaterestoreimagetaskModel.GET_CreateRestoreImageTaskQuery,
    headers: ActionCreaterestoreimagetaskModel.GET_CreateRestoreImageTaskHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Starts a task that restores an AMI from an Amazon S3 object that was previously created by using <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateStoreImageTask.html">CreateStoreImageTask</a>.</p> <p>To use this API, you must have the required permissions. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ami-store-restore.html#ami-s3-permissions">Permissions for storing and restoring AMIs using Amazon S3</a> in the <i>Amazon EC2 User Guide</i>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ami-store-restore.html">Store and restore an AMI using Amazon S3</a> in the <i>Amazon EC2 User Guide</i>.</p>',
      operationId: 'GET_CreateRestoreImageTask',
    },
  })
  .post('/#Action=CreateRestoreImageTask', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreaterestoreimagetaskModel.POST_CreateRestoreImageTaskQuery,
    headers: ActionCreaterestoreimagetaskModel.POST_CreateRestoreImageTaskHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Starts a task that restores an AMI from an Amazon S3 object that was previously created by using <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateStoreImageTask.html">CreateStoreImageTask</a>.</p> <p>To use this API, you must have the required permissions. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ami-store-restore.html#ami-s3-permissions">Permissions for storing and restoring AMIs using Amazon S3</a> in the <i>Amazon EC2 User Guide</i>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ami-store-restore.html">Store and restore an AMI using Amazon S3</a> in the <i>Amazon EC2 User Guide</i>.</p>',
      operationId: 'POST_CreateRestoreImageTask',
    },
  })
