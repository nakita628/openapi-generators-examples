import { Elysia } from 'elysia'
import { xAmzTargetTransferserviceCreateaccess } from './modules/xAmzTargetTransferserviceCreateaccess'
import { xAmzTargetTransferserviceCreateagreement } from './modules/xAmzTargetTransferserviceCreateagreement'
import { xAmzTargetTransferserviceCreateconnector } from './modules/xAmzTargetTransferserviceCreateconnector'
import { xAmzTargetTransferserviceCreateprofile } from './modules/xAmzTargetTransferserviceCreateprofile'
import { xAmzTargetTransferserviceCreateserver } from './modules/xAmzTargetTransferserviceCreateserver'
import { xAmzTargetTransferserviceCreateuser } from './modules/xAmzTargetTransferserviceCreateuser'
import { xAmzTargetTransferserviceCreateworkflow } from './modules/xAmzTargetTransferserviceCreateworkflow'
import { xAmzTargetTransferserviceDeleteaccess } from './modules/xAmzTargetTransferserviceDeleteaccess'
import { xAmzTargetTransferserviceDeleteagreement } from './modules/xAmzTargetTransferserviceDeleteagreement'
import { xAmzTargetTransferserviceDeletecertificate } from './modules/xAmzTargetTransferserviceDeletecertificate'
import { xAmzTargetTransferserviceDeleteconnector } from './modules/xAmzTargetTransferserviceDeleteconnector'
import { xAmzTargetTransferserviceDeletehostkey } from './modules/xAmzTargetTransferserviceDeletehostkey'
import { xAmzTargetTransferserviceDeleteprofile } from './modules/xAmzTargetTransferserviceDeleteprofile'
import { xAmzTargetTransferserviceDeleteserver } from './modules/xAmzTargetTransferserviceDeleteserver'
import { xAmzTargetTransferserviceDeletesshpublickey } from './modules/xAmzTargetTransferserviceDeletesshpublickey'
import { xAmzTargetTransferserviceDeleteuser } from './modules/xAmzTargetTransferserviceDeleteuser'
import { xAmzTargetTransferserviceDeleteworkflow } from './modules/xAmzTargetTransferserviceDeleteworkflow'
import { xAmzTargetTransferserviceDescribeaccess } from './modules/xAmzTargetTransferserviceDescribeaccess'
import { xAmzTargetTransferserviceDescribeagreement } from './modules/xAmzTargetTransferserviceDescribeagreement'
import { xAmzTargetTransferserviceDescribecertificate } from './modules/xAmzTargetTransferserviceDescribecertificate'
import { xAmzTargetTransferserviceDescribeconnector } from './modules/xAmzTargetTransferserviceDescribeconnector'
import { xAmzTargetTransferserviceDescribeexecution } from './modules/xAmzTargetTransferserviceDescribeexecution'
import { xAmzTargetTransferserviceDescribehostkey } from './modules/xAmzTargetTransferserviceDescribehostkey'
import { xAmzTargetTransferserviceDescribeprofile } from './modules/xAmzTargetTransferserviceDescribeprofile'
import { xAmzTargetTransferserviceDescribesecuritypolicy } from './modules/xAmzTargetTransferserviceDescribesecuritypolicy'
import { xAmzTargetTransferserviceDescribeserver } from './modules/xAmzTargetTransferserviceDescribeserver'
import { xAmzTargetTransferserviceDescribeuser } from './modules/xAmzTargetTransferserviceDescribeuser'
import { xAmzTargetTransferserviceDescribeworkflow } from './modules/xAmzTargetTransferserviceDescribeworkflow'
import { xAmzTargetTransferserviceImportcertificate } from './modules/xAmzTargetTransferserviceImportcertificate'
import { xAmzTargetTransferserviceImporthostkey } from './modules/xAmzTargetTransferserviceImporthostkey'
import { xAmzTargetTransferserviceImportsshpublickey } from './modules/xAmzTargetTransferserviceImportsshpublickey'
import { xAmzTargetTransferserviceListaccesses } from './modules/xAmzTargetTransferserviceListaccesses'
import { xAmzTargetTransferserviceListagreements } from './modules/xAmzTargetTransferserviceListagreements'
import { xAmzTargetTransferserviceListcertificates } from './modules/xAmzTargetTransferserviceListcertificates'
import { xAmzTargetTransferserviceListconnectors } from './modules/xAmzTargetTransferserviceListconnectors'
import { xAmzTargetTransferserviceListexecutions } from './modules/xAmzTargetTransferserviceListexecutions'
import { xAmzTargetTransferserviceListhostkeys } from './modules/xAmzTargetTransferserviceListhostkeys'
import { xAmzTargetTransferserviceListprofiles } from './modules/xAmzTargetTransferserviceListprofiles'
import { xAmzTargetTransferserviceListsecuritypolicies } from './modules/xAmzTargetTransferserviceListsecuritypolicies'
import { xAmzTargetTransferserviceListservers } from './modules/xAmzTargetTransferserviceListservers'
import { xAmzTargetTransferserviceListtagsforresource } from './modules/xAmzTargetTransferserviceListtagsforresource'
import { xAmzTargetTransferserviceListusers } from './modules/xAmzTargetTransferserviceListusers'
import { xAmzTargetTransferserviceListworkflows } from './modules/xAmzTargetTransferserviceListworkflows'
import { xAmzTargetTransferserviceSendworkflowstepstate } from './modules/xAmzTargetTransferserviceSendworkflowstepstate'
import { xAmzTargetTransferserviceStartfiletransfer } from './modules/xAmzTargetTransferserviceStartfiletransfer'
import { xAmzTargetTransferserviceStartserver } from './modules/xAmzTargetTransferserviceStartserver'
import { xAmzTargetTransferserviceStopserver } from './modules/xAmzTargetTransferserviceStopserver'
import { xAmzTargetTransferserviceTagresource } from './modules/xAmzTargetTransferserviceTagresource'
import { xAmzTargetTransferserviceTestidentityprovider } from './modules/xAmzTargetTransferserviceTestidentityprovider'
import { xAmzTargetTransferserviceUntagresource } from './modules/xAmzTargetTransferserviceUntagresource'
import { xAmzTargetTransferserviceUpdateaccess } from './modules/xAmzTargetTransferserviceUpdateaccess'
import { xAmzTargetTransferserviceUpdateagreement } from './modules/xAmzTargetTransferserviceUpdateagreement'
import { xAmzTargetTransferserviceUpdatecertificate } from './modules/xAmzTargetTransferserviceUpdatecertificate'
import { xAmzTargetTransferserviceUpdateconnector } from './modules/xAmzTargetTransferserviceUpdateconnector'
import { xAmzTargetTransferserviceUpdatehostkey } from './modules/xAmzTargetTransferserviceUpdatehostkey'
import { xAmzTargetTransferserviceUpdateprofile } from './modules/xAmzTargetTransferserviceUpdateprofile'
import { xAmzTargetTransferserviceUpdateserver } from './modules/xAmzTargetTransferserviceUpdateserver'
import { xAmzTargetTransferserviceUpdateuser } from './modules/xAmzTargetTransferserviceUpdateuser'

export const app = new Elysia()
  .use(xAmzTargetTransferserviceCreateaccess)
  .use(xAmzTargetTransferserviceCreateagreement)
  .use(xAmzTargetTransferserviceCreateconnector)
  .use(xAmzTargetTransferserviceCreateprofile)
  .use(xAmzTargetTransferserviceCreateserver)
  .use(xAmzTargetTransferserviceCreateuser)
  .use(xAmzTargetTransferserviceCreateworkflow)
  .use(xAmzTargetTransferserviceDeleteaccess)
  .use(xAmzTargetTransferserviceDeleteagreement)
  .use(xAmzTargetTransferserviceDeletecertificate)
  .use(xAmzTargetTransferserviceDeleteconnector)
  .use(xAmzTargetTransferserviceDeletehostkey)
  .use(xAmzTargetTransferserviceDeleteprofile)
  .use(xAmzTargetTransferserviceDeleteserver)
  .use(xAmzTargetTransferserviceDeletesshpublickey)
  .use(xAmzTargetTransferserviceDeleteuser)
  .use(xAmzTargetTransferserviceDeleteworkflow)
  .use(xAmzTargetTransferserviceDescribeaccess)
  .use(xAmzTargetTransferserviceDescribeagreement)
  .use(xAmzTargetTransferserviceDescribecertificate)
  .use(xAmzTargetTransferserviceDescribeconnector)
  .use(xAmzTargetTransferserviceDescribeexecution)
  .use(xAmzTargetTransferserviceDescribehostkey)
  .use(xAmzTargetTransferserviceDescribeprofile)
  .use(xAmzTargetTransferserviceDescribesecuritypolicy)
  .use(xAmzTargetTransferserviceDescribeserver)
  .use(xAmzTargetTransferserviceDescribeuser)
  .use(xAmzTargetTransferserviceDescribeworkflow)
  .use(xAmzTargetTransferserviceImportcertificate)
  .use(xAmzTargetTransferserviceImporthostkey)
  .use(xAmzTargetTransferserviceImportsshpublickey)
  .use(xAmzTargetTransferserviceListaccesses)
  .use(xAmzTargetTransferserviceListagreements)
  .use(xAmzTargetTransferserviceListcertificates)
  .use(xAmzTargetTransferserviceListconnectors)
  .use(xAmzTargetTransferserviceListexecutions)
  .use(xAmzTargetTransferserviceListhostkeys)
  .use(xAmzTargetTransferserviceListprofiles)
  .use(xAmzTargetTransferserviceListsecuritypolicies)
  .use(xAmzTargetTransferserviceListservers)
  .use(xAmzTargetTransferserviceListtagsforresource)
  .use(xAmzTargetTransferserviceListusers)
  .use(xAmzTargetTransferserviceListworkflows)
  .use(xAmzTargetTransferserviceSendworkflowstepstate)
  .use(xAmzTargetTransferserviceStartfiletransfer)
  .use(xAmzTargetTransferserviceStartserver)
  .use(xAmzTargetTransferserviceStopserver)
  .use(xAmzTargetTransferserviceTagresource)
  .use(xAmzTargetTransferserviceTestidentityprovider)
  .use(xAmzTargetTransferserviceUntagresource)
  .use(xAmzTargetTransferserviceUpdateaccess)
  .use(xAmzTargetTransferserviceUpdateagreement)
  .use(xAmzTargetTransferserviceUpdatecertificate)
  .use(xAmzTargetTransferserviceUpdateconnector)
  .use(xAmzTargetTransferserviceUpdatehostkey)
  .use(xAmzTargetTransferserviceUpdateprofile)
  .use(xAmzTargetTransferserviceUpdateserver)
  .use(xAmzTargetTransferserviceUpdateuser)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
