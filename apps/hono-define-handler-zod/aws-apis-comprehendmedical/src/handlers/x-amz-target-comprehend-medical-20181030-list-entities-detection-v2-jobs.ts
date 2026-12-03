import { Hono } from 'hono'
import { postXAmzTargetComprehendMedical20181030ListEntitiesDetectionV2JobsHandler } from '../routes'

export const xAmzTargetComprehendMedical20181030ListEntitiesDetectionV2JobsHandler =
  new Hono().post(
    '/#X-Amz-Target=ComprehendMedical_20181030.ListEntitiesDetectionV2Jobs',
    postXAmzTargetComprehendMedical20181030ListEntitiesDetectionV2JobsHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
