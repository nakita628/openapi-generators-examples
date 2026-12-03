import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ErrorSchema,
  IPAvailabilitiesListSchema,
  IPAssignmentUpdateInputSchema,
  FindIPAddressById200ResponseSchema,
  FindIPAvailabilitiesCidrParameterSchema,
} from '../components'

export const ipsHandler = new Hono()
  .get(
    '/ips/:id',
    describeRoute({
      description: 'Returns a single ip address if the user has access.',
      operationId: 'findIPAddressById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FindIPAddressById200ResponseSchema) } },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'not found',
        },
      },
      summary: 'Retrieve an ip address',
      tags: ['IPAddresses'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ips/:id',
    describeRoute({
      description:
        'This call can be used to un-assign an IP assignment or delete\nan IP reservation.\n\nUn-assign an IP address record.\nUse the assignment UUID you\nget after attaching the IP. This will remove the relationship between an IP and the device or metal gateway and will make the IP address available to be assigned to another device, once the IP has been un-configured from the network.\n\nDelete an IP reservation.\nUse the reservation UUID you get after adding the IP to the project. This will permanently delete the IP block reservation from the project.\n',
      operationId: 'deleteIPAddress',
      responses: {
        '204': { description: 'no content' },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'not found',
        },
      },
      summary: 'Unassign an ip address',
      tags: ['IPAddresses'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ips/:id',
    describeRoute({
      description: 'Update details about an ip address',
      operationId: 'updateIPAddress',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FindIPAddressById200ResponseSchema) } },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'not found',
        },
      },
      summary: 'Update an ip address',
      tags: ['IPAddresses'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    validator('json', IPAssignmentUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ips/:id/available',
    describeRoute({
      description: 'Provides a list of IP resevations for a single project.',
      operationId: 'findIPAvailabilities',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(IPAvailabilitiesListSchema) } },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'not found',
        },
      },
      summary: 'Retrieve all available subnets of a particular reservation',
      tags: ['IPAddresses'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ cidr: FindIPAvailabilitiesCidrParameterSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ips/:id/customdata',
    describeRoute({
      description:
        'Provides the custom metadata stored for this IP Reservation or IP Assignment in json format',
      operationId: 'findIPAddressCustomdata',
      responses: {
        '200': { description: 'ok' },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'not found',
        },
      },
      summary: 'Retrieve the custom metadata of an IP Reservation or IP Assignment',
      tags: ['IPAddresses'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
