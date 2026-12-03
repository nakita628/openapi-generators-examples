import { Elysia } from 'elysia'
import {
  BaseIndexResponseSchema,
  ErrorSchema,
  LinkSchema,
  PaginationSchema,
  PersonaSchema,
} from '../../components/schemas'
import { PersonasModel } from './model'

export const personas = new Elysia()
  .model({
    BaseIndexResponse: BaseIndexResponseSchema,
    Error: ErrorSchema,
    Link: LinkSchema,
    Pagination: PaginationSchema,
    Persona: PersonaSchema,
  })
  .get('/personas', ({ query }) => { throw new Error('Not implemented') }, {
    query: PersonasModel.getPersonasQuery,
    response: { 200: PersonasModel.getPersonasResponse200 },
    detail: { tags: ['Persona'], summary: 'Get Personas', operationId: 'getPersonas' },
  })
  .get('/personas/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PersonasModel.getPersonasByIdParams,
    query: PersonasModel.getPersonasByIdQuery,
    response: { 200: 'Persona', 404: 'Error' },
    detail: { tags: ['Persona'], summary: 'Get Persona by id', operationId: 'getPersonasById' },
  })
