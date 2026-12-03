import { Elysia } from 'elysia'
import { classificationInclusions } from './modules/classificationInclusions'
import { classifications } from './modules/classifications'
import { credits } from './modules/credits'
import { episodes } from './modules/episodes'
import { images } from './modules/images'
import { mediaAssets } from './modules/mediaAssets'
import { networks } from './modules/networks'
import { people } from './modules/people'
import { seasons } from './modules/seasons'
import { series } from './modules/series'

export const app = new Elysia()
  .use(classificationInclusions)
  .use(classifications)
  .use(credits)
  .use(episodes)
  .use(images)
  .use(mediaAssets)
  .use(networks)
  .use(people)
  .use(seasons)
  .use(series)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
