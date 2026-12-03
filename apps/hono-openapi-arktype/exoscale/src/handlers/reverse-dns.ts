import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { OperationSchema, ReverseDnsRecordSchema } from '../components'

export const reverseDnsHandler = new Hono()
  .get(
    '/reverse-dns/elastic-ip/:id',
    describeRoute({
      tags: ['reverse-dns'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(ReverseDnsRecordSchema) } },
        },
      },
      description: '',
      summary: 'Query the PTR DNS records for an elastic IP',
      operationId: 'get-reverse-dns-elastic-ip',
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reverse-dns/elastic-ip/:id',
    describeRoute({
      tags: ['reverse-dns'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Update/Create the PTR DNS record for an elastic IP',
      operationId: 'update-reverse-dns-elastic-ip',
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator(
      'json',
      type({
        'domain-name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 253 || ctx.mustBe('at most 253 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/reverse-dns/elastic-ip/:id',
    describeRoute({
      tags: ['reverse-dns'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Delete the PTR DNS record for an elastic IP',
      operationId: 'delete-reverse-dns-elastic-ip',
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/reverse-dns/instance/:id',
    describeRoute({
      tags: ['reverse-dns'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(ReverseDnsRecordSchema) } },
        },
      },
      description: '',
      summary: 'Query the PTR DNS records for an instance',
      operationId: 'get-reverse-dns-instance',
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reverse-dns/instance/:id',
    describeRoute({
      tags: ['reverse-dns'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Update/Create the PTR DNS record for an instance',
      operationId: 'update-reverse-dns-instance',
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator(
      'json',
      type({
        'domain-name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 253 || ctx.mustBe('at most 253 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/reverse-dns/instance/:id',
    describeRoute({
      tags: ['reverse-dns'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Delete the PTR DNS record for an instance',
      operationId: 'delete-reverse-dns-instance',
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
