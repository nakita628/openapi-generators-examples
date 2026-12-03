import { Elysia } from 'elysia'
import { describeAcceleratorOfferings } from './modules/describeAcceleratorOfferings'
import { describeAcceleratorTypes } from './modules/describeAcceleratorTypes'
import { describeAccelerators } from './modules/describeAccelerators'
import { tags } from './modules/tags'

export const app = new Elysia()
  .use(describeAcceleratorOfferings)
  .use(describeAcceleratorTypes)
  .use(describeAccelerators)
  .use(tags)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
