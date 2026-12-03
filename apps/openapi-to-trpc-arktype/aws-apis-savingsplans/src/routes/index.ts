import { initTRPC } from '@trpc/server'
import { CreateSavingsPlanRouter } from './create-savings-plan'
import { DeleteQueuedSavingsPlanRouter } from './delete-queued-savings-plan'
import { DescribeSavingsPlanRatesRouter } from './describe-savings-plan-rates'
import { DescribeSavingsPlansRouter } from './describe-savings-plans'
import { DescribeSavingsPlansOfferingRatesRouter } from './describe-savings-plans-offering-rates'
import { DescribeSavingsPlansOfferingsRouter } from './describe-savings-plans-offerings'
import { ListTagsForResourceRouter } from './list-tags-for-resource'
import { TagResourceRouter } from './tag-resource'
import { UntagResourceRouter } from './untag-resource'

const t = initTRPC.create()

export const appRouter = t.router({
  CreateSavingsPlan: CreateSavingsPlanRouter,
  DeleteQueuedSavingsPlan: DeleteQueuedSavingsPlanRouter,
  DescribeSavingsPlanRates: DescribeSavingsPlanRatesRouter,
  DescribeSavingsPlans: DescribeSavingsPlansRouter,
  DescribeSavingsPlansOfferingRates: DescribeSavingsPlansOfferingRatesRouter,
  DescribeSavingsPlansOfferings: DescribeSavingsPlansOfferingsRouter,
  ListTagsForResource: ListTagsForResourceRouter,
  TagResource: TagResourceRouter,
  UntagResource: UntagResourceRouter,
})
