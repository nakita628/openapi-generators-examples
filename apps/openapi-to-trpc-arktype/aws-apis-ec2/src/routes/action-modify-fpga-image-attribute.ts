import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { LoadPermissionListRequestSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyFpgaImageAttributeRouter = t.router({
  getActionModifyFpgaImageAttribute: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        FpgaImageId: 'string',
        'Attribute?': "'description' | 'name' | 'loadPermission' | 'productCodes'",
        'OperationType?': "'add' | 'remove'",
        'UserId?': type(type(StringSchema).and('unknown')).array(),
        'UserGroup?': type(type(StringSchema).and('unknown')).array(),
        'ProductCode?': type(type(StringSchema).and('unknown')).array(),
        'LoadPermission?': type({
          'Add?': type(LoadPermissionListRequestSchema).and(
            type('unknown').describe('The load permissions to add.'),
          ),
          'Remove?': type(LoadPermissionListRequestSchema).and(
            type('unknown').describe('The load permissions to remove.'),
          ),
        }).describe(
          'Describes modifications to the load permissions of an Amazon FPGA image (AFI).',
        ),
        'Description?': 'string',
        'Name?': 'string',
        Action: "'ModifyFpgaImageAttribute'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyFpgaImageAttribute: t.procedure
    .input(type({ Action: "'ModifyFpgaImageAttribute'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
