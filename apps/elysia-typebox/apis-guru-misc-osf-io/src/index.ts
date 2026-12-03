import { Elysia } from 'elysia'
import { root } from './modules/root'
import { actions } from './modules/actions'
import { addons } from './modules/addons'
import { citations } from './modules/citations'
import { collections } from './modules/collections'
import { comments } from './modules/comments'
import { draftRegistrations } from './modules/draftRegistrations'
import { files } from './modules/files'
import { institutions } from './modules/institutions'
import { license } from './modules/license'
import { licenses } from './modules/licenses'
import { logs } from './modules/logs'
import { nodes } from './modules/nodes'
import { preprintProviders } from './modules/preprintProviders'
import { preprints } from './modules/preprints'
import { registrations } from './modules/registrations'
import { schemaResponses } from './modules/schemaResponses'
import { schemas } from './modules/schemas'
import { taxonomies } from './modules/taxonomies'
import { users } from './modules/users'
import { viewOnlyLinks } from './modules/viewOnlyLinks'
import { wikis } from './modules/wikis'

export const app = new Elysia()
  .use(root)
  .use(actions)
  .use(addons)
  .use(citations)
  .use(collections)
  .use(comments)
  .use(draftRegistrations)
  .use(files)
  .use(institutions)
  .use(license)
  .use(licenses)
  .use(logs)
  .use(nodes)
  .use(preprintProviders)
  .use(preprints)
  .use(registrations)
  .use(schemaResponses)
  .use(schemas)
  .use(taxonomies)
  .use(users)
  .use(viewOnlyLinks)
  .use(wikis)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
