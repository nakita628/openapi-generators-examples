import { Elysia } from 'elysia'
import { assessments } from './modules/assessments'
import { assessmentframeworks } from './modules/assessmentframeworks'
import { controls } from './modules/controls'
import { account } from './modules/account'
import { delegations } from './modules/delegations'
import { insights } from './modules/insights'
import { services } from './modules/services'
import { settings } from './modules/settings'
import { assessmentframeworksharerequestsRequesttype } from './modules/assessmentframeworksharerequestsRequesttype'
import { assessmentframeworksFrameworktype } from './modules/assessmentframeworksFrameworktype'
import { assessmentreports } from './modules/assessmentreports'
import { controlsControltype } from './modules/controlsControltype'
import { datasourcekeywordsSource } from './modules/datasourcekeywordsSource'
import { notifications } from './modules/notifications'
import { tags } from './modules/tags'
import { assessmentframeworksharerequests } from './modules/assessmentframeworksharerequests'

export const app = new Elysia()
  .use(assessments)
  .use(assessmentframeworks)
  .use(controls)
  .use(account)
  .use(delegations)
  .use(insights)
  .use(services)
  .use(settings)
  .use(assessmentframeworksharerequestsRequesttype)
  .use(assessmentframeworksFrameworktype)
  .use(assessmentreports)
  .use(controlsControltype)
  .use(datasourcekeywordsSource)
  .use(notifications)
  .use(tags)
  .use(assessmentframeworksharerequests)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
