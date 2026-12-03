import { initTRPC } from '@trpc/server'
import { getOnboardingUrlRouter } from './get-onboarding-url'
import { getPciQuestionnaireUrlRouter } from './get-pci-questionnaire-url'

const t = initTRPC.create()

export const appRouter = t.router({
  getOnboardingUrl: getOnboardingUrlRouter,
  getPciQuestionnaireUrl: getPciQuestionnaireUrlRouter,
})
