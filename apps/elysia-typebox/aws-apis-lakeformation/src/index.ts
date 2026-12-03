import { Elysia } from 'elysia'
import { addlftagstoresource } from './modules/addlftagstoresource'
import { assumedecoratedrolewithsaml } from './modules/assumedecoratedrolewithsaml'
import { batchgrantpermissions } from './modules/batchgrantpermissions'
import { batchrevokepermissions } from './modules/batchrevokepermissions'
import { canceltransaction } from './modules/canceltransaction'
import { committransaction } from './modules/committransaction'
import { createdatacellsfilter } from './modules/createdatacellsfilter'
import { createlftag } from './modules/createlftag'
import { deletedatacellsfilter } from './modules/deletedatacellsfilter'
import { deletelftag } from './modules/deletelftag'
import { deleteobjectsoncancel } from './modules/deleteobjectsoncancel'
import { deregisterresource } from './modules/deregisterresource'
import { describeresource } from './modules/describeresource'
import { describetransaction } from './modules/describetransaction'
import { extendtransaction } from './modules/extendtransaction'
import { getdatacellsfilter } from './modules/getdatacellsfilter'
import { getdatalakesettings } from './modules/getdatalakesettings'
import { geteffectivepermissionsforpath } from './modules/geteffectivepermissionsforpath'
import { getlftag } from './modules/getlftag'
import { getquerystate } from './modules/getquerystate'
import { getquerystatistics } from './modules/getquerystatistics'
import { getresourcelftags } from './modules/getresourcelftags'
import { gettableobjects } from './modules/gettableobjects'
import { gettemporarygluepartitioncredentials } from './modules/gettemporarygluepartitioncredentials'
import { gettemporarygluetablecredentials } from './modules/gettemporarygluetablecredentials'
import { getworkunitresults } from './modules/getworkunitresults'
import { getworkunits } from './modules/getworkunits'
import { grantpermissions } from './modules/grantpermissions'
import { listdatacellsfilter } from './modules/listdatacellsfilter'
import { listlftags } from './modules/listlftags'
import { listpermissions } from './modules/listpermissions'
import { listresources } from './modules/listresources'
import { listtablestorageoptimizers } from './modules/listtablestorageoptimizers'
import { listtransactions } from './modules/listtransactions'
import { putdatalakesettings } from './modules/putdatalakesettings'
import { registerresource } from './modules/registerresource'
import { removelftagsfromresource } from './modules/removelftagsfromresource'
import { revokepermissions } from './modules/revokepermissions'
import { searchdatabasesbylftags } from './modules/searchdatabasesbylftags'
import { searchtablesbylftags } from './modules/searchtablesbylftags'
import { startqueryplanning } from './modules/startqueryplanning'
import { starttransaction } from './modules/starttransaction'
import { updatedatacellsfilter } from './modules/updatedatacellsfilter'
import { updatelftag } from './modules/updatelftag'
import { updateresource } from './modules/updateresource'
import { updatetableobjects } from './modules/updatetableobjects'
import { updatetablestorageoptimizer } from './modules/updatetablestorageoptimizer'

export const app = new Elysia()
  .use(addlftagstoresource)
  .use(assumedecoratedrolewithsaml)
  .use(batchgrantpermissions)
  .use(batchrevokepermissions)
  .use(canceltransaction)
  .use(committransaction)
  .use(createdatacellsfilter)
  .use(createlftag)
  .use(deletedatacellsfilter)
  .use(deletelftag)
  .use(deleteobjectsoncancel)
  .use(deregisterresource)
  .use(describeresource)
  .use(describetransaction)
  .use(extendtransaction)
  .use(getdatacellsfilter)
  .use(getdatalakesettings)
  .use(geteffectivepermissionsforpath)
  .use(getlftag)
  .use(getquerystate)
  .use(getquerystatistics)
  .use(getresourcelftags)
  .use(gettableobjects)
  .use(gettemporarygluepartitioncredentials)
  .use(gettemporarygluetablecredentials)
  .use(getworkunitresults)
  .use(getworkunits)
  .use(grantpermissions)
  .use(listdatacellsfilter)
  .use(listlftags)
  .use(listpermissions)
  .use(listresources)
  .use(listtablestorageoptimizers)
  .use(listtransactions)
  .use(putdatalakesettings)
  .use(registerresource)
  .use(removelftagsfromresource)
  .use(revokepermissions)
  .use(searchdatabasesbylftags)
  .use(searchtablesbylftags)
  .use(startqueryplanning)
  .use(starttransaction)
  .use(updatedatacellsfilter)
  .use(updatelftag)
  .use(updateresource)
  .use(updatetableobjects)
  .use(updatetablestorageoptimizer)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
