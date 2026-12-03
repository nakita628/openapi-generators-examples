import { Elysia } from 'elysia'
import { activity } from './modules/activity'
import { assets } from './modules/assets'
import { auth } from './modules/auth'
import { items } from './modules/items'
import { presets } from './modules/presets'
import { collections } from './modules/collections'
import { comments } from './modules/comments'
import { extensions } from './modules/extensions'
import { fields } from './modules/fields'
import { files } from './modules/files'
import { flows } from './modules/flows'
import { folders } from './modules/folders'
import { operations } from './modules/operations'
import { permissions } from './modules/permissions'
import { relations } from './modules/relations'
import { revisions } from './modules/revisions'
import { roles } from './modules/roles'
import { schema } from './modules/schema'
import { server } from './modules/server'
import { settings } from './modules/settings'
import { users } from './modules/users'
import { utils } from './modules/utils'
import { versions } from './modules/versions'

export const app = new Elysia()
  .use(activity)
  .use(assets)
  .use(auth)
  .use(items)
  .use(presets)
  .use(collections)
  .use(comments)
  .use(extensions)
  .use(fields)
  .use(files)
  .use(flows)
  .use(folders)
  .use(operations)
  .use(permissions)
  .use(relations)
  .use(revisions)
  .use(roles)
  .use(schema)
  .use(server)
  .use(settings)
  .use(users)
  .use(utils)
  .use(versions)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
