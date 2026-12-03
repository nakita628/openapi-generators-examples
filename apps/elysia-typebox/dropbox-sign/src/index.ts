import { Elysia } from 'elysia'
import { apiKey } from './modules/apiKey'
import { account } from './modules/account'
import { apiApp } from './modules/apiApp'
import { bulkSendJob } from './modules/bulkSendJob'
import { document } from './modules/document'
import { embedded } from './modules/embedded'
import { fax } from './modules/fax'
import { faxLine } from './modules/faxLine'
import { oauth } from './modules/oauth'
import { report } from './modules/report'
import { signatureRequest } from './modules/signatureRequest'
import { team } from './modules/team'
import { template } from './modules/template'
import { unclaimedDraft } from './modules/unclaimedDraft'
import { webhooks } from './modules/webhooks'

export const app = new Elysia()
  .use(apiKey)
  .use(account)
  .use(apiApp)
  .use(bulkSendJob)
  .use(document)
  .use(embedded)
  .use(fax)
  .use(faxLine)
  .use(oauth)
  .use(report)
  .use(signatureRequest)
  .use(team)
  .use(template)
  .use(unclaimedDraft)
  .use(webhooks)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
