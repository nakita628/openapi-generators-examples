import { Elysia } from 'elysia'
import { account } from './modules/account'
import { collections } from './modules/collections'
import { deployments } from './modules/deployments'
import { files } from './modules/files'
import { hardware } from './modules/hardware'
import { models } from './modules/models'
import { predictions } from './modules/predictions'
import { search } from './modules/search'
import { trainings } from './modules/trainings'
import { webhooks } from './modules/webhooks'

export const app = new Elysia()
  .use(account)
  .use(collections)
  .use(deployments)
  .use(files)
  .use(hardware)
  .use(models)
  .use(predictions)
  .use(search)
  .use(trainings)
  .use(webhooks)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
