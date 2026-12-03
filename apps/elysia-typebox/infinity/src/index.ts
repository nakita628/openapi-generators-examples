import { Elysia } from 'elysia'
import { health } from './modules/health'
import { root } from './modules/root'
import { models } from './modules/models'
import { embeddings } from './modules/embeddings'
import { rerank } from './modules/rerank'
import { classify } from './modules/classify'
import { embeddingsImage } from './modules/embeddingsImage'
import { embeddingsAudio } from './modules/embeddingsAudio'
import { metrics } from './modules/metrics'

export const app = new Elysia()
  .use(health)
  .use(root)
  .use(models)
  .use(embeddings)
  .use(rerank)
  .use(classify)
  .use(embeddingsImage)
  .use(embeddingsAudio)
  .use(metrics)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
