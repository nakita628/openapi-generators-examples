import { Elysia } from 'elysia'
import { ComplianceModel } from './model'

export const compliance = new Elysia()
  .get('/compliance', ({ query }) => { throw new Error('Not implemented') }, {
    query: ComplianceModel.getGlobalComplianceQuery,
    response: { 200: ComplianceModel.getGlobalComplianceResponse200 },
    detail: {
      tags: ['Compliance'],
      summary: 'Global compliance',
      description: 'Get current global compliance of a Rudder server',
      operationId: 'getGlobalCompliance',
    },
  })
  .get('/compliance/nodes', ({ query }) => { throw new Error('Not implemented') }, {
    query: ComplianceModel.getNodesComplianceQuery,
    response: { 200: ComplianceModel.getNodesComplianceResponse200 },
    detail: {
      tags: ['Compliance'],
      summary: 'Compliance details for all nodes',
      description: 'Get current compliance of all the nodes of a Rudder server',
      operationId: 'getNodesCompliance',
    },
  })
  .get('/compliance/nodes/:nodeId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ComplianceModel.getNodeComplianceParams,
    query: ComplianceModel.getNodeComplianceQuery,
    response: { 200: ComplianceModel.getNodeComplianceResponse200 },
    detail: {
      tags: ['Compliance'],
      summary: 'Compliance details by node',
      description: 'Get current compliance of a node of a Rudder server',
      operationId: 'getNodeCompliance',
    },
  })
  .get('/compliance/rules', ({ query }) => { throw new Error('Not implemented') }, {
    query: ComplianceModel.getRulesComplianceQuery,
    response: { 200: ComplianceModel.getRulesComplianceResponse200 },
    detail: {
      tags: ['Compliance'],
      summary: 'Compliance details for all rules',
      description: 'Get current compliance of all the rules of a Rudder server',
      operationId: 'getRulesCompliance',
    },
  })
  .get('/compliance/rules/:ruleId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ComplianceModel.getRuleComplianceParams,
    query: ComplianceModel.getRuleComplianceQuery,
    response: { 200: ComplianceModel.getRuleComplianceResponse200 },
    detail: {
      tags: ['Compliance'],
      summary: 'Compliance details by rule',
      description: 'Get current compliance of a rule of a Rudder server',
      operationId: 'getRuleCompliance',
    },
  })
