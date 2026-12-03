import { Elysia } from 'elysia'
import { applications } from './modules/applications'
import { deploymentstrategies } from './modules/deploymentstrategies'
import { extensions } from './modules/extensions'
import { extensionassociations } from './modules/extensionassociations'
import { deployementstrategies } from './modules/deployementstrategies'
import { tags } from './modules/tags'

export const app = new Elysia()
  .use(applications)
  .use(deploymentstrategies)
  .use(extensions)
  .use(extensionassociations)
  .use(deployementstrategies)
  .use(tags)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
