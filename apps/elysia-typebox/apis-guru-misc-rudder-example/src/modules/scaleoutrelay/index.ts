import { Elysia } from 'elysia'
import { ScaleoutrelayModel } from './model'

export const scaleoutrelay = new Elysia()
  .post('/scaleoutrelay/demote/:nodeId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ScaleoutrelayModel.demoteToNodeParams,
    response: { 200: ScaleoutrelayModel.demoteToNodeResponse200 },
    detail: {
      tags: ['🧩 Scale out Relay'],
      summary: 'Demote a relay to simple node',
      description: 'Demote a relay to a simple node.',
      operationId: 'demoteToNode',
    },
  })
  .post('/scaleoutrelay/promote/:nodeId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ScaleoutrelayModel.promoteToRelayParams,
    response: { 200: ScaleoutrelayModel.promoteToRelayResponse200 },
    detail: {
      tags: ['🧩 Scale out Relay'],
      summary: 'Promote a node to relay',
      description: 'Promote a node to relay',
      operationId: 'promoteToRelay',
    },
  })
