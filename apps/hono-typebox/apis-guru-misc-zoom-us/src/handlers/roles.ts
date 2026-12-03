import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const rolesHandler = new Hono()
  .get('/roles', (c) => { throw new Error('Not implemented') })
  .post(
    '/roles',
    tbValidator(
      'json',
      Type.Object({
        description: Type.Optional(Type.String({ description: 'Description of the role.' })),
        name: Type.Optional(Type.String({ description: 'Name of the role.' })),
        privileges: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'Privileges assigned to the role. Can be one or a combination of [these permissions](https://marketplace.zoom.us/docs/api-reference/other-references/privileges).',
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        description: Type.Optional(Type.String({ description: 'Description of the role.' })),
        name: Type.Optional(Type.String({ description: 'Name of the role.' })),
        privileges: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'Privileges assigned to the role. Can be one or a combination of [these permissions](https://marketplace.zoom.us/docs/api-reference/other-references/privileges).',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/roles/:roleId', tbValidator('param', Type.Object({ roleId: Type.String() })), (c) => { throw new Error('Not implemented') })
  .delete('/roles/:roleId', tbValidator('param', Type.Object({ roleId: Type.String() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/roles/:roleId',
    tbValidator('param', Type.Object({ roleId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        description: Type.Optional(Type.String({ description: 'Description of the role.' })),
        id: Type.Optional(Type.String({ description: 'Role Id.' })),
        name: Type.Optional(Type.String({ description: 'Name of the role.' })),
        privileges: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'Privileges assigned to the role. Can be one or a combination of [these permissions](https://marketplace.zoom.us/docs/api-reference/other-references/privileges).\n',
          }),
        ),
        sub_account_privileges: Type.Optional(
          Type.Object(
            {
              second_level: Type.Optional(
                Type.Integer({
                  description:
                    'Indicates how the account can manage sub accounts. The value can be one of the following:<br>\n`1`: Manage the sub account as an owner of the account.<br>\n`2`: Manage the sub account with the same privileges as the current account.<br>\n`3`: Manage the sub account with specified privileges.',
                }),
              ),
            },
            {
              description:
                'This field will only be displayed to accounts that are enrolled in the partner plan and follow master accounts and sub accounts structure.',
            },
          ),
        ),
        total_members: Type.Optional(
          Type.Integer({ description: 'Total members assigned to that role.' }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        description: Type.Optional(Type.String({ description: 'Description of the role.' })),
        id: Type.Optional(Type.String({ description: 'Role Id.' })),
        name: Type.Optional(Type.String({ description: 'Name of the role.' })),
        privileges: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'Privileges assigned to the role. Can be one or a combination of [these permissions](https://marketplace.zoom.us/docs/api-reference/other-references/privileges).\n',
          }),
        ),
        sub_account_privileges: Type.Optional(
          Type.Object(
            {
              second_level: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
            },
            {
              description:
                'This field will only be displayed to accounts that are enrolled in the partner plan and follow master accounts and sub accounts structure.',
            },
          ),
        ),
        total_members: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/roles/:roleId/members',
    tbValidator('param', Type.Object({ roleId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page_count: Type.Optional(Type.String()),
        page_number: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        next_page_token: Type.Optional(Type.String()),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 300,
              () => 'must be <= 300',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/roles/:roleId/members',
    tbValidator('param', Type.Object({ roleId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        members: Type.Optional(
          Type.Array(
            Type.Object({
              email: Type.Optional(
                Type.String({
                  format: 'email',
                  description:
                    'Email address of the user to whom you would like to assign the role. Provide either the userId in the ID field or the email address in the email field. If both fields are provided, only userId is used.',
                }),
              ),
              id: Type.Optional(
                Type.String({
                  description: 'User ID of the user to whom you would like to assign the role. ',
                }),
              ),
            }),
            {
              maxItems: 30,
              description:
                'Array of userId/user email of users to whom you would like to assign this role. Upto 30 users can be assigned a role at once.',
            },
          ),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        members: Type.Optional(
          Type.Array(
            Type.Object({
              email: Type.Optional(
                Type.String({
                  format: 'email',
                  description:
                    'Email address of the user to whom you would like to assign the role. Provide either the userId in the ID field or the email address in the email field. If both fields are provided, only userId is used.',
                }),
              ),
              id: Type.Optional(
                Type.String({
                  description: 'User ID of the user to whom you would like to assign the role. ',
                }),
              ),
            }),
            {
              maxItems: 30,
              description:
                'Array of userId/user email of users to whom you would like to assign this role. Upto 30 users can be assigned a role at once.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/roles/:roleId/members/:memberId',
    tbValidator('param', Type.Object({ roleId: Type.String(), memberId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
