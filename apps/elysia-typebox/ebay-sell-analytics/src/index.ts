import { Elysia } from 'elysia'
import { customerServiceMetric } from './modules/customerServiceMetric'
import { sellerStandardsProfile } from './modules/sellerStandardsProfile'
import { trafficReport } from './modules/trafficReport'

export const app = new Elysia()
  .use(customerServiceMetric)
  .use(sellerStandardsProfile)
  .use(trafficReport)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
