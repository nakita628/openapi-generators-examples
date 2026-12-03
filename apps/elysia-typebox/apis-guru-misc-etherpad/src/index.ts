import { Elysia } from 'elysia'
import { appendchatmessage } from './modules/appendchatmessage'
import { appendtext } from './modules/appendtext'
import { checktoken } from './modules/checktoken'
import { copypad } from './modules/copypad'
import { copypadwithouthistory } from './modules/copypadwithouthistory'
import { createauthor } from './modules/createauthor'
import { createauthorifnotexistsfor } from './modules/createauthorifnotexistsfor'
import { creatediffhtml } from './modules/creatediffhtml'
import { creategroup } from './modules/creategroup'
import { creategroupifnotexistsfor } from './modules/creategroupifnotexistsfor'
import { creategrouppad } from './modules/creategrouppad'
import { createpad } from './modules/createpad'
import { createsession } from './modules/createsession'
import { deletegroup } from './modules/deletegroup'
import { deletepad } from './modules/deletepad'
import { deletesession } from './modules/deletesession'
import { getattributepool } from './modules/getattributepool'
import { getauthorname } from './modules/getauthorname'
import { getchathead } from './modules/getchathead'
import { getchathistory } from './modules/getchathistory'
import { gethtml } from './modules/gethtml'
import { getlastedited } from './modules/getlastedited'
import { getpadid } from './modules/getpadid'
import { getpublicstatus } from './modules/getpublicstatus'
import { getreadonlyid } from './modules/getreadonlyid'
import { getrevisionchangeset } from './modules/getrevisionchangeset'
import { getrevisionscount } from './modules/getrevisionscount'
import { getsavedrevisionscount } from './modules/getsavedrevisionscount'
import { getsessioninfo } from './modules/getsessioninfo'
import { getstats } from './modules/getstats'
import { gettext } from './modules/gettext'
import { listallgroups } from './modules/listallgroups'
import { listallpads } from './modules/listallpads'
import { listauthorsofpad } from './modules/listauthorsofpad'
import { listpads } from './modules/listpads'
import { listpadsofauthor } from './modules/listpadsofauthor'
import { listsavedrevisions } from './modules/listsavedrevisions'
import { listsessionsofauthor } from './modules/listsessionsofauthor'
import { listsessionsofgroup } from './modules/listsessionsofgroup'
import { movepad } from './modules/movepad'
import { padusers } from './modules/padusers'
import { paduserscount } from './modules/paduserscount'
import { restorerevision } from './modules/restorerevision'
import { saverevision } from './modules/saverevision'
import { sendclientsmessage } from './modules/sendclientsmessage'
import { sethtml } from './modules/sethtml'
import { setpublicstatus } from './modules/setpublicstatus'
import { settext } from './modules/settext'

export const app = new Elysia()
  .use(appendchatmessage)
  .use(appendtext)
  .use(checktoken)
  .use(copypad)
  .use(copypadwithouthistory)
  .use(createauthor)
  .use(createauthorifnotexistsfor)
  .use(creatediffhtml)
  .use(creategroup)
  .use(creategroupifnotexistsfor)
  .use(creategrouppad)
  .use(createpad)
  .use(createsession)
  .use(deletegroup)
  .use(deletepad)
  .use(deletesession)
  .use(getattributepool)
  .use(getauthorname)
  .use(getchathead)
  .use(getchathistory)
  .use(gethtml)
  .use(getlastedited)
  .use(getpadid)
  .use(getpublicstatus)
  .use(getreadonlyid)
  .use(getrevisionchangeset)
  .use(getrevisionscount)
  .use(getsavedrevisionscount)
  .use(getsessioninfo)
  .use(getstats)
  .use(gettext)
  .use(listallgroups)
  .use(listallpads)
  .use(listauthorsofpad)
  .use(listpads)
  .use(listpadsofauthor)
  .use(listsavedrevisions)
  .use(listsessionsofauthor)
  .use(listsessionsofgroup)
  .use(movepad)
  .use(padusers)
  .use(paduserscount)
  .use(restorerevision)
  .use(saverevision)
  .use(sendclientsmessage)
  .use(sethtml)
  .use(setpublicstatus)
  .use(settext)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
