import { Elysia } from 'elysia'
import { charts } from './modules/charts'
import { connectionshapes } from './modules/connectionshapes'
import { documents } from './modules/documents'
import { groups } from './modules/groups'
import { images } from './modules/images'
import { shapetrees } from './modules/shapetrees'
import { shapes } from './modules/shapes'
import { shared } from './modules/shared'
import { slides } from './modules/slides'
import { smartarts } from './modules/smartarts'
import { tables } from './modules/tables'
import { themes } from './modules/themes'

export const app = new Elysia()
  .use(charts)
  .use(connectionshapes)
  .use(documents)
  .use(groups)
  .use(images)
  .use(shapetrees)
  .use(shapes)
  .use(shared)
  .use(slides)
  .use(smartarts)
  .use(tables)
  .use(themes)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
