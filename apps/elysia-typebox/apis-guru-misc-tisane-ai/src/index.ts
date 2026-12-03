import { Elysia } from 'elysia'
import { hypernyms } from './modules/hypernyms'
import { hyponyms } from './modules/hyponyms'
import { inflections } from './modules/inflections'
import { lm } from './modules/lm'
import { senses } from './modules/senses'
import { values } from './modules/values'

export const app = new Elysia()
  .use(hypernyms)
  .use(hyponyms)
  .use(inflections)
  .use(lm)
  .use(senses)
  .use(values)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
