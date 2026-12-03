import { Elysia } from 'elysia'
import {
  ActionARealTimeDecisionParametersSchema,
  ErrorSchema,
  RealTimeDecisionSchema,
} from '../../components/schemas'
import { RealTimeDecisionsModel } from './model'

export const realTimeDecisions = new Elysia()
  .model({
    ActionARealTimeDecisionParameters: ActionARealTimeDecisionParametersSchema,
    Error: ErrorSchema,
    RealTimeDecision: RealTimeDecisionSchema,
  })
  .get('/real_time_decisions/:real_time_decision_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RealTimeDecisionsModel.retrieve_a_real_time_decisionParams,
    response: { 200: 'RealTimeDecision', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Retrieve a Real-Time Decision',
      operationId: 'retrieve_a_real_time_decision',
    },
  })
  .post('/real_time_decisions/:real_time_decision_id/action', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RealTimeDecisionsModel.action_a_real_time_decisionParams,
    body: 'ActionARealTimeDecisionParameters',
    response: { 200: 'RealTimeDecision', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Action a Real-Time Decision',
      operationId: 'action_a_real_time_decision',
    },
  })
