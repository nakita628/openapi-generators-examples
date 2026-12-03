import { Elysia } from 'elysia'
import { xAmzTargetMarketplacecommerceanalytics20150701Generatedataset } from './modules/xAmzTargetMarketplacecommerceanalytics20150701Generatedataset'
import { xAmzTargetMarketplacecommerceanalytics20150701Startsupportdataexport } from './modules/xAmzTargetMarketplacecommerceanalytics20150701Startsupportdataexport'

export const app = new Elysia()
  .use(xAmzTargetMarketplacecommerceanalytics20150701Generatedataset)
  .use(xAmzTargetMarketplacecommerceanalytics20150701Startsupportdataexport)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
