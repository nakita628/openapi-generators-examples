import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { BulkMappingJobSchema, BulkMappingJobResultSchema } from '../components'

export const mappingHandler = new Hono()
  .post(
    '/mapping',
    describeRoute({
      description: 'Allows mapping from third-party identifiers to FIGIs.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BulkMappingJobResultSchema) } },
          description: 'A list of FIGIs and their metadata.',
        },
        '400': {
          content: { '*/*': { schema: resolver(v.string()) } },
          description: 'Invalid request (body).',
        },
        '401': {
          content: { '*/*': { schema: resolver(v.string()) } },
          description: 'API Key is invalid.',
        },
        '406': {
          content: { '*/*': { schema: resolver(v.string()) } },
          description: "Unsupported 'Accept' type.",
        },
        '413': {
          content: { '*/*': { schema: resolver(v.string()) } },
          description: 'Too many mapping jobs in request.',
        },
        '500': {
          content: { '*/*': { schema: resolver(v.string()) } },
          description: 'Internal server error.',
        },
      },
    }),
    validator('json', BulkMappingJobSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mapping/values/:key',
    describeRoute({
      description: 'Get values for enum-like fields.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ values: v.array(v.string()) }))),
            },
          },
          description: 'The list of values.',
        },
        '400': {
          content: { '*/*': { schema: resolver(v.string()) } },
          description: 'Invalid request (key).',
        },
        '500': {
          content: { '*/*': { schema: resolver(v.string()) } },
          description: 'Internal server error.',
        },
      },
    }),
    validator(
      'param',
      v.object({
        key: v.picklist([
          'idType',
          'exchCode',
          'micCode',
          'currency',
          'marketSecDes',
          'securityType',
          'securityType2',
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
