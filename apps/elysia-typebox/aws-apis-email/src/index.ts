import { Elysia } from 'elysia'
import { actionClonereceiptruleset } from './modules/actionClonereceiptruleset'
import { actionCreateconfigurationset } from './modules/actionCreateconfigurationset'
import { actionCreateconfigurationseteventdestination } from './modules/actionCreateconfigurationseteventdestination'
import { actionCreateconfigurationsettrackingoptions } from './modules/actionCreateconfigurationsettrackingoptions'
import { actionCreatecustomverificationemailtemplate } from './modules/actionCreatecustomverificationemailtemplate'
import { actionCreatereceiptfilter } from './modules/actionCreatereceiptfilter'
import { actionCreatereceiptrule } from './modules/actionCreatereceiptrule'
import { actionCreatereceiptruleset } from './modules/actionCreatereceiptruleset'
import { actionCreatetemplate } from './modules/actionCreatetemplate'
import { actionDeleteconfigurationset } from './modules/actionDeleteconfigurationset'
import { actionDeleteconfigurationseteventdestination } from './modules/actionDeleteconfigurationseteventdestination'
import { actionDeleteconfigurationsettrackingoptions } from './modules/actionDeleteconfigurationsettrackingoptions'
import { actionDeletecustomverificationemailtemplate } from './modules/actionDeletecustomverificationemailtemplate'
import { actionDeleteidentity } from './modules/actionDeleteidentity'
import { actionDeleteidentitypolicy } from './modules/actionDeleteidentitypolicy'
import { actionDeletereceiptfilter } from './modules/actionDeletereceiptfilter'
import { actionDeletereceiptrule } from './modules/actionDeletereceiptrule'
import { actionDeletereceiptruleset } from './modules/actionDeletereceiptruleset'
import { actionDeletetemplate } from './modules/actionDeletetemplate'
import { actionDeleteverifiedemailaddress } from './modules/actionDeleteverifiedemailaddress'
import { actionDescribeactivereceiptruleset } from './modules/actionDescribeactivereceiptruleset'
import { actionDescribeconfigurationset } from './modules/actionDescribeconfigurationset'
import { actionDescribereceiptrule } from './modules/actionDescribereceiptrule'
import { actionDescribereceiptruleset } from './modules/actionDescribereceiptruleset'
import { actionGetaccountsendingenabled } from './modules/actionGetaccountsendingenabled'
import { actionGetcustomverificationemailtemplate } from './modules/actionGetcustomverificationemailtemplate'
import { actionGetidentitydkimattributes } from './modules/actionGetidentitydkimattributes'
import { actionGetidentitymailfromdomainattributes } from './modules/actionGetidentitymailfromdomainattributes'
import { actionGetidentitynotificationattributes } from './modules/actionGetidentitynotificationattributes'
import { actionGetidentitypolicies } from './modules/actionGetidentitypolicies'
import { actionGetidentityverificationattributes } from './modules/actionGetidentityverificationattributes'
import { actionGetsendquota } from './modules/actionGetsendquota'
import { actionGetsendstatistics } from './modules/actionGetsendstatistics'
import { actionGettemplate } from './modules/actionGettemplate'
import { actionListconfigurationsets } from './modules/actionListconfigurationsets'
import { actionListcustomverificationemailtemplates } from './modules/actionListcustomverificationemailtemplates'
import { actionListidentities } from './modules/actionListidentities'
import { actionListidentitypolicies } from './modules/actionListidentitypolicies'
import { actionListreceiptfilters } from './modules/actionListreceiptfilters'
import { actionListreceiptrulesets } from './modules/actionListreceiptrulesets'
import { actionListtemplates } from './modules/actionListtemplates'
import { actionListverifiedemailaddresses } from './modules/actionListverifiedemailaddresses'
import { actionPutconfigurationsetdeliveryoptions } from './modules/actionPutconfigurationsetdeliveryoptions'
import { actionPutidentitypolicy } from './modules/actionPutidentitypolicy'
import { actionReorderreceiptruleset } from './modules/actionReorderreceiptruleset'
import { actionSendbounce } from './modules/actionSendbounce'
import { actionSendbulktemplatedemail } from './modules/actionSendbulktemplatedemail'
import { actionSendcustomverificationemail } from './modules/actionSendcustomverificationemail'
import { actionSendemail } from './modules/actionSendemail'
import { actionSendrawemail } from './modules/actionSendrawemail'
import { actionSendtemplatedemail } from './modules/actionSendtemplatedemail'
import { actionSetactivereceiptruleset } from './modules/actionSetactivereceiptruleset'
import { actionSetidentitydkimenabled } from './modules/actionSetidentitydkimenabled'
import { actionSetidentityfeedbackforwardingenabled } from './modules/actionSetidentityfeedbackforwardingenabled'
import { actionSetidentityheadersinnotificationsenabled } from './modules/actionSetidentityheadersinnotificationsenabled'
import { actionSetidentitymailfromdomain } from './modules/actionSetidentitymailfromdomain'
import { actionSetidentitynotificationtopic } from './modules/actionSetidentitynotificationtopic'
import { actionSetreceiptruleposition } from './modules/actionSetreceiptruleposition'
import { actionTestrendertemplate } from './modules/actionTestrendertemplate'
import { actionUpdateaccountsendingenabled } from './modules/actionUpdateaccountsendingenabled'
import { actionUpdateconfigurationseteventdestination } from './modules/actionUpdateconfigurationseteventdestination'
import { actionUpdateconfigurationsetreputationmetricsenabled } from './modules/actionUpdateconfigurationsetreputationmetricsenabled'
import { actionUpdateconfigurationsetsendingenabled } from './modules/actionUpdateconfigurationsetsendingenabled'
import { actionUpdateconfigurationsettrackingoptions } from './modules/actionUpdateconfigurationsettrackingoptions'
import { actionUpdatecustomverificationemailtemplate } from './modules/actionUpdatecustomverificationemailtemplate'
import { actionUpdatereceiptrule } from './modules/actionUpdatereceiptrule'
import { actionUpdatetemplate } from './modules/actionUpdatetemplate'
import { actionVerifydomaindkim } from './modules/actionVerifydomaindkim'
import { actionVerifydomainidentity } from './modules/actionVerifydomainidentity'
import { actionVerifyemailaddress } from './modules/actionVerifyemailaddress'
import { actionVerifyemailidentity } from './modules/actionVerifyemailidentity'

export const app = new Elysia()
  .use(actionClonereceiptruleset)
  .use(actionCreateconfigurationset)
  .use(actionCreateconfigurationseteventdestination)
  .use(actionCreateconfigurationsettrackingoptions)
  .use(actionCreatecustomverificationemailtemplate)
  .use(actionCreatereceiptfilter)
  .use(actionCreatereceiptrule)
  .use(actionCreatereceiptruleset)
  .use(actionCreatetemplate)
  .use(actionDeleteconfigurationset)
  .use(actionDeleteconfigurationseteventdestination)
  .use(actionDeleteconfigurationsettrackingoptions)
  .use(actionDeletecustomverificationemailtemplate)
  .use(actionDeleteidentity)
  .use(actionDeleteidentitypolicy)
  .use(actionDeletereceiptfilter)
  .use(actionDeletereceiptrule)
  .use(actionDeletereceiptruleset)
  .use(actionDeletetemplate)
  .use(actionDeleteverifiedemailaddress)
  .use(actionDescribeactivereceiptruleset)
  .use(actionDescribeconfigurationset)
  .use(actionDescribereceiptrule)
  .use(actionDescribereceiptruleset)
  .use(actionGetaccountsendingenabled)
  .use(actionGetcustomverificationemailtemplate)
  .use(actionGetidentitydkimattributes)
  .use(actionGetidentitymailfromdomainattributes)
  .use(actionGetidentitynotificationattributes)
  .use(actionGetidentitypolicies)
  .use(actionGetidentityverificationattributes)
  .use(actionGetsendquota)
  .use(actionGetsendstatistics)
  .use(actionGettemplate)
  .use(actionListconfigurationsets)
  .use(actionListcustomverificationemailtemplates)
  .use(actionListidentities)
  .use(actionListidentitypolicies)
  .use(actionListreceiptfilters)
  .use(actionListreceiptrulesets)
  .use(actionListtemplates)
  .use(actionListverifiedemailaddresses)
  .use(actionPutconfigurationsetdeliveryoptions)
  .use(actionPutidentitypolicy)
  .use(actionReorderreceiptruleset)
  .use(actionSendbounce)
  .use(actionSendbulktemplatedemail)
  .use(actionSendcustomverificationemail)
  .use(actionSendemail)
  .use(actionSendrawemail)
  .use(actionSendtemplatedemail)
  .use(actionSetactivereceiptruleset)
  .use(actionSetidentitydkimenabled)
  .use(actionSetidentityfeedbackforwardingenabled)
  .use(actionSetidentityheadersinnotificationsenabled)
  .use(actionSetidentitymailfromdomain)
  .use(actionSetidentitynotificationtopic)
  .use(actionSetreceiptruleposition)
  .use(actionTestrendertemplate)
  .use(actionUpdateaccountsendingenabled)
  .use(actionUpdateconfigurationseteventdestination)
  .use(actionUpdateconfigurationsetreputationmetricsenabled)
  .use(actionUpdateconfigurationsetsendingenabled)
  .use(actionUpdateconfigurationsettrackingoptions)
  .use(actionUpdatecustomverificationemailtemplate)
  .use(actionUpdatereceiptrule)
  .use(actionUpdatetemplate)
  .use(actionVerifydomaindkim)
  .use(actionVerifydomainidentity)
  .use(actionVerifyemailaddress)
  .use(actionVerifyemailidentity)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
