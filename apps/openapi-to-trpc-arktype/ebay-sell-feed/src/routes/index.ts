import { initTRPC } from '@trpc/server'
import { customerServiceMetricTaskRouter } from './customer-service-metric-task'
import { inventoryTaskRouter } from './inventory-task'
import { orderTaskRouter } from './order-task'
import { scheduleRouter } from './schedule'
import { scheduleTemplateRouter } from './schedule-template'
import { taskRouter } from './task'

const t = initTRPC.create()

export const appRouter = t.router({
  customerServiceMetricTask: customerServiceMetricTaskRouter,
  inventoryTask: inventoryTaskRouter,
  orderTask: orderTaskRouter,
  schedule: scheduleRouter,
  scheduleTemplate: scheduleTemplateRouter,
  task: taskRouter,
})
