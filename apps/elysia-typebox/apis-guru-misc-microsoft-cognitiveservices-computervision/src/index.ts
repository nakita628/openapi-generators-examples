import { Elysia } from 'elysia'
import { analyze } from './modules/analyze'
import { areaofinterest } from './modules/areaofinterest'
import { describe } from './modules/describe'
import { detect } from './modules/detect'
import { generatethumbnail } from './modules/generatethumbnail'
import { models } from './modules/models'
import { ocr } from './modules/ocr'
import { tag } from './modules/tag'

export const app = new Elysia()
  .use(analyze)
  .use(areaofinterest)
  .use(describe)
  .use(detect)
  .use(generatethumbnail)
  .use(models)
  .use(ocr)
  .use(tag)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
