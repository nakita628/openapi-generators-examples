import { Elysia } from 'elysia'
import {
  AutomationChannelMetricsSchema,
  AutomationWorkflowDefinitionSchema,
  AutomationWorkflowEditableSchema,
  AutomationWorkflowMetricsSchema,
  ErrorModelSchema,
} from '../../components/schemas'
import { AutomationModel } from './model'

export const automation = new Elysia()
  .model({
    AutomationChannelMetrics: AutomationChannelMetricsSchema,
    AutomationWorkflowDefinition: AutomationWorkflowDefinitionSchema,
    AutomationWorkflowEditable: AutomationWorkflowEditableSchema,
    AutomationWorkflowMetrics: AutomationWorkflowMetricsSchema,
    ErrorModel: ErrorModelSchema,
  })
  .get('/automation/catalog', ({ query }) => { throw new Error('Not implemented') }, {
    query: AutomationModel.getAutomationCatalogQuery,
    response: {
      200: AutomationModel.getAutomationCatalogResponse200,
      400: 'ErrorModel',
      401: 'ErrorModel',
      403: 'ErrorModel',
      503: 'ErrorModel',
    },
    detail: {
      tags: ['Automation'],
      summary: 'List automation trigger and step types',
      description:
        'Returns the trigger types and step types your account can use in an automation workflow, each with a short description.\n\nOnly the types listed are accepted by `POST /automation/workflows`: a type that is missing is not available for your account (plan or setup). The API supports these triggers: `added_to_lists`, `removed_from_lists`, `order_created`, `cart_updated`, `custom_event`, `contact_match_one_segment`, `anniversary`, `page_visited` and `manual_trigger`; and these steps: `send_email`, `time_delay`, `add_to_list`, `remove_from_list`, `update_contact_attribute`, `call_webhook`, `send_sms`, `delete_contact`, `blocklist_contact`, `start_another_workflow`, `go_to_step` and `percentage_split`. Steps run one after the other; a `percentage_split` divides contacts between paths and a `go_to_step` jumps back to an earlier step. Conditions and other splits (if/else, wait until an event) can only be set in the Brevo automation editor.\n\nA step can list `unavailable_fields`: fields not enabled for your account, refused when sent (for example `auth` and `headers` of `call_webhook` when webhook authentication is not enabled). `order_created` and `cart_updated` need eCommerce enabled for the account: until it is, they are returned in `unavailable_triggers` with a `message` saying what to set up in Brevo.\n\nUse `category` to list one category only, for example `contacts`, `ecommerce` or `messaging`. Each returned type also has its `category`.\n',
      operationId: 'getAutomationCatalog',
    },
  })
  .get('/automation/catalog/:type/schema', ({ params }) => { throw new Error('Not implemented') }, {
    params: AutomationModel.getAutomationStepSchemaParams,
    response: {
      200: AutomationModel.getAutomationStepSchemaResponse200,
      401: 'ErrorModel',
      403: 'ErrorModel',
      404: 'ErrorModel',
    },
    detail: {
      tags: ['Automation'],
      summary: 'Get the fields of a trigger or step type',
      description:
        'Returns the JSON Schema of one trigger type or step type listed by `GET /automation/catalog`: its fields, which ones are required and their allowed values.\n\nFor a trigger, the fields go next to `type` in the trigger object. For a step, they go in an object named after the step type, for example `{"id": "mail", "type": "send_email", "send_email": {"template_id": 12}, "next": null}`.\n\nA field with `x-lookup` takes an ID from another resource. The value names that lookup: `lists_get_lists` is `GET /contacts/lists`, `segments_get_segments` is `GET /contacts/segments`, `attributes_get_attributes` is `GET /contacts/attributes`, `templates_get_smtp_templates` is `GET /smtp/templates`, `transac_templates_get_sms_templates` is `GET /transactionalSMS/templates`, `senders_get_senders` is `GET /senders` and `automation_list_workflows` is `GET /automation/workflows`.\n',
      operationId: 'getAutomationStepSchema',
    },
  })
  .get('/automation/workflows', ({ query }) => { throw new Error('Not implemented') }, {
    query: AutomationModel.listWorkflowsQuery,
    response: {
      200: AutomationModel.listWorkflowsResponse200,
      400: 'ErrorModel',
      401: 'ErrorModel',
      403: 'ErrorModel',
    },
    detail: {
      tags: ['Automation'],
      summary: 'List automation workflows',
      description:
        "Returns the account's automation workflows with their ID, name and status, newest first. Filter by part of the name with `name` and by status with `status`. At most `limit` workflows are returned (50 by default); when `total_workflows_count` is larger, page with `offset`.\n",
      operationId: 'listWorkflows',
    },
  })
  .post('/automation/workflows', ({ body }) => { throw new Error('Not implemented') }, {
    body: AutomationModel.createWorkflowBody,
    response: {
      201: AutomationModel.createWorkflowResponse201,
      400: AutomationModel.createWorkflowResponse400,
      401: 'ErrorModel',
      403: 'ErrorModel',
      424: 'ErrorModel',
      503: 'ErrorModel',
    },
    detail: {
      tags: ['Automation'],
      summary: 'Create an automation workflow',
      description:
        "Creates a whole automation workflow (triggers and steps) as a draft, in one call. The workflow is never activated by this call: activate it with `PUT /automation/workflows/{workflowId}/status`.\n\nGet the available types from `GET /automation/catalog` and the fields of each type from `GET /automation/catalog/{type}/schema`. IDs of lists, segments, attributes, templates and senders come from `GET /contacts/lists`, `GET /contacts/segments`, `GET /contacts/attributes`, `GET /smtp/templates` and `GET /senders`. To check a body without creating anything, send it to `POST /automation/workflows/validate`.\n\nWhen the body is not valid, nothing is created and the 400 lists every problem with its JSON path. Each `send_email` template is copied for the workflow. The response has the new workflow's ID, the same `warnings` as validation (for example `list_name_replaced`, `reentry_recommended` or `event_data_unavailable`), and its `definition` as `GET /automation/workflows/{workflowId}` returns it.\n",
      operationId: 'createWorkflow',
    },
  })
  .post('/automation/workflows/validate', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AutomationModel.validateWorkflowQuery,
    body: AutomationModel.validateWorkflowBody,
    response: {
      200: AutomationModel.validateWorkflowResponse200,
      400: 'ErrorModel',
      401: 'ErrorModel',
      403: 'ErrorModel',
      404: 'ErrorModel',
      503: 'ErrorModel',
    },
    detail: {
      tags: ['Automation'],
      summary: 'Validate an automation workflow',
      description:
        'Checks a whole automation workflow, the same body as `POST /automation/workflows`, against your account, without creating or changing anything. A 200 does not mean the workflow is valid: read `valid`. Unknown fields and values of the wrong JSON type are reported there too, as `unknown_field` and `invalid_value` errors.\n\nThe response lists every problem with its JSON path and a `code`: a wrong or missing field, an unknown template, list, segment, attribute or custom event (`template_not_found`, `list_not_found`, `segment_not_found`, `attribute_not_found`, `event_not_found`), a type your plan does not include (`restricted_by_plan`), a field not enabled for your account (`not_available`), steps that do not form valid paths (`invalid_graph`), or a `start_another_workflow` target that does not exist (`workflow_not_found`, `workflow_step_not_found`). It also lists warnings that do not block, each with a `message`, for example `reentry_recommended` (a recurring trigger without `reentry` allowed runs each contact through the workflow at most once), `destination_inactive` (a `start_another_workflow` target that is not active), `loop_without_delay` (a `go_to_step` loop with no `time_delay`), `list_name_replaced`, `segment_name_replaced`, `unicode_needed`, `us_compliance_off` and `event_data_unavailable`.\n\nWith `workflow_id`, the body is checked as an edit of that workflow, exactly as `PUT /automation/workflows/{workflowId}` would apply it: send `version` and the integer IDs of the triggers and steps the edit keeps. A label written as a whole number, such as "3", is not a label: it is the id 3, so it names the existing trigger or step 3 (refused with `unknown_trigger_id` or `unknown_step_id` when there is none). Give new triggers and steps labels that contain a letter. The response then adds `changes`, `impact` (contacts waiting on steps the edit removes) and `current_version`, and a refusal of the edit (`version_conflict`, `unsupported_workflow`, `contacts_would_exit`) is returned as an error of a `valid: false` response. Without `workflow_id`, `version` and `confirm_contact_exit` are refused.\n',
      operationId: 'validateWorkflow',
    },
  })
  .get('/automation/workflows/:workflowId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AutomationModel.getWorkflowParams,
    query: AutomationModel.getWorkflowQuery,
    response: {
      200: AutomationModel.getWorkflowResponse200,
      401: 'ErrorModel',
      403: 'ErrorModel',
      404: 'ErrorModel',
    },
    detail: {
      tags: ['Automation'],
      summary: 'Get an automation workflow',
      description:
        "Returns how an automation workflow is built: its name, status, `editor_url` (the link that opens it in the Brevo automation editor), re-entry, and its triggers and steps in order, with their settings under the same names as `POST /automation/workflows` takes. It also returns `version`, which `PUT /automation/workflows/{workflowId}` needs.\n\nStep IDs are the ones Brevo assigned, not the labels sent at creation. Secrets are never returned: webhook `auth` and `headers` are left out, and a webhook `url` reads back as its origin only (`https://host`), because its path and query can hold a secret. Settings that are not stored are left out, and a trigger with `incomplete: true` (a custom event with no event picked, or a list trigger with no list) starts nothing. A `go_to_step` reads back with `next: null` and `go_to_step.step`; a `start_another_workflow` with the target's `workflow_name` and `step_name`; a `percentage_split` as `split.variants` and as `percentage_split`. Each email step's `message` has the `template_name` and `subject` of the email it sends.\n\nTo edit a workflow, call this with `format=request`: `request` is the body to edit and send to `PUT /automation/workflows/{workflowId}`, with the integer IDs of the existing triggers and steps.\n\nThe read view also returns steps set in the Brevo editor that the API cannot create, such as conditions and WhatsApp messages; their `type` is listed in the schema.\n",
      operationId: 'getWorkflow',
    },
  })
  .put('/automation/workflows/:workflowId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AutomationModel.updateWorkflowParams,
    body: AutomationModel.updateWorkflowBody,
    response: {
      200: AutomationModel.updateWorkflowResponse200,
      400: AutomationModel.updateWorkflowResponse400,
      401: 'ErrorModel',
      403: 'ErrorModel',
      404: 'ErrorModel',
      409: AutomationModel.updateWorkflowResponse409,
      424: 'ErrorModel',
      503: 'ErrorModel',
    },
    detail: {
      tags: ['Automation'],
      summary: 'Update an automation workflow',
      description:
        'Replaces the definition of an existing automation workflow (a draft, an active or a paused one): its name, description, re-entry, triggers and steps. A `description` or `reentry` left out is removed. The status does not change: use `PUT /automation/workflows/{workflowId}/status` for that.\n\nStart from `GET /automation/workflows/{workflowId}?format=request`: its `request` is this body, with the `version` to send. The integer `id` of an existing trigger or step keeps it, and contacts waiting on a kept step stay on it; a text label, such as `reminder`, adds a new one; a stored trigger or step the body leaves out is removed. A label written as a whole number, such as "3", is not a label: it is the id 3, so it names the existing trigger or step 3 (refused with `unknown_trigger_id` or `unknown_step_id` when there is none). Give new triggers and steps labels that contain a letter. IDs are never reused, and a step whose type changes is replaced by a new step. A `send_email` step sent with the `template_id` it already uses keeps its copy of the template. A `call_webhook` step keeps its stored URL, auth and headers only when its `url` is sent back exactly as read (the origin); changing the URL of a webhook that has stored auth or headers without sending them again is refused with `unsupported_setting`.\n\nTo see what an edit would do without writing it, send the same body to `POST /automation/workflows/validate?workflow_id={workflowId}`.\n\nRefusals, with nothing changed: 409 `version_conflict` (the workflow changed since it was read: read it again and redo the edit), 409 `unsupported_workflow` (it has conditions or other parts the API cannot express, listed in `unsupported`: edit it in the Brevo automation editor), 409 `contacts_would_exit` (contacts wait on steps the edit removes from an active or paused workflow: send `confirm_contact_exit: true` to accept), and 400 with every problem and its path (`unknown_step_id`: an integer ID that is not a step of this workflow).\n',
      operationId: 'updateWorkflow',
    },
  })
  .get('/automation/workflows/:workflowId/metrics', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AutomationModel.getWorkflowMetricsParams,
    query: AutomationModel.getWorkflowMetricsQuery,
    response: {
      200: 'AutomationWorkflowMetrics',
      400: 'ErrorModel',
      401: 'ErrorModel',
      403: 'ErrorModel',
      404: 'ErrorModel',
      503: 'ErrorModel',
    },
    detail: {
      tags: ['Automation'],
      summary: 'Get the metrics of an automation workflow',
      description:
        'Returns the performance of one automation workflow over a date range: how many contacts started, finished or were suspended, how many are in it now, its conversions, and its message metrics per channel (email, SMS, WhatsApp, push). With `include=steps`, it also returns the contact count of every step and the message metrics of each message step.\n\nGive either `date_range`, or `from_date` and `to_date` together, or neither for all the data since the workflow was created. A metric that a channel does not report is `null`, never 0. Rates are fractions between 0 and 1, rounded to 4 decimals, and `null` when their denominator is 0.\n',
      operationId: 'getWorkflowMetrics',
    },
  })
  .put('/automation/workflows/:workflowId/status', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AutomationModel.updateWorkflowStatusParams,
    body: AutomationModel.updateWorkflowStatusBody,
    response: {
      200: AutomationModel.updateWorkflowStatusResponse200,
      400: AutomationModel.updateWorkflowStatusResponse400,
      401: 'ErrorModel',
      403: 'ErrorModel',
      404: 'ErrorModel',
      409: 'ErrorModel',
      500: AutomationModel.updateWorkflowStatusResponse500,
      503: 'ErrorModel',
    },
    detail: {
      tags: ['Automation'],
      summary: 'Update the status of an automation workflow',
      description:
        'Activates (`active`), pauses (`pause`) or stops (`inactive`) an automation workflow.\n\n- `active` starts it for real contacts. Before activating, resolve the warnings returned when the workflow was created (for example an email template with no sender).\n- `pause` stops new contacts from entering. The contacts already in the workflow continue through it.\n- `inactive` stops the workflow, and every contact still in it leaves it. This cannot be undone for those contacts.\n\nA status change is applied asynchronously: while the previous one is still running, the request is refused with 409 `status_change_in_progress`; wait the `Retry-After` seconds and read the workflow to see its status.\n\nSome refusals currently come back as `{"error": "<text>"}`, without `code` and `message`: see the 400 and 500 responses.\n',
      operationId: 'updateWorkflowStatus',
    },
  })
