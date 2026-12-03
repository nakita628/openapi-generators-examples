import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const groupMembershipsHandler = new Hono()
  .post(
    '/group_memberships',
    sValidator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        user: z
          .object({
            id: z
              .string()
              .meta({
                description: 'The ID of the user to add to the group.',
                examples: ['1434325'],
              }),
          })
          .meta({ description: 'The user to add to the group.' }),
        group: z
          .object({
            id: z
              .string()
              .meta({
                description: 'The ID of the group to add the user to.',
                examples: ['4545523'],
              }),
          })
          .meta({ description: 'The group to add the user to.' }),
        role: z
          .enum(['member', 'admin'])
          .meta({ description: 'The role of the user in the group.', examples: ['member'] })
          .exactOptional(),
        configurable_permissions: z
          .record(
            z.string(),
            z
              .boolean()
              .meta({ description: 'A key value pair of custom permissions.', examples: [true] }),
          )
          .nullable()
          .meta({
            description:
              'Custom configuration for the permissions an admin\nif a group will receive. This option has no effect\non members with a role of `member`.\n\nSetting these permissions overwrites the default\naccess levels of an admin.\n\nSpecifying a value of `null` for this object will disable\nall configurable permissions. Specifying permissions will set\nthem accordingly, omitted permissions will be enabled by default.',
            examples: [{ can_run_reports: true }],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/group_memberships/:group_membership_id',
    sValidator('param', z.object({ group_membership_id: z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/group_memberships/:group_membership_id',
    sValidator('param', z.object({ group_membership_id: z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        role: z
          .enum(['member', 'admin'])
          .meta({ description: 'The role of the user in the group.', examples: ['member'] })
          .exactOptional(),
        configurable_permissions: z
          .record(
            z.string(),
            z
              .boolean()
              .meta({ description: 'A key value pair of custom permissions.', examples: [true] }),
          )
          .nullable()
          .meta({
            description:
              'Custom configuration for the permissions an admin\nif a group will receive. This option has no effect\non members with a role of `member`.\n\nSetting these permissions overwrites the default\naccess levels of an admin.\n\nSpecifying a value of `null` for this object will disable\nall configurable permissions. Specifying permissions will set\nthem accordingly, omitted permissions will be enabled by default.',
            examples: [{ can_run_reports: true }],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/group_memberships/:group_membership_id',
    sValidator('param', z.object({ group_membership_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
