import { t, type UnwrapSchema } from 'elysia'
import {
  StandardsControlAssociationIdSchema,
  StandardsControlAssociationUpdateSchema,
} from '../../components/schemas'

export const AssociationsModel = {
  BatchGetStandardsControlAssociationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchGetStandardsControlAssociationsBody: t.Object({
    StandardsControlAssociationIds: t.Array(StandardsControlAssociationIdSchema, {
      description:
        ' An array with one or more objects that includes a security control (identified with <code>SecurityControlId</code>, <code>SecurityControlArn</code>, or a mix of both parameters) and the Amazon Resource Name (ARN) of a standard. This field is used to query the enablement status of a control in a specified standard. The security control ID or ARN is the same across standards. ',
    }),
  }),
  BatchUpdateStandardsControlAssociationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchUpdateStandardsControlAssociationsBody: t.Object({
    StandardsControlAssociationUpdates: t.Array(StandardsControlAssociationUpdateSchema, {
      description: ' Updates the enablement status of a security control in a specified standard. ',
    }),
  }),
} as const

export type AssociationsModel = {
  [k in keyof typeof AssociationsModel]: UnwrapSchema<(typeof AssociationsModel)[k]>
}
