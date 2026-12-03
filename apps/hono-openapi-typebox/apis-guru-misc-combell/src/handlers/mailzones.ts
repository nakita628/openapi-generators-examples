import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BadRequestResponseSchema,
  CreateAliasRequestSchema,
  CreateCatchAllRequestSchema,
  CreateSmtpDomainRequestSchema,
  MailZoneSchema,
  UpdateAliasRequestSchema,
  UpdateAntiSpamRequestSchema,
  UpdateSmtpDomainRequestSchema,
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

export const mailzonesHandler = new Hono()
  .get(
    '/mailzones/:domainName',
    describeRoute({
      operationId: 'GetMailZone',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(MailZoneSchema)) } },
          description: 'Success',
        },
      },
      summary: 'Get the mail zone.',
      tags: ['Mail zones'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ domainName: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ domain_name: Type.String({ description: 'Mail zone domain name.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mailzones/:domainName/aliases',
    describeRoute({
      operationId: 'CreateAlias',
      responses: {
        '201': {
          description: 'Success',
          headers: {
            Location: {
              description: 'The location of the created resource.',
              schema: { type: 'string' },
            },
          },
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestResponseSchema)) },
          },
          description: 'Bad Request',
        },
      },
      summary: 'Create a new alias',
      tags: ['Mail zones'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ domainName: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ domain_name: Type.String({ description: 'Mail zone domain name.' }) }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreateAliasRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mailzones/:domainName/aliases/:emailAddress',
    describeRoute({
      operationId: 'ConfigureAlias',
      responses: {
        '202': { description: 'Success' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestResponseSchema)) },
          },
          description: 'Bad Request',
        },
      },
      summary: 'Configure a alias',
      tags: ['Mail zones'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ domainName: Type.String(), emailAddress: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          domain_name: Type.String({ description: 'Mail zone domain name.' }),
          email_address: Type.String({ description: 'Alias e-mail address.' }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdateAliasRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mailzones/:domainName/aliases/:emailAddress',
    describeRoute({
      operationId: 'DeleteAlias',
      responses: { '204': { description: 'Success' }, '400': { description: 'Bad Request' } },
      summary: 'Delete a alias',
      tags: ['Mail zones'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ domainName: Type.String(), emailAddress: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          domain_name: Type.String({ description: 'Mail zone domain name.' }),
          email_address: Type.String({ description: 'Alias e-mail address.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mailzones/:domainName/antispam',
    describeRoute({
      operationId: 'ConfigureAntiSpam',
      responses: { '204': { description: 'Success' } },
      summary: 'Configure anti-spam for mail zone',
      tags: ['Mail zones'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ domainName: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ domain_name: Type.String({ description: 'Mail zone domain name.' }) }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdateAntiSpamRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mailzones/:domainName/catchall',
    describeRoute({
      operationId: 'CreateCatchAll',
      responses: {
        '201': {
          description: 'Success',
          headers: {
            Location: {
              description: 'The location of the created resource.',
              schema: { type: 'string' },
            },
          },
        },
      },
      summary: 'Create a catch-all on the mail zone',
      tags: ['Mail zones'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ domainName: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ domain_name: Type.String({ description: 'Mail zone domain name.' }) }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreateCatchAllRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mailzones/:domainName/catchall/:emailAddress',
    describeRoute({
      operationId: 'DeleteCatchAll',
      responses: { '204': { description: 'Success' } },
      summary: 'Delete a catch-all on the mail zone',
      tags: ['Mail zones'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ domainName: Type.String(), emailAddress: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          domain_name: Type.String({ description: 'Mail zone domain name.' }),
          email_address: Type.String({
            description:
              'E-mail address to which all e-mails are sent to inexistent mailboxes or aliases.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mailzones/:domainName/smtpdomains',
    describeRoute({
      operationId: 'CreateSmtpDomain',
      responses: {
        '201': {
          description: 'Success',
          headers: {
            Location: {
              description: 'The location of the created resource.',
              schema: { type: 'string' },
            },
          },
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestResponseSchema)) },
          },
          description: 'Bad Request',
        },
      },
      summary: 'Create an extra smtp domain',
      tags: ['Mail zones'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ domainName: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ domain_name: Type.String({ description: 'Mail zone domain name.' }) }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreateSmtpDomainRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mailzones/:domainName/smtpdomains/:hostname',
    describeRoute({
      operationId: 'ConfigureSmtpDomain',
      responses: {
        '202': { description: 'Success' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestResponseSchema)) },
          },
          description: 'Bad Request',
        },
      },
      summary: 'Configure an extra smtp domain',
      tags: ['Mail zones'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          hostname: Type.String({ description: 'Smtp domain name.' }),
          domainName: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ domain_name: Type.String({ description: 'Mail zone domain name.' }) }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdateSmtpDomainRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mailzones/:domainName/smtpdomains/:hostname',
    describeRoute({
      operationId: 'DeleteSmtpDomain',
      responses: { '204': { description: 'Success' }, '400': { description: 'Bad Request' } },
      summary: 'Delete an extra smtp domain',
      tags: ['Mail zones'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          hostname: Type.String({ description: 'Smtp domain name.' }),
          domainName: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ domain_name: Type.String({ description: 'Mail zone domain name.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
