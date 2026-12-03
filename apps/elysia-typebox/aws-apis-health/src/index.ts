import { Elysia } from 'elysia'
import { xAmzTargetAwshealth20160804Describeaffectedaccountsfororganization } from './modules/xAmzTargetAwshealth20160804Describeaffectedaccountsfororganization'
import { xAmzTargetAwshealth20160804Describeaffectedentities } from './modules/xAmzTargetAwshealth20160804Describeaffectedentities'
import { xAmzTargetAwshealth20160804Describeaffectedentitiesfororganization } from './modules/xAmzTargetAwshealth20160804Describeaffectedentitiesfororganization'
import { xAmzTargetAwshealth20160804Describeentityaggregates } from './modules/xAmzTargetAwshealth20160804Describeentityaggregates'
import { xAmzTargetAwshealth20160804Describeeventaggregates } from './modules/xAmzTargetAwshealth20160804Describeeventaggregates'
import { xAmzTargetAwshealth20160804Describeeventdetails } from './modules/xAmzTargetAwshealth20160804Describeeventdetails'
import { xAmzTargetAwshealth20160804Describeeventdetailsfororganization } from './modules/xAmzTargetAwshealth20160804Describeeventdetailsfororganization'
import { xAmzTargetAwshealth20160804Describeeventtypes } from './modules/xAmzTargetAwshealth20160804Describeeventtypes'
import { xAmzTargetAwshealth20160804Describeevents } from './modules/xAmzTargetAwshealth20160804Describeevents'
import { xAmzTargetAwshealth20160804Describeeventsfororganization } from './modules/xAmzTargetAwshealth20160804Describeeventsfororganization'
import { xAmzTargetAwshealth20160804Describehealthservicestatusfororganization } from './modules/xAmzTargetAwshealth20160804Describehealthservicestatusfororganization'
import { xAmzTargetAwshealth20160804Disablehealthserviceaccessfororganization } from './modules/xAmzTargetAwshealth20160804Disablehealthserviceaccessfororganization'
import { xAmzTargetAwshealth20160804Enablehealthserviceaccessfororganization } from './modules/xAmzTargetAwshealth20160804Enablehealthserviceaccessfororganization'

export const app = new Elysia()
  .use(xAmzTargetAwshealth20160804Describeaffectedaccountsfororganization)
  .use(xAmzTargetAwshealth20160804Describeaffectedentities)
  .use(xAmzTargetAwshealth20160804Describeaffectedentitiesfororganization)
  .use(xAmzTargetAwshealth20160804Describeentityaggregates)
  .use(xAmzTargetAwshealth20160804Describeeventaggregates)
  .use(xAmzTargetAwshealth20160804Describeeventdetails)
  .use(xAmzTargetAwshealth20160804Describeeventdetailsfororganization)
  .use(xAmzTargetAwshealth20160804Describeeventtypes)
  .use(xAmzTargetAwshealth20160804Describeevents)
  .use(xAmzTargetAwshealth20160804Describeeventsfororganization)
  .use(xAmzTargetAwshealth20160804Describehealthservicestatusfororganization)
  .use(xAmzTargetAwshealth20160804Disablehealthserviceaccessfororganization)
  .use(xAmzTargetAwshealth20160804Enablehealthserviceaccessfororganization)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
