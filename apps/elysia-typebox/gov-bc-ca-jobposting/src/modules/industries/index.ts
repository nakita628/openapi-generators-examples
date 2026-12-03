import { Elysia } from 'elysia'
import { ErrorSchema, IndustrySchema, SubIndustrySchema } from '../../components/schemas'
import { IndustriesModel } from './model'

export const industries = new Elysia()
  .model({ Error: ErrorSchema, Industry: IndustrySchema, SubIndustry: SubIndustrySchema })
  .get('/Industries', () => { throw new Error('Not implemented') }, {
    response: { 200: IndustriesModel.getIndustriesResponse200, default: 'Error' },
    detail: {
      tags: ['Job Feed'],
      summary: 'Industries',
      description:
        "The Industries endpoint returns all the Industries and related sub industries \ndefined in WorkBC's Job Board. The response includes the id and caption for \neach industry and each sub industry.\n",
      operationId: 'getIndustries',
    },
  })
