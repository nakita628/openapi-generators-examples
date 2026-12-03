import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { DeletePredicateRequestSchema, ErrorSchema } from '../components'

export const deleteHandler = new Hono().post(
  '/delete',
  describeRoute({
    operationId: 'PostDelete',
    responses: {
      '204': { description: 'delete has been accepted' },
      '400': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
        description: 'Invalid request.',
      },
      '403': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
        description: 'no token was sent or does not have sufficient permissions.',
      },
      '404': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
        description: 'the bucket or organization is not found.',
      },
      default: {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
        description: 'internal server error',
      },
    },
    summary: 'Delete time series data from InfluxDB',
    tags: ['Delete'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        org: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Only points from this organization are deleted.',
          }),
        ),
        bucket: Schema.optionalKey(
          Schema.String.annotate({ description: 'Only points from this bucket are deleted.' }),
        ),
        orgID: Schema.optionalKey(Schema.String),
        bucketID: Schema.optionalKey(
          Schema.String.annotate({ description: 'Only points from this bucket ID are deleted.' }),
        ),
      }),
    ),
  ),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeletePredicateRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
