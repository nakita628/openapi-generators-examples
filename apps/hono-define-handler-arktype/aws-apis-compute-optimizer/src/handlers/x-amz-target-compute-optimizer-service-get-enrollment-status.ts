import { Hono } from 'hono'
import { postXAmzTargetComputeOptimizerServiceGetEnrollmentStatusHandler } from '../routes'

export const xAmzTargetComputeOptimizerServiceGetEnrollmentStatusHandler = new Hono().post(
  '/#X-Amz-Target=ComputeOptimizerService.GetEnrollmentStatus',
  postXAmzTargetComputeOptimizerServiceGetEnrollmentStatusHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
