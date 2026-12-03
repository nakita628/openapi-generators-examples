import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { PatientSchema } from '../components'

export const patientHandler = new Hono().get(
  '/patient/:userId/basic',
  describeRoute({
    deprecated: false,
    description:
      'Given a User ID, get basic patient information for a user from clinical data stored in FHIR',
    operationId: 'getBasicPatientDetails',
    responses: {
      '200': {
        content: {
          '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PatientSchema))) },
        },
        description: 'OK',
      },
      '401': { description: 'Unauthorized' },
      '403': { description: 'Forbidden' },
      '404': { description: 'Not Found' },
    },
    summary: 'Get Basic Patient Information',
    tags: ['patient-controller'],
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        userId: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
