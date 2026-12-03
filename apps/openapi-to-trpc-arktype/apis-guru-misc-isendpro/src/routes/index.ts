import { initTRPC } from '@trpc/server'
import { campagneRouter } from './campagne'
import { comptageRouter } from './comptage'
import { creditRouter } from './credit'
import { dellistenoireRouter } from './dellistenoire'
import { getlistenoireRouter } from './getlistenoire'
import { hlrRouter } from './hlr'
import { repertoireRouter } from './repertoire'
import { setlistenoireRouter } from './setlistenoire'
import { shortlinkRouter } from './shortlink'
import { smsRouter } from './sms'
import { smsmultiRouter } from './smsmulti'
import { subaccountRouter } from './subaccount'

const t = initTRPC.create()

export const appRouter = t.router({
  campagne: campagneRouter,
  comptage: comptageRouter,
  credit: creditRouter,
  dellistenoire: dellistenoireRouter,
  getlistenoire: getlistenoireRouter,
  hlr: hlrRouter,
  repertoire: repertoireRouter,
  setlistenoire: setlistenoireRouter,
  shortlink: shortlinkRouter,
  sms: smsRouter,
  smsmulti: smsmultiRouter,
  subaccount: subaccountRouter,
})
