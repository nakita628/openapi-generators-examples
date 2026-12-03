import { Elysia } from 'elysia'
import { PositionSchema } from '../../components/schemas'
import { CreatorRolesModel } from './model'

export const creatorRoles = new Elysia()
  .model({ Position: PositionSchema })
  .get('/creator-roles', ({ query }) => { throw new Error('Not implemented') }, {
    query: CreatorRolesModel.creatorRolesListQuery,
    response: { 200: CreatorRolesModel.creatorRolesListResponse200 },
    detail: {
      tags: ['creator-roles'],
      summary: 'Get a list of creator positions (jobs).',
      operationId: 'creator-roles_list',
    },
  })
