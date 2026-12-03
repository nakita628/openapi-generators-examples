import { t, type UnwrapSchema } from 'elysia'
import { PatchOperationSchema, StageKeySchema, StringSchema } from '../../components/schemas'

export const ApikeysModel = {
  GetApiKeysQuery: t.Object({
    position: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    name: t.Optional(t.String()),
    customerId: t.Optional(t.String()),
    includeValues: t.Optional(t.Boolean()),
  }),
  GetApiKeysHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateApiKeyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateApiKeyBody: t.Object({
    name: t.Optional(t.String({ description: 'The name of the ApiKey.' })),
    description: t.Optional(t.String({ description: 'The description of the ApiKey.' })),
    enabled: t.Optional(
      t.Boolean({ description: 'Specifies whether the ApiKey can be used by callers.' }),
    ),
    generateDistinctId: t.Optional(
      t.Boolean({
        description:
          'Specifies whether (<code>true</code>) or not (<code>false</code>) the key identifier is distinct from the created API key value. This parameter is deprecated and should not be used.',
      }),
    ),
    value: t.Optional(t.String({ description: 'Specifies a value of the API key.' })),
    stageKeys: t.Optional(
      t.Array(StageKeySchema, {
        description: 'DEPRECATED FOR USAGE PLANS - Specifies stages associated with the API key.',
      }),
    ),
    customerId: t.Optional(
      t.String({
        description:
          'An AWS Marketplace customer identifier , when integrating with the AWS SaaS Marketplace.',
      }),
    ),
    tags: t.Optional(
      t.Record(t.String(), StringSchema, {
        description:
          'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
      }),
    ),
  }),
  GetApiKeyParams: t.Object({ api_Key: t.String() }),
  GetApiKeyQuery: t.Object({ includeValue: t.Optional(t.Boolean()) }),
  GetApiKeyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteApiKeyParams: t.Object({ api_Key: t.String() }),
  DeleteApiKeyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateApiKeyParams: t.Object({ api_Key: t.String() }),
  UpdateApiKeyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateApiKeyBody: t.Object({
    patchOperations: t.Optional(
      t.Array(PatchOperationSchema, {
        description:
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
      }),
    ),
  }),
} as const

export type ApikeysModel = {
  [k in keyof typeof ApikeysModel]: UnwrapSchema<(typeof ApikeysModel)[k]>
}
