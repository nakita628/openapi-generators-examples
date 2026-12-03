import { initTRPC } from '@trpc/server'
import { applicationsRouter } from './applications'
import { attributeGroupsRouter } from './attribute-groups'
import { configurationRouter } from './configuration'
import { tagsRouter } from './tags'
import { syncRouter } from './sync'

const t = initTRPC.create()

export const appRouter = t.router({
  applications: applicationsRouter,
  attributeGroups: attributeGroupsRouter,
  configuration: configurationRouter,
  tags: tagsRouter,
  sync: syncRouter,
})
