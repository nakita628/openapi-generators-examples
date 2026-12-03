import { Elysia } from 'elysia'
import { xAmzTargetAwsfms20180101Associateadminaccount } from './modules/xAmzTargetAwsfms20180101Associateadminaccount'
import { xAmzTargetAwsfms20180101Associatethirdpartyfirewall } from './modules/xAmzTargetAwsfms20180101Associatethirdpartyfirewall'
import { xAmzTargetAwsfms20180101Batchassociateresource } from './modules/xAmzTargetAwsfms20180101Batchassociateresource'
import { xAmzTargetAwsfms20180101Batchdisassociateresource } from './modules/xAmzTargetAwsfms20180101Batchdisassociateresource'
import { xAmzTargetAwsfms20180101Deleteappslist } from './modules/xAmzTargetAwsfms20180101Deleteappslist'
import { xAmzTargetAwsfms20180101Deletenotificationchannel } from './modules/xAmzTargetAwsfms20180101Deletenotificationchannel'
import { xAmzTargetAwsfms20180101Deletepolicy } from './modules/xAmzTargetAwsfms20180101Deletepolicy'
import { xAmzTargetAwsfms20180101Deleteprotocolslist } from './modules/xAmzTargetAwsfms20180101Deleteprotocolslist'
import { xAmzTargetAwsfms20180101Deleteresourceset } from './modules/xAmzTargetAwsfms20180101Deleteresourceset'
import { xAmzTargetAwsfms20180101Disassociateadminaccount } from './modules/xAmzTargetAwsfms20180101Disassociateadminaccount'
import { xAmzTargetAwsfms20180101Disassociatethirdpartyfirewall } from './modules/xAmzTargetAwsfms20180101Disassociatethirdpartyfirewall'
import { xAmzTargetAwsfms20180101Getadminaccount } from './modules/xAmzTargetAwsfms20180101Getadminaccount'
import { xAmzTargetAwsfms20180101Getadminscope } from './modules/xAmzTargetAwsfms20180101Getadminscope'
import { xAmzTargetAwsfms20180101Getappslist } from './modules/xAmzTargetAwsfms20180101Getappslist'
import { xAmzTargetAwsfms20180101Getcompliancedetail } from './modules/xAmzTargetAwsfms20180101Getcompliancedetail'
import { xAmzTargetAwsfms20180101Getnotificationchannel } from './modules/xAmzTargetAwsfms20180101Getnotificationchannel'
import { xAmzTargetAwsfms20180101Getpolicy } from './modules/xAmzTargetAwsfms20180101Getpolicy'
import { xAmzTargetAwsfms20180101Getprotectionstatus } from './modules/xAmzTargetAwsfms20180101Getprotectionstatus'
import { xAmzTargetAwsfms20180101Getprotocolslist } from './modules/xAmzTargetAwsfms20180101Getprotocolslist'
import { xAmzTargetAwsfms20180101Getresourceset } from './modules/xAmzTargetAwsfms20180101Getresourceset'
import { xAmzTargetAwsfms20180101Getthirdpartyfirewallassociationstatus } from './modules/xAmzTargetAwsfms20180101Getthirdpartyfirewallassociationstatus'
import { xAmzTargetAwsfms20180101Getviolationdetails } from './modules/xAmzTargetAwsfms20180101Getviolationdetails'
import { xAmzTargetAwsfms20180101Listadminaccountsfororganization } from './modules/xAmzTargetAwsfms20180101Listadminaccountsfororganization'
import { xAmzTargetAwsfms20180101Listadminsmanagingaccount } from './modules/xAmzTargetAwsfms20180101Listadminsmanagingaccount'
import { xAmzTargetAwsfms20180101Listappslists } from './modules/xAmzTargetAwsfms20180101Listappslists'
import { xAmzTargetAwsfms20180101Listcompliancestatus } from './modules/xAmzTargetAwsfms20180101Listcompliancestatus'
import { xAmzTargetAwsfms20180101Listdiscoveredresources } from './modules/xAmzTargetAwsfms20180101Listdiscoveredresources'
import { xAmzTargetAwsfms20180101Listmemberaccounts } from './modules/xAmzTargetAwsfms20180101Listmemberaccounts'
import { xAmzTargetAwsfms20180101Listpolicies } from './modules/xAmzTargetAwsfms20180101Listpolicies'
import { xAmzTargetAwsfms20180101Listprotocolslists } from './modules/xAmzTargetAwsfms20180101Listprotocolslists'
import { xAmzTargetAwsfms20180101Listresourcesetresources } from './modules/xAmzTargetAwsfms20180101Listresourcesetresources'
import { xAmzTargetAwsfms20180101Listresourcesets } from './modules/xAmzTargetAwsfms20180101Listresourcesets'
import { xAmzTargetAwsfms20180101Listtagsforresource } from './modules/xAmzTargetAwsfms20180101Listtagsforresource'
import { xAmzTargetAwsfms20180101Listthirdpartyfirewallfirewallpolicies } from './modules/xAmzTargetAwsfms20180101Listthirdpartyfirewallfirewallpolicies'
import { xAmzTargetAwsfms20180101Putadminaccount } from './modules/xAmzTargetAwsfms20180101Putadminaccount'
import { xAmzTargetAwsfms20180101Putappslist } from './modules/xAmzTargetAwsfms20180101Putappslist'
import { xAmzTargetAwsfms20180101Putnotificationchannel } from './modules/xAmzTargetAwsfms20180101Putnotificationchannel'
import { xAmzTargetAwsfms20180101Putpolicy } from './modules/xAmzTargetAwsfms20180101Putpolicy'
import { xAmzTargetAwsfms20180101Putprotocolslist } from './modules/xAmzTargetAwsfms20180101Putprotocolslist'
import { xAmzTargetAwsfms20180101Putresourceset } from './modules/xAmzTargetAwsfms20180101Putresourceset'
import { xAmzTargetAwsfms20180101Tagresource } from './modules/xAmzTargetAwsfms20180101Tagresource'
import { xAmzTargetAwsfms20180101Untagresource } from './modules/xAmzTargetAwsfms20180101Untagresource'

export const app = new Elysia()
  .use(xAmzTargetAwsfms20180101Associateadminaccount)
  .use(xAmzTargetAwsfms20180101Associatethirdpartyfirewall)
  .use(xAmzTargetAwsfms20180101Batchassociateresource)
  .use(xAmzTargetAwsfms20180101Batchdisassociateresource)
  .use(xAmzTargetAwsfms20180101Deleteappslist)
  .use(xAmzTargetAwsfms20180101Deletenotificationchannel)
  .use(xAmzTargetAwsfms20180101Deletepolicy)
  .use(xAmzTargetAwsfms20180101Deleteprotocolslist)
  .use(xAmzTargetAwsfms20180101Deleteresourceset)
  .use(xAmzTargetAwsfms20180101Disassociateadminaccount)
  .use(xAmzTargetAwsfms20180101Disassociatethirdpartyfirewall)
  .use(xAmzTargetAwsfms20180101Getadminaccount)
  .use(xAmzTargetAwsfms20180101Getadminscope)
  .use(xAmzTargetAwsfms20180101Getappslist)
  .use(xAmzTargetAwsfms20180101Getcompliancedetail)
  .use(xAmzTargetAwsfms20180101Getnotificationchannel)
  .use(xAmzTargetAwsfms20180101Getpolicy)
  .use(xAmzTargetAwsfms20180101Getprotectionstatus)
  .use(xAmzTargetAwsfms20180101Getprotocolslist)
  .use(xAmzTargetAwsfms20180101Getresourceset)
  .use(xAmzTargetAwsfms20180101Getthirdpartyfirewallassociationstatus)
  .use(xAmzTargetAwsfms20180101Getviolationdetails)
  .use(xAmzTargetAwsfms20180101Listadminaccountsfororganization)
  .use(xAmzTargetAwsfms20180101Listadminsmanagingaccount)
  .use(xAmzTargetAwsfms20180101Listappslists)
  .use(xAmzTargetAwsfms20180101Listcompliancestatus)
  .use(xAmzTargetAwsfms20180101Listdiscoveredresources)
  .use(xAmzTargetAwsfms20180101Listmemberaccounts)
  .use(xAmzTargetAwsfms20180101Listpolicies)
  .use(xAmzTargetAwsfms20180101Listprotocolslists)
  .use(xAmzTargetAwsfms20180101Listresourcesetresources)
  .use(xAmzTargetAwsfms20180101Listresourcesets)
  .use(xAmzTargetAwsfms20180101Listtagsforresource)
  .use(xAmzTargetAwsfms20180101Listthirdpartyfirewallfirewallpolicies)
  .use(xAmzTargetAwsfms20180101Putadminaccount)
  .use(xAmzTargetAwsfms20180101Putappslist)
  .use(xAmzTargetAwsfms20180101Putnotificationchannel)
  .use(xAmzTargetAwsfms20180101Putpolicy)
  .use(xAmzTargetAwsfms20180101Putprotocolslist)
  .use(xAmzTargetAwsfms20180101Putresourceset)
  .use(xAmzTargetAwsfms20180101Tagresource)
  .use(xAmzTargetAwsfms20180101Untagresource)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
