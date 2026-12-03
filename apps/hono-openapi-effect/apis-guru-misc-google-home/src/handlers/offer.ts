import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { Example12Schema } from '../components'

export const offerHandler = new Hono().get(
  '/offer',
  describeRoute({
    deprecated: false,
    description:
      'This gives a token which is used by the Home app to get offers. The offers themselves are not stored on the device.  \nA new token is generated for every request.',
    operationId: 'Offer',
    responses: {
      '200': {
        content: {
          'application/json': {
            example: { token: 'ADtq...' },
            schema: resolver(Schema.toStandardSchemaV1(Example12Schema)),
          },
        },
        description: '',
        headers: {},
      },
    },
    summary: 'Offer',
    tags: ['Device Info'],
  }),
  (c) => { throw new Error('Not implemented') },
)
