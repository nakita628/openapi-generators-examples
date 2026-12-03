import { Elysia } from 'elysia'
import { alerts } from './modules/alerts'
import { aviation } from './modules/aviation'
import { glossary } from './modules/glossary'
import { icons } from './modules/icons'
import { thumbnails } from './modules/thumbnails'
import { stations } from './modules/stations'
import { offices } from './modules/offices'
import { radar } from './modules/radar'
import { radio } from './modules/radio'
import { products } from './modules/products'
import { zones } from './modules/zones'

export const app = new Elysia()
  .use(alerts)
  .use(aviation)
  .use(glossary)
  .use(icons)
  .use(thumbnails)
  .use(stations)
  .use(offices)
  .use(radar)
  .use(radio)
  .use(products)
  .use(zones)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
