import { Hono } from 'hono'
import { postXAmzTargetComputeOptimizerServiceUpdateEnrollmentStatusHandler } from '../routes'

export const xAmzTargetComputeOptimizerServiceUpdateEnrollmentStatusHandler = new Hono().post(
  '/#X-Amz-Target=ComputeOptimizerService.UpdateEnrollmentStatus',
  postXAmzTargetComputeOptimizerServiceUpdateEnrollmentStatusHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
