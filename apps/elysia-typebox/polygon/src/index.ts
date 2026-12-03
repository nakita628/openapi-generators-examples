import { Elysia } from 'elysia'
import { benzinga } from './modules/benzinga'
import { consumerSpending } from './modules/consumerSpending'
import { crypto } from './modules/crypto'
import { etfGlobal } from './modules/etfGlobal'
import { fed } from './modules/fed'
import { forex } from './modules/forex'
import { futures } from './modules/futures'
import { options } from './modules/options'
import { stocks } from './modules/stocks'
import { tmx } from './modules/tmx'
import { v1 } from './modules/v1'
import { v2 } from './modules/v2'
import { v3 } from './modules/v3'
import { vx } from './modules/vx'

export const app = new Elysia()
  .use(benzinga)
  .use(consumerSpending)
  .use(crypto)
  .use(etfGlobal)
  .use(fed)
  .use(forex)
  .use(futures)
  .use(options)
  .use(stocks)
  .use(tmx)
  .use(v1)
  .use(v2)
  .use(v3)
  .use(vx)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
