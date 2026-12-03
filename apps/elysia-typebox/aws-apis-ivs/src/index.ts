import { Elysia } from 'elysia'
import { batchgetchannel } from './modules/batchgetchannel'
import { batchgetstreamkey } from './modules/batchgetstreamkey'
import { createchannel } from './modules/createchannel'
import { createrecordingconfiguration } from './modules/createrecordingconfiguration'
import { createstreamkey } from './modules/createstreamkey'
import { deletechannel } from './modules/deletechannel'
import { deleteplaybackkeypair } from './modules/deleteplaybackkeypair'
import { deleterecordingconfiguration } from './modules/deleterecordingconfiguration'
import { deletestreamkey } from './modules/deletestreamkey'
import { getchannel } from './modules/getchannel'
import { getplaybackkeypair } from './modules/getplaybackkeypair'
import { getrecordingconfiguration } from './modules/getrecordingconfiguration'
import { getstream } from './modules/getstream'
import { getstreamkey } from './modules/getstreamkey'
import { getstreamsession } from './modules/getstreamsession'
import { importplaybackkeypair } from './modules/importplaybackkeypair'
import { listchannels } from './modules/listchannels'
import { listplaybackkeypairs } from './modules/listplaybackkeypairs'
import { listrecordingconfigurations } from './modules/listrecordingconfigurations'
import { liststreamkeys } from './modules/liststreamkeys'
import { liststreamsessions } from './modules/liststreamsessions'
import { liststreams } from './modules/liststreams'
import { tags } from './modules/tags'
import { putmetadata } from './modules/putmetadata'
import { stopstream } from './modules/stopstream'
import { updatechannel } from './modules/updatechannel'

export const app = new Elysia()
  .use(batchgetchannel)
  .use(batchgetstreamkey)
  .use(createchannel)
  .use(createrecordingconfiguration)
  .use(createstreamkey)
  .use(deletechannel)
  .use(deleteplaybackkeypair)
  .use(deleterecordingconfiguration)
  .use(deletestreamkey)
  .use(getchannel)
  .use(getplaybackkeypair)
  .use(getrecordingconfiguration)
  .use(getstream)
  .use(getstreamkey)
  .use(getstreamsession)
  .use(importplaybackkeypair)
  .use(listchannels)
  .use(listplaybackkeypairs)
  .use(listrecordingconfigurations)
  .use(liststreamkeys)
  .use(liststreamsessions)
  .use(liststreams)
  .use(tags)
  .use(putmetadata)
  .use(stopstream)
  .use(updatechannel)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
