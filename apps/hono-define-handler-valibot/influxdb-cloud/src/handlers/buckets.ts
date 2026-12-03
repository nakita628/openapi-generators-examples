import { Hono } from 'hono'
import {
  getBucketsHandler,
  postBucketsHandler,
  getBucketsBucketIDHandler,
  deleteBucketsBucketIDHandler,
  patchBucketsBucketIDHandler,
  getBucketsBucketIDLabelsHandler,
  postBucketsBucketIDLabelsHandler,
  deleteBucketsBucketIDLabelsLabelIDHandler,
  getBucketsBucketIDMembersHandler,
  postBucketsBucketIDMembersHandler,
  deleteBucketsBucketIDMembersUserIDHandler,
  getBucketsBucketIDOwnersHandler,
  postBucketsBucketIDOwnersHandler,
  deleteBucketsBucketIDOwnersUserIDHandler,
  getBucketsBucketIDSchemaMeasurementsHandler,
  postBucketsBucketIDSchemaMeasurementsHandler,
  getBucketsBucketIDSchemaMeasurementsMeasurementIDHandler,
  patchBucketsBucketIDSchemaMeasurementsMeasurementIDHandler,
} from '../routes'

export const bucketsHandler = new Hono()
  .get(
    '/buckets',
    getBucketsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/buckets',
    postBucketsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/buckets/:bucketID',
    getBucketsBucketIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/buckets/:bucketID',
    deleteBucketsBucketIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/buckets/:bucketID',
    patchBucketsBucketIDHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/buckets/:bucketID/labels',
    getBucketsBucketIDLabelsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/buckets/:bucketID/labels',
    postBucketsBucketIDLabelsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/buckets/:bucketID/labels/:labelID',
    deleteBucketsBucketIDLabelsLabelIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/buckets/:bucketID/members',
    getBucketsBucketIDMembersHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/buckets/:bucketID/members',
    postBucketsBucketIDMembersHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/buckets/:bucketID/members/:userID',
    deleteBucketsBucketIDMembersUserIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/buckets/:bucketID/owners',
    getBucketsBucketIDOwnersHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/buckets/:bucketID/owners',
    postBucketsBucketIDOwnersHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/buckets/:bucketID/owners/:userID',
    deleteBucketsBucketIDOwnersUserIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/buckets/:bucketID/schema/measurements',
    getBucketsBucketIDSchemaMeasurementsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/buckets/:bucketID/schema/measurements',
    postBucketsBucketIDSchemaMeasurementsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/buckets/:bucketID/schema/measurements/:measurementID',
    getBucketsBucketIDSchemaMeasurementsMeasurementIDHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/buckets/:bucketID/schema/measurements/:measurementID',
    patchBucketsBucketIDSchemaMeasurementsMeasurementIDHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
