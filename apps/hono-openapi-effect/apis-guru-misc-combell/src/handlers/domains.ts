import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  DomainSchema,
  DomainDetailSchema,
  EditDomainWillRenewRequestSchema,
  EditNameServersSchema,
  RegisterDomainSchema,
  TransferDomainSchema,
} from '../components'

export const domainsHandler = new Hono()
  .get(
    '/domains',
    describeRoute({
      operationId: 'GetDomains',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DomainSchema))),
            },
          },
          description: 'Success',
          headers: {
            'X-Paging-Skipped': {
              description: 'The number of results that have been skipped.',
              schema: { type: 'integer' },
            },
            'X-Paging-Take': {
              description:
                'The number of items in the current take. The number might differ from the requested take. It represents the actual number of items returned in the response.',
              schema: { type: 'integer' },
            },
            'X-Paging-TotalResults': {
              description: 'The total number of results regardless of paging.',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Overviews of domains',
      tags: ['Domains'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skip: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ description: 'The number of items to skip in the resultset.' }),
          ),
          take: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({
                description:
                  'The number of items to return in the resultset. The returned count can be equal or less than this number.',
              }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domains/registrations',
    describeRoute({
      description:
        "Registers an available domain.<br />Domain names with extension '.ca' are only available for registrants with country code 'CA'.",
      operationId: 'Register',
      responses: { '202': { description: 'Success' } },
      summary: 'Register a domain',
      tags: ['Domains'],
    }),
    validator('json', Schema.toStandardSchemaV1(RegisterDomainSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domains/transfers',
    describeRoute({
      description:
        "Transfers a domain with a transfer authorization code.<br />Domain names with extension '.ca' are only available for registrants with country code 'CA'.",
      operationId: 'Transfer',
      responses: { '202': { description: 'Success' } },
      summary: 'Transfer a domain',
      tags: ['Domains'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransferDomainSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/:domainName',
    describeRoute({
      operationId: 'GetDomain',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DomainDetailSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Details of a domain',
      tags: ['Domains'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ domainName: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ domain_name: Schema.String.annotate({ description: 'The domain name' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/domains/:domainName/nameservers',
    describeRoute({
      description: '',
      operationId: 'EditNameServers',
      responses: { '204': { description: 'Success' } },
      summary: 'Edit domain name servers',
      tags: ['Domains'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ domainName: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ domain_name: Schema.String.annotate({ description: 'The domain name' }) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EditNameServersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/domains/:domainName/renew',
    describeRoute({
      description:
        "Allowed if can_toggle_renew is true on the domain detail:<br /><ul><li>If there are no unpaid invoices for the domain name anymore.</li><li>If the renewal won't start within 1 month.</li></ul>\r\nAllowed if the requesting user has the finance role.",
      operationId: 'ConfigureDomain',
      responses: { '204': { description: 'Success' } },
      summary: 'Edit domain name renew state',
      tags: ['Domains'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ domainName: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ domain_name: Schema.String.annotate({ description: 'The domain name' }) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EditDomainWillRenewRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
