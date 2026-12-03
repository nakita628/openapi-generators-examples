import { Elysia } from 'elysia'
import {
  GraphAPIErrorSchema,
  MobilityIntentTypeSchema,
  OBOMobilityIntentRequestSchema,
  OBOMobilityIntentResponseSchema,
} from '../../components/schemas'
import { OboMobilityIntentModel } from './model'

export const oboMobilityIntent = new Elysia()
  .model({
    GraphAPIError: GraphAPIErrorSchema,
    MobilityIntentType: MobilityIntentTypeSchema,
    OBOMobilityIntentRequest: OBOMobilityIntentRequestSchema,
    OBOMobilityIntentResponse: OBOMobilityIntentResponseSchema,
  })
  .post('/:Version/:WABA-ID/obo_mobility_intent', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: OboMobilityIntentModel.createOBOMobilityIntentParams,
    headers: OboMobilityIntentModel.createOBOMobilityIntentHeaders,
    body: 'OBOMobilityIntentRequest',
    response: {
      200: 'OBOMobilityIntentResponse',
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
      summary: 'Create OBO Mobility Intent',
      description:
        'Create a new On-Behalf-Of mobility intent for a WhatsApp Business Account.\nThis endpoint allows authorized solution providers to initiate mobility operations\non behalf of business accounts, facilitating transfers and handovers between\ndifferent solution providers.\n\n\n**Use Cases:**\n- Initiate account mobility process between solution providers\n- Request handover of account management\n- Schedule mobility operations for future execution\n- Coordinate multi-partner solution transitions\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Mobility Process:**\n1. Create mobility intent with appropriate intent type\n2. System validates mobility eligibility and permissions\n3. Intent enters PENDING status awaiting approvals\n4. Partner notifications and approval workflows are triggered\n5. Upon approval, mobility operation is scheduled or executed\n6. Status updates are provided throughout the process\n',
      operationId: 'createOBOMobilityIntent',
      security: [{ bearerAuth: [] }],
    },
  })
