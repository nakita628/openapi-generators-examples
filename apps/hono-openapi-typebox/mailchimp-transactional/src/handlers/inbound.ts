import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InboundAddDomainRequestSchema,
  InboundAddRouteRequestSchema,
  InboundCheckDomainRequestSchema,
  InboundDeleteDomainRequestSchema,
  InboundDeleteRouteRequestSchema,
  InboundDomainsRequestSchema,
  InboundDomainsResponseSchema,
  InboundDomainSchema,
  InboundRouteSchema,
  InboundRoutesRequestSchema,
  InboundRoutesResponseSchema,
  InboundSendRawRequestSchema,
  InboundSendRawResponseSchema,
  InboundUpdateRouteRequestSchema,
  InboundDomainNotFoundResponse,
  InboundRouteNotFoundResponse,
  UnauthorizedResponse,
  ServerErrorResponse,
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

export const inboundHandler = new Hono()
  .post(
    '/inbound/domains',
    describeRoute({
      tags: ['Inbound'],
      summary: 'List inbound domains',
      description: 'List the domains that have been configured for inbound delivery.',
      operationId: 'inbound/domains',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InboundDomainsResponseSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(InboundDomainsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inbound/add-domain',
    describeRoute({
      tags: ['Inbound'],
      summary: 'Add inbound domain',
      description: 'Add an inbound domain to your account.',
      operationId: 'inbound/add-domain',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InboundDomainSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(InboundAddDomainRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inbound/check-domain',
    describeRoute({
      tags: ['Inbound'],
      summary: 'Check domain settings',
      description:
        'Check the MX settings for an inbound domain. The domain must have already been added with the add-domain call.',
      operationId: 'inbound/check-domain',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InboundDomainSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '404': InboundDomainNotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(InboundCheckDomainRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inbound/delete-domain',
    describeRoute({
      tags: ['Inbound'],
      summary: 'Delete inbound domain',
      description:
        'Delete an inbound domain from the account. All mail will stop routing for this domain immediately.',
      operationId: 'inbound/delete-domain',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InboundDomainSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '404': InboundDomainNotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(InboundDeleteDomainRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inbound/routes',
    describeRoute({
      tags: ['Inbound'],
      summary: 'List mailbox routes',
      description: 'List the mailbox routes defined for an inbound domain.',
      operationId: 'inbound/routes',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InboundRoutesResponseSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': InboundDomainNotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(InboundRoutesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inbound/add-route',
    describeRoute({
      tags: ['Inbound'],
      summary: 'Add mailbox route',
      description: 'Add a new mailbox route to an inbound domain.',
      operationId: 'inbound/add-route',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InboundRouteSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '404': InboundDomainNotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(InboundAddRouteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inbound/update-route',
    describeRoute({
      tags: ['Inbound'],
      summary: 'Update mailbox route',
      description:
        'Update the pattern or webhook of an existing inbound mailbox route. If null is provided for any fields, the values will remain unchanged.',
      operationId: 'inbound/update-route',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InboundRouteSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '404': InboundRouteNotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(InboundUpdateRouteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inbound/delete-route',
    describeRoute({
      tags: ['Inbound'],
      summary: 'Delete mailbox route',
      description: 'Delete an existing inbound mailbox route.',
      operationId: 'inbound/delete-route',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InboundRouteSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '404': InboundRouteNotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(InboundDeleteRouteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inbound/send-raw',
    describeRoute({
      tags: ['Inbound'],
      summary: 'Send mime document',
      description:
        'Take a raw MIME document destined for a domain with inbound domains set up, and send it to the inbound hook exactly as if it had been sent over SMTP.',
      operationId: 'inbound/send-raw',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InboundSendRawResponseSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': InboundDomainNotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(InboundSendRawRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
