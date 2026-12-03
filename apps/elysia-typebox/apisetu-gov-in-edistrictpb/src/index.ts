import { Elysia } from 'elysia'
import { btcer } from './modules/btcer'
import { dtcer } from './modules/dtcer'
import { ewcer } from './modules/ewcer'
import { obcer } from './modules/obcer'
import { racer } from './modules/racer'
import { rscer } from './modules/rscer'
import { shcer } from './modules/shcer'

export const app = new Elysia()
  .use(btcer)
  .use(dtcer)
  .use(ewcer)
  .use(obcer)
  .use(racer)
  .use(rscer)
  .use(shcer)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
