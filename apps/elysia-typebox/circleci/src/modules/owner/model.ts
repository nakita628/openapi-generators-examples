import { t, type UnwrapSchema } from 'elysia'
import { DecisionLogSchema } from '../../components/schemas'

export const OwnerModel = {
  GetDecisionLogsParams: t.Object({ ownerID: t.String(), context: t.String() }),
  GetDecisionLogsQuery: t.Object({
    status: t.Optional(t.String()),
    after: t.Optional(t.Date()),
    before: t.Optional(t.Date()),
    branch: t.Optional(t.String()),
    project_id: t.Optional(t.String()),
    build_number: t.Optional(t.String()),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  GetDecisionLogsResponse200: t.Array(DecisionLogSchema),
  GetDecisionLogsResponse400: t.Object({
    error: t.String({ example: 'OwnerID: must be a valid UUID.' }),
  }),
  GetDecisionLogsResponse401: t.Object({ error: t.String({ example: 'Unauthorized' }) }),
  GetDecisionLogsResponse403: t.Object({ error: t.String({ example: 'Forbidden' }) }),
  GetDecisionLogsResponse500: t.Object({ error: t.String({ example: 'unexpected server error' }) }),
  MakeDecisionParams: t.Object({ ownerID: t.String(), context: t.String() }),
  MakeDecisionBody: t.Object({ input: t.String(), metadata: t.Optional(t.Object({})) }),
  MakeDecisionResponse400: t.Object({
    error: t.String({ example: 'context: must be a valid value.' }),
  }),
  MakeDecisionResponse401: t.Object({ error: t.String({ example: 'Unauthorized.' }) }),
  MakeDecisionResponse500: t.Object({
    error: t.String({ example: 'There was an error processing your request.' }),
  }),
  GetDecisionSettingsParams: t.Object({ ownerID: t.String(), context: t.String() }),
  GetDecisionSettingsResponse400: t.Object({
    error: t.String({ example: 'OwnerID: must be a valid UUID.' }),
  }),
  GetDecisionSettingsResponse401: t.Object({ error: t.String({ example: 'Unauthorized' }) }),
  GetDecisionSettingsResponse403: t.Object({ error: t.String({ example: 'Forbidden' }) }),
  GetDecisionSettingsResponse500: t.Object({
    error: t.String({ example: 'unexpected server error' }),
  }),
  SetDecisionSettingsParams: t.Object({ ownerID: t.String(), context: t.String() }),
  SetDecisionSettingsResponse400: t.Object({
    error: t.String({ example: 'OwnerID: must be a valid UUID.' }),
  }),
  SetDecisionSettingsResponse401: t.Object({ error: t.String({ example: 'Unauthorized' }) }),
  SetDecisionSettingsResponse403: t.Object({ error: t.String({ example: 'Forbidden' }) }),
  SetDecisionSettingsResponse500: t.Object({
    error: t.String({ example: 'unexpected server error' }),
  }),
  GetDecisionLogParams: t.Object({
    ownerID: t.String(),
    context: t.String(),
    decisionID: t.String(),
  }),
  GetDecisionLogResponse400: t.Object({
    error: t.String({ example: 'OwnerID: must be a valid UUID.' }),
  }),
  GetDecisionLogResponse401: t.Object({ error: t.String({ example: 'Unauthorized' }) }),
  GetDecisionLogResponse403: t.Object({ error: t.String({ example: 'Forbidden' }) }),
  GetDecisionLogResponse404: t.Object({ error: t.String({ example: 'decision log not found' }) }),
  GetDecisionLogResponse500: t.Object({ error: t.String({ example: 'unexpected server error' }) }),
  GetDecisionLogPolicyBundleParams: t.Object({
    ownerID: t.String(),
    context: t.String(),
    decisionID: t.String(),
  }),
  GetDecisionLogPolicyBundleResponse400: t.Object({
    error: t.String({ example: 'OwnerID: must be a valid UUID.' }),
  }),
  GetDecisionLogPolicyBundleResponse401: t.Object({ error: t.String({ example: 'Unauthorized' }) }),
  GetDecisionLogPolicyBundleResponse403: t.Object({ error: t.String({ example: 'Forbidden' }) }),
  GetDecisionLogPolicyBundleResponse404: t.Object({
    error: t.String({ example: 'decision log not found' }),
  }),
  GetDecisionLogPolicyBundleResponse500: t.Object({
    error: t.String({ example: 'unexpected server error' }),
  }),
  GetPolicyBundleParams: t.Object({ ownerID: t.String(), context: t.String() }),
  GetPolicyBundleResponse400: t.Object({
    error: t.String({ example: 'OwnerID: must be a valid UUID.' }),
  }),
  GetPolicyBundleResponse401: t.Object({ error: t.String({ example: 'Unauthorized' }) }),
  GetPolicyBundleResponse403: t.Object({ error: t.String({ example: 'Forbidden' }) }),
  GetPolicyBundleResponse500: t.Object({ error: t.String({ example: 'unexpected server error' }) }),
  CreatePolicyBundleParams: t.Object({ ownerID: t.String(), context: t.String() }),
  CreatePolicyBundleQuery: t.Object({ dry: t.Optional(t.Boolean()) }),
  CreatePolicyBundleResponse400: t.Object({
    error: t.String({ example: 'OwnerID: must be a valid UUID.' }),
  }),
  CreatePolicyBundleResponse401: t.Object({ error: t.String({ example: 'Unauthorized' }) }),
  CreatePolicyBundleResponse403: t.Object({ error: t.String({ example: 'Forbidden' }) }),
  CreatePolicyBundleResponse413: t.Object({
    error: t.String({ example: 'http: request payload too large' }),
  }),
  CreatePolicyBundleResponse500: t.Object({
    error: t.String({ example: 'unexpected server error' }),
  }),
  GetPolicyDocumentParams: t.Object({
    ownerID: t.String(),
    context: t.String(),
    policyName: t.String(),
  }),
  GetPolicyDocumentResponse400: t.Object({
    error: t.String({ example: 'OwnerID: must be a valid UUID.' }),
  }),
  GetPolicyDocumentResponse401: t.Object({ error: t.String({ example: 'Unauthorized' }) }),
  GetPolicyDocumentResponse403: t.Object({ error: t.String({ example: 'Forbidden' }) }),
  GetPolicyDocumentResponse404: t.Object({ error: t.String({ example: 'policy not found' }) }),
  GetPolicyDocumentResponse500: t.Object({
    error: t.String({ example: 'unexpected server error' }),
  }),
} as const

export type OwnerModel = { [k in keyof typeof OwnerModel]: UnwrapSchema<(typeof OwnerModel)[k]> }
