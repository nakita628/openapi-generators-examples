import { Elysia } from 'elysia'
import { auth } from './modules/auth'
import { dataSources } from './modules/dataSources'
import { entities } from './modules/entities'
import { groups } from './modules/groups'
import { info } from './modules/info'
import { infra } from './modules/infra'
import { microSeg } from './modules/microSeg'
import { search } from './modules/search'

export const app = new Elysia()
  .use(auth)
  .use(dataSources)
  .use(entities)
  .use(groups)
  .use(info)
  .use(infra)
  .use(microSeg)
  .use(search)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
