import { Elysia } from 'elysia'
import { cripc } from './modules/cripc'
import { cvipc } from './modules/cvipc'
import { egipc } from './modules/egipc'
import { gicer } from './modules/gicer'
import { hlipc } from './modules/hlipc'
import { hmipc } from './modules/hmipc'
import { miipc } from './modules/miipc'
import { mripc } from './modules/mripc'
import { pripc } from './modules/pripc'
import { twipc } from './modules/twipc'

export const app = new Elysia()
  .use(cripc)
  .use(cvipc)
  .use(egipc)
  .use(gicer)
  .use(hlipc)
  .use(hmipc)
  .use(miipc)
  .use(mripc)
  .use(pripc)
  .use(twipc)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
