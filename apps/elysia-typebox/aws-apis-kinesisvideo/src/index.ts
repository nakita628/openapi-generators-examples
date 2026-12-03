import { Elysia } from 'elysia'
import { createsignalingchannel } from './modules/createsignalingchannel'
import { createstream } from './modules/createstream'
import { deletesignalingchannel } from './modules/deletesignalingchannel'
import { deletestream } from './modules/deletestream'
import { describeedgeconfiguration } from './modules/describeedgeconfiguration'
import { describeimagegenerationconfiguration } from './modules/describeimagegenerationconfiguration'
import { describemappedresourceconfiguration } from './modules/describemappedresourceconfiguration'
import { describemediastorageconfiguration } from './modules/describemediastorageconfiguration'
import { describenotificationconfiguration } from './modules/describenotificationconfiguration'
import { describesignalingchannel } from './modules/describesignalingchannel'
import { describestream } from './modules/describestream'
import { getdataendpoint } from './modules/getdataendpoint'
import { getsignalingchannelendpoint } from './modules/getsignalingchannelendpoint'
import { listsignalingchannels } from './modules/listsignalingchannels'
import { liststreams } from './modules/liststreams'
import { listtagsforresource } from './modules/listtagsforresource'
import { listtagsforstream } from './modules/listtagsforstream'
import { startedgeconfigurationupdate } from './modules/startedgeconfigurationupdate'
import { tagresource } from './modules/tagresource'
import { tagstream } from './modules/tagstream'
import { untagresource } from './modules/untagresource'
import { untagstream } from './modules/untagstream'
import { updatedataretention } from './modules/updatedataretention'
import { updateimagegenerationconfiguration } from './modules/updateimagegenerationconfiguration'
import { updatemediastorageconfiguration } from './modules/updatemediastorageconfiguration'
import { updatenotificationconfiguration } from './modules/updatenotificationconfiguration'
import { updatesignalingchannel } from './modules/updatesignalingchannel'
import { updatestream } from './modules/updatestream'

export const app = new Elysia()
  .use(createsignalingchannel)
  .use(createstream)
  .use(deletesignalingchannel)
  .use(deletestream)
  .use(describeedgeconfiguration)
  .use(describeimagegenerationconfiguration)
  .use(describemappedresourceconfiguration)
  .use(describemediastorageconfiguration)
  .use(describenotificationconfiguration)
  .use(describesignalingchannel)
  .use(describestream)
  .use(getdataendpoint)
  .use(getsignalingchannelendpoint)
  .use(listsignalingchannels)
  .use(liststreams)
  .use(listtagsforresource)
  .use(listtagsforstream)
  .use(startedgeconfigurationupdate)
  .use(tagresource)
  .use(tagstream)
  .use(untagresource)
  .use(untagstream)
  .use(updatedataretention)
  .use(updateimagegenerationconfiguration)
  .use(updatemediastorageconfiguration)
  .use(updatenotificationconfiguration)
  .use(updatesignalingchannel)
  .use(updatestream)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
