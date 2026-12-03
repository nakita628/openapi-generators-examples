import { Elysia } from 'elysia'
import { search } from './modules/search'
import { autocomplete } from './modules/autocomplete'
import { bulk } from './modules/bulk'
import { deleteModule } from './modules/delete'
import { insert } from './modules/insert'
import { pq } from './modules/pq'
import { replace } from './modules/replace'
import { sql } from './modules/sql'
import { token } from './modules/token'
import { update } from './modules/update'

export const app = new Elysia()
  .use(search)
  .use(autocomplete)
  .use(bulk)
  .use(deleteModule)
  .use(insert)
  .use(pq)
  .use(replace)
  .use(sql)
  .use(token)
  .use(update)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
