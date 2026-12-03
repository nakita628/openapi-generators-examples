import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const groupMembershipsHandler = new Hono()
  .post(
    '/group_memberships',
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
    tbValidator(
      'json',
      Type.Object({
        user: Type.Object(
          {
            id: Type.String({
              description: 'The ID of the user to add to the group.',
              examples: ['1434325'],
            }),
          },
          { description: 'The user to add to the group.' },
        ),
        group: Type.Object(
          {
            id: Type.String({
              description: 'The ID of the group to add the user to.',
              examples: ['4545523'],
            }),
          },
          { description: 'The group to add the user to.' },
        ),
        role: Type.Optional(
          Type.Union([Type.Literal('member'), Type.Literal('admin')], {
            description: 'The role of the user in the group.',
            examples: ['member'],
          }),
        ),
        configurable_permissions: Type.Optional(
          Type.Union([
            Type.Record(
              Type.String(),
              Type.Boolean({
                description: 'A key value pair of custom permissions.',
                examples: [true],
              }),
              {
                description:
                  'Custom configuration for the permissions an admin\nif a group will receive. This option has no effect\non members with a role of `member`.\n\nSetting these permissions overwrites the default\naccess levels of an admin.\n\nSpecifying a value of `null` for this object will disable\nall configurable permissions. Specifying permissions will set\nthem accordingly, omitted permissions will be enabled by default.',
                examples: [{ can_run_reports: true }],
              },
            ),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/group_memberships/:group_membership_id',
    tbValidator('param', Type.Object({ group_membership_id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/group_memberships/:group_membership_id',
    tbValidator('param', Type.Object({ group_membership_id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
    tbValidator(
      'json',
      Type.Object({
        role: Type.Optional(
          Type.Union([Type.Literal('member'), Type.Literal('admin')], {
            description: 'The role of the user in the group.',
            examples: ['member'],
          }),
        ),
        configurable_permissions: Type.Optional(
          Type.Union([
            Type.Record(
              Type.String(),
              Type.Boolean({
                description: 'A key value pair of custom permissions.',
                examples: [true],
              }),
              {
                description:
                  'Custom configuration for the permissions an admin\nif a group will receive. This option has no effect\non members with a role of `member`.\n\nSetting these permissions overwrites the default\naccess levels of an admin.\n\nSpecifying a value of `null` for this object will disable\nall configurable permissions. Specifying permissions will set\nthem accordingly, omitted permissions will be enabled by default.',
                examples: [{ can_run_reports: true }],
              },
            ),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/group_memberships/:group_membership_id',
    tbValidator('param', Type.Object({ group_membership_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
