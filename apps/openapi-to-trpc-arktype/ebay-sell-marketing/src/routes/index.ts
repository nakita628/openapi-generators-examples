import { initTRPC } from '@trpc/server'
import { adCampaignRouter } from './ad-campaign'
import { adReportRouter } from './ad-report'
import { adReportMetadataRouter } from './ad-report-metadata'
import { adReportTaskRouter } from './ad-report-task'
import { bulkCreateNegativeKeywordRouter } from './bulk-create-negative-keyword'
import { bulkUpdateNegativeKeywordRouter } from './bulk-update-negative-keyword'
import { itemPriceMarkdownRouter } from './item-price-markdown'
import { itemPromotionRouter } from './item-promotion'
import { negativeKeywordRouter } from './negative-keyword'
import { promotionRouter } from './promotion'
import { promotionReportRouter } from './promotion-report'
import { promotionSummaryReportRouter } from './promotion-summary-report'

const t = initTRPC.create()

export const appRouter = t.router({
  adCampaign: adCampaignRouter,
  adReport: adReportRouter,
  adReportMetadata: adReportMetadataRouter,
  adReportTask: adReportTaskRouter,
  bulkCreateNegativeKeyword: bulkCreateNegativeKeywordRouter,
  bulkUpdateNegativeKeyword: bulkUpdateNegativeKeywordRouter,
  itemPriceMarkdown: itemPriceMarkdownRouter,
  itemPromotion: itemPromotionRouter,
  negativeKeyword: negativeKeywordRouter,
  promotion: promotionRouter,
  promotionReport: promotionReportRouter,
  promotionSummaryReport: promotionSummaryReportRouter,
})
