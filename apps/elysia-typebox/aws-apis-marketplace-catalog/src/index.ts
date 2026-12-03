import { Elysia } from 'elysia'
import { cancelchangesetCatalogChangesetid } from './modules/cancelchangesetCatalogChangesetid'
import { deleteresourcepolicyResourcearn } from './modules/deleteresourcepolicyResourcearn'
import { describechangesetCatalogChangesetid } from './modules/describechangesetCatalogChangesetid'
import { describeentityCatalogEntityid } from './modules/describeentityCatalogEntityid'
import { getresourcepolicyResourcearn } from './modules/getresourcepolicyResourcearn'
import { listchangesets } from './modules/listchangesets'
import { listentities } from './modules/listentities'
import { listtagsforresource } from './modules/listtagsforresource'
import { putresourcepolicy } from './modules/putresourcepolicy'
import { startchangeset } from './modules/startchangeset'
import { tagresource } from './modules/tagresource'
import { untagresource } from './modules/untagresource'

export const app = new Elysia()
  .use(cancelchangesetCatalogChangesetid)
  .use(deleteresourcepolicyResourcearn)
  .use(describechangesetCatalogChangesetid)
  .use(describeentityCatalogEntityid)
  .use(getresourcepolicyResourcearn)
  .use(listchangesets)
  .use(listentities)
  .use(listtagsforresource)
  .use(putresourcepolicy)
  .use(startchangeset)
  .use(tagresource)
  .use(untagresource)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
