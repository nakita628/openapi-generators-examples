import { Elysia, t } from 'elysia'
import { GroupRepresentationSchema } from '../../components/schemas'
import { DefaultGroupsModel } from './model'

export const defaultGroups = new Elysia()
  .model({ GroupRepresentation: GroupRepresentationSchema })
  .get('/:realm/default-groups', ({ params }) => { throw new Error('Not implemented') }, {
    params: DefaultGroupsModel.getByRealmDefaultGroupsParams,
    response: { '2XX': DefaultGroupsModel.getByRealmDefaultGroupsResponse2XX },
    detail: {
      tags: ['Realms Admin'],
      summary: 'Get group hierarchy.',
      operationId: 'getByRealmDefaultGroups',
    },
  })
  .put('/:realm/default-groups/:groupId', ({ params }) => { throw new Error('Not implemented') }, {
    params: DefaultGroupsModel.putByRealmDefaultGroupsByGroupIdParams,
    response: { '2XX': t.Void() },
    detail: { tags: ['Realms Admin'], operationId: 'putByRealmDefaultGroupsByGroupId' },
  })
  .delete('/:realm/default-groups/:groupId', ({ params }) => { throw new Error('Not implemented') }, {
    params: DefaultGroupsModel.deleteByRealmDefaultGroupsByGroupIdParams,
    response: { '2XX': t.Void() },
    detail: { tags: ['Realms Admin'], operationId: 'deleteByRealmDefaultGroupsByGroupId' },
  })
