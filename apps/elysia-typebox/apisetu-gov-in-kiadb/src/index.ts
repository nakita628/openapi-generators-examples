import { Elysia } from 'elysia'
import { alltr } from './modules/alltr'
import { bknoc } from './modules/bknoc'
import { bpcer } from './modules/bpcer'
import { cfltr } from './modules/cfltr'
import { lcsag } from './modules/lcsag'
import { pscer } from './modules/pscer'
import { psnoc } from './modules/psnoc'
import { wtrbl } from './modules/wtrbl'

export const app = new Elysia()
  .use(alltr)
  .use(bknoc)
  .use(bpcer)
  .use(cfltr)
  .use(lcsag)
  .use(pscer)
  .use(psnoc)
  .use(wtrbl)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
