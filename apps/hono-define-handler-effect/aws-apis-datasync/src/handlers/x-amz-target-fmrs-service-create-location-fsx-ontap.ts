import { Hono } from 'hono'
import { postXAmzTargetFmrsServiceCreateLocationFsxOntapHandler } from '../routes'

export const xAmzTargetFmrsServiceCreateLocationFsxOntapHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.CreateLocationFsxOntap',
  postXAmzTargetFmrsServiceCreateLocationFsxOntapHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
