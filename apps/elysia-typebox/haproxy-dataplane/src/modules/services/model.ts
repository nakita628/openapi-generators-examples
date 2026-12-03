import { t, type UnwrapSchema } from 'elysia'
import { StickTableEntrySchema } from '../../components/schemas'

export const ServicesModel = {
  getAcmeProvidersQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  createAcmeProviderQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getAcmeProviderParams: t.Object({ name: t.String() }),
  getAcmeProviderQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  editAcmeProviderParams: t.Object({ name: t.String() }),
  editAcmeProviderQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteAcmeProviderParams: t.Object({ name: t.String() }),
  deleteAcmeProviderQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getBackendsQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    full_section: t.Optional(t.Boolean({ default: false })),
  }),
  createBackendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
    full_section: t.Optional(t.Boolean({ default: false })),
  }),
  getBackendParams: t.Object({ parent_name: t.String() }),
  getBackendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    full_section: t.Optional(t.Boolean({ default: false })),
  }),
  replaceBackendParams: t.Object({ parent_name: t.String() }),
  replaceBackendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
    full_section: t.Optional(t.Boolean({ default: false })),
  }),
  deleteBackendParams: t.Object({ parent_name: t.String() }),
  deleteBackendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getAllAclBackendParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getAllAclBackendQuery: t.Object({
    acl_name: t.Optional(t.String()),
    transaction_id: t.Optional(t.String()),
  }),
  replaceAllAclBackendParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceAllAclBackendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getAclBackendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getAclBackendQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceAclBackendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceAclBackendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  createAclBackendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  createAclBackendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteAclBackendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  deleteAclBackendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getAllFilterConfigBackendParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getAllFilterConfigBackendQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceAllFilterConfigBackendParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceAllFilterConfigBackendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getFilterConfigBackendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getFilterConfigBackendQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceFilterConfigBackendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceFilterConfigBackendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  createFilterConfigBackendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  createFilterConfigBackendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteFilterConfigBackendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  deleteFilterConfigBackendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getAllFilterRuleBackendParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getAllFilterRuleBackendQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceAllFilterRuleBackendParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceAllFilterRuleBackendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getFilterRuleBackendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getFilterRuleBackendQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceFilterRuleBackendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceFilterRuleBackendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  createFilterRuleBackendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  createFilterRuleBackendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteFilterRuleBackendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  deleteFilterRuleBackendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getAllFilterSequenceBackendParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getAllFilterSequenceBackendQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceAllFilterSequenceBackendParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceAllFilterSequenceBackendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getFilterSequenceBackendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getFilterSequenceBackendQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceFilterSequenceBackendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceFilterSequenceBackendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  createFilterSequenceBackendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  createFilterSequenceBackendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteFilterSequenceBackendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  deleteFilterSequenceBackendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getAllFilterBackendParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getAllFilterBackendQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceAllFilterBackendParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceAllFilterBackendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getFilterBackendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getFilterBackendQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceFilterBackendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceFilterBackendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  createFilterBackendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  createFilterBackendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteFilterBackendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  deleteFilterBackendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getAllHTTPAfterResponseRuleBackendParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getAllHTTPAfterResponseRuleBackendQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceAllHTTPAfterResponseRuleBackendParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceAllHTTPAfterResponseRuleBackendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getHTTPAfterResponseRuleBackendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getHTTPAfterResponseRuleBackendQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceHTTPAfterResponseRuleBackendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceHTTPAfterResponseRuleBackendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  createHTTPAfterResponseRuleBackendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  createHTTPAfterResponseRuleBackendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteHTTPAfterResponseRuleBackendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  deleteHTTPAfterResponseRuleBackendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getAllHTTPCheckBackendParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getAllHTTPCheckBackendQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceAllHTTPCheckBackendParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceAllHTTPCheckBackendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getHTTPCheckBackendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getHTTPCheckBackendQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceHTTPCheckBackendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceHTTPCheckBackendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  createHTTPCheckBackendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  createHTTPCheckBackendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteHTTPCheckBackendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  deleteHTTPCheckBackendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getAllHTTPErrorRuleBackendParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getAllHTTPErrorRuleBackendQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceAllHTTPErrorRuleBackendParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceAllHTTPErrorRuleBackendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getHTTPErrorRuleBackendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getHTTPErrorRuleBackendQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceHTTPErrorRuleBackendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceHTTPErrorRuleBackendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  createHTTPErrorRuleBackendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  createHTTPErrorRuleBackendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteHTTPErrorRuleBackendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  deleteHTTPErrorRuleBackendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getAllHTTPRequestRuleBackendParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getAllHTTPRequestRuleBackendQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceAllHTTPRequestRuleBackendParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceAllHTTPRequestRuleBackendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getHTTPRequestRuleBackendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getHTTPRequestRuleBackendQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceHTTPRequestRuleBackendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceHTTPRequestRuleBackendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  createHTTPRequestRuleBackendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  createHTTPRequestRuleBackendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteHTTPRequestRuleBackendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  deleteHTTPRequestRuleBackendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getAllHTTPResponseRuleBackendParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getAllHTTPResponseRuleBackendQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceAllHTTPResponseRuleBackendParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceAllHTTPResponseRuleBackendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getHTTPResponseRuleBackendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getHTTPResponseRuleBackendQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceHTTPResponseRuleBackendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceHTTPResponseRuleBackendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  createHTTPResponseRuleBackendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  createHTTPResponseRuleBackendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteHTTPResponseRuleBackendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  deleteHTTPResponseRuleBackendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getAllLogTargetBackendParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getAllLogTargetBackendQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceAllLogTargetBackendParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceAllLogTargetBackendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getLogTargetBackendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getLogTargetBackendQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceLogTargetBackendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceLogTargetBackendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  createLogTargetBackendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  createLogTargetBackendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteLogTargetBackendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  deleteLogTargetBackendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getServerSwitchingRulesParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getServerSwitchingRulesQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceServerSwitchingRulesParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceServerSwitchingRulesQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getServerSwitchingRuleParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getServerSwitchingRuleQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceServerSwitchingRuleParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceServerSwitchingRuleQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  createServerSwitchingRuleParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  createServerSwitchingRuleQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteServerSwitchingRuleParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  deleteServerSwitchingRuleQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getServerTemplatesParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getServerTemplatesQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  createServerTemplateParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  createServerTemplateQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getServerTemplateParams: t.Object({
    prefix: t.String(),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getServerTemplateQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceServerTemplateParams: t.Object({
    prefix: t.String(),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceServerTemplateQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteServerTemplateParams: t.Object({
    prefix: t.String(),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  deleteServerTemplateQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getAllServerBackendParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getAllServerBackendQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  createServerBackendParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  createServerBackendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getServerBackendParams: t.Object({
    name: t.String(),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getServerBackendQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceServerBackendParams: t.Object({
    name: t.String(),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceServerBackendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteServerBackendParams: t.Object({
    name: t.String(),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  deleteServerBackendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getStickRulesParams: t.Object({ parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }) }),
  getStickRulesQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceStickRulesParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceStickRulesQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getStickRuleParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getStickRuleQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceStickRuleParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceStickRuleQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  createStickRuleParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  createStickRuleQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteStickRuleParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  deleteStickRuleQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getAllTCPCheckBackendParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getAllTCPCheckBackendQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceAllTCPCheckBackendParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceAllTCPCheckBackendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getTCPCheckBackendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getTCPCheckBackendQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceTCPCheckBackendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceTCPCheckBackendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  createTCPCheckBackendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  createTCPCheckBackendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteTCPCheckBackendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  deleteTCPCheckBackendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getAllTCPRequestRuleBackendParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getAllTCPRequestRuleBackendQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceAllTCPRequestRuleBackendParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceAllTCPRequestRuleBackendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getTCPRequestRuleBackendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getTCPRequestRuleBackendQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceTCPRequestRuleBackendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceTCPRequestRuleBackendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  createTCPRequestRuleBackendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  createTCPRequestRuleBackendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteTCPRequestRuleBackendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  deleteTCPRequestRuleBackendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getAllTCPResponseRuleBackendParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getAllTCPResponseRuleBackendQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceAllTCPResponseRuleBackendParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceAllTCPResponseRuleBackendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getTCPResponseRuleBackendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getTCPResponseRuleBackendQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceTCPResponseRuleBackendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceTCPResponseRuleBackendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  createTCPResponseRuleBackendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  createTCPResponseRuleBackendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteTCPResponseRuleBackendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  deleteTCPResponseRuleBackendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getCachesQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  createCacheQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getCacheParams: t.Object({ name: t.String() }),
  getCacheQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceCacheParams: t.Object({ name: t.String() }),
  replaceCacheQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteCacheParams: t.Object({ name: t.String() }),
  deleteCacheQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getCrtStoresQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    full_section: t.Optional(t.Boolean({ default: false })),
  }),
  createCrtStoreQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
    full_section: t.Optional(t.Boolean({ default: false })),
  }),
  getCrtLoadsParams: t.Object({ crt_store: t.String() }),
  getCrtLoadsQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  createCrtLoadParams: t.Object({ crt_store: t.String() }),
  createCrtLoadQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getCrtLoadParams: t.Object({ crt_store: t.String(), certificate: t.String() }),
  getCrtLoadQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceCrtLoadParams: t.Object({ crt_store: t.String(), certificate: t.String() }),
  replaceCrtLoadQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteCrtLoadParams: t.Object({ crt_store: t.String(), certificate: t.String() }),
  deleteCrtLoadQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getCrtStoreParams: t.Object({ crt_store: t.String() }),
  getCrtStoreQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    full_section: t.Optional(t.Boolean({ default: false })),
  }),
  editCrtStoreParams: t.Object({ crt_store: t.String() }),
  editCrtStoreQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
    full_section: t.Optional(t.Boolean({ default: false })),
  }),
  deleteCrtStoreParams: t.Object({ crt_store: t.String() }),
  deleteCrtStoreQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
    full_section: t.Optional(t.Boolean({ default: false })),
  }),
  getDefaultsSectionsQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    full_section: t.Optional(t.Boolean({ default: false })),
  }),
  createDefaultsSectionQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
    full_section: t.Optional(t.Boolean({ default: false })),
  }),
  addDefaultsSectionQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
    full_section: t.Optional(t.Boolean({ default: false })),
  }),
  getDefaultsSectionParams: t.Object({ parent_name: t.String() }),
  getDefaultsSectionQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    full_section: t.Optional(t.Boolean({ default: false })),
  }),
  replaceDefaultsSectionParams: t.Object({ parent_name: t.String() }),
  replaceDefaultsSectionQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
    full_section: t.Optional(t.Boolean({ default: false })),
  }),
  deleteDefaultsSectionParams: t.Object({ parent_name: t.String() }),
  deleteDefaultsSectionQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
    full_section: t.Optional(t.Boolean({ default: false })),
  }),
  getAllAclDefaultsParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getAllAclDefaultsQuery: t.Object({
    acl_name: t.Optional(t.String()),
    transaction_id: t.Optional(t.String()),
  }),
  replaceAllAclDefaultsParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceAllAclDefaultsQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getAclDefaultsParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getAclDefaultsQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceAclDefaultsParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceAclDefaultsQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  createAclDefaultsParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  createAclDefaultsQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteAclDefaultsParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  deleteAclDefaultsQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getAllFilterConfigDefaultsParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getAllFilterConfigDefaultsQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceAllFilterConfigDefaultsParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceAllFilterConfigDefaultsQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getFilterConfigDefaultsParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getFilterConfigDefaultsQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceFilterConfigDefaultsParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceFilterConfigDefaultsQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  createFilterConfigDefaultsParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  createFilterConfigDefaultsQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteFilterConfigDefaultsParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  deleteFilterConfigDefaultsQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getAllFilterRuleDefaultsParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getAllFilterRuleDefaultsQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceAllFilterRuleDefaultsParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceAllFilterRuleDefaultsQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getFilterRuleDefaultsParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getFilterRuleDefaultsQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceFilterRuleDefaultsParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceFilterRuleDefaultsQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  createFilterRuleDefaultsParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  createFilterRuleDefaultsQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteFilterRuleDefaultsParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  deleteFilterRuleDefaultsQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getAllFilterSequenceDefaultsParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getAllFilterSequenceDefaultsQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceAllFilterSequenceDefaultsParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceAllFilterSequenceDefaultsQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getFilterSequenceDefaultsParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getFilterSequenceDefaultsQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceFilterSequenceDefaultsParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceFilterSequenceDefaultsQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  createFilterSequenceDefaultsParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  createFilterSequenceDefaultsQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteFilterSequenceDefaultsParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  deleteFilterSequenceDefaultsQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getAllHTTPAfterResponseRuleDefaultsParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getAllHTTPAfterResponseRuleDefaultsQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceAllHTTPAfterResponseRuleDefaultsParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceAllHTTPAfterResponseRuleDefaultsQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getHTTPAfterResponseRuleDefaultsParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getHTTPAfterResponseRuleDefaultsQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceHTTPAfterResponseRuleDefaultsParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceHTTPAfterResponseRuleDefaultsQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  createHTTPAfterResponseRuleDefaultsParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  createHTTPAfterResponseRuleDefaultsQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteHTTPAfterResponseRuleDefaultsParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  deleteHTTPAfterResponseRuleDefaultsQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getAllHTTPCheckDefaultsParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getAllHTTPCheckDefaultsQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceAllHTTPCheckDefaultsParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceAllHTTPCheckDefaultsQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getHTTPCheckDefaultsParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getHTTPCheckDefaultsQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceHTTPCheckDefaultsParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceHTTPCheckDefaultsQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  createHTTPCheckDefaultsParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  createHTTPCheckDefaultsQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteHTTPCheckDefaultsParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  deleteHTTPCheckDefaultsQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getAllHTTPErrorRuleDefaultsParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getAllHTTPErrorRuleDefaultsQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceAllHTTPErrorRuleDefaultsParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceAllHTTPErrorRuleDefaultsQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getHTTPErrorRuleDefaultsParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getHTTPErrorRuleDefaultsQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceHTTPErrorRuleDefaultsParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceHTTPErrorRuleDefaultsQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  createHTTPErrorRuleDefaultsParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  createHTTPErrorRuleDefaultsQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteHTTPErrorRuleDefaultsParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  deleteHTTPErrorRuleDefaultsQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getAllHTTPRequestRuleDefaultsParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getAllHTTPRequestRuleDefaultsQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceAllHTTPRequestRuleDefaultsParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceAllHTTPRequestRuleDefaultsQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getHTTPRequestRuleDefaultsParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getHTTPRequestRuleDefaultsQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceHTTPRequestRuleDefaultsParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceHTTPRequestRuleDefaultsQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  createHTTPRequestRuleDefaultsParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  createHTTPRequestRuleDefaultsQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteHTTPRequestRuleDefaultsParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  deleteHTTPRequestRuleDefaultsQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getAllHTTPResponseRuleDefaultsParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getAllHTTPResponseRuleDefaultsQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceAllHTTPResponseRuleDefaultsParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceAllHTTPResponseRuleDefaultsQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getHTTPResponseRuleDefaultsParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getHTTPResponseRuleDefaultsQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceHTTPResponseRuleDefaultsParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceHTTPResponseRuleDefaultsQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  createHTTPResponseRuleDefaultsParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  createHTTPResponseRuleDefaultsQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteHTTPResponseRuleDefaultsParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  deleteHTTPResponseRuleDefaultsQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getAllLogTargetDefaultsParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getAllLogTargetDefaultsQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceAllLogTargetDefaultsParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceAllLogTargetDefaultsQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getLogTargetDefaultsParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getLogTargetDefaultsQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceLogTargetDefaultsParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceLogTargetDefaultsQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  createLogTargetDefaultsParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  createLogTargetDefaultsQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteLogTargetDefaultsParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  deleteLogTargetDefaultsQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getAllQUICInitialRuleDefaultsParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getAllQUICInitialRuleDefaultsQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceAllQUICInitialRuleDefaultsParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceAllQUICInitialRuleDefaultsQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getQUICInitialRuleDefaultsParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getQUICInitialRuleDefaultsQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceQUICInitialRuleDefaultsParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceQUICInitialRuleDefaultsQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  createQUICInitialRuleDefaultsParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  createQUICInitialRuleDefaultsQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteQUICInitialRuleDefaultsParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  deleteQUICInitialRuleDefaultsQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getAllTCPCheckDefaultsParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getAllTCPCheckDefaultsQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceAllTCPCheckDefaultsParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceAllTCPCheckDefaultsQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getTCPCheckDefaultsParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getTCPCheckDefaultsQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceTCPCheckDefaultsParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceTCPCheckDefaultsQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  createTCPCheckDefaultsParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  createTCPCheckDefaultsQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteTCPCheckDefaultsParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  deleteTCPCheckDefaultsQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getAllTCPRequestRuleDefaultsParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getAllTCPRequestRuleDefaultsQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceAllTCPRequestRuleDefaultsParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceAllTCPRequestRuleDefaultsQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getTCPRequestRuleDefaultsParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getTCPRequestRuleDefaultsQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceTCPRequestRuleDefaultsParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceTCPRequestRuleDefaultsQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  createTCPRequestRuleDefaultsParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  createTCPRequestRuleDefaultsQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteTCPRequestRuleDefaultsParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  deleteTCPRequestRuleDefaultsQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getAllTCPResponseRuleDefaultsParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getAllTCPResponseRuleDefaultsQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceAllTCPResponseRuleDefaultsParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceAllTCPResponseRuleDefaultsQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getTCPResponseRuleDefaultsParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getTCPResponseRuleDefaultsQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceTCPResponseRuleDefaultsParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceTCPResponseRuleDefaultsQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  createTCPResponseRuleDefaultsParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  createTCPResponseRuleDefaultsQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteTCPResponseRuleDefaultsParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  deleteTCPResponseRuleDefaultsQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getFCGIAppsQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    full_section: t.Optional(t.Boolean({ default: false })),
  }),
  createFCGIAppQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
    full_section: t.Optional(t.Boolean({ default: false })),
  }),
  getFCGIAppParams: t.Object({ parent_name: t.String() }),
  getFCGIAppQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    full_section: t.Optional(t.Boolean({ default: false })),
  }),
  replaceFCGIAppParams: t.Object({ parent_name: t.String() }),
  replaceFCGIAppQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
    full_section: t.Optional(t.Boolean({ default: false })),
  }),
  deleteFCGIAppParams: t.Object({ parent_name: t.String() }),
  deleteFCGIAppQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getAllAclFCGIAppParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getAllAclFCGIAppQuery: t.Object({
    acl_name: t.Optional(t.String()),
    transaction_id: t.Optional(t.String()),
  }),
  replaceAllAclFCGIAppParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceAllAclFCGIAppQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getAclFCGIAppParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getAclFCGIAppQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceAclFCGIAppParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceAclFCGIAppQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  createAclFCGIAppParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  createAclFCGIAppQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteAclFCGIAppParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  deleteAclFCGIAppQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getFrontendsQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    full_section: t.Optional(t.Boolean({ default: false })),
  }),
  createFrontendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
    full_section: t.Optional(t.Boolean({ default: false })),
  }),
  getFrontendParams: t.Object({ parent_name: t.String() }),
  getFrontendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    full_section: t.Optional(t.Boolean({ default: false })),
  }),
  replaceFrontendParams: t.Object({ parent_name: t.String() }),
  replaceFrontendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
    full_section: t.Optional(t.Boolean({ default: false })),
  }),
  deleteFrontendParams: t.Object({ parent_name: t.String() }),
  deleteFrontendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getAllAclFrontendParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getAllAclFrontendQuery: t.Object({
    acl_name: t.Optional(t.String()),
    transaction_id: t.Optional(t.String()),
  }),
  replaceAllAclFrontendParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceAllAclFrontendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getAclFrontendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getAclFrontendQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceAclFrontendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceAclFrontendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  createAclFrontendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  createAclFrontendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteAclFrontendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  deleteAclFrontendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getBackendSwitchingRulesParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getBackendSwitchingRulesQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceBackendSwitchingRulesParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceBackendSwitchingRulesQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getBackendSwitchingRuleParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getBackendSwitchingRuleQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceBackendSwitchingRuleParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceBackendSwitchingRuleQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  createBackendSwitchingRuleParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  createBackendSwitchingRuleQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteBackendSwitchingRuleParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  deleteBackendSwitchingRuleQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getAllBindFrontendParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getAllBindFrontendQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  createBindFrontendParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  createBindFrontendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getBindFrontendParams: t.Object({
    name: t.String(),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getBindFrontendQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceBindFrontendParams: t.Object({
    name: t.String(),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceBindFrontendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteBindFrontendParams: t.Object({
    name: t.String(),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  deleteBindFrontendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getDeclareCapturesParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getDeclareCapturesQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceDeclareCapturesParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceDeclareCapturesQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getDeclareCaptureParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getDeclareCaptureQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceDeclareCaptureParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceDeclareCaptureQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  createDeclareCaptureParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  createDeclareCaptureQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteDeclareCaptureParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  deleteDeclareCaptureQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getAllFilterConfigFrontendParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getAllFilterConfigFrontendQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceAllFilterConfigFrontendParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceAllFilterConfigFrontendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getFilterConfigFrontendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getFilterConfigFrontendQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceFilterConfigFrontendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceFilterConfigFrontendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  createFilterConfigFrontendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  createFilterConfigFrontendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteFilterConfigFrontendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  deleteFilterConfigFrontendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getAllFilterRuleFrontendParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getAllFilterRuleFrontendQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceAllFilterRuleFrontendParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceAllFilterRuleFrontendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getFilterRuleFrontendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getFilterRuleFrontendQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceFilterRuleFrontendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceFilterRuleFrontendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  createFilterRuleFrontendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  createFilterRuleFrontendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteFilterRuleFrontendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  deleteFilterRuleFrontendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getAllFilterSequenceFrontendParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getAllFilterSequenceFrontendQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceAllFilterSequenceFrontendParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceAllFilterSequenceFrontendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getFilterSequenceFrontendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getFilterSequenceFrontendQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceFilterSequenceFrontendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceFilterSequenceFrontendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  createFilterSequenceFrontendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  createFilterSequenceFrontendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteFilterSequenceFrontendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  deleteFilterSequenceFrontendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getAllFilterFrontendParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getAllFilterFrontendQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceAllFilterFrontendParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceAllFilterFrontendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getFilterFrontendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getFilterFrontendQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceFilterFrontendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceFilterFrontendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  createFilterFrontendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  createFilterFrontendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteFilterFrontendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  deleteFilterFrontendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getAllForceBeSwitchesParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getAllForceBeSwitchesQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  createForceBeSwitchParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  createForceBeSwitchQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getForceBeSwitchParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getForceBeSwitchQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceForceBeSwitchParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceForceBeSwitchQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteForceBeSwitchParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  deleteForceBeSwitchQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getAllHTTPAfterResponseRuleFrontendParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getAllHTTPAfterResponseRuleFrontendQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceAllHTTPAfterResponseRuleFrontendParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceAllHTTPAfterResponseRuleFrontendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getHTTPAfterResponseRuleFrontendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getHTTPAfterResponseRuleFrontendQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceHTTPAfterResponseRuleFrontendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceHTTPAfterResponseRuleFrontendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  createHTTPAfterResponseRuleFrontendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  createHTTPAfterResponseRuleFrontendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteHTTPAfterResponseRuleFrontendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  deleteHTTPAfterResponseRuleFrontendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getAllHTTPErrorRuleFrontendParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getAllHTTPErrorRuleFrontendQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceAllHTTPErrorRuleFrontendParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceAllHTTPErrorRuleFrontendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getHTTPErrorRuleFrontendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getHTTPErrorRuleFrontendQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceHTTPErrorRuleFrontendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceHTTPErrorRuleFrontendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  createHTTPErrorRuleFrontendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  createHTTPErrorRuleFrontendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteHTTPErrorRuleFrontendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  deleteHTTPErrorRuleFrontendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getAllHTTPRequestRuleFrontendParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getAllHTTPRequestRuleFrontendQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceAllHTTPRequestRuleFrontendParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceAllHTTPRequestRuleFrontendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getHTTPRequestRuleFrontendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getHTTPRequestRuleFrontendQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceHTTPRequestRuleFrontendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceHTTPRequestRuleFrontendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  createHTTPRequestRuleFrontendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  createHTTPRequestRuleFrontendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteHTTPRequestRuleFrontendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  deleteHTTPRequestRuleFrontendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getAllHTTPResponseRuleFrontendParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getAllHTTPResponseRuleFrontendQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceAllHTTPResponseRuleFrontendParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceAllHTTPResponseRuleFrontendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getHTTPResponseRuleFrontendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getHTTPResponseRuleFrontendQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceHTTPResponseRuleFrontendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceHTTPResponseRuleFrontendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  createHTTPResponseRuleFrontendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  createHTTPResponseRuleFrontendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteHTTPResponseRuleFrontendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  deleteHTTPResponseRuleFrontendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getAllLogTargetFrontendParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getAllLogTargetFrontendQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceAllLogTargetFrontendParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceAllLogTargetFrontendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getLogTargetFrontendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getLogTargetFrontendQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceLogTargetFrontendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceLogTargetFrontendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  createLogTargetFrontendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  createLogTargetFrontendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteLogTargetFrontendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  deleteLogTargetFrontendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getAllQUICInitialRuleFrontendParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getAllQUICInitialRuleFrontendQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceAllQUICInitialRuleFrontendParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceAllQUICInitialRuleFrontendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getQUICInitialRuleFrontendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getQUICInitialRuleFrontendQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceQUICInitialRuleFrontendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceQUICInitialRuleFrontendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  createQUICInitialRuleFrontendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  createQUICInitialRuleFrontendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteQUICInitialRuleFrontendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  deleteQUICInitialRuleFrontendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getAllSSLFrontUsesParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getAllSSLFrontUsesQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  createSSLFrontUseParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  createSSLFrontUseQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getSSLFrontUseParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getSSLFrontUseQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceSSLFrontUseParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceSSLFrontUseQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteSSLFrontUseParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  deleteSSLFrontUseQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getAllTCPRequestRuleFrontendParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getAllTCPRequestRuleFrontendQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceAllTCPRequestRuleFrontendParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceAllTCPRequestRuleFrontendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getTCPRequestRuleFrontendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getTCPRequestRuleFrontendQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceTCPRequestRuleFrontendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceTCPRequestRuleFrontendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  createTCPRequestRuleFrontendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  createTCPRequestRuleFrontendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteTCPRequestRuleFrontendParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  deleteTCPRequestRuleFrontendQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getGlobalQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    full_section: t.Optional(t.Boolean({ default: false })),
  }),
  replaceGlobalQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
    full_section: t.Optional(t.Boolean({ default: false })),
  }),
  getAllLogTargetGlobalQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceAllLogTargetGlobalQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getLogTargetGlobalParams: t.Object({ index: t.Integer({ maximum: 9007199254740991 }) }),
  getLogTargetGlobalQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceLogTargetGlobalParams: t.Object({ index: t.Integer({ maximum: 9007199254740991 }) }),
  replaceLogTargetGlobalQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  createLogTargetGlobalParams: t.Object({ index: t.Integer({ maximum: 9007199254740991 }) }),
  createLogTargetGlobalQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteLogTargetGlobalParams: t.Object({ index: t.Integer({ maximum: 9007199254740991 }) }),
  deleteLogTargetGlobalQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getGroupsQuery: t.Object({ userlist: t.String(), transaction_id: t.Optional(t.String()) }),
  createGroupQuery: t.Object({
    userlist: t.String(),
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getGroupParams: t.Object({ name: t.String() }),
  getGroupQuery: t.Object({ userlist: t.String(), transaction_id: t.Optional(t.String()) }),
  replaceGroupParams: t.Object({ name: t.String() }),
  replaceGroupQuery: t.Object({
    userlist: t.String(),
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteGroupParams: t.Object({ name: t.String() }),
  deleteGroupQuery: t.Object({
    userlist: t.String(),
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getHealthChecksQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    full_section: t.Optional(t.Boolean({ default: false })),
  }),
  createHealthCheckQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
    full_section: t.Optional(t.Boolean({ default: false })),
  }),
  getHealthCheckParams: t.Object({ parent_name: t.String() }),
  getHealthCheckQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    full_section: t.Optional(t.Boolean({ default: false })),
  }),
  replaceHealthCheckParams: t.Object({ parent_name: t.String() }),
  replaceHealthCheckQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
    full_section: t.Optional(t.Boolean({ default: false })),
  }),
  deleteHealthCheckParams: t.Object({ parent_name: t.String() }),
  deleteHealthCheckQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getAllHTTPCheckHealthcheckParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getAllHTTPCheckHealthcheckQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceAllHTTPCheckHealthcheckParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceAllHTTPCheckHealthcheckQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getHTTPCheckHealthcheckParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getHTTPCheckHealthcheckQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceHTTPCheckHealthcheckParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceHTTPCheckHealthcheckQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  createHTTPCheckHealthcheckParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  createHTTPCheckHealthcheckQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteHTTPCheckHealthcheckParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  deleteHTTPCheckHealthcheckQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getAllTCPCheckHealthcheckParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getAllTCPCheckHealthcheckQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceAllTCPCheckHealthcheckParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceAllTCPCheckHealthcheckQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getTCPCheckHealthcheckParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getTCPCheckHealthcheckQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceTCPCheckHealthcheckParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceTCPCheckHealthcheckQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  createTCPCheckHealthcheckParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  createTCPCheckHealthcheckQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteTCPCheckHealthcheckParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  deleteTCPCheckHealthcheckQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getHTTPErrorsSectionsQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  createHTTPErrorsSectionQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getHTTPErrorsSectionParams: t.Object({ name: t.String() }),
  getHTTPErrorsSectionQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceHTTPErrorsSectionParams: t.Object({ name: t.String() }),
  replaceHTTPErrorsSectionQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteHTTPErrorsSectionParams: t.Object({ name: t.String() }),
  deleteHTTPErrorsSectionQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getHTTPHardeningsQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  createHTTPHardeningQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getHTTPHardeningParams: t.Object({ name: t.String() }),
  getHTTPHardeningQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  editHTTPHardeningParams: t.Object({ name: t.String() }),
  editHTTPHardeningQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteHTTPHardeningParams: t.Object({ name: t.String() }),
  deleteHTTPHardeningQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getLogForwardsQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    full_section: t.Optional(t.Boolean({ default: false })),
  }),
  createLogForwardQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
    full_section: t.Optional(t.Boolean({ default: false })),
  }),
  getLogForwardParams: t.Object({ parent_name: t.String() }),
  getLogForwardQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    full_section: t.Optional(t.Boolean({ default: false })),
  }),
  replaceLogForwardParams: t.Object({ parent_name: t.String() }),
  replaceLogForwardQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
    full_section: t.Optional(t.Boolean({ default: false })),
  }),
  deleteLogForwardParams: t.Object({ parent_name: t.String() }),
  deleteLogForwardQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getAllBindLogForwardParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getAllBindLogForwardQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  createBindLogForwardParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  createBindLogForwardQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getBindLogForwardParams: t.Object({
    name: t.String(),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getBindLogForwardQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceBindLogForwardParams: t.Object({
    name: t.String(),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceBindLogForwardQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteBindLogForwardParams: t.Object({
    name: t.String(),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  deleteBindLogForwardQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getDgramBindsParams: t.Object({ parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }) }),
  getDgramBindsQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  createDgramBindParams: t.Object({ parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }) }),
  createDgramBindQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getDgramBindParams: t.Object({
    name: t.String(),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getDgramBindQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceDgramBindParams: t.Object({
    name: t.String(),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceDgramBindQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteDgramBindParams: t.Object({
    name: t.String(),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  deleteDgramBindQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getAllLogTargetLogForwardParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getAllLogTargetLogForwardQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceAllLogTargetLogForwardParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceAllLogTargetLogForwardQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getLogTargetLogForwardParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getLogTargetLogForwardQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceLogTargetLogForwardParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceLogTargetLogForwardQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  createLogTargetLogForwardParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  createLogTargetLogForwardQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteLogTargetLogForwardParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  deleteLogTargetLogForwardQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getLogProfilesQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  createLogProfileQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getLogProfileParams: t.Object({ name: t.String() }),
  getLogProfileQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  editLogProfileParams: t.Object({ name: t.String() }),
  editLogProfileQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteLogProfileParams: t.Object({ name: t.String() }),
  deleteLogProfileQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getLoggersSectionsQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    full_section: t.Optional(t.Boolean({ default: false })),
  }),
  createLoggersSectionQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
    full_section: t.Optional(t.Boolean({ default: false })),
  }),
  getLoggersSectionParams: t.Object({ parent_name: t.String() }),
  getLoggersSectionQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    full_section: t.Optional(t.Boolean({ default: false })),
  }),
  replaceLoggersSectionParams: t.Object({ parent_name: t.String() }),
  replaceLoggersSectionQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
    full_section: t.Optional(t.Boolean({ default: false })),
  }),
  deleteLoggersSectionParams: t.Object({ parent_name: t.String() }),
  deleteLoggersSectionQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getAllLogTargetLoggersSectionParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getAllLogTargetLoggersSectionQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceAllLogTargetLoggersSectionParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceAllLogTargetLoggersSectionQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getLogTargetLoggersSectionParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getLogTargetLoggersSectionQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceLogTargetLoggersSectionParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceLogTargetLoggersSectionQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  createLogTargetLoggersSectionParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  createLogTargetLoggersSectionQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteLogTargetLoggersSectionParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  deleteLogTargetLoggersSectionQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getMailerEntriesQuery: t.Object({
    mailers_section: t.String(),
    transaction_id: t.Optional(t.String()),
  }),
  createMailerEntryQuery: t.Object({
    mailers_section: t.String(),
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getMailerEntryParams: t.Object({ name: t.String() }),
  getMailerEntryQuery: t.Object({
    mailers_section: t.String(),
    transaction_id: t.Optional(t.String()),
  }),
  replaceMailerEntryParams: t.Object({ name: t.String() }),
  replaceMailerEntryQuery: t.Object({
    mailers_section: t.String(),
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteMailerEntryParams: t.Object({ name: t.String() }),
  deleteMailerEntryQuery: t.Object({
    mailers_section: t.String(),
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getMailersSectionsQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    full_section: t.Optional(t.Boolean({ default: false })),
  }),
  createMailersSectionQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
    full_section: t.Optional(t.Boolean({ default: false })),
  }),
  getMailersSectionParams: t.Object({ name: t.String() }),
  getMailersSectionQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    full_section: t.Optional(t.Boolean({ default: false })),
  }),
  editMailersSectionParams: t.Object({ name: t.String() }),
  editMailersSectionQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
    full_section: t.Optional(t.Boolean({ default: false })),
  }),
  deleteMailersSectionParams: t.Object({ name: t.String() }),
  deleteMailersSectionQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getNameserversQuery: t.Object({ resolver: t.String(), transaction_id: t.Optional(t.String()) }),
  createNameserverQuery: t.Object({
    resolver: t.String(),
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getNameserverParams: t.Object({ name: t.String() }),
  getNameserverQuery: t.Object({ resolver: t.String(), transaction_id: t.Optional(t.String()) }),
  replaceNameserverParams: t.Object({ name: t.String() }),
  replaceNameserverQuery: t.Object({
    resolver: t.String(),
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteNameserverParams: t.Object({ name: t.String() }),
  deleteNameserverQuery: t.Object({
    resolver: t.String(),
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getPeerEntriesQuery: t.Object({
    peer_section: t.String(),
    transaction_id: t.Optional(t.String()),
  }),
  createPeerEntryQuery: t.Object({
    peer_section: t.String(),
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getPeerEntryParams: t.Object({ name: t.String() }),
  getPeerEntryQuery: t.Object({ peer_section: t.String(), transaction_id: t.Optional(t.String()) }),
  replacePeerEntryParams: t.Object({ name: t.String() }),
  replacePeerEntryQuery: t.Object({
    peer_section: t.String(),
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deletePeerEntryParams: t.Object({ name: t.String() }),
  deletePeerEntryQuery: t.Object({
    peer_section: t.String(),
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getPeerSectionsQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    full_section: t.Optional(t.Boolean({ default: false })),
  }),
  createPeerQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
    full_section: t.Optional(t.Boolean({ default: false })),
  }),
  getPeerSectionParams: t.Object({ name: t.String() }),
  getPeerSectionQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    full_section: t.Optional(t.Boolean({ default: false })),
  }),
  deletePeerParams: t.Object({ name: t.String() }),
  deletePeerQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getAllBindPeerParams: t.Object({ parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }) }),
  getAllBindPeerQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  createBindPeerParams: t.Object({ parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }) }),
  createBindPeerQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getBindPeerParams: t.Object({
    name: t.String(),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getBindPeerQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceBindPeerParams: t.Object({
    name: t.String(),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceBindPeerQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteBindPeerParams: t.Object({
    name: t.String(),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  deleteBindPeerQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getAllLogTargetPeerParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getAllLogTargetPeerQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceAllLogTargetPeerParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceAllLogTargetPeerQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getLogTargetPeerParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getLogTargetPeerQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceLogTargetPeerParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceLogTargetPeerQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  createLogTargetPeerParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  createLogTargetPeerQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteLogTargetPeerParams: t.Object({
    index: t.Integer({ maximum: 9007199254740991 }),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  deleteLogTargetPeerQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getAllServerPeerParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getAllServerPeerQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  createServerPeerParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  createServerPeerQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getServerPeerParams: t.Object({
    name: t.String(),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getServerPeerQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceServerPeerParams: t.Object({
    name: t.String(),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceServerPeerQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteServerPeerParams: t.Object({
    name: t.String(),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  deleteServerPeerQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getTablesParams: t.Object({ parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }) }),
  getTablesQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  createTableParams: t.Object({ parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }) }),
  createTableQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getTableParams: t.Object({
    name: t.String(),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getTableQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceTableParams: t.Object({
    name: t.String(),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceTableQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteTableParams: t.Object({
    name: t.String(),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  deleteTableQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getHAProxyConfigurationQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  postHAProxyConfigurationQuery: t.Object({
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
    skip_version: t.Optional(t.Boolean({ default: false })),
    skip_reload: t.Optional(t.Boolean({ default: false })),
    only_validate: t.Optional(t.Boolean({ default: false })),
  }),
  postHAProxyConfigurationHeaders: t.Object({ 'x-runtime-actions': t.Optional(t.String()) }),
  getResolversQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    full_section: t.Optional(t.Boolean({ default: false })),
  }),
  createResolverQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
    full_section: t.Optional(t.Boolean({ default: false })),
  }),
  getResolverParams: t.Object({ name: t.String() }),
  getResolverQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    full_section: t.Optional(t.Boolean({ default: false })),
  }),
  replaceResolverParams: t.Object({ name: t.String() }),
  replaceResolverQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
    full_section: t.Optional(t.Boolean({ default: false })),
  }),
  deleteResolverParams: t.Object({ name: t.String() }),
  deleteResolverQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getRingsQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    full_section: t.Optional(t.Boolean({ default: false })),
  }),
  createRingQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
    full_section: t.Optional(t.Boolean({ default: false })),
  }),
  getRingParams: t.Object({ parent_name: t.String() }),
  getRingQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    full_section: t.Optional(t.Boolean({ default: false })),
  }),
  replaceRingParams: t.Object({ parent_name: t.String() }),
  replaceRingQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
    full_section: t.Optional(t.Boolean({ default: false })),
  }),
  deleteRingParams: t.Object({ parent_name: t.String() }),
  deleteRingQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getAllServerRingParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getAllServerRingQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  createServerRingParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  createServerRingQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getServerRingParams: t.Object({
    name: t.String(),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getServerRingQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceServerRingParams: t.Object({
    name: t.String(),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceServerRingQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteServerRingParams: t.Object({
    name: t.String(),
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  deleteServerRingQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getTracesQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    full_section: t.Optional(t.Boolean({ default: false })),
  }),
  replaceTracesQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
    full_section: t.Optional(t.Boolean({ default: false })),
  }),
  createTracesQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteTracesQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  createTraceEntryQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteTraceEntryQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getUserlistsQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    full_section: t.Optional(t.Boolean({ default: false })),
  }),
  createUserlistQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
    full_section: t.Optional(t.Boolean({ default: false })),
  }),
  getUserlistParams: t.Object({ name: t.String() }),
  getUserlistQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    full_section: t.Optional(t.Boolean({ default: false })),
  }),
  deleteUserlistParams: t.Object({ name: t.String() }),
  deleteUserlistQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getUsersQuery: t.Object({ userlist: t.String(), transaction_id: t.Optional(t.String()) }),
  createUserQuery: t.Object({
    userlist: t.String(),
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getUserParams: t.Object({ username: t.String() }),
  getUserQuery: t.Object({ userlist: t.String(), transaction_id: t.Optional(t.String()) }),
  replaceUserParams: t.Object({ username: t.String() }),
  replaceUserQuery: t.Object({
    userlist: t.String(),
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteUserParams: t.Object({ username: t.String() }),
  deleteUserQuery: t.Object({
    userlist: t.String(),
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getConfigurationVersionQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  getConfigurationVersionResponse200: t.Integer({ maximum: 9007199254740991 }),
  getReloadParams: t.Object({ id: t.String({ pattern: '^\\d{4}-\\d{2}-\\d{2}-\\d+$' }) }),
  getRuntimeAclFileParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getAllRuntimeAclFileEntriesParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  addPayloadRuntimeACLParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  createRuntimeAclFileEntryParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getRuntimeAclFileEntryParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
    id: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  deleteRuntimeAclFileEntryParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
    id: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  renewAcmeCertificateQuery: t.Object({
    certificate: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getAllRuntimeServerParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  addRuntimeServerParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getRuntimeServerParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
    name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceRuntimeServerParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
    name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  deleteRuntimeServerParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
    name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getAllRuntimeMapFilesQuery: t.Object({
    include_unmanaged: t.Optional(t.Boolean({ default: false })),
  }),
  getOneRuntimeMapParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  addPayloadRuntimeMapParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  addPayloadRuntimeMapQuery: t.Object({ force_sync: t.Optional(t.Boolean({ default: false })) }),
  clearRuntimeMapParams: t.Object({ parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }) }),
  clearRuntimeMapQuery: t.Object({
    forceDelete: t.Optional(t.Boolean()),
    force_sync: t.Optional(t.Boolean({ default: false })),
  }),
  showRuntimeMapParams: t.Object({ parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }) }),
  replaceRuntimeMapEntriesParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceRuntimeMapEntriesQuery: t.Object({
    force_sync: t.Optional(t.Boolean({ default: false })),
  }),
  addMapEntryParams: t.Object({ parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }) }),
  addMapEntryQuery: t.Object({ force_sync: t.Optional(t.Boolean({ default: false })) }),
  getRuntimeMapEntryParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
    id: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceRuntimeMapEntryParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
    id: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  replaceRuntimeMapEntryQuery: t.Object({ force_sync: t.Optional(t.Boolean({ default: false })) }),
  replaceRuntimeMapEntryBody: t.Object({ value: t.String({ description: 'Map value' }) }),
  deleteRuntimeMapEntryParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
    id: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  deleteRuntimeMapEntryQuery: t.Object({ force_sync: t.Optional(t.Boolean({ default: false })) }),
  createCaFileBody: t.Form({ file_upload: t.File({ description: 'CA certificate file' }) }),
  getCaFileParams: t.Object({ name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }) }),
  setCaFileParams: t.Object({ name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }) }),
  setCaFileBody: t.Form({ file_upload: t.File() }),
  deleteCaFileParams: t.Object({ name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }) }),
  addCaEntryParams: t.Object({ name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }) }),
  addCaEntryBody: t.Form({ file_upload: t.File({ description: 'Payload of the cert entry' }) }),
  getCaEntryParams: t.Object({
    name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
    index: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
  }),
  createCertBody: t.Form({ file_upload: t.File({ description: 'Certificate file' }) }),
  getCertParams: t.Object({ name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }) }),
  replaceCertParams: t.Object({ name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }) }),
  replaceCertBody: t.Form({ file_upload: t.File() }),
  deleteCertParams: t.Object({ name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }) }),
  createCrlBody: t.Form({ file_upload: t.File({ description: 'CRL file' }) }),
  getCrlParams: t.Object({ name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }) }),
  getCrlQuery: t.Object({
    index: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ minimum: 1, maximum: 9007199254740991 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  replaceCrlParams: t.Object({ name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }) }),
  replaceCrlBody: t.Form({ file_upload: t.File({ description: 'CRL file contents' }) }),
  deleteCrlParams: t.Object({ name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }) }),
  getAllCrtListEntriesQuery: t.Object({ name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }) }),
  addCrtListEntryQuery: t.Object({ name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }) }),
  deleteCrtListEntryQuery: t.Object({
    name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
    cert_file: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
    line_number: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ minimum: 1, maximum: 9007199254740991 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  getStickTableParams: t.Object({ parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }) }),
  getStickTableEntriesParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getStickTableEntriesQuery: t.Object({
    filter: t.Optional(t.String({ pattern: '^[^\\r\\n;#]+$' })),
    key: t.Optional(t.String({ pattern: '^[^\\r\\n;#]+$' })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  setStickTableEntriesParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  setStickTableEntriesBody: t.Object({
    data_type: StickTableEntrySchema,
    key: t.String({ pattern: '^[^\\r\\n;#]+$' }),
  }),
  getSitesQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  createSiteQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getSiteParams: t.Object({ name: t.String() }),
  getSiteQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceSiteParams: t.Object({ name: t.String() }),
  replaceSiteQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteSiteParams: t.Object({ name: t.String() }),
  deleteSiteQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getSpoeConfigurationVersionParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getSpoeConfigurationVersionQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  getSpoeConfigurationVersionResponse200: t.Integer({ maximum: 9007199254740991 }),
  createSpoeBody: t.Form({
    file_upload: t.Optional(t.File({ description: 'The spoe file to upload' })),
  }),
  createSpoeResponse201: t.String(),
  getOneSpoeFileParams: t.Object({ parent_name: t.String() }),
  getOneSpoeFileResponse200: t.Object({ data: t.Optional(t.String()) }),
  deleteSpoeFileParams: t.Object({ parent_name: t.String() }),
  getAllSpoeScopeParams: t.Object({ parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }) }),
  getAllSpoeScopeQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  createSpoeScopeParams: t.Object({ parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }) }),
  createSpoeScopeQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getSpoeScopeParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
    scope_name: t.String(),
  }),
  getSpoeScopeQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  deleteSpoeScopeParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
    scope_name: t.String(),
  }),
  deleteSpoeScopeQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getAllSpoeAgentParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
    scope_name: t.String(),
  }),
  getAllSpoeAgentQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  createSpoeAgentParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
    scope_name: t.String(),
  }),
  createSpoeAgentQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getSpoeAgentParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
    scope_name: t.String(),
    name: t.String(),
  }),
  getSpoeAgentQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceSpoeAgentParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
    scope_name: t.String(),
    name: t.String(),
  }),
  replaceSpoeAgentQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  deleteSpoeAgentParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
    scope_name: t.String(),
    name: t.String(),
  }),
  deleteSpoeAgentQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getAllSpoeGroupParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
    scope_name: t.String(),
  }),
  getAllSpoeGroupQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  createSpoeGroupParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
    scope_name: t.String(),
  }),
  createSpoeGroupQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getSpoeGroupParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
    scope_name: t.String(),
    name: t.String(),
  }),
  getSpoeGroupQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceSpoeGroupParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
    scope_name: t.String(),
    name: t.String(),
  }),
  replaceSpoeGroupQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  deleteSpoeGroupParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
    scope_name: t.String(),
    name: t.String(),
  }),
  deleteSpoeGroupQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getAllSpoeMessageParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
    scope_name: t.String(),
  }),
  getAllSpoeMessageQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  createSpoeMessageParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
    scope_name: t.String(),
  }),
  createSpoeMessageQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getSpoeMessageParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
    scope_name: t.String(),
    name: t.String(),
  }),
  getSpoeMessageQuery: t.Object({ transaction_id: t.Optional(t.String()) }),
  replaceSpoeMessageParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
    scope_name: t.String(),
    name: t.String(),
  }),
  replaceSpoeMessageQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  deleteSpoeMessageParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
    scope_name: t.String(),
    name: t.String(),
  }),
  deleteSpoeMessageQuery: t.Object({
    transaction_id: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getAllSpoeTransactionParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  getAllSpoeTransactionQuery: t.Object({
    status: t.Optional(t.UnionEnum(['failed', 'in_progress'], { default: undefined })),
  }),
  startSpoeTransactionParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
  }),
  startSpoeTransactionQuery: t.Object({ version: t.Integer({ maximum: 9007199254740991 }) }),
  getSpoeTransactionParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
    id: t.String(),
  }),
  commitSpoeTransactionParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
    id: t.String(),
  }),
  commitSpoeTransactionQuery: t.Object({ force_reload: t.Optional(t.Boolean({ default: false })) }),
  deleteSpoeTransactionParams: t.Object({
    parent_name: t.String({ pattern: '^[^\\r\\n<>*;$#&{}"]+$' }),
    id: t.String(),
  }),
  getStatsQuery: t.Object({
    type: t.Optional(t.UnionEnum(['frontend', 'backend', 'server'], { default: undefined })),
    name: t.Optional(t.String()),
    parent: t.Optional(t.String()),
  }),
  createStorageGeneralFileBody: t.Form({
    file_upload: t.Optional(t.File({ description: 'General use file content' })),
  }),
  getOneStorageGeneralFileParams: t.Object({ name: t.String() }),
  replaceStorageGeneralFileParams: t.Object({ name: t.String() }),
  replaceStorageGeneralFileQuery: t.Object({
    skip_reload: t.Optional(t.Boolean({ default: false })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  replaceStorageGeneralFileBody: t.Form({
    file_upload: t.Optional(t.File({ description: 'General use file content' })),
  }),
  deleteStorageGeneralFileParams: t.Object({ name: t.String() }),
  createStorageMapFileBody: t.Form({
    file_upload: t.Optional(t.File({ description: 'The map file contents' })),
  }),
  getOneStorageMapParams: t.Object({ name: t.String() }),
  replaceStorageMapFileParams: t.Object({ name: t.String() }),
  replaceStorageMapFileQuery: t.Object({
    skip_reload: t.Optional(t.Boolean({ default: false })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteStorageMapParams: t.Object({ name: t.String() }),
  createStorageSSLCertificateQuery: t.Object({
    skip_reload: t.Optional(t.Boolean({ default: false })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  createStorageSSLCertificateBody: t.Form({
    file_upload: t.Optional(t.File({ description: 'The SSL certificate to upload' })),
  }),
  getOneStorageSSLCertificateParams: t.Object({ name: t.String() }),
  replaceStorageSSLCertificateParams: t.Object({ name: t.String() }),
  replaceStorageSSLCertificateQuery: t.Object({
    skip_reload: t.Optional(t.Boolean({ default: false })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteStorageSSLCertificateParams: t.Object({ name: t.String() }),
  deleteStorageSSLCertificateQuery: t.Object({
    skip_reload: t.Optional(t.Boolean({ default: false })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  createStorageSSLCrtListFileQuery: t.Object({
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  createStorageSSLCrtListFileBody: t.Form({
    file_upload: t.Optional(t.File({ description: 'The certificate list to upload' })),
  }),
  getOneStorageSSLCrtListFileParams: t.Object({ name: t.String() }),
  replaceStorageSSLCrtListFileParams: t.Object({ name: t.String() }),
  replaceStorageSSLCrtListFileQuery: t.Object({
    skip_reload: t.Optional(t.Boolean({ default: false })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteStorageSSLCrtListFileParams: t.Object({ name: t.String() }),
  deleteStorageSSLCrtListFileQuery: t.Object({
    skip_reload: t.Optional(t.Boolean({ default: false })),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getStorageSSLCrtListEntriesParams: t.Object({ name: t.String() }),
  createStorageSSLCrtListEntryParams: t.Object({ name: t.String() }),
  createStorageSSLCrtListEntryQuery: t.Object({
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  deleteStorageSSLCrtListEntryParams: t.Object({ name: t.String() }),
  deleteStorageSSLCrtListEntryQuery: t.Object({
    certificate: t.String(),
    line_number: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
    force_reload: t.Optional(t.Boolean({ default: false })),
  }),
  getTransactionsQuery: t.Object({
    status: t.Optional(t.UnionEnum(['failed', 'in_progress'], { default: undefined })),
  }),
  startTransactionQuery: t.Object({ version: t.Integer({ maximum: 9007199254740991 }) }),
  getTransactionParams: t.Object({ id: t.String() }),
  commitTransactionParams: t.Object({ id: t.String() }),
  commitTransactionQuery: t.Object({ force_reload: t.Optional(t.Boolean({ default: false })) }),
  deleteTransactionParams: t.Object({ id: t.String() }),
} as const

export type ServicesModel = {
  [k in keyof typeof ServicesModel]: UnwrapSchema<(typeof ServicesModel)[k]>
}
