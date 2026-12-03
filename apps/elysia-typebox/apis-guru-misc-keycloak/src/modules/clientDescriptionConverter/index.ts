import { Elysia } from 'elysia'
import {
  ClientRepresentationSchema,
  PolicyRepresentationSchema,
  ProtocolMapperRepresentationSchema,
  ResourceRepresentationSchema,
  ResourceServerRepresentationSchema,
  ScopeRepresentationSchema,
} from '../../components/schemas'
import { ClientDescriptionConverterModel } from './model'

export const clientDescriptionConverter = new Elysia()
  .model({
    ClientRepresentation: ClientRepresentationSchema,
    PolicyRepresentation: PolicyRepresentationSchema,
    ProtocolMapperRepresentation: ProtocolMapperRepresentationSchema,
    ResourceRepresentation: ResourceRepresentationSchema,
    ResourceServerRepresentation: ResourceServerRepresentationSchema,
    ScopeRepresentation: ScopeRepresentationSchema,
  })
  .post('/:realm/client-description-converter', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClientDescriptionConverterModel.postByRealmClientDescriptionConverterParams,
    response: { '2XX': 'ClientRepresentation' },
    detail: {
      tags: ['Realms Admin'],
      summary: 'Base path for importing clients under this realm.',
      operationId: 'postByRealmClientDescriptionConverter',
    },
  })
