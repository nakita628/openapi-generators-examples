import { Elysia } from 'elysia'
import { cripc } from './modules/cripc'
import { cvipc } from './modules/cvipc'
import { cyipc } from './modules/cyipc'
import { hlipc } from './modules/hlipc'
import { hmipc } from './modules/hmipc'
import { tripc } from './modules/tripc'
import { twipc } from './modules/twipc'

export const app = new Elysia()
  .use(cripc)
  .use(cvipc)
  .use(cyipc)
  .use(hlipc)
  .use(hmipc)
  .use(tripc)
  .use(twipc)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
