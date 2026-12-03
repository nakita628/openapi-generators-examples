import { Hono } from 'hono'
import {
  postS3OutpostsCreateEndpointHandler,
  deleteS3OutpostsDeleteEndpointEndpointIdOutpostIdHandler,
  getS3OutpostsListEndpointsHandler,
  getS3OutpostsListOutpostsWithS3Handler,
  getS3OutpostsListSharedEndpointsOutpostIdHandler,
} from '../routes'

export const s3OutpostsHandler = new Hono()
  .post(
    '/S3Outposts/CreateEndpoint',
    postS3OutpostsCreateEndpointHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/S3Outposts/DeleteEndpoint#endpointId&outpostId',
    deleteS3OutpostsDeleteEndpointEndpointIdOutpostIdHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/S3Outposts/ListEndpoints',
    getS3OutpostsListEndpointsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/S3Outposts/ListOutpostsWithS3',
    getS3OutpostsListOutpostsWithS3Handler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/S3Outposts/ListSharedEndpoints#outpostId',
    getS3OutpostsListSharedEndpointsOutpostIdHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
