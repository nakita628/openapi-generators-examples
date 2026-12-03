import { Elysia } from 'elysia'
import { config } from './modules/config'
import { discord } from './modules/discord'
import { slack } from './modules/slack'
import { sns } from './modules/sns'
import { topic } from './modules/topic'
import { twilio } from './modules/twilio'

export const app = new Elysia().use(config).use(discord).use(slack).use(sns).use(topic).use(twilio)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
