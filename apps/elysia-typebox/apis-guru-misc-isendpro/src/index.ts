import { Elysia } from 'elysia'
import { campagne } from './modules/campagne'
import { comptage } from './modules/comptage'
import { credit } from './modules/credit'
import { dellistenoire } from './modules/dellistenoire'
import { getlistenoire } from './modules/getlistenoire'
import { hlr } from './modules/hlr'
import { repertoire } from './modules/repertoire'
import { setlistenoire } from './modules/setlistenoire'
import { shortlink } from './modules/shortlink'
import { sms } from './modules/sms'
import { smsmulti } from './modules/smsmulti'
import { subaccount } from './modules/subaccount'

export const app = new Elysia()
  .use(campagne)
  .use(comptage)
  .use(credit)
  .use(dellistenoire)
  .use(getlistenoire)
  .use(hlr)
  .use(repertoire)
  .use(setlistenoire)
  .use(shortlink)
  .use(sms)
  .use(smsmulti)
  .use(subaccount)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
