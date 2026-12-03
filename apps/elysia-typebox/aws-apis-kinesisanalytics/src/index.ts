import { Elysia } from 'elysia'
import { xAmzTargetKinesisanalytics20150814Addapplicationcloudwatchloggingoption } from './modules/xAmzTargetKinesisanalytics20150814Addapplicationcloudwatchloggingoption'
import { xAmzTargetKinesisanalytics20150814Addapplicationinput } from './modules/xAmzTargetKinesisanalytics20150814Addapplicationinput'
import { xAmzTargetKinesisanalytics20150814Addapplicationinputprocessingconfiguration } from './modules/xAmzTargetKinesisanalytics20150814Addapplicationinputprocessingconfiguration'
import { xAmzTargetKinesisanalytics20150814Addapplicationoutput } from './modules/xAmzTargetKinesisanalytics20150814Addapplicationoutput'
import { xAmzTargetKinesisanalytics20150814Addapplicationreferencedatasource } from './modules/xAmzTargetKinesisanalytics20150814Addapplicationreferencedatasource'
import { xAmzTargetKinesisanalytics20150814Createapplication } from './modules/xAmzTargetKinesisanalytics20150814Createapplication'
import { xAmzTargetKinesisanalytics20150814Deleteapplication } from './modules/xAmzTargetKinesisanalytics20150814Deleteapplication'
import { xAmzTargetKinesisanalytics20150814Deleteapplicationcloudwatchloggingoption } from './modules/xAmzTargetKinesisanalytics20150814Deleteapplicationcloudwatchloggingoption'
import { xAmzTargetKinesisanalytics20150814Deleteapplicationinputprocessingconfiguration } from './modules/xAmzTargetKinesisanalytics20150814Deleteapplicationinputprocessingconfiguration'
import { xAmzTargetKinesisanalytics20150814Deleteapplicationoutput } from './modules/xAmzTargetKinesisanalytics20150814Deleteapplicationoutput'
import { xAmzTargetKinesisanalytics20150814Deleteapplicationreferencedatasource } from './modules/xAmzTargetKinesisanalytics20150814Deleteapplicationreferencedatasource'
import { xAmzTargetKinesisanalytics20150814Describeapplication } from './modules/xAmzTargetKinesisanalytics20150814Describeapplication'
import { xAmzTargetKinesisanalytics20150814Discoverinputschema } from './modules/xAmzTargetKinesisanalytics20150814Discoverinputschema'
import { xAmzTargetKinesisanalytics20150814Listapplications } from './modules/xAmzTargetKinesisanalytics20150814Listapplications'
import { xAmzTargetKinesisanalytics20150814Listtagsforresource } from './modules/xAmzTargetKinesisanalytics20150814Listtagsforresource'
import { xAmzTargetKinesisanalytics20150814Startapplication } from './modules/xAmzTargetKinesisanalytics20150814Startapplication'
import { xAmzTargetKinesisanalytics20150814Stopapplication } from './modules/xAmzTargetKinesisanalytics20150814Stopapplication'
import { xAmzTargetKinesisanalytics20150814Tagresource } from './modules/xAmzTargetKinesisanalytics20150814Tagresource'
import { xAmzTargetKinesisanalytics20150814Untagresource } from './modules/xAmzTargetKinesisanalytics20150814Untagresource'
import { xAmzTargetKinesisanalytics20150814Updateapplication } from './modules/xAmzTargetKinesisanalytics20150814Updateapplication'

export const app = new Elysia()
  .use(xAmzTargetKinesisanalytics20150814Addapplicationcloudwatchloggingoption)
  .use(xAmzTargetKinesisanalytics20150814Addapplicationinput)
  .use(xAmzTargetKinesisanalytics20150814Addapplicationinputprocessingconfiguration)
  .use(xAmzTargetKinesisanalytics20150814Addapplicationoutput)
  .use(xAmzTargetKinesisanalytics20150814Addapplicationreferencedatasource)
  .use(xAmzTargetKinesisanalytics20150814Createapplication)
  .use(xAmzTargetKinesisanalytics20150814Deleteapplication)
  .use(xAmzTargetKinesisanalytics20150814Deleteapplicationcloudwatchloggingoption)
  .use(xAmzTargetKinesisanalytics20150814Deleteapplicationinputprocessingconfiguration)
  .use(xAmzTargetKinesisanalytics20150814Deleteapplicationoutput)
  .use(xAmzTargetKinesisanalytics20150814Deleteapplicationreferencedatasource)
  .use(xAmzTargetKinesisanalytics20150814Describeapplication)
  .use(xAmzTargetKinesisanalytics20150814Discoverinputschema)
  .use(xAmzTargetKinesisanalytics20150814Listapplications)
  .use(xAmzTargetKinesisanalytics20150814Listtagsforresource)
  .use(xAmzTargetKinesisanalytics20150814Startapplication)
  .use(xAmzTargetKinesisanalytics20150814Stopapplication)
  .use(xAmzTargetKinesisanalytics20150814Tagresource)
  .use(xAmzTargetKinesisanalytics20150814Untagresource)
  .use(xAmzTargetKinesisanalytics20150814Updateapplication)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
