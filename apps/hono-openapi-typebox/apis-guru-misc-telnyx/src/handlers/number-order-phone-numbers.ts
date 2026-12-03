import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  UpdateNumberOrderPhoneNumberRequestSchema,
  GenericErrorResponseResponse,
  ListNumberOrderPhoneNumbersResponseResponse,
  NumberOrderPhoneNumberResponseResponse,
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

export const numberOrderPhoneNumbersHandler = new Hono()
  .get(
    '/number_order_phone_numbers',
    describeRoute({
      description: 'Get a list of phone numbers associated to orders.',
      operationId: 'retrieveNumberOrderPhoneNumbers',
      responses: {
        '200': ListNumberOrderPhoneNumbersResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Retrieve a list of phone numbers associated to orders',
      tags: ['Number Orders'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/number_order_phone_numbers/:number_order_phone_number_id',
    describeRoute({
      description: 'Get an existing number order phone number.',
      operationId: 'retrieveNumberOrderPhoneNumber',
      responses: {
        '200': NumberOrderPhoneNumberResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Retrieve a number order phone number.',
      tags: ['Number Orders'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ number_order_phone_number_id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/number_order_phone_numbers/:number_order_phone_number_id',
    describeRoute({
      description: 'Updates a number order phone number.',
      operationId: 'updateNumberOrderPhoneNumber',
      responses: {
        '200': NumberOrderPhoneNumberResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Update a number order phone number.',
      tags: ['Number Orders'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ number_order_phone_number_id: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(UpdateNumberOrderPhoneNumberRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
