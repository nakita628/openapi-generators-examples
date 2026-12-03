import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DomainSchema,
  DomainDetailSchema,
  EditDomainWillRenewRequestSchema,
  EditNameServersSchema,
  RegisterDomainSchema,
  TransferDomainSchema,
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

export const domainsHandler = new Hono()
  .get(
    '/domains',
    describeRoute({
      operationId: 'GetDomains',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(DomainSchema))) },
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
      toStandardSchemaV1(
        Type.Object({
          skip: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          take: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
    validator('json', toStandardSchemaV1(RegisterDomainSchema)),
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
    validator('json', toStandardSchemaV1(TransferDomainSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/:domainName',
    describeRoute({
      operationId: 'GetDomain',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DomainDetailSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Details of a domain',
      tags: ['Domains'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ domainName: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ domain_name: Type.String({ description: 'The domain name' }) }),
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
    validator('param', toStandardSchemaV1(Type.Object({ domainName: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ domain_name: Type.String({ description: 'The domain name' }) }),
      ),
    ),
    validator('json', toStandardSchemaV1(EditNameServersSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ domainName: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ domain_name: Type.String({ description: 'The domain name' }) }),
      ),
    ),
    validator('json', toStandardSchemaV1(EditDomainWillRenewRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
