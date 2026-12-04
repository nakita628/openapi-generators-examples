import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  APIKeySchema,
  AdminSchema,
  ApiResponseSchema,
  BaseVirtualFolderSchema,
  EventActionSchema,
  EventRuleSchema,
  GroupSchema,
  RoleSchema,
  ShareSchema,
  UserSchema,
} from '../components'

const t = initTRPC.create()

export const loaddataRouter = t.router({
  getLoaddata: t.procedure
    .input(type({ 'scan-quota?': '0 | 1 | 2', 'mode?': '0 | 1 | 2', 'input-file': 'string' }))
    .output(ApiResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLoaddata: t.procedure
    .input(
      type({
        'scan-quota?': '0 | 1 | 2',
        'mode?': '0 | 1 | 2',
        'users?': type(UserSchema).array(),
        'folders?': type(BaseVirtualFolderSchema).array(),
        'groups?': type(GroupSchema).array(),
        'admins?': type(AdminSchema).array(),
        'api_keys?': type(APIKeySchema).array(),
        'shares?': type(ShareSchema).array(),
        'event_actions?': type(EventActionSchema).array(),
        'event_rules?': type(EventRuleSchema).array(),
        'roles?': type(RoleSchema).array(),
        'version?': 'number.integer',
      }),
    )
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
