import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceDescribeConstraintHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceDescribeConstraintHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeConstraint',
  postXAmzTargetAWS242ServiceCatalogServiceDescribeConstraintHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
