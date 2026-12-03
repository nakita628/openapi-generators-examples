import { initTRPC } from '@trpc/server'
import { accountRouter } from './account'
import { authorizationRouter } from './authorization'
import { btRouter } from './bt'
import { checkSubscriptionRouter } from './check-subscription'
import { configRouter } from './config'
import { eeBtRouter } from './ee-bt'
import { eeRouter } from './ee'
import { itemsRouter } from './items'
import { itvRouter } from './itv'
import { listsRouter } from './lists'
import { pageRouter } from './page'
import { plansRouter } from './plans'
import { registerRouter } from './register'
import { requestPasswordResetRouter } from './request-password-reset'
import { resetPasswordRouter } from './reset-password'
import { samsungPreviewRouter } from './samsung-preview'
import { schedulesRouter } from './schedules'
import { searchRouter } from './search'
import { verifyEmailRouter } from './verify-email'

const t = initTRPC.create()

export const appRouter = t.router({
  account: accountRouter,
  authorization: authorizationRouter,
  bt: btRouter,
  checkSubscription: checkSubscriptionRouter,
  config: configRouter,
  eeBt: eeBtRouter,
  ee: eeRouter,
  items: itemsRouter,
  itv: itvRouter,
  lists: listsRouter,
  page: pageRouter,
  plans: plansRouter,
  register: registerRouter,
  requestPasswordReset: requestPasswordResetRouter,
  resetPassword: resetPasswordRouter,
  samsungPreview: samsungPreviewRouter,
  schedules: schedulesRouter,
  search: searchRouter,
  verifyEmail: verifyEmailRouter,
})
