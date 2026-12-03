import { Elysia } from 'elysia'
import { cmcer } from './modules/cmcer'
import { cncer } from './modules/cncer'
import { ctcer } from './modules/ctcer'
import { dmcer } from './modules/dmcer'
import { dpcer } from './modules/dpcer'
import { dscer } from './modules/dscer'
import { fmcer } from './modules/fmcer'
import { idcer } from './modules/idcer'
import { imcer } from './modules/imcer'
import { incer } from './modules/incer'
import { lfcer } from './modules/lfcer'
import { lhcer } from './modules/lhcer'
import { locer } from './modules/locer'
import { mncer } from './modules/mncer'
import { nrcer } from './modules/nrcer'
import { ntcer } from './modules/ntcer'
import { oscer } from './modules/oscer'
import { pncer } from './modules/pncer'
import { pscer } from './modules/pscer'
import { rlcer } from './modules/rlcer'
import { rscer } from './modules/rscer'
import { slcer } from './modules/slcer'
import { vlcer } from './modules/vlcer'
import { wwcer } from './modules/wwcer'

export const app = new Elysia()
  .use(cmcer)
  .use(cncer)
  .use(ctcer)
  .use(dmcer)
  .use(dpcer)
  .use(dscer)
  .use(fmcer)
  .use(idcer)
  .use(imcer)
  .use(incer)
  .use(lfcer)
  .use(lhcer)
  .use(locer)
  .use(mncer)
  .use(nrcer)
  .use(ntcer)
  .use(oscer)
  .use(pncer)
  .use(pscer)
  .use(rlcer)
  .use(rscer)
  .use(slcer)
  .use(vlcer)
  .use(wwcer)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
