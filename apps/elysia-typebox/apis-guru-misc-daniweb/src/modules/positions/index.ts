import { Elysia } from 'elysia'
import {
  AppSchema,
  EndpointDeletePositionsIDSchema,
  EndpointPatchPositionsIDSchema,
  EndpointPostPositionsSchema,
  MemberSchema,
  PositionSchema,
  UserSchema,
} from '../../components/schemas'
import { PositionsModel } from './model'

export const positions = new Elysia()
  .model({
    App: AppSchema,
    EndpointDeletePositionsID: EndpointDeletePositionsIDSchema,
    EndpointPatchPositionsID: EndpointPatchPositionsIDSchema,
    EndpointPostPositions: EndpointPostPositionsSchema,
    Member: MemberSchema,
    Position: PositionSchema,
    User: UserSchema,
  })
  .post('/positions', ({ body }) => { throw new Error('Not implemented') }, {
    body: PositionsModel.postPositionsBody,
    response: { 200: 'EndpointPostPositions' },
    detail: {
      tags: ['positions'],
      description: "Update the OAuth'ed end user's Curriculum Vitae by adding a position.",
      operationId: 'postPositions',
      security: [
        { explicit_flow: ['profile_read', 'profile_write'] },
        { implicit_flow: ['profile_read', 'profile_write'] },
      ],
    },
  })
  .delete('/positions/:ID', ({ params }) => { throw new Error('Not implemented') }, {
    params: PositionsModel.deletePositionsByIDParams,
    response: { 200: 'EndpointDeletePositionsID' },
    detail: {
      tags: ['positions'],
      description: "Remove an item from the OAuth'ed end user's Curriculum Vitae.",
      operationId: 'deletePositionsByID',
      security: [
        { explicit_flow: ['profile_read', 'profile_write'] },
        { implicit_flow: ['profile_read', 'profile_write'] },
      ],
    },
  })
  .patch('/positions/:ID', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PositionsModel.patchPositionsByIDParams,
    body: PositionsModel.patchPositionsByIDBody,
    response: { 200: 'EndpointPatchPositionsID' },
    detail: {
      tags: ['positions'],
      description:
        "Update the OAuth'ed end user's Curriculum Vitae by modifying an existing position.",
      operationId: 'patchPositionsByID',
      security: [
        { explicit_flow: ['profile_read', 'profile_write'] },
        { implicit_flow: ['profile_read', 'profile_write'] },
      ],
    },
  })
