import { Elysia } from 'elysia'
import { server } from './modules/server'
import { capabilities } from './modules/capabilities'
import { openapiJson } from './modules/openapiJson'
import { auth } from './modules/auth'
import { tracks } from './modules/tracks'
import { openapiYaml } from './modules/openapiYaml'

export const app = new Elysia()
  .use(server)
  .use(capabilities)
  .use(openapiJson)
  .use(auth)
  .use(tracks)
  .use(openapiYaml)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
