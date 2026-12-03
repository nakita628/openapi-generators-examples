import { Hono } from 'hono'
import { postDescribeFleetMetadataHandler } from '../routes'

export const describeFleetMetadataHandler = new Hono().post(
  '/describeFleetMetadata',
  postDescribeFleetMetadataHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
