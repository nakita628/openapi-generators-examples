import { Elysia } from 'elysia'
import { noticeHtmlGz } from './modules/noticeHtmlGz'
import { assistant } from './modules/assistant'
import { bluetooth } from './modules/bluetooth'
import { configuredNetworks } from './modules/configuredNetworks'
import { connectWifi } from './modules/connectWifi'
import { eurekaInfo } from './modules/eurekaInfo'
import { forgetWifi } from './modules/forgetWifi'
import { getAppDeviceId } from './modules/getAppDeviceId'
import { iconPng } from './modules/iconPng'
import { offer } from './modules/offer'
import { reboot } from './modules/reboot'
import { scanResults } from './modules/scanResults'
import { scanWifi } from './modules/scanWifi'
import { setEurekaInfo } from './modules/setEurekaInfo'
import { supportedLocales } from './modules/supportedLocales'
import { supportedTimezones } from './modules/supportedTimezones'
import { testInternetDownloadSpeed } from './modules/testInternetDownloadSpeed'
import { userEq } from './modules/userEq'

export const app = new Elysia()
  .use(noticeHtmlGz)
  .use(assistant)
  .use(bluetooth)
  .use(configuredNetworks)
  .use(connectWifi)
  .use(eurekaInfo)
  .use(forgetWifi)
  .use(getAppDeviceId)
  .use(iconPng)
  .use(offer)
  .use(reboot)
  .use(scanResults)
  .use(scanWifi)
  .use(setEurekaInfo)
  .use(supportedLocales)
  .use(supportedTimezones)
  .use(testInternetDownloadSpeed)
  .use(userEq)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
