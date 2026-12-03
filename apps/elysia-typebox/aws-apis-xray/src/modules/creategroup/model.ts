import { t, type UnwrapSchema } from 'elysia'
import { NullableBooleanSchema, TagSchema } from '../../components/schemas'

export const CreategroupModel = {
  CreateGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateGroupBody: t.Object({
    GroupName: t.String({
      minLength: 1,
      maxLength: 32,
      description:
        'The case-sensitive name of the new group. Default is a reserved name and names must be unique.',
    }),
    FilterExpression: t.Optional(
      t.String({
        description: 'The filter expression defining criteria by which to group traces.',
      }),
    ),
    InsightsConfiguration: t.Optional(
      t.Object(
        {
          InsightsEnabled: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
          NotificationsEnabled: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
        },
        { description: 'The structure containing configurations related to insights.' },
      ),
    ),
    Tags: t.Optional(
      t.Array(TagSchema, {
        minItems: 0,
        maxItems: 200,
        description:
          '<p>A map that contains one or more tag keys and tag values to attach to an X-Ray group. For more information about ways to use tags, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a> in the <i>Amazon Web Services General Reference</i>.</p> <p>The following restrictions apply to tags:</p> <ul> <li> <p>Maximum number of user-applied tags per resource: 50</p> </li> <li> <p>Maximum tag key length: 128 Unicode characters</p> </li> <li> <p>Maximum tag value length: 256 Unicode characters</p> </li> <li> <p>Valid values for key and value: a-z, A-Z, 0-9, space, and the following characters: _ . : / = + - and @</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Don\'t use <code>aws:</code> as a prefix for keys; it\'s reserved for Amazon Web Services use.</p> </li> </ul>',
      }),
    ),
  }),
} as const

export type CreategroupModel = {
  [k in keyof typeof CreategroupModel]: UnwrapSchema<(typeof CreategroupModel)[k]>
}
