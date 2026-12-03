import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AbuseTicketSchema,
  AbuseTicketCreateSchema,
  AbuseTicketIdSchema,
  AbuseTicketListSchema,
  ErrorSchema,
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

export const v1Handler = new Hono()
  .get(
    '/v1/abuse/tickets',
    describeRoute({
      operationId: 'getTickets',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(AbuseTicketListSchema)) } },
          description: 'Success',
        },
        '401': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Authenticated user is not allowed access',
        },
        '422': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'List all abuse tickets ids that match user provided filters',
      tags: ['v1'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          type: Type.Optional(
            Type.Union([
              Type.Literal('A_RECORD'),
              Type.Literal('CHILD_ABUSE'),
              Type.Literal('CONTENT'),
              Type.Literal('FRAUD_WIRE'),
              Type.Literal('IP_BLOCK'),
              Type.Literal('MALWARE'),
              Type.Literal('NETWORK_ABUSE'),
              Type.Literal('PHISHING'),
              Type.Literal('SPAM'),
            ]),
          ),
          closed: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          sourceDomainOrIp: Type.Optional(Type.String()),
          target: Type.Optional(Type.String()),
          createdStart: Type.Optional(Type.String()),
          createdEnd: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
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
    '/v1/abuse/tickets',
    describeRoute({
      operationId: 'createTicket',
      responses: {
        '200': { description: 'No response was specified' },
        '201': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(AbuseTicketIdSchema)) } },
          description: 'Success',
        },
        '401': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Authenticated user is not allowed access',
        },
        '422': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'Create a new abuse ticket',
      tags: ['v1'],
    }),
    validator('json', toStandardSchemaV1(AbuseTicketCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/abuse/tickets/:ticketId',
    describeRoute({
      operationId: 'getTicketInfo',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(AbuseTicketSchema)) } },
          description: 'Success',
        },
        '401': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Invalid ticket id provided',
        },
      },
      summary: 'Return the abuse ticket data for a given ticket id',
      tags: ['v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ticketId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
