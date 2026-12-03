import { Elysia } from 'elysia'
import { createnotificationconfiguration } from './modules/createnotificationconfiguration'
import { deletenotificationconfigurations } from './modules/deletenotificationconfigurations'
import { getnotificationconfiguration } from './modules/getnotificationconfiguration'
import { getnotificationconfigurationlist } from './modules/getnotificationconfigurationlist'
import { testnotificationconfiguration } from './modules/testnotificationconfiguration'
import { updatenotificationconfiguration } from './modules/updatenotificationconfiguration'

export const app = new Elysia()
  .use(createnotificationconfiguration)
  .use(deletenotificationconfigurations)
  .use(getnotificationconfiguration)
  .use(getnotificationconfigurationlist)
  .use(testnotificationconfiguration)
  .use(updatenotificationconfiguration)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
