import { Elysia } from 'elysia'
import { EndpointGetIndustriesSchema } from '../../components/schemas'
import { IndustriesModel } from './model'

export const industries = new Elysia()
  .model({ EndpointGetIndustries: EndpointGetIndustriesSchema })
  .get('/industries', () => { throw new Error('Not implemented') }, {
    response: { 200: 'EndpointGetIndustries' },
    detail: {
      tags: ['industries'],
      operationId: 'getIndustries',
      security: [{ explicit_flow: ['basic'] }, { implicit_flow: ['basic'] }],
    },
  })
