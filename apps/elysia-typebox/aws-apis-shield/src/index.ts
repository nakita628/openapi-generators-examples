import { Elysia } from 'elysia'
import { xAmzTargetAwsshield20160616Associatedrtlogbucket } from './modules/xAmzTargetAwsshield20160616Associatedrtlogbucket'
import { xAmzTargetAwsshield20160616Associatedrtrole } from './modules/xAmzTargetAwsshield20160616Associatedrtrole'
import { xAmzTargetAwsshield20160616Associatehealthcheck } from './modules/xAmzTargetAwsshield20160616Associatehealthcheck'
import { xAmzTargetAwsshield20160616Associateproactiveengagementdetails } from './modules/xAmzTargetAwsshield20160616Associateproactiveengagementdetails'
import { xAmzTargetAwsshield20160616Createprotection } from './modules/xAmzTargetAwsshield20160616Createprotection'
import { xAmzTargetAwsshield20160616Createprotectiongroup } from './modules/xAmzTargetAwsshield20160616Createprotectiongroup'
import { xAmzTargetAwsshield20160616Createsubscription } from './modules/xAmzTargetAwsshield20160616Createsubscription'
import { xAmzTargetAwsshield20160616Deleteprotection } from './modules/xAmzTargetAwsshield20160616Deleteprotection'
import { xAmzTargetAwsshield20160616Deleteprotectiongroup } from './modules/xAmzTargetAwsshield20160616Deleteprotectiongroup'
import { xAmzTargetAwsshield20160616Deletesubscription } from './modules/xAmzTargetAwsshield20160616Deletesubscription'
import { xAmzTargetAwsshield20160616Describeattack } from './modules/xAmzTargetAwsshield20160616Describeattack'
import { xAmzTargetAwsshield20160616Describeattackstatistics } from './modules/xAmzTargetAwsshield20160616Describeattackstatistics'
import { xAmzTargetAwsshield20160616Describedrtaccess } from './modules/xAmzTargetAwsshield20160616Describedrtaccess'
import { xAmzTargetAwsshield20160616Describeemergencycontactsettings } from './modules/xAmzTargetAwsshield20160616Describeemergencycontactsettings'
import { xAmzTargetAwsshield20160616Describeprotection } from './modules/xAmzTargetAwsshield20160616Describeprotection'
import { xAmzTargetAwsshield20160616Describeprotectiongroup } from './modules/xAmzTargetAwsshield20160616Describeprotectiongroup'
import { xAmzTargetAwsshield20160616Describesubscription } from './modules/xAmzTargetAwsshield20160616Describesubscription'
import { xAmzTargetAwsshield20160616Disableapplicationlayerautomaticresponse } from './modules/xAmzTargetAwsshield20160616Disableapplicationlayerautomaticresponse'
import { xAmzTargetAwsshield20160616Disableproactiveengagement } from './modules/xAmzTargetAwsshield20160616Disableproactiveengagement'
import { xAmzTargetAwsshield20160616Disassociatedrtlogbucket } from './modules/xAmzTargetAwsshield20160616Disassociatedrtlogbucket'
import { xAmzTargetAwsshield20160616Disassociatedrtrole } from './modules/xAmzTargetAwsshield20160616Disassociatedrtrole'
import { xAmzTargetAwsshield20160616Disassociatehealthcheck } from './modules/xAmzTargetAwsshield20160616Disassociatehealthcheck'
import { xAmzTargetAwsshield20160616Enableapplicationlayerautomaticresponse } from './modules/xAmzTargetAwsshield20160616Enableapplicationlayerautomaticresponse'
import { xAmzTargetAwsshield20160616Enableproactiveengagement } from './modules/xAmzTargetAwsshield20160616Enableproactiveengagement'
import { xAmzTargetAwsshield20160616Getsubscriptionstate } from './modules/xAmzTargetAwsshield20160616Getsubscriptionstate'
import { xAmzTargetAwsshield20160616Listattacks } from './modules/xAmzTargetAwsshield20160616Listattacks'
import { xAmzTargetAwsshield20160616Listprotectiongroups } from './modules/xAmzTargetAwsshield20160616Listprotectiongroups'
import { xAmzTargetAwsshield20160616Listprotections } from './modules/xAmzTargetAwsshield20160616Listprotections'
import { xAmzTargetAwsshield20160616Listresourcesinprotectiongroup } from './modules/xAmzTargetAwsshield20160616Listresourcesinprotectiongroup'
import { xAmzTargetAwsshield20160616Listtagsforresource } from './modules/xAmzTargetAwsshield20160616Listtagsforresource'
import { xAmzTargetAwsshield20160616Tagresource } from './modules/xAmzTargetAwsshield20160616Tagresource'
import { xAmzTargetAwsshield20160616Untagresource } from './modules/xAmzTargetAwsshield20160616Untagresource'
import { xAmzTargetAwsshield20160616Updateapplicationlayerautomaticresponse } from './modules/xAmzTargetAwsshield20160616Updateapplicationlayerautomaticresponse'
import { xAmzTargetAwsshield20160616Updateemergencycontactsettings } from './modules/xAmzTargetAwsshield20160616Updateemergencycontactsettings'
import { xAmzTargetAwsshield20160616Updateprotectiongroup } from './modules/xAmzTargetAwsshield20160616Updateprotectiongroup'
import { xAmzTargetAwsshield20160616Updatesubscription } from './modules/xAmzTargetAwsshield20160616Updatesubscription'

export const app = new Elysia()
  .use(xAmzTargetAwsshield20160616Associatedrtlogbucket)
  .use(xAmzTargetAwsshield20160616Associatedrtrole)
  .use(xAmzTargetAwsshield20160616Associatehealthcheck)
  .use(xAmzTargetAwsshield20160616Associateproactiveengagementdetails)
  .use(xAmzTargetAwsshield20160616Createprotection)
  .use(xAmzTargetAwsshield20160616Createprotectiongroup)
  .use(xAmzTargetAwsshield20160616Createsubscription)
  .use(xAmzTargetAwsshield20160616Deleteprotection)
  .use(xAmzTargetAwsshield20160616Deleteprotectiongroup)
  .use(xAmzTargetAwsshield20160616Deletesubscription)
  .use(xAmzTargetAwsshield20160616Describeattack)
  .use(xAmzTargetAwsshield20160616Describeattackstatistics)
  .use(xAmzTargetAwsshield20160616Describedrtaccess)
  .use(xAmzTargetAwsshield20160616Describeemergencycontactsettings)
  .use(xAmzTargetAwsshield20160616Describeprotection)
  .use(xAmzTargetAwsshield20160616Describeprotectiongroup)
  .use(xAmzTargetAwsshield20160616Describesubscription)
  .use(xAmzTargetAwsshield20160616Disableapplicationlayerautomaticresponse)
  .use(xAmzTargetAwsshield20160616Disableproactiveengagement)
  .use(xAmzTargetAwsshield20160616Disassociatedrtlogbucket)
  .use(xAmzTargetAwsshield20160616Disassociatedrtrole)
  .use(xAmzTargetAwsshield20160616Disassociatehealthcheck)
  .use(xAmzTargetAwsshield20160616Enableapplicationlayerautomaticresponse)
  .use(xAmzTargetAwsshield20160616Enableproactiveengagement)
  .use(xAmzTargetAwsshield20160616Getsubscriptionstate)
  .use(xAmzTargetAwsshield20160616Listattacks)
  .use(xAmzTargetAwsshield20160616Listprotectiongroups)
  .use(xAmzTargetAwsshield20160616Listprotections)
  .use(xAmzTargetAwsshield20160616Listresourcesinprotectiongroup)
  .use(xAmzTargetAwsshield20160616Listtagsforresource)
  .use(xAmzTargetAwsshield20160616Tagresource)
  .use(xAmzTargetAwsshield20160616Untagresource)
  .use(xAmzTargetAwsshield20160616Updateapplicationlayerautomaticresponse)
  .use(xAmzTargetAwsshield20160616Updateemergencycontactsettings)
  .use(xAmzTargetAwsshield20160616Updateprotectiongroup)
  .use(xAmzTargetAwsshield20160616Updatesubscription)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
