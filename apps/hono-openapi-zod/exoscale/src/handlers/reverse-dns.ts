import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('param', z.object({ id: z.uuid() })),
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
    validator('param', z.object({ id: z.uuid() })),
    validator('json', z.object({ 'domain-name': z.string().min(1).max(253).exactOptional() })),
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
    validator('param', z.object({ id: z.uuid() })),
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
    validator('param', z.object({ id: z.uuid() })),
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
    validator('param', z.object({ id: z.uuid() })),
    validator('json', z.object({ 'domain-name': z.string().min(1).max(253).exactOptional() })),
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
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
