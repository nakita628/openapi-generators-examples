import { Elysia } from 'elysia'
import { collections } from './modules/collections'
import { synonymSets } from './modules/synonymSets'
import { curationSets } from './modules/curationSets'
import { conversations } from './modules/conversations'
import { keys } from './modules/keys'
import { aliases } from './modules/aliases'
import { debug } from './modules/debug'
import { health } from './modules/health'
import { operations } from './modules/operations'
import { config } from './modules/config'
import { multiSearch } from './modules/multiSearch'
import { analytics } from './modules/analytics'
import { metricsJson } from './modules/metricsJson'
import { statsJson } from './modules/statsJson'
import { stopwords } from './modules/stopwords'
import { presets } from './modules/presets'
import { stemming } from './modules/stemming'
import { nlSearchModels } from './modules/nlSearchModels'

export const app = new Elysia()
  .use(collections)
  .use(synonymSets)
  .use(curationSets)
  .use(conversations)
  .use(keys)
  .use(aliases)
  .use(debug)
  .use(health)
  .use(operations)
  .use(config)
  .use(multiSearch)
  .use(analytics)
  .use(metricsJson)
  .use(statsJson)
  .use(stopwords)
  .use(presets)
  .use(stemming)
  .use(nlSearchModels)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
