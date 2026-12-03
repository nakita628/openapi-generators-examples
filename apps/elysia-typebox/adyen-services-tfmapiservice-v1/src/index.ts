import { Elysia } from 'elysia'
import { assignterminals } from './modules/assignterminals'
import { findterminal } from './modules/findterminal'
import { getstoresunderaccount } from './modules/getstoresunderaccount'
import { getterminaldetails } from './modules/getterminaldetails'
import { getterminalsunderaccount } from './modules/getterminalsunderaccount'

export const app = new Elysia()
  .use(assignterminals)
  .use(findterminal)
  .use(getstoresunderaccount)
  .use(getterminaldetails)
  .use(getterminalsunderaccount)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
