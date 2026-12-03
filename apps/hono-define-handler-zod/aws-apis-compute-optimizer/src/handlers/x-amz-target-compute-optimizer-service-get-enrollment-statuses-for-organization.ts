import { Hono } from 'hono'
import { postXAmzTargetComputeOptimizerServiceGetEnrollmentStatusesForOrganizationHandler } from '../routes'

export const xAmzTargetComputeOptimizerServiceGetEnrollmentStatusesForOrganizationHandler =
  new Hono().post(
    '/#X-Amz-Target=ComputeOptimizerService.GetEnrollmentStatusesForOrganization',
    postXAmzTargetComputeOptimizerServiceGetEnrollmentStatusesForOrganizationHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
