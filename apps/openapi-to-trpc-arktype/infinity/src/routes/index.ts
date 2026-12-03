import { initTRPC } from '@trpc/server'
import { healthRouter } from './health'
import { rootRouter } from './root'
import { modelsRouter } from './models'
import { embeddingsRouter } from './embeddings'
import { rerankRouter } from './rerank'
import { classifyRouter } from './classify'
import { embeddingsImageRouter } from './embeddings-image'
import { embeddingsAudioRouter } from './embeddings-audio'
import { metricsRouter } from './metrics'

const t = initTRPC.create()

export const appRouter = t.router({
  health: healthRouter,
  root: rootRouter,
  models: modelsRouter,
  embeddings: embeddingsRouter,
  rerank: rerankRouter,
  classify: classifyRouter,
  embeddingsImage: embeddingsImageRouter,
  embeddingsAudio: embeddingsAudioRouter,
  metrics: metricsRouter,
})
