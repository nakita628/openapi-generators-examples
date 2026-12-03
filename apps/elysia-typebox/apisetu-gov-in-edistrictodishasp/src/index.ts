import { Elysia } from 'elysia'
import { egcer } from './modules/egcer'
import { ewcer } from './modules/ewcer'
import { incer } from './modules/incer'
import { lhcer } from './modules/lhcer'
import { obcer } from './modules/obcer'
import { rscer } from './modules/rscer'
import { shcer } from './modules/shcer'

export const app = new Elysia()
  .use(egcer)
  .use(ewcer)
  .use(incer)
  .use(lhcer)
  .use(obcer)
  .use(rscer)
  .use(shcer)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
