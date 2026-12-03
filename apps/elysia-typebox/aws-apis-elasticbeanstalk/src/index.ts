import { Elysia } from 'elysia'
import { actionAbortenvironmentupdate } from './modules/actionAbortenvironmentupdate'
import { actionApplyenvironmentmanagedaction } from './modules/actionApplyenvironmentmanagedaction'
import { actionAssociateenvironmentoperationsrole } from './modules/actionAssociateenvironmentoperationsrole'
import { actionCheckdnsavailability } from './modules/actionCheckdnsavailability'
import { actionComposeenvironments } from './modules/actionComposeenvironments'
import { actionCreateapplication } from './modules/actionCreateapplication'
import { actionCreateapplicationversion } from './modules/actionCreateapplicationversion'
import { actionCreateconfigurationtemplate } from './modules/actionCreateconfigurationtemplate'
import { actionCreateenvironment } from './modules/actionCreateenvironment'
import { actionCreateplatformversion } from './modules/actionCreateplatformversion'
import { actionCreatestoragelocation } from './modules/actionCreatestoragelocation'
import { actionDeleteapplication } from './modules/actionDeleteapplication'
import { actionDeleteapplicationversion } from './modules/actionDeleteapplicationversion'
import { actionDeleteconfigurationtemplate } from './modules/actionDeleteconfigurationtemplate'
import { actionDeleteenvironmentconfiguration } from './modules/actionDeleteenvironmentconfiguration'
import { actionDeleteplatformversion } from './modules/actionDeleteplatformversion'
import { actionDescribeaccountattributes } from './modules/actionDescribeaccountattributes'
import { actionDescribeapplicationversions } from './modules/actionDescribeapplicationversions'
import { actionDescribeapplications } from './modules/actionDescribeapplications'
import { actionDescribeconfigurationoptions } from './modules/actionDescribeconfigurationoptions'
import { actionDescribeconfigurationsettings } from './modules/actionDescribeconfigurationsettings'
import { actionDescribeenvironmenthealth } from './modules/actionDescribeenvironmenthealth'
import { actionDescribeenvironmentmanagedactionhistory } from './modules/actionDescribeenvironmentmanagedactionhistory'
import { actionDescribeenvironmentmanagedactions } from './modules/actionDescribeenvironmentmanagedactions'
import { actionDescribeenvironmentresources } from './modules/actionDescribeenvironmentresources'
import { actionDescribeenvironments } from './modules/actionDescribeenvironments'
import { actionDescribeevents } from './modules/actionDescribeevents'
import { actionDescribeinstanceshealth } from './modules/actionDescribeinstanceshealth'
import { actionDescribeplatformversion } from './modules/actionDescribeplatformversion'
import { actionDisassociateenvironmentoperationsrole } from './modules/actionDisassociateenvironmentoperationsrole'
import { actionListavailablesolutionstacks } from './modules/actionListavailablesolutionstacks'
import { actionListplatformbranches } from './modules/actionListplatformbranches'
import { actionListplatformversions } from './modules/actionListplatformversions'
import { actionListtagsforresource } from './modules/actionListtagsforresource'
import { actionRebuildenvironment } from './modules/actionRebuildenvironment'
import { actionRequestenvironmentinfo } from './modules/actionRequestenvironmentinfo'
import { actionRestartappserver } from './modules/actionRestartappserver'
import { actionRetrieveenvironmentinfo } from './modules/actionRetrieveenvironmentinfo'
import { actionSwapenvironmentcnames } from './modules/actionSwapenvironmentcnames'
import { actionTerminateenvironment } from './modules/actionTerminateenvironment'
import { actionUpdateapplication } from './modules/actionUpdateapplication'
import { actionUpdateapplicationresourcelifecycle } from './modules/actionUpdateapplicationresourcelifecycle'
import { actionUpdateapplicationversion } from './modules/actionUpdateapplicationversion'
import { actionUpdateconfigurationtemplate } from './modules/actionUpdateconfigurationtemplate'
import { actionUpdateenvironment } from './modules/actionUpdateenvironment'
import { actionUpdatetagsforresource } from './modules/actionUpdatetagsforresource'
import { actionValidateconfigurationsettings } from './modules/actionValidateconfigurationsettings'

export const app = new Elysia()
  .use(actionAbortenvironmentupdate)
  .use(actionApplyenvironmentmanagedaction)
  .use(actionAssociateenvironmentoperationsrole)
  .use(actionCheckdnsavailability)
  .use(actionComposeenvironments)
  .use(actionCreateapplication)
  .use(actionCreateapplicationversion)
  .use(actionCreateconfigurationtemplate)
  .use(actionCreateenvironment)
  .use(actionCreateplatformversion)
  .use(actionCreatestoragelocation)
  .use(actionDeleteapplication)
  .use(actionDeleteapplicationversion)
  .use(actionDeleteconfigurationtemplate)
  .use(actionDeleteenvironmentconfiguration)
  .use(actionDeleteplatformversion)
  .use(actionDescribeaccountattributes)
  .use(actionDescribeapplicationversions)
  .use(actionDescribeapplications)
  .use(actionDescribeconfigurationoptions)
  .use(actionDescribeconfigurationsettings)
  .use(actionDescribeenvironmenthealth)
  .use(actionDescribeenvironmentmanagedactionhistory)
  .use(actionDescribeenvironmentmanagedactions)
  .use(actionDescribeenvironmentresources)
  .use(actionDescribeenvironments)
  .use(actionDescribeevents)
  .use(actionDescribeinstanceshealth)
  .use(actionDescribeplatformversion)
  .use(actionDisassociateenvironmentoperationsrole)
  .use(actionListavailablesolutionstacks)
  .use(actionListplatformbranches)
  .use(actionListplatformversions)
  .use(actionListtagsforresource)
  .use(actionRebuildenvironment)
  .use(actionRequestenvironmentinfo)
  .use(actionRestartappserver)
  .use(actionRetrieveenvironmentinfo)
  .use(actionSwapenvironmentcnames)
  .use(actionTerminateenvironment)
  .use(actionUpdateapplication)
  .use(actionUpdateapplicationresourcelifecycle)
  .use(actionUpdateapplicationversion)
  .use(actionUpdateconfigurationtemplate)
  .use(actionUpdateenvironment)
  .use(actionUpdatetagsforresource)
  .use(actionValidateconfigurationsettings)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
