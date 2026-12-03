import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { EeBtEligibilitySchema } from '../components'

export const eeBtHandler = new Hono().get(
  '/ee-bt/eligibility',
  describeRoute({
    description: 'Check whether or not a user is eligible for switching to Bt or EE offers.',
    operationId: 'checkEeBtEligibility',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EeBtEligibilitySchema)),
          },
        },
        description: 'Success, returns eligibility data.',
      },
      '406': { description: 'Customer does not exist.' },
    },
    security: [{ accountAuth: ['Catalog'] }],
    tags: ['ee', 'bt'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
