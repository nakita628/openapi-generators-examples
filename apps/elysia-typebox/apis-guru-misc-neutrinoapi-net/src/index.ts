import { Elysia } from 'elysia'
import { badWordFilter } from './modules/badWordFilter'
import { binListDownload } from './modules/binListDownload'
import { binLookup } from './modules/binLookup'
import { browserBot } from './modules/browserBot'
import { convert } from './modules/convert'
import { emailValidate } from './modules/emailValidate'
import { emailVerify } from './modules/emailVerify'
import { geocodeAddress } from './modules/geocodeAddress'
import { geocodeReverse } from './modules/geocodeReverse'
import { hlrLookup } from './modules/hlrLookup'
import { hostReputation } from './modules/hostReputation'
import { htmlClean } from './modules/htmlClean'
import { htmlRender } from './modules/htmlRender'
import { imageResize } from './modules/imageResize'
import { imageWatermark } from './modules/imageWatermark'
import { ipBlocklist } from './modules/ipBlocklist'
import { ipBlocklistDownload } from './modules/ipBlocklistDownload'
import { ipInfo } from './modules/ipInfo'
import { ipProbe } from './modules/ipProbe'
import { phonePlayback } from './modules/phonePlayback'
import { phoneValidate } from './modules/phoneValidate'
import { phoneVerify } from './modules/phoneVerify'
import { qrCode } from './modules/qrCode'
import { smsVerify } from './modules/smsVerify'
import { uaLookup } from './modules/uaLookup'
import { urlInfo } from './modules/urlInfo'
import { verifySecurityCode } from './modules/verifySecurityCode'

export const app = new Elysia()
  .use(badWordFilter)
  .use(binListDownload)
  .use(binLookup)
  .use(browserBot)
  .use(convert)
  .use(emailValidate)
  .use(emailVerify)
  .use(geocodeAddress)
  .use(geocodeReverse)
  .use(hlrLookup)
  .use(hostReputation)
  .use(htmlClean)
  .use(htmlRender)
  .use(imageResize)
  .use(imageWatermark)
  .use(ipBlocklist)
  .use(ipBlocklistDownload)
  .use(ipInfo)
  .use(ipProbe)
  .use(phonePlayback)
  .use(phoneValidate)
  .use(phoneVerify)
  .use(qrCode)
  .use(smsVerify)
  .use(uaLookup)
  .use(urlInfo)
  .use(verifySecurityCode)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
