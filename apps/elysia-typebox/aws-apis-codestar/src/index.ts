import { Elysia } from 'elysia'
import { xAmzTargetCodestar20170419Associateteammember } from './modules/xAmzTargetCodestar20170419Associateteammember'
import { xAmzTargetCodestar20170419Createproject } from './modules/xAmzTargetCodestar20170419Createproject'
import { xAmzTargetCodestar20170419Createuserprofile } from './modules/xAmzTargetCodestar20170419Createuserprofile'
import { xAmzTargetCodestar20170419Deleteproject } from './modules/xAmzTargetCodestar20170419Deleteproject'
import { xAmzTargetCodestar20170419Deleteuserprofile } from './modules/xAmzTargetCodestar20170419Deleteuserprofile'
import { xAmzTargetCodestar20170419Describeproject } from './modules/xAmzTargetCodestar20170419Describeproject'
import { xAmzTargetCodestar20170419Describeuserprofile } from './modules/xAmzTargetCodestar20170419Describeuserprofile'
import { xAmzTargetCodestar20170419Disassociateteammember } from './modules/xAmzTargetCodestar20170419Disassociateteammember'
import { xAmzTargetCodestar20170419Listprojects } from './modules/xAmzTargetCodestar20170419Listprojects'
import { xAmzTargetCodestar20170419Listresources } from './modules/xAmzTargetCodestar20170419Listresources'
import { xAmzTargetCodestar20170419Listtagsforproject } from './modules/xAmzTargetCodestar20170419Listtagsforproject'
import { xAmzTargetCodestar20170419Listteammembers } from './modules/xAmzTargetCodestar20170419Listteammembers'
import { xAmzTargetCodestar20170419Listuserprofiles } from './modules/xAmzTargetCodestar20170419Listuserprofiles'
import { xAmzTargetCodestar20170419Tagproject } from './modules/xAmzTargetCodestar20170419Tagproject'
import { xAmzTargetCodestar20170419Untagproject } from './modules/xAmzTargetCodestar20170419Untagproject'
import { xAmzTargetCodestar20170419Updateproject } from './modules/xAmzTargetCodestar20170419Updateproject'
import { xAmzTargetCodestar20170419Updateteammember } from './modules/xAmzTargetCodestar20170419Updateteammember'
import { xAmzTargetCodestar20170419Updateuserprofile } from './modules/xAmzTargetCodestar20170419Updateuserprofile'

export const app = new Elysia()
  .use(xAmzTargetCodestar20170419Associateteammember)
  .use(xAmzTargetCodestar20170419Createproject)
  .use(xAmzTargetCodestar20170419Createuserprofile)
  .use(xAmzTargetCodestar20170419Deleteproject)
  .use(xAmzTargetCodestar20170419Deleteuserprofile)
  .use(xAmzTargetCodestar20170419Describeproject)
  .use(xAmzTargetCodestar20170419Describeuserprofile)
  .use(xAmzTargetCodestar20170419Disassociateteammember)
  .use(xAmzTargetCodestar20170419Listprojects)
  .use(xAmzTargetCodestar20170419Listresources)
  .use(xAmzTargetCodestar20170419Listtagsforproject)
  .use(xAmzTargetCodestar20170419Listteammembers)
  .use(xAmzTargetCodestar20170419Listuserprofiles)
  .use(xAmzTargetCodestar20170419Tagproject)
  .use(xAmzTargetCodestar20170419Untagproject)
  .use(xAmzTargetCodestar20170419Updateproject)
  .use(xAmzTargetCodestar20170419Updateteammember)
  .use(xAmzTargetCodestar20170419Updateuserprofile)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
