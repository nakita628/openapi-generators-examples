import { Elysia } from 'elysia'
import { root } from './modules/root'
import { chatTokenize } from './modules/chatTokenize'
import { generate } from './modules/generate'
import { generateStream } from './modules/generateStream'
import { health } from './modules/health'
import { info } from './modules/info'
import { invocations } from './modules/invocations'
import { metrics } from './modules/metrics'
import { tokenize } from './modules/tokenize'
import { v1 } from './modules/v1'

export const app = new Elysia()
  .use(root)
  .use(chatTokenize)
  .use(generate)
  .use(generateStream)
  .use(health)
  .use(info)
  .use(invocations)
  .use(metrics)
  .use(tokenize)
  .use(v1)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
