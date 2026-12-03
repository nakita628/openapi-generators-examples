import { Elysia } from 'elysia'
import {
  GraphAPIErrorSchema,
  SetOBOMobilityIntentRequestSchema,
  SetOBOMobilityIntentResponseSchema,
} from '../../components/schemas'
import { SetOboMobilityIntentModel } from './model'

export const setOboMobilityIntent = new Elysia()
  .model({
    GraphAPIError: GraphAPIErrorSchema,
    SetOBOMobilityIntentRequest: SetOBOMobilityIntentRequestSchema,
    SetOBOMobilityIntentResponse: SetOBOMobilityIntentResponseSchema,
  })
  .post('/:Version/:WABA-ID/set_obo_mobility_intent', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: SetOboMobilityIntentModel.setOBOMobilityIntentParams,
    headers: SetOboMobilityIntentModel.setOBOMobilityIntentHeaders,
    body: 'SetOBOMobilityIntentRequest',
    response: {
      200: 'SetOBOMobilityIntentResponse',
      400: 'GraphAPIError',
      401: 'GraphAPIError',
      403: 'GraphAPIError',
      404: 'GraphAPIError',
      422: 'GraphAPIError',
      429: 'GraphAPIError',
      500: 'GraphAPIError',
    },
    detail: {
      tags: ['OBO Mobility Intent'],
      summary: 'Set OBO Mobility Intent',
      description:
        'Set On-Behalf-Of (OBO) mobility intent for a Multi-Partner Solution associated with\na WhatsApp Business Account. This endpoint enables solution providers to establish\nOBO relationships for managing client WhatsApp Business Accounts.\n\n\n**Use Cases:**\n- Enable solution provider management of client WABA operations\n- Establish OBO relationships for business messaging solutions\n- Configure cross-platform mobility for WhatsApp Business messaging\n- Set up solution provider access to client accounts\n- Manage client onboarding for solution provider services\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Caching:**\nOBO mobility intent settings are cached for performance. Changes may take a few minutes\nto propagate across all systems. Implement appropriate cache invalidation strategies.\n',
      operationId: 'setOBOMobilityIntent',
      security: [{ bearerAuth: [] }],
    },
  })
