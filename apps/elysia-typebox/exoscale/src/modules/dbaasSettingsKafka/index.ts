import { Elysia } from 'elysia'
import { DbaasSettingsKafkaModel } from './model'

export const dbaasSettingsKafka = new Elysia().get('/dbaas-settings-kafka', () => { throw new Error('Not implemented') }, {
  response: { 200: DbaasSettingsKafkaModel.getDbaasSettingsKafkaResponse200 },
  detail: {
    tags: ['dbaas'],
    summary: 'Get DBaaS Kafka settings',
    description: 'Get DBaaS Kafka settings',
    operationId: 'get-dbaas-settings-kafka',
  },
})
