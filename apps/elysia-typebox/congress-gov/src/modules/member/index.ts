import { Elysia, t } from 'elysia'
import {
  MemberSchema,
  MemberSponsoredLegislationSchema,
  MembersSchema,
  LatestActionSchema,
  LeadershipSchema,
  MemberDetailTermsSchema,
  MemberTermsSchema,
  PartyHistorySchema,
  PolicyAreaSchema,
  SponsoredLegislationSchema,
} from '../../components/schemas'
import { MemberModel } from './model'

export const member = new Elysia()
  .model({
    Member: MemberSchema,
    MemberSponsoredLegislation: MemberSponsoredLegislationSchema,
    Members: MembersSchema,
    LatestAction: LatestActionSchema,
    Leadership: LeadershipSchema,
    MemberDetailTerms: MemberDetailTermsSchema,
    MemberTerms: MemberTermsSchema,
    PartyHistory: PartyHistorySchema,
    PolicyArea: PolicyAreaSchema,
    SponsoredLegislation: SponsoredLegislationSchema,
  })
  .get('/member', ({ query }) => { throw new Error('Not implemented') }, {
    query: MemberModel.getMembersQuery,
    response: { 200: 'Members', 400: t.Void() },
    detail: {
      tags: ['member'],
      summary: 'Returns a list of congressional members.',
      description: 'Returns a list of congressional members.',
      operationId: 'getMembers',
    },
  })
  .get('/member/:bioguideId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MemberModel.getMemberByBioguideIdParams,
    query: MemberModel.getMemberByBioguideIdQuery,
    response: { 200: 'Member', 400: t.Void() },
    detail: {
      tags: ['member'],
      summary: 'Returns detailed information for a specified congressional member.',
      description: 'Returns detailed information for a specified congressional member.',
      operationId: 'getMemberByBioguideId',
    },
  })
  .get('/member/:bioguideId/sponsored-legislation', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MemberModel.getMemberSponsoredLegislationParams,
    query: MemberModel.getMemberSponsoredLegislationQuery,
    response: { 200: 'MemberSponsoredLegislation', 400: t.Void() },
    detail: {
      tags: ['member'],
      summary: 'Returns the list of legislation sponsored by a specified congressional member.',
      description: 'Returns the list of legislation sponsored by a specified congressional member.',
      operationId: 'getMemberSponsoredLegislation',
    },
  })
  .get('/member/:bioguideId/cosponsored-legislation', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MemberModel.getMemberCosponsoredLegislationParams,
    query: MemberModel.getMemberCosponsoredLegislationQuery,
    response: { 200: 'MemberSponsoredLegislation', 400: t.Void() },
    detail: {
      tags: ['member'],
      summary: 'Returns the list of legislation cosponsored by a specified congressional member.',
      description:
        'Returns the list of legislation cosponsored by a specified congressional member.',
      operationId: 'getMemberCosponsoredLegislation',
    },
  })
  .get('/member/congress/:congress', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MemberModel.getMembersByCongressNumberParams,
    query: MemberModel.getMembersByCongressNumberQuery,
    response: { 200: 'Members', 400: t.Void() },
    detail: {
      tags: ['member'],
      summary: 'Returns the list of members specified by Congress.',
      description: 'Returns the list of members specified by Congress.',
      operationId: 'getMembersByCongressNumber',
    },
  })
  .get('/member/:bioguideId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MemberModel.getMembersByStateCodeParams,
    query: MemberModel.getMembersByStateCodeQuery,
    response: { 200: 'Members', 400: t.Void() },
    detail: {
      tags: ['member'],
      summary: 'Returns a list of members filtered by state.',
      description: 'Returns a list of members filtered by state.',
      operationId: 'getMembersByStateCode',
    },
  })
  .get('/member/:bioguideId/:district', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MemberModel.getMembersByStateAndDistrictParams,
    query: MemberModel.getMembersByStateAndDistrictQuery,
    response: { 200: 'Members', 400: t.Void() },
    detail: {
      tags: ['member'],
      summary: 'Returns a list of members filtered by state and district.',
      description: 'Returns a list of members filtered by state and district.',
      operationId: 'getMembersByStateAndDistrict',
    },
  })
  .get('/member/congress/:congress/:stateCode/:district', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MemberModel.getMembersByCongressStateAndDistrictParams,
    query: MemberModel.getMembersByCongressStateAndDistrictQuery,
    response: { 200: 'Members', 400: t.Void() },
    detail: {
      tags: ['member'],
      summary: 'Returns a list of members filtered by congress, state and district.',
      description: 'Returns a list of members filtered by congress, state and district.',
      operationId: 'getMembersByCongressStateAndDistrict',
    },
  })
