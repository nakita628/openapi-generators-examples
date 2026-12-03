import { Elysia } from 'elysia'
import { aecmw } from './modules/aecmw'
import { aemtw } from './modules/aemtw'
import { agcer } from './modules/agcer'
import { alimw } from './modules/alimw'
import { arcmw } from './modules/arcmw'
import { armtw } from './modules/armtw'
import { bacer } from './modules/bacer'
import { bhcer } from './modules/bhcer'
import { bpcrd } from './modules/bpcrd'
import { btcer } from './modules/btcer'
import { cecer } from './modules/cecer'
import { chcer } from './modules/chcer'
import { clcer } from './modules/clcer'
import { coprg } from './modules/coprg'
import { dccer } from './modules/dccer'
import { dmcer } from './modules/dmcer'
import { dpicr } from './modules/dpicr'
import { dtcer } from './modules/dtcer'
import { ercer } from './modules/ercer'
import { ffcer } from './modules/ffcer'
import { igcer } from './modules/igcer'
import { incer } from './modules/incer'
import { lhcer } from './modules/lhcer'
import { mncer } from './modules/mncer'
import { mnrga } from './modules/mnrga'
import { obcer } from './modules/obcer'
import { racer } from './modules/racer'
import { rmcer } from './modules/rmcer'
import { secer } from './modules/secer'
import { shcer } from './modules/shcer'
import { sicrd } from './modules/sicrd'
import { srcer } from './modules/srcer'

export const app = new Elysia()
  .use(aecmw)
  .use(aemtw)
  .use(agcer)
  .use(alimw)
  .use(arcmw)
  .use(armtw)
  .use(bacer)
  .use(bhcer)
  .use(bpcrd)
  .use(btcer)
  .use(cecer)
  .use(chcer)
  .use(clcer)
  .use(coprg)
  .use(dccer)
  .use(dmcer)
  .use(dpicr)
  .use(dtcer)
  .use(ercer)
  .use(ffcer)
  .use(igcer)
  .use(incer)
  .use(lhcer)
  .use(mncer)
  .use(mnrga)
  .use(obcer)
  .use(racer)
  .use(rmcer)
  .use(secer)
  .use(shcer)
  .use(sicrd)
  .use(srcer)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
