import { Elysia } from 'elysia'
import { authn } from './modules/authn'
import { authnK8s } from './modules/authnK8s'
import { authnLdap } from './modules/authnLdap'
import { authnIam } from './modules/authnIam'
import { authnAzure } from './modules/authnAzure'
import { authnGcp } from './modules/authnGcp'
import { authnOidc } from './modules/authnOidc'
import { authnJwt } from './modules/authnJwt'
import { root } from './modules/root'
import { whoami } from './modules/whoami'
import { status } from './modules/status'
import { authenticators } from './modules/authenticators'
import { health } from './modules/health'
import { remoteHealth } from './modules/remoteHealth'
import { info } from './modules/info'
import { secrets } from './modules/secrets'
import { policies } from './modules/policies'
import { roles } from './modules/roles'
import { resources } from './modules/resources'
import { hostFactoryTokens } from './modules/hostFactoryTokens'
import { hostFactories } from './modules/hostFactories'
import { publicKeys } from './modules/publicKeys'
import { ca } from './modules/ca'

export const app = new Elysia()
  .use(authn)
  .use(authnK8s)
  .use(authnLdap)
  .use(authnIam)
  .use(authnAzure)
  .use(authnGcp)
  .use(authnOidc)
  .use(authnJwt)
  .use(root)
  .use(whoami)
  .use(status)
  .use(authenticators)
  .use(health)
  .use(remoteHealth)
  .use(info)
  .use(secrets)
  .use(policies)
  .use(roles)
  .use(resources)
  .use(hostFactoryTokens)
  .use(hostFactories)
  .use(publicKeys)
  .use(ca)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
