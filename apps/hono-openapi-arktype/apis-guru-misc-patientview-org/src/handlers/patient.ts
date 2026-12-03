import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
        content: { '*/*': { schema: resolver(type(PatientSchema).array()) } },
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
    type({
      userId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
