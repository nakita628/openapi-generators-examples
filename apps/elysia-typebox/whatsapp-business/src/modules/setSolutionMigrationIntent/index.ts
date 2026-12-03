import { Elysia } from 'elysia'
import {
  GraphAPIErrorSchema,
  SetSolutionMigrationIntentRequestSchema,
  SetSolutionMigrationIntentResponseSchema,
  SolutionMigrationIntentSchema,
} from '../../components/schemas'
import { SetSolutionMigrationIntentModel } from './model'

export const setSolutionMigrationIntent = new Elysia()
  .model({
    GraphAPIError: GraphAPIErrorSchema,
    SetSolutionMigrationIntentRequest: SetSolutionMigrationIntentRequestSchema,
    SetSolutionMigrationIntentResponse: SetSolutionMigrationIntentResponseSchema,
    SolutionMigrationIntent: SolutionMigrationIntentSchema,
  })
  .post('/:Version/:WABA-ID/set_solution_migration_intent', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: SetSolutionMigrationIntentModel.setSolutionMigrationIntentParams,
    headers: SetSolutionMigrationIntentModel.setSolutionMigrationIntentHeaders,
    body: 'SetSolutionMigrationIntentRequest',
    response: {
      200: 'SetSolutionMigrationIntentResponse',
      400: 'GraphAPIError',
      401: 'GraphAPIError',
      403: 'GraphAPIError',
      404: 'GraphAPIError',
      422: 'GraphAPIError',
      429: 'GraphAPIError',
      500: 'GraphAPIError',
    },
    detail: {
      tags: ['Solution Migration'],
      summary: 'Set Solution Migration Intent',
      description:
        'Set migration intent for a Multi-Partner Solution associated with a WhatsApp Business Account.\nThis endpoint allows solution partners to initiate, schedule, confirm, or cancel migration\nprocesses for their solutions.\n\n\n**Use Cases:**\n- Initiate migration process for solution transitions\n- Schedule migration for a specific time\n- Confirm pending migration requests\n- Cancel previously set migration intents\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Migration Process:**\n1. Set migration intent with INITIATE_MIGRATION\n2. System validates migration eligibility\n3. Migration intent enters PENDING status\n4. Partner can schedule or confirm migration\n5. Migration executes at scheduled time or immediately upon confirmation\n',
      operationId: 'setSolutionMigrationIntent',
      security: [{ bearerAuth: [] }],
    },
  })
