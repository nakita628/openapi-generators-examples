import { Elysia } from 'elysia'
import { decode } from './modules/decode'
import { embed } from './modules/embed'
import { embedAll } from './modules/embedAll'
import { embedSparse } from './modules/embedSparse'
import { health } from './modules/health'
import { info } from './modules/info'
import { metrics } from './modules/metrics'
import { predict } from './modules/predict'
import { rerank } from './modules/rerank'
import { similarity } from './modules/similarity'
import { tokenize } from './modules/tokenize'
import { v1 } from './modules/v1'

export const app = new Elysia()
  .use(decode)
  .use(embed)
  .use(embedAll)
  .use(embedSparse)
  .use(health)
  .use(info)
  .use(metrics)
  .use(predict)
  .use(rerank)
  .use(similarity)
  .use(tokenize)
  .use(v1)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
