import { Elysia } from 'elysia'
import {
  ElasticIpSchema,
  ElasticIpHealthcheckSchema,
  LabelsSchema,
  OperationSchema,
} from '../../components/schemas'
import { ElasticIpModel } from './model'

export const elasticIp = new Elysia()
  .model({
    ElasticIp: ElasticIpSchema,
    ElasticIpHealthcheck: ElasticIpHealthcheckSchema,
    Labels: LabelsSchema,
    Operation: OperationSchema,
  })
  .get('/elastic-ip', () => { throw new Error('Not implemented') }, {
    response: { 200: ElasticIpModel.listElasticIpsResponse200 },
    detail: { tags: ['elastic-ip'], summary: 'List Elastic IPs', operationId: 'list-elastic-ips' },
  })
  .post('/elastic-ip', ({ body }) => { throw new Error('Not implemented') }, {
    body: ElasticIpModel.createElasticIpBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['elastic-ip'],
      summary: 'Create an Elastic IP',
      operationId: 'create-elastic-ip',
    },
  })
  .delete('/elastic-ip/:id/:field', ({ params }) => { throw new Error('Not implemented') }, {
    params: ElasticIpModel.resetElasticIpFieldParams,
    response: { 200: 'Operation' },
    detail: {
      tags: ['elastic-ip'],
      summary: 'Reset an Elastic IP field to its default value',
      operationId: 'reset-elastic-ip-field',
    },
  })
  .get('/elastic-ip/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ElasticIpModel.getElasticIpParams,
    response: { 200: 'ElasticIp' },
    detail: {
      tags: ['elastic-ip'],
      summary: 'Retrieve Elastic IP details',
      operationId: 'get-elastic-ip',
    },
  })
  .put('/elastic-ip/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ElasticIpModel.updateElasticIpParams,
    body: ElasticIpModel.updateElasticIpBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['elastic-ip'],
      summary: 'Update an Elastic IP',
      operationId: 'update-elastic-ip',
    },
  })
  .delete('/elastic-ip/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ElasticIpModel.deleteElasticIpParams,
    response: { 200: 'Operation' },
    detail: {
      tags: ['elastic-ip'],
      summary: 'Delete an Elastic IP',
      operationId: 'delete-elastic-ip',
    },
  })
