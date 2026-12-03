import { Elysia } from 'elysia'
import { authenticators } from './modules/authenticators'
import { authnAzure } from './modules/authnAzure'
import { authnGcp } from './modules/authnGcp'
import { authnIam } from './modules/authnIam'
import { authnJwt } from './modules/authnJwt'
import { authnK8s } from './modules/authnK8s'
import { authnLdap } from './modules/authnLdap'
import { authnOidc } from './modules/authnOidc'
import { authn } from './modules/authn'
import { ca } from './modules/ca'
import { health } from './modules/health'
import { hostFactories } from './modules/hostFactories'
import { hostFactoryTokens } from './modules/hostFactoryTokens'
import { info } from './modules/info'
import { policies } from './modules/policies'
import { publicKeys } from './modules/publicKeys'
import { remoteHealth } from './modules/remoteHealth'
import { resources } from './modules/resources'
import { roles } from './modules/roles'
import { secrets } from './modules/secrets'
import { whoami } from './modules/whoami'
import { root } from './modules/root'
import { status } from './modules/status'

export const app = new Elysia()
  .use(authenticators)
  .use(authnAzure)
  .use(authnGcp)
  .use(authnIam)
  .use(authnJwt)
  .use(authnK8s)
  .use(authnLdap)
  .use(authnOidc)
  .use(authn)
  .use(ca)
  .use(health)
  .use(hostFactories)
  .use(hostFactoryTokens)
  .use(info)
  .use(policies)
  .use(publicKeys)
  .use(remoteHealth)
  .use(resources)
  .use(roles)
  .use(secrets)
  .use(whoami)
  .use(root)
  .use(status)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
