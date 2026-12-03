import { Elysia } from 'elysia'
import { actionActivateorganizationsaccess } from './modules/actionActivateorganizationsaccess'
import { actionActivatetype } from './modules/actionActivatetype'
import { actionBatchdescribetypeconfigurations } from './modules/actionBatchdescribetypeconfigurations'
import { actionCancelupdatestack } from './modules/actionCancelupdatestack'
import { actionContinueupdaterollback } from './modules/actionContinueupdaterollback'
import { actionCreatechangeset } from './modules/actionCreatechangeset'
import { actionCreatestack } from './modules/actionCreatestack'
import { actionCreatestackinstances } from './modules/actionCreatestackinstances'
import { actionCreatestackset } from './modules/actionCreatestackset'
import { actionDeactivateorganizationsaccess } from './modules/actionDeactivateorganizationsaccess'
import { actionDeactivatetype } from './modules/actionDeactivatetype'
import { actionDeletechangeset } from './modules/actionDeletechangeset'
import { actionDeletestack } from './modules/actionDeletestack'
import { actionDeletestackinstances } from './modules/actionDeletestackinstances'
import { actionDeletestackset } from './modules/actionDeletestackset'
import { actionDeregistertype } from './modules/actionDeregistertype'
import { actionDescribeaccountlimits } from './modules/actionDescribeaccountlimits'
import { actionDescribechangeset } from './modules/actionDescribechangeset'
import { actionDescribechangesethooks } from './modules/actionDescribechangesethooks'
import { actionDescribeorganizationsaccess } from './modules/actionDescribeorganizationsaccess'
import { actionDescribepublisher } from './modules/actionDescribepublisher'
import { actionDescribestackdriftdetectionstatus } from './modules/actionDescribestackdriftdetectionstatus'
import { actionDescribestackevents } from './modules/actionDescribestackevents'
import { actionDescribestackinstance } from './modules/actionDescribestackinstance'
import { actionDescribestackresource } from './modules/actionDescribestackresource'
import { actionDescribestackresourcedrifts } from './modules/actionDescribestackresourcedrifts'
import { actionDescribestackresources } from './modules/actionDescribestackresources'
import { actionDescribestackset } from './modules/actionDescribestackset'
import { actionDescribestacksetoperation } from './modules/actionDescribestacksetoperation'
import { actionDescribestacks } from './modules/actionDescribestacks'
import { actionDescribetype } from './modules/actionDescribetype'
import { actionDescribetyperegistration } from './modules/actionDescribetyperegistration'
import { actionDetectstackdrift } from './modules/actionDetectstackdrift'
import { actionDetectstackresourcedrift } from './modules/actionDetectstackresourcedrift'
import { actionDetectstacksetdrift } from './modules/actionDetectstacksetdrift'
import { actionEstimatetemplatecost } from './modules/actionEstimatetemplatecost'
import { actionExecutechangeset } from './modules/actionExecutechangeset'
import { actionGetstackpolicy } from './modules/actionGetstackpolicy'
import { actionGettemplate } from './modules/actionGettemplate'
import { actionGettemplatesummary } from './modules/actionGettemplatesummary'
import { actionImportstackstostackset } from './modules/actionImportstackstostackset'
import { actionListchangesets } from './modules/actionListchangesets'
import { actionListexports } from './modules/actionListexports'
import { actionListimports } from './modules/actionListimports'
import { actionListstackinstanceresourcedrifts } from './modules/actionListstackinstanceresourcedrifts'
import { actionListstackinstances } from './modules/actionListstackinstances'
import { actionListstackresources } from './modules/actionListstackresources'
import { actionListstacksetoperationresults } from './modules/actionListstacksetoperationresults'
import { actionListstacksetoperations } from './modules/actionListstacksetoperations'
import { actionListstacksets } from './modules/actionListstacksets'
import { actionListstacks } from './modules/actionListstacks'
import { actionListtyperegistrations } from './modules/actionListtyperegistrations'
import { actionListtypeversions } from './modules/actionListtypeversions'
import { actionListtypes } from './modules/actionListtypes'
import { actionPublishtype } from './modules/actionPublishtype'
import { actionRecordhandlerprogress } from './modules/actionRecordhandlerprogress'
import { actionRegisterpublisher } from './modules/actionRegisterpublisher'
import { actionRegistertype } from './modules/actionRegistertype'
import { actionRollbackstack } from './modules/actionRollbackstack'
import { actionSetstackpolicy } from './modules/actionSetstackpolicy'
import { actionSettypeconfiguration } from './modules/actionSettypeconfiguration'
import { actionSettypedefaultversion } from './modules/actionSettypedefaultversion'
import { actionSignalresource } from './modules/actionSignalresource'
import { actionStopstacksetoperation } from './modules/actionStopstacksetoperation'
import { actionTesttype } from './modules/actionTesttype'
import { actionUpdatestack } from './modules/actionUpdatestack'
import { actionUpdatestackinstances } from './modules/actionUpdatestackinstances'
import { actionUpdatestackset } from './modules/actionUpdatestackset'
import { actionUpdateterminationprotection } from './modules/actionUpdateterminationprotection'
import { actionValidatetemplate } from './modules/actionValidatetemplate'

export const app = new Elysia()
  .use(actionActivateorganizationsaccess)
  .use(actionActivatetype)
  .use(actionBatchdescribetypeconfigurations)
  .use(actionCancelupdatestack)
  .use(actionContinueupdaterollback)
  .use(actionCreatechangeset)
  .use(actionCreatestack)
  .use(actionCreatestackinstances)
  .use(actionCreatestackset)
  .use(actionDeactivateorganizationsaccess)
  .use(actionDeactivatetype)
  .use(actionDeletechangeset)
  .use(actionDeletestack)
  .use(actionDeletestackinstances)
  .use(actionDeletestackset)
  .use(actionDeregistertype)
  .use(actionDescribeaccountlimits)
  .use(actionDescribechangeset)
  .use(actionDescribechangesethooks)
  .use(actionDescribeorganizationsaccess)
  .use(actionDescribepublisher)
  .use(actionDescribestackdriftdetectionstatus)
  .use(actionDescribestackevents)
  .use(actionDescribestackinstance)
  .use(actionDescribestackresource)
  .use(actionDescribestackresourcedrifts)
  .use(actionDescribestackresources)
  .use(actionDescribestackset)
  .use(actionDescribestacksetoperation)
  .use(actionDescribestacks)
  .use(actionDescribetype)
  .use(actionDescribetyperegistration)
  .use(actionDetectstackdrift)
  .use(actionDetectstackresourcedrift)
  .use(actionDetectstacksetdrift)
  .use(actionEstimatetemplatecost)
  .use(actionExecutechangeset)
  .use(actionGetstackpolicy)
  .use(actionGettemplate)
  .use(actionGettemplatesummary)
  .use(actionImportstackstostackset)
  .use(actionListchangesets)
  .use(actionListexports)
  .use(actionListimports)
  .use(actionListstackinstanceresourcedrifts)
  .use(actionListstackinstances)
  .use(actionListstackresources)
  .use(actionListstacksetoperationresults)
  .use(actionListstacksetoperations)
  .use(actionListstacksets)
  .use(actionListstacks)
  .use(actionListtyperegistrations)
  .use(actionListtypeversions)
  .use(actionListtypes)
  .use(actionPublishtype)
  .use(actionRecordhandlerprogress)
  .use(actionRegisterpublisher)
  .use(actionRegistertype)
  .use(actionRollbackstack)
  .use(actionSetstackpolicy)
  .use(actionSettypeconfiguration)
  .use(actionSettypedefaultversion)
  .use(actionSignalresource)
  .use(actionStopstacksetoperation)
  .use(actionTesttype)
  .use(actionUpdatestack)
  .use(actionUpdatestackinstances)
  .use(actionUpdatestackset)
  .use(actionUpdateterminationprotection)
  .use(actionValidatetemplate)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
