import { Elysia } from 'elysia'
import { car } from './modules/car'
import { client } from './modules/client'
import { crmCheck } from './modules/crmCheck'
import { dealer } from './modules/dealer'
import { dealers } from './modules/dealers'
import { decode } from './modules/decode'
import { history } from './modules/history'
import { image } from './modules/image'
import { listing } from './modules/listing'
import { mds } from './modules/mds'
import { popular } from './modules/popular'
import { predict } from './modules/predict'
import { sales } from './modules/sales'
import { search } from './modules/search'
import { specs } from './modules/specs'
import { stats } from './modules/stats'

export const app = new Elysia()
  .use(car)
  .use(client)
  .use(crmCheck)
  .use(dealer)
  .use(dealers)
  .use(decode)
  .use(history)
  .use(image)
  .use(listing)
  .use(mds)
  .use(popular)
  .use(predict)
  .use(sales)
  .use(search)
  .use(specs)
  .use(stats)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
