import { Elysia } from 'elysia'
import { facets } from './modules/facets'
import { opensearch } from './modules/opensearch'
import { opensearchdescription } from './modules/opensearchdescription'
import { suggest } from './modules/suggest'

export const app = new Elysia().use(facets).use(opensearch).use(opensearchdescription).use(suggest)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
