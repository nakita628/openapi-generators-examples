import { Elysia } from 'elysia'
import { accounts } from './modules/accounts'
import { api } from './modules/api'
import { archiveFiles } from './modules/archiveFiles'
import { chat } from './modules/chat'
import { contacts } from './modules/contacts'
import { groups } from './modules/groups'
import { h323 } from './modules/h323'
import { im } from './modules/im'
import { liveMeetings } from './modules/liveMeetings'
import { meetings } from './modules/meetings'
import { metrics } from './modules/metrics'
import { pastMeetings } from './modules/pastMeetings'
import { pastWebinars } from './modules/pastWebinars'
import { phone } from './modules/phone'
import { report } from './modules/report'
import { roles } from './modules/roles'
import { rooms } from './modules/rooms'
import { sipPhones } from './modules/sipPhones'
import { sipTrunk } from './modules/sipTrunk'
import { trackingFields } from './modules/trackingFields'
import { tsp } from './modules/tsp'
import { users } from './modules/users'
import { webinars } from './modules/webinars'

export const app = new Elysia()
  .use(accounts)
  .use(api)
  .use(archiveFiles)
  .use(chat)
  .use(contacts)
  .use(groups)
  .use(h323)
  .use(im)
  .use(liveMeetings)
  .use(meetings)
  .use(metrics)
  .use(pastMeetings)
  .use(pastWebinars)
  .use(phone)
  .use(report)
  .use(roles)
  .use(rooms)
  .use(sipPhones)
  .use(sipTrunk)
  .use(trackingFields)
  .use(tsp)
  .use(users)
  .use(webinars)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
