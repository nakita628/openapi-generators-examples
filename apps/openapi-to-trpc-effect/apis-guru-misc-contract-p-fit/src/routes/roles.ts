import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PermissionsModelSchema, RoleModelGetSchema, RoleModelPostSchema } from '../components'

const t = initTRPC.create()

export const rolesRouter = t.router({
  getRoles: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleModelGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoles: t.procedure
    .input(Schema.toStandardSchemaV1(RoleModelPostSchema))
    .output(Schema.toStandardSchemaV1(RoleModelGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRolesRoleId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ role_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(RoleModelGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRolesRoleId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ role_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRolesRoleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role_id: Schema.String,
          name: Schema.optionalKey(Schema.String),
          permissions: Schema.optionalKey(PermissionsModelSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RoleModelGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
