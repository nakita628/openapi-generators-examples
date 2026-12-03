import { Elysia } from 'elysia'
import { BucketSchema, ListBucketsResponseSchema } from '../../components/schemas'
import { V1betaModel } from './model'

export const v1beta = new Elysia()
  .model({ Bucket: BucketSchema, ListBucketsResponse: ListBucketsResponseSchema })
  .get('/v1beta/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.firebasestorageProjectsBucketsGetParams,
    query: V1betaModel.firebasestorageProjectsBucketsGetQuery,
    response: { 200: 'Bucket' },
    detail: {
      tags: ['projects'],
      description: 'Gets a single linked storage bucket.',
      operationId: 'firebasestorage.projects.buckets.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
      ],
    },
  })
  .get('/v1beta/:parent/buckets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.firebasestorageProjectsBucketsListParams,
    query: V1betaModel.firebasestorageProjectsBucketsListQuery,
    response: { 200: 'ListBucketsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists the linked storage buckets for a project.',
      operationId: 'firebasestorage.projects.buckets.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
      ],
    },
  })
