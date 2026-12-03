import { Elysia } from 'elysia'
import { root } from './modules/root'
import { async } from './modules/async'
import { blogs } from './modules/blogs'
import { cache } from './modules/cache'
import { commissions } from './modules/commissions'
import { continuousProjects } from './modules/continuousProjects'
import { corporate } from './modules/corporate'
import { corporates } from './modules/corporates'
import { deleteAccount } from './modules/deleteAccount'
import { documents } from './modules/documents'
import { downgradeProofreader } from './modules/downgradeProofreader'
import { earnings } from './modules/earnings'
import { formats } from './modules/formats'
import { freezeAccount } from './modules/freezeAccount'
import { glossary } from './modules/glossary'
import { integrations } from './modules/integrations'
import { invitation } from './modules/invitation'
import { languages } from './modules/languages'
import { location } from './modules/location'
import { makeProofreader } from './modules/makeProofreader'
import { me } from './modules/me'
import { ml } from './modules/ml'
import { notifications } from './modules/notifications'
import { pam } from './modules/pam'
import { password } from './modules/password'
import { payment } from './modules/payment'
import { permissions } from './modules/permissions'
import { profilePicture } from './modules/profilePicture'
import { projects } from './modules/projects'
import { reports } from './modules/reports'
import { resendEmailConfirmation } from './modules/resendEmailConfirmation'
import { responsivity } from './modules/responsivity'
import { search } from './modules/search'
import { stats } from './modules/stats'
import { strings } from './modules/strings'
import { styleguide } from './modules/styleguide'
import { surveys } from './modules/surveys'
import { swagger } from './modules/swagger'
import { token } from './modules/token'
import { unfreezeAccount } from './modules/unfreezeAccount'
import { userGroups } from './modules/userGroups'
import { users } from './modules/users'
import { approve } from './modules/approve'
import { reject } from './modules/reject'
import { suspend } from './modules/suspend'

export const app = new Elysia()
  .use(root)
  .use(async)
  .use(blogs)
  .use(cache)
  .use(commissions)
  .use(continuousProjects)
  .use(corporate)
  .use(corporates)
  .use(deleteAccount)
  .use(documents)
  .use(downgradeProofreader)
  .use(earnings)
  .use(formats)
  .use(freezeAccount)
  .use(glossary)
  .use(integrations)
  .use(invitation)
  .use(languages)
  .use(location)
  .use(makeProofreader)
  .use(me)
  .use(ml)
  .use(notifications)
  .use(pam)
  .use(password)
  .use(payment)
  .use(permissions)
  .use(profilePicture)
  .use(projects)
  .use(reports)
  .use(resendEmailConfirmation)
  .use(responsivity)
  .use(search)
  .use(stats)
  .use(strings)
  .use(styleguide)
  .use(surveys)
  .use(swagger)
  .use(token)
  .use(unfreezeAccount)
  .use(userGroups)
  .use(users)
  .use(approve)
  .use(reject)
  .use(suspend)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
