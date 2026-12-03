import { Elysia } from 'elysia'
import { admin } from './modules/admin'
import { c } from './modules/c'
import { categoriesJson } from './modules/categoriesJson'
import { directoryItemsJson } from './modules/directoryItemsJson'
import { groupsJson } from './modules/groupsJson'
import { groups } from './modules/groups'
import { invitesJson } from './modules/invitesJson'
import { latestJson } from './modules/latestJson'
import { notificationsJson } from './modules/notificationsJson'
import { notifications } from './modules/notifications'
import { postActionsJson } from './modules/postActionsJson'
import { postsJson } from './modules/postsJson'
import { posts } from './modules/posts'
import { searchJson } from './modules/searchJson'
import { session } from './modules/session'
import { siteJson } from './modules/siteJson'
import { t } from './modules/t'
import { tagGroupsJson } from './modules/tagGroupsJson'
import { tagsJson } from './modules/tagsJson'
import { topJson } from './modules/topJson'
import { u } from './modules/u'
import { uploadsJson } from './modules/uploadsJson'
import { uploads } from './modules/uploads'
import { userActionsJson } from './modules/userActionsJson'
import { userAvatar } from './modules/userAvatar'
import { usersJson } from './modules/usersJson'

export const app = new Elysia()
  .use(admin)
  .use(c)
  .use(categoriesJson)
  .use(directoryItemsJson)
  .use(groupsJson)
  .use(groups)
  .use(invitesJson)
  .use(latestJson)
  .use(notificationsJson)
  .use(notifications)
  .use(postActionsJson)
  .use(postsJson)
  .use(posts)
  .use(searchJson)
  .use(session)
  .use(siteJson)
  .use(t)
  .use(tagGroupsJson)
  .use(tagsJson)
  .use(topJson)
  .use(u)
  .use(uploadsJson)
  .use(uploads)
  .use(userActionsJson)
  .use(userAvatar)
  .use(usersJson)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
