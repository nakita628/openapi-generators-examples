import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const groupMembershipsHandler = new Hono()
  .post(
    '/group_memberships',
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        user: v.pipe(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('The ID of the user to add to the group.'),
              v.metadata({ examples: ['1434325'] }),
            ),
          }),
          v.description('The user to add to the group.'),
        ),
        group: v.pipe(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('The ID of the group to add the user to.'),
              v.metadata({ examples: ['4545523'] }),
            ),
          }),
          v.description('The group to add the user to.'),
        ),
        role: v.optional(
          v.pipe(
            v.picklist(['member', 'admin']),
            v.description('The role of the user in the group.'),
            v.metadata({ examples: ['member'] }),
          ),
        ),
        configurable_permissions: v.optional(
          v.pipe(
            v.nullable(
              v.record(
                v.string(),
                v.pipe(
                  v.boolean(),
                  v.description('A key value pair of custom permissions.'),
                  v.metadata({ examples: [true] }),
                ),
              ),
            ),
            v.description(
              'Custom configuration for the permissions an admin\nif a group will receive. This option has no effect\non members with a role of `member`.\n\nSetting these permissions overwrites the default\naccess levels of an admin.\n\nSpecifying a value of `null` for this object will disable\nall configurable permissions. Specifying permissions will set\nthem accordingly, omitted permissions will be enabled by default.',
            ),
            v.metadata({ examples: [{ can_run_reports: true }] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/group_memberships/:group_membership_id',
    sValidator('param', v.object({ group_membership_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/group_memberships/:group_membership_id',
    sValidator('param', v.object({ group_membership_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          role: v.pipe(
            v.picklist(['member', 'admin']),
            v.description('The role of the user in the group.'),
            v.metadata({ examples: ['member'] }),
          ),
          configurable_permissions: v.pipe(
            v.nullable(
              v.record(
                v.string(),
                v.pipe(
                  v.boolean(),
                  v.description('A key value pair of custom permissions.'),
                  v.metadata({ examples: [true] }),
                ),
              ),
            ),
            v.description(
              'Custom configuration for the permissions an admin\nif a group will receive. This option has no effect\non members with a role of `member`.\n\nSetting these permissions overwrites the default\naccess levels of an admin.\n\nSpecifying a value of `null` for this object will disable\nall configurable permissions. Specifying permissions will set\nthem accordingly, omitted permissions will be enabled by default.',
            ),
            v.metadata({ examples: [{ can_run_reports: true }] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/group_memberships/:group_membership_id',
    sValidator('param', v.object({ group_membership_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
