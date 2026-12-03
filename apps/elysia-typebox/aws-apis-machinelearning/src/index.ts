import { Elysia } from 'elysia'
import { xAmzTargetAmazonml20141212Addtags } from './modules/xAmzTargetAmazonml20141212Addtags'
import { xAmzTargetAmazonml20141212Createbatchprediction } from './modules/xAmzTargetAmazonml20141212Createbatchprediction'
import { xAmzTargetAmazonml20141212Createdatasourcefromrds } from './modules/xAmzTargetAmazonml20141212Createdatasourcefromrds'
import { xAmzTargetAmazonml20141212Createdatasourcefromredshift } from './modules/xAmzTargetAmazonml20141212Createdatasourcefromredshift'
import { xAmzTargetAmazonml20141212Createdatasourcefroms3 } from './modules/xAmzTargetAmazonml20141212Createdatasourcefroms3'
import { xAmzTargetAmazonml20141212Createevaluation } from './modules/xAmzTargetAmazonml20141212Createevaluation'
import { xAmzTargetAmazonml20141212Createmlmodel } from './modules/xAmzTargetAmazonml20141212Createmlmodel'
import { xAmzTargetAmazonml20141212Createrealtimeendpoint } from './modules/xAmzTargetAmazonml20141212Createrealtimeendpoint'
import { xAmzTargetAmazonml20141212Deletebatchprediction } from './modules/xAmzTargetAmazonml20141212Deletebatchprediction'
import { xAmzTargetAmazonml20141212Deletedatasource } from './modules/xAmzTargetAmazonml20141212Deletedatasource'
import { xAmzTargetAmazonml20141212Deleteevaluation } from './modules/xAmzTargetAmazonml20141212Deleteevaluation'
import { xAmzTargetAmazonml20141212Deletemlmodel } from './modules/xAmzTargetAmazonml20141212Deletemlmodel'
import { xAmzTargetAmazonml20141212Deleterealtimeendpoint } from './modules/xAmzTargetAmazonml20141212Deleterealtimeendpoint'
import { xAmzTargetAmazonml20141212Deletetags } from './modules/xAmzTargetAmazonml20141212Deletetags'
import { xAmzTargetAmazonml20141212Describebatchpredictions } from './modules/xAmzTargetAmazonml20141212Describebatchpredictions'
import { xAmzTargetAmazonml20141212Describedatasources } from './modules/xAmzTargetAmazonml20141212Describedatasources'
import { xAmzTargetAmazonml20141212Describeevaluations } from './modules/xAmzTargetAmazonml20141212Describeevaluations'
import { xAmzTargetAmazonml20141212Describemlmodels } from './modules/xAmzTargetAmazonml20141212Describemlmodels'
import { xAmzTargetAmazonml20141212Describetags } from './modules/xAmzTargetAmazonml20141212Describetags'
import { xAmzTargetAmazonml20141212Getbatchprediction } from './modules/xAmzTargetAmazonml20141212Getbatchprediction'
import { xAmzTargetAmazonml20141212Getdatasource } from './modules/xAmzTargetAmazonml20141212Getdatasource'
import { xAmzTargetAmazonml20141212Getevaluation } from './modules/xAmzTargetAmazonml20141212Getevaluation'
import { xAmzTargetAmazonml20141212Getmlmodel } from './modules/xAmzTargetAmazonml20141212Getmlmodel'
import { xAmzTargetAmazonml20141212Predict } from './modules/xAmzTargetAmazonml20141212Predict'
import { xAmzTargetAmazonml20141212Updatebatchprediction } from './modules/xAmzTargetAmazonml20141212Updatebatchprediction'
import { xAmzTargetAmazonml20141212Updatedatasource } from './modules/xAmzTargetAmazonml20141212Updatedatasource'
import { xAmzTargetAmazonml20141212Updateevaluation } from './modules/xAmzTargetAmazonml20141212Updateevaluation'
import { xAmzTargetAmazonml20141212Updatemlmodel } from './modules/xAmzTargetAmazonml20141212Updatemlmodel'

export const app = new Elysia()
  .use(xAmzTargetAmazonml20141212Addtags)
  .use(xAmzTargetAmazonml20141212Createbatchprediction)
  .use(xAmzTargetAmazonml20141212Createdatasourcefromrds)
  .use(xAmzTargetAmazonml20141212Createdatasourcefromredshift)
  .use(xAmzTargetAmazonml20141212Createdatasourcefroms3)
  .use(xAmzTargetAmazonml20141212Createevaluation)
  .use(xAmzTargetAmazonml20141212Createmlmodel)
  .use(xAmzTargetAmazonml20141212Createrealtimeendpoint)
  .use(xAmzTargetAmazonml20141212Deletebatchprediction)
  .use(xAmzTargetAmazonml20141212Deletedatasource)
  .use(xAmzTargetAmazonml20141212Deleteevaluation)
  .use(xAmzTargetAmazonml20141212Deletemlmodel)
  .use(xAmzTargetAmazonml20141212Deleterealtimeendpoint)
  .use(xAmzTargetAmazonml20141212Deletetags)
  .use(xAmzTargetAmazonml20141212Describebatchpredictions)
  .use(xAmzTargetAmazonml20141212Describedatasources)
  .use(xAmzTargetAmazonml20141212Describeevaluations)
  .use(xAmzTargetAmazonml20141212Describemlmodels)
  .use(xAmzTargetAmazonml20141212Describetags)
  .use(xAmzTargetAmazonml20141212Getbatchprediction)
  .use(xAmzTargetAmazonml20141212Getdatasource)
  .use(xAmzTargetAmazonml20141212Getevaluation)
  .use(xAmzTargetAmazonml20141212Getmlmodel)
  .use(xAmzTargetAmazonml20141212Predict)
  .use(xAmzTargetAmazonml20141212Updatebatchprediction)
  .use(xAmzTargetAmazonml20141212Updatedatasource)
  .use(xAmzTargetAmazonml20141212Updateevaluation)
  .use(xAmzTargetAmazonml20141212Updatemlmodel)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
