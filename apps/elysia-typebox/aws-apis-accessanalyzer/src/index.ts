import { Elysia } from 'elysia'
import { archiveRule } from './modules/archiveRule'
import { policy } from './modules/policy'
import { accessPreview } from './modules/accessPreview'
import { analyzer } from './modules/analyzer'
import { analyzedResourceAnalyzerarnResourcearn } from './modules/analyzedResourceAnalyzerarnResourcearn'
import { accessPreviewAnalyzerarn } from './modules/accessPreviewAnalyzerarn'
import { analyzedResource } from './modules/analyzedResource'
import { finding } from './modules/finding'
import { tags } from './modules/tags'
import { resource } from './modules/resource'

export const app = new Elysia()
  .use(archiveRule)
  .use(policy)
  .use(accessPreview)
  .use(analyzer)
  .use(analyzedResourceAnalyzerarnResourcearn)
  .use(accessPreviewAnalyzerarn)
  .use(analyzedResource)
  .use(finding)
  .use(tags)
  .use(resource)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
