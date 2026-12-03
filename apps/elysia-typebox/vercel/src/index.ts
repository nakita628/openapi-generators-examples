import { Elysia } from 'elysia'
import { v1 } from './modules/v1'
import { aiGateway } from './modules/aiGateway'
import { v8 } from './modules/v8'
import { v2 } from './modules/v2'
import { v3 } from './modules/v3'
import { v13 } from './modules/v13'
import { v12 } from './modules/v12'
import { v5 } from './modules/v5'
import { domains } from './modules/domains'
import { v6 } from './modules/v6'
import { v9 } from './modules/v9'
import { v7 } from './modules/v7'
import { apiKeys } from './modules/apiKeys'
import { v10 } from './modules/v10'
import { v11 } from './modules/v11'
import { projects } from './modules/projects'
import { v4 } from './modules/v4'
import { speedInsights } from './modules/speedInsights'
import { storage } from './modules/storage'
import { web } from './modules/web'
import { aliases } from './modules/aliases'

export const app = new Elysia()
  .use(v1)
  .use(aiGateway)
  .use(v8)
  .use(v2)
  .use(v3)
  .use(v13)
  .use(v12)
  .use(v5)
  .use(domains)
  .use(v6)
  .use(v9)
  .use(v7)
  .use(apiKeys)
  .use(v10)
  .use(v11)
  .use(projects)
  .use(v4)
  .use(speedInsights)
  .use(storage)
  .use(web)
  .use(aliases)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
