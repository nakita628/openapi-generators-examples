import { Elysia } from 'elysia'
import { changestatus } from './modules/changestatus'
import { checkbalance } from './modules/checkbalance'
import { issue } from './modules/issue'
import { load } from './modules/load'
import { mergebalance } from './modules/mergebalance'
import { voidtransaction } from './modules/voidtransaction'

export const app = new Elysia()
  .use(changestatus)
  .use(checkbalance)
  .use(issue)
  .use(load)
  .use(mergebalance)
  .use(voidtransaction)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
