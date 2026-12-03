import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DateIntervalRestSearchFilterSchema,
  DateRestSearchFilterSchema,
  ExtendedUserSchema,
  LimitSearchFilterSchema,
  LogActionTypeSchema,
  LogIdSchema,
  LogSchema,
  LogTitleSchema,
  ModelIdSchema,
  ModelNameSchema,
  OrganisationIdSchema,
  OrganisationNameSchema,
  OrganisationNoIdSchema,
  OrganisationSchema,
  OrganisationTypeSchema,
  PageSearchFilterSchema,
  UUIDSchema,
  UserIdSchema,
  UserListSchema,
  UserNoIdSchema,
  UserSchema,
} from '../components'

const t = initTRPC.create()

export const adminRouter = t.router({
  postAdminUsersAdd: t.procedure
    .input(UserNoIdSchema)
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminUsersEditUserId: t.procedure
    .input(type({ userId: UserIdSchema, body: UserSchema }))
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminUsersDeleteUserId: t.procedure
    .input(type({ userId: UserIdSchema }))
    .output(
      type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminUsers: t.procedure.output(UserListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminUsersViewUserId: t.procedure
    .input(type({ userId: UserIdSchema }))
    .output(ExtendedUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminOrganisationsAdd: t.procedure
    .input(OrganisationNoIdSchema)
    .output(OrganisationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminOrganisationsEditOrganisationId: t.procedure
    .input(
      type({
        organisationId: type(OrganisationIdSchema).or(UUIDSchema),
        'name?': OrganisationNameSchema,
        'type?': OrganisationTypeSchema,
        'nationality?': 'string | null',
        'sector?': 'string | null',
        'contacts?': 'string | null',
        'description?': 'string | null',
        'local?': 'boolean | null',
        'uuid?': 'string.uuid | null',
        'restricted_to_domain?': type(
          type(
            type(
              /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
            ),
          ).array(),
        ).or('null'),
      }),
    )
    .output(OrganisationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminOrganisationsDeleteOrganisationId: t.procedure
    .input(type({ organisationId: type(OrganisationIdSchema).or(UUIDSchema) }))
    .output(
      type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminLogs: t.procedure
    .input(
      type({
        'page?': PageSearchFilterSchema,
        'limit?': LimitSearchFilterSchema,
        'id?': LogIdSchema,
        'title?': LogTitleSchema,
        'created?': type(DateRestSearchFilterSchema).or(DateIntervalRestSearchFilterSchema),
        'model?': ModelNameSchema,
        'model_id?': ModelIdSchema,
        'action?': LogActionTypeSchema,
        'user_id?': UserIdSchema,
        'change?': type('string').describe('Text search for log change property'),
        'email?': 'string.email',
        'org?': type('string').describe('Text search for log organisation name property'),
        'description?': type('string').describe('Text search for log change property'),
        'ip?': type('string').describe('Text search for log ip property'),
      }),
    )
    .output(type(type({ 'Log?': LogSchema })).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
