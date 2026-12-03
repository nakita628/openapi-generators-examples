import { Elysia } from 'elysia'
import { xAmzTargetInspectorserviceAddattributestofindings } from './modules/xAmzTargetInspectorserviceAddattributestofindings'
import { xAmzTargetInspectorserviceCreateassessmenttarget } from './modules/xAmzTargetInspectorserviceCreateassessmenttarget'
import { xAmzTargetInspectorserviceCreateassessmenttemplate } from './modules/xAmzTargetInspectorserviceCreateassessmenttemplate'
import { xAmzTargetInspectorserviceCreateexclusionspreview } from './modules/xAmzTargetInspectorserviceCreateexclusionspreview'
import { xAmzTargetInspectorserviceCreateresourcegroup } from './modules/xAmzTargetInspectorserviceCreateresourcegroup'
import { xAmzTargetInspectorserviceDeleteassessmentrun } from './modules/xAmzTargetInspectorserviceDeleteassessmentrun'
import { xAmzTargetInspectorserviceDeleteassessmenttarget } from './modules/xAmzTargetInspectorserviceDeleteassessmenttarget'
import { xAmzTargetInspectorserviceDeleteassessmenttemplate } from './modules/xAmzTargetInspectorserviceDeleteassessmenttemplate'
import { xAmzTargetInspectorserviceDescribeassessmentruns } from './modules/xAmzTargetInspectorserviceDescribeassessmentruns'
import { xAmzTargetInspectorserviceDescribeassessmenttargets } from './modules/xAmzTargetInspectorserviceDescribeassessmenttargets'
import { xAmzTargetInspectorserviceDescribeassessmenttemplates } from './modules/xAmzTargetInspectorserviceDescribeassessmenttemplates'
import { xAmzTargetInspectorserviceDescribecrossaccountaccessrole } from './modules/xAmzTargetInspectorserviceDescribecrossaccountaccessrole'
import { xAmzTargetInspectorserviceDescribeexclusions } from './modules/xAmzTargetInspectorserviceDescribeexclusions'
import { xAmzTargetInspectorserviceDescribefindings } from './modules/xAmzTargetInspectorserviceDescribefindings'
import { xAmzTargetInspectorserviceDescriberesourcegroups } from './modules/xAmzTargetInspectorserviceDescriberesourcegroups'
import { xAmzTargetInspectorserviceDescriberulespackages } from './modules/xAmzTargetInspectorserviceDescriberulespackages'
import { xAmzTargetInspectorserviceGetassessmentreport } from './modules/xAmzTargetInspectorserviceGetassessmentreport'
import { xAmzTargetInspectorserviceGetexclusionspreview } from './modules/xAmzTargetInspectorserviceGetexclusionspreview'
import { xAmzTargetInspectorserviceGettelemetrymetadata } from './modules/xAmzTargetInspectorserviceGettelemetrymetadata'
import { xAmzTargetInspectorserviceListassessmentrunagents } from './modules/xAmzTargetInspectorserviceListassessmentrunagents'
import { xAmzTargetInspectorserviceListassessmentruns } from './modules/xAmzTargetInspectorserviceListassessmentruns'
import { xAmzTargetInspectorserviceListassessmenttargets } from './modules/xAmzTargetInspectorserviceListassessmenttargets'
import { xAmzTargetInspectorserviceListassessmenttemplates } from './modules/xAmzTargetInspectorserviceListassessmenttemplates'
import { xAmzTargetInspectorserviceListeventsubscriptions } from './modules/xAmzTargetInspectorserviceListeventsubscriptions'
import { xAmzTargetInspectorserviceListexclusions } from './modules/xAmzTargetInspectorserviceListexclusions'
import { xAmzTargetInspectorserviceListfindings } from './modules/xAmzTargetInspectorserviceListfindings'
import { xAmzTargetInspectorserviceListrulespackages } from './modules/xAmzTargetInspectorserviceListrulespackages'
import { xAmzTargetInspectorserviceListtagsforresource } from './modules/xAmzTargetInspectorserviceListtagsforresource'
import { xAmzTargetInspectorservicePreviewagents } from './modules/xAmzTargetInspectorservicePreviewagents'
import { xAmzTargetInspectorserviceRegistercrossaccountaccessrole } from './modules/xAmzTargetInspectorserviceRegistercrossaccountaccessrole'
import { xAmzTargetInspectorserviceRemoveattributesfromfindings } from './modules/xAmzTargetInspectorserviceRemoveattributesfromfindings'
import { xAmzTargetInspectorserviceSettagsforresource } from './modules/xAmzTargetInspectorserviceSettagsforresource'
import { xAmzTargetInspectorserviceStartassessmentrun } from './modules/xAmzTargetInspectorserviceStartassessmentrun'
import { xAmzTargetInspectorserviceStopassessmentrun } from './modules/xAmzTargetInspectorserviceStopassessmentrun'
import { xAmzTargetInspectorserviceSubscribetoevent } from './modules/xAmzTargetInspectorserviceSubscribetoevent'
import { xAmzTargetInspectorserviceUnsubscribefromevent } from './modules/xAmzTargetInspectorserviceUnsubscribefromevent'
import { xAmzTargetInspectorserviceUpdateassessmenttarget } from './modules/xAmzTargetInspectorserviceUpdateassessmenttarget'

export const app = new Elysia()
  .use(xAmzTargetInspectorserviceAddattributestofindings)
  .use(xAmzTargetInspectorserviceCreateassessmenttarget)
  .use(xAmzTargetInspectorserviceCreateassessmenttemplate)
  .use(xAmzTargetInspectorserviceCreateexclusionspreview)
  .use(xAmzTargetInspectorserviceCreateresourcegroup)
  .use(xAmzTargetInspectorserviceDeleteassessmentrun)
  .use(xAmzTargetInspectorserviceDeleteassessmenttarget)
  .use(xAmzTargetInspectorserviceDeleteassessmenttemplate)
  .use(xAmzTargetInspectorserviceDescribeassessmentruns)
  .use(xAmzTargetInspectorserviceDescribeassessmenttargets)
  .use(xAmzTargetInspectorserviceDescribeassessmenttemplates)
  .use(xAmzTargetInspectorserviceDescribecrossaccountaccessrole)
  .use(xAmzTargetInspectorserviceDescribeexclusions)
  .use(xAmzTargetInspectorserviceDescribefindings)
  .use(xAmzTargetInspectorserviceDescriberesourcegroups)
  .use(xAmzTargetInspectorserviceDescriberulespackages)
  .use(xAmzTargetInspectorserviceGetassessmentreport)
  .use(xAmzTargetInspectorserviceGetexclusionspreview)
  .use(xAmzTargetInspectorserviceGettelemetrymetadata)
  .use(xAmzTargetInspectorserviceListassessmentrunagents)
  .use(xAmzTargetInspectorserviceListassessmentruns)
  .use(xAmzTargetInspectorserviceListassessmenttargets)
  .use(xAmzTargetInspectorserviceListassessmenttemplates)
  .use(xAmzTargetInspectorserviceListeventsubscriptions)
  .use(xAmzTargetInspectorserviceListexclusions)
  .use(xAmzTargetInspectorserviceListfindings)
  .use(xAmzTargetInspectorserviceListrulespackages)
  .use(xAmzTargetInspectorserviceListtagsforresource)
  .use(xAmzTargetInspectorservicePreviewagents)
  .use(xAmzTargetInspectorserviceRegistercrossaccountaccessrole)
  .use(xAmzTargetInspectorserviceRemoveattributesfromfindings)
  .use(xAmzTargetInspectorserviceSettagsforresource)
  .use(xAmzTargetInspectorserviceStartassessmentrun)
  .use(xAmzTargetInspectorserviceStopassessmentrun)
  .use(xAmzTargetInspectorserviceSubscribetoevent)
  .use(xAmzTargetInspectorserviceUnsubscribefromevent)
  .use(xAmzTargetInspectorserviceUpdateassessmenttarget)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
