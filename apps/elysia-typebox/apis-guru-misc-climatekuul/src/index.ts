import { Elysia } from 'elysia'
import { airtravelcoordinates } from './modules/airtravelcoordinates'
import { airtravelmultileg } from './modules/airtravelmultileg'
import { ecommercedelivery } from './modules/ecommercedelivery'
import { requestapikey } from './modules/requestapikey'
import { roaddistance } from './modules/roaddistance'
import { urbandelivery } from './modules/urbandelivery'

export const app = new Elysia()
  .use(airtravelcoordinates)
  .use(airtravelmultileg)
  .use(ecommercedelivery)
  .use(requestapikey)
  .use(roaddistance)
  .use(urbandelivery)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
