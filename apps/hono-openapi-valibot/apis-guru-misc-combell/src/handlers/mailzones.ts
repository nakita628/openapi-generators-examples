import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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

export const mailzonesHandler = new Hono()
  .get(
    '/mailzones/:domainName',
    describeRoute({
      operationId: 'GetMailZone',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MailZoneSchema) } },
          description: 'Success',
        },
      },
      summary: 'Get the mail zone.',
      tags: ['Mail zones'],
    }),
    validator('param', v.object({ domainName: v.string() })),
    validator(
      'query',
      v.object({ domain_name: v.pipe(v.string(), v.description('Mail zone domain name.')) }),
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
          content: { 'application/json': { schema: resolver(BadRequestResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Create a new alias',
      tags: ['Mail zones'],
    }),
    validator('param', v.object({ domainName: v.string() })),
    validator(
      'query',
      v.object({ domain_name: v.pipe(v.string(), v.description('Mail zone domain name.')) }),
    ),
    validator('json', CreateAliasRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mailzones/:domainName/aliases/:emailAddress',
    describeRoute({
      operationId: 'ConfigureAlias',
      responses: {
        '202': { description: 'Success' },
        '400': {
          content: { 'application/json': { schema: resolver(BadRequestResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Configure a alias',
      tags: ['Mail zones'],
    }),
    validator('param', v.object({ domainName: v.string(), emailAddress: v.string() })),
    validator(
      'query',
      v.object({
        domain_name: v.pipe(v.string(), v.description('Mail zone domain name.')),
        email_address: v.pipe(v.string(), v.description('Alias e-mail address.')),
      }),
    ),
    validator('json', UpdateAliasRequestSchema),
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
    validator('param', v.object({ domainName: v.string(), emailAddress: v.string() })),
    validator(
      'query',
      v.object({
        domain_name: v.pipe(v.string(), v.description('Mail zone domain name.')),
        email_address: v.pipe(v.string(), v.description('Alias e-mail address.')),
      }),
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
    validator('param', v.object({ domainName: v.string() })),
    validator(
      'query',
      v.object({ domain_name: v.pipe(v.string(), v.description('Mail zone domain name.')) }),
    ),
    validator('json', UpdateAntiSpamRequestSchema),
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
    validator('param', v.object({ domainName: v.string() })),
    validator(
      'query',
      v.object({ domain_name: v.pipe(v.string(), v.description('Mail zone domain name.')) }),
    ),
    validator('json', CreateCatchAllRequestSchema),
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
    validator('param', v.object({ domainName: v.string(), emailAddress: v.string() })),
    validator(
      'query',
      v.object({
        domain_name: v.pipe(v.string(), v.description('Mail zone domain name.')),
        email_address: v.pipe(
          v.string(),
          v.description(
            'E-mail address to which all e-mails are sent to inexistent mailboxes or aliases.',
          ),
        ),
      }),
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
          content: { 'application/json': { schema: resolver(BadRequestResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Create an extra smtp domain',
      tags: ['Mail zones'],
    }),
    validator('param', v.object({ domainName: v.string() })),
    validator(
      'query',
      v.object({ domain_name: v.pipe(v.string(), v.description('Mail zone domain name.')) }),
    ),
    validator('json', CreateSmtpDomainRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mailzones/:domainName/smtpdomains/:hostname',
    describeRoute({
      operationId: 'ConfigureSmtpDomain',
      responses: {
        '202': { description: 'Success' },
        '400': {
          content: { 'application/json': { schema: resolver(BadRequestResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Configure an extra smtp domain',
      tags: ['Mail zones'],
    }),
    validator(
      'param',
      v.object({
        hostname: v.pipe(v.string(), v.description('Smtp domain name.')),
        domainName: v.string(),
      }),
    ),
    validator(
      'query',
      v.object({ domain_name: v.pipe(v.string(), v.description('Mail zone domain name.')) }),
    ),
    validator('json', UpdateSmtpDomainRequestSchema),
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
      v.object({
        hostname: v.pipe(v.string(), v.description('Smtp domain name.')),
        domainName: v.string(),
      }),
    ),
    validator(
      'query',
      v.object({ domain_name: v.pipe(v.string(), v.description('Mail zone domain name.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
