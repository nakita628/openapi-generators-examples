import { Elysia } from 'elysia'
import { cripc } from './modules/cripc'
import { cvipc } from './modules/cvipc'
import { egipc } from './modules/egipc'
import { hlipc } from './modules/hlipc'
import { hmipc } from './modules/hmipc'
import { mripc } from './modules/mripc'
import { podoc } from './modules/podoc'
import { pripc } from './modules/pripc'
import { tripc } from './modules/tripc'
import { twipc } from './modules/twipc'

export const app = new Elysia()
  .use(cripc)
  .use(cvipc)
  .use(egipc)
  .use(hlipc)
  .use(hmipc)
  .use(mripc)
  .use(podoc)
  .use(pripc)
  .use(tripc)
  .use(twipc)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
