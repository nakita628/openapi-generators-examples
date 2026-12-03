import { Elysia } from 'elysia'
import { xAmzTargetAmazonforecastruntimeQueryforecast } from './modules/xAmzTargetAmazonforecastruntimeQueryforecast'
import { xAmzTargetAmazonforecastruntimeQuerywhatifforecast } from './modules/xAmzTargetAmazonforecastruntimeQuerywhatifforecast'

export const app = new Elysia()
  .use(xAmzTargetAmazonforecastruntimeQueryforecast)
  .use(xAmzTargetAmazonforecastruntimeQuerywhatifforecast)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
