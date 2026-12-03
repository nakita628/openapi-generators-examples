import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  SendFaxRequestSchema,
  GenericErrorResponseResponse,
  GetFaxResponseResponse,
  ListFaxesResponseResponse,
  NotFoundResponseResponse,
  RefreshFaxResponseResponse,
  SendFaxResponseResponse,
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

export const faxesHandler = new Hono()
  .get(
    '/faxes',
    describeRoute({
      description: '',
      operationId: 'ListFaxes',
      responses: { '200': ListFaxesResponseResponse, default: GenericErrorResponseResponse },
      summary: 'View a list of faxes',
      tags: ['Programmable Fax Commands'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'filter[created_at][gte]': Type.Optional(
            Type.String({ format: 'date-time', examples: ['2020-02-02T22:25:27.521992Z'] }),
          ),
          'filter[created_at][gt]': Type.Optional(
            Type.String({ format: 'date-time', examples: ['2020-02-02T22:25:27.521992Z'] }),
          ),
          'filter[created_at][lte]': Type.Optional(
            Type.String({ format: 'date-time', examples: ['2020-02-02T22:25:27.521992Z'] }),
          ),
          'filter[created_at][lt]': Type.Optional(
            Type.String({ format: 'date-time', examples: ['2020-02-02T22:25:27.521992Z'] }),
          ),
          'filter[direction][eq]': Type.Optional(Type.String({ examples: ['inbound'] })),
          'filter[from][eq]': Type.Optional(Type.String({ examples: ['+13127367276'] })),
          'page[size]': Type.Optional(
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
          'page[number]': Type.Optional(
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
    '/faxes',
    describeRoute({
      description: '',
      operationId: 'SendFax',
      responses: { '202': SendFaxResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Send a fax',
      tags: ['Programmable Fax Commands'],
    }),
    validator('json', toStandardSchemaV1(SendFaxRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          connection_id: Type.String({
            description: 'The connection ID to send the fax with.',
            examples: ['234423'],
          }),
          contents: Type.String({
            description: 'The file you want to upload. The maximum allowed size is 20 MB.',
          }),
          from: Type.String({
            description: 'The phone number, in E.164 format, the fax will be sent from.',
            examples: ['+13125790015'],
          }),
          quality: Type.Optional(
            Type.String({
              description: 'The quality of the fax. Can be normal, high, very_high.',
              examples: ['high'],
              default: 'high',
            }),
          ),
          store_media: Type.Optional(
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
          to: Type.String({
            description: 'The phone number, in E.164 format, the fax will be sent to or SIP URI.',
            examples: ['+13127367276'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/faxes/:id',
    describeRoute({
      operationId: 'ViewFax',
      responses: { '200': GetFaxResponseResponse, default: GenericErrorResponseResponse },
      summary: 'View a fax',
      tags: ['Programmable Fax Commands'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/faxes/:id',
    describeRoute({
      operationId: 'DeleteFax',
      responses: {
        '204': { description: 'The resource was deleted successfully.' },
        default: GenericErrorResponseResponse,
      },
      summary: 'Delete a fax',
      tags: ['Programmable Fax Commands'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/faxes/:id/actions/refresh',
    describeRoute({
      description: "Refreshes the inbound fax's media_url when it has expired",
      operationId: 'RefreshFax',
      responses: {
        '200': RefreshFaxResponseResponse,
        '404': NotFoundResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Refresh a fax',
      tags: ['Programmable Fax Commands'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
