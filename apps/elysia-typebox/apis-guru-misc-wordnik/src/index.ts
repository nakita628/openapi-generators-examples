import { Elysia } from 'elysia'
import { wordJson } from './modules/wordJson'
import { wordsJson } from './modules/wordsJson'

export const app = new Elysia().use(wordJson).use(wordsJson)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
