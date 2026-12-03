import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { CollaborationSchema, CollaborationsSchema } from '../components'

const t = initTRPC.create()

export const collaborationsRouter = t.router({
  getCollaborations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.Literal('pending'),
          fields: Schema.optionalKey(Schema.Array(Schema.String)),
          offset: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isLessThanOrEqualToBigInt(1000n),
              ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollaborationsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollaborations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(Schema.Array(Schema.String)),
          notify: Schema.optionalKey(Schema.Boolean),
          accessible_by: Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The ID of the user or group.\n\nAlternatively, use `login` to specify a user by email\naddress.',
                jsonSchemaExamples: ['23522323'],
              }),
            ),
            login: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The email address of the user to grant access to the item.\n\nAlternatively, use `id` to specify a user by user ID.',
                jsonSchemaExamples: ['john@example.com'],
              }),
            ),
            type: Schema.Literals(['user', 'group']).annotate({
              description: 'The type of collaborator to invite.',
              jsonSchemaExamples: ['user'],
            }),
          }).annotate({ description: 'The user or group to give access to the item.' }),
          can_view_path: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Determines if the invited users can see the entire parent path to\nthe associated folder. The user will not gain privileges in any\nparent folder and therefore can not see content the user is not\ncollaborated on.\n\nBe aware that this meaningfully increases the time required to load the\ninvitee's **All Files** page. We recommend you limit the number of\ncollaborations with `can_view_path` enabled to 1,000 per user.\n\nOnly owner or co-owners can invite collaborators with a `can_view_path` of\n`true`.\n\n`can_view_path` can only be used for folder collaborations.",
              jsonSchemaExamples: [true],
            }),
          ),
          expires_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'Set the expiration date for the collaboration. At this date, the\ncollaboration will be automatically removed from the item.\n\nThis feature will only work if the **Automatically remove invited\ncollaborators: Allow folder owners to extend the expiry date**\nsetting has been enabled in the **Enterprise Settings**\nof the **Admin Console**. When the setting is not enabled,\ncollaborations can not have an expiry date and a value for this\nfield will be result in an error.',
              jsonSchemaExamples: ['2019-08-29T23:59:00-07:00'],
            }),
          ),
          item: Schema.Struct({
            id: Schema.String.annotate({
              description: 'The ID of the item that will be granted access to',
              jsonSchemaExamples: ['11446498'],
            }),
            type: Schema.Literals(['file', 'folder']).annotate({
              description:
                'The type of the item that this collaboration will be\ngranted access to',
              jsonSchemaExamples: ['file'],
            }),
          }).annotate({ description: 'The item to attach the comment to.' }),
          role: Schema.Literals([
            'editor',
            'viewer',
            'previewer',
            'uploader',
            'previewer uploader',
            'viewer uploader',
            'co-owner',
          ]).annotate({
            description: 'The level of access granted.',
            jsonSchemaExamples: ['editor'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollaborationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollaborationsCollaborationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collaboration_id: Schema.String,
          fields: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollaborationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCollaborationsCollaborationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collaboration_id: Schema.String,
          can_view_path: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Determines if the invited users can see the entire parent path to\nthe associated folder. The user will not gain privileges in any\nparent folder and therefore can not see content the user is not\ncollaborated on.\n\nBe aware that this meaningfully increases the time required to load the\ninvitee's **All Files** page. We recommend you limit the number of\ncollaborations with `can_view_path` enabled to 1,000 per user.\n\nOnly owner or co-owners can invite collaborators with a `can_view_path` of\n`true`.\n\n`can_view_path` can only be used for folder collaborations.",
              jsonSchemaExamples: [true],
            }),
          ),
          expires_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'Update the expiration date for the collaboration. At this date,\nthe collaboration will be automatically removed from the item.\n\nThis feature will only work if the **Automatically remove invited\ncollaborators: Allow folder owners to extend the expiry date**\nsetting has been enabled in the **Enterprise Settings**\nof the **Admin Console**. When the setting is not enabled,\ncollaborations can not have an expiry date and a value for this\nfield will be result in an error.\n\nAdditionally, a collaboration can only be given an\nexpiration if it was created after the **Automatically remove\ninvited collaborator** setting was enabled.',
              jsonSchemaExamples: ['2019-08-29T23:59:00-07:00'],
            }),
          ),
          role: Schema.Literals([
            'editor',
            'viewer',
            'previewer',
            'uploader',
            'previewer uploader',
            'viewer uploader',
            'co-owner',
            'owner',
          ]).annotate({
            description: 'The level of access granted.',
            jsonSchemaExamples: ['editor'],
          }),
          status: Schema.optionalKey(
            Schema.Literals(['pending', 'accepted', 'rejected']).annotate({
              description:
                '<!--alex ignore reject-->\nSet the status of a `pending` collaboration invitation,\neffectively accepting, or rejecting the invite.',
              jsonSchemaExamples: ['accepted'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollaborationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollaborationsCollaborationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ collaboration_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
