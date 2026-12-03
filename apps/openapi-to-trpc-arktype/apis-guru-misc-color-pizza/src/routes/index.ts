import { initTRPC } from '@trpc/server'
import { rootRouter } from './root'
import { listsRouter } from './lists'
import { namesRouter } from './names'
import { swatchRouter } from './swatch'

const t = initTRPC.create()

export const appRouter = t.router({
  root: rootRouter,
  lists: listsRouter,
  names: namesRouter,
  swatch: swatchRouter,
})
