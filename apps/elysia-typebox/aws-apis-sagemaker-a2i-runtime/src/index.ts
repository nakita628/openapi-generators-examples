import { Elysia } from 'elysia'
import { humanLoops } from './modules/humanLoops'
import { humanLoopsFlowdefinitionarn } from './modules/humanLoopsFlowdefinitionarn'

export const app = new Elysia().use(humanLoops).use(humanLoopsFlowdefinitionarn)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
