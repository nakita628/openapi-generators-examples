import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ScriptsSchema,
  ScriptSchema,
  ScriptJsonSchema,
  ScriptCborSchema,
  ScriptRedeemersSchema,
  ScriptUtxosSchema,
  ScriptDatumSchema,
  ScriptDatumCborSchema,
  _400Response,
  _403Response,
  _404Response,
  _418Response,
  _429Response,
  _500Response,
} from '../components'

export const scriptsHandler = new Hono()
  .get(
    '/scripts',
    describeRoute({
      tags: ['Cardano » Scripts'],
      summary: 'Scripts',
      description: 'List of scripts.',
      responses: {
        '200': {
          description: 'Return list of scripts',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ScriptsSchema)) },
          },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '418': _418Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(21474836),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('asc')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scripts/:script_hash',
    describeRoute({
      tags: ['Cardano » Scripts'],
      summary: 'Specific script',
      description: 'Information about a specific script',
      responses: {
        '200': {
          description: 'Return the information about a specific script',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ScriptSchema)) },
          },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '418': _418Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ script_hash: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scripts/:script_hash/json',
    describeRoute({
      tags: ['Cardano » Scripts'],
      summary: 'Script JSON',
      description: 'JSON representation of a `timelock` script',
      responses: {
        '200': {
          description: 'Return the JSON representation of a `timelock` script',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ScriptJsonSchema)) },
          },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '418': _418Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ script_hash: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scripts/:script_hash/cbor',
    describeRoute({
      tags: ['Cardano » Scripts'],
      summary: 'Script CBOR',
      description: 'CBOR representation of a `plutus` script',
      responses: {
        '200': {
          description: 'Return the CBOR representation of a `plutus` script',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ScriptCborSchema)) },
          },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '418': _418Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ script_hash: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scripts/:script_hash/redeemers',
    describeRoute({
      tags: ['Cardano » Scripts'],
      summary: 'Redeemers of a specific script',
      description: 'List of redeemers of a specific script',
      responses: {
        '200': {
          description: 'Return the information about redeemers of a specific script',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ScriptRedeemersSchema)),
            },
          },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '418': _418Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ script_hash: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(21474836),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('asc')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scripts/:script_hash/utxos',
    describeRoute({
      tags: ['Cardano » Scripts'],
      summary: 'UTXOs holding the script as a reference script',
      description:
        'List of UTXOs that hold the given script as a reference script (CIP-33).\nThese outputs can be used as reference inputs (CIP-31) in a transaction to\nexecute the script without including its full bytes. A single script may be\nheld by multiple UTXOs, potentially at different addresses.\n',
      responses: {
        '200': {
          description: 'Return the UTXOs holding the script as a reference script',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ScriptUtxosSchema)) },
          },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '418': _418Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ script_hash: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(21474836),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('asc')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scripts/datum/:datum_hash',
    describeRoute({
      tags: ['Cardano » Scripts'],
      summary: 'Datum value',
      description: 'Query JSON value of a datum by its hash',
      responses: {
        '200': {
          description: 'Return the datum value',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ScriptDatumSchema)) },
          },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '418': _418Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ datum_hash: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scripts/datum/:datum_hash/cbor',
    describeRoute({
      tags: ['Cardano » Scripts'],
      summary: 'Datum CBOR value',
      description: 'Query CBOR serialised datum by its hash',
      responses: {
        '200': {
          description: 'Return the CBOR serialised datum value',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ScriptDatumCborSchema)),
            },
          },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '418': _418Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ datum_hash: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
