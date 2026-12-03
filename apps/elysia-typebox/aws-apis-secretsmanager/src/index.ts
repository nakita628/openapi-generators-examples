import { Elysia } from 'elysia'
import { xAmzTargetSecretsmanagerCancelrotatesecret } from './modules/xAmzTargetSecretsmanagerCancelrotatesecret'
import { xAmzTargetSecretsmanagerCreatesecret } from './modules/xAmzTargetSecretsmanagerCreatesecret'
import { xAmzTargetSecretsmanagerDeleteresourcepolicy } from './modules/xAmzTargetSecretsmanagerDeleteresourcepolicy'
import { xAmzTargetSecretsmanagerDeletesecret } from './modules/xAmzTargetSecretsmanagerDeletesecret'
import { xAmzTargetSecretsmanagerDescribesecret } from './modules/xAmzTargetSecretsmanagerDescribesecret'
import { xAmzTargetSecretsmanagerGetrandompassword } from './modules/xAmzTargetSecretsmanagerGetrandompassword'
import { xAmzTargetSecretsmanagerGetresourcepolicy } from './modules/xAmzTargetSecretsmanagerGetresourcepolicy'
import { xAmzTargetSecretsmanagerGetsecretvalue } from './modules/xAmzTargetSecretsmanagerGetsecretvalue'
import { xAmzTargetSecretsmanagerListsecretversionids } from './modules/xAmzTargetSecretsmanagerListsecretversionids'
import { xAmzTargetSecretsmanagerListsecrets } from './modules/xAmzTargetSecretsmanagerListsecrets'
import { xAmzTargetSecretsmanagerPutresourcepolicy } from './modules/xAmzTargetSecretsmanagerPutresourcepolicy'
import { xAmzTargetSecretsmanagerPutsecretvalue } from './modules/xAmzTargetSecretsmanagerPutsecretvalue'
import { xAmzTargetSecretsmanagerRemoveregionsfromreplication } from './modules/xAmzTargetSecretsmanagerRemoveregionsfromreplication'
import { xAmzTargetSecretsmanagerReplicatesecrettoregions } from './modules/xAmzTargetSecretsmanagerReplicatesecrettoregions'
import { xAmzTargetSecretsmanagerRestoresecret } from './modules/xAmzTargetSecretsmanagerRestoresecret'
import { xAmzTargetSecretsmanagerRotatesecret } from './modules/xAmzTargetSecretsmanagerRotatesecret'
import { xAmzTargetSecretsmanagerStopreplicationtoreplica } from './modules/xAmzTargetSecretsmanagerStopreplicationtoreplica'
import { xAmzTargetSecretsmanagerTagresource } from './modules/xAmzTargetSecretsmanagerTagresource'
import { xAmzTargetSecretsmanagerUntagresource } from './modules/xAmzTargetSecretsmanagerUntagresource'
import { xAmzTargetSecretsmanagerUpdatesecret } from './modules/xAmzTargetSecretsmanagerUpdatesecret'
import { xAmzTargetSecretsmanagerUpdatesecretversionstage } from './modules/xAmzTargetSecretsmanagerUpdatesecretversionstage'
import { xAmzTargetSecretsmanagerValidateresourcepolicy } from './modules/xAmzTargetSecretsmanagerValidateresourcepolicy'

export const app = new Elysia()
  .use(xAmzTargetSecretsmanagerCancelrotatesecret)
  .use(xAmzTargetSecretsmanagerCreatesecret)
  .use(xAmzTargetSecretsmanagerDeleteresourcepolicy)
  .use(xAmzTargetSecretsmanagerDeletesecret)
  .use(xAmzTargetSecretsmanagerDescribesecret)
  .use(xAmzTargetSecretsmanagerGetrandompassword)
  .use(xAmzTargetSecretsmanagerGetresourcepolicy)
  .use(xAmzTargetSecretsmanagerGetsecretvalue)
  .use(xAmzTargetSecretsmanagerListsecretversionids)
  .use(xAmzTargetSecretsmanagerListsecrets)
  .use(xAmzTargetSecretsmanagerPutresourcepolicy)
  .use(xAmzTargetSecretsmanagerPutsecretvalue)
  .use(xAmzTargetSecretsmanagerRemoveregionsfromreplication)
  .use(xAmzTargetSecretsmanagerReplicatesecrettoregions)
  .use(xAmzTargetSecretsmanagerRestoresecret)
  .use(xAmzTargetSecretsmanagerRotatesecret)
  .use(xAmzTargetSecretsmanagerStopreplicationtoreplica)
  .use(xAmzTargetSecretsmanagerTagresource)
  .use(xAmzTargetSecretsmanagerUntagresource)
  .use(xAmzTargetSecretsmanagerUpdatesecret)
  .use(xAmzTargetSecretsmanagerUpdatesecretversionstage)
  .use(xAmzTargetSecretsmanagerValidateresourcepolicy)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
