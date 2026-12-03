import { Elysia } from 'elysia'
import { xAmzTargetAwswaf20190729Associatewebacl } from './modules/xAmzTargetAwswaf20190729Associatewebacl'
import { xAmzTargetAwswaf20190729Checkcapacity } from './modules/xAmzTargetAwswaf20190729Checkcapacity'
import { xAmzTargetAwswaf20190729Createapikey } from './modules/xAmzTargetAwswaf20190729Createapikey'
import { xAmzTargetAwswaf20190729Createipset } from './modules/xAmzTargetAwswaf20190729Createipset'
import { xAmzTargetAwswaf20190729Createregexpatternset } from './modules/xAmzTargetAwswaf20190729Createregexpatternset'
import { xAmzTargetAwswaf20190729Createrulegroup } from './modules/xAmzTargetAwswaf20190729Createrulegroup'
import { xAmzTargetAwswaf20190729Createwebacl } from './modules/xAmzTargetAwswaf20190729Createwebacl'
import { xAmzTargetAwswaf20190729Deletefirewallmanagerrulegroups } from './modules/xAmzTargetAwswaf20190729Deletefirewallmanagerrulegroups'
import { xAmzTargetAwswaf20190729Deleteipset } from './modules/xAmzTargetAwswaf20190729Deleteipset'
import { xAmzTargetAwswaf20190729Deleteloggingconfiguration } from './modules/xAmzTargetAwswaf20190729Deleteloggingconfiguration'
import { xAmzTargetAwswaf20190729Deletepermissionpolicy } from './modules/xAmzTargetAwswaf20190729Deletepermissionpolicy'
import { xAmzTargetAwswaf20190729Deleteregexpatternset } from './modules/xAmzTargetAwswaf20190729Deleteregexpatternset'
import { xAmzTargetAwswaf20190729Deleterulegroup } from './modules/xAmzTargetAwswaf20190729Deleterulegroup'
import { xAmzTargetAwswaf20190729Deletewebacl } from './modules/xAmzTargetAwswaf20190729Deletewebacl'
import { xAmzTargetAwswaf20190729Describemanagedrulegroup } from './modules/xAmzTargetAwswaf20190729Describemanagedrulegroup'
import { xAmzTargetAwswaf20190729Disassociatewebacl } from './modules/xAmzTargetAwswaf20190729Disassociatewebacl'
import { xAmzTargetAwswaf20190729Generatemobilesdkreleaseurl } from './modules/xAmzTargetAwswaf20190729Generatemobilesdkreleaseurl'
import { xAmzTargetAwswaf20190729Getdecryptedapikey } from './modules/xAmzTargetAwswaf20190729Getdecryptedapikey'
import { xAmzTargetAwswaf20190729Getipset } from './modules/xAmzTargetAwswaf20190729Getipset'
import { xAmzTargetAwswaf20190729Getloggingconfiguration } from './modules/xAmzTargetAwswaf20190729Getloggingconfiguration'
import { xAmzTargetAwswaf20190729Getmanagedruleset } from './modules/xAmzTargetAwswaf20190729Getmanagedruleset'
import { xAmzTargetAwswaf20190729Getmobilesdkrelease } from './modules/xAmzTargetAwswaf20190729Getmobilesdkrelease'
import { xAmzTargetAwswaf20190729Getpermissionpolicy } from './modules/xAmzTargetAwswaf20190729Getpermissionpolicy'
import { xAmzTargetAwswaf20190729Getratebasedstatementmanagedkeys } from './modules/xAmzTargetAwswaf20190729Getratebasedstatementmanagedkeys'
import { xAmzTargetAwswaf20190729Getregexpatternset } from './modules/xAmzTargetAwswaf20190729Getregexpatternset'
import { xAmzTargetAwswaf20190729Getrulegroup } from './modules/xAmzTargetAwswaf20190729Getrulegroup'
import { xAmzTargetAwswaf20190729Getsampledrequests } from './modules/xAmzTargetAwswaf20190729Getsampledrequests'
import { xAmzTargetAwswaf20190729Getwebacl } from './modules/xAmzTargetAwswaf20190729Getwebacl'
import { xAmzTargetAwswaf20190729Getwebaclforresource } from './modules/xAmzTargetAwswaf20190729Getwebaclforresource'
import { xAmzTargetAwswaf20190729Listapikeys } from './modules/xAmzTargetAwswaf20190729Listapikeys'
import { xAmzTargetAwswaf20190729Listavailablemanagedrulegroupversions } from './modules/xAmzTargetAwswaf20190729Listavailablemanagedrulegroupversions'
import { xAmzTargetAwswaf20190729Listavailablemanagedrulegroups } from './modules/xAmzTargetAwswaf20190729Listavailablemanagedrulegroups'
import { xAmzTargetAwswaf20190729Listipsets } from './modules/xAmzTargetAwswaf20190729Listipsets'
import { xAmzTargetAwswaf20190729Listloggingconfigurations } from './modules/xAmzTargetAwswaf20190729Listloggingconfigurations'
import { xAmzTargetAwswaf20190729Listmanagedrulesets } from './modules/xAmzTargetAwswaf20190729Listmanagedrulesets'
import { xAmzTargetAwswaf20190729Listmobilesdkreleases } from './modules/xAmzTargetAwswaf20190729Listmobilesdkreleases'
import { xAmzTargetAwswaf20190729Listregexpatternsets } from './modules/xAmzTargetAwswaf20190729Listregexpatternsets'
import { xAmzTargetAwswaf20190729Listresourcesforwebacl } from './modules/xAmzTargetAwswaf20190729Listresourcesforwebacl'
import { xAmzTargetAwswaf20190729Listrulegroups } from './modules/xAmzTargetAwswaf20190729Listrulegroups'
import { xAmzTargetAwswaf20190729Listtagsforresource } from './modules/xAmzTargetAwswaf20190729Listtagsforresource'
import { xAmzTargetAwswaf20190729Listwebacls } from './modules/xAmzTargetAwswaf20190729Listwebacls'
import { xAmzTargetAwswaf20190729Putloggingconfiguration } from './modules/xAmzTargetAwswaf20190729Putloggingconfiguration'
import { xAmzTargetAwswaf20190729Putmanagedrulesetversions } from './modules/xAmzTargetAwswaf20190729Putmanagedrulesetversions'
import { xAmzTargetAwswaf20190729Putpermissionpolicy } from './modules/xAmzTargetAwswaf20190729Putpermissionpolicy'
import { xAmzTargetAwswaf20190729Tagresource } from './modules/xAmzTargetAwswaf20190729Tagresource'
import { xAmzTargetAwswaf20190729Untagresource } from './modules/xAmzTargetAwswaf20190729Untagresource'
import { xAmzTargetAwswaf20190729Updateipset } from './modules/xAmzTargetAwswaf20190729Updateipset'
import { xAmzTargetAwswaf20190729Updatemanagedrulesetversionexpirydate } from './modules/xAmzTargetAwswaf20190729Updatemanagedrulesetversionexpirydate'
import { xAmzTargetAwswaf20190729Updateregexpatternset } from './modules/xAmzTargetAwswaf20190729Updateregexpatternset'
import { xAmzTargetAwswaf20190729Updaterulegroup } from './modules/xAmzTargetAwswaf20190729Updaterulegroup'
import { xAmzTargetAwswaf20190729Updatewebacl } from './modules/xAmzTargetAwswaf20190729Updatewebacl'

export const app = new Elysia()
  .use(xAmzTargetAwswaf20190729Associatewebacl)
  .use(xAmzTargetAwswaf20190729Checkcapacity)
  .use(xAmzTargetAwswaf20190729Createapikey)
  .use(xAmzTargetAwswaf20190729Createipset)
  .use(xAmzTargetAwswaf20190729Createregexpatternset)
  .use(xAmzTargetAwswaf20190729Createrulegroup)
  .use(xAmzTargetAwswaf20190729Createwebacl)
  .use(xAmzTargetAwswaf20190729Deletefirewallmanagerrulegroups)
  .use(xAmzTargetAwswaf20190729Deleteipset)
  .use(xAmzTargetAwswaf20190729Deleteloggingconfiguration)
  .use(xAmzTargetAwswaf20190729Deletepermissionpolicy)
  .use(xAmzTargetAwswaf20190729Deleteregexpatternset)
  .use(xAmzTargetAwswaf20190729Deleterulegroup)
  .use(xAmzTargetAwswaf20190729Deletewebacl)
  .use(xAmzTargetAwswaf20190729Describemanagedrulegroup)
  .use(xAmzTargetAwswaf20190729Disassociatewebacl)
  .use(xAmzTargetAwswaf20190729Generatemobilesdkreleaseurl)
  .use(xAmzTargetAwswaf20190729Getdecryptedapikey)
  .use(xAmzTargetAwswaf20190729Getipset)
  .use(xAmzTargetAwswaf20190729Getloggingconfiguration)
  .use(xAmzTargetAwswaf20190729Getmanagedruleset)
  .use(xAmzTargetAwswaf20190729Getmobilesdkrelease)
  .use(xAmzTargetAwswaf20190729Getpermissionpolicy)
  .use(xAmzTargetAwswaf20190729Getratebasedstatementmanagedkeys)
  .use(xAmzTargetAwswaf20190729Getregexpatternset)
  .use(xAmzTargetAwswaf20190729Getrulegroup)
  .use(xAmzTargetAwswaf20190729Getsampledrequests)
  .use(xAmzTargetAwswaf20190729Getwebacl)
  .use(xAmzTargetAwswaf20190729Getwebaclforresource)
  .use(xAmzTargetAwswaf20190729Listapikeys)
  .use(xAmzTargetAwswaf20190729Listavailablemanagedrulegroupversions)
  .use(xAmzTargetAwswaf20190729Listavailablemanagedrulegroups)
  .use(xAmzTargetAwswaf20190729Listipsets)
  .use(xAmzTargetAwswaf20190729Listloggingconfigurations)
  .use(xAmzTargetAwswaf20190729Listmanagedrulesets)
  .use(xAmzTargetAwswaf20190729Listmobilesdkreleases)
  .use(xAmzTargetAwswaf20190729Listregexpatternsets)
  .use(xAmzTargetAwswaf20190729Listresourcesforwebacl)
  .use(xAmzTargetAwswaf20190729Listrulegroups)
  .use(xAmzTargetAwswaf20190729Listtagsforresource)
  .use(xAmzTargetAwswaf20190729Listwebacls)
  .use(xAmzTargetAwswaf20190729Putloggingconfiguration)
  .use(xAmzTargetAwswaf20190729Putmanagedrulesetversions)
  .use(xAmzTargetAwswaf20190729Putpermissionpolicy)
  .use(xAmzTargetAwswaf20190729Tagresource)
  .use(xAmzTargetAwswaf20190729Untagresource)
  .use(xAmzTargetAwswaf20190729Updateipset)
  .use(xAmzTargetAwswaf20190729Updatemanagedrulesetversionexpirydate)
  .use(xAmzTargetAwswaf20190729Updateregexpatternset)
  .use(xAmzTargetAwswaf20190729Updaterulegroup)
  .use(xAmzTargetAwswaf20190729Updatewebacl)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
