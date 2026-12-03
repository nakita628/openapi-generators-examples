import { Elysia } from 'elysia'
import {
  ApiPaginationSchema,
  BubbleSchema,
  EndpointGetAudiencesSchema,
  EndpointGetAudiencesIDSchema,
  EndpointPostAudiencesIDMembershipsSchema,
  MemberSchema,
  UserSchema,
} from '../../components/schemas'
import { AudiencesModel } from './model'

export const audiences = new Elysia()
  .model({
    ApiPagination: ApiPaginationSchema,
    Bubble: BubbleSchema,
    EndpointGetAudiences: EndpointGetAudiencesSchema,
    EndpointGetAudiencesID: EndpointGetAudiencesIDSchema,
    EndpointPostAudiencesIDMemberships: EndpointPostAudiencesIDMembershipsSchema,
    Member: MemberSchema,
    User: UserSchema,
  })
  .get('/audiences', ({ query }) => { throw new Error('Not implemented') }, {
    query: AudiencesModel.getAudiencesQuery,
    response: { 200: 'EndpointGetAudiences' },
    detail: {
      tags: ['audiences'],
      description:
        "Fetch all Daniapp audience segments that comprise the current access token's bubble.",
      operationId: 'getAudiences',
      security: [{ explicit_flow: ['basic'] }, { implicit_flow: ['basic'] }],
    },
  })
  .get('/audiences/:ID', ({ params }) => { throw new Error('Not implemented') }, {
    params: AudiencesModel.getAudiencesByIDParams,
    response: { 200: 'EndpointGetAudiencesID' },
    detail: {
      tags: ['audiences'],
      description:
        "Fetch an array of Daniapp audience segments that comprise the current access token's bubble.",
      operationId: 'getAudiencesByID',
      security: [{ explicit_flow: ['basic'] }, { implicit_flow: ['basic'] }],
    },
  })
  .post('/audiences/:ID/memberships', ({ params }) => { throw new Error('Not implemented') }, {
    params: AudiencesModel.postAudiencesByIDMembershipsParams,
    response: { 200: 'EndpointPostAudiencesIDMemberships' },
    detail: {
      tags: ['audiences'],
      description:
        "Create a membership record for the OAuth'ed end-user based on the current audience segment/bubble combination.",
      operationId: 'postAudiencesByIDMemberships',
      security: [{ explicit_flow: ['basic'] }, { implicit_flow: ['basic'] }],
    },
  })
