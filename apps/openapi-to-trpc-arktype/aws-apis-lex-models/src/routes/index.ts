import { initTRPC } from '@trpc/server'
import { botsRouter } from './bots'
import { intentsRouter } from './intents'
import { slottypesRouter } from './slottypes'
import { builtinsRouter } from './builtins'
import { exportsRouter } from './exports'
import { importsRouter } from './imports'
import { migrationsRouter } from './migrations'
import { tagsRouter } from './tags'

const t = initTRPC.create()

export const appRouter = t.router({
  bots: botsRouter,
  intents: intentsRouter,
  slottypes: slottypesRouter,
  builtins: builtinsRouter,
  exports: exportsRouter,
  imports: importsRouter,
  migrations: migrationsRouter,
  tags: tagsRouter,
})
