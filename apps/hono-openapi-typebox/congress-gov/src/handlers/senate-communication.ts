import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { SenateCommunicationsSchema, SenateCommunicationTypeNumberSchema } from '../components'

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

export const senateCommunicationHandler = new Hono()
  .get(
    '/senate-communication',
    describeRoute({
      operationId: 'getSenateCommunications',
      tags: ['senate-communication'],
      summary: 'Returns a list of Senate communications.',
      description: 'Returns a list of Senate communications.',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SenateCommunicationsSchema)),
            },
            'application/xml': { schema: resolver(toStandardSchemaV1(SenateCommunicationsSchema)) },
          },
        },
        '400': { description: 'Invalid status value' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
          ),
          offset: Type.Optional(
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
  .get(
    '/senate-communication/:congress',
    describeRoute({
      operationId: 'getSenateCommunicationsByCongress',
      tags: ['senate-communication'],
      summary: 'Returns a list of Senate communications filtered by the specified congress.',
      description: 'Returns a list of Senate communications filtered by the specified congress.',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SenateCommunicationsSchema)),
            },
            'application/xml': { schema: resolver(toStandardSchemaV1(SenateCommunicationsSchema)) },
          },
        },
        '400': { description: 'Invalid status value' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          congress: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 119,
              () => 'must be <= 119',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
          ),
          offset: Type.Optional(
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
  .get(
    '/senate-communication/:congress/:communicationType',
    describeRoute({
      operationId: 'getSenateCommunicationsByCongressAndType',
      tags: ['senate-communication'],
      summary:
        'Returns a list of Senate communications filtered by the specified congress and communication type..',
      description:
        'Returns a list of Senate communications filtered by the specified congress and communication type.',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SenateCommunicationsSchema)),
            },
            'application/xml': { schema: resolver(toStandardSchemaV1(SenateCommunicationsSchema)) },
          },
        },
        '400': { description: 'Invalid status value' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          congress: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 119,
              () => 'must be <= 119',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          communicationType: Type.Union([
            Type.Literal('ec'),
            Type.Literal('pm'),
            Type.Literal('pom'),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
          ),
          offset: Type.Optional(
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
  .get(
    '/senate-communication/:congress/:communicationType/:communicationNumber',
    describeRoute({
      operationId: 'getSenateCommunicationByCongressTypeAndNumber',
      tags: ['senate-communication'],
      summary:
        'Returns a list of Senate communications filtered by the specified congress and communication type..',
      description:
        'Returns a list of Senate communications filtered by the specified congress and communication type.',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SenateCommunicationTypeNumberSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(SenateCommunicationTypeNumberSchema)),
            },
          },
        },
        '400': { description: 'Invalid status value' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          congress: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 119,
              () => 'must be <= 119',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          communicationType: Type.Union([
            Type.Literal('ec'),
            Type.Literal('pm'),
            Type.Literal('pom'),
          ]),
          communicationNumber: Codec(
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
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
