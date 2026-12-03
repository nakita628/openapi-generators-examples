import { t, type UnwrapSchema } from 'elysia'
import {
  _200ExplanationsSchema,
  _200MetricsSchema,
  _200ProvenanceSchema,
  _200ResultSchema,
} from '../../components/schemas'

export const V1Model = {
  postCompileQuery: t.Object({
    pretty: t.Optional(t.Boolean()),
    explain: t.Optional(t.String()),
    metrics: t.Optional(t.Boolean()),
    instrument: t.Optional(t.Boolean()),
  }),
  postCompileResponse200: t.Intersect([
    _200ResultSchema,
    _200MetricsSchema,
    _200ExplanationsSchema,
  ]),
  getConfigQuery: t.Object({ pretty: t.Optional(t.Boolean()) }),
  getDocumentParams: t.Object({ path: t.String() }),
  getDocumentQuery: t.Object({
    input: t.Optional(
      t.Record(t.String(), t.Unknown(), { example: { input: { example: { flag: true } } } }),
    ),
    pretty: t.Optional(t.Boolean()),
    provenance: t.Optional(t.Boolean()),
    explain: t.Optional(t.String()),
    metrics: t.Optional(t.Boolean()),
    instrument: t.Optional(t.Boolean()),
  }),
  getDocumentResponse200: t.Intersect([
    _200ResultSchema,
    _200ProvenanceSchema,
    _200MetricsSchema,
    _200ExplanationsSchema,
  ]),
  putDocumentParams: t.Object({ path: t.String() }),
  putDocumentHeaders: t.Object({ 'if-none-match': t.Optional(t.String()) }),
  getDocumentWithPathParams: t.Object({ path: t.String() }),
  getDocumentWithPathQuery: t.Object({
    pretty: t.Optional(t.Boolean()),
    provenance: t.Optional(t.Boolean()),
    explain: t.Optional(t.String()),
    metrics: t.Optional(t.Boolean()),
    instrument: t.Optional(t.Boolean()),
  }),
  getDocumentWithPathResponse200: t.Intersect([
    _200ResultSchema,
    _200ProvenanceSchema,
    _200MetricsSchema,
    _200ExplanationsSchema,
  ]),
  deleteDocumentParams: t.Object({ path: t.String() }),
  patchDocumentParams: t.Object({ path: t.String() }),
  getPoliciesQuery: t.Object({ pretty: t.Optional(t.Boolean()) }),
  getPolicyModuleParams: t.Object({ id: t.String() }),
  getPolicyModuleQuery: t.Object({ pretty: t.Optional(t.Boolean()) }),
  putPolicyModuleParams: t.Object({ id: t.String() }),
  putPolicyModuleQuery: t.Object({
    pretty: t.Optional(t.Boolean()),
    metrics: t.Optional(t.Boolean()),
  }),
  deletePolicyModuleParams: t.Object({ id: t.String() }),
  deletePolicyModuleQuery: t.Object({ pretty: t.Optional(t.Boolean()) }),
  deletePolicyModuleResponse200: t.Intersect([
    _200ResultSchema,
    _200ProvenanceSchema,
    _200MetricsSchema,
    _200ExplanationsSchema,
  ]),
  getQueryQuery: t.Object({
    q: t.String(),
    pretty: t.Optional(t.Boolean()),
    explain: t.Optional(t.String()),
    metrics: t.Optional(t.Boolean()),
  }),
  getQueryResponse200: t.Intersect([_200ResultSchema, _200MetricsSchema, _200ExplanationsSchema]),
  postQueryQuery: t.Object({
    pretty: t.Optional(t.Boolean()),
    explain: t.Optional(t.String()),
    metrics: t.Optional(t.Boolean()),
  }),
  postQueryResponse200: t.Intersect([_200ResultSchema, _200MetricsSchema, _200ExplanationsSchema]),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
