import { Elysia } from 'elysia'
import { InstanceTypeSchema, ZoneNameSchema } from '../../components/schemas'
import { InstanceTypeModel } from './model'

export const instanceType = new Elysia()
  .model({ InstanceType: InstanceTypeSchema, ZoneName: ZoneNameSchema })
  .get('/instance-type/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: InstanceTypeModel.getInstanceTypeParams,
    response: { 200: 'InstanceType' },
    detail: {
      tags: ['instance-type'],
      summary: 'Retrieve Instance Type details',
      operationId: 'get-instance-type',
    },
  })
  .get('/instance-type', () => { throw new Error('Not implemented') }, {
    response: { 200: InstanceTypeModel.listInstanceTypesResponse200 },
    detail: {
      tags: ['instance-type'],
      summary: 'List Compute instance Types',
      operationId: 'list-instance-types',
    },
  })
