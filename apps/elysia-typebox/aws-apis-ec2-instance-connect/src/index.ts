import { Elysia } from 'elysia'
import { xAmzTargetAwsec2instanceconnectserviceSendsshpublickey } from './modules/xAmzTargetAwsec2instanceconnectserviceSendsshpublickey'
import { xAmzTargetAwsec2instanceconnectserviceSendserialconsolesshpublickey } from './modules/xAmzTargetAwsec2instanceconnectserviceSendserialconsolesshpublickey'

export const app = new Elysia()
  .use(xAmzTargetAwsec2instanceconnectserviceSendsshpublickey)
  .use(xAmzTargetAwsec2instanceconnectserviceSendserialconsolesshpublickey)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
