import { Elysia } from 'elysia'
import {
  UpstreamSchema,
  GenericErrorSchema,
  RuleSchema,
  RuleHandlerSchema,
  RuleMatchSchema,
} from '../../components/schemas'
import { RulesModel } from './model'

export const rules = new Elysia()
  .model({
    Upstream: UpstreamSchema,
    GenericError: GenericErrorSchema,
    Rule: RuleSchema,
    RuleHandler: RuleHandlerSchema,
    RuleMatch: RuleMatchSchema,
  })
  .get('/rules', ({ query }) => { throw new Error('Not implemented') }, {
    query: RulesModel.listRulesQuery,
    response: { 200: RulesModel.listRulesResponse200, 500: 'GenericError' },
    detail: {
      tags: ['api'],
      summary: 'List All Rules',
      description:
        'This method returns an array of all rules that are stored in the backend. This is useful if you want to get a full\nview of what rules you have currently in place.',
      operationId: 'listRules',
    },
  })
  .get('/rules/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RulesModel.getRuleParams,
    response: { 200: 'Rule', 404: 'GenericError', 500: 'GenericError' },
    detail: {
      tags: ['api'],
      summary: 'Retrieve a Rule',
      description:
        'Use this method to retrieve a rule from the storage. If it does not exist you will receive a 404 error.',
      operationId: 'getRule',
    },
  })
