import { initTRPC } from '@trpc/server'
import { botsRouter } from './bots'
import { exportsRouter } from './exports'
import { policyRouter } from './policy'
import { createuploadurlRouter } from './createuploadurl'
import { importsRouter } from './imports'
import { builtinsRouter } from './builtins'
import { tagsRouter } from './tags'

const t = initTRPC.create()

export const appRouter = t.router({
  bots: botsRouter,
  exports: exportsRouter,
  policy: policyRouter,
  createuploadurl: createuploadurlRouter,
  imports: importsRouter,
  builtins: builtinsRouter,
  tags: tagsRouter,
})
