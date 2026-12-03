import { t, type UnwrapSchema } from 'elysia'
import { ParameterSchema } from '../../components/schemas'

export const ActionEstimatetemplatecostModel = {
  GET_EstimateTemplateCostQuery: t.Object({
    TemplateBody: t.Optional(t.String({ minLength: 1 })),
    TemplateURL: t.Optional(t.String({ minLength: 1, maxLength: 1024 })),
    Parameters: t.Optional(t.Array(ParameterSchema)),
    Action: t.Literal('EstimateTemplateCost'),
    Version: t.Literal('2010-05-15'),
  }),
  GET_EstimateTemplateCostHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_EstimateTemplateCostQuery: t.Object({
    Action: t.Literal('EstimateTemplateCost'),
    Version: t.Literal('2010-05-15'),
  }),
  POST_EstimateTemplateCostHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionEstimatetemplatecostModel = {
  [k in keyof typeof ActionEstimatetemplatecostModel]: UnwrapSchema<
    (typeof ActionEstimatetemplatecostModel)[k]
  >
}
