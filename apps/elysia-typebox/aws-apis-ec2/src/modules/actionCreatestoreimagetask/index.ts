import { Elysia, t } from 'elysia'
import { S3ObjectTagSchema, StringSchema } from '../../components/schemas'
import { ActionCreatestoreimagetaskModel } from './model'

export const actionCreatestoreimagetask = new Elysia()
  .model({ S3ObjectTag: S3ObjectTagSchema, String: StringSchema })
  .get('/#Action=CreateStoreImageTask', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatestoreimagetaskModel.GET_CreateStoreImageTaskQuery,
    headers: ActionCreatestoreimagetaskModel.GET_CreateStoreImageTaskHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Stores an AMI as a single object in an Amazon S3 bucket.</p> <p>To use this API, you must have the required permissions. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ami-store-restore.html#ami-s3-permissions">Permissions for storing and restoring AMIs using Amazon S3</a> in the <i>Amazon EC2 User Guide</i>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ami-store-restore.html">Store and restore an AMI using Amazon S3</a> in the <i>Amazon EC2 User Guide</i>.</p>',
      operationId: 'GET_CreateStoreImageTask',
    },
  })
  .post('/#Action=CreateStoreImageTask', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatestoreimagetaskModel.POST_CreateStoreImageTaskQuery,
    headers: ActionCreatestoreimagetaskModel.POST_CreateStoreImageTaskHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Stores an AMI as a single object in an Amazon S3 bucket.</p> <p>To use this API, you must have the required permissions. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ami-store-restore.html#ami-s3-permissions">Permissions for storing and restoring AMIs using Amazon S3</a> in the <i>Amazon EC2 User Guide</i>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ami-store-restore.html">Store and restore an AMI using Amazon S3</a> in the <i>Amazon EC2 User Guide</i>.</p>',
      operationId: 'POST_CreateStoreImageTask',
    },
  })
