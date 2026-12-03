import { Elysia } from 'elysia'
import { createnotificationrule } from './modules/createnotificationrule'
import { deletenotificationrule } from './modules/deletenotificationrule'
import { deletetarget } from './modules/deletetarget'
import { describenotificationrule } from './modules/describenotificationrule'
import { listeventtypes } from './modules/listeventtypes'
import { listnotificationrules } from './modules/listnotificationrules'
import { listtagsforresource } from './modules/listtagsforresource'
import { listtargets } from './modules/listtargets'
import { subscribe } from './modules/subscribe'
import { tagresource } from './modules/tagresource'
import { unsubscribe } from './modules/unsubscribe'
import { updatenotificationrule } from './modules/updatenotificationrule'

export const app = new Elysia()
  .use(createnotificationrule)
  .use(deletenotificationrule)
  .use(deletetarget)
  .use(describenotificationrule)
  .use(listeventtypes)
  .use(listnotificationrules)
  .use(listtagsforresource)
  .use(listtargets)
  .use(subscribe)
  .use(tagresource)
  .use(unsubscribe)
  .use(updatenotificationrule)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
