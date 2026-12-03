import { Elysia } from 'elysia'
import { customerServiceMetricTask } from './modules/customerServiceMetricTask'
import { inventoryTask } from './modules/inventoryTask'
import { orderTask } from './modules/orderTask'
import { schedule } from './modules/schedule'
import { scheduleTemplate } from './modules/scheduleTemplate'
import { task } from './modules/task'

export const app = new Elysia()
  .use(customerServiceMetricTask)
  .use(inventoryTask)
  .use(orderTask)
  .use(schedule)
  .use(scheduleTemplate)
  .use(task)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
