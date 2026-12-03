import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAws242servicecatalogserviceDescribeserviceactionexecutionparametersModel = {
  DescribeServiceActionExecutionParametersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal(
      'AWS242ServiceCatalogService.DescribeServiceActionExecutionParameters',
    ),
  }),
} as const

export type XAmzTargetAws242servicecatalogserviceDescribeserviceactionexecutionparametersModel = {
  [
    k in keyof typeof XAmzTargetAws242servicecatalogserviceDescribeserviceactionexecutionparametersModel
  ]: UnwrapSchema<
    (typeof XAmzTargetAws242servicecatalogserviceDescribeserviceactionexecutionparametersModel)[k]
  >
}
