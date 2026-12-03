import { Elysia } from 'elysia'
import { graphql } from './modules/graphql'
import { openapiJson } from './modules/openapiJson'
import { serviceCredentialTypes } from './modules/serviceCredentialTypes'
import { serviceCredentials } from './modules/serviceCredentials'
import { serviceInstances } from './modules/serviceInstances'
import { serviceInventories } from './modules/serviceInventories'
import { serviceOfferingNodes } from './modules/serviceOfferingNodes'
import { serviceOfferings } from './modules/serviceOfferings'
import { servicePlans } from './modules/servicePlans'
import { sources } from './modules/sources'
import { tags } from './modules/tags'
import { tasks } from './modules/tasks'

export const app = new Elysia()
  .use(graphql)
  .use(openapiJson)
  .use(serviceCredentialTypes)
  .use(serviceCredentials)
  .use(serviceInstances)
  .use(serviceInventories)
  .use(serviceOfferingNodes)
  .use(serviceOfferings)
  .use(servicePlans)
  .use(sources)
  .use(tags)
  .use(tasks)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
