import { Elysia } from 'elysia'
import {
  BotCommandSchema,
  ConversationalAutomationRequestSchema,
  ConversationalAutomationResponseSchema,
  GraphAPIErrorSchema,
} from '../../components/schemas'
import { ConversationalAutomationModel } from './model'

export const conversationalAutomation = new Elysia()
  .model({
    BotCommand: BotCommandSchema,
    ConversationalAutomationRequest: ConversationalAutomationRequestSchema,
    ConversationalAutomationResponse: ConversationalAutomationResponseSchema,
    GraphAPIError: GraphAPIErrorSchema,
  })
  .post('/:Version/:Phone-Number-ID/conversational_automation', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ConversationalAutomationModel.configureConversationalAutomationParams,
    headers: ConversationalAutomationModel.configureConversationalAutomationHeaders,
    body: 'ConversationalAutomationRequest',
    response: {
      200: 'ConversationalAutomationResponse',
      400: 'GraphAPIError',
      401: 'GraphAPIError',
      403: 'GraphAPIError',
      404: 'GraphAPIError',
      422: 'GraphAPIError',
      429: 'GraphAPIError',
      500: 'GraphAPIError',
    },
    detail: {
      tags: ['Conversational Automation'],
      summary: 'Configure Conversational Automation',
      description:
        'Configure conversational automation settings for a WhatsApp Business Account phone number,\nincluding welcome messages, conversation prompts (ice breakers), and bot commands.\n\n\n**Use Cases:**\n- Set up automated welcome messages for new customer conversations\n- Configure conversation prompts to guide customer interactions\n- Define bot commands for common customer service scenarios\n- Update existing automation settings\n- Enable or disable specific automation features\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Validation:**\n- Command names must be unique within the same phone number\n- Prompts and command descriptions must comply with WhatsApp Business policies\n- Maximum limits are enforced for prompts and commands\n',
      operationId: 'configureConversationalAutomation',
      security: [{ bearerAuth: [] }],
    },
  })
