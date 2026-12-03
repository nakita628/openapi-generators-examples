import { Elysia } from 'elysia'
import { chcer } from './modules/chcer'
import { dncer } from './modules/dncer'
import { dpcer } from './modules/dpcer'
import { fslcs } from './modules/fslcs'
import { grred } from './modules/grred'
import { incer } from './modules/incer'
import { isoal } from './modules/isoal'
import { lvcer } from './modules/lvcer'
import { malcs } from './modules/malcs'
import { mpkby } from './modules/mpkby'
import { obcer } from './modules/obcer'
import { ritin } from './modules/ritin'
import { rmcer } from './modules/rmcer'
import { rscer } from './modules/rscer'
import { shcer } from './modules/shcer'
import { smcer } from './modules/smcer'
import { sslcs } from './modules/sslcs'
import { vrwmi } from './modules/vrwmi'

export const app = new Elysia()
  .use(chcer)
  .use(dncer)
  .use(dpcer)
  .use(fslcs)
  .use(grred)
  .use(incer)
  .use(isoal)
  .use(lvcer)
  .use(malcs)
  .use(mpkby)
  .use(obcer)
  .use(ritin)
  .use(rmcer)
  .use(rscer)
  .use(shcer)
  .use(smcer)
  .use(sslcs)
  .use(vrwmi)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
