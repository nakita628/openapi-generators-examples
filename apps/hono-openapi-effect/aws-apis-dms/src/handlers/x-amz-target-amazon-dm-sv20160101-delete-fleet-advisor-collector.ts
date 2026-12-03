import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidResourceStateFaultSchema,
  DeleteCollectorRequestSchema,
  CollectorNotFoundFaultSchema,
} from '../components'

export const xAmzTargetAmazonDmSv20160101DeleteFleetAdvisorCollectorHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.DeleteFleetAdvisorCollector',
  describeRoute({
    operationId: 'DeleteFleetAdvisorCollector',
    description: 'Deletes the specified Fleet Advisor collector.',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'InvalidResourceStateFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidResourceStateFaultSchema)),
          },
        },
      },
      '481': {
        description: 'CollectorNotFoundFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CollectorNotFoundFaultSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('AmazonDMSv20160101.DeleteFleetAdvisorCollector'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeleteCollectorRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
