import { Elysia } from 'elysia'
import { groups } from './modules/groups'
import { deleteGroup } from './modules/deleteGroup'
import { getAccountSettings } from './modules/getAccountSettings'
import { getGroup } from './modules/getGroup'
import { getGroupConfiguration } from './modules/getGroupConfiguration'
import { getGroupQuery } from './modules/getGroupQuery'
import { resources } from './modules/resources'
import { groupResources } from './modules/groupResources'
import { listGroupResources } from './modules/listGroupResources'
import { groupsList } from './modules/groupsList'
import { putGroupConfiguration } from './modules/putGroupConfiguration'
import { ungroupResources } from './modules/ungroupResources'
import { updateAccountSettings } from './modules/updateAccountSettings'
import { updateGroup } from './modules/updateGroup'
import { updateGroupQuery } from './modules/updateGroupQuery'

export const app = new Elysia()
  .use(groups)
  .use(deleteGroup)
  .use(getAccountSettings)
  .use(getGroup)
  .use(getGroupConfiguration)
  .use(getGroupQuery)
  .use(resources)
  .use(groupResources)
  .use(listGroupResources)
  .use(groupsList)
  .use(putGroupConfiguration)
  .use(ungroupResources)
  .use(updateAccountSettings)
  .use(updateGroup)
  .use(updateGroupQuery)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
