import { Elysia } from 'elysia'
import { achmeainsurancecontracts } from './modules/achmeainsurancecontracts'
import { aowdate } from './modules/aowdate'
import { applications } from './modules/applications'
import { chamberofcommerce } from './modules/chamberofcommerce'
import { datanewbusiness } from './modules/datanewbusiness'
import { locationservices } from './modules/locationservices'
import { providers } from './modules/providers'
import { qwoater } from './modules/qwoater'
import { rdwservices } from './modules/rdwservices'
import { user } from './modules/user'
import { users } from './modules/users'
import { wageprojection } from './modules/wageprojection'

export const app = new Elysia()
  .use(achmeainsurancecontracts)
  .use(aowdate)
  .use(applications)
  .use(chamberofcommerce)
  .use(datanewbusiness)
  .use(locationservices)
  .use(providers)
  .use(qwoater)
  .use(rdwservices)
  .use(user)
  .use(users)
  .use(wageprojection)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
