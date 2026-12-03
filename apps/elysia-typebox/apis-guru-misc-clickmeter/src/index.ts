import { Elysia } from 'elysia'
import { account } from './modules/account'
import { aggregated } from './modules/aggregated'
import { clickstream } from './modules/clickstream'
import { conversions } from './modules/conversions'
import { datapoints } from './modules/datapoints'
import { domains } from './modules/domains'
import { groups } from './modules/groups'
import { hits } from './modules/hits'
import { me } from './modules/me'
import { retargeting } from './modules/retargeting'
import { tags } from './modules/tags'

export const app = new Elysia()
  .use(account)
  .use(aggregated)
  .use(clickstream)
  .use(conversions)
  .use(datapoints)
  .use(domains)
  .use(groups)
  .use(hits)
  .use(me)
  .use(retargeting)
  .use(tags)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
