import { Elysia } from 'elysia'
import { adCampaign } from './modules/adCampaign'
import { adReport } from './modules/adReport'
import { adReportMetadata } from './modules/adReportMetadata'
import { adReportTask } from './modules/adReportTask'
import { bulkCreateNegativeKeyword } from './modules/bulkCreateNegativeKeyword'
import { bulkUpdateNegativeKeyword } from './modules/bulkUpdateNegativeKeyword'
import { itemPriceMarkdown } from './modules/itemPriceMarkdown'
import { itemPromotion } from './modules/itemPromotion'
import { negativeKeyword } from './modules/negativeKeyword'
import { promotion } from './modules/promotion'
import { promotionReport } from './modules/promotionReport'
import { promotionSummaryReport } from './modules/promotionSummaryReport'

export const app = new Elysia()
  .use(adCampaign)
  .use(adReport)
  .use(adReportMetadata)
  .use(adReportTask)
  .use(bulkCreateNegativeKeyword)
  .use(bulkUpdateNegativeKeyword)
  .use(itemPriceMarkdown)
  .use(itemPromotion)
  .use(negativeKeyword)
  .use(promotion)
  .use(promotionReport)
  .use(promotionSummaryReport)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
