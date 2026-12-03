import { Elysia } from 'elysia'
import { discoursePostEvent } from './modules/discoursePostEvent'
import { admin } from './modules/admin'
import { categoriesJson } from './modules/categoriesJson'
import { c } from './modules/c'
import { groups } from './modules/groups'
import { groupsJson } from './modules/groupsJson'
import { invitesJson } from './modules/invitesJson'
import { invites } from './modules/invites'
import { notificationsJson } from './modules/notificationsJson'
import { notifications } from './modules/notifications'
import { postsJson } from './modules/postsJson'
import { posts } from './modules/posts'
import { postActionsJson } from './modules/postActionsJson'
import { searchJson } from './modules/searchJson'
import { siteJson } from './modules/siteJson'
import { site } from './modules/site'
import { tagGroupsJson } from './modules/tagGroupsJson'
import { tagsJson } from './modules/tagsJson'
import { t } from './modules/t'
import { latestJson } from './modules/latestJson'
import { topJson } from './modules/topJson'
import { uploadsJson } from './modules/uploadsJson'
import { uploads } from './modules/uploads'
import { userBadgesJson } from './modules/userBadgesJson'
import { usersJson } from './modules/usersJson'
import { u } from './modules/u'
import { directoryItemsJson } from './modules/directoryItemsJson'
import { userAvatar } from './modules/userAvatar'
import { userActionsJson } from './modules/userActionsJson'
import { session } from './modules/session'

export const app = new Elysia()
  .use(discoursePostEvent)
  .use(admin)
  .use(categoriesJson)
  .use(c)
  .use(groups)
  .use(groupsJson)
  .use(invitesJson)
  .use(invites)
  .use(notificationsJson)
  .use(notifications)
  .use(postsJson)
  .use(posts)
  .use(postActionsJson)
  .use(searchJson)
  .use(siteJson)
  .use(site)
  .use(tagGroupsJson)
  .use(tagsJson)
  .use(t)
  .use(latestJson)
  .use(topJson)
  .use(uploadsJson)
  .use(uploads)
  .use(userBadgesJson)
  .use(usersJson)
  .use(u)
  .use(directoryItemsJson)
  .use(userAvatar)
  .use(userActionsJson)
  .use(session)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
