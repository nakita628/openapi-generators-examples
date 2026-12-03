import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceUpdateConstraintHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceUpdateConstraintHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.UpdateConstraint',
  postXAmzTargetAWS242ServiceCatalogServiceUpdateConstraintHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
