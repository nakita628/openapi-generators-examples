import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AbschlussbelegdatenSchema,
  BelegSchema,
  BelegdatenSchema,
  BelegeSchema,
  MonatsbelegSchema,
  RegistrierkasseSchema,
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

export const registrierkassenHandler = new Hono()
  .get(
    '/registrierkassen/:registrierkasseUuid',
    describeRoute({
      description: 'Returns information about a particular `Registrierkasse`.',
      operationId: 'getRegistrierkasse',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RegistrierkasseSchema)) },
          },
          description: 'Information about a particular `Registrierkasse`.',
        },
        '404': { description: 'This particular `Registrierkasse` does not exist.' },
      },
      tags: ['registrierkasse'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ registrierkasseUuid: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/registrierkassen/:registrierkasseUuid/abschluss',
    describeRoute({
      description: 'Generates an `Abschlussbeleg`.',
      operationId: 'createAbschluss',
      responses: {
        '201': {
          description:
            'The `Abschlussbeleg` has been created, signed and added to the "Datenerfassungsprotokoll".',
          headers: {
            Location: {
              description: 'The URL (`_href`) of the newly created `Beleg` resource.',
              schema: { format: 'url', type: 'string' },
            },
          },
        },
      },
      tags: ['beleg'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ registrierkasseUuid: Type.String() }))),
    validator('json', toStandardSchemaV1(AbschlussbelegdatenSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrierkassen/:registrierkasseUuid/belege',
    describeRoute({
      description: 'Retrieves the `Beleg` collection from the "Datenerfassungsprotokoll".',
      operationId: 'getBelege',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(BelegeSchema)) } },
          description: 'The `Beleg` collection from the "Datenerfassungsprotokoll".',
        },
      },
      tags: ['beleg'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ registrierkasseUuid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('export'), Type.Literal('beleg'), Type.Literal('uuidlist')], {
              default: 'export',
            }),
          ),
          order: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'asc' }),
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
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          before: Type.Optional(Type.String()),
          after: Type.Optional(Type.String()),
          gte: Type.Optional(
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
          lte: Type.Optional(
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
    '/registrierkassen/:registrierkasseUuid/belege/:belegUuid',
    describeRoute({
      description: 'Retrieves a particular `Beleg` from the "Datenerfassungsprotokoll".',
      operationId: 'getBeleg',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(BelegSchema)) } },
          description: 'The requested `Beleg` resource.',
        },
        '404': { description: 'The requested `Beleg` resource does not exist.' },
      },
      tags: ['beleg'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ registrierkasseUuid: Type.String(), belegUuid: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/registrierkassen/:registrierkasseUuid/belege/:belegUuid',
    describeRoute({
      description: 'Signs a receipt and stores it in the "Datenerfassungsprotokoll".',
      operationId: 'addBeleg',
      responses: {
        '201': {
          description: 'The `Beleg` has been signed and added to the "Datenerfassungsprotokoll".',
          headers: {
            Location: {
              description: 'The URL (`_href`) of the newly created `Beleg` resource.',
              schema: { format: 'url', type: 'string' },
            },
          },
        },
        '400': {
          description:
            'The provided request payload is invalid i.e. not conform the the JSON schema.',
        },
        '403': {
          description:
            'Access token is either missing or invalid. Be sure to include the Authorization HTTP header.',
        },
        '409': { description: 'A `Beleg` with this particular `belegUuid` already exists.' },
        '415': { description: 'The provided request payload is not JSON encoded.' },
        '429': { description: 'Request limit exceeded.' },
        '500': {
          description:
            'The receipt could not be signed either because the HSM delivered invalid data or the request signing request timed out (currently after 10 seconds).',
        },
      },
      tags: ['beleg'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ registrierkasseUuid: Type.String(), belegUuid: Type.String() }),
      ),
    ),
    validator('json', toStandardSchemaV1(BelegdatenSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrierkassen/:registrierkasseUuid/dep',
    describeRoute({
      description: 'Generates a DEP file.',
      operationId: 'getDEP',
      responses: { '200': { description: 'The DEP file.' } },
      tags: ['registrierkasse'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ registrierkasseUuid: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrierkassen/:registrierkasseUuid/monatsbelege',
    describeRoute({
      description: 'Returns a list of `Monatsbelege`.',
      operationId: 'getMonatsbelege',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(MonatsbelegSchema))),
            },
          },
          description: 'Information about `Monatsbelege`.',
        },
      },
      tags: ['monatsbelege'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ registrierkasseUuid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          year: Type.Optional(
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
          month: Type.Optional(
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
