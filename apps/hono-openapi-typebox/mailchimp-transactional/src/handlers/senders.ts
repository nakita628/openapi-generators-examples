import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  SendersAddDomainRequestSchema,
  SendersCheckDomainRequestSchema,
  SendersDeleteDomainRequestSchema,
  SendersDomainsRequestSchema,
  SendersDomainsResponseSchema,
  SendersInfoRequestSchema,
  SendersInfoResponseSchema,
  SendersListRequestSchema,
  SendersListResponseSchema,
  SendersSenderDomainSchema,
  SendersTimeSeriesRequestSchema,
  SendersTimeSeriesResponseSchema,
  SendersVerifyDomainRequestSchema,
  SendersVerifyDomainResponseSchema,
  UnauthorizedResponse,
  SenderCannotDeleteVerifiedResponse,
  SenderDomainNotFoundResponse,
  SenderNotFoundResponse,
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

export const sendersHandler = new Hono()
  .post(
    '/senders/list',
    describeRoute({
      tags: ['Senders'],
      summary: 'List senders used by this account',
      description: 'Return the senders that have tried to use this account.',
      operationId: 'senders/list',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SendersListResponseSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(SendersListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/senders/domains',
    describeRoute({
      tags: ['Senders'],
      summary: 'List sender domains',
      description: 'Returns the sender domains that have been added to this account.',
      operationId: 'senders/domains',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SendersDomainsResponseSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(SendersDomainsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/senders/add-domain',
    describeRoute({
      tags: ['Senders'],
      summary: 'Add a sender domain',
      description:
        'Adds a sender domain to your account. Sender domains are added automatically as you send, but you can add them ahead of time.',
      operationId: 'senders/add-domain',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SendersSenderDomainSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(SendersAddDomainRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/senders/check-domain',
    describeRoute({
      tags: ['Senders'],
      summary: 'Check domain SPF and DKIM',
      description:
        "Checks the SPF and DKIM settings for a domain. If it isn't already added to your account, it will be added automatically.",
      operationId: 'senders/check-domain',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SendersSenderDomainSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(SendersCheckDomainRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/senders/verify-domain',
    describeRoute({
      tags: ['Senders'],
      summary: 'Verify a sender domain by email',
      description: 'Sends a verification email in order to verify ownership of a domain.',
      operationId: 'senders/verify-domain',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SendersVerifyDomainResponseSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(SendersVerifyDomainRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/senders/info',
    describeRoute({
      tags: ['Senders'],
      summary: 'Get detailed information for a sender',
      description:
        'Return more detailed information about a single sender, including aggregates of recent stats.',
      operationId: 'senders/info',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SendersInfoResponseSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '404': SenderNotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(SendersInfoRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/senders/time-series',
    describeRoute({
      tags: ['Senders'],
      summary: 'Get hourly stats for a sender',
      description: 'Return the recent history (hourly stats for the last 30 days) for a sender.',
      operationId: 'senders/time-series',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SendersTimeSeriesResponseSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': SenderNotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(SendersTimeSeriesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/senders/delete-domain',
    describeRoute({
      tags: ['Senders'],
      summary: 'Delete a sender domain',
      description:
        'Deletes an unverified sender domain from your account. Verified domains cannot be deleted via API and require login confirmation.',
      operationId: 'senders/delete-domain',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SendersSenderDomainSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '403': SenderCannotDeleteVerifiedResponse,
        '404': SenderDomainNotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(SendersDeleteDomainRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
