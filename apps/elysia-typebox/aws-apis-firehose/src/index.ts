import { Elysia } from 'elysia'
import { xAmzTargetFirehose20150804Createdeliverystream } from './modules/xAmzTargetFirehose20150804Createdeliverystream'
import { xAmzTargetFirehose20150804Deletedeliverystream } from './modules/xAmzTargetFirehose20150804Deletedeliverystream'
import { xAmzTargetFirehose20150804Describedeliverystream } from './modules/xAmzTargetFirehose20150804Describedeliverystream'
import { xAmzTargetFirehose20150804Listdeliverystreams } from './modules/xAmzTargetFirehose20150804Listdeliverystreams'
import { xAmzTargetFirehose20150804Listtagsfordeliverystream } from './modules/xAmzTargetFirehose20150804Listtagsfordeliverystream'
import { xAmzTargetFirehose20150804Putrecord } from './modules/xAmzTargetFirehose20150804Putrecord'
import { xAmzTargetFirehose20150804Putrecordbatch } from './modules/xAmzTargetFirehose20150804Putrecordbatch'
import { xAmzTargetFirehose20150804Startdeliverystreamencryption } from './modules/xAmzTargetFirehose20150804Startdeliverystreamencryption'
import { xAmzTargetFirehose20150804Stopdeliverystreamencryption } from './modules/xAmzTargetFirehose20150804Stopdeliverystreamencryption'
import { xAmzTargetFirehose20150804Tagdeliverystream } from './modules/xAmzTargetFirehose20150804Tagdeliverystream'
import { xAmzTargetFirehose20150804Untagdeliverystream } from './modules/xAmzTargetFirehose20150804Untagdeliverystream'
import { xAmzTargetFirehose20150804Updatedestination } from './modules/xAmzTargetFirehose20150804Updatedestination'

export const app = new Elysia()
  .use(xAmzTargetFirehose20150804Createdeliverystream)
  .use(xAmzTargetFirehose20150804Deletedeliverystream)
  .use(xAmzTargetFirehose20150804Describedeliverystream)
  .use(xAmzTargetFirehose20150804Listdeliverystreams)
  .use(xAmzTargetFirehose20150804Listtagsfordeliverystream)
  .use(xAmzTargetFirehose20150804Putrecord)
  .use(xAmzTargetFirehose20150804Putrecordbatch)
  .use(xAmzTargetFirehose20150804Startdeliverystreamencryption)
  .use(xAmzTargetFirehose20150804Stopdeliverystreamencryption)
  .use(xAmzTargetFirehose20150804Tagdeliverystream)
  .use(xAmzTargetFirehose20150804Untagdeliverystream)
  .use(xAmzTargetFirehose20150804Updatedestination)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
