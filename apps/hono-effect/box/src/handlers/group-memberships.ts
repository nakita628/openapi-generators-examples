import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const groupMembershipsHandler = new Hono()
  .post(
    '/group_memberships',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user: Schema.Struct({
            id: Schema.String.annotate({
              description: 'The ID of the user to add to the group.',
              jsonSchemaExamples: ['1434325'],
            }),
          }).annotate({ description: 'The user to add to the group.' }),
          group: Schema.Struct({
            id: Schema.String.annotate({
              description: 'The ID of the group to add the user to.',
              jsonSchemaExamples: ['4545523'],
            }),
          }).annotate({ description: 'The group to add the user to.' }),
          role: Schema.optionalKey(
            Schema.Literals(['member', 'admin']).annotate({
              description: 'The role of the user in the group.',
              jsonSchemaExamples: ['member'],
            }),
          ),
          configurable_permissions: Schema.optionalKey(
            Schema.NullOr(
              Schema.Record(
                Schema.String,
                Schema.Boolean.annotate({
                  description: 'A key value pair of custom permissions.',
                  jsonSchemaExamples: [true],
                }),
              ),
            ).annotate({
              description:
                'Custom configuration for the permissions an admin\nif a group will receive. This option has no effect\non members with a role of `member`.\n\nSetting these permissions overwrites the default\naccess levels of an admin.\n\nSpecifying a value of `null` for this object will disable\nall configurable permissions. Specifying permissions will set\nthem accordingly, omitted permissions will be enabled by default.',
              jsonSchemaExamples: [{ can_run_reports: true }],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/group_memberships/:group_membership_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ group_membership_id: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/group_memberships/:group_membership_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ group_membership_id: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role: Schema.optionalKey(
            Schema.Literals(['member', 'admin']).annotate({
              description: 'The role of the user in the group.',
              jsonSchemaExamples: ['member'],
            }),
          ),
          configurable_permissions: Schema.optionalKey(
            Schema.NullOr(
              Schema.Record(
                Schema.String,
                Schema.Boolean.annotate({
                  description: 'A key value pair of custom permissions.',
                  jsonSchemaExamples: [true],
                }),
              ),
            ).annotate({
              description:
                'Custom configuration for the permissions an admin\nif a group will receive. This option has no effect\non members with a role of `member`.\n\nSetting these permissions overwrites the default\naccess levels of an admin.\n\nSpecifying a value of `null` for this object will disable\nall configurable permissions. Specifying permissions will set\nthem accordingly, omitted permissions will be enabled by default.',
              jsonSchemaExamples: [{ can_run_reports: true }],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/group_memberships/:group_membership_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ group_membership_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
