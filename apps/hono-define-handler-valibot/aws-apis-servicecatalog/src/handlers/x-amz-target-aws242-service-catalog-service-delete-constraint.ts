import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceDeleteConstraintHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceDeleteConstraintHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.DeleteConstraint',
  postXAmzTargetAWS242ServiceCatalogServiceDeleteConstraintHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
