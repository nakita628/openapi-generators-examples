import { t, type UnwrapSchema } from 'elysia'
import {
  AttributeMapSchema,
  HTTPMethodSchema,
  HostSchema,
  NullableDoubleSchema,
  NullableIntegerSchema,
  ResourceARNSchema,
  RuleNameSchema,
  ServiceNameSchema,
  ServiceTypeSchema,
  StringSchema,
  URLPathSchema,
} from '../../components/schemas'

export const UpdatesamplingruleModel = {
  UpdateSamplingRuleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateSamplingRuleBody: t.Object({
    SamplingRuleUpdate: t.Object(
      {
        RuleName: t.Optional(t.Intersect([RuleNameSchema, t.Unknown()])),
        RuleARN: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        ResourceARN: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
        Priority: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
        FixedRate: t.Optional(t.Intersect([NullableDoubleSchema, t.Unknown()])),
        ReservoirSize: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
        Host: t.Optional(t.Intersect([HostSchema, t.Unknown()])),
        ServiceName: t.Optional(t.Intersect([ServiceNameSchema, t.Unknown()])),
        ServiceType: t.Optional(t.Intersect([ServiceTypeSchema, t.Unknown()])),
        HTTPMethod: t.Optional(t.Intersect([HTTPMethodSchema, t.Unknown()])),
        URLPath: t.Optional(t.Intersect([URLPathSchema, t.Unknown()])),
        Attributes: t.Optional(t.Intersect([AttributeMapSchema, t.Unknown()])),
      },
      { description: "A document specifying changes to a sampling rule's configuration." },
    ),
  }),
} as const

export type UpdatesamplingruleModel = {
  [k in keyof typeof UpdatesamplingruleModel]: UnwrapSchema<(typeof UpdatesamplingruleModel)[k]>
}
