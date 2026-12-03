import { t, type UnwrapSchema } from 'elysia'
import {
  ApiStageSchema,
  DoubleSchema,
  IntegerSchema,
  PatchOperationSchema,
  QuotaPeriodTypeSchema,
  StringSchema,
} from '../../components/schemas'

export const UsageplansModel = {
  GetUsagePlansQuery: t.Object({
    position: t.Optional(t.String()),
    keyId: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  GetUsagePlansHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateUsagePlanHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateUsagePlanBody: t.Object({
    name: t.String({ description: 'The name of the usage plan.' }),
    description: t.Optional(t.String({ description: 'The description of the usage plan.' })),
    apiStages: t.Optional(
      t.Array(ApiStageSchema, { description: 'The associated API stages of the usage plan.' }),
    ),
    throttle: t.Optional(
      t.Object(
        {
          burstLimit: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
          rateLimit: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
        },
        { description: ' The API request rate limits.' },
      ),
    ),
    quota: t.Optional(
      t.Object(
        {
          limit: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
          offset: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
          period: t.Optional(t.Intersect([QuotaPeriodTypeSchema, t.Unknown()])),
        },
        { description: 'Quotas configured for a usage plan.' },
      ),
    ),
    tags: t.Optional(
      t.Record(t.String(), StringSchema, {
        description:
          'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
      }),
    ),
  }),
  GetUsagePlanKeysParams: t.Object({ usageplanId: t.String() }),
  GetUsagePlanKeysQuery: t.Object({
    position: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    name: t.Optional(t.String()),
  }),
  GetUsagePlanKeysHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateUsagePlanKeyParams: t.Object({ usageplanId: t.String() }),
  CreateUsagePlanKeyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateUsagePlanKeyBody: t.Object({
    keyId: t.String({
      description: 'The identifier of a UsagePlanKey resource for a plan customer.',
    }),
    keyType: t.String({ description: 'The type of a UsagePlanKey resource for a plan customer.' }),
  }),
  GetUsagePlanParams: t.Object({ usageplanId: t.String() }),
  GetUsagePlanHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteUsagePlanParams: t.Object({ usageplanId: t.String() }),
  DeleteUsagePlanHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateUsagePlanParams: t.Object({ usageplanId: t.String() }),
  UpdateUsagePlanHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateUsagePlanBody: t.Object({
    patchOperations: t.Optional(
      t.Array(PatchOperationSchema, {
        description:
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
      }),
    ),
  }),
  GetUsagePlanKeyParams: t.Object({ usageplanId: t.String(), keyId: t.String() }),
  GetUsagePlanKeyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteUsagePlanKeyParams: t.Object({ usageplanId: t.String(), keyId: t.String() }),
  DeleteUsagePlanKeyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetUsageParams: t.Object({ usageplanId: t.String() }),
  GetUsageQuery: t.Object({
    keyId: t.Optional(t.String()),
    startDate: t.String(),
    endDate: t.String(),
    position: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  GetUsageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateUsageParams: t.Object({ usageplanId: t.String(), keyId: t.String() }),
  UpdateUsageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateUsageBody: t.Object({
    patchOperations: t.Optional(
      t.Array(PatchOperationSchema, {
        description:
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
      }),
    ),
  }),
} as const

export type UsageplansModel = {
  [k in keyof typeof UsageplansModel]: UnwrapSchema<(typeof UsageplansModel)[k]>
}
