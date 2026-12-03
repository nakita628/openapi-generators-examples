import { Elysia } from 'elysia'
import {
  ErrorSchema,
  RuleDiscoverySchema,
  RuleGroupSchema,
  RulesOutputBodySchema,
} from '../../components/schemas'
import { RulesModel } from './model'

export const rules = new Elysia()
  .model({
    Error: ErrorSchema,
    RuleDiscovery: RuleDiscoverySchema,
    RuleGroup: RuleGroupSchema,
    RulesOutputBody: RulesOutputBodySchema,
  })
  .get('/rules', ({ query }) => { throw new Error('Not implemented') }, {
    query: RulesModel.rulesQuery,
    response: { 200: 'RulesOutputBody', default: 'Error' },
    detail: { tags: ['rules'], summary: 'Get alerting and recording rules', operationId: 'rules' },
  })
