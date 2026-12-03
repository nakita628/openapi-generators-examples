import { Elysia, t } from 'elysia'
import {
  HouseVoteSchema,
  HouseVoteMembersSchema,
  HouseVoteNumberSchema,
  HouseVoteNumberBaseSchema,
  HouseVoteResultsSchema,
  PartySchema,
  VotePartySchema,
} from '../../components/schemas'
import { HouseVoteModel } from './model'

export const houseVote = new Elysia()
  .model({
    HouseVote: HouseVoteSchema,
    HouseVoteMembers: HouseVoteMembersSchema,
    HouseVoteNumber: HouseVoteNumberSchema,
    HouseVoteNumberBase: HouseVoteNumberBaseSchema,
    HouseVoteResults: HouseVoteResultsSchema,
    Party: PartySchema,
    VoteParty: VotePartySchema,
  })
  .get('/house-vote', ({ query }) => { throw new Error('Not implemented') }, {
    query: HouseVoteModel.getHouseVotesQuery,
    response: { 200: 'HouseVote', 400: t.Void() },
    detail: {
      tags: ['house-vote'],
      summary:
        'Returns House of Representatives roll call vote data from the API. This endpoint is currently in beta.',
      description:
        'Returns House of Representatives roll call vote data from the API. This endpoint is currently in beta.',
      operationId: 'getHouseVotes',
    },
  })
  .get('/house-vote/:congress', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: HouseVoteModel.getHouseVotesByCongressParams,
    query: HouseVoteModel.getHouseVotesByCongressQuery,
    response: { 200: 'HouseVote', 400: t.Void() },
    detail: {
      tags: ['house-vote'],
      summary:
        'Returns House of Representatives roll call vote data from the API filtered by the specified Congress. This endpoint is currently in beta.',
      description:
        'Returns House of Representatives roll call vote data from the API filtered by the specified Congress. This endpoint is currently in beta.',
      operationId: 'getHouseVotesByCongress',
    },
  })
  .get('/house-vote/:congress/:session', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: HouseVoteModel.getHouseVotesByCongressAndSessionParams,
    query: HouseVoteModel.getHouseVotesByCongressAndSessionQuery,
    response: { 200: 'HouseVote', 400: t.Void() },
    detail: {
      tags: ['house-vote'],
      summary:
        'Returns House of Representatives roll call vote data from the API filtered by the specified Congress and session. This endpoint is currently in beta.',
      description:
        'Returns House of Representatives roll call vote data from the API filtered by the specified Congress and session. This endpoint is currently in beta.',
      operationId: 'getHouseVotesByCongressAndSession',
    },
  })
  .get('/house-vote/:congress/:session/:voteNumber', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: HouseVoteModel.getHouseVoteByCongressSessionAndVoteNumberParams,
    query: HouseVoteModel.getHouseVoteByCongressSessionAndVoteNumberQuery,
    response: { 200: 'HouseVoteNumber', 400: t.Void() },
    detail: {
      tags: ['house-vote'],
      summary:
        'Returns detailed information for a specified House of Representatives roll call vote. This endpoint is currently in beta.',
      description:
        'Returns detailed information for a specified House of Representatives roll call vote. This endpoint is currently in beta.',
      operationId: 'getHouseVoteByCongressSessionAndVoteNumber',
    },
  })
  .get('/house-vote/:congress/:session/:voteNumber/members', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: HouseVoteModel.getHouseVoteMemberVotesParams,
    query: HouseVoteModel.getHouseVoteMemberVotesQuery,
    response: { 200: 'HouseVoteMembers', 400: t.Void() },
    detail: {
      tags: ['house-vote'],
      summary:
        'Returns detailed information for how members voted on a specified House of Representatives roll call vote. This endpoint is currently in beta.',
      description:
        'Returns detailed information for how members voted on a specified House of Representatives roll call vote. This endpoint is currently in beta.',
      operationId: 'getHouseVoteMemberVotes',
    },
  })
