import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const rolesHandler = new Hono()
  .get('/roles', (c) => { throw new Error('Not implemented') })
  .post(
    '/roles',
    sValidator(
      'json',
      v.partial(
        v.object({
          description: v.pipe(v.string(), v.description('Description of the role.')),
          name: v.pipe(v.string(), v.description('Name of the role.')),
          privileges: v.pipe(
            v.array(v.string()),
            v.description(
              'Privileges assigned to the role. Can be one or a combination of [these permissions](https://marketplace.zoom.us/docs/api-reference/other-references/privileges).',
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          description: v.pipe(v.string(), v.description('Description of the role.')),
          name: v.pipe(v.string(), v.description('Name of the role.')),
          privileges: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.description(
              'Privileges assigned to the role. Can be one or a combination of [these permissions](https://marketplace.zoom.us/docs/api-reference/other-references/privileges).',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/roles/:roleId', sValidator('param', v.object({ roleId: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/roles/:roleId', sValidator('param', v.object({ roleId: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/roles/:roleId',
    sValidator('param', v.object({ roleId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          description: v.pipe(v.string(), v.description('Description of the role.')),
          id: v.pipe(v.string(), v.description('Role Id.')),
          name: v.pipe(v.string(), v.description('Name of the role.')),
          privileges: v.pipe(
            v.array(v.string()),
            v.description(
              'Privileges assigned to the role. Can be one or a combination of [these permissions](https://marketplace.zoom.us/docs/api-reference/other-references/privileges).\n',
            ),
          ),
          sub_account_privileges: v.pipe(
            v.partial(
              v.object({
                second_level: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'Indicates how the account can manage sub accounts. The value can be one of the following:<br>\n`1`: Manage the sub account as an owner of the account.<br>\n`2`: Manage the sub account with the same privileges as the current account.<br>\n`3`: Manage the sub account with specified privileges.',
                  ),
                ),
              }),
            ),
            v.description(
              'This field will only be displayed to accounts that are enrolled in the partner plan and follow master accounts and sub accounts structure.',
            ),
          ),
          total_members: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Total members assigned to that role.'),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          description: v.pipe(v.string(), v.description('Description of the role.')),
          id: v.pipe(v.string(), v.description('Role Id.')),
          name: v.pipe(v.string(), v.description('Name of the role.')),
          privileges: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.description(
              'Privileges assigned to the role. Can be one or a combination of [these permissions](https://marketplace.zoom.us/docs/api-reference/other-references/privileges).\n',
            ),
          ),
          sub_account_privileges: v.pipe(
            v.partial(
              v.object({
                second_level: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.description(
                    'Indicates how the account can manage sub accounts. The value can be one of the following:<br>\n`1`: Manage the sub account as an owner of the account.<br>\n`2`: Manage the sub account with the same privileges as the current account.<br>\n`3`: Manage the sub account with specified privileges.',
                  ),
                ),
              }),
            ),
            v.description(
              'This field will only be displayed to accounts that are enrolled in the partner plan and follow master accounts and sub accounts structure.',
            ),
          ),
          total_members: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Total members assigned to that role.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/roles/:roleId/members',
    sValidator('param', v.object({ roleId: v.string() })),
    sValidator(
      'query',
      v.object({
        page_count: v.optional(v.string()),
        page_number: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        next_page_token: v.optional(v.string()),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 300 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(300),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/roles/:roleId/members',
    sValidator('param', v.object({ roleId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          members: v.pipe(
            v.pipe(
              v.array(
                v.partial(
                  v.object({
                    email: v.pipe(
                      v.pipe(v.string(), v.email()),
                      v.description(
                        'Email address of the user to whom you would like to assign the role. Provide either the userId in the ID field or the email address in the email field. If both fields are provided, only userId is used.',
                      ),
                    ),
                    id: v.pipe(
                      v.string(),
                      v.description(
                        'User ID of the user to whom you would like to assign the role. ',
                      ),
                    ),
                  }),
                ),
              ),
              v.maxLength(30),
            ),
            v.description(
              'Array of userId/user email of users to whom you would like to assign this role. Upto 30 users can be assigned a role at once.',
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          members: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.partial(
                  v.object({
                    email: v.pipe(
                      v.pipe(v.string(), v.email()),
                      v.description(
                        'Email address of the user to whom you would like to assign the role. Provide either the userId in the ID field or the email address in the email field. If both fields are provided, only userId is used.',
                      ),
                    ),
                    id: v.pipe(
                      v.string(),
                      v.description(
                        'User ID of the user to whom you would like to assign the role. ',
                      ),
                    ),
                  }),
                ),
              ),
              v.maxLength(30),
            ),
            v.description(
              'Array of userId/user email of users to whom you would like to assign this role. Upto 30 users can be assigned a role at once.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/roles/:roleId/members/:memberId',
    sValidator('param', v.object({ roleId: v.string(), memberId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
