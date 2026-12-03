import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceListLaunchPathsHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceListLaunchPathsHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.ListLaunchPaths',
  postXAmzTargetAWS242ServiceCatalogServiceListLaunchPathsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
