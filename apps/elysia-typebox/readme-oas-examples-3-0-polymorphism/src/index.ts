import { Elysia } from 'elysia'
import { pets } from './modules/pets'
import { anything } from './modules/anything'
import { anyOfWithType } from './modules/anyOfWithType'
import { oneOfComplex } from './modules/oneOfComplex'
import { oneOfWithType } from './modules/oneOfWithType'

export const app = new Elysia()
  .use(pets)
  .use(anything)
  .use(anyOfWithType)
  .use(oneOfComplex)
  .use(oneOfWithType)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
