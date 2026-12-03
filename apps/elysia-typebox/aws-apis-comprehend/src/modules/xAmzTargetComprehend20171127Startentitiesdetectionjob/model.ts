import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetComprehend20171127StartentitiesdetectionjobModel = {
  StartEntitiesDetectionJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('Comprehend_20171127.StartEntitiesDetectionJob'),
  }),
} as const

export type XAmzTargetComprehend20171127StartentitiesdetectionjobModel = {
  [k in keyof typeof XAmzTargetComprehend20171127StartentitiesdetectionjobModel]: UnwrapSchema<
    (typeof XAmzTargetComprehend20171127StartentitiesdetectionjobModel)[k]
  >
}
