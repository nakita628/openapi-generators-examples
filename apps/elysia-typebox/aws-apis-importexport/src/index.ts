import { Elysia } from 'elysia'
import { operationCanceljobActionCanceljob } from './modules/operationCanceljobActionCanceljob'
import { operationCreatejobActionCreatejob } from './modules/operationCreatejobActionCreatejob'
import { operationGetshippinglabelActionGetshippinglabel } from './modules/operationGetshippinglabelActionGetshippinglabel'
import { operationGetstatusActionGetstatus } from './modules/operationGetstatusActionGetstatus'
import { operationListjobsActionListjobs } from './modules/operationListjobsActionListjobs'
import { operationUpdatejobActionUpdatejob } from './modules/operationUpdatejobActionUpdatejob'

export const app = new Elysia()
  .use(operationCanceljobActionCanceljob)
  .use(operationCreatejobActionCreatejob)
  .use(operationGetshippinglabelActionGetshippinglabel)
  .use(operationGetstatusActionGetstatus)
  .use(operationListjobsActionListjobs)
  .use(operationUpdatejobActionUpdatejob)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
