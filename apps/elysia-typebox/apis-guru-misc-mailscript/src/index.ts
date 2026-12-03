import { Elysia } from 'elysia'
import { actions } from './modules/actions'
import { addresses } from './modules/addresses'
import { daemons } from './modules/daemons'
import { domains } from './modules/domains'
import { inputs } from './modules/inputs'
import { integrations } from './modules/integrations'
import { send } from './modules/send'
import { triggers } from './modules/triggers'
import { user } from './modules/user'
import { verifications } from './modules/verifications'
import { workflows } from './modules/workflows'
import { workspaces } from './modules/workspaces'

export const app = new Elysia()
  .use(actions)
  .use(addresses)
  .use(daemons)
  .use(domains)
  .use(inputs)
  .use(integrations)
  .use(send)
  .use(triggers)
  .use(user)
  .use(verifications)
  .use(workflows)
  .use(workspaces)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
