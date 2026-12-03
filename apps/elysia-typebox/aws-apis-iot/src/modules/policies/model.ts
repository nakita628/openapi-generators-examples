import { t, type UnwrapSchema } from 'elysia'
import { TagSchema } from '../../components/schemas'

export const PoliciesModel = {
  GetPolicyParams: t.Object({
    policyName: t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 128 }),
  }),
  GetPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreatePolicyParams: t.Object({
    policyName: t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 128 }),
  }),
  CreatePolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreatePolicyBody: t.Object({
    policyDocument: t.String({
      pattern: '[\\s\\S]*',
      minLength: 0,
      maxLength: 404600,
      description:
        'The JSON document that describes the policy. <b>policyDocument</b> must have a minimum length of 1, with a maximum length of 2048, excluding whitespace.',
    }),
    tags: t.Optional(
      t.Array(TagSchema, {
        description:
          '<p>Metadata which can be used to manage the policy.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
      }),
    ),
  }),
  DeletePolicyParams: t.Object({
    policyName: t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 128 }),
  }),
  DeletePolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListPolicyVersionsParams: t.Object({
    policyName: t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 128 }),
  }),
  ListPolicyVersionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreatePolicyVersionParams: t.Object({
    policyName: t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 128 }),
  }),
  CreatePolicyVersionQuery: t.Object({ setAsDefault: t.Optional(t.Boolean()) }),
  CreatePolicyVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreatePolicyVersionBody: t.Object({
    policyDocument: t.String({
      pattern: '[\\s\\S]*',
      minLength: 0,
      maxLength: 404600,
      description:
        'The JSON document that describes the policy. Minimum length of 1. Maximum length of 2048, excluding whitespace.',
    }),
  }),
  GetPolicyVersionParams: t.Object({
    policyName: t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 128 }),
    policyVersionId: t.String({ pattern: '[0-9]+' }),
  }),
  GetPolicyVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeletePolicyVersionParams: t.Object({
    policyName: t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 128 }),
    policyVersionId: t.String({ pattern: '[0-9]+' }),
  }),
  DeletePolicyVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  SetDefaultPolicyVersionParams: t.Object({
    policyName: t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 128 }),
    policyVersionId: t.String({ pattern: '[0-9]+' }),
  }),
  SetDefaultPolicyVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListPoliciesQuery: t.Object({
    marker: t.Optional(t.String({ pattern: '[A-Za-z0-9+/]+={0,2}', maxLength: 1024 })),
    pageSize: t.Optional(t.Integer({ minimum: 1, maximum: 250 })),
    isAscendingOrder: t.Optional(t.Boolean()),
  }),
  ListPoliciesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type PoliciesModel = {
  [k in keyof typeof PoliciesModel]: UnwrapSchema<(typeof PoliciesModel)[k]>
}
