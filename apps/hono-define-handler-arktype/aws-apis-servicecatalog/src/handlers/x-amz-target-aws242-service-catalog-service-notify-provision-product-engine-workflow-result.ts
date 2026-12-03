import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceNotifyProvisionProductEngineWorkflowResultHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceNotifyProvisionProductEngineWorkflowResultHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.NotifyProvisionProductEngineWorkflowResult',
    postXAmzTargetAWS242ServiceCatalogServiceNotifyProvisionProductEngineWorkflowResultHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
