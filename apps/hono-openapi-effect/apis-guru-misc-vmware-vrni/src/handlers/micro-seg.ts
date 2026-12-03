import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ApiErrorSchema,
  RecommendedRulesSchema,
  RecommendedRulesRequestSchema,
} from '../components'

export const microSegHandler = new Hono()
  .post(
    '/micro-seg/recommended-rules',
    describeRoute({
      description:
        'Get recommended firewall rules based on the flow data gathered by vRealize Network Insight.\nThis API provides service to retrieve recommended rules based on flow traffic that is observed between\ntwo groups OR for a single group based on all the inbound and outboud traffic for that group.\nIn case two groups are provided, both the groups should be of same type.\nCurrently supported groups are Application, Tier, NSXSecurityGroup, EC2SecurityGroup.',
      operationId: 'listRecommendedRules',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RecommendedRulesSchema)),
            },
            results: {
              examples: {
                response: {
                  value: [
                    {
                      action: 'ALLOW',
                      destinations: [{ entity_id: '10000:562:1780351215', entity_type: 'Tier' }],
                      port_ranges: [
                        { end: 53, start: 53 },
                        { end: 1025, start: 1025 },
                      ],
                      protocols: ['UDP'],
                      sources: [{ entity_id: '10000:562:1904698621', entity_type: 'Tier' }],
                    },
                  ],
                },
              },
            },
            time_range: {
              examples: {
                response: {
                  value: { end_time_epoch: 1509083319391, start_time_epoch: 1508996919391 },
                },
              },
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Get logical recommended rules',
      tags: ['Microsegmentation'],
    }),
    validator('json', Schema.toStandardSchemaV1(RecommendedRulesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/micro-seg/recommended-rules/nsx',
    describeRoute({
      description:
        'Export recommended firewall rules based on the flow data gathered by vRealize Network Insight in NSX-V compatible\nformat',
      operationId: 'exportNsxRecommendedRules',
      responses: {
        '200': {
          content: {
            'application/octet-stream': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/octet-stream': {
              schema: resolver(Schema.toStandardSchemaV1(ApiErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Export recommended rules for NSX-V',
      tags: ['Microsegmentation'],
    }),
    validator('json', Schema.toStandardSchemaV1(RecommendedRulesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
