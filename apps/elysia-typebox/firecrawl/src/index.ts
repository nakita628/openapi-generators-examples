import { Elysia } from 'elysia'
import { monitor } from './modules/monitor'
import { scrape } from './modules/scrape'
import { parse } from './modules/parse'
import { batch } from './modules/batch'
import { crawl } from './modules/crawl'
import { map } from './modules/map'
import { extract } from './modules/extract'
import { agent } from './modules/agent'
import { team } from './modules/team'
import { search } from './modules/search'
import { interact } from './modules/interact'
import { support } from './modules/support'
import { feedback } from './modules/feedback'

export const app = new Elysia()
  .use(monitor)
  .use(scrape)
  .use(parse)
  .use(batch)
  .use(crawl)
  .use(map)
  .use(extract)
  .use(agent)
  .use(team)
  .use(search)
  .use(interact)
  .use(support)
  .use(feedback)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
