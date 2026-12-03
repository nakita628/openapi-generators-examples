import { Elysia } from 'elysia'
import { btcer } from './modules/btcer'
import { ctcer } from './modules/ctcer'
import { dtcer } from './modules/dtcer'
import { ewcer } from './modules/ewcer'
import { incer } from './modules/incer'
import { rmcer } from './modules/rmcer'
import { rscer } from './modules/rscer'

export const app = new Elysia()
  .use(btcer)
  .use(ctcer)
  .use(dtcer)
  .use(ewcer)
  .use(incer)
  .use(rmcer)
  .use(rscer)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
