import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateFqdnRequestSchema,
  UpdateFqdnRequestSchema,
  FqdnResponseResponse,
  ListFqdnsResponseResponse,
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

export const fqdnsHandler = new Hono()
  .get(
    '/fqdns',
    describeRoute({
      description: 'Get all FQDNs belonging to the user that match the given filters.',
      operationId: 'listFqdns',
      responses: {
        '200': ListFqdnsResponseResponse,
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
      },
      summary: 'List FQDNs',
      tags: ['FQDNs'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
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
          'filter[connection_id]': Type.Optional(Type.String()),
          'filter[fqdn]': Type.Optional(Type.String({ examples: ['example.com'] })),
          'filter[port]': Type.Optional(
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
          'filter[dns_record_type]': Type.Optional(Type.String({ examples: ['a'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fqdns',
    describeRoute({
      description: 'Create a new FQDN object.',
      operationId: 'createFqdn',
      responses: {
        '201': FqdnResponseResponse,
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Create an FQDN',
      tags: ['FQDNs'],
    }),
    validator('json', toStandardSchemaV1(CreateFqdnRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fqdns/:id',
    describeRoute({
      description: 'Return the details regarding a specific FQDN.',
      operationId: 'retrieveFqdn',
      responses: {
        '200': FqdnResponseResponse,
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Retrieve an FQDN',
      tags: ['FQDNs'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ examples: ['1517907029795014409'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/fqdns/:id',
    describeRoute({
      description: 'Delete an FQDN.',
      operationId: 'deleteFqdn',
      responses: {
        '200': FqdnResponseResponse,
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Delete an FQDN',
      tags: ['FQDNs'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ examples: ['1517907029795014409'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/fqdns/:id',
    describeRoute({
      description: 'Update the details of a specific FQDN.',
      operationId: 'updateFqdn',
      responses: {
        '200': FqdnResponseResponse,
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Update an FQDN',
      tags: ['FQDNs'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ examples: ['1517907029795014409'] }) })),
    ),
    validator('json', toStandardSchemaV1(UpdateFqdnRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
