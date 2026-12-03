import { Elysia } from 'elysia'
import { xAmzTargetTrentserviceCancelkeydeletion } from './modules/xAmzTargetTrentserviceCancelkeydeletion'
import { xAmzTargetTrentserviceConnectcustomkeystore } from './modules/xAmzTargetTrentserviceConnectcustomkeystore'
import { xAmzTargetTrentserviceCreatealias } from './modules/xAmzTargetTrentserviceCreatealias'
import { xAmzTargetTrentserviceCreatecustomkeystore } from './modules/xAmzTargetTrentserviceCreatecustomkeystore'
import { xAmzTargetTrentserviceCreategrant } from './modules/xAmzTargetTrentserviceCreategrant'
import { xAmzTargetTrentserviceCreatekey } from './modules/xAmzTargetTrentserviceCreatekey'
import { xAmzTargetTrentserviceDecrypt } from './modules/xAmzTargetTrentserviceDecrypt'
import { xAmzTargetTrentserviceDeletealias } from './modules/xAmzTargetTrentserviceDeletealias'
import { xAmzTargetTrentserviceDeletecustomkeystore } from './modules/xAmzTargetTrentserviceDeletecustomkeystore'
import { xAmzTargetTrentserviceDeleteimportedkeymaterial } from './modules/xAmzTargetTrentserviceDeleteimportedkeymaterial'
import { xAmzTargetTrentserviceDescribecustomkeystores } from './modules/xAmzTargetTrentserviceDescribecustomkeystores'
import { xAmzTargetTrentserviceDescribekey } from './modules/xAmzTargetTrentserviceDescribekey'
import { xAmzTargetTrentserviceDisablekey } from './modules/xAmzTargetTrentserviceDisablekey'
import { xAmzTargetTrentserviceDisablekeyrotation } from './modules/xAmzTargetTrentserviceDisablekeyrotation'
import { xAmzTargetTrentserviceDisconnectcustomkeystore } from './modules/xAmzTargetTrentserviceDisconnectcustomkeystore'
import { xAmzTargetTrentserviceEnablekey } from './modules/xAmzTargetTrentserviceEnablekey'
import { xAmzTargetTrentserviceEnablekeyrotation } from './modules/xAmzTargetTrentserviceEnablekeyrotation'
import { xAmzTargetTrentserviceEncrypt } from './modules/xAmzTargetTrentserviceEncrypt'
import { xAmzTargetTrentserviceGeneratedatakey } from './modules/xAmzTargetTrentserviceGeneratedatakey'
import { xAmzTargetTrentserviceGeneratedatakeypair } from './modules/xAmzTargetTrentserviceGeneratedatakeypair'
import { xAmzTargetTrentserviceGeneratedatakeypairwithoutplaintext } from './modules/xAmzTargetTrentserviceGeneratedatakeypairwithoutplaintext'
import { xAmzTargetTrentserviceGeneratedatakeywithoutplaintext } from './modules/xAmzTargetTrentserviceGeneratedatakeywithoutplaintext'
import { xAmzTargetTrentserviceGeneratemac } from './modules/xAmzTargetTrentserviceGeneratemac'
import { xAmzTargetTrentserviceGeneraterandom } from './modules/xAmzTargetTrentserviceGeneraterandom'
import { xAmzTargetTrentserviceGetkeypolicy } from './modules/xAmzTargetTrentserviceGetkeypolicy'
import { xAmzTargetTrentserviceGetkeyrotationstatus } from './modules/xAmzTargetTrentserviceGetkeyrotationstatus'
import { xAmzTargetTrentserviceGetparametersforimport } from './modules/xAmzTargetTrentserviceGetparametersforimport'
import { xAmzTargetTrentserviceGetpublickey } from './modules/xAmzTargetTrentserviceGetpublickey'
import { xAmzTargetTrentserviceImportkeymaterial } from './modules/xAmzTargetTrentserviceImportkeymaterial'
import { xAmzTargetTrentserviceListaliases } from './modules/xAmzTargetTrentserviceListaliases'
import { xAmzTargetTrentserviceListgrants } from './modules/xAmzTargetTrentserviceListgrants'
import { xAmzTargetTrentserviceListkeypolicies } from './modules/xAmzTargetTrentserviceListkeypolicies'
import { xAmzTargetTrentserviceListkeys } from './modules/xAmzTargetTrentserviceListkeys'
import { xAmzTargetTrentserviceListresourcetags } from './modules/xAmzTargetTrentserviceListresourcetags'
import { xAmzTargetTrentserviceListretirablegrants } from './modules/xAmzTargetTrentserviceListretirablegrants'
import { xAmzTargetTrentservicePutkeypolicy } from './modules/xAmzTargetTrentservicePutkeypolicy'
import { xAmzTargetTrentserviceReencrypt } from './modules/xAmzTargetTrentserviceReencrypt'
import { xAmzTargetTrentserviceReplicatekey } from './modules/xAmzTargetTrentserviceReplicatekey'
import { xAmzTargetTrentserviceRetiregrant } from './modules/xAmzTargetTrentserviceRetiregrant'
import { xAmzTargetTrentserviceRevokegrant } from './modules/xAmzTargetTrentserviceRevokegrant'
import { xAmzTargetTrentserviceSchedulekeydeletion } from './modules/xAmzTargetTrentserviceSchedulekeydeletion'
import { xAmzTargetTrentserviceSign } from './modules/xAmzTargetTrentserviceSign'
import { xAmzTargetTrentserviceTagresource } from './modules/xAmzTargetTrentserviceTagresource'
import { xAmzTargetTrentserviceUntagresource } from './modules/xAmzTargetTrentserviceUntagresource'
import { xAmzTargetTrentserviceUpdatealias } from './modules/xAmzTargetTrentserviceUpdatealias'
import { xAmzTargetTrentserviceUpdatecustomkeystore } from './modules/xAmzTargetTrentserviceUpdatecustomkeystore'
import { xAmzTargetTrentserviceUpdatekeydescription } from './modules/xAmzTargetTrentserviceUpdatekeydescription'
import { xAmzTargetTrentserviceUpdateprimaryregion } from './modules/xAmzTargetTrentserviceUpdateprimaryregion'
import { xAmzTargetTrentserviceVerify } from './modules/xAmzTargetTrentserviceVerify'
import { xAmzTargetTrentserviceVerifymac } from './modules/xAmzTargetTrentserviceVerifymac'

export const app = new Elysia()
  .use(xAmzTargetTrentserviceCancelkeydeletion)
  .use(xAmzTargetTrentserviceConnectcustomkeystore)
  .use(xAmzTargetTrentserviceCreatealias)
  .use(xAmzTargetTrentserviceCreatecustomkeystore)
  .use(xAmzTargetTrentserviceCreategrant)
  .use(xAmzTargetTrentserviceCreatekey)
  .use(xAmzTargetTrentserviceDecrypt)
  .use(xAmzTargetTrentserviceDeletealias)
  .use(xAmzTargetTrentserviceDeletecustomkeystore)
  .use(xAmzTargetTrentserviceDeleteimportedkeymaterial)
  .use(xAmzTargetTrentserviceDescribecustomkeystores)
  .use(xAmzTargetTrentserviceDescribekey)
  .use(xAmzTargetTrentserviceDisablekey)
  .use(xAmzTargetTrentserviceDisablekeyrotation)
  .use(xAmzTargetTrentserviceDisconnectcustomkeystore)
  .use(xAmzTargetTrentserviceEnablekey)
  .use(xAmzTargetTrentserviceEnablekeyrotation)
  .use(xAmzTargetTrentserviceEncrypt)
  .use(xAmzTargetTrentserviceGeneratedatakey)
  .use(xAmzTargetTrentserviceGeneratedatakeypair)
  .use(xAmzTargetTrentserviceGeneratedatakeypairwithoutplaintext)
  .use(xAmzTargetTrentserviceGeneratedatakeywithoutplaintext)
  .use(xAmzTargetTrentserviceGeneratemac)
  .use(xAmzTargetTrentserviceGeneraterandom)
  .use(xAmzTargetTrentserviceGetkeypolicy)
  .use(xAmzTargetTrentserviceGetkeyrotationstatus)
  .use(xAmzTargetTrentserviceGetparametersforimport)
  .use(xAmzTargetTrentserviceGetpublickey)
  .use(xAmzTargetTrentserviceImportkeymaterial)
  .use(xAmzTargetTrentserviceListaliases)
  .use(xAmzTargetTrentserviceListgrants)
  .use(xAmzTargetTrentserviceListkeypolicies)
  .use(xAmzTargetTrentserviceListkeys)
  .use(xAmzTargetTrentserviceListresourcetags)
  .use(xAmzTargetTrentserviceListretirablegrants)
  .use(xAmzTargetTrentservicePutkeypolicy)
  .use(xAmzTargetTrentserviceReencrypt)
  .use(xAmzTargetTrentserviceReplicatekey)
  .use(xAmzTargetTrentserviceRetiregrant)
  .use(xAmzTargetTrentserviceRevokegrant)
  .use(xAmzTargetTrentserviceSchedulekeydeletion)
  .use(xAmzTargetTrentserviceSign)
  .use(xAmzTargetTrentserviceTagresource)
  .use(xAmzTargetTrentserviceUntagresource)
  .use(xAmzTargetTrentserviceUpdatealias)
  .use(xAmzTargetTrentserviceUpdatecustomkeystore)
  .use(xAmzTargetTrentserviceUpdatekeydescription)
  .use(xAmzTargetTrentserviceUpdateprimaryregion)
  .use(xAmzTargetTrentserviceVerify)
  .use(xAmzTargetTrentserviceVerifymac)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
