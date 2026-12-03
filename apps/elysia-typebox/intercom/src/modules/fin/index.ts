import { Elysia } from 'elysia'
import {
  ErrorSchema,
  FinAgentAttachmentSchema,
  FinAgentAttributeErrorsSchema,
  FinAgentConversationMetadataSchema,
  FinAgentMessageSchema,
  FinAgentUserSchema,
} from '../../components/schemas'
import { FinModel } from './model'

export const fin = new Elysia()
  .model({
    Error: ErrorSchema,
    FinAgentAttachment: FinAgentAttachmentSchema,
    FinAgentAttributeErrors: FinAgentAttributeErrorsSchema,
    FinAgentConversationMetadata: FinAgentConversationMetadataSchema,
    FinAgentMessage: FinAgentMessageSchema,
    FinAgentUser: FinAgentUserSchema,
  })
  .post('/fin/start', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: FinModel.startFinConversationHeaders,
    body: FinModel.startFinConversationBody,
    response: {
      200: FinModel.startFinConversationResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      422: FinModel.startFinConversationResponse422,
    },
    detail: {
      tags: ['Fin Agent'],
      summary: 'Start a conversation with Fin',
      description:
        'Initialize Fin by passing it the user\'s message along with conversation history and user details.\n\nThese additional pieces of context will be used by Fin to provide a better and more contextual answer to the user.\n\n{% admonition type="warning" %}\nTo request access to the Fin Agent API, go to **Settings > Integrations > Fin Agent API** in your workspace and tell us about your use case. Once access is granted, **Fin Agent API** appears under **Fin AI Agent > Deploy**.\n{% /admonition %}\n\nOnce Fin is initialized, it progresses through a series of statuses such as *thinking*, *replying*, *awaiting_user_reply*, or *resolved* before ending with a status of *complete*.\n\nDuring this workflow, the client should allow Fin to continue uninterrupted until a final *complete* status is returned via webhook, at which point control of the conversation passes back to the client.\n',
      operationId: 'startFinConversation',
    },
  })
  .post('/fin/reply', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: FinModel.replyToFinHeaders,
    body: FinModel.replyToFinBody,
    response: {
      200: FinModel.replyToFinResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      422: FinModel.replyToFinResponse422,
    },
    detail: {
      tags: ['Fin Agent'],
      summary: 'Reply to Fin',
      description:
        'Once Fin has returned a response to a user\'s message, its status will be `awaiting_user_reply`.\n\nIf a user replies, use this endpoint to send this response to Fin.\n\n{% admonition type="warning" %}\nTo request access to the Fin Agent API, go to **Settings > Integrations > Fin Agent API** in your workspace and tell us about your use case. Once access is granted, **Fin Agent API** appears under **Fin AI Agent > Deploy**.\n{% /admonition %}\n',
      operationId: 'replyToFin',
    },
  })
  .post('/fin/csat', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: FinModel.submitFinCsatHeaders,
    body: FinModel.submitFinCsatBody,
    response: {
      200: FinModel.submitFinCsatResponse200,
      401: 'Error',
      403: 'Error',
      422: FinModel.submitFinCsatResponse422,
    },
    detail: {
      tags: ['Fin Agent'],
      summary: 'Submit a CSAT rating',
      description:
        'Record a customer\'s satisfaction rating for a conversation, with an optional free-text\nremark.\n\nFin decides *when* to ask for a rating — this reuses the CSAT settings on your Fin\nworkflow, not this API. When Fin asks, it fires a `csat_requested` event over webhooks\ncarrying the rating options to show the user. Present those options, then submit the\nuser\'s choice here.\n\nSubmitting the same rating again, with no new remark, is a no-op and stays successful,\nso an at-least-once client can safely retry. Submitting a *different* rating updates the\nstored rating while the update window is still open, and a first remark can be added to\nan already-rated survey. Once a remark has been recorded the rating is locked and can no\nlonger be changed.\n\n{% admonition type="warning" %}\nTo request access to the Fin Agent API, go to **Settings > Integrations > Fin Agent API** in your workspace and tell us about your use case. Once access is granted, **Fin Agent API** appears under **Fin AI Agent > Deploy**.\n{% /admonition %}\n',
      operationId: 'submitFinCsat',
    },
  })
  .post('/fin/capabilities', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: FinModel.listFinCapabilitiesHeaders,
    body: FinModel.listFinCapabilitiesBody,
    response: {
      200: FinModel.listFinCapabilitiesResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      422: FinModel.listFinCapabilitiesResponse422,
    },
    detail: {
      tags: ['Fin Agent'],
      summary: "Discover Fin's capabilities",
      description:
        'Return a machine-readable, per-user list of what Fin can do for a given end user, so an\norchestrating agent can decide which endpoint to call.\n\nThe response is audience-matched to the supplied user: each live, API-triggerable\nprocedure is checked against that user before being included, alongside the static\n`reply`, `ask`, and `escalate` actions.\n\n{% admonition type="warning" %}\nTo request access to the Fin Agent API, go to **Settings > Integrations > Fin Agent API** in your workspace and tell us about your use case. Once access is granted, **Fin Agent API** appears under **Fin AI Agent > Deploy**.\n{% /admonition %}\n',
      operationId: 'listFinCapabilities',
    },
  })
  .post('/fin/ask', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: FinModel.askFinHeaders,
    body: FinModel.askFinBody,
    response: {
      200: FinModel.askFinResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      422: FinModel.askFinResponse422,
    },
    detail: {
      tags: ['Fin Agent'],
      summary: 'Ask Fin',
      description:
        'Ask Fin a single, self-contained question and receive one informational answer.\n\nUnlike a conversation, `/fin/ask` is non-conversational: Fin will not ask follow-up\nquestions, will not run procedures, and will not decide to hand over to a human itself.\nEscalation rules can still match, and the conversation can still be routed to a team or\nfinish without resolution. You can also escalate one yourself with `POST /fin/escalate`;\nthe ask conversation is already closed after its one-shot answer, and escalation leaves\nit closed while routing the handoff separately.\n\nFin\'s answer is delivered asynchronously via the `fin_replied` event. The conversation\nends with a `complete` status — there is no `awaiting_user_reply` cycle.\n\n{% admonition type="warning" %}\nTo request access to the Fin Agent API, go to **Settings > Integrations > Fin Agent API** in your workspace and tell us about your use case. Once access is granted, **Fin Agent API** appears under **Fin AI Agent > Deploy**.\n{% /admonition %}\n',
      operationId: 'askFin',
    },
  })
  .post('/fin/procedures/:procedure_id/run', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: FinModel.runFinProcedureParams,
    headers: FinModel.runFinProcedureHeaders,
    body: FinModel.runFinProcedureBody,
    response: {
      200: FinModel.runFinProcedureResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      422: FinModel.runFinProcedureResponse422,
    },
    detail: {
      tags: ['Fin Agent'],
      summary: 'Run a Fin procedure',
      description:
        'Deterministically run a specific procedure on a new conversation. Calling this endpoint\nguarantees that the named procedure runs — there is no non-deterministic routing.\n\nFin\'s progress is delivered asynchronously via events. If the\nprocedure pauses for user input, the conversation status becomes `awaiting_user_reply` —\nsend the user\'s response with [`/fin/reply`](/docs/references/rest-api/api.intercom.io/fin-agent/replytofin).\n\n{% admonition type="warning" %}\nTo request access to the Fin Agent API, go to **Settings > Integrations > Fin Agent API** in your workspace and tell us about your use case. Once access is granted, **Fin Agent API** appears under **Fin AI Agent > Deploy**.\n{% /admonition %}\n',
      operationId: 'runFinProcedure',
    },
  })
  .post('/fin/escalate', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: FinModel.escalateFinConversationHeaders,
    body: FinModel.escalateFinConversationBody,
    response: {
      200: FinModel.escalateFinConversationResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      422: FinModel.escalateFinConversationResponse422,
    },
    detail: {
      tags: ['Fin Agent'],
      summary: 'Escalate to a human',
      description:
        'Hand a conversation off to a human teammate. If you use the Intercom Helpdesk, the\nhandoff lands in your team inbox.\n\nProvide either `conversation_id` or `user`:\n\n- `conversation_id` — escalate an existing agent conversation, including one started\n  with `/fin/ask`. On the Intercom Helpdesk, Fin by default summarises the conversation\n  and opens a new Helpdesk conversation that carries the summary as an internal note.\n  Configure an escalation Operator Workflow to change this default. Escalation closes the\n  original agent conversation if it is open.\n- `user` — escalate on behalf of a user with no prior agent conversation. Fin creates an\n  agent conversation for the escalation and closes it once the handoff completes. On the\n  Intercom Helpdesk, the teammate works in a separate new Helpdesk conversation. Not\n  supported on Fin for Platforms — see below.\n\nIn both cases, pass the optional `context` to give the receiving teammate background your\norchestrating agent has and Fin does not. On the Intercom Helpdesk, it appears above the\nsummary in the internal note of the new conversation the teammate picks up. It is never\nshown to the end user.\n\nEscalating an existing conversation also sets its AI Agent resolution state to\n`escalated`, readable as `ai_agent.resolution_state` on the Conversations API. This is a\nresolution state, not a billable resolution.\n\nOn Fin for Platforms, `conversation_id` is required — `user` is not supported and is\nrejected, because there is no Intercom Helpdesk in which to create a conversation. There\nis no Intercom inbox either, so an escalation that no workflow handles does not open a\nHelpdesk conversation for a teammate. `context` is not surfaced. The conversation is closed,\nas on the Intercom Helpdesk, and your platform hands the user off to a human.\n\nYou are notified via webhooks with an `escalated` status\nfollowed by `complete`. The `complete` status signals that Fin is done. By then the\noriginal agent conversation has been closed. An escalation Operator Workflow may act\non it afterwards, but it is closed again once the workflow\'s first steps have run, so\nonly steps that run later (for example after a wait) can reopen it. On the Intercom\nHelpdesk, the new human conversation remains open.\n\n{% admonition type="warning" %}\nTo request access to the Fin Agent API, go to **Settings > Integrations > Fin Agent API** in your workspace and tell us about your use case. Once access is granted, **Fin Agent API** appears under **Fin AI Agent > Deploy**.\n{% /admonition %}\n',
      operationId: 'escalateFinConversation',
    },
  })
