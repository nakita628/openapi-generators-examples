import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  ErrorConflictSchema,
  ErrorForbiddenSchema,
  ErrorInvalidCredentialsSchema,
  GetOrgStackRegions200ResponseSchema,
} from '../components'

export const orgStackRegionsHandler = new Hono().get(
  '/org-stack-regions',
  describeRoute({
    operationId: 'getOrgStackRegions',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GetOrgStackRegions200ResponseSchema)),
          },
        },
        description: 'OK',
      },
      '401': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ErrorInvalidCredentialsSchema)),
          },
        },
        description: 'Login Required or invalid credentials',
      },
      '403': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorForbiddenSchema)) },
        },
        description: 'Forbidden',
      },
      '409': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorConflictSchema)) },
        },
        description: 'Invalid arguments: wrong or missing parameters',
      },
    },
    tags: ['org-stack-regions'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        orgId: Schema.optionalKey(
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
        regionSlugOrId: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
