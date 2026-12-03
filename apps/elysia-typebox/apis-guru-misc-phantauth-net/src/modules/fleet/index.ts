import { Elysia } from 'elysia'
import { FleetModel } from './model'

export const fleet = new Elysia().get('/fleet/:fleetname', ({ params }) => { throw new Error('Not implemented') }, {
  params: FleetModel.getFleetByFleetnameParams,
  response: { 200: FleetModel.getFleetByFleetnameResponse200 },
  detail: {
    tags: ['Fleet'],
    summary: 'Get a Fleet',
    description:
      'Use this endpoint to generate a random group of clients. The feleet is generated in a deterministic way, on the basis of a fleet name given as a path parameter.\nIn the case of identical fleet names, the endpoint will generate the same fleet object. The properties of the generated fleet object are randomly generated on the basis of the fleet name.\nIn lack of a fleet name, all calls generate a different fleet object to the randomly generated fleet name.',
    operationId: 'getFleetByFleetname',
  },
})
