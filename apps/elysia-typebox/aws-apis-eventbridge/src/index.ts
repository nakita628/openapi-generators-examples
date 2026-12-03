import { Elysia } from 'elysia'
import { xAmzTargetAwseventsActivateeventsource } from './modules/xAmzTargetAwseventsActivateeventsource'
import { xAmzTargetAwseventsCancelreplay } from './modules/xAmzTargetAwseventsCancelreplay'
import { xAmzTargetAwseventsCreateapidestination } from './modules/xAmzTargetAwseventsCreateapidestination'
import { xAmzTargetAwseventsCreatearchive } from './modules/xAmzTargetAwseventsCreatearchive'
import { xAmzTargetAwseventsCreateconnection } from './modules/xAmzTargetAwseventsCreateconnection'
import { xAmzTargetAwseventsCreateendpoint } from './modules/xAmzTargetAwseventsCreateendpoint'
import { xAmzTargetAwseventsCreateeventbus } from './modules/xAmzTargetAwseventsCreateeventbus'
import { xAmzTargetAwseventsCreatepartnereventsource } from './modules/xAmzTargetAwseventsCreatepartnereventsource'
import { xAmzTargetAwseventsDeactivateeventsource } from './modules/xAmzTargetAwseventsDeactivateeventsource'
import { xAmzTargetAwseventsDeauthorizeconnection } from './modules/xAmzTargetAwseventsDeauthorizeconnection'
import { xAmzTargetAwseventsDeleteapidestination } from './modules/xAmzTargetAwseventsDeleteapidestination'
import { xAmzTargetAwseventsDeletearchive } from './modules/xAmzTargetAwseventsDeletearchive'
import { xAmzTargetAwseventsDeleteconnection } from './modules/xAmzTargetAwseventsDeleteconnection'
import { xAmzTargetAwseventsDeleteendpoint } from './modules/xAmzTargetAwseventsDeleteendpoint'
import { xAmzTargetAwseventsDeleteeventbus } from './modules/xAmzTargetAwseventsDeleteeventbus'
import { xAmzTargetAwseventsDeletepartnereventsource } from './modules/xAmzTargetAwseventsDeletepartnereventsource'
import { xAmzTargetAwseventsDeleterule } from './modules/xAmzTargetAwseventsDeleterule'
import { xAmzTargetAwseventsDescribeapidestination } from './modules/xAmzTargetAwseventsDescribeapidestination'
import { xAmzTargetAwseventsDescribearchive } from './modules/xAmzTargetAwseventsDescribearchive'
import { xAmzTargetAwseventsDescribeconnection } from './modules/xAmzTargetAwseventsDescribeconnection'
import { xAmzTargetAwseventsDescribeendpoint } from './modules/xAmzTargetAwseventsDescribeendpoint'
import { xAmzTargetAwseventsDescribeeventbus } from './modules/xAmzTargetAwseventsDescribeeventbus'
import { xAmzTargetAwseventsDescribeeventsource } from './modules/xAmzTargetAwseventsDescribeeventsource'
import { xAmzTargetAwseventsDescribepartnereventsource } from './modules/xAmzTargetAwseventsDescribepartnereventsource'
import { xAmzTargetAwseventsDescribereplay } from './modules/xAmzTargetAwseventsDescribereplay'
import { xAmzTargetAwseventsDescriberule } from './modules/xAmzTargetAwseventsDescriberule'
import { xAmzTargetAwseventsDisablerule } from './modules/xAmzTargetAwseventsDisablerule'
import { xAmzTargetAwseventsEnablerule } from './modules/xAmzTargetAwseventsEnablerule'
import { xAmzTargetAwseventsListapidestinations } from './modules/xAmzTargetAwseventsListapidestinations'
import { xAmzTargetAwseventsListarchives } from './modules/xAmzTargetAwseventsListarchives'
import { xAmzTargetAwseventsListconnections } from './modules/xAmzTargetAwseventsListconnections'
import { xAmzTargetAwseventsListendpoints } from './modules/xAmzTargetAwseventsListendpoints'
import { xAmzTargetAwseventsListeventbuses } from './modules/xAmzTargetAwseventsListeventbuses'
import { xAmzTargetAwseventsListeventsources } from './modules/xAmzTargetAwseventsListeventsources'
import { xAmzTargetAwseventsListpartnereventsourceaccounts } from './modules/xAmzTargetAwseventsListpartnereventsourceaccounts'
import { xAmzTargetAwseventsListpartnereventsources } from './modules/xAmzTargetAwseventsListpartnereventsources'
import { xAmzTargetAwseventsListreplays } from './modules/xAmzTargetAwseventsListreplays'
import { xAmzTargetAwseventsListrulenamesbytarget } from './modules/xAmzTargetAwseventsListrulenamesbytarget'
import { xAmzTargetAwseventsListrules } from './modules/xAmzTargetAwseventsListrules'
import { xAmzTargetAwseventsListtagsforresource } from './modules/xAmzTargetAwseventsListtagsforresource'
import { xAmzTargetAwseventsListtargetsbyrule } from './modules/xAmzTargetAwseventsListtargetsbyrule'
import { xAmzTargetAwseventsPutevents } from './modules/xAmzTargetAwseventsPutevents'
import { xAmzTargetAwseventsPutpartnerevents } from './modules/xAmzTargetAwseventsPutpartnerevents'
import { xAmzTargetAwseventsPutpermission } from './modules/xAmzTargetAwseventsPutpermission'
import { xAmzTargetAwseventsPutrule } from './modules/xAmzTargetAwseventsPutrule'
import { xAmzTargetAwseventsPuttargets } from './modules/xAmzTargetAwseventsPuttargets'
import { xAmzTargetAwseventsRemovepermission } from './modules/xAmzTargetAwseventsRemovepermission'
import { xAmzTargetAwseventsRemovetargets } from './modules/xAmzTargetAwseventsRemovetargets'
import { xAmzTargetAwseventsStartreplay } from './modules/xAmzTargetAwseventsStartreplay'
import { xAmzTargetAwseventsTagresource } from './modules/xAmzTargetAwseventsTagresource'
import { xAmzTargetAwseventsTesteventpattern } from './modules/xAmzTargetAwseventsTesteventpattern'
import { xAmzTargetAwseventsUntagresource } from './modules/xAmzTargetAwseventsUntagresource'
import { xAmzTargetAwseventsUpdateapidestination } from './modules/xAmzTargetAwseventsUpdateapidestination'
import { xAmzTargetAwseventsUpdatearchive } from './modules/xAmzTargetAwseventsUpdatearchive'
import { xAmzTargetAwseventsUpdateconnection } from './modules/xAmzTargetAwseventsUpdateconnection'
import { xAmzTargetAwseventsUpdateendpoint } from './modules/xAmzTargetAwseventsUpdateendpoint'

export const app = new Elysia()
  .use(xAmzTargetAwseventsActivateeventsource)
  .use(xAmzTargetAwseventsCancelreplay)
  .use(xAmzTargetAwseventsCreateapidestination)
  .use(xAmzTargetAwseventsCreatearchive)
  .use(xAmzTargetAwseventsCreateconnection)
  .use(xAmzTargetAwseventsCreateendpoint)
  .use(xAmzTargetAwseventsCreateeventbus)
  .use(xAmzTargetAwseventsCreatepartnereventsource)
  .use(xAmzTargetAwseventsDeactivateeventsource)
  .use(xAmzTargetAwseventsDeauthorizeconnection)
  .use(xAmzTargetAwseventsDeleteapidestination)
  .use(xAmzTargetAwseventsDeletearchive)
  .use(xAmzTargetAwseventsDeleteconnection)
  .use(xAmzTargetAwseventsDeleteendpoint)
  .use(xAmzTargetAwseventsDeleteeventbus)
  .use(xAmzTargetAwseventsDeletepartnereventsource)
  .use(xAmzTargetAwseventsDeleterule)
  .use(xAmzTargetAwseventsDescribeapidestination)
  .use(xAmzTargetAwseventsDescribearchive)
  .use(xAmzTargetAwseventsDescribeconnection)
  .use(xAmzTargetAwseventsDescribeendpoint)
  .use(xAmzTargetAwseventsDescribeeventbus)
  .use(xAmzTargetAwseventsDescribeeventsource)
  .use(xAmzTargetAwseventsDescribepartnereventsource)
  .use(xAmzTargetAwseventsDescribereplay)
  .use(xAmzTargetAwseventsDescriberule)
  .use(xAmzTargetAwseventsDisablerule)
  .use(xAmzTargetAwseventsEnablerule)
  .use(xAmzTargetAwseventsListapidestinations)
  .use(xAmzTargetAwseventsListarchives)
  .use(xAmzTargetAwseventsListconnections)
  .use(xAmzTargetAwseventsListendpoints)
  .use(xAmzTargetAwseventsListeventbuses)
  .use(xAmzTargetAwseventsListeventsources)
  .use(xAmzTargetAwseventsListpartnereventsourceaccounts)
  .use(xAmzTargetAwseventsListpartnereventsources)
  .use(xAmzTargetAwseventsListreplays)
  .use(xAmzTargetAwseventsListrulenamesbytarget)
  .use(xAmzTargetAwseventsListrules)
  .use(xAmzTargetAwseventsListtagsforresource)
  .use(xAmzTargetAwseventsListtargetsbyrule)
  .use(xAmzTargetAwseventsPutevents)
  .use(xAmzTargetAwseventsPutpartnerevents)
  .use(xAmzTargetAwseventsPutpermission)
  .use(xAmzTargetAwseventsPutrule)
  .use(xAmzTargetAwseventsPuttargets)
  .use(xAmzTargetAwseventsRemovepermission)
  .use(xAmzTargetAwseventsRemovetargets)
  .use(xAmzTargetAwseventsStartreplay)
  .use(xAmzTargetAwseventsTagresource)
  .use(xAmzTargetAwseventsTesteventpattern)
  .use(xAmzTargetAwseventsUntagresource)
  .use(xAmzTargetAwseventsUpdateapidestination)
  .use(xAmzTargetAwseventsUpdatearchive)
  .use(xAmzTargetAwseventsUpdateconnection)
  .use(xAmzTargetAwseventsUpdateendpoint)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
