import { initTRPC } from '@trpc/server'
import { jobRouter } from './job'
import { quantumTaskRouter } from './quantum-task'
import { deviceRouter } from './device'
import { tagsRouter } from './tags'
import { devicesRouter } from './devices'
import { jobsRouter } from './jobs'
import { quantumTasksRouter } from './quantum-tasks'

const t = initTRPC.create()

export const appRouter = t.router({
  job: jobRouter,
  quantumTask: quantumTaskRouter,
  device: deviceRouter,
  tags: tagsRouter,
  devices: devicesRouter,
  jobs: jobsRouter,
  quantumTasks: quantumTasksRouter,
})
