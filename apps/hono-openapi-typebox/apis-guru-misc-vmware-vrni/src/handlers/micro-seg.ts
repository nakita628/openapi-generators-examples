import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ApiErrorSchema,
  RecommendedRulesSchema,
  RecommendedRulesRequestSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
            'application/json': { schema: resolver(toStandardSchemaV1(RecommendedRulesSchema)) },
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) } },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Get logical recommended rules',
      tags: ['Microsegmentation'],
    }),
    validator('json', toStandardSchemaV1(RecommendedRulesRequestSchema)),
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
            'application/octet-stream': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/octet-stream': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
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
    validator('json', toStandardSchemaV1(RecommendedRulesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
