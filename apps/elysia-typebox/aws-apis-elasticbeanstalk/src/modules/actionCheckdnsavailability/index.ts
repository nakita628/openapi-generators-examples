import { Elysia, t } from 'elysia'
import { ActionCheckdnsavailabilityModel } from './model'

export const actionCheckdnsavailability = new Elysia()
  .get('/#Action=CheckDNSAvailability', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCheckdnsavailabilityModel.GET_CheckDNSAvailabilityQuery,
    headers: ActionCheckdnsavailabilityModel.GET_CheckDNSAvailabilityHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Checks if the specified CNAME is available.',
      operationId: 'GET_CheckDNSAvailability',
    },
  })
  .post('/#Action=CheckDNSAvailability', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCheckdnsavailabilityModel.POST_CheckDNSAvailabilityQuery,
    headers: ActionCheckdnsavailabilityModel.POST_CheckDNSAvailabilityHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Checks if the specified CNAME is available.',
      operationId: 'POST_CheckDNSAvailability',
    },
  })
