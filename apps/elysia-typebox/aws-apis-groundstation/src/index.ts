import { Elysia } from 'elysia'
import { contact } from './modules/contact'
import { config } from './modules/config'
import { dataflowendpointgroup } from './modules/dataflowendpointgroup'
import { ephemeris } from './modules/ephemeris'
import { missionprofile } from './modules/missionprofile'
import { agent } from './modules/agent'
import { minuteUsage } from './modules/minuteUsage'
import { satellite } from './modules/satellite'
import { contacts } from './modules/contacts'
import { ephemerides } from './modules/ephemerides'
import { groundstation } from './modules/groundstation'
import { tags } from './modules/tags'

export const app = new Elysia()
  .use(contact)
  .use(config)
  .use(dataflowendpointgroup)
  .use(ephemeris)
  .use(missionprofile)
  .use(agent)
  .use(minuteUsage)
  .use(satellite)
  .use(contacts)
  .use(ephemerides)
  .use(groundstation)
  .use(tags)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
