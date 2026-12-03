import { t, type UnwrapSchema } from 'elysia'
import {
  AttributeMapSchema,
  FixedRateSchema,
  HTTPMethodSchema,
  HostSchema,
  PrioritySchema,
  ReservoirSizeSchema,
  ResourceARNSchema,
  RuleNameSchema,
  ServiceNameSchema,
  ServiceTypeSchema,
  StringSchema,
  TagSchema,
  URLPathSchema,
  VersionSchema,
} from '../../components/schemas'

export const CreatesamplingruleModel = {
  CreateSamplingRuleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateSamplingRuleBody: t.Object({
    SamplingRule: t.Object(
      {
        RuleName: t.Optional(t.Intersect([RuleNameSchema, t.Unknown()])),
        RuleARN: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        ResourceARN: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
        Priority: t.Optional(t.Intersect([PrioritySchema, t.Unknown()])),
        FixedRate: t.Optional(t.Intersect([FixedRateSchema, t.Unknown()])),
        ReservoirSize: t.Optional(t.Intersect([ReservoirSizeSchema, t.Unknown()])),
        ServiceName: t.Optional(t.Intersect([ServiceNameSchema, t.Unknown()])),
        ServiceType: t.Optional(t.Intersect([ServiceTypeSchema, t.Unknown()])),
        Host: t.Optional(t.Intersect([HostSchema, t.Unknown()])),
        HTTPMethod: t.Optional(t.Intersect([HTTPMethodSchema, t.Unknown()])),
        URLPath: t.Optional(t.Intersect([URLPathSchema, t.Unknown()])),
        Version: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
        Attributes: t.Optional(t.Intersect([AttributeMapSchema, t.Unknown()])),
      },
      {
        description:
          "A sampling rule that services use to decide whether to instrument a request. Rule fields can match properties of the service, or properties of a request. The service can ignore rules that don't match its properties.",
      },
    ),
    Tags: t.Optional(
      t.Array(TagSchema, {
        minItems: 0,
        maxItems: 200,
        description:
          '<p>A map that contains one or more tag keys and tag values to attach to an X-Ray sampling rule. For more information about ways to use tags, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a> in the <i>Amazon Web Services General Reference</i>.</p> <p>The following restrictions apply to tags:</p> <ul> <li> <p>Maximum number of user-applied tags per resource: 50</p> </li> <li> <p>Maximum tag key length: 128 Unicode characters</p> </li> <li> <p>Maximum tag value length: 256 Unicode characters</p> </li> <li> <p>Valid values for key and value: a-z, A-Z, 0-9, space, and the following characters: _ . : / = + - and @</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Don\'t use <code>aws:</code> as a prefix for keys; it\'s reserved for Amazon Web Services use.</p> </li> </ul>',
      }),
    ),
  }),
} as const

export type CreatesamplingruleModel = {
  [k in keyof typeof CreatesamplingruleModel]: UnwrapSchema<(typeof CreatesamplingruleModel)[k]>
}
