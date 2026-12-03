import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const rolesRouter = t.router({
  getRoles: t.procedure
    .output(
      type({
        'roles?': type(
          type({
            'description?': type('string').describe('Role Description'),
            'id?': type('string').describe('Role Id'),
            'name?': type('string').describe('Role Name'),
            'total_members?': type('number.integer').describe('Total members in this role'),
          }),
        )
          .array()
          .describe('List of Roles objects'),
        'total_records?': type('number.integer').describe(
          'The number of all records available across pages',
        ),
      }).describe('List of Roles'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoles: t.procedure
    .input(
      type({
        'description?': type('string').describe('Description of the role.'),
        'name?': type('string').describe('Name of the role.'),
        'privileges?': type('string[]').describe(
          'Privileges assigned to the role. Can be one or a combination of [these permissions](https://marketplace.zoom.us/docs/api-reference/other-references/privileges).',
        ),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRolesRoleId: t.procedure
    .input(type({ roleId: 'string' }))
    .output(
      type({
        'description?': type('string').describe('Description of the role.'),
        'id?': type('string').describe('Role Id.'),
        'name?': type('string').describe('Name of the role.'),
        'privileges?': type('string[]').describe(
          'Privileges assigned to the role. Can be one or a combination of [these permissions](https://marketplace.zoom.us/docs/api-reference/other-references/privileges).\n',
        ),
        'sub_account_privileges?': type({
          'second_level?': type('number.integer').describe(
            'Indicates how the account can manage sub accounts. The value can be one of the following:<br>\n`1`: Manage the sub account as an owner of the account.<br>\n`2`: Manage the sub account with the same privileges as the current account.<br>\n`3`: Manage the sub account with specified privileges.',
          ),
        }).describe(
          'This field will only be displayed to accounts that are enrolled in a partner plan and follow the master accounts and sub accounts structure.',
        ),
        'total_members?': type('number.integer').describe('Total members assigned to that role.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRolesRoleId: t.procedure
    .input(type({ roleId: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRolesRoleId: t.procedure
    .input(
      type({
        roleId: 'string',
        'description?': type('string').describe('Description of the role.'),
        'id?': type('string').describe('Role Id.'),
        'name?': type('string').describe('Name of the role.'),
        'privileges?': type('string[]').describe(
          'Privileges assigned to the role. Can be one or a combination of [these permissions](https://marketplace.zoom.us/docs/api-reference/other-references/privileges).\n',
        ),
        'sub_account_privileges?': type({
          'second_level?': type('number.integer').describe(
            'Indicates how the account can manage sub accounts. The value can be one of the following:<br>\n`1`: Manage the sub account as an owner of the account.<br>\n`2`: Manage the sub account with the same privileges as the current account.<br>\n`3`: Manage the sub account with specified privileges.',
          ),
        }).describe(
          'This field will only be displayed to accounts that are enrolled in the partner plan and follow master accounts and sub accounts structure.',
        ),
        'total_members?': type('number.integer').describe('Total members assigned to that role.'),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRolesRoleIdMembers: t.procedure
    .input(
      type({
        roleId: 'string',
        'page_count?': 'string',
        'page_number?': 'number.integer',
        'next_page_token?': 'string',
        'page_size?': 'number.integer <= 300',
      }),
    )
    .output(
      type({
        'members?': type(
          type({
            'department?': type('string').describe('Member Department'),
            'email?': type('string').describe('Member Email'),
            'first_name?': type('string').describe('Member First Name'),
            'id?': type('string').describe('Member ID'),
            'last_name?': type('string').describe('Member Last Name'),
            'type?': type('number.integer').describe('Member Type'),
          }),
        )
          .array()
          .describe('List of a Role Members'),
        'next_page_token?': type('string').describe(
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
        ),
        'page_count?': type('number.integer').describe(
          'The number of pages returned for the request made.',
        ),
        'page_number?': type('number.integer').describe('The page number of the current results.'),
        'page_size?': type('number.integer <= 300').describe(
          'The number of records returned within a single API call.',
        ),
        'total_records?': type('number.integer').describe(
          'The total number of all the records available across pages.',
        ),
      }).describe('List of a Role Members'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRolesRoleIdMembers: t.procedure
    .input(
      type({
        roleId: 'string',
        'members?': type(
          type(
            type({
              'email?': type('string.email').describe(
                'Email address of the user to whom you would like to assign the role. Provide either the userId in the ID field or the email address in the email field. If both fields are provided, only userId is used.',
              ),
              'id?': type('string').describe(
                'User ID of the user to whom you would like to assign the role. ',
              ),
            }),
          ).array(),
        )
          .and(type('unknown[] <= 30'))
          .describe(
            'Array of userId/user email of users to whom you would like to assign this role. Upto 30 users can be assigned a role at once.',
          ),
      }),
    )
    .output(
      type({
        'add_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Date and time at which the members are assigned to the role.'),
        'ids?': type('string').describe('User ID'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRolesRoleIdMembersMemberId: t.procedure
    .input(type({ roleId: 'string', memberId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
