import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { CustomVisionErrorSchema, DomainSchema } from '../components'

export const domainsHandler = new Hono()
  .get(
    '/domains',
    describeRoute({
      operationId: 'GetDomains',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Successful GetDomains request': {
                  $ref: '#/components/examples/Successful_GetDomains_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DomainSchema))),
            },
            'application/xml': {
              examples: {
                'Successful GetDomains request': {
                  $ref: '#/components/examples/Successful_GetDomains_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DomainSchema))),
            },
            'text/xml': {
              examples: {
                'Successful GetDomains request': {
                  $ref: '#/components/examples/Successful_GetDomains_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DomainSchema))),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Get a list of the available domains.',
      tags: ['DomainsApi'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/:domainId',
    describeRoute({
      operationId: 'GetDomain',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Successful GetDomain request': {
                  $ref: '#/components/examples/Successful_GetDomain_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(DomainSchema)),
            },
            'application/xml': {
              examples: {
                'Successful GetDomain request': {
                  $ref: '#/components/examples/Successful_GetDomain_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(DomainSchema)),
            },
            'text/xml': {
              examples: {
                'Successful GetDomain request': {
                  $ref: '#/components/examples/Successful_GetDomain_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(DomainSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Get information about a specific domain.',
      tags: ['DomainsApi'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ domainId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
