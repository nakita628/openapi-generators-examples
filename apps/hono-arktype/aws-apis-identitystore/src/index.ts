import { Hono } from 'hono'
import {
  xAmzTargetAwsIdentityStoreCreateGroupHandler,
  xAmzTargetAwsIdentityStoreCreateGroupMembershipHandler,
  xAmzTargetAwsIdentityStoreCreateUserHandler,
  xAmzTargetAwsIdentityStoreDeleteGroupHandler,
  xAmzTargetAwsIdentityStoreDeleteGroupMembershipHandler,
  xAmzTargetAwsIdentityStoreDeleteUserHandler,
  xAmzTargetAwsIdentityStoreDescribeGroupHandler,
  xAmzTargetAwsIdentityStoreDescribeGroupMembershipHandler,
  xAmzTargetAwsIdentityStoreDescribeUserHandler,
  xAmzTargetAwsIdentityStoreGetGroupIdHandler,
  xAmzTargetAwsIdentityStoreGetGroupMembershipIdHandler,
  xAmzTargetAwsIdentityStoreGetUserIdHandler,
  xAmzTargetAwsIdentityStoreIsMemberInGroupsHandler,
  xAmzTargetAwsIdentityStoreListGroupMembershipsHandler,
  xAmzTargetAwsIdentityStoreListGroupMembershipsForMemberHandler,
  xAmzTargetAwsIdentityStoreListGroupsHandler,
  xAmzTargetAwsIdentityStoreListUsersHandler,
  xAmzTargetAwsIdentityStoreUpdateGroupHandler,
  xAmzTargetAwsIdentityStoreUpdateUserHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', xAmzTargetAwsIdentityStoreCreateGroupHandler)
  .route('/', xAmzTargetAwsIdentityStoreCreateGroupMembershipHandler)
  .route('/', xAmzTargetAwsIdentityStoreCreateUserHandler)
  .route('/', xAmzTargetAwsIdentityStoreDeleteGroupHandler)
  .route('/', xAmzTargetAwsIdentityStoreDeleteGroupMembershipHandler)
  .route('/', xAmzTargetAwsIdentityStoreDeleteUserHandler)
  .route('/', xAmzTargetAwsIdentityStoreDescribeGroupHandler)
  .route('/', xAmzTargetAwsIdentityStoreDescribeGroupMembershipHandler)
  .route('/', xAmzTargetAwsIdentityStoreDescribeUserHandler)
  .route('/', xAmzTargetAwsIdentityStoreGetGroupIdHandler)
  .route('/', xAmzTargetAwsIdentityStoreGetGroupMembershipIdHandler)
  .route('/', xAmzTargetAwsIdentityStoreGetUserIdHandler)
  .route('/', xAmzTargetAwsIdentityStoreIsMemberInGroupsHandler)
  .route('/', xAmzTargetAwsIdentityStoreListGroupMembershipsHandler)
  .route('/', xAmzTargetAwsIdentityStoreListGroupMembershipsForMemberHandler)
  .route('/', xAmzTargetAwsIdentityStoreListGroupsHandler)
  .route('/', xAmzTargetAwsIdentityStoreListUsersHandler)
  .route('/', xAmzTargetAwsIdentityStoreUpdateGroupHandler)
  .route('/', xAmzTargetAwsIdentityStoreUpdateUserHandler)

export default app
