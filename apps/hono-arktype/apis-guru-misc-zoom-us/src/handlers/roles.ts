import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const rolesHandler = new Hono()
  .get('/roles', (c) => { throw new Error('Not implemented') })
  .post(
    '/roles',
    sValidator(
      'json',
      type({
        'description?': type('string').describe('Description of the role.'),
        'name?': type('string').describe('Name of the role.'),
        'privileges?': type('string[]').describe(
          'Privileges assigned to the role. Can be one or a combination of [these permissions](https://marketplace.zoom.us/docs/api-reference/other-references/privileges).',
        ),
      }),
    ),
    sValidator(
      'form',
      type({
        'description?': type('string').describe('Description of the role.'),
        'name?': type('string').describe('Name of the role.'),
        'privileges?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]')
          .describe(
            'Privileges assigned to the role. Can be one or a combination of [these permissions](https://marketplace.zoom.us/docs/api-reference/other-references/privileges).',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/roles/:roleId', sValidator('param', type({ roleId: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/roles/:roleId', sValidator('param', type({ roleId: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/roles/:roleId',
    sValidator('param', type({ roleId: 'string' })),
    sValidator(
      'json',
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
          'This field will only be displayed to accounts that are enrolled in the partner plan and follow master accounts and sub accounts structure.',
        ),
        'total_members?': type('number.integer').describe('Total members assigned to that role.'),
      }),
    ),
    sValidator(
      'form',
      type({
        'description?': type('string').describe('Description of the role.'),
        'id?': type('string').describe('Role Id.'),
        'name?': type('string').describe('Name of the role.'),
        'privileges?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]')
          .describe(
            'Privileges assigned to the role. Can be one or a combination of [these permissions](https://marketplace.zoom.us/docs/api-reference/other-references/privileges).\n',
          ),
        'sub_account_privileges?': type({
          'second_level?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe(
              'Indicates how the account can manage sub accounts. The value can be one of the following:<br>\n`1`: Manage the sub account as an owner of the account.<br>\n`2`: Manage the sub account with the same privileges as the current account.<br>\n`3`: Manage the sub account with specified privileges.',
            ),
        }).describe(
          'This field will only be displayed to accounts that are enrolled in the partner plan and follow master accounts and sub accounts structure.',
        ),
        'total_members?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('Total members assigned to that role.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/roles/:roleId/members',
    sValidator('param', type({ roleId: 'string' })),
    sValidator(
      'query',
      type({
        'page_count?': 'string',
        'page_number?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_page_token?': 'string',
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 300'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/roles/:roleId/members',
    sValidator('param', type({ roleId: 'string' })),
    sValidator(
      'json',
      type({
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
    ),
    sValidator(
      'form',
      type({
        'members?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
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
            ).and(type('unknown[] <= 30')),
          )
          .describe(
            'Array of userId/user email of users to whom you would like to assign this role. Upto 30 users can be assigned a role at once.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/roles/:roleId/members/:memberId',
    sValidator('param', type({ roleId: 'string', memberId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
