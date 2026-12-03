import { Elysia } from 'elysia'
import { edgeConfig } from './modules/edgeConfig'
import { registration } from './modules/registration'
import { v1 } from './modules/v1'
import { v10 } from './modules/v10'
import { v11 } from './modules/v11'
import { v12 } from './modules/v12'
import { v13 } from './modules/v13'
import { v2 } from './modules/v2'
import { v3 } from './modules/v3'
import { v4 } from './modules/v4'
import { v5 } from './modules/v5'
import { v6 } from './modules/v6'
import { v7 } from './modules/v7'
import { v8 } from './modules/v8'
import { v9 } from './modules/v9'

export const app = new Elysia()
  .use(edgeConfig)
  .use(registration)
  .use(v1)
  .use(v10)
  .use(v11)
  .use(v12)
  .use(v13)
  .use(v2)
  .use(v3)
  .use(v4)
  .use(v5)
  .use(v6)
  .use(v7)
  .use(v8)
  .use(v9)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
