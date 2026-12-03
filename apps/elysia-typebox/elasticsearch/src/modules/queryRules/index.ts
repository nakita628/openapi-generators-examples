import { Elysia } from 'elysia'
import {
  TypesAcknowledgedResponseBaseSchema,
  TypesIdSchema,
  TypesIndexNameSchema,
  TypesResultSchema,
  TypesQueryDslPinnedDocSchema,
  QueryRulesTypesQueryRuleSchema,
  QueryRulesTypesQueryRuleActionsSchema,
  QueryRulesTypesQueryRuleCriteriaSchema,
  QueryRulesTypesQueryRuleCriteriaTypeSchema,
  QueryRulesTypesQueryRuleTypeSchema,
  QueryRulesTypesQueryRulesetSchema,
  QueryRulesListRulesetsQueryRulesetListItemSchema,
  QueryRulesTestQueryRulesetMatchedRuleSchema,
} from '../../components/schemas'
import { QueryRulesModel } from './model'

export const queryRules = new Elysia()
  .model({
    TypesAcknowledgedResponseBase: TypesAcknowledgedResponseBaseSchema,
    TypesId: TypesIdSchema,
    TypesIndexName: TypesIndexNameSchema,
    TypesResult: TypesResultSchema,
    TypesQueryDslPinnedDoc: TypesQueryDslPinnedDocSchema,
    QueryRulesTypesQueryRule: QueryRulesTypesQueryRuleSchema,
    QueryRulesTypesQueryRuleActions: QueryRulesTypesQueryRuleActionsSchema,
    QueryRulesTypesQueryRuleCriteria: QueryRulesTypesQueryRuleCriteriaSchema,
    QueryRulesTypesQueryRuleCriteriaType: QueryRulesTypesQueryRuleCriteriaTypeSchema,
    QueryRulesTypesQueryRuleType: QueryRulesTypesQueryRuleTypeSchema,
    QueryRulesTypesQueryRuleset: QueryRulesTypesQueryRulesetSchema,
    QueryRulesListRulesetsQueryRulesetListItem: QueryRulesListRulesetsQueryRulesetListItemSchema,
    QueryRulesTestQueryRulesetMatchedRule: QueryRulesTestQueryRulesetMatchedRuleSchema,
  })
  .get('/_query_rules/:ruleset_id/_rule/:rule_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: QueryRulesModel.queryRulesGetRuleParams,
    response: { 200: 'QueryRulesTypesQueryRule' },
    detail: {
      tags: ['query_rules'],
      summary: 'Get a query rule',
      description:
        'Get details about a query rule within a query ruleset.\n\n## Required authorization\n\n* Cluster privileges: `manage_search_query_rules`\n',
      operationId: 'query-rules-get-rule',
    },
  })
  .put('/_query_rules/:ruleset_id/_rule/:rule_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: QueryRulesModel.queryRulesPutRuleParams,
    body: QueryRulesModel.queryRulesPutRuleBody,
    response: { 200: QueryRulesModel.queryRulesPutRuleResponse200 },
    detail: {
      tags: ['query_rules'],
      summary: 'Create or update a query rule',
      description:
        'Create or update a query rule within a query ruleset.\n\nIMPORTANT: Due to limitations within pinned queries, you can only pin documents using ids or docs, but cannot use both in single rule.\nIt is advised to use one or the other in query rulesets, to avoid errors.\nAdditionally, pinned queries have a maximum limit of 100 pinned hits.\nIf multiple matching rules pin more than 100 documents, only the first 100 documents are pinned in the order they are specified in the ruleset.\n\n## Required authorization\n\n* Cluster privileges: `manage_search_query_rules`\n',
      operationId: 'query-rules-put-rule',
    },
  })
  .delete('/_query_rules/:ruleset_id/_rule/:rule_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: QueryRulesModel.queryRulesDeleteRuleParams,
    response: { 200: 'TypesAcknowledgedResponseBase' },
    detail: {
      tags: ['query_rules'],
      summary: 'Delete a query rule',
      description:
        'Delete a query rule within a query ruleset.\nThis is a destructive action that is only recoverable by re-adding the same rule with the create or update query rule API.\n\n## Required authorization\n\n* Cluster privileges: `manage_search_query_rules`\n',
      operationId: 'query-rules-delete-rule',
    },
  })
  .get('/_query_rules/:ruleset_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: QueryRulesModel.queryRulesGetRulesetParams,
    response: { 200: 'QueryRulesTypesQueryRuleset' },
    detail: {
      tags: ['query_rules'],
      summary: 'Get a query ruleset',
      description:
        'Get details about a query ruleset.\n\n## Required authorization\n\n* Cluster privileges: `manage_search_query_rules`\n',
      operationId: 'query-rules-get-ruleset',
    },
  })
  .put('/_query_rules/:ruleset_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: QueryRulesModel.queryRulesPutRulesetParams,
    body: QueryRulesModel.queryRulesPutRulesetBody,
    response: { 200: QueryRulesModel.queryRulesPutRulesetResponse200 },
    detail: {
      tags: ['query_rules'],
      summary: 'Create or update a query ruleset',
      description:
        'There is a limit of 100 rules per ruleset.\nThis limit can be increased by using the `xpack.applications.rules.max_rules_per_ruleset` cluster setting.\n\nIMPORTANT: Due to limitations within pinned queries, you can only select documents using `ids` or `docs`, but cannot use both in single rule.\nIt is advised to use one or the other in query rulesets, to avoid errors.\nAdditionally, pinned queries have a maximum limit of 100 pinned hits.\nIf multiple matching rules pin more than 100 documents, only the first 100 documents are pinned in the order they are specified in the ruleset.\n\n## Required authorization\n\n* Cluster privileges: `manage_search_query_rules`\n',
      operationId: 'query-rules-put-ruleset',
    },
  })
  .delete('/_query_rules/:ruleset_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: QueryRulesModel.queryRulesDeleteRulesetParams,
    response: { 200: 'TypesAcknowledgedResponseBase' },
    detail: {
      tags: ['query_rules'],
      summary: 'Delete a query ruleset',
      description:
        'Remove a query ruleset and its associated data.\nThis is a destructive action that is not recoverable.\n\n## Required authorization\n\n* Cluster privileges: `manage_search_query_rules`\n',
      operationId: 'query-rules-delete-ruleset',
    },
  })
  .get('/_query_rules', ({ query }) => { throw new Error('Not implemented') }, {
    query: QueryRulesModel.queryRulesListRulesetsQuery,
    response: { 200: QueryRulesModel.queryRulesListRulesetsResponse200 },
    detail: {
      tags: ['query_rules'],
      summary: 'Get all query rulesets',
      description:
        'Get summarized information about the query rulesets.\n\n## Required authorization\n\n* Cluster privileges: `manage_search_query_rules`\n',
      operationId: 'query-rules-list-rulesets',
    },
  })
  .post('/_query_rules/:ruleset_id/_test', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: QueryRulesModel.queryRulesTestParams,
    body: QueryRulesModel.queryRulesTestBody,
    response: { 200: QueryRulesModel.queryRulesTestResponse200 },
    detail: {
      tags: ['query_rules'],
      summary: 'Test a query ruleset',
      description:
        'Evaluate match criteria against a query ruleset to identify the rules that would match that criteria.\n\n## Required authorization\n\n* Cluster privileges: `manage_search_query_rules`\n',
      operationId: 'query-rules-test',
    },
  })
