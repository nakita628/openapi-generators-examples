import { Hono } from 'hono'
import { postXAmzTargetComprehendMedical20181030DetectEntitiesHandler } from '../routes'

export const xAmzTargetComprehendMedical20181030DetectEntitiesHandler = new Hono().post(
  '/#X-Amz-Target=ComprehendMedical_20181030.DetectEntities',
  postXAmzTargetComprehendMedical20181030DetectEntitiesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
