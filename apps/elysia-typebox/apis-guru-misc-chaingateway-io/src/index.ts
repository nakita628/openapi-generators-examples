import { Elysia } from 'elysia'
import { clearaddress } from './modules/clearaddress'
import { deleteaddress } from './modules/deleteaddress'
import { exportaddress } from './modules/exportaddress'
import { getblock } from './modules/getblock'
import { getethereumbalance } from './modules/getethereumbalance'
import { getexchangerate } from './modules/getexchangerate'
import { getgasprice } from './modules/getgasprice'
import { getlastblocknumber } from './modules/getlastblocknumber'
import { gettoken } from './modules/gettoken'
import { gettokenbalance } from './modules/gettokenbalance'
import { gettransactions } from './modules/gettransactions'
import { importaddress } from './modules/importaddress'
import { listaddresses } from './modules/listaddresses'
import { listfailedipns } from './modules/listfailedipns'
import { listsubscribedaddresses } from './modules/listsubscribedaddresses'
import { newaddress } from './modules/newaddress'
import { resendfailedipn } from './modules/resendfailedipn'
import { sendethereum } from './modules/sendethereum'
import { sendtoken } from './modules/sendtoken'
import { subscribeaddress } from './modules/subscribeaddress'
import { unsubscribeaddress } from './modules/unsubscribeaddress'

export const app = new Elysia()
  .use(clearaddress)
  .use(deleteaddress)
  .use(exportaddress)
  .use(getblock)
  .use(getethereumbalance)
  .use(getexchangerate)
  .use(getgasprice)
  .use(getlastblocknumber)
  .use(gettoken)
  .use(gettokenbalance)
  .use(gettransactions)
  .use(importaddress)
  .use(listaddresses)
  .use(listfailedipns)
  .use(listsubscribedaddresses)
  .use(newaddress)
  .use(resendfailedipn)
  .use(sendethereum)
  .use(sendtoken)
  .use(subscribeaddress)
  .use(unsubscribeaddress)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
