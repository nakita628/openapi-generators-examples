import { initTRPC } from '@trpc/server'
import { adminRouter } from './admin'
import { cRouter } from './c'
import { categoriesJsonRouter } from './categories-json'
import { categoriesRouter } from './categories'
import { directoryItemsJsonRouter } from './directory-items-json'
import { groupsJsonRouter } from './groups-json'
import { groupsRouter } from './groups'
import { invitesJsonRouter } from './invites-json'
import { latestJsonRouter } from './latest-json'
import { notificationsJsonRouter } from './notifications-json'
import { notificationsRouter } from './notifications'
import { postActionsJsonRouter } from './post-actions-json'
import { postsJsonRouter } from './posts-json'
import { postsRouter } from './posts'
import { searchJsonRouter } from './search-json'
import { sessionRouter } from './session'
import { siteJsonRouter } from './site-json'
import { tRouter } from './t'
import { tagRouter } from './tag'
import { tagGroupsJsonRouter } from './tag-groups-json'
import { tagGroupsRouter } from './tag-groups'
import { tagsJsonRouter } from './tags-json'
import { topJsonRouter } from './top-json'
import { topicsRouter } from './topics'
import { uRouter } from './u'
import { uploadsJsonRouter } from './uploads-json'
import { uploadsRouter } from './uploads'
import { userBadgesRouter } from './user-badges'
import { userActionsJsonRouter } from './user-actions-json'
import { userAvatarRouter } from './user-avatar'
import { usersJsonRouter } from './users-json'
import { usersRouter } from './users'

const t = initTRPC.create()

export const appRouter = t.router({
  admin: adminRouter,
  c: cRouter,
  categoriesJson: categoriesJsonRouter,
  categories: categoriesRouter,
  directoryItemsJson: directoryItemsJsonRouter,
  groupsJson: groupsJsonRouter,
  groups: groupsRouter,
  invitesJson: invitesJsonRouter,
  latestJson: latestJsonRouter,
  notificationsJson: notificationsJsonRouter,
  notifications: notificationsRouter,
  postActionsJson: postActionsJsonRouter,
  postsJson: postsJsonRouter,
  posts: postsRouter,
  searchJson: searchJsonRouter,
  session: sessionRouter,
  siteJson: siteJsonRouter,
  t: tRouter,
  tag: tagRouter,
  tagGroupsJson: tagGroupsJsonRouter,
  tagGroups: tagGroupsRouter,
  tagsJson: tagsJsonRouter,
  topJson: topJsonRouter,
  topics: topicsRouter,
  u: uRouter,
  uploadsJson: uploadsJsonRouter,
  uploads: uploadsRouter,
  userBadges: userBadgesRouter,
  userActionsJson: userActionsJsonRouter,
  userAvatar: userAvatarRouter,
  usersJson: usersJsonRouter,
  users: usersRouter,
})
