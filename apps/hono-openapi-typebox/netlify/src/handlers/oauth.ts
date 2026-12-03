import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { TicketSchema, AccessTokenSchema, ErrorSchema, ErrorResponse } from '../components'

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

export const oauthHandler = new Hono()
  .post(
    '/oauth/tickets',
    describeRoute({
      operationId: 'createTicket',
      summary: 'Create an OAuth ticket',
      tags: ['ticket'],
      responses: {
        '201': {
          description: 'Created',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TicketSchema)) } },
        },
        '401': {
          description: 'OAuth application not found',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '422': {
          description: 'Validation error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('query', toStandardSchemaV1(Type.Object({ client_id: Type.String() }))),
    validator('json', toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/oauth/tickets/:ticket_id',
    describeRoute({
      operationId: 'showTicket',
      summary: 'Get an OAuth ticket',
      tags: ['ticket'],
      responses: {
        '200': {
          description: 'ok',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TicketSchema)) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ticket_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/tickets/:ticket_id/exchange',
    describeRoute({
      operationId: 'exchangeTicket',
      summary: 'Exchange an OAuth ticket for an access token',
      tags: ['accessToken'],
      responses: {
        '201': {
          description: 'ok',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AccessTokenSchema)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ticket_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
