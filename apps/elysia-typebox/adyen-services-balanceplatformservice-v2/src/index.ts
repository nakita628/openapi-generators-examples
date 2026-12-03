import { Elysia } from 'elysia'
import { accountholders } from './modules/accountholders'
import { balanceaccounts } from './modules/balanceaccounts'
import { balanceplatforms } from './modules/balanceplatforms'
import { cardorders } from './modules/cardorders'
import { grantaccounts } from './modules/grantaccounts'
import { grantoffers } from './modules/grantoffers'
import { networktokens } from './modules/networktokens'
import { paymentinstrumentgroups } from './modules/paymentinstrumentgroups'
import { paymentinstruments } from './modules/paymentinstruments'
import { pins } from './modules/pins'
import { publickey } from './modules/publickey'
import { registereddevices } from './modules/registereddevices'
import { transactionrules } from './modules/transactionrules'
import { transferroutes } from './modules/transferroutes'
import { validatebankaccountidentification } from './modules/validatebankaccountidentification'
import { mandates } from './modules/mandates'
import { scaassociations } from './modules/scaassociations'
import { scadevices } from './modules/scadevices'

export const app = new Elysia()
  .use(accountholders)
  .use(balanceaccounts)
  .use(balanceplatforms)
  .use(cardorders)
  .use(grantaccounts)
  .use(grantoffers)
  .use(networktokens)
  .use(paymentinstrumentgroups)
  .use(paymentinstruments)
  .use(pins)
  .use(publickey)
  .use(registereddevices)
  .use(transactionrules)
  .use(transferroutes)
  .use(validatebankaccountidentification)
  .use(mandates)
  .use(scaassociations)
  .use(scadevices)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
