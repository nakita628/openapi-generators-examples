import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceNotifyUpdateProvisionedProductEngineWorkflowResultHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceNotifyUpdateProvisionedProductEngineWorkflowResultHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.NotifyUpdateProvisionedProductEngineWorkflowResult',
    postXAmzTargetAWS242ServiceCatalogServiceNotifyUpdateProvisionedProductEngineWorkflowResultHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
