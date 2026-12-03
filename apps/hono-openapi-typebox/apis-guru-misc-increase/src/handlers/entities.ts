import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateASupplementalDocumentForAnEntityParametersSchema,
  CreateAnEntityParametersSchema,
  EntitySchema,
  EntityListSchema,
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

export const entitiesHandler = new Hono()
  .get(
    '/entities',
    describeRoute({
      operationId: 'list_entities',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EntityListSchema)) },
          },
          description: 'Entity List',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'List Entities',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(
            Type.String({ description: 'Return the page of entries after this one.' }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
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
    '/entities',
    describeRoute({
      operationId: 'create_an_entity',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EntitySchema)) } },
          description: 'Entity',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'Create an Entity',
    }),
    validator('json', toStandardSchemaV1(CreateAnEntityParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entities/:entity_id',
    describeRoute({
      operationId: 'retrieve_an_entity',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EntitySchema)) } },
          description: 'Entity',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'Retrieve an Entity',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          entity_id: Type.String({ description: 'The identifier of the Entity to retrieve.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/entities/:entity_id/supplemental_documents',
    describeRoute({
      operationId: 'create_a_supplemental_document_for_an_entity',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EntitySchema)) } },
          description: 'Entity',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'Create a supplemental document for an Entity',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          entity_id: Type.String({ description: 'The identifier of the Entity to retrieve.' }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreateASupplementalDocumentForAnEntityParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
