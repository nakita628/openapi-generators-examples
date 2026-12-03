import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PhoneNumberBlocksJobSchema,
  PhoneNumberBlocksJobDeletePhoneNumberBlockRequestSchema,
  GenericErrorResponseResponse,
  ListPhoneNumberBlocksJobsResponseResponse,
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

export const phoneNumberBlocksHandler = new Hono()
  .get(
    '/phone_number_blocks/jobs',
    describeRoute({
      operationId: 'listPhoneNumberBlocksJobs',
      responses: {
        '200': ListPhoneNumberBlocksJobsResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Lists the phone number blocks jobs',
      tags: ['Number Blocks Background Jobs'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'filter[type]': Type.Optional(
            Type.Literal('delete_phone_number_block', {
              description: 'Identifies the type of the background job.',
              examples: ['delete_phone_number_block'],
            }),
          ),
          'filter[status]': Type.Optional(
            Type.Union(
              [
                Type.Literal('pending'),
                Type.Literal('in_progress'),
                Type.Literal('completed'),
                Type.Literal('failed'),
              ],
              {
                description: 'Identifies the status of the background job.',
                examples: ['in_progress'],
              },
            ),
          ),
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
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.Literal('created_at', { examples: ['created_at'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone_number_blocks/jobs/delete_phone_number_block',
    describeRoute({
      description:
        'Creates a new background job to delete all the phone numbers associated with the given block. We will only consider the phone number block as deleted after all phone numbers associated with it are removed, so multiple executions of this job may be necessary in case some of the phone numbers present errors during the deletion process.',
      operationId: 'createPhoneNumberBlocksJobDeletePhoneNumberBlock',
      responses: {
        '202': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ data: Type.Optional(PhoneNumberBlocksJobSchema) }),
                ),
              ),
            },
          },
          description: 'Phone number blocks job delete phone numbers requested.',
        },
        default: GenericErrorResponseResponse,
      },
      summary: 'Deletes all numbers associated with a phone number block',
      tags: ['Number Blocks Background Jobs'],
    }),
    validator('json', toStandardSchemaV1(PhoneNumberBlocksJobDeletePhoneNumberBlockRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone_number_blocks/jobs/:id',
    describeRoute({
      operationId: 'retrievePhoneNumberBlocksJob',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ data: Type.Optional(PhoneNumberBlocksJobSchema) }),
                ),
              ),
            },
          },
          description: 'Phone number blocks job details.',
        },
        default: GenericErrorResponseResponse,
      },
      summary: 'Retrieves a phone number blocks job',
      tags: ['Number Blocks Background Jobs'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
