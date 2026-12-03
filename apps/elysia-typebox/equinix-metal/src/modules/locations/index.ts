import { Elysia } from 'elysia'
import { ErrorSchema, MetroSchema, MetroListSchema } from '../../components/schemas'
import { LocationsModel } from './model'

export const locations = new Elysia()
  .model({ Error: ErrorSchema, Metro: MetroSchema, MetroList: MetroListSchema })
  .get('/locations/metros', () => { throw new Error('Not implemented') }, {
    response: { 200: 'MetroList', 401: 'Error' },
    detail: {
      tags: ['Metros'],
      summary: 'Retrieve all metros',
      description: 'Provides a listing of available metros',
      operationId: 'findMetros',
    },
  })
  .get('/locations/metros/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: LocationsModel.getMetroParams,
    response: { 200: 'Metro', 404: 'Error' },
    detail: {
      tags: ['Metros'],
      summary: "Retrieve a specific Metro's details",
      description: 'Show the details for a metro, including name, code, and country.',
      operationId: 'getMetro',
    },
  })
