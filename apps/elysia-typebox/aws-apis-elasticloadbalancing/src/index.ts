import { Elysia } from 'elysia'
import { actionAddtags } from './modules/actionAddtags'
import { actionApplysecuritygroupstoloadbalancer } from './modules/actionApplysecuritygroupstoloadbalancer'
import { actionAttachloadbalancertosubnets } from './modules/actionAttachloadbalancertosubnets'
import { actionConfigurehealthcheck } from './modules/actionConfigurehealthcheck'
import { actionCreateappcookiestickinesspolicy } from './modules/actionCreateappcookiestickinesspolicy'
import { actionCreatelbcookiestickinesspolicy } from './modules/actionCreatelbcookiestickinesspolicy'
import { actionCreateloadbalancer } from './modules/actionCreateloadbalancer'
import { actionCreateloadbalancerlisteners } from './modules/actionCreateloadbalancerlisteners'
import { actionCreateloadbalancerpolicy } from './modules/actionCreateloadbalancerpolicy'
import { actionDeleteloadbalancer } from './modules/actionDeleteloadbalancer'
import { actionDeleteloadbalancerlisteners } from './modules/actionDeleteloadbalancerlisteners'
import { actionDeleteloadbalancerpolicy } from './modules/actionDeleteloadbalancerpolicy'
import { actionDeregisterinstancesfromloadbalancer } from './modules/actionDeregisterinstancesfromloadbalancer'
import { actionDescribeaccountlimits } from './modules/actionDescribeaccountlimits'
import { actionDescribeinstancehealth } from './modules/actionDescribeinstancehealth'
import { actionDescribeloadbalancerattributes } from './modules/actionDescribeloadbalancerattributes'
import { actionDescribeloadbalancerpolicies } from './modules/actionDescribeloadbalancerpolicies'
import { actionDescribeloadbalancerpolicytypes } from './modules/actionDescribeloadbalancerpolicytypes'
import { actionDescribeloadbalancers } from './modules/actionDescribeloadbalancers'
import { actionDescribetags } from './modules/actionDescribetags'
import { actionDetachloadbalancerfromsubnets } from './modules/actionDetachloadbalancerfromsubnets'
import { actionDisableavailabilityzonesforloadbalancer } from './modules/actionDisableavailabilityzonesforloadbalancer'
import { actionEnableavailabilityzonesforloadbalancer } from './modules/actionEnableavailabilityzonesforloadbalancer'
import { actionModifyloadbalancerattributes } from './modules/actionModifyloadbalancerattributes'
import { actionRegisterinstanceswithloadbalancer } from './modules/actionRegisterinstanceswithloadbalancer'
import { actionRemovetags } from './modules/actionRemovetags'
import { actionSetloadbalancerlistenersslcertificate } from './modules/actionSetloadbalancerlistenersslcertificate'
import { actionSetloadbalancerpoliciesforbackendserver } from './modules/actionSetloadbalancerpoliciesforbackendserver'
import { actionSetloadbalancerpoliciesoflistener } from './modules/actionSetloadbalancerpoliciesoflistener'

export const app = new Elysia()
  .use(actionAddtags)
  .use(actionApplysecuritygroupstoloadbalancer)
  .use(actionAttachloadbalancertosubnets)
  .use(actionConfigurehealthcheck)
  .use(actionCreateappcookiestickinesspolicy)
  .use(actionCreatelbcookiestickinesspolicy)
  .use(actionCreateloadbalancer)
  .use(actionCreateloadbalancerlisteners)
  .use(actionCreateloadbalancerpolicy)
  .use(actionDeleteloadbalancer)
  .use(actionDeleteloadbalancerlisteners)
  .use(actionDeleteloadbalancerpolicy)
  .use(actionDeregisterinstancesfromloadbalancer)
  .use(actionDescribeaccountlimits)
  .use(actionDescribeinstancehealth)
  .use(actionDescribeloadbalancerattributes)
  .use(actionDescribeloadbalancerpolicies)
  .use(actionDescribeloadbalancerpolicytypes)
  .use(actionDescribeloadbalancers)
  .use(actionDescribetags)
  .use(actionDetachloadbalancerfromsubnets)
  .use(actionDisableavailabilityzonesforloadbalancer)
  .use(actionEnableavailabilityzonesforloadbalancer)
  .use(actionModifyloadbalancerattributes)
  .use(actionRegisterinstanceswithloadbalancer)
  .use(actionRemovetags)
  .use(actionSetloadbalancerlistenersslcertificate)
  .use(actionSetloadbalancerpoliciesforbackendserver)
  .use(actionSetloadbalancerpoliciesoflistener)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
