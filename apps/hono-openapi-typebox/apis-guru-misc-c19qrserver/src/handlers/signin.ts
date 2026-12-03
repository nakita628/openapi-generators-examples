import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  SigninSchema,
  SigninResponseSchema,
  UserRecordSchema,
  KeyFailureResponse,
  UnauthorizedResponse,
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

export const signinHandler = new Hono()
  .post(
    '/signin',
    describeRoute({
      description: 'Create a new signin record',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SigninResponseSchema)) },
          },
          description: 'Success',
        },
        '401': UnauthorizedResponse,
        '503': KeyFailureResponse,
      },
      tags: ['Attendees signins'],
    }),
    validator('json', toStandardSchemaV1(SigninSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/signin/:signinId',
    describeRoute({
      description: 'Retrieve the information associated with a signin record\n',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SigninSchema)) } },
          description: 'Success',
        },
        '401': UnauthorizedResponse,
      },
      summary: 'Retrieve the information associated with a signin record',
      tags: ['Attendees signins'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          signinId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/signin/:signinId',
    describeRoute({
      description: 'Update a signin record\n',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserRecordSchema)) },
          },
          description: 'Success',
        },
        '401': UnauthorizedResponse,
      },
      summary: 'Update a signin record',
      tags: ['Attendees signins'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          signinId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SigninSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/signin/:signinId',
    describeRoute({
      description: 'Delete a signin record      \n',
      responses: { '200': { description: 'Success' }, '401': UnauthorizedResponse },
      summary: 'Delete a signin record',
      tags: ['Attendees signins'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          signinId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
