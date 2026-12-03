import { Hono } from 'hono'
import { postDescribeMediaStorageConfigurationHandler } from '../routes'

export const describeMediaStorageConfigurationHandler = new Hono().post(
  '/describeMediaStorageConfiguration',
  postDescribeMediaStorageConfigurationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
