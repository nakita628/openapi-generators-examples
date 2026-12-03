import { Elysia } from 'elysia'
import { actionAddpermission } from './modules/actionAddpermission'
import { actionCheckifphonenumberisoptedout } from './modules/actionCheckifphonenumberisoptedout'
import { actionConfirmsubscription } from './modules/actionConfirmsubscription'
import { actionCreateplatformapplication } from './modules/actionCreateplatformapplication'
import { actionCreateplatformendpoint } from './modules/actionCreateplatformendpoint'
import { actionCreatesmssandboxphonenumber } from './modules/actionCreatesmssandboxphonenumber'
import { actionCreatetopic } from './modules/actionCreatetopic'
import { actionDeleteendpoint } from './modules/actionDeleteendpoint'
import { actionDeleteplatformapplication } from './modules/actionDeleteplatformapplication'
import { actionDeletesmssandboxphonenumber } from './modules/actionDeletesmssandboxphonenumber'
import { actionDeletetopic } from './modules/actionDeletetopic'
import { actionGetdataprotectionpolicy } from './modules/actionGetdataprotectionpolicy'
import { actionGetendpointattributes } from './modules/actionGetendpointattributes'
import { actionGetplatformapplicationattributes } from './modules/actionGetplatformapplicationattributes'
import { actionGetsmsattributes } from './modules/actionGetsmsattributes'
import { actionGetsmssandboxaccountstatus } from './modules/actionGetsmssandboxaccountstatus'
import { actionGetsubscriptionattributes } from './modules/actionGetsubscriptionattributes'
import { actionGettopicattributes } from './modules/actionGettopicattributes'
import { actionListendpointsbyplatformapplication } from './modules/actionListendpointsbyplatformapplication'
import { actionListoriginationnumbers } from './modules/actionListoriginationnumbers'
import { actionListphonenumbersoptedout } from './modules/actionListphonenumbersoptedout'
import { actionListplatformapplications } from './modules/actionListplatformapplications'
import { actionListsmssandboxphonenumbers } from './modules/actionListsmssandboxphonenumbers'
import { actionListsubscriptions } from './modules/actionListsubscriptions'
import { actionListsubscriptionsbytopic } from './modules/actionListsubscriptionsbytopic'
import { actionListtagsforresource } from './modules/actionListtagsforresource'
import { actionListtopics } from './modules/actionListtopics'
import { actionOptinphonenumber } from './modules/actionOptinphonenumber'
import { actionPublish } from './modules/actionPublish'
import { actionPublishbatch } from './modules/actionPublishbatch'
import { actionPutdataprotectionpolicy } from './modules/actionPutdataprotectionpolicy'
import { actionRemovepermission } from './modules/actionRemovepermission'
import { actionSetendpointattributes } from './modules/actionSetendpointattributes'
import { actionSetplatformapplicationattributes } from './modules/actionSetplatformapplicationattributes'
import { actionSetsmsattributes } from './modules/actionSetsmsattributes'
import { actionSetsubscriptionattributes } from './modules/actionSetsubscriptionattributes'
import { actionSettopicattributes } from './modules/actionSettopicattributes'
import { actionSubscribe } from './modules/actionSubscribe'
import { actionTagresource } from './modules/actionTagresource'
import { actionUnsubscribe } from './modules/actionUnsubscribe'
import { actionUntagresource } from './modules/actionUntagresource'
import { actionVerifysmssandboxphonenumber } from './modules/actionVerifysmssandboxphonenumber'

export const app = new Elysia()
  .use(actionAddpermission)
  .use(actionCheckifphonenumberisoptedout)
  .use(actionConfirmsubscription)
  .use(actionCreateplatformapplication)
  .use(actionCreateplatformendpoint)
  .use(actionCreatesmssandboxphonenumber)
  .use(actionCreatetopic)
  .use(actionDeleteendpoint)
  .use(actionDeleteplatformapplication)
  .use(actionDeletesmssandboxphonenumber)
  .use(actionDeletetopic)
  .use(actionGetdataprotectionpolicy)
  .use(actionGetendpointattributes)
  .use(actionGetplatformapplicationattributes)
  .use(actionGetsmsattributes)
  .use(actionGetsmssandboxaccountstatus)
  .use(actionGetsubscriptionattributes)
  .use(actionGettopicattributes)
  .use(actionListendpointsbyplatformapplication)
  .use(actionListoriginationnumbers)
  .use(actionListphonenumbersoptedout)
  .use(actionListplatformapplications)
  .use(actionListsmssandboxphonenumbers)
  .use(actionListsubscriptions)
  .use(actionListsubscriptionsbytopic)
  .use(actionListtagsforresource)
  .use(actionListtopics)
  .use(actionOptinphonenumber)
  .use(actionPublish)
  .use(actionPublishbatch)
  .use(actionPutdataprotectionpolicy)
  .use(actionRemovepermission)
  .use(actionSetendpointattributes)
  .use(actionSetplatformapplicationattributes)
  .use(actionSetsmsattributes)
  .use(actionSetsubscriptionattributes)
  .use(actionSettopicattributes)
  .use(actionSubscribe)
  .use(actionTagresource)
  .use(actionUnsubscribe)
  .use(actionUntagresource)
  .use(actionVerifysmssandboxphonenumber)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
