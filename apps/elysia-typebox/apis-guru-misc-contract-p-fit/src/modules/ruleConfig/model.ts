import { t, type UnwrapSchema } from 'elysia'
import { RuleConfigModelGetSchema } from '../../components/schemas'

export const RuleConfigModel = {
  get_rule_configs_resourceHeaders: t.Object({ 'x-fields': t.Optional(t.String()) }),
  get_rule_configs_resourceResponse200: t.Array(RuleConfigModelGetSchema),
  post_debug_rule_entity_document_resourceParams: t.Object({ document_id: t.String() }),
  post_debug_where_to_searchParams: t.Object({ document_id: t.String() }),
  get_rule_config_resourceParams: t.Object({ scope: t.String() }),
  get_rule_config_resourceHeaders: t.Object({ 'x-fields': t.Optional(t.String()) }),
  delete_rule_config_resourceParams: t.Object({ scope: t.String() }),
  patch_rule_config_resourceParams: t.Object({ scope: t.String() }),
  patch_rule_config_resourceHeaders: t.Object({ 'x-fields': t.Optional(t.String()) }),
} as const

export type RuleConfigModel = {
  [k in keyof typeof RuleConfigModel]: UnwrapSchema<(typeof RuleConfigModel)[k]>
}
