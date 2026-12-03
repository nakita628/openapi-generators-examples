import { initTRPC } from '@trpc/server'
import { cqactionsHtmlRouter } from './cqactions-html'
import { appsRouter } from './apps'
import { binRouter } from './bin'
import { crxRouter } from './crx'
import { etcRouter } from './etc'
import { libsRouter } from './libs'
import { systemRouter } from './system'
import { rootRouter } from './root'

const t = initTRPC.create()

export const appRouter = t.router({
  cqactionsHtml: cqactionsHtmlRouter,
  apps: appsRouter,
  bin: binRouter,
  crx: crxRouter,
  etc: etcRouter,
  libs: libsRouter,
  system: systemRouter,
  root: rootRouter,
})
