import { Hono } from 'hono'
import { postXAmzTargetComprehendMedical20181030StartEntitiesDetectionV2JobHandler } from '../routes'

export const xAmzTargetComprehendMedical20181030StartEntitiesDetectionV2JobHandler =
  new Hono().post(
    '/#X-Amz-Target=ComprehendMedical_20181030.StartEntitiesDetectionV2Job',
    postXAmzTargetComprehendMedical20181030StartEntitiesDetectionV2JobHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
