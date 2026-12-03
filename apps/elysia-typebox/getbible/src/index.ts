import { Elysia } from 'elysia'
import { translationsJson } from './modules/translationsJson'
import { translationsTxt } from './modules/translationsTxt'
import { translationsSha } from './modules/translationsSha'
import { checksumJson } from './modules/checksumJson'
import { checksumTxt } from './modules/checksumTxt'
import { checksumSha } from './modules/checksumSha'
import { booksJson } from './modules/booksJson'
import { booksTxt } from './modules/booksTxt'
import { booksSha } from './modules/booksSha'
import { chaptersJson } from './modules/chaptersJson'
import { chaptersTxt } from './modules/chaptersTxt'
import { chaptersSha } from './modules/chaptersSha'
import { openapiJson } from './modules/openapiJson'
import { openapiSha } from './modules/openapiSha'

export const app = new Elysia()
  .use(translationsJson)
  .use(translationsTxt)
  .use(translationsSha)
  .use(checksumJson)
  .use(checksumTxt)
  .use(checksumSha)
  .use(booksJson)
  .use(booksTxt)
  .use(booksSha)
  .use(chaptersJson)
  .use(chaptersTxt)
  .use(chaptersSha)
  .use(openapiJson)
  .use(openapiSha)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
