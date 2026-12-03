import { Elysia } from 'elysia'
import { rotoballerarticles } from './modules/rotoballerarticles'
import { rotoballerarticlesbydate } from './modules/rotoballerarticlesbydate'
import { rotoballerarticlesbyplayerid } from './modules/rotoballerarticlesbyplayerid'

export const app = new Elysia()
  .use(rotoballerarticles)
  .use(rotoballerarticlesbydate)
  .use(rotoballerarticlesbyplayerid)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
