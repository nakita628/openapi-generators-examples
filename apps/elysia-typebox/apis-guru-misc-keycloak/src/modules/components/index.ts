import { Elysia, t } from 'elysia'
import {
  ComponentRepresentationSchema,
  ComponentTypeRepresentationSchema,
  ConfigPropertyRepresentationSchema,
  MultivaluedHashMapSchema,
} from '../../components/schemas'
import { ComponentsModel } from './model'

export const components = new Elysia()
  .model({
    ComponentRepresentation: ComponentRepresentationSchema,
    ComponentTypeRepresentation: ComponentTypeRepresentationSchema,
    ConfigPropertyRepresentation: ConfigPropertyRepresentationSchema,
    MultivaluedHashMap: MultivaluedHashMapSchema,
  })
  .get('/:realm/components', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ComponentsModel.getByRealmComponentsParams,
    query: ComponentsModel.getByRealmComponentsQuery,
    response: { '2XX': ComponentsModel.getByRealmComponentsResponse2XX },
    detail: { tags: ['Component'], operationId: 'getByRealmComponents' },
  })
  .post('/:realm/components', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ComponentsModel.postByRealmComponentsParams,
    body: 'ComponentRepresentation',
    response: { '2XX': t.Void() },
    detail: { tags: ['Component'], operationId: 'postByRealmComponents' },
  })
  .get('/:realm/components/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ComponentsModel.getByRealmComponentsByIdParams,
    response: { '2XX': 'ComponentRepresentation' },
    detail: { tags: ['Component'], operationId: 'getByRealmComponentsById' },
  })
  .put('/:realm/components/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ComponentsModel.putByRealmComponentsByIdParams,
    body: 'ComponentRepresentation',
    response: { '2XX': t.Void() },
    detail: { tags: ['Component'], operationId: 'putByRealmComponentsById' },
  })
  .delete('/:realm/components/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ComponentsModel.deleteByRealmComponentsByIdParams,
    response: { '2XX': t.Void() },
    detail: { tags: ['Component'], operationId: 'deleteByRealmComponentsById' },
  })
  .get('/:realm/components/:id/sub-component-types', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ComponentsModel.getByRealmComponentsByIdSubComponentTypesParams,
    query: ComponentsModel.getByRealmComponentsByIdSubComponentTypesQuery,
    response: { '2XX': ComponentsModel.getByRealmComponentsByIdSubComponentTypesResponse2XX },
    detail: {
      tags: ['Component'],
      summary:
        'List of subcomponent types that are available to configure for a particular parent component.',
      operationId: 'getByRealmComponentsByIdSubComponentTypes',
    },
  })
