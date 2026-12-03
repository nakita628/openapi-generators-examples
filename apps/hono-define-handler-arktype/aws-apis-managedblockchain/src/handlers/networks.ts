import { Hono } from 'hono'
import {
  getNetworksNetworkIdMembersHandler,
  postNetworksNetworkIdMembersHandler,
  getNetworksHandler,
  postNetworksHandler,
  getNetworksNetworkIdNodesHandler,
  postNetworksNetworkIdNodesHandler,
  getNetworksNetworkIdProposalsHandler,
  postNetworksNetworkIdProposalsHandler,
  getNetworksNetworkIdMembersMemberIdHandler,
  deleteNetworksNetworkIdMembersMemberIdHandler,
  patchNetworksNetworkIdMembersMemberIdHandler,
  getNetworksNetworkIdNodesNodeIdHandler,
  deleteNetworksNetworkIdNodesNodeIdHandler,
  patchNetworksNetworkIdNodesNodeIdHandler,
  getNetworksNetworkIdHandler,
  getNetworksNetworkIdProposalsProposalIdHandler,
  getNetworksNetworkIdProposalsProposalIdVotesHandler,
  postNetworksNetworkIdProposalsProposalIdVotesHandler,
} from '../routes'

export const networksHandler = new Hono()
  .get(
    '/networks/:networkId/members',
    getNetworksNetworkIdMembersHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/members',
    postNetworksNetworkIdMembersHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks',
    getNetworksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks',
    postNetworksHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/nodes',
    getNetworksNetworkIdNodesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/nodes',
    postNetworksNetworkIdNodesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/proposals',
    getNetworksNetworkIdProposalsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/proposals',
    postNetworksNetworkIdProposalsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/members/:memberId',
    getNetworksNetworkIdMembersMemberIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/networks/:networkId/members/:memberId',
    deleteNetworksNetworkIdMembersMemberIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/networks/:networkId/members/:memberId',
    patchNetworksNetworkIdMembersMemberIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/nodes/:nodeId',
    getNetworksNetworkIdNodesNodeIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/networks/:networkId/nodes/:nodeId',
    deleteNetworksNetworkIdNodesNodeIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/networks/:networkId/nodes/:nodeId',
    patchNetworksNetworkIdNodesNodeIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId',
    getNetworksNetworkIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/proposals/:proposalId',
    getNetworksNetworkIdProposalsProposalIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/proposals/:proposalId/votes',
    getNetworksNetworkIdProposalsProposalIdVotesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/proposals/:proposalId/votes',
    postNetworksNetworkIdProposalsProposalIdVotesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
