import { Elysia, t } from 'elysia'
import { ActionCreatestoragelocationModel } from './model'

export const actionCreatestoragelocation = new Elysia()
  .get('/#Action=CreateStorageLocation', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatestoragelocationModel.GET_CreateStorageLocationQuery,
    headers: ActionCreatestoragelocationModel.GET_CreateStorageLocationHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Creates a bucket in Amazon S3 to store application versions, logs, and other files used by Elastic Beanstalk environments. The Elastic Beanstalk console and EB CLI call this API the first time you create an environment in a region. If the storage location already exists, <code>CreateStorageLocation</code> still returns the bucket name but does not create a new bucket.',
      operationId: 'GET_CreateStorageLocation',
    },
  })
  .post('/#Action=CreateStorageLocation', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatestoragelocationModel.POST_CreateStorageLocationQuery,
    headers: ActionCreatestoragelocationModel.POST_CreateStorageLocationHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Creates a bucket in Amazon S3 to store application versions, logs, and other files used by Elastic Beanstalk environments. The Elastic Beanstalk console and EB CLI call this API the first time you create an environment in a region. If the storage location already exists, <code>CreateStorageLocation</code> still returns the bucket name but does not create a new bucket.',
      operationId: 'POST_CreateStorageLocation',
    },
  })
