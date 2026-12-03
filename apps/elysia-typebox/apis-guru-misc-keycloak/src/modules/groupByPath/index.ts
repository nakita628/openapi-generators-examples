import { Elysia } from 'elysia'
import { GroupRepresentationSchema } from '../../components/schemas'
import { GroupByPathModel } from './model'

export const groupByPath = new Elysia()
  .model({ GroupRepresentation: GroupRepresentationSchema })
  .get('/:realm/group-by-path/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupByPathModel.getByRealmGroupByPathByPathParams,
    response: { '2XX': 'GroupRepresentation' },
    detail: { tags: ['Realms Admin'], operationId: 'getByRealmGroupByPathByPath' },
  })
