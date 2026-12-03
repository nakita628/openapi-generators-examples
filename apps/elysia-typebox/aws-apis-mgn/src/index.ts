import { Elysia } from 'elysia'
import { archiveapplication } from './modules/archiveapplication'
import { archivewave } from './modules/archivewave'
import { associateapplications } from './modules/associateapplications'
import { associatesourceservers } from './modules/associatesourceservers'
import { changeserverlifecyclestate } from './modules/changeserverlifecyclestate'
import { createapplication } from './modules/createapplication'
import { createlaunchconfigurationtemplate } from './modules/createlaunchconfigurationtemplate'
import { createreplicationconfigurationtemplate } from './modules/createreplicationconfigurationtemplate'
import { createwave } from './modules/createwave'
import { deleteapplication } from './modules/deleteapplication'
import { deletejob } from './modules/deletejob'
import { deletelaunchconfigurationtemplate } from './modules/deletelaunchconfigurationtemplate'
import { deletereplicationconfigurationtemplate } from './modules/deletereplicationconfigurationtemplate'
import { deletesourceserver } from './modules/deletesourceserver'
import { deletevcenterclient } from './modules/deletevcenterclient'
import { deletewave } from './modules/deletewave'
import { describejoblogitems } from './modules/describejoblogitems'
import { describejobs } from './modules/describejobs'
import { describelaunchconfigurationtemplates } from './modules/describelaunchconfigurationtemplates'
import { describereplicationconfigurationtemplates } from './modules/describereplicationconfigurationtemplates'
import { describesourceservers } from './modules/describesourceservers'
import { describevcenterclients } from './modules/describevcenterclients'
import { disassociateapplications } from './modules/disassociateapplications'
import { disassociatesourceservers } from './modules/disassociatesourceservers'
import { disconnectfromservice } from './modules/disconnectfromservice'
import { finalizecutover } from './modules/finalizecutover'
import { getlaunchconfiguration } from './modules/getlaunchconfiguration'
import { getreplicationconfiguration } from './modules/getreplicationconfiguration'
import { initializeservice } from './modules/initializeservice'
import { listapplications } from './modules/listapplications'
import { listexporterrors } from './modules/listexporterrors'
import { listexports } from './modules/listexports'
import { listimporterrors } from './modules/listimporterrors'
import { listimports } from './modules/listimports'
import { listsourceserveractions } from './modules/listsourceserveractions'
import { tags } from './modules/tags'
import { listtemplateactions } from './modules/listtemplateactions'
import { listwaves } from './modules/listwaves'
import { markasarchived } from './modules/markasarchived'
import { putsourceserveraction } from './modules/putsourceserveraction'
import { puttemplateaction } from './modules/puttemplateaction'
import { removesourceserveraction } from './modules/removesourceserveraction'
import { removetemplateaction } from './modules/removetemplateaction'
import { retrydatareplication } from './modules/retrydatareplication'
import { startcutover } from './modules/startcutover'
import { startexport } from './modules/startexport'
import { startimport } from './modules/startimport'
import { startreplication } from './modules/startreplication'
import { starttest } from './modules/starttest'
import { terminatetargetinstances } from './modules/terminatetargetinstances'
import { unarchiveapplication } from './modules/unarchiveapplication'
import { unarchivewave } from './modules/unarchivewave'
import { updateapplication } from './modules/updateapplication'
import { updatelaunchconfiguration } from './modules/updatelaunchconfiguration'
import { updatelaunchconfigurationtemplate } from './modules/updatelaunchconfigurationtemplate'
import { updatereplicationconfiguration } from './modules/updatereplicationconfiguration'
import { updatereplicationconfigurationtemplate } from './modules/updatereplicationconfigurationtemplate'
import { updatesourceserverreplicationtype } from './modules/updatesourceserverreplicationtype'
import { updatewave } from './modules/updatewave'

export const app = new Elysia()
  .use(archiveapplication)
  .use(archivewave)
  .use(associateapplications)
  .use(associatesourceservers)
  .use(changeserverlifecyclestate)
  .use(createapplication)
  .use(createlaunchconfigurationtemplate)
  .use(createreplicationconfigurationtemplate)
  .use(createwave)
  .use(deleteapplication)
  .use(deletejob)
  .use(deletelaunchconfigurationtemplate)
  .use(deletereplicationconfigurationtemplate)
  .use(deletesourceserver)
  .use(deletevcenterclient)
  .use(deletewave)
  .use(describejoblogitems)
  .use(describejobs)
  .use(describelaunchconfigurationtemplates)
  .use(describereplicationconfigurationtemplates)
  .use(describesourceservers)
  .use(describevcenterclients)
  .use(disassociateapplications)
  .use(disassociatesourceservers)
  .use(disconnectfromservice)
  .use(finalizecutover)
  .use(getlaunchconfiguration)
  .use(getreplicationconfiguration)
  .use(initializeservice)
  .use(listapplications)
  .use(listexporterrors)
  .use(listexports)
  .use(listimporterrors)
  .use(listimports)
  .use(listsourceserveractions)
  .use(tags)
  .use(listtemplateactions)
  .use(listwaves)
  .use(markasarchived)
  .use(putsourceserveraction)
  .use(puttemplateaction)
  .use(removesourceserveraction)
  .use(removetemplateaction)
  .use(retrydatareplication)
  .use(startcutover)
  .use(startexport)
  .use(startimport)
  .use(startreplication)
  .use(starttest)
  .use(terminatetargetinstances)
  .use(unarchiveapplication)
  .use(unarchivewave)
  .use(updateapplication)
  .use(updatelaunchconfiguration)
  .use(updatelaunchconfigurationtemplate)
  .use(updatereplicationconfiguration)
  .use(updatereplicationconfigurationtemplate)
  .use(updatesourceserverreplicationtype)
  .use(updatewave)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
