import { Elysia } from 'elysia'
import { apps } from './modules/apps'
import { customGateway } from './modules/customGateway'
import { developeraccounts } from './modules/developeraccounts'
import { developers } from './modules/developers'
import { events } from './modules/events'
import { files } from './modules/files'
import { markets } from './modules/markets'
import { ownership } from './modules/ownership'
import { permission } from './modules/permission'
import { reviews } from './modules/reviews'
import { stats } from './modules/stats'
import { stripeGateway } from './modules/stripeGateway'
import { transactions } from './modules/transactions'
import { useraccounts } from './modules/useraccounts'
import { users } from './modules/users'

export const app = new Elysia()
  .use(apps)
  .use(customGateway)
  .use(developeraccounts)
  .use(developers)
  .use(events)
  .use(files)
  .use(markets)
  .use(ownership)
  .use(permission)
  .use(reviews)
  .use(stats)
  .use(stripeGateway)
  .use(transactions)
  .use(useraccounts)
  .use(users)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
