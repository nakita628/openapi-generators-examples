import { Elysia } from 'elysia'
import { actionDeletealarms } from './modules/actionDeletealarms'
import { actionDeleteanomalydetector } from './modules/actionDeleteanomalydetector'
import { actionDeletedashboards } from './modules/actionDeletedashboards'
import { actionDeleteinsightrules } from './modules/actionDeleteinsightrules'
import { actionDeletemetricstream } from './modules/actionDeletemetricstream'
import { actionDescribealarmhistory } from './modules/actionDescribealarmhistory'
import { actionDescribealarms } from './modules/actionDescribealarms'
import { actionDescribealarmsformetric } from './modules/actionDescribealarmsformetric'
import { actionDescribeanomalydetectors } from './modules/actionDescribeanomalydetectors'
import { actionDescribeinsightrules } from './modules/actionDescribeinsightrules'
import { actionDisablealarmactions } from './modules/actionDisablealarmactions'
import { actionDisableinsightrules } from './modules/actionDisableinsightrules'
import { actionEnablealarmactions } from './modules/actionEnablealarmactions'
import { actionEnableinsightrules } from './modules/actionEnableinsightrules'
import { actionGetdashboard } from './modules/actionGetdashboard'
import { actionGetinsightrulereport } from './modules/actionGetinsightrulereport'
import { actionGetmetricdata } from './modules/actionGetmetricdata'
import { actionGetmetricstatistics } from './modules/actionGetmetricstatistics'
import { actionGetmetricstream } from './modules/actionGetmetricstream'
import { actionGetmetricwidgetimage } from './modules/actionGetmetricwidgetimage'
import { actionListdashboards } from './modules/actionListdashboards'
import { actionListmanagedinsightrules } from './modules/actionListmanagedinsightrules'
import { actionListmetricstreams } from './modules/actionListmetricstreams'
import { actionListmetrics } from './modules/actionListmetrics'
import { actionListtagsforresource } from './modules/actionListtagsforresource'
import { actionPutanomalydetector } from './modules/actionPutanomalydetector'
import { actionPutcompositealarm } from './modules/actionPutcompositealarm'
import { actionPutdashboard } from './modules/actionPutdashboard'
import { actionPutinsightrule } from './modules/actionPutinsightrule'
import { actionPutmanagedinsightrules } from './modules/actionPutmanagedinsightrules'
import { actionPutmetricalarm } from './modules/actionPutmetricalarm'
import { actionPutmetricdata } from './modules/actionPutmetricdata'
import { actionPutmetricstream } from './modules/actionPutmetricstream'
import { actionSetalarmstate } from './modules/actionSetalarmstate'
import { actionStartmetricstreams } from './modules/actionStartmetricstreams'
import { actionStopmetricstreams } from './modules/actionStopmetricstreams'
import { actionTagresource } from './modules/actionTagresource'
import { actionUntagresource } from './modules/actionUntagresource'

export const app = new Elysia()
  .use(actionDeletealarms)
  .use(actionDeleteanomalydetector)
  .use(actionDeletedashboards)
  .use(actionDeleteinsightrules)
  .use(actionDeletemetricstream)
  .use(actionDescribealarmhistory)
  .use(actionDescribealarms)
  .use(actionDescribealarmsformetric)
  .use(actionDescribeanomalydetectors)
  .use(actionDescribeinsightrules)
  .use(actionDisablealarmactions)
  .use(actionDisableinsightrules)
  .use(actionEnablealarmactions)
  .use(actionEnableinsightrules)
  .use(actionGetdashboard)
  .use(actionGetinsightrulereport)
  .use(actionGetmetricdata)
  .use(actionGetmetricstatistics)
  .use(actionGetmetricstream)
  .use(actionGetmetricwidgetimage)
  .use(actionListdashboards)
  .use(actionListmanagedinsightrules)
  .use(actionListmetricstreams)
  .use(actionListmetrics)
  .use(actionListtagsforresource)
  .use(actionPutanomalydetector)
  .use(actionPutcompositealarm)
  .use(actionPutdashboard)
  .use(actionPutinsightrule)
  .use(actionPutmanagedinsightrules)
  .use(actionPutmetricalarm)
  .use(actionPutmetricdata)
  .use(actionPutmetricstream)
  .use(actionSetalarmstate)
  .use(actionStartmetricstreams)
  .use(actionStopmetricstreams)
  .use(actionTagresource)
  .use(actionUntagresource)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
