import { Elysia } from 'elysia'
import { xAmzTargetAwsidentitystoreCreategroup } from './modules/xAmzTargetAwsidentitystoreCreategroup'
import { xAmzTargetAwsidentitystoreCreategroupmembership } from './modules/xAmzTargetAwsidentitystoreCreategroupmembership'
import { xAmzTargetAwsidentitystoreCreateuser } from './modules/xAmzTargetAwsidentitystoreCreateuser'
import { xAmzTargetAwsidentitystoreDeletegroup } from './modules/xAmzTargetAwsidentitystoreDeletegroup'
import { xAmzTargetAwsidentitystoreDeletegroupmembership } from './modules/xAmzTargetAwsidentitystoreDeletegroupmembership'
import { xAmzTargetAwsidentitystoreDeleteuser } from './modules/xAmzTargetAwsidentitystoreDeleteuser'
import { xAmzTargetAwsidentitystoreDescribegroup } from './modules/xAmzTargetAwsidentitystoreDescribegroup'
import { xAmzTargetAwsidentitystoreDescribegroupmembership } from './modules/xAmzTargetAwsidentitystoreDescribegroupmembership'
import { xAmzTargetAwsidentitystoreDescribeuser } from './modules/xAmzTargetAwsidentitystoreDescribeuser'
import { xAmzTargetAwsidentitystoreGetgroupid } from './modules/xAmzTargetAwsidentitystoreGetgroupid'
import { xAmzTargetAwsidentitystoreGetgroupmembershipid } from './modules/xAmzTargetAwsidentitystoreGetgroupmembershipid'
import { xAmzTargetAwsidentitystoreGetuserid } from './modules/xAmzTargetAwsidentitystoreGetuserid'
import { xAmzTargetAwsidentitystoreIsmemberingroups } from './modules/xAmzTargetAwsidentitystoreIsmemberingroups'
import { xAmzTargetAwsidentitystoreListgroupmemberships } from './modules/xAmzTargetAwsidentitystoreListgroupmemberships'
import { xAmzTargetAwsidentitystoreListgroupmembershipsformember } from './modules/xAmzTargetAwsidentitystoreListgroupmembershipsformember'
import { xAmzTargetAwsidentitystoreListgroups } from './modules/xAmzTargetAwsidentitystoreListgroups'
import { xAmzTargetAwsidentitystoreListusers } from './modules/xAmzTargetAwsidentitystoreListusers'
import { xAmzTargetAwsidentitystoreUpdategroup } from './modules/xAmzTargetAwsidentitystoreUpdategroup'
import { xAmzTargetAwsidentitystoreUpdateuser } from './modules/xAmzTargetAwsidentitystoreUpdateuser'

export const app = new Elysia()
  .use(xAmzTargetAwsidentitystoreCreategroup)
  .use(xAmzTargetAwsidentitystoreCreategroupmembership)
  .use(xAmzTargetAwsidentitystoreCreateuser)
  .use(xAmzTargetAwsidentitystoreDeletegroup)
  .use(xAmzTargetAwsidentitystoreDeletegroupmembership)
  .use(xAmzTargetAwsidentitystoreDeleteuser)
  .use(xAmzTargetAwsidentitystoreDescribegroup)
  .use(xAmzTargetAwsidentitystoreDescribegroupmembership)
  .use(xAmzTargetAwsidentitystoreDescribeuser)
  .use(xAmzTargetAwsidentitystoreGetgroupid)
  .use(xAmzTargetAwsidentitystoreGetgroupmembershipid)
  .use(xAmzTargetAwsidentitystoreGetuserid)
  .use(xAmzTargetAwsidentitystoreIsmemberingroups)
  .use(xAmzTargetAwsidentitystoreListgroupmemberships)
  .use(xAmzTargetAwsidentitystoreListgroupmembershipsformember)
  .use(xAmzTargetAwsidentitystoreListgroups)
  .use(xAmzTargetAwsidentitystoreListusers)
  .use(xAmzTargetAwsidentitystoreUpdategroup)
  .use(xAmzTargetAwsidentitystoreUpdateuser)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
