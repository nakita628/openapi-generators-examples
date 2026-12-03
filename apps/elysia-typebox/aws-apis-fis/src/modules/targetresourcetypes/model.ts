import { t, type UnwrapSchema } from 'elysia'

export const TargetresourcetypesModel = {
  GetTargetResourceTypeParams: t.Object({
    resourceType: t.String({ pattern: '[\\S]+', maxLength: 128 }),
  }),
  GetTargetResourceTypeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListTargetResourceTypesQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    nextToken: t.Optional(t.String({ pattern: '[\\S]+', minLength: 1, maxLength: 1024 })),
  }),
  ListTargetResourceTypesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type TargetresourcetypesModel = {
  [k in keyof typeof TargetresourcetypesModel]: UnwrapSchema<(typeof TargetresourcetypesModel)[k]>
}
