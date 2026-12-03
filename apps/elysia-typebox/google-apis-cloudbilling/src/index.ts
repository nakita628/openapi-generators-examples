import { Elysia } from 'elysia'
import { v1betaEstimatecostscenario } from './modules/v1betaEstimatecostscenario'

export const app = new Elysia().use(v1betaEstimatecostscenario)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
