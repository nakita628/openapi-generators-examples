import { Elysia } from 'elysia'
import { createpathway } from './modules/createpathway'
import { findinteractions } from './modules/findinteractions'
import { findpathwaysbyliterature } from './modules/findpathwaysbyliterature'
import { findpathwaysbytext } from './modules/findpathwaysbytext'
import { findpathwaysbyxref } from './modules/findpathwaysbyxref'
import { getcoloredpathway } from './modules/getcoloredpathway'
import { getcurationtaghistory } from './modules/getcurationtaghistory'
import { getcurationtags } from './modules/getcurationtags'
import { getcurationtagsbyname } from './modules/getcurationtagsbyname'
import { getontologytermsbypathway } from './modules/getontologytermsbypathway'
import { getpathway } from './modules/getpathway'
import { getpathwayas } from './modules/getpathwayas'
import { getpathwayhistory } from './modules/getpathwayhistory'
import { getpathwayinfo } from './modules/getpathwayinfo'
import { getpathwaysbyontologyterm } from './modules/getpathwaysbyontologyterm'
import { getpathwaysbyparentontologyterm } from './modules/getpathwaysbyparentontologyterm'
import { getrecentchanges } from './modules/getrecentchanges'
import { getuserbyorcid } from './modules/getuserbyorcid'
import { getxreflist } from './modules/getxreflist'
import { listorganisms } from './modules/listorganisms'
import { listpathways } from './modules/listpathways'
import { login } from './modules/login'
import { removecurationtag } from './modules/removecurationtag'
import { removeontologytag } from './modules/removeontologytag'
import { savecurationtag } from './modules/savecurationtag'
import { saveontologytag } from './modules/saveontologytag'
import { updatepathway } from './modules/updatepathway'

export const app = new Elysia()
  .use(createpathway)
  .use(findinteractions)
  .use(findpathwaysbyliterature)
  .use(findpathwaysbytext)
  .use(findpathwaysbyxref)
  .use(getcoloredpathway)
  .use(getcurationtaghistory)
  .use(getcurationtags)
  .use(getcurationtagsbyname)
  .use(getontologytermsbypathway)
  .use(getpathway)
  .use(getpathwayas)
  .use(getpathwayhistory)
  .use(getpathwayinfo)
  .use(getpathwaysbyontologyterm)
  .use(getpathwaysbyparentontologyterm)
  .use(getrecentchanges)
  .use(getuserbyorcid)
  .use(getxreflist)
  .use(listorganisms)
  .use(listpathways)
  .use(login)
  .use(removecurationtag)
  .use(removeontologytag)
  .use(savecurationtag)
  .use(saveontologytag)
  .use(updatepathway)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
