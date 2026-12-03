import { Elysia } from 'elysia'
import { xAmzTargetDynamodb20120810Batchexecutestatement } from './modules/xAmzTargetDynamodb20120810Batchexecutestatement'
import { xAmzTargetDynamodb20120810Batchgetitem } from './modules/xAmzTargetDynamodb20120810Batchgetitem'
import { xAmzTargetDynamodb20120810Batchwriteitem } from './modules/xAmzTargetDynamodb20120810Batchwriteitem'
import { xAmzTargetDynamodb20120810Createbackup } from './modules/xAmzTargetDynamodb20120810Createbackup'
import { xAmzTargetDynamodb20120810Createglobaltable } from './modules/xAmzTargetDynamodb20120810Createglobaltable'
import { xAmzTargetDynamodb20120810Createtable } from './modules/xAmzTargetDynamodb20120810Createtable'
import { xAmzTargetDynamodb20120810Deletebackup } from './modules/xAmzTargetDynamodb20120810Deletebackup'
import { xAmzTargetDynamodb20120810Deleteitem } from './modules/xAmzTargetDynamodb20120810Deleteitem'
import { xAmzTargetDynamodb20120810Deletetable } from './modules/xAmzTargetDynamodb20120810Deletetable'
import { xAmzTargetDynamodb20120810Describebackup } from './modules/xAmzTargetDynamodb20120810Describebackup'
import { xAmzTargetDynamodb20120810Describecontinuousbackups } from './modules/xAmzTargetDynamodb20120810Describecontinuousbackups'
import { xAmzTargetDynamodb20120810Describecontributorinsights } from './modules/xAmzTargetDynamodb20120810Describecontributorinsights'
import { xAmzTargetDynamodb20120810Describeendpoints } from './modules/xAmzTargetDynamodb20120810Describeendpoints'
import { xAmzTargetDynamodb20120810Describeexport } from './modules/xAmzTargetDynamodb20120810Describeexport'
import { xAmzTargetDynamodb20120810Describeglobaltable } from './modules/xAmzTargetDynamodb20120810Describeglobaltable'
import { xAmzTargetDynamodb20120810Describeglobaltablesettings } from './modules/xAmzTargetDynamodb20120810Describeglobaltablesettings'
import { xAmzTargetDynamodb20120810Describeimport } from './modules/xAmzTargetDynamodb20120810Describeimport'
import { xAmzTargetDynamodb20120810Describekinesisstreamingdestination } from './modules/xAmzTargetDynamodb20120810Describekinesisstreamingdestination'
import { xAmzTargetDynamodb20120810Describelimits } from './modules/xAmzTargetDynamodb20120810Describelimits'
import { xAmzTargetDynamodb20120810Describetable } from './modules/xAmzTargetDynamodb20120810Describetable'
import { xAmzTargetDynamodb20120810Describetablereplicaautoscaling } from './modules/xAmzTargetDynamodb20120810Describetablereplicaautoscaling'
import { xAmzTargetDynamodb20120810Describetimetolive } from './modules/xAmzTargetDynamodb20120810Describetimetolive'
import { xAmzTargetDynamodb20120810Disablekinesisstreamingdestination } from './modules/xAmzTargetDynamodb20120810Disablekinesisstreamingdestination'
import { xAmzTargetDynamodb20120810Enablekinesisstreamingdestination } from './modules/xAmzTargetDynamodb20120810Enablekinesisstreamingdestination'
import { xAmzTargetDynamodb20120810Executestatement } from './modules/xAmzTargetDynamodb20120810Executestatement'
import { xAmzTargetDynamodb20120810Executetransaction } from './modules/xAmzTargetDynamodb20120810Executetransaction'
import { xAmzTargetDynamodb20120810Exporttabletopointintime } from './modules/xAmzTargetDynamodb20120810Exporttabletopointintime'
import { xAmzTargetDynamodb20120810Getitem } from './modules/xAmzTargetDynamodb20120810Getitem'
import { xAmzTargetDynamodb20120810Importtable } from './modules/xAmzTargetDynamodb20120810Importtable'
import { xAmzTargetDynamodb20120810Listbackups } from './modules/xAmzTargetDynamodb20120810Listbackups'
import { xAmzTargetDynamodb20120810Listcontributorinsights } from './modules/xAmzTargetDynamodb20120810Listcontributorinsights'
import { xAmzTargetDynamodb20120810Listexports } from './modules/xAmzTargetDynamodb20120810Listexports'
import { xAmzTargetDynamodb20120810Listglobaltables } from './modules/xAmzTargetDynamodb20120810Listglobaltables'
import { xAmzTargetDynamodb20120810Listimports } from './modules/xAmzTargetDynamodb20120810Listimports'
import { xAmzTargetDynamodb20120810Listtables } from './modules/xAmzTargetDynamodb20120810Listtables'
import { xAmzTargetDynamodb20120810Listtagsofresource } from './modules/xAmzTargetDynamodb20120810Listtagsofresource'
import { xAmzTargetDynamodb20120810Putitem } from './modules/xAmzTargetDynamodb20120810Putitem'
import { xAmzTargetDynamodb20120810Query } from './modules/xAmzTargetDynamodb20120810Query'
import { xAmzTargetDynamodb20120810Restoretablefrombackup } from './modules/xAmzTargetDynamodb20120810Restoretablefrombackup'
import { xAmzTargetDynamodb20120810Restoretabletopointintime } from './modules/xAmzTargetDynamodb20120810Restoretabletopointintime'
import { xAmzTargetDynamodb20120810Scan } from './modules/xAmzTargetDynamodb20120810Scan'
import { xAmzTargetDynamodb20120810Tagresource } from './modules/xAmzTargetDynamodb20120810Tagresource'
import { xAmzTargetDynamodb20120810Transactgetitems } from './modules/xAmzTargetDynamodb20120810Transactgetitems'
import { xAmzTargetDynamodb20120810Transactwriteitems } from './modules/xAmzTargetDynamodb20120810Transactwriteitems'
import { xAmzTargetDynamodb20120810Untagresource } from './modules/xAmzTargetDynamodb20120810Untagresource'
import { xAmzTargetDynamodb20120810Updatecontinuousbackups } from './modules/xAmzTargetDynamodb20120810Updatecontinuousbackups'
import { xAmzTargetDynamodb20120810Updatecontributorinsights } from './modules/xAmzTargetDynamodb20120810Updatecontributorinsights'
import { xAmzTargetDynamodb20120810Updateglobaltable } from './modules/xAmzTargetDynamodb20120810Updateglobaltable'
import { xAmzTargetDynamodb20120810Updateglobaltablesettings } from './modules/xAmzTargetDynamodb20120810Updateglobaltablesettings'
import { xAmzTargetDynamodb20120810Updateitem } from './modules/xAmzTargetDynamodb20120810Updateitem'
import { xAmzTargetDynamodb20120810Updatetable } from './modules/xAmzTargetDynamodb20120810Updatetable'
import { xAmzTargetDynamodb20120810Updatetablereplicaautoscaling } from './modules/xAmzTargetDynamodb20120810Updatetablereplicaautoscaling'
import { xAmzTargetDynamodb20120810Updatetimetolive } from './modules/xAmzTargetDynamodb20120810Updatetimetolive'

export const app = new Elysia()
  .use(xAmzTargetDynamodb20120810Batchexecutestatement)
  .use(xAmzTargetDynamodb20120810Batchgetitem)
  .use(xAmzTargetDynamodb20120810Batchwriteitem)
  .use(xAmzTargetDynamodb20120810Createbackup)
  .use(xAmzTargetDynamodb20120810Createglobaltable)
  .use(xAmzTargetDynamodb20120810Createtable)
  .use(xAmzTargetDynamodb20120810Deletebackup)
  .use(xAmzTargetDynamodb20120810Deleteitem)
  .use(xAmzTargetDynamodb20120810Deletetable)
  .use(xAmzTargetDynamodb20120810Describebackup)
  .use(xAmzTargetDynamodb20120810Describecontinuousbackups)
  .use(xAmzTargetDynamodb20120810Describecontributorinsights)
  .use(xAmzTargetDynamodb20120810Describeendpoints)
  .use(xAmzTargetDynamodb20120810Describeexport)
  .use(xAmzTargetDynamodb20120810Describeglobaltable)
  .use(xAmzTargetDynamodb20120810Describeglobaltablesettings)
  .use(xAmzTargetDynamodb20120810Describeimport)
  .use(xAmzTargetDynamodb20120810Describekinesisstreamingdestination)
  .use(xAmzTargetDynamodb20120810Describelimits)
  .use(xAmzTargetDynamodb20120810Describetable)
  .use(xAmzTargetDynamodb20120810Describetablereplicaautoscaling)
  .use(xAmzTargetDynamodb20120810Describetimetolive)
  .use(xAmzTargetDynamodb20120810Disablekinesisstreamingdestination)
  .use(xAmzTargetDynamodb20120810Enablekinesisstreamingdestination)
  .use(xAmzTargetDynamodb20120810Executestatement)
  .use(xAmzTargetDynamodb20120810Executetransaction)
  .use(xAmzTargetDynamodb20120810Exporttabletopointintime)
  .use(xAmzTargetDynamodb20120810Getitem)
  .use(xAmzTargetDynamodb20120810Importtable)
  .use(xAmzTargetDynamodb20120810Listbackups)
  .use(xAmzTargetDynamodb20120810Listcontributorinsights)
  .use(xAmzTargetDynamodb20120810Listexports)
  .use(xAmzTargetDynamodb20120810Listglobaltables)
  .use(xAmzTargetDynamodb20120810Listimports)
  .use(xAmzTargetDynamodb20120810Listtables)
  .use(xAmzTargetDynamodb20120810Listtagsofresource)
  .use(xAmzTargetDynamodb20120810Putitem)
  .use(xAmzTargetDynamodb20120810Query)
  .use(xAmzTargetDynamodb20120810Restoretablefrombackup)
  .use(xAmzTargetDynamodb20120810Restoretabletopointintime)
  .use(xAmzTargetDynamodb20120810Scan)
  .use(xAmzTargetDynamodb20120810Tagresource)
  .use(xAmzTargetDynamodb20120810Transactgetitems)
  .use(xAmzTargetDynamodb20120810Transactwriteitems)
  .use(xAmzTargetDynamodb20120810Untagresource)
  .use(xAmzTargetDynamodb20120810Updatecontinuousbackups)
  .use(xAmzTargetDynamodb20120810Updatecontributorinsights)
  .use(xAmzTargetDynamodb20120810Updateglobaltable)
  .use(xAmzTargetDynamodb20120810Updateglobaltablesettings)
  .use(xAmzTargetDynamodb20120810Updateitem)
  .use(xAmzTargetDynamodb20120810Updatetable)
  .use(xAmzTargetDynamodb20120810Updatetablereplicaautoscaling)
  .use(xAmzTargetDynamodb20120810Updatetimetolive)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
