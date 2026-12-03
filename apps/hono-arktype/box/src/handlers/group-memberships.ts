import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const groupMembershipsHandler = new Hono()
  .post(
    '/group_memberships',
    sValidator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator(
      'json',
      type({
        user: type({
          id: type('string').describe('The ID of the user to add to the group.'),
        }).describe('The user to add to the group.'),
        group: type({
          id: type('string').describe('The ID of the group to add the user to.'),
        }).describe('The group to add the user to.'),
        'role?': type("'member' | 'admin'").describe('The role of the user in the group.'),
        'configurable_permissions?': type(
          type({ '[string]': type('boolean').describe('A key value pair of custom permissions.') }),
        )
          .or('null')
          .describe(
            'Custom configuration for the permissions an admin\nif a group will receive. This option has no effect\non members with a role of `member`.\n\nSetting these permissions overwrites the default\naccess levels of an admin.\n\nSpecifying a value of `null` for this object will disable\nall configurable permissions. Specifying permissions will set\nthem accordingly, omitted permissions will be enabled by default.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/group_memberships/:group_membership_id',
    sValidator('param', type({ group_membership_id: 'string' })),
    sValidator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/group_memberships/:group_membership_id',
    sValidator('param', type({ group_membership_id: 'string' })),
    sValidator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator(
      'json',
      type({
        'role?': type("'member' | 'admin'").describe('The role of the user in the group.'),
        'configurable_permissions?': type(
          type({ '[string]': type('boolean').describe('A key value pair of custom permissions.') }),
        )
          .or('null')
          .describe(
            'Custom configuration for the permissions an admin\nif a group will receive. This option has no effect\non members with a role of `member`.\n\nSetting these permissions overwrites the default\naccess levels of an admin.\n\nSpecifying a value of `null` for this object will disable\nall configurable permissions. Specifying permissions will set\nthem accordingly, omitted permissions will be enabled by default.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/group_memberships/:group_membership_id',
    sValidator('param', type({ group_membership_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
