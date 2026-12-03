import { Elysia } from 'elysia'
import { brlcs } from './modules/brlcs'
import { dpcer } from './modules/dpcer'
import { fmcer } from './modules/fmcer'
import { incer } from './modules/incer'
import { lccep } from './modules/lccep'
import { ndcer } from './modules/ndcer'
import { obcer } from './modules/obcer'
import { rmcer } from './modules/rmcer'
import { rscer } from './modules/rscer'
import { rucer } from './modules/rucer'
import { sicrd } from './modules/sicrd'
import { vlcer } from './modules/vlcer'

export const app = new Elysia()
  .use(brlcs)
  .use(dpcer)
  .use(fmcer)
  .use(incer)
  .use(lccep)
  .use(ndcer)
  .use(obcer)
  .use(rmcer)
  .use(rscer)
  .use(rucer)
  .use(sicrd)
  .use(vlcer)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
