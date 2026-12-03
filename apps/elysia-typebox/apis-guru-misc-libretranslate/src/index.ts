import { Elysia } from 'elysia'
import { detect } from './modules/detect'
import { frontend } from './modules/frontend'
import { languages } from './modules/languages'
import { suggest } from './modules/suggest'
import { translate } from './modules/translate'
import { translateFile } from './modules/translateFile'

export const app = new Elysia()
  .use(detect)
  .use(frontend)
  .use(languages)
  .use(suggest)
  .use(translate)
  .use(translateFile)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
