import { Elysia } from 'elysia'
import { job } from './modules/job'
import { quantumTask } from './modules/quantumTask'
import { device } from './modules/device'
import { tags } from './modules/tags'
import { devices } from './modules/devices'
import { jobs } from './modules/jobs'
import { quantumTasks } from './modules/quantumTasks'

export const app = new Elysia()
  .use(job)
  .use(quantumTask)
  .use(device)
  .use(tags)
  .use(devices)
  .use(jobs)
  .use(quantumTasks)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
