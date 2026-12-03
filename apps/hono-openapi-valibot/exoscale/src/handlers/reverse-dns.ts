import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({ 'domain-name': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(253)) }),
      ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({ 'domain-name': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(253)) }),
      ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
