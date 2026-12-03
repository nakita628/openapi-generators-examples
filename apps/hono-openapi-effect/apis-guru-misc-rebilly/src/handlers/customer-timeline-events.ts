import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  CustomerTimelineSchema,
  ResourceIdSchema,
  ForbiddenResponse,
  UnauthorizedResponse,
} from '../components'

export const customerTimelineEventsHandler = new Hono().get(
  '/customer-timeline-events',
  describeRoute({
    description: 'Retrieve a list of customer timeline messages for all customers.\n',
    operationId: 'GetCustomerTimelineEventCollection',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.Array(CustomerTimelineSchema))),
          },
        },
        description: 'A list of customer timeline messages was retrieved successfully.',
        headers: {
          'Pagination-Limit': { $ref: '#/components/headers/Pagination-Limit' },
          'Pagination-Offset': { $ref: '#/components/headers/Pagination-Offset' },
          'Pagination-Total': { $ref: '#/components/headers/Pagination-Total' },
          'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
          'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
          'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
        },
      },
      '401': UnauthorizedResponse,
      '403': ForbiddenResponse,
    },
    summary: 'Retrieve a list of customer timeline messages for all customers',
    tags: ['Customers Timeline'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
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
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1000),
            ),
        ),
        offset: Schema.optionalKey(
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
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
        ),
        filter: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
