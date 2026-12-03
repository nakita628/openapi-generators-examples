import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidParameterExceptionSchema,
  DependencyExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ListContactsResponseSchema,
  ContactStatusSchema,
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

export const contactsHandler = new Hono().post(
  '/contacts',
  describeRoute({
    operationId: 'ListContacts',
    description:
      '<p>Returns a list of contacts.</p> <p>If <code>statusList</code> contains AVAILABLE, the request must include <code>groundStation</code>, <code>missionprofileArn</code>, and <code>satelliteArn</code>. </p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ListContactsResponseSchema)) },
        },
      },
      '480': {
        description: 'InvalidParameterException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidParameterExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'DependencyException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(DependencyExceptionSchema)) },
        },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        maxResults: Type.Optional(Type.String()),
        nextToken: Type.Optional(Type.String()),
      }),
    ),
  ),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
  ),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        endTime: Type.String({ format: 'date-time', description: 'End time of a contact in UTC.' }),
        groundStation: Type.Optional(
          Type.String({
            pattern: '^[ a-zA-Z0-9-._:=]{4,256}$',
            minLength: 4,
            maxLength: 500,
            description: 'Name of a ground station.',
          }),
        ),
        maxResults: Type.Optional(
          Type.Integer({
            minimum: 0,
            maximum: 100,
            description: 'Maximum number of contacts returned.',
          }),
        ),
        missionProfileArn: Type.Optional(Type.String({ description: 'ARN of a mission profile.' })),
        nextToken: Type.Optional(
          Type.String({
            pattern: '^[A-Za-z0-9-/+_.=]+$',
            minLength: 3,
            maxLength: 1000,
            description:
              'Next token returned in the request of a previous <code>ListContacts</code> call. Used to get the next page of results.',
          }),
        ),
        satelliteArn: Type.Optional(Type.String({ description: 'ARN of a satellite.' })),
        startTime: Type.String({
          format: 'date-time',
          description: 'Start time of a contact in UTC.',
        }),
        statusList: Type.Array(ContactStatusSchema, {
          minItems: 0,
          maxItems: 500,
          description: 'Status of a contact reservation.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
