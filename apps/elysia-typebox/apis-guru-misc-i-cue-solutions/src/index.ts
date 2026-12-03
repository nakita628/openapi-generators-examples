import { Elysia } from 'elysia'
import { administration } from './modules/administration'
import { forecast } from './modules/forecast'
import { hyperparameter } from './modules/hyperparameter'
import { inventory } from './modules/inventory'
import { lifecycle } from './modules/lifecycle'
import { outlier } from './modules/outlier'
import { portfolio } from './modules/portfolio'
import { pricing } from './modules/pricing'
import { report } from './modules/report'

export const app = new Elysia()
  .use(administration)
  .use(forecast)
  .use(hyperparameter)
  .use(inventory)
  .use(lifecycle)
  .use(outlier)
  .use(portfolio)
  .use(pricing)
  .use(report)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
