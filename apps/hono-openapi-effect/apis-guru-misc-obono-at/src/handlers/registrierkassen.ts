import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AbschlussbelegdatenSchema,
  BelegSchema,
  BelegdatenSchema,
  BelegeSchema,
  MonatsbelegSchema,
  RegistrierkasseSchema,
} from '../components'

export const registrierkassenHandler = new Hono()
  .get(
    '/registrierkassen/:registrierkasseUuid',
    describeRoute({
      description: 'Returns information about a particular `Registrierkasse`.',
      operationId: 'getRegistrierkasse',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RegistrierkasseSchema)),
            },
          },
          description: 'Information about a particular `Registrierkasse`.',
        },
        '404': { description: 'This particular `Registrierkasse` does not exist.' },
      },
      tags: ['registrierkasse'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ registrierkasseUuid: Schema.String })),
    ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ registrierkasseUuid: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(AbschlussbelegdatenSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrierkassen/:registrierkasseUuid/belege',
    describeRoute({
      description: 'Retrieves the `Beleg` collection from the "Datenerfassungsprotokoll".',
      operationId: 'getBelege',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BelegeSchema)) },
          },
          description: 'The `Beleg` collection from the "Datenerfassungsprotokoll".',
        },
      },
      tags: ['beleg'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ registrierkasseUuid: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['export', 'beleg', 'uuidlist']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('export')),
          ),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('asc')),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          before: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(Schema.String),
          gte: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          lte: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BelegSchema)) },
          },
          description: 'The requested `Beleg` resource.',
        },
        '404': { description: 'The requested `Beleg` resource does not exist.' },
      },
      tags: ['beleg'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ registrierkasseUuid: Schema.String, belegUuid: Schema.String }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ registrierkasseUuid: Schema.String, belegUuid: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(BelegdatenSchema)),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ registrierkasseUuid: Schema.String })),
    ),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(MonatsbelegSchema))),
            },
          },
          description: 'Information about `Monatsbelege`.',
        },
      },
      tags: ['monatsbelege'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ registrierkasseUuid: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          year: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          month: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
