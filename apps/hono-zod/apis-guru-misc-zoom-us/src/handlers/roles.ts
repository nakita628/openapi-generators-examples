import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const rolesHandler = new Hono()
  .get('/roles', (c) => { throw new Error('Not implemented') })
  .post(
    '/roles',
    sValidator(
      'json',
      z.object({
        description: z.string().meta({ description: 'Description of the role.' }).exactOptional(),
        name: z.string().meta({ description: 'Name of the role.' }).exactOptional(),
        privileges: z
          .array(z.string())
          .meta({
            description:
              'Privileges assigned to the role. Can be one or a combination of [these permissions](https://marketplace.zoom.us/docs/api-reference/other-references/privileges).',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        description: z.string().meta({ description: 'Description of the role.' }).exactOptional(),
        name: z.string().meta({ description: 'Name of the role.' }).exactOptional(),
        privileges: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              'Privileges assigned to the role. Can be one or a combination of [these permissions](https://marketplace.zoom.us/docs/api-reference/other-references/privileges).',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/roles/:roleId', sValidator('param', z.object({ roleId: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/roles/:roleId', sValidator('param', z.object({ roleId: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/roles/:roleId',
    sValidator('param', z.object({ roleId: z.string() })),
    sValidator(
      'json',
      z.object({
        description: z.string().meta({ description: 'Description of the role.' }).exactOptional(),
        id: z.string().meta({ description: 'Role Id.' }).exactOptional(),
        name: z.string().meta({ description: 'Name of the role.' }).exactOptional(),
        privileges: z
          .array(z.string())
          .meta({
            description:
              'Privileges assigned to the role. Can be one or a combination of [these permissions](https://marketplace.zoom.us/docs/api-reference/other-references/privileges).\n',
          })
          .exactOptional(),
        sub_account_privileges: z
          .object({
            second_level: z
              .int()
              .meta({
                description:
                  'Indicates how the account can manage sub accounts. The value can be one of the following:<br>\n`1`: Manage the sub account as an owner of the account.<br>\n`2`: Manage the sub account with the same privileges as the current account.<br>\n`3`: Manage the sub account with specified privileges.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'This field will only be displayed to accounts that are enrolled in the partner plan and follow master accounts and sub accounts structure.',
          })
          .exactOptional(),
        total_members: z
          .int()
          .meta({ description: 'Total members assigned to that role.' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        description: z.string().meta({ description: 'Description of the role.' }).exactOptional(),
        id: z.string().meta({ description: 'Role Id.' }).exactOptional(),
        name: z.string().meta({ description: 'Name of the role.' }).exactOptional(),
        privileges: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              'Privileges assigned to the role. Can be one or a combination of [these permissions](https://marketplace.zoom.us/docs/api-reference/other-references/privileges).\n',
          })
          .exactOptional(),
        sub_account_privileges: z
          .object({
            second_level: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description:
                  'Indicates how the account can manage sub accounts. The value can be one of the following:<br>\n`1`: Manage the sub account as an owner of the account.<br>\n`2`: Manage the sub account with the same privileges as the current account.<br>\n`3`: Manage the sub account with specified privileges.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'This field will only be displayed to accounts that are enrolled in the partner plan and follow master accounts and sub accounts structure.',
          })
          .exactOptional(),
        total_members: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Total members assigned to that role.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/roles/:roleId/members',
    sValidator('param', z.object({ roleId: z.string() })),
    sValidator(
      'query',
      z.object({
        page_count: z.string().exactOptional(),
        page_number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        next_page_token: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(300),
          )
          .default(30)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/roles/:roleId/members',
    sValidator('param', z.object({ roleId: z.string() })),
    sValidator(
      'json',
      z.object({
        members: z
          .array(
            z.object({
              email: z
                .email()
                .meta({
                  description:
                    'Email address of the user to whom you would like to assign the role. Provide either the userId in the ID field or the email address in the email field. If both fields are provided, only userId is used.',
                })
                .exactOptional(),
              id: z
                .string()
                .meta({
                  description: 'User ID of the user to whom you would like to assign the role. ',
                })
                .exactOptional(),
            }),
          )
          .max(30)
          .meta({
            description:
              'Array of userId/user email of users to whom you would like to assign this role. Upto 30 users can be assigned a role at once.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        members: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.object({
                  email: z
                    .email()
                    .meta({
                      description:
                        'Email address of the user to whom you would like to assign the role. Provide either the userId in the ID field or the email address in the email field. If both fields are provided, only userId is used.',
                    })
                    .exactOptional(),
                  id: z
                    .string()
                    .meta({
                      description:
                        'User ID of the user to whom you would like to assign the role. ',
                    })
                    .exactOptional(),
                }),
              )
              .max(30),
          )
          .meta({
            description:
              'Array of userId/user email of users to whom you would like to assign this role. Upto 30 users can be assigned a role at once.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/roles/:roleId/members/:memberId',
    sValidator('param', z.object({ roleId: z.string(), memberId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
