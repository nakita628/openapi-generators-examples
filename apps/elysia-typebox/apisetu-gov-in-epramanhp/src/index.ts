import { Elysia } from 'elysia'
import { agcer } from './modules/agcer'
import { bacer } from './modules/bacer'
import { bhcer } from './modules/bhcer'
import { chcer } from './modules/chcer'
import { dccer } from './modules/dccer'
import { ffcer } from './modules/ffcer'
import { incer } from './modules/incer'
import { lhcer } from './modules/lhcer'
import { mncer } from './modules/mncer'
import { obcer } from './modules/obcer'
import { psprt } from './modules/psprt'
import { racer } from './modules/racer'
import { rmcer } from './modules/rmcer'
import { shcer } from './modules/shcer'

export const app = new Elysia()
  .use(agcer)
  .use(bacer)
  .use(bhcer)
  .use(chcer)
  .use(dccer)
  .use(ffcer)
  .use(incer)
  .use(lhcer)
  .use(mncer)
  .use(obcer)
  .use(psprt)
  .use(racer)
  .use(rmcer)
  .use(shcer)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
