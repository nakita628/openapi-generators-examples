import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { LaunchPermissionListSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyImageAttributeRouter = t.router({
  getActionModifyImageAttribute: t.procedure
    .input(
      type({
        'Attribute?': 'string',
        'Description?': type({
          'Value?': type(StringSchema).and(
            type('unknown').describe('The attribute value. The value is case-sensitive.'),
          ),
        }).describe('Describes a value for a resource attribute that is a String.'),
        ImageId: 'string',
        'LaunchPermission?': type({
          'Add?': type(LaunchPermissionListSchema).and(
            type('unknown').describe(
              'The Amazon Web Services account ID, organization ARN, or OU ARN to add to the list of launch permissions for the AMI.',
            ),
          ),
          'Remove?': type(LaunchPermissionListSchema).and(
            type('unknown').describe(
              'The Amazon Web Services account ID, organization ARN, or OU ARN to remove from the list of launch permissions for the AMI.',
            ),
          ),
        }).describe('Describes a launch permission modification.'),
        'OperationType?': "'add' | 'remove'",
        'ProductCode?': type(type(StringSchema).and('unknown')).array(),
        'UserGroup?': type(type(StringSchema).and('unknown')).array(),
        'UserId?': type(type(StringSchema).and('unknown')).array(),
        'Value?': 'string',
        'DryRun?': 'boolean',
        'OrganizationArn?': type(type(StringSchema).and('unknown')).array(),
        'OrganizationalUnitArn?': type(type(StringSchema).and('unknown')).array(),
        'ImdsSupport?': type({
          'Value?': type(StringSchema).and(
            type('unknown').describe('The attribute value. The value is case-sensitive.'),
          ),
        }).describe('Describes a value for a resource attribute that is a String.'),
        Action: "'ModifyImageAttribute'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyImageAttribute: t.procedure
    .input(type({ Action: "'ModifyImageAttribute'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
