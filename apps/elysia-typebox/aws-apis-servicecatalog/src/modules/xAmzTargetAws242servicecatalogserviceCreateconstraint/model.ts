import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAws242servicecatalogserviceCreateconstraintModel = {
  CreateConstraintHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWS242ServiceCatalogService.CreateConstraint'),
  }),
} as const

export type XAmzTargetAws242servicecatalogserviceCreateconstraintModel = {
  [k in keyof typeof XAmzTargetAws242servicecatalogserviceCreateconstraintModel]: UnwrapSchema<
    (typeof XAmzTargetAws242servicecatalogserviceCreateconstraintModel)[k]
  >
}
