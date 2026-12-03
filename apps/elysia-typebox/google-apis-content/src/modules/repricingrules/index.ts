import { Elysia, t } from 'elysia'
import {
  DateSchema,
  InapplicabilityDetailsSchema,
  ListRepricingRuleReportsResponseSchema,
  ListRepricingRulesResponseSchema,
  PriceAmountSchema,
  RepricingRuleSchema,
  RepricingRuleCostOfGoodsSaleRuleSchema,
  RepricingRuleEffectiveTimeSchema,
  RepricingRuleEffectiveTimeFixedTimePeriodSchema,
  RepricingRuleEligibleOfferMatcherSchema,
  RepricingRuleEligibleOfferMatcherStringMatcherSchema,
  RepricingRuleReportSchema,
  RepricingRuleReportBuyboxWinningRuleStatsSchema,
  RepricingRuleRestrictionSchema,
  RepricingRuleRestrictionBoundarySchema,
  RepricingRuleStatsBasedRuleSchema,
} from '../../components/schemas'
import { RepricingrulesModel } from './model'

export const repricingrules = new Elysia()
  .model({
    Date: DateSchema,
    InapplicabilityDetails: InapplicabilityDetailsSchema,
    ListRepricingRuleReportsResponse: ListRepricingRuleReportsResponseSchema,
    ListRepricingRulesResponse: ListRepricingRulesResponseSchema,
    PriceAmount: PriceAmountSchema,
    RepricingRule: RepricingRuleSchema,
    RepricingRuleCostOfGoodsSaleRule: RepricingRuleCostOfGoodsSaleRuleSchema,
    RepricingRuleEffectiveTime: RepricingRuleEffectiveTimeSchema,
    RepricingRuleEffectiveTimeFixedTimePeriod: RepricingRuleEffectiveTimeFixedTimePeriodSchema,
    RepricingRuleEligibleOfferMatcher: RepricingRuleEligibleOfferMatcherSchema,
    RepricingRuleEligibleOfferMatcherStringMatcher:
      RepricingRuleEligibleOfferMatcherStringMatcherSchema,
    RepricingRuleReport: RepricingRuleReportSchema,
    RepricingRuleReportBuyboxWinningRuleStats: RepricingRuleReportBuyboxWinningRuleStatsSchema,
    RepricingRuleRestriction: RepricingRuleRestrictionSchema,
    RepricingRuleRestrictionBoundary: RepricingRuleRestrictionBoundarySchema,
    RepricingRuleStatsBasedRule: RepricingRuleStatsBasedRuleSchema,
  })
  .get('/:cssGroupId/repricingrules', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RepricingrulesModel.contentRepricingrulesListParams,
    query: RepricingrulesModel.contentRepricingrulesListQuery,
    response: { 200: 'ListRepricingRulesResponse' },
    detail: {
      tags: ['repricingrules'],
      description: 'Lists the repricing rules in your Merchant Center account.',
      operationId: 'content.repricingrules.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .post('/:cssGroupId/repricingrules', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: RepricingrulesModel.contentRepricingrulesCreateParams,
    query: RepricingrulesModel.contentRepricingrulesCreateQuery,
    body: 'RepricingRule',
    response: { 200: 'RepricingRule' },
    detail: {
      tags: ['repricingrules'],
      description: 'Creates a repricing rule for your Merchant Center account.',
      operationId: 'content.repricingrules.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .get('/:cssGroupId/repricingrules/:ruleId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RepricingrulesModel.contentRepricingrulesGetParams,
    query: RepricingrulesModel.contentRepricingrulesGetQuery,
    response: { 200: 'RepricingRule' },
    detail: {
      tags: ['repricingrules'],
      description: 'Retrieves a repricing rule from your Merchant Center account.',
      operationId: 'content.repricingrules.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .delete('/:cssGroupId/repricingrules/:ruleId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RepricingrulesModel.contentRepricingrulesDeleteParams,
    query: RepricingrulesModel.contentRepricingrulesDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['repricingrules'],
      description: 'Deletes a repricing rule in your Merchant Center account.',
      operationId: 'content.repricingrules.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .patch('/:cssGroupId/repricingrules/:ruleId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: RepricingrulesModel.contentRepricingrulesPatchParams,
    query: RepricingrulesModel.contentRepricingrulesPatchQuery,
    body: 'RepricingRule',
    response: { 200: 'RepricingRule' },
    detail: {
      tags: ['repricingrules'],
      description:
        'Updates a repricing rule in your Merchant Center account. All mutable fields will be overwritten in each update request. In each update, you must provide all required mutable fields, or an error will be thrown. If you do not provide an optional field in the update request, if that field currently exists, it will be deleted from the rule.',
      operationId: 'content.repricingrules.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .get('/:cssGroupId/repricingrules/:ruleId/repricingreports', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RepricingrulesModel.contentRepricingrulesRepricingreportsListParams,
    query: RepricingrulesModel.contentRepricingrulesRepricingreportsListQuery,
    response: { 200: 'ListRepricingRuleReportsResponse' },
    detail: {
      tags: ['repricingrules'],
      description: 'Lists the metrics report for a given Repricing rule.',
      operationId: 'content.repricingrules.repricingreports.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
