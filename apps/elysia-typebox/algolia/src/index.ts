import { Elysia } from 'elysia'
import { root } from './modules/root'
import { _1 } from './modules/1'
import { waitforapikey } from './modules/waitforapikey'
import { waitfortask } from './modules/waitfortask'
import { waitforapptask } from './modules/waitforapptask'
import { browseobjects } from './modules/browseobjects'
import { generatesecuredapikey } from './modules/generatesecuredapikey'
import { accountcopyindex } from './modules/accountcopyindex'
import { replaceallobjects } from './modules/replaceallobjects'
import { replaceallobjectswithtransformation } from './modules/replaceallobjectswithtransformation'
import { chunkedbatch } from './modules/chunkedbatch'
import { saveobjects } from './modules/saveobjects'
import { saveobjectswithtransformation } from './modules/saveobjectswithtransformation'
import { deleteobjects } from './modules/deleteobjects'
import { partialupdateobjects } from './modules/partialupdateobjects'
import { partialupdateobjectswithtransformation } from './modules/partialupdateobjectswithtransformation'
import { indexexists } from './modules/indexexists'
import { setclientapikey } from './modules/setclientapikey'

export const app = new Elysia()
  .use(root)
  .use(_1)
  .use(waitforapikey)
  .use(waitfortask)
  .use(waitforapptask)
  .use(browseobjects)
  .use(generatesecuredapikey)
  .use(accountcopyindex)
  .use(replaceallobjects)
  .use(replaceallobjectswithtransformation)
  .use(chunkedbatch)
  .use(saveobjects)
  .use(saveobjectswithtransformation)
  .use(deleteobjects)
  .use(partialupdateobjects)
  .use(partialupdateobjectswithtransformation)
  .use(indexexists)
  .use(setclientapikey)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
