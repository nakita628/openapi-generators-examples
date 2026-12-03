import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              schema: resolver(v.array(DomainSchema)),
            },
            'application/xml': {
              examples: {
                'Successful GetDomains request': {
                  $ref: '#/components/examples/Successful_GetDomains_request',
                },
              },
              schema: resolver(v.array(DomainSchema)),
            },
            'text/xml': {
              examples: {
                'Successful GetDomains request': {
                  $ref: '#/components/examples/Successful_GetDomains_request',
                },
              },
              schema: resolver(v.array(DomainSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(CustomVisionErrorSchema) },
            'application/xml': { schema: resolver(CustomVisionErrorSchema) },
            'text/xml': { schema: resolver(CustomVisionErrorSchema) },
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
              schema: resolver(DomainSchema),
            },
            'application/xml': {
              examples: {
                'Successful GetDomain request': {
                  $ref: '#/components/examples/Successful_GetDomain_request',
                },
              },
              schema: resolver(DomainSchema),
            },
            'text/xml': {
              examples: {
                'Successful GetDomain request': {
                  $ref: '#/components/examples/Successful_GetDomain_request',
                },
              },
              schema: resolver(DomainSchema),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(CustomVisionErrorSchema) },
            'application/xml': { schema: resolver(CustomVisionErrorSchema) },
            'text/xml': { schema: resolver(CustomVisionErrorSchema) },
          },
          description: 'Error response',
        },
      },
      summary: 'Get information about a specific domain.',
      tags: ['DomainsApi'],
    }),
    validator(
      'param',
      v.object({
        domainId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
