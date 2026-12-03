import { Elysia } from 'elysia'
import { actionAddclientidtoopenidconnectprovider } from './modules/actionAddclientidtoopenidconnectprovider'
import { actionAddroletoinstanceprofile } from './modules/actionAddroletoinstanceprofile'
import { actionAddusertogroup } from './modules/actionAddusertogroup'
import { actionAttachgrouppolicy } from './modules/actionAttachgrouppolicy'
import { actionAttachrolepolicy } from './modules/actionAttachrolepolicy'
import { actionAttachuserpolicy } from './modules/actionAttachuserpolicy'
import { actionChangepassword } from './modules/actionChangepassword'
import { actionCreateaccesskey } from './modules/actionCreateaccesskey'
import { actionCreateaccountalias } from './modules/actionCreateaccountalias'
import { actionCreategroup } from './modules/actionCreategroup'
import { actionCreateinstanceprofile } from './modules/actionCreateinstanceprofile'
import { actionCreateloginprofile } from './modules/actionCreateloginprofile'
import { actionCreateopenidconnectprovider } from './modules/actionCreateopenidconnectprovider'
import { actionCreatepolicy } from './modules/actionCreatepolicy'
import { actionCreatepolicyversion } from './modules/actionCreatepolicyversion'
import { actionCreaterole } from './modules/actionCreaterole'
import { actionCreatesamlprovider } from './modules/actionCreatesamlprovider'
import { actionCreateservicelinkedrole } from './modules/actionCreateservicelinkedrole'
import { actionCreateservicespecificcredential } from './modules/actionCreateservicespecificcredential'
import { actionCreateuser } from './modules/actionCreateuser'
import { actionCreatevirtualmfadevice } from './modules/actionCreatevirtualmfadevice'
import { actionDeactivatemfadevice } from './modules/actionDeactivatemfadevice'
import { actionDeleteaccesskey } from './modules/actionDeleteaccesskey'
import { actionDeleteaccountalias } from './modules/actionDeleteaccountalias'
import { actionDeleteaccountpasswordpolicy } from './modules/actionDeleteaccountpasswordpolicy'
import { actionDeletegroup } from './modules/actionDeletegroup'
import { actionDeletegrouppolicy } from './modules/actionDeletegrouppolicy'
import { actionDeleteinstanceprofile } from './modules/actionDeleteinstanceprofile'
import { actionDeleteloginprofile } from './modules/actionDeleteloginprofile'
import { actionDeleteopenidconnectprovider } from './modules/actionDeleteopenidconnectprovider'
import { actionDeletepolicy } from './modules/actionDeletepolicy'
import { actionDeletepolicyversion } from './modules/actionDeletepolicyversion'
import { actionDeleterole } from './modules/actionDeleterole'
import { actionDeleterolepermissionsboundary } from './modules/actionDeleterolepermissionsboundary'
import { actionDeleterolepolicy } from './modules/actionDeleterolepolicy'
import { actionDeletesamlprovider } from './modules/actionDeletesamlprovider'
import { actionDeletesshpublickey } from './modules/actionDeletesshpublickey'
import { actionDeleteservercertificate } from './modules/actionDeleteservercertificate'
import { actionDeleteservicelinkedrole } from './modules/actionDeleteservicelinkedrole'
import { actionDeleteservicespecificcredential } from './modules/actionDeleteservicespecificcredential'
import { actionDeletesigningcertificate } from './modules/actionDeletesigningcertificate'
import { actionDeleteuser } from './modules/actionDeleteuser'
import { actionDeleteuserpermissionsboundary } from './modules/actionDeleteuserpermissionsboundary'
import { actionDeleteuserpolicy } from './modules/actionDeleteuserpolicy'
import { actionDeletevirtualmfadevice } from './modules/actionDeletevirtualmfadevice'
import { actionDetachgrouppolicy } from './modules/actionDetachgrouppolicy'
import { actionDetachrolepolicy } from './modules/actionDetachrolepolicy'
import { actionDetachuserpolicy } from './modules/actionDetachuserpolicy'
import { actionEnablemfadevice } from './modules/actionEnablemfadevice'
import { actionGeneratecredentialreport } from './modules/actionGeneratecredentialreport'
import { actionGenerateorganizationsaccessreport } from './modules/actionGenerateorganizationsaccessreport'
import { actionGenerateservicelastaccesseddetails } from './modules/actionGenerateservicelastaccesseddetails'
import { actionGetaccesskeylastused } from './modules/actionGetaccesskeylastused'
import { actionGetaccountauthorizationdetails } from './modules/actionGetaccountauthorizationdetails'
import { actionGetaccountpasswordpolicy } from './modules/actionGetaccountpasswordpolicy'
import { actionGetaccountsummary } from './modules/actionGetaccountsummary'
import { actionGetcontextkeysforcustompolicy } from './modules/actionGetcontextkeysforcustompolicy'
import { actionGetcontextkeysforprincipalpolicy } from './modules/actionGetcontextkeysforprincipalpolicy'
import { actionGetcredentialreport } from './modules/actionGetcredentialreport'
import { actionGetgroup } from './modules/actionGetgroup'
import { actionGetgrouppolicy } from './modules/actionGetgrouppolicy'
import { actionGetinstanceprofile } from './modules/actionGetinstanceprofile'
import { actionGetloginprofile } from './modules/actionGetloginprofile'
import { actionGetmfadevice } from './modules/actionGetmfadevice'
import { actionGetopenidconnectprovider } from './modules/actionGetopenidconnectprovider'
import { actionGetorganizationsaccessreport } from './modules/actionGetorganizationsaccessreport'
import { actionGetpolicy } from './modules/actionGetpolicy'
import { actionGetpolicyversion } from './modules/actionGetpolicyversion'
import { actionGetrole } from './modules/actionGetrole'
import { actionGetrolepolicy } from './modules/actionGetrolepolicy'
import { actionGetsamlprovider } from './modules/actionGetsamlprovider'
import { actionGetsshpublickey } from './modules/actionGetsshpublickey'
import { actionGetservercertificate } from './modules/actionGetservercertificate'
import { actionGetservicelastaccesseddetails } from './modules/actionGetservicelastaccesseddetails'
import { actionGetservicelastaccesseddetailswithentities } from './modules/actionGetservicelastaccesseddetailswithentities'
import { actionGetservicelinkedroledeletionstatus } from './modules/actionGetservicelinkedroledeletionstatus'
import { actionGetuser } from './modules/actionGetuser'
import { actionGetuserpolicy } from './modules/actionGetuserpolicy'
import { actionListaccesskeys } from './modules/actionListaccesskeys'
import { actionListaccountaliases } from './modules/actionListaccountaliases'
import { actionListattachedgrouppolicies } from './modules/actionListattachedgrouppolicies'
import { actionListattachedrolepolicies } from './modules/actionListattachedrolepolicies'
import { actionListattacheduserpolicies } from './modules/actionListattacheduserpolicies'
import { actionListentitiesforpolicy } from './modules/actionListentitiesforpolicy'
import { actionListgrouppolicies } from './modules/actionListgrouppolicies'
import { actionListgroups } from './modules/actionListgroups'
import { actionListgroupsforuser } from './modules/actionListgroupsforuser'
import { actionListinstanceprofiletags } from './modules/actionListinstanceprofiletags'
import { actionListinstanceprofiles } from './modules/actionListinstanceprofiles'
import { actionListinstanceprofilesforrole } from './modules/actionListinstanceprofilesforrole'
import { actionListmfadevicetags } from './modules/actionListmfadevicetags'
import { actionListmfadevices } from './modules/actionListmfadevices'
import { actionListopenidconnectprovidertags } from './modules/actionListopenidconnectprovidertags'
import { actionListopenidconnectproviders } from './modules/actionListopenidconnectproviders'
import { actionListpolicies } from './modules/actionListpolicies'
import { actionListpoliciesgrantingserviceaccess } from './modules/actionListpoliciesgrantingserviceaccess'
import { actionListpolicytags } from './modules/actionListpolicytags'
import { actionListpolicyversions } from './modules/actionListpolicyversions'
import { actionListrolepolicies } from './modules/actionListrolepolicies'
import { actionListroletags } from './modules/actionListroletags'
import { actionListroles } from './modules/actionListroles'
import { actionListsamlprovidertags } from './modules/actionListsamlprovidertags'
import { actionListsamlproviders } from './modules/actionListsamlproviders'
import { actionListsshpublickeys } from './modules/actionListsshpublickeys'
import { actionListservercertificatetags } from './modules/actionListservercertificatetags'
import { actionListservercertificates } from './modules/actionListservercertificates'
import { actionListservicespecificcredentials } from './modules/actionListservicespecificcredentials'
import { actionListsigningcertificates } from './modules/actionListsigningcertificates'
import { actionListuserpolicies } from './modules/actionListuserpolicies'
import { actionListusertags } from './modules/actionListusertags'
import { actionListusers } from './modules/actionListusers'
import { actionListvirtualmfadevices } from './modules/actionListvirtualmfadevices'
import { actionPutgrouppolicy } from './modules/actionPutgrouppolicy'
import { actionPutrolepermissionsboundary } from './modules/actionPutrolepermissionsboundary'
import { actionPutrolepolicy } from './modules/actionPutrolepolicy'
import { actionPutuserpermissionsboundary } from './modules/actionPutuserpermissionsboundary'
import { actionPutuserpolicy } from './modules/actionPutuserpolicy'
import { actionRemoveclientidfromopenidconnectprovider } from './modules/actionRemoveclientidfromopenidconnectprovider'
import { actionRemoverolefrominstanceprofile } from './modules/actionRemoverolefrominstanceprofile'
import { actionRemoveuserfromgroup } from './modules/actionRemoveuserfromgroup'
import { actionResetservicespecificcredential } from './modules/actionResetservicespecificcredential'
import { actionResyncmfadevice } from './modules/actionResyncmfadevice'
import { actionSetdefaultpolicyversion } from './modules/actionSetdefaultpolicyversion'
import { actionSetsecuritytokenservicepreferences } from './modules/actionSetsecuritytokenservicepreferences'
import { actionSimulatecustompolicy } from './modules/actionSimulatecustompolicy'
import { actionSimulateprincipalpolicy } from './modules/actionSimulateprincipalpolicy'
import { actionTaginstanceprofile } from './modules/actionTaginstanceprofile'
import { actionTagmfadevice } from './modules/actionTagmfadevice'
import { actionTagopenidconnectprovider } from './modules/actionTagopenidconnectprovider'
import { actionTagpolicy } from './modules/actionTagpolicy'
import { actionTagrole } from './modules/actionTagrole'
import { actionTagsamlprovider } from './modules/actionTagsamlprovider'
import { actionTagservercertificate } from './modules/actionTagservercertificate'
import { actionTaguser } from './modules/actionTaguser'
import { actionUntaginstanceprofile } from './modules/actionUntaginstanceprofile'
import { actionUntagmfadevice } from './modules/actionUntagmfadevice'
import { actionUntagopenidconnectprovider } from './modules/actionUntagopenidconnectprovider'
import { actionUntagpolicy } from './modules/actionUntagpolicy'
import { actionUntagrole } from './modules/actionUntagrole'
import { actionUntagsamlprovider } from './modules/actionUntagsamlprovider'
import { actionUntagservercertificate } from './modules/actionUntagservercertificate'
import { actionUntaguser } from './modules/actionUntaguser'
import { actionUpdateaccesskey } from './modules/actionUpdateaccesskey'
import { actionUpdateaccountpasswordpolicy } from './modules/actionUpdateaccountpasswordpolicy'
import { actionUpdateassumerolepolicy } from './modules/actionUpdateassumerolepolicy'
import { actionUpdategroup } from './modules/actionUpdategroup'
import { actionUpdateloginprofile } from './modules/actionUpdateloginprofile'
import { actionUpdateopenidconnectproviderthumbprint } from './modules/actionUpdateopenidconnectproviderthumbprint'
import { actionUpdaterole } from './modules/actionUpdaterole'
import { actionUpdateroledescription } from './modules/actionUpdateroledescription'
import { actionUpdatesamlprovider } from './modules/actionUpdatesamlprovider'
import { actionUpdatesshpublickey } from './modules/actionUpdatesshpublickey'
import { actionUpdateservercertificate } from './modules/actionUpdateservercertificate'
import { actionUpdateservicespecificcredential } from './modules/actionUpdateservicespecificcredential'
import { actionUpdatesigningcertificate } from './modules/actionUpdatesigningcertificate'
import { actionUpdateuser } from './modules/actionUpdateuser'
import { actionUploadsshpublickey } from './modules/actionUploadsshpublickey'
import { actionUploadservercertificate } from './modules/actionUploadservercertificate'
import { actionUploadsigningcertificate } from './modules/actionUploadsigningcertificate'

export const app = new Elysia()
  .use(actionAddclientidtoopenidconnectprovider)
  .use(actionAddroletoinstanceprofile)
  .use(actionAddusertogroup)
  .use(actionAttachgrouppolicy)
  .use(actionAttachrolepolicy)
  .use(actionAttachuserpolicy)
  .use(actionChangepassword)
  .use(actionCreateaccesskey)
  .use(actionCreateaccountalias)
  .use(actionCreategroup)
  .use(actionCreateinstanceprofile)
  .use(actionCreateloginprofile)
  .use(actionCreateopenidconnectprovider)
  .use(actionCreatepolicy)
  .use(actionCreatepolicyversion)
  .use(actionCreaterole)
  .use(actionCreatesamlprovider)
  .use(actionCreateservicelinkedrole)
  .use(actionCreateservicespecificcredential)
  .use(actionCreateuser)
  .use(actionCreatevirtualmfadevice)
  .use(actionDeactivatemfadevice)
  .use(actionDeleteaccesskey)
  .use(actionDeleteaccountalias)
  .use(actionDeleteaccountpasswordpolicy)
  .use(actionDeletegroup)
  .use(actionDeletegrouppolicy)
  .use(actionDeleteinstanceprofile)
  .use(actionDeleteloginprofile)
  .use(actionDeleteopenidconnectprovider)
  .use(actionDeletepolicy)
  .use(actionDeletepolicyversion)
  .use(actionDeleterole)
  .use(actionDeleterolepermissionsboundary)
  .use(actionDeleterolepolicy)
  .use(actionDeletesamlprovider)
  .use(actionDeletesshpublickey)
  .use(actionDeleteservercertificate)
  .use(actionDeleteservicelinkedrole)
  .use(actionDeleteservicespecificcredential)
  .use(actionDeletesigningcertificate)
  .use(actionDeleteuser)
  .use(actionDeleteuserpermissionsboundary)
  .use(actionDeleteuserpolicy)
  .use(actionDeletevirtualmfadevice)
  .use(actionDetachgrouppolicy)
  .use(actionDetachrolepolicy)
  .use(actionDetachuserpolicy)
  .use(actionEnablemfadevice)
  .use(actionGeneratecredentialreport)
  .use(actionGenerateorganizationsaccessreport)
  .use(actionGenerateservicelastaccesseddetails)
  .use(actionGetaccesskeylastused)
  .use(actionGetaccountauthorizationdetails)
  .use(actionGetaccountpasswordpolicy)
  .use(actionGetaccountsummary)
  .use(actionGetcontextkeysforcustompolicy)
  .use(actionGetcontextkeysforprincipalpolicy)
  .use(actionGetcredentialreport)
  .use(actionGetgroup)
  .use(actionGetgrouppolicy)
  .use(actionGetinstanceprofile)
  .use(actionGetloginprofile)
  .use(actionGetmfadevice)
  .use(actionGetopenidconnectprovider)
  .use(actionGetorganizationsaccessreport)
  .use(actionGetpolicy)
  .use(actionGetpolicyversion)
  .use(actionGetrole)
  .use(actionGetrolepolicy)
  .use(actionGetsamlprovider)
  .use(actionGetsshpublickey)
  .use(actionGetservercertificate)
  .use(actionGetservicelastaccesseddetails)
  .use(actionGetservicelastaccesseddetailswithentities)
  .use(actionGetservicelinkedroledeletionstatus)
  .use(actionGetuser)
  .use(actionGetuserpolicy)
  .use(actionListaccesskeys)
  .use(actionListaccountaliases)
  .use(actionListattachedgrouppolicies)
  .use(actionListattachedrolepolicies)
  .use(actionListattacheduserpolicies)
  .use(actionListentitiesforpolicy)
  .use(actionListgrouppolicies)
  .use(actionListgroups)
  .use(actionListgroupsforuser)
  .use(actionListinstanceprofiletags)
  .use(actionListinstanceprofiles)
  .use(actionListinstanceprofilesforrole)
  .use(actionListmfadevicetags)
  .use(actionListmfadevices)
  .use(actionListopenidconnectprovidertags)
  .use(actionListopenidconnectproviders)
  .use(actionListpolicies)
  .use(actionListpoliciesgrantingserviceaccess)
  .use(actionListpolicytags)
  .use(actionListpolicyversions)
  .use(actionListrolepolicies)
  .use(actionListroletags)
  .use(actionListroles)
  .use(actionListsamlprovidertags)
  .use(actionListsamlproviders)
  .use(actionListsshpublickeys)
  .use(actionListservercertificatetags)
  .use(actionListservercertificates)
  .use(actionListservicespecificcredentials)
  .use(actionListsigningcertificates)
  .use(actionListuserpolicies)
  .use(actionListusertags)
  .use(actionListusers)
  .use(actionListvirtualmfadevices)
  .use(actionPutgrouppolicy)
  .use(actionPutrolepermissionsboundary)
  .use(actionPutrolepolicy)
  .use(actionPutuserpermissionsboundary)
  .use(actionPutuserpolicy)
  .use(actionRemoveclientidfromopenidconnectprovider)
  .use(actionRemoverolefrominstanceprofile)
  .use(actionRemoveuserfromgroup)
  .use(actionResetservicespecificcredential)
  .use(actionResyncmfadevice)
  .use(actionSetdefaultpolicyversion)
  .use(actionSetsecuritytokenservicepreferences)
  .use(actionSimulatecustompolicy)
  .use(actionSimulateprincipalpolicy)
  .use(actionTaginstanceprofile)
  .use(actionTagmfadevice)
  .use(actionTagopenidconnectprovider)
  .use(actionTagpolicy)
  .use(actionTagrole)
  .use(actionTagsamlprovider)
  .use(actionTagservercertificate)
  .use(actionTaguser)
  .use(actionUntaginstanceprofile)
  .use(actionUntagmfadevice)
  .use(actionUntagopenidconnectprovider)
  .use(actionUntagpolicy)
  .use(actionUntagrole)
  .use(actionUntagsamlprovider)
  .use(actionUntagservercertificate)
  .use(actionUntaguser)
  .use(actionUpdateaccesskey)
  .use(actionUpdateaccountpasswordpolicy)
  .use(actionUpdateassumerolepolicy)
  .use(actionUpdategroup)
  .use(actionUpdateloginprofile)
  .use(actionUpdateopenidconnectproviderthumbprint)
  .use(actionUpdaterole)
  .use(actionUpdateroledescription)
  .use(actionUpdatesamlprovider)
  .use(actionUpdatesshpublickey)
  .use(actionUpdateservercertificate)
  .use(actionUpdateservicespecificcredential)
  .use(actionUpdatesigningcertificate)
  .use(actionUpdateuser)
  .use(actionUploadsshpublickey)
  .use(actionUploadservercertificate)
  .use(actionUploadsigningcertificate)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
