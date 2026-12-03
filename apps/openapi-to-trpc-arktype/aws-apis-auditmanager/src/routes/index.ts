import { initTRPC } from '@trpc/server'
import { assessmentsRouter } from './assessments'
import { assessmentFrameworksRouter } from './assessment-frameworks'
import { controlsRouter } from './controls'
import { assessmentFrameworkShareRequestsRouter } from './assessment-framework-share-requests'
import { accountRouter } from './account'
import { delegationsRouter } from './delegations'
import { insightsRouter } from './insights'
import { servicesRouter } from './services'
import { settingsRouter } from './settings'
import { assessmentFrameworkShareRequestsRequestTypeRouter } from './assessment-framework-share-requests-request-type'
import { assessmentFrameworksFrameworkTypeRouter } from './assessment-frameworks-framework-type'
import { assessmentReportsRouter } from './assessment-reports'
import { controlsControlTypeRouter } from './controls-control-type'
import { dataSourceKeywordsSourceRouter } from './data-source-keywords-source'
import { notificationsRouter } from './notifications'
import { tagsRouter } from './tags'

const t = initTRPC.create()

export const appRouter = t.router({
  assessments: assessmentsRouter,
  assessmentFrameworks: assessmentFrameworksRouter,
  controls: controlsRouter,
  assessmentFrameworkShareRequests: assessmentFrameworkShareRequestsRouter,
  account: accountRouter,
  delegations: delegationsRouter,
  insights: insightsRouter,
  services: servicesRouter,
  settings: settingsRouter,
  assessmentFrameworkShareRequestsRequestType: assessmentFrameworkShareRequestsRequestTypeRouter,
  assessmentFrameworksFrameworkType: assessmentFrameworksFrameworkTypeRouter,
  assessmentReports: assessmentReportsRouter,
  controlsControlType: controlsControlTypeRouter,
  dataSourceKeywordsSource: dataSourceKeywordsSourceRouter,
  notifications: notificationsRouter,
  tags: tagsRouter,
})
