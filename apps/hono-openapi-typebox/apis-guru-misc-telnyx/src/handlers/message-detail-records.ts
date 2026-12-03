import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DirectionSchema,
  MdrGetDetailResponseSchema,
  MdrMessageBodyResponseSchema,
  MessageStatusSchema,
  MessageTypeSchema,
  ProductSchema,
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

export const messageDetailRecordsHandler = new Hono()
  .get(
    '/message_detail_records',
    describeRoute({
      description: 'Fetch all Mdr records ',
      operationId: 'getPaginatedMdrs',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MdrGetDetailResponseSchema)),
            },
          },
          description: 'Successful',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Fetch messaging detail records.',
      tags: ['MDR Search (Beta)'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start_date: Type.String({ format: 'date-time', examples: ['2020-07-01T00:00:00-06:00'] }),
          end_date: Type.String({ format: 'date-time', examples: ['2020-07-01T00:00:00-06:00'] }),
          id: Type.Optional(
            Type.String({
              description: 'Message uuid',
              examples: ['e093fbe0-5bde-11eb-ae93-0242ac130002'],
            }),
          ),
          direction: Type.Optional(DirectionSchema),
          outbound_profile_id: Type.Optional(
            Type.String({
              description:
                'Configured profile id. New profiles can be created and configured on Telnyx portal',
              examples: ['30ef55db-c4a2-4c4a-9804-a68077973d07'],
            }),
          ),
          cld: Type.Optional(
            Type.String({ description: 'Destination number', examples: ['+15551237654'] }),
          ),
          cli: Type.Optional(
            Type.String({ description: 'Origination number', examples: ['+15551237654'] }),
          ),
          status: Type.Optional(MessageStatusSchema),
          message_type: Type.Optional(MessageTypeSchema),
          country_iso: Type.Optional(
            Type.String({ description: 'Destination number ISO country code', examples: ['US'] }),
          ),
          error: Type.Optional(
            Type.String({ description: 'Reported error code', examples: ['40001'] }),
          ),
          normalized_carrier: Type.Optional(
            Type.String({ description: 'Carrier', examples: ['Verizon'] }),
          ),
          tag: Type.Optional(Type.String({ description: 'Specified tag', examples: ['Tag1'] })),
          mcc: Type.Optional(
            Type.String({ description: 'Mobile country code', examples: ['204'] }),
          ),
          mnc: Type.Optional(Type.String({ description: 'Mobile network code', examples: ['01'] })),
          product: Type.Optional(ProductSchema),
          'page[number]': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'page[size]': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 50,
                () => 'must be <= 50',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(
            Type.Array(Type.String(), {
              description:
                "Field used to order the data. If no field is specified, default value is 'created_at'",
              examples: ['created_at'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/message_detail_records/:id/message_body',
    describeRoute({
      description: 'Fetch Mdr message body ',
      operationId: 'getMdrMessageBody',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MdrMessageBodyResponseSchema)),
            },
          },
          description: 'Successful',
        },
      },
      summary: 'Fetch message body by id.',
      tags: ['MDR Search (Beta)'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ id: Type.String({ examples: ['ee5d9b20-15db-4b86-a5d7-9c32bfa7b47e'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
