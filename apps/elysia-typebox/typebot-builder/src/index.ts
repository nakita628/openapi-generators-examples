import { Elysia } from 'elysia'
import { v1 } from './modules/v1'
import { typebots } from './modules/typebots'
import { emails } from './modules/emails'
import { mock } from './modules/mock'
import { s3 } from './modules/s3'
import { v3 } from './modules/v3'
import { credentials } from './modules/credentials'
import { resend } from './modules/resend'
import { oauth } from './modules/oauth'
import { stripe } from './modules/stripe'

export const app = new Elysia()
  .use(v1)
  .use(typebots)
  .use(emails)
  .use(mock)
  .use(s3)
  .use(v3)
  .use(credentials)
  .use(resend)
  .use(oauth)
  .use(stripe)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
