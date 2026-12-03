import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorSchema, PetsSchema } from '../components'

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

export const petsHandler = new Hono()
  .get(
    '/pets',
    describeRoute({
      operationId: 'listPets',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(PetsSchema)) } },
          description: 'An paged array of pets',
          headers: {
            'x-next': {
              description: 'A link to the next page of responses',
              schema: { type: 'string' },
            },
          },
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unexpected error',
        },
      },
      summary: 'List all pets',
      tags: ['pets'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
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
    '/pets',
    describeRoute({
      operationId: 'createPets',
      responses: {
        '201': { description: 'Null response' },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unexpected error',
        },
      },
      summary: 'Create a pet',
      tags: ['pets'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pets/:petId',
    describeRoute({
      operationId: 'showPetById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(PetsSchema)) } },
          description: 'Expected response to a valid request',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unexpected error',
        },
      },
      summary: 'Info for a specific pet',
      tags: ['pets'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ petId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
