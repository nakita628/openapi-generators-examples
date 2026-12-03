import { Elysia } from 'elysia'
import { account } from './modules/account'
import { activity } from './modules/activity'
import { emailLists } from './modules/emailLists'
import { email } from './modules/email'
import { forms } from './modules/forms'
import { notifications } from './modules/notifications'
import { recipients } from './modules/recipients'
import { resources } from './modules/resources'
import { shares } from './modules/shares'
import { sshKeys } from './modules/sshKeys'
import { users } from './modules/users'
import { webhooks } from './modules/webhooks'

export const app = new Elysia()
  .use(account)
  .use(activity)
  .use(emailLists)
  .use(email)
  .use(forms)
  .use(notifications)
  .use(recipients)
  .use(resources)
  .use(shares)
  .use(sshKeys)
  .use(users)
  .use(webhooks)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
