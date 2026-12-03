import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { CardAcquisitionRequestSchema, CardAcquisitionResponseSchema } from '../components'

export const cardacquisitionHandler = new Hono().post(
  '/cardacquisition',
  describeRoute({
    description:
      'It conveys Information related to the payment and loyalty cards to read and analyse. This message pair is usually followed by a message pair (e.g. payment or loyalty) which refers to this Card Acquisition message pair.\nContent of the Card Acquisition Request message.',
    summary: 'CardAcquisition Request',
    security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(CardAcquisitionResponseSchema) } },
        description:
          'It conveys Information related to the payment and loyalty cards read and processed by the POI System and entered by the Customer.\nContent of the Card Acquisition Response message.',
      },
    },
  }),
  validator('json', CardAcquisitionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
