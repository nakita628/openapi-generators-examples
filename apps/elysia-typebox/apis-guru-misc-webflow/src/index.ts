import { Elysia } from 'elysia'
import { appclients } from './modules/appclients'
import { assets } from './modules/assets'
import { datasets } from './modules/datasets'
import { deploymentenvironments } from './modules/deploymentenvironments'
import { documents } from './modules/documents'
import { logs } from './modules/logs'
import { models } from './modules/models'
import { organizations } from './modules/organizations'
import { paymentmethods } from './modules/paymentmethods'
import { plans } from './modules/plans'
import { predictions } from './modules/predictions'
import { profiles } from './modules/profiles'
import { secrets } from './modules/secrets'
import { signup } from './modules/signup'
import { transitions } from './modules/transitions'
import { users } from './modules/users'
import { workflows } from './modules/workflows'

export const app = new Elysia()
  .use(appclients)
  .use(assets)
  .use(datasets)
  .use(deploymentenvironments)
  .use(documents)
  .use(logs)
  .use(models)
  .use(organizations)
  .use(paymentmethods)
  .use(plans)
  .use(predictions)
  .use(profiles)
  .use(secrets)
  .use(signup)
  .use(transitions)
  .use(users)
  .use(workflows)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
