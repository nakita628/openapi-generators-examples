import { initTRPC } from '@trpc/server'
import { domainsRouter } from './domains'
import { templatesRouter } from './templates'
import { integrationsRouter } from './integrations'
import { tagsRouter } from './tags'

const t = initTRPC.create()

export const appRouter = t.router({
  domains: domainsRouter,
  templates: templatesRouter,
  integrations: integrationsRouter,
  tags: tagsRouter,
})
