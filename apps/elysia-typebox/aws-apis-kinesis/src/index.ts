import { Elysia } from 'elysia'
import { xAmzTargetKinesis20131202Addtagstostream } from './modules/xAmzTargetKinesis20131202Addtagstostream'
import { xAmzTargetKinesis20131202Createstream } from './modules/xAmzTargetKinesis20131202Createstream'
import { xAmzTargetKinesis20131202Decreasestreamretentionperiod } from './modules/xAmzTargetKinesis20131202Decreasestreamretentionperiod'
import { xAmzTargetKinesis20131202Deletestream } from './modules/xAmzTargetKinesis20131202Deletestream'
import { xAmzTargetKinesis20131202Deregisterstreamconsumer } from './modules/xAmzTargetKinesis20131202Deregisterstreamconsumer'
import { xAmzTargetKinesis20131202Describelimits } from './modules/xAmzTargetKinesis20131202Describelimits'
import { xAmzTargetKinesis20131202Describestream } from './modules/xAmzTargetKinesis20131202Describestream'
import { xAmzTargetKinesis20131202Describestreamconsumer } from './modules/xAmzTargetKinesis20131202Describestreamconsumer'
import { xAmzTargetKinesis20131202Describestreamsummary } from './modules/xAmzTargetKinesis20131202Describestreamsummary'
import { xAmzTargetKinesis20131202Disableenhancedmonitoring } from './modules/xAmzTargetKinesis20131202Disableenhancedmonitoring'
import { xAmzTargetKinesis20131202Enableenhancedmonitoring } from './modules/xAmzTargetKinesis20131202Enableenhancedmonitoring'
import { xAmzTargetKinesis20131202Getrecords } from './modules/xAmzTargetKinesis20131202Getrecords'
import { xAmzTargetKinesis20131202Getsharditerator } from './modules/xAmzTargetKinesis20131202Getsharditerator'
import { xAmzTargetKinesis20131202Increasestreamretentionperiod } from './modules/xAmzTargetKinesis20131202Increasestreamretentionperiod'
import { xAmzTargetKinesis20131202Listshards } from './modules/xAmzTargetKinesis20131202Listshards'
import { xAmzTargetKinesis20131202Liststreamconsumers } from './modules/xAmzTargetKinesis20131202Liststreamconsumers'
import { xAmzTargetKinesis20131202Liststreams } from './modules/xAmzTargetKinesis20131202Liststreams'
import { xAmzTargetKinesis20131202Listtagsforstream } from './modules/xAmzTargetKinesis20131202Listtagsforstream'
import { xAmzTargetKinesis20131202Mergeshards } from './modules/xAmzTargetKinesis20131202Mergeshards'
import { xAmzTargetKinesis20131202Putrecord } from './modules/xAmzTargetKinesis20131202Putrecord'
import { xAmzTargetKinesis20131202Putrecords } from './modules/xAmzTargetKinesis20131202Putrecords'
import { xAmzTargetKinesis20131202Registerstreamconsumer } from './modules/xAmzTargetKinesis20131202Registerstreamconsumer'
import { xAmzTargetKinesis20131202Removetagsfromstream } from './modules/xAmzTargetKinesis20131202Removetagsfromstream'
import { xAmzTargetKinesis20131202Splitshard } from './modules/xAmzTargetKinesis20131202Splitshard'
import { xAmzTargetKinesis20131202Startstreamencryption } from './modules/xAmzTargetKinesis20131202Startstreamencryption'
import { xAmzTargetKinesis20131202Stopstreamencryption } from './modules/xAmzTargetKinesis20131202Stopstreamencryption'
import { xAmzTargetKinesis20131202Updateshardcount } from './modules/xAmzTargetKinesis20131202Updateshardcount'
import { xAmzTargetKinesis20131202Updatestreammode } from './modules/xAmzTargetKinesis20131202Updatestreammode'

export const app = new Elysia()
  .use(xAmzTargetKinesis20131202Addtagstostream)
  .use(xAmzTargetKinesis20131202Createstream)
  .use(xAmzTargetKinesis20131202Decreasestreamretentionperiod)
  .use(xAmzTargetKinesis20131202Deletestream)
  .use(xAmzTargetKinesis20131202Deregisterstreamconsumer)
  .use(xAmzTargetKinesis20131202Describelimits)
  .use(xAmzTargetKinesis20131202Describestream)
  .use(xAmzTargetKinesis20131202Describestreamconsumer)
  .use(xAmzTargetKinesis20131202Describestreamsummary)
  .use(xAmzTargetKinesis20131202Disableenhancedmonitoring)
  .use(xAmzTargetKinesis20131202Enableenhancedmonitoring)
  .use(xAmzTargetKinesis20131202Getrecords)
  .use(xAmzTargetKinesis20131202Getsharditerator)
  .use(xAmzTargetKinesis20131202Increasestreamretentionperiod)
  .use(xAmzTargetKinesis20131202Listshards)
  .use(xAmzTargetKinesis20131202Liststreamconsumers)
  .use(xAmzTargetKinesis20131202Liststreams)
  .use(xAmzTargetKinesis20131202Listtagsforstream)
  .use(xAmzTargetKinesis20131202Mergeshards)
  .use(xAmzTargetKinesis20131202Putrecord)
  .use(xAmzTargetKinesis20131202Putrecords)
  .use(xAmzTargetKinesis20131202Registerstreamconsumer)
  .use(xAmzTargetKinesis20131202Removetagsfromstream)
  .use(xAmzTargetKinesis20131202Splitshard)
  .use(xAmzTargetKinesis20131202Startstreamencryption)
  .use(xAmzTargetKinesis20131202Stopstreamencryption)
  .use(xAmzTargetKinesis20131202Updateshardcount)
  .use(xAmzTargetKinesis20131202Updatestreammode)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
