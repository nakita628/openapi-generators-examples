import { Elysia } from 'elysia'
import { hpcer } from './modules/hpcer'
import { hscer } from './modules/hscer'
import { hsmgr } from './modules/hsmgr'
import { nchsc } from './modules/nchsc'
import { nctsc } from './modules/nctsc'
import { nsesc } from './modules/nsesc'
import { nstsc } from './modules/nstsc'
import { ntltr } from './modules/ntltr'
import { ntmks } from './modules/ntmks'
import { skhsc } from './modules/skhsc'
import { sktsc } from './modules/sktsc'
import { spcer } from './modules/spcer'
import { sscer } from './modules/sscer'
import { ssmgr } from './modules/ssmgr'
import { tetcr } from './modules/tetcr'
import { tetms } from './modules/tetms'

export const app = new Elysia()
  .use(hpcer)
  .use(hscer)
  .use(hsmgr)
  .use(nchsc)
  .use(nctsc)
  .use(nsesc)
  .use(nstsc)
  .use(ntltr)
  .use(ntmks)
  .use(skhsc)
  .use(sktsc)
  .use(spcer)
  .use(sscer)
  .use(ssmgr)
  .use(tetcr)
  .use(tetms)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
