import { Elysia } from 'elysia'
import {
  GlobalErrorResponseSchemaSchema,
  IpPoolResponseSchema,
  IpWarmupResponseSchema,
} from '../../components/schemas'
import { IpsModel } from './model'

export const ips = new Elysia()
  .model({
    GlobalErrorResponseSchema: GlobalErrorResponseSchemaSchema,
    IpPoolResponse: IpPoolResponseSchema,
    IpWarmupResponse: IpWarmupResponseSchema,
  })
  .get('/ips', ({ query }) => { throw new Error('Not implemented') }, {
    query: IpsModel.GET_ipsQuery,
    response: { 200: IpsModel.GET_ipsResponse200 },
    detail: {
      tags: ['IP Addresses'],
      summary: 'Retrieve all IP addresses',
      description:
        '**This endpoint allows you to retrieve a list of all assigned and unassigned IPs.**\n\nResponse includes warm up status, pools, assigned subusers, and reverse DNS info. The start_date field corresponds to when warmup started for that IP.\n\nA single IP address or a range of IP addresses may be dedicated to an account in order to send email for multiple domains. The reputation of this IP is based on the aggregate performance of all the senders who use it.',
      operationId: 'GET_ips',
      security: [{ Authorization: [] }],
    },
  })
  .post('/ips', ({ body }) => { throw new Error('Not implemented') }, {
    body: IpsModel.POST_ipsBody,
    response: { 201: IpsModel.POST_ipsResponse201, 400: 'GlobalErrorResponseSchema' },
    detail: {
      tags: ['IP Addresses'],
      summary: 'Add IPs',
      description: '**This endpoint is for adding a(n) IP Address(es) to your account.**',
      operationId: 'POST_ips',
      security: [{ Authorization: [] }],
    },
  })
  .get('/ips/assigned', () => { throw new Error('Not implemented') }, {
    response: { 200: IpsModel.GETIpsAssignedResponse200 },
    detail: {
      tags: ['IP Addresses'],
      summary: 'Retrieve all assigned IPs',
      description:
        '**This endpoint allows you to retrieve only assigned IP addresses.**\n\nA single IP address or a range of IP addresses may be dedicated to an account in order to send email for multiple domains. The reputation of this IP is based on the aggregate performance of all the senders who use it.',
      operationId: 'GET_ips-assigned',
      security: [{ Authorization: [] }],
    },
  })
  .get('/ips/pools', () => { throw new Error('Not implemented') }, {
    response: { 200: IpsModel.GETIpsPoolsResponse200 },
    detail: {
      tags: ['IP Pools'],
      summary: 'Retrieve all IP pools',
      description: '**This endpoint allows you to get all of your IP pools.**',
      operationId: 'GET_ips-pools',
      security: [{ Authorization: [] }],
    },
  })
  .post('/ips/pools', ({ body }) => { throw new Error('Not implemented') }, {
    body: IpsModel.POSTIpsPoolsBody,
    response: { 200: 'IpPoolResponse' },
    detail: {
      tags: ['IP Pools'],
      summary: 'Create an IP pool',
      description:
        '**This endpoint allows you to create an IP pool.**\n\nBefore you can create an IP pool, you need to activate the IP in your SendGrid account: \n\n1. Log into your SendGrid account.  \n1. Navigate to **Settings** and then select **IP Addresses**.  \n1. Find the IP address you want to activate and then click **Edit**.  \n1. Check **Allow my account to send mail using this IP address**.\n1. Click **Save**.',
      operationId: 'POST_ips-pools',
      security: [{ Authorization: [] }],
    },
  })
  .get('/ips/pools/:pool_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: IpsModel.GETIpsPoolsPoolNameParams,
    response: {
      200: IpsModel.GETIpsPoolsPoolNameResponse200,
      404: IpsModel.GETIpsPoolsPoolNameResponse404,
    },
    detail: {
      tags: ['IP Pools'],
      summary: 'Retrieve all the IPs in a specified pool',
      description:
        '**This endpoint allows you to get all of the IP addresses that are in a specific IP pool.**',
      operationId: 'GET_ips-pools-pool_name',
      security: [{ Authorization: [] }],
    },
  })
  .put('/ips/pools/:pool_name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IpsModel.PUTIpsPoolsPoolNameParams,
    body: IpsModel.PUTIpsPoolsPoolNameBody,
    response: { 200: 'IpPoolResponse', 404: IpsModel.PUTIpsPoolsPoolNameResponse404 },
    detail: {
      tags: ['IP Pools'],
      summary: 'Rename an IP pool',
      description: '**This endpoint allows you to update the name of an IP pool.**',
      operationId: 'PUT_ips-pools-pool_name',
      security: [{ Authorization: [] }],
    },
  })
  .delete('/ips/pools/:pool_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: IpsModel.DELETEIpsPoolsPoolNameParams,
    response: {
      204: IpsModel.DELETEIpsPoolsPoolNameResponse204,
      404: IpsModel.DELETEIpsPoolsPoolNameResponse404,
    },
    detail: {
      tags: ['IP Pools'],
      summary: 'Delete an IP pool',
      description: '**This endpoint allows you to delete an IP pool.**',
      operationId: 'DELETE_ips-pools-pool_name',
      security: [{ Authorization: [] }],
    },
  })
  .post('/ips/pools/:pool_name/ips', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IpsModel.POSTIpsPoolsPoolNameIpsParams,
    body: IpsModel.POSTIpsPoolsPoolNameIpsBody,
    response: {
      201: IpsModel.POSTIpsPoolsPoolNameIpsResponse201,
      404: IpsModel.POSTIpsPoolsPoolNameIpsResponse404,
    },
    detail: {
      tags: ['IP Pools'],
      summary: 'Add an IP address to a pool',
      description:
        '**This endpoint allows you to add an IP address to an IP pool.**\n\nYou can add the same IP address to multiple pools. It may take up to 60 seconds for your IP address to be added to a pool after your request is made.\n\nBefore you can add an IP to a pool, you need to activate it in your SendGrid account:\n\n1. Log into your SendGrid account.  \n1. Navigate to **Settings** and then select **IP Addresses**.  \n1. Find the IP address you want to activate and then click **Edit**.  \n1. Check **Allow my account to send mail using this IP address**.\n1. Click **Save**.\n\nYou can retrieve all of your available IP addresses from the "Retrieve all IP addresses" endpoint.',
      operationId: 'POST_ips-pools-pool_name-ips',
      security: [{ Authorization: [] }],
    },
  })
  .delete('/ips/pools/:pool_name/ips/:ip', ({ params }) => { throw new Error('Not implemented') }, {
    params: IpsModel.DELETEIpsPoolsPoolNameIpsIpParams,
    response: {
      204: IpsModel.DELETEIpsPoolsPoolNameIpsIpResponse204,
      404: IpsModel.DELETEIpsPoolsPoolNameIpsIpResponse404,
    },
    detail: {
      tags: ['IP Pools'],
      summary: 'Remove an IP address from a pool',
      description: '**This endpoint allows you to remove an IP address from an IP pool.**',
      operationId: 'DELETE_ips-pools-pool_name-ips-ip',
      security: [{ Authorization: [] }],
    },
  })
  .get('/ips/remaining', () => { throw new Error('Not implemented') }, {
    response: { 200: IpsModel.GETIpsRemainingResponse200 },
    detail: {
      tags: ['IP Addresses'],
      summary: 'Get remaining IPs count',
      description:
        '**This endpoint gets amount of IP Addresses that can still be created during a given period and the price of those IPs.**',
      operationId: 'GET_ips-remaining',
      security: [{ Authorization: [] }],
    },
  })
  .get('/ips/warmup', () => { throw new Error('Not implemented') }, {
    response: { 200: 'IpWarmupResponse' },
    detail: {
      tags: ['IP Warmup'],
      summary: 'Retrieve all IPs currently in warmup',
      description:
        '**This endpoint allows you to retrieve all of your IP addresses that are currently warming up.**',
      operationId: 'GET_ips-warmup',
      security: [{ Authorization: [] }],
    },
  })
  .post('/ips/warmup', ({ body }) => { throw new Error('Not implemented') }, {
    body: IpsModel.POSTIpsWarmupBody,
    response: { 200: 'IpWarmupResponse', 404: IpsModel.POSTIpsWarmupResponse404 },
    detail: {
      tags: ['IP Warmup'],
      summary: 'Start warming up an IP address',
      description: '**This endpoint allows you to put an IP address into warmup mode.**',
      operationId: 'POST_ips-warmup',
      security: [{ Authorization: [] }],
    },
  })
  .get('/ips/warmup/:ip_address', ({ params }) => { throw new Error('Not implemented') }, {
    params: IpsModel.GETIpsWarmupIpAddressParams,
    response: { 200: 'IpWarmupResponse', 404: IpsModel.GETIpsWarmupIpAddressResponse404 },
    detail: {
      tags: ['IP Warmup'],
      summary: 'Retrieve the warmup status for a specific IP address',
      description:
        '**This endpoint allows you to retrieve the warmup status for a specific IP address.**\n\nYou can retrieve all of your warming IPs using the "Retrieve all IPs currently in warmup" endpoint.',
      operationId: 'GET_ips-warmup-ip_address',
      security: [{ Authorization: [] }],
    },
  })
  .delete('/ips/warmup/:ip_address', ({ params }) => { throw new Error('Not implemented') }, {
    params: IpsModel.DELETEIpsWarmupIpAddressParams,
    response: {
      204: IpsModel.DELETEIpsWarmupIpAddressResponse204,
      404: IpsModel.DELETEIpsWarmupIpAddressResponse404,
    },
    detail: {
      tags: ['IP Warmup'],
      summary: 'Stop warming up an IP address',
      description:
        '**This endpoint allows you to remove an IP address from warmup mode.**\n\nYour request will return a 204 status code if the specified IP was successfully removed from warmup mode. To retrieve details of the IP’s warmup status *before* removing it from warmup mode, call the  "Retrieve the warmpup status for a specific IP address" endpoint.',
      operationId: 'DELETE_ips-warmup-ip_address',
      security: [{ Authorization: [] }],
    },
  })
  .get('/ips/:ip_address', ({ params }) => { throw new Error('Not implemented') }, {
    params: IpsModel.GETIpsIpAddressParams,
    response: { 200: IpsModel.GETIpsIpAddressResponse200 },
    detail: {
      tags: ['IP Addresses'],
      summary: 'Retrieve all IP pools an IP address belongs to',
      description:
        '**This endpoint allows you to see which IP pools a particular IP address has been added to.**\n\nThe same IP address can be added to multiple IP pools.\n\nA single IP address or a range of IP addresses may be dedicated to an account in order to send email for multiple domains. The reputation of this IP is based on the aggregate performance of all the senders who use it.',
      operationId: 'GET_ips-ip_address',
      security: [{ Authorization: [] }],
    },
  })
