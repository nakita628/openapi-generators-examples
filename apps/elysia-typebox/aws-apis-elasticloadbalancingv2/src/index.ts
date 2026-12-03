import { Elysia } from 'elysia'
import { actionAddlistenercertificates } from './modules/actionAddlistenercertificates'
import { actionAddtags } from './modules/actionAddtags'
import { actionCreatelistener } from './modules/actionCreatelistener'
import { actionCreateloadbalancer } from './modules/actionCreateloadbalancer'
import { actionCreaterule } from './modules/actionCreaterule'
import { actionCreatetargetgroup } from './modules/actionCreatetargetgroup'
import { actionDeletelistener } from './modules/actionDeletelistener'
import { actionDeleteloadbalancer } from './modules/actionDeleteloadbalancer'
import { actionDeleterule } from './modules/actionDeleterule'
import { actionDeletetargetgroup } from './modules/actionDeletetargetgroup'
import { actionDeregistertargets } from './modules/actionDeregistertargets'
import { actionDescribeaccountlimits } from './modules/actionDescribeaccountlimits'
import { actionDescribelistenercertificates } from './modules/actionDescribelistenercertificates'
import { actionDescribelisteners } from './modules/actionDescribelisteners'
import { actionDescribeloadbalancerattributes } from './modules/actionDescribeloadbalancerattributes'
import { actionDescribeloadbalancers } from './modules/actionDescribeloadbalancers'
import { actionDescriberules } from './modules/actionDescriberules'
import { actionDescribesslpolicies } from './modules/actionDescribesslpolicies'
import { actionDescribetags } from './modules/actionDescribetags'
import { actionDescribetargetgroupattributes } from './modules/actionDescribetargetgroupattributes'
import { actionDescribetargetgroups } from './modules/actionDescribetargetgroups'
import { actionDescribetargethealth } from './modules/actionDescribetargethealth'
import { actionModifylistener } from './modules/actionModifylistener'
import { actionModifyloadbalancerattributes } from './modules/actionModifyloadbalancerattributes'
import { actionModifyrule } from './modules/actionModifyrule'
import { actionModifytargetgroup } from './modules/actionModifytargetgroup'
import { actionModifytargetgroupattributes } from './modules/actionModifytargetgroupattributes'
import { actionRegistertargets } from './modules/actionRegistertargets'
import { actionRemovelistenercertificates } from './modules/actionRemovelistenercertificates'
import { actionRemovetags } from './modules/actionRemovetags'
import { actionSetipaddresstype } from './modules/actionSetipaddresstype'
import { actionSetrulepriorities } from './modules/actionSetrulepriorities'
import { actionSetsecuritygroups } from './modules/actionSetsecuritygroups'
import { actionSetsubnets } from './modules/actionSetsubnets'

export const app = new Elysia()
  .use(actionAddlistenercertificates)
  .use(actionAddtags)
  .use(actionCreatelistener)
  .use(actionCreateloadbalancer)
  .use(actionCreaterule)
  .use(actionCreatetargetgroup)
  .use(actionDeletelistener)
  .use(actionDeleteloadbalancer)
  .use(actionDeleterule)
  .use(actionDeletetargetgroup)
  .use(actionDeregistertargets)
  .use(actionDescribeaccountlimits)
  .use(actionDescribelistenercertificates)
  .use(actionDescribelisteners)
  .use(actionDescribeloadbalancerattributes)
  .use(actionDescribeloadbalancers)
  .use(actionDescriberules)
  .use(actionDescribesslpolicies)
  .use(actionDescribetags)
  .use(actionDescribetargetgroupattributes)
  .use(actionDescribetargetgroups)
  .use(actionDescribetargethealth)
  .use(actionModifylistener)
  .use(actionModifyloadbalancerattributes)
  .use(actionModifyrule)
  .use(actionModifytargetgroup)
  .use(actionModifytargetgroupattributes)
  .use(actionRegistertargets)
  .use(actionRemovelistenercertificates)
  .use(actionRemovetags)
  .use(actionSetipaddresstype)
  .use(actionSetrulepriorities)
  .use(actionSetsecuritygroups)
  .use(actionSetsubnets)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
