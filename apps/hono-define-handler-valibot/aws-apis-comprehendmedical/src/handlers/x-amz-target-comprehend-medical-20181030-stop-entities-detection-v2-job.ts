import { Hono } from 'hono'
import { postXAmzTargetComprehendMedical20181030StopEntitiesDetectionV2JobHandler } from '../routes'

export const xAmzTargetComprehendMedical20181030StopEntitiesDetectionV2JobHandler = new Hono().post(
  '/#X-Amz-Target=ComprehendMedical_20181030.StopEntitiesDetectionV2Job',
  postXAmzTargetComprehendMedical20181030StopEntitiesDetectionV2JobHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
