import { Elysia } from 'elysia'
import { search } from './modules/search'
import { contents } from './modules/contents'
import { answer } from './modules/answer'
import { findsimilar } from './modules/findsimilar'
import { monitors } from './modules/monitors'
import { agent } from './modules/agent'
import { batches } from './modules/batches'
import { v0 } from './modules/v0'

export const app = new Elysia()
  .use(search)
  .use(contents)
  .use(answer)
  .use(findsimilar)
  .use(monitors)
  .use(agent)
  .use(batches)
  .use(v0)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
