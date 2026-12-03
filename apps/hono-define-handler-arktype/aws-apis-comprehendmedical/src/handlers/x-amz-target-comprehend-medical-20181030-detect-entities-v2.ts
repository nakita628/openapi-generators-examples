import { Hono } from 'hono'
import { postXAmzTargetComprehendMedical20181030DetectEntitiesV2Handler } from '../routes'

export const xAmzTargetComprehendMedical20181030DetectEntitiesV2Handler = new Hono().post(
  '/#X-Amz-Target=ComprehendMedical_20181030.DetectEntitiesV2',
  postXAmzTargetComprehendMedical20181030DetectEntitiesV2Handler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
