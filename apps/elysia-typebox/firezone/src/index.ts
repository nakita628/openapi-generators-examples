import { Elysia } from 'elysia'
import { groups } from './modules/groups'
import { actors } from './modules/actors'
import { clients } from './modules/clients'
import { sites } from './modules/sites'
import { santaPostureProviders } from './modules/santaPostureProviders'
import { githubAuthProviders } from './modules/githubAuthProviders'
import { postureFields } from './modules/postureFields'
import { oidcAuthProviders } from './modules/oidcAuthProviders'
import { sentinelonePostureProviders } from './modules/sentinelonePostureProviders'
import { emailOtpAuthProviders } from './modules/emailOtpAuthProviders'
import { entraAuthProviders } from './modules/entraAuthProviders'
import { iruPostureProviders } from './modules/iruPostureProviders'
import { googleAuthProviders } from './modules/googleAuthProviders'
import { policies } from './modules/policies'
import { intunePostureProviders } from './modules/intunePostureProviders'
import { x509AuthProvider } from './modules/x509AuthProvider'
import { resources } from './modules/resources'
import { sentineloneDevices } from './modules/sentineloneDevices'
import { oktaAuthProviders } from './modules/oktaAuthProviders'
import { intuneDevices } from './modules/intuneDevices'
import { sophosPostureProviders } from './modules/sophosPostureProviders'
import { defenderPostureProviders } from './modules/defenderPostureProviders'
import { googleDirectories } from './modules/googleDirectories'
import { santaDevices } from './modules/santaDevices'
import { entraDirectories } from './modules/entraDirectories'
import { account } from './modules/account'
import { sophosDevices } from './modules/sophosDevices'
import { iruDevices } from './modules/iruDevices'
import { oktaDirectories } from './modules/oktaDirectories'
import { logs } from './modules/logs'
import { defenderDevices } from './modules/defenderDevices'

export const app = new Elysia()
  .use(groups)
  .use(actors)
  .use(clients)
  .use(sites)
  .use(santaPostureProviders)
  .use(githubAuthProviders)
  .use(postureFields)
  .use(oidcAuthProviders)
  .use(sentinelonePostureProviders)
  .use(emailOtpAuthProviders)
  .use(entraAuthProviders)
  .use(iruPostureProviders)
  .use(googleAuthProviders)
  .use(policies)
  .use(intunePostureProviders)
  .use(x509AuthProvider)
  .use(resources)
  .use(sentineloneDevices)
  .use(oktaAuthProviders)
  .use(intuneDevices)
  .use(sophosPostureProviders)
  .use(defenderPostureProviders)
  .use(googleDirectories)
  .use(santaDevices)
  .use(entraDirectories)
  .use(account)
  .use(sophosDevices)
  .use(iruDevices)
  .use(oktaDirectories)
  .use(logs)
  .use(defenderDevices)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
