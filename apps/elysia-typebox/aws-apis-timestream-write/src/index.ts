import { Elysia } from 'elysia'
import { xAmzTargetTimestream20181101Createbatchloadtask } from './modules/xAmzTargetTimestream20181101Createbatchloadtask'
import { xAmzTargetTimestream20181101Createdatabase } from './modules/xAmzTargetTimestream20181101Createdatabase'
import { xAmzTargetTimestream20181101Createtable } from './modules/xAmzTargetTimestream20181101Createtable'
import { xAmzTargetTimestream20181101Deletedatabase } from './modules/xAmzTargetTimestream20181101Deletedatabase'
import { xAmzTargetTimestream20181101Deletetable } from './modules/xAmzTargetTimestream20181101Deletetable'
import { xAmzTargetTimestream20181101Describebatchloadtask } from './modules/xAmzTargetTimestream20181101Describebatchloadtask'
import { xAmzTargetTimestream20181101Describedatabase } from './modules/xAmzTargetTimestream20181101Describedatabase'
import { xAmzTargetTimestream20181101Describeendpoints } from './modules/xAmzTargetTimestream20181101Describeendpoints'
import { xAmzTargetTimestream20181101Describetable } from './modules/xAmzTargetTimestream20181101Describetable'
import { xAmzTargetTimestream20181101Listbatchloadtasks } from './modules/xAmzTargetTimestream20181101Listbatchloadtasks'
import { xAmzTargetTimestream20181101Listdatabases } from './modules/xAmzTargetTimestream20181101Listdatabases'
import { xAmzTargetTimestream20181101Listtables } from './modules/xAmzTargetTimestream20181101Listtables'
import { xAmzTargetTimestream20181101Listtagsforresource } from './modules/xAmzTargetTimestream20181101Listtagsforresource'
import { xAmzTargetTimestream20181101Resumebatchloadtask } from './modules/xAmzTargetTimestream20181101Resumebatchloadtask'
import { xAmzTargetTimestream20181101Tagresource } from './modules/xAmzTargetTimestream20181101Tagresource'
import { xAmzTargetTimestream20181101Untagresource } from './modules/xAmzTargetTimestream20181101Untagresource'
import { xAmzTargetTimestream20181101Updatedatabase } from './modules/xAmzTargetTimestream20181101Updatedatabase'
import { xAmzTargetTimestream20181101Updatetable } from './modules/xAmzTargetTimestream20181101Updatetable'
import { xAmzTargetTimestream20181101Writerecords } from './modules/xAmzTargetTimestream20181101Writerecords'

export const app = new Elysia()
  .use(xAmzTargetTimestream20181101Createbatchloadtask)
  .use(xAmzTargetTimestream20181101Createdatabase)
  .use(xAmzTargetTimestream20181101Createtable)
  .use(xAmzTargetTimestream20181101Deletedatabase)
  .use(xAmzTargetTimestream20181101Deletetable)
  .use(xAmzTargetTimestream20181101Describebatchloadtask)
  .use(xAmzTargetTimestream20181101Describedatabase)
  .use(xAmzTargetTimestream20181101Describeendpoints)
  .use(xAmzTargetTimestream20181101Describetable)
  .use(xAmzTargetTimestream20181101Listbatchloadtasks)
  .use(xAmzTargetTimestream20181101Listdatabases)
  .use(xAmzTargetTimestream20181101Listtables)
  .use(xAmzTargetTimestream20181101Listtagsforresource)
  .use(xAmzTargetTimestream20181101Resumebatchloadtask)
  .use(xAmzTargetTimestream20181101Tagresource)
  .use(xAmzTargetTimestream20181101Untagresource)
  .use(xAmzTargetTimestream20181101Updatedatabase)
  .use(xAmzTargetTimestream20181101Updatetable)
  .use(xAmzTargetTimestream20181101Writerecords)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
