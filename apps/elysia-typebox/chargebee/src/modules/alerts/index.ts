import { Elysia } from 'elysia'
import {
  _400Schema,
  _401Schema,
  _403Schema,
  _404Schema,
  _405Schema,
  _409Schema,
  _422Schema,
  _429Schema,
  _500Schema,
  _503Schema,
  AlertSchema,
  AlertStatusSchema,
} from '../../components/schemas'
import { AlertsModel } from './model'

export const alerts = new Elysia()
  .model({
    _400: _400Schema,
    _401: _401Schema,
    _403: _403Schema,
    _404: _404Schema,
    _405: _405Schema,
    _409: _409Schema,
    _422: _422Schema,
    _429: _429Schema,
    _500: _500Schema,
    _503: _503Schema,
    Alert: AlertSchema,
    AlertStatus: AlertStatusSchema,
  })
  .get('/alerts/:alert-id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AlertsModel.retrieve_an_alertParams,
    headers: AlertsModel.retrieve_an_alertHeaders,
    response: {
      200: AlertsModel.retrieve_an_alertResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['alerts'],
      summary: 'Retrieve an alert',
      description:
        'Retrieves a single alert configuration by `alert_id`. This returns the rule definition only and does not include runtime evaluation state.  \n**Note:** To check whether a subscription is currently `within_limit` or `in_alarm` for this alert, use [List alert statuses for an alert](/docs/api/alert_statuses/list-alert-statuses-for-an-alert).\n',
      operationId: 'retrieve_an_alert',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/alerts/:alert-id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: AlertsModel.update_an_alertParams,
    headers: AlertsModel.update_an_alertHeaders,
    body: AlertsModel.update_an_alertBody,
    response: {
      200: AlertsModel.update_an_alertResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['alerts'],
      summary: 'Update an alert',
      description:
        'Updates an existing alert configuration. Use this to change the `threshold` values or toggle the `status` between `enabled` and `disabled`.  \n\n### Impacts\n\n**Alert status on threshold change**  \nWhen the threshold is updated for an alert, the `alarm_status` for all impacted subscriptions is reset to `within_limit`. The alert is re-evaluated the next time Chargebee processes data relevant to that alert.  \n**Alert status on disable**  \nWhen the alert `status` is changed to `disabled`, all further evaluation stops. No webhooks are fired for this alert while it is disabled. When the alert is re-enabled, the `alarm_status` is set to `within_limit` and is re-evaluated when Chargebee next processes relevant data for the alert.\n',
      operationId: 'update_an_alert',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/alerts/:alert-id/delete', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AlertsModel.delete_an_alertParams,
    headers: AlertsModel.delete_an_alertHeaders,
    response: {
      200: AlertsModel.delete_an_alertResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['alerts'],
      summary: 'Delete an alert',
      description:
        'Deletes an alert configuration. Only subscription-scoped alerts can be deleted using this endpoint.  \n**Important**\n\nThis operation cannot delete global alerts. To stop a global alert from firing, [update the alert](/docs/api/alerts/update-an-alert) and set `status` to `disabled` instead.  \n\n### Impacts\n\n**Alert configuration**  \nThe alert configuration is permanently deleted from the system and cannot be recovered.  \n**Alert statuses**  \nAll [alert statuses](/docs/api/alert_statuses) associated with this alert are removed. No further evaluation takes place, and no `alert_status_changed` webhooks are fired for this alert going forward.\n',
      operationId: 'delete_an_alert',
      security: [{ BasicAuth: [] }],
    },
  })
  .get('/alerts', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AlertsModel.list_alertsQuery,
    headers: AlertsModel.list_alertsHeaders,
    response: {
      200: AlertsModel.list_alertsResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['alerts'],
      summary: 'List alerts',
      description:
        'Returns a list of alert configurations meeting **all** the conditions specified in the filter parameters below. Results include both global and subscription-scoped alerts.  \n**Note:** To retrieve only the alerts that are in effect for a specific subscription (after resolving global rules and overrides), use [List applicable alerts](/docs/api/alerts/list-applicable-alerts-for-a-subscription) instead.\n',
      operationId: 'list_alerts',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/alerts', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AlertsModel.create_an_alertHeaders,
    body: AlertsModel.create_an_alertBody,
    response: {
      200: AlertsModel.create_an_alertResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['alerts'],
      summary: 'Create an alert',
      description:
        'Creates a new alert configuration. Depending on `type`, the alert can monitor usage, spend, or credit balance, and it can be [global or subscription-scoped](/docs/api/alerts/alert-object#global-vs-subscription-alerts) depending on whether `subscription_id` is provided.  \n**Note:** Creating an alert defines the threshold rule only. After an alert is created, Chargebee begins evaluating it as relevant billing data changes are processed. Alert statuses are created and updated during alert evaluation. The runtime evaluation state for each subscription is available via the [Alert Status](/docs/api/alert_statuses) endpoints.  \n\n### Prerequisites \\& Constraints\n\n* For `usage_exceeded` alerts, `metered_feature_id` must reference an existing metered feature configured on your site.\n* For `spend_exceeded` alerts, provide `currency_code`.\n* For `credit_balance_dropped` alerts, provide `unit_id` to identify the credit unit the alert applies to.\n* Provide only the input that matches the alert `type`: `metered_feature_id`, `currency_code`, and `unit_id` are mutually exclusive.\n* For `spend_exceeded` alerts, `threshold` `mode` is optional and defaults to `absolute` when omitted; if provided, it must be `absolute`. For `credit_balance_dropped` alerts, `threshold` `mode` must be `absolute`. Only `usage_exceeded` alerts support `percentage` mode.\n* For `filter_conditions`, only `plan_price_id` is supported as the `field`, with operator `equals` or `not_equals`.  \n\n### Use Cases\n\nCreate a usage alert  \nSet `type` to `usage_exceeded` and provide `metered_feature_id`. Use a `percentage` threshold to fire relative to the plan or feature quota (for example, at 90%), or an `absolute` threshold to fire at a specific usage quantity.  \nCreate a spend alert  \nSet `type` to `spend_exceeded` and provide `currency_code`. The alert monitors the usage-based spend accumulated from metered addons (counting only usage beyond the included entitlement) and fires when it reaches the `absolute` threshold amount in that currency.  \nCreate a credit balance alert  \nSet `type` to `credit_balance_dropped` and provide `unit_id`. The alert fires when the [credit balance](/docs/api/ledger_account_balances) for that unit drops to or below the `absolute` threshold.\n',
      operationId: 'create_an_alert',
      security: [{ BasicAuth: [] }],
    },
  })
  .get('/alerts/:alert-id/alert_statuses', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: AlertsModel.list_alert_statuses_for_an_alertParams,
    query: AlertsModel.list_alert_statuses_for_an_alertQuery,
    headers: AlertsModel.list_alert_statuses_for_an_alertHeaders,
    response: {
      200: AlertsModel.list_alert_statuses_for_an_alertResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['alerts'],
      summary: 'List alert statuses for an alert',
      description:
        'Returns the runtime state of a specific [alert](/docs/api/alerts) across all impacted subscriptions. Each entry indicates whether a subscription is `within_limit` or `in_alarm` for the given alert.\n\nUse this endpoint to monitor which subscriptions are currently breaching a threshold, for example when building internal dashboards or CSM workflows.  \n\n### Prerequisites \\& Constraints\n\n* The `alert_id` must reference a global alert. Subscription-scoped alerts return a 400 error since they apply to only one subscription --- use [List alert statuses for a subscription](/docs/api/alert_statuses/list-alert-statuses-for-a-subscription) instead.\n',
      operationId: 'list_alert_statuses_for_an_alert',
      security: [{ BasicAuth: [] }],
    },
  })
