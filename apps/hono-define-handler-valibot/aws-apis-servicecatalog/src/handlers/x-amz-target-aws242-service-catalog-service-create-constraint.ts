import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceCreateConstraintHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceCreateConstraintHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.CreateConstraint',
  postXAmzTargetAWS242ServiceCatalogServiceCreateConstraintHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
