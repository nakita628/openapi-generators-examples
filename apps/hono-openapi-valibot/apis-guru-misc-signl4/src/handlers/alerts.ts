import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AlertAnnotationInfoSchema,
  AlertAttachmentInfoSchema,
  AlertFilterPublicSchema,
  AlertInfoSchema,
  AlertNotificationInfoSchema,
  AlertReportSchema,
  ChangeAlertStatusFilterInfoSchema,
  ChangeAlertStatusInfoSchema,
  ChangeAlertStatusMultipleInfoSchema,
  ErrorResponseContentSchema,
  OverviewAlertSchema,
  OverviewAlertPagedResultsPublicSchema,
  RaiseAlertInfoSchema,
} from '../components'

export const alertsHandler = new Hono()
  .post(
    '/alerts',
    describeRoute({
      description:
        'Triggers a new alert for your team. All team members on duty will receive alert notifications.',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(AlertInfoSchema) },
            'text/json': { schema: resolver(AlertInfoSchema) },
            'text/plain': { schema: resolver(AlertInfoSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Required information could not be found in the request/claims.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Required entities could not be found in the database.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Internal general error occured.',
        },
      },
      summary: 'Trigger Alert',
      tags: ['Alerts'],
    }),
    validator('json', RaiseAlertInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alerts/acknowledgeAll',
    describeRoute({
      description:
        'This method confirms all unhandled alerts your team currently has by a specific user.',
      responses: {
        '204': { description: 'Success' },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Required information could not be found in the request/claims.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Required entities could not be found in the database.',
        },
        '500': { description: 'Internal general error occured.' },
      },
      summary: 'Confirms all visible alerts',
      tags: ['Alerts'],
    }),
    validator('query', v.partial(v.object({ userId: v.string() }))),
    validator('json', ChangeAlertStatusFilterInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alerts/acknowledgeMultiple',
    describeRoute({
      description: 'This method confirms all alerts provided.',
      responses: {
        '204': { description: 'Success' },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Required information could not be found in the request/claims.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Internal general error occured.',
        },
      },
      summary: 'Acknowlegde multiple alerts',
      tags: ['Alerts'],
    }),
    validator('json', ChangeAlertStatusMultipleInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alerts/closeAll',
    describeRoute({
      description: 'This method closes all acknowledged alerts your team currently has.',
      responses: {
        '204': { description: 'Success' },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Required information could not be found in the request/claims.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Required entities could not be found in the database.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Internal general error occured.',
        },
      },
      summary: 'Close all acknowledged alerts.',
      tags: ['Alerts'],
    }),
    validator('query', v.partial(v.object({ userId: v.string() }))),
    validator('json', ChangeAlertStatusFilterInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alerts/closeMultiple',
    describeRoute({
      description: 'This method closes all alerts provided.',
      responses: {
        '204': { description: 'Success' },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Required information could not be found in the request/claims.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Internal general error occured.',
        },
      },
      summary: 'Close multiple alerts',
      tags: ['Alerts'],
    }),
    validator('json', ChangeAlertStatusMultipleInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alerts/paged',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(OverviewAlertPagedResultsPublicSchema) },
            'text/json': { schema: resolver(OverviewAlertPagedResultsPublicSchema) },
            'text/plain': { schema: resolver(OverviewAlertPagedResultsPublicSchema) },
          },
          description:
            'Returns a paged result with found alerts and continuation token if more alerts are in the database.',
        },
        '204': { description: 'There were no alerts found for the specified filter.' },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Required parameters could not be found in the request/claims.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Authorization failed',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Internal general error occured.',
        },
      },
      summary: 'Gets alerts paged',
      tags: ['Alerts'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          userId: v.string(),
        }),
      ),
    ),
    validator('json', AlertFilterPublicSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/report',
    describeRoute({
      description:
        'Returns information about the occurred alert volume in different time periods as well as information about the\r\nresponse behaviour (amount of confirmed and unhandled alerts) of your team members.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(AlertReportSchema) },
            'text/json': { schema: resolver(AlertReportSchema) },
            'text/plain': { schema: resolver(AlertReportSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Required information could not be found in the request/claims.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Required entities could not be found in the database.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Internal general error occured.',
        },
      },
      summary: 'Get Alert Report',
      tags: ['Alerts'],
    }),
    validator('query', v.partial(v.object({ userId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alerts/undoAcknowledgeMultiple',
    describeRoute({
      description:
        'This method tries to undo the acknowledgement of multiple alerts via a queue. The operation is handled in the background.',
      responses: {
        '204': { description: 'Success' },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Required information could not be found in the request/claims.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Forbidden',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Internal general error occured.',
        },
      },
      summary: 'Queue undo of multiple acknowledgments.',
      tags: ['Alerts'],
    }),
    validator('json', ChangeAlertStatusMultipleInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alerts/undoCloseMultiple',
    describeRoute({
      description:
        'This method tries to undo multiple alert closes. The operation is handled in the background.',
      responses: {
        '204': { description: 'Success' },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Required information could not be found in the request/claims.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Internal general error occured.',
        },
      },
      summary: 'Withdraw closure of multiple alerts',
      tags: ['Alerts'],
    }),
    validator('json', ChangeAlertStatusMultipleInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/:alertId',
    describeRoute({
      description: 'Gets an alert by id.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(AlertInfoSchema) },
            'text/json': { schema: resolver(AlertInfoSchema) },
            'text/plain': { schema: resolver(AlertInfoSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Required information could not be found in the request/claims.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Required entities could not be found in the database.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Internal general error occured.',
        },
      },
      summary: 'Get Alert',
      tags: ['Alerts'],
    }),
    validator('param', v.object({ alertId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alerts/:alertId/acknowledge',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(AlertInfoSchema) },
            'text/json': { schema: resolver(AlertInfoSchema) },
            'text/plain': { schema: resolver(AlertInfoSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Required information could not be found in the request/claims.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'No alert with id was found.',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description:
            "Alert can't be acknowledged because it is against the defined alert lifecycle.",
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Internal general error occured.',
        },
      },
      summary: 'Acknowledge an alert',
      tags: ['Alerts'],
    }),
    validator('param', v.object({ alertId: v.string() })),
    validator('json', ChangeAlertStatusInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alerts/:alertId/annotate',
    describeRoute({
      description: 'Annotates an alert by given Annotation Info.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(AlertAnnotationInfoSchema) },
            'text/json': { schema: resolver(AlertAnnotationInfoSchema) },
            'text/plain': { schema: resolver(AlertAnnotationInfoSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Required information could not be found in the request/claims.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Required entities could not be found in the database.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Internal general error occured.',
        },
      },
      summary: 'Annotate Alert',
      tags: ['Alerts'],
    }),
    validator('param', v.object({ alertId: v.string() })),
    validator('json', AlertAnnotationInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/:alertId/annotations',
    describeRoute({
      description: 'Get annotations of an alert by id.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(AlertAnnotationInfoSchema)) },
            'text/json': { schema: resolver(v.array(AlertAnnotationInfoSchema)) },
            'text/plain': { schema: resolver(v.array(AlertAnnotationInfoSchema)) },
          },
          description: 'Success',
        },
        '204': { description: 'No annotations were found for the alert.' },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Required information could not be found in the request/claims.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Server Error',
        },
      },
      summary: 'Get annotations of an alert',
      tags: ['Alerts'],
    }),
    validator('param', v.object({ alertId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/:alertId/attachments',
    describeRoute({
      description: 'Get attachments of an alert by id.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(AlertAttachmentInfoSchema)) },
            'text/json': { schema: resolver(v.array(AlertAttachmentInfoSchema)) },
            'text/plain': { schema: resolver(v.array(AlertAttachmentInfoSchema)) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Required information could not be found in the request/claims.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Required entities could not be found in the database.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Internal general error occured.',
        },
      },
      summary: 'Get attachments of an alert',
      tags: ['Alerts'],
    }),
    validator('param', v.object({ alertId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/:alertId/attachments/:attachmentId',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.file()) },
            'text/json': { schema: resolver(v.file()) },
            'text/plain': { schema: resolver(v.file()) },
          },
          description: 'Returns the attachment image with additional meta information.',
        },
        '204': { description: 'The image of the attachment was not uploaded yet.' },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'A passed parameter was either empty or invalid.',
        },
        '403': { description: 'Authorization failed.' },
        '404': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'The attachment image was not found.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Internal general error occured.',
        },
      },
      summary: 'Gets a specified attachment of a specified alert.',
      tags: ['Alerts'],
    }),
    validator('param', v.object({ alertId: v.string(), attachmentId: v.string() })),
    validator(
      'query',
      v.object({
        width: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        height: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        scale: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alerts/:alertId/close',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(AlertInfoSchema) },
            'text/json': { schema: resolver(AlertInfoSchema) },
            'text/plain': { schema: resolver(AlertInfoSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Required information could not be found in the request/claims.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'No alert with id was found.',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: "Alert can't be closed because it is against the defined alert lifecycle.",
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Internal general error occured.',
        },
      },
      summary: 'Close an alert',
      tags: ['Alerts'],
    }),
    validator('param', v.object({ alertId: v.string() })),
    validator('json', ChangeAlertStatusInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/:alertId/notifications',
    describeRoute({
      description: 'Get notifications of all users by alert id.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(AlertNotificationInfoSchema)) },
            'text/json': { schema: resolver(v.array(AlertNotificationInfoSchema)) },
            'text/plain': { schema: resolver(v.array(AlertNotificationInfoSchema)) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Required information could not be found in the request/claims.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Required entities could not be found in the database.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Internal general error occured.',
        },
      },
      summary: 'Get alert notifications',
      tags: ['Alerts'],
    }),
    validator('param', v.object({ alertId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/:alertId/overview',
    describeRoute({
      description: 'Get overview alert by id.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(OverviewAlertSchema) },
            'text/json': { schema: resolver(OverviewAlertSchema) },
            'text/plain': { schema: resolver(OverviewAlertSchema) },
          },
          description: 'Returns alert with all information attached.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Required information could not be found in the request/claims.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Required entities could not be found in the database.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Server Error',
        },
      },
      summary: 'Get an overview alert.',
      tags: ['Alerts'],
    }),
    validator('param', v.object({ alertId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alerts/:alertId/undoAcknowledge',
    describeRoute({
      description: 'This method tries to undo an alert acknowledgement.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(OverviewAlertSchema) },
            'text/json': { schema: resolver(OverviewAlertSchema) },
            'text/plain': { schema: resolver(OverviewAlertSchema) },
          },
          description: 'Returns updated alert.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Required information could not be found in the request/claims.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'User is not allowed to undo the acknowledgement.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Internal general error occured.',
        },
      },
      summary: 'Undo the acknowledgement of an alert.',
      tags: ['Alerts'],
    }),
    validator('param', v.object({ alertId: v.string() })),
    validator('json', ChangeAlertStatusInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alerts/:alertId/undoClose',
    describeRoute({
      description: 'This method tries to undo an alert close.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(OverviewAlertSchema) },
            'text/json': { schema: resolver(OverviewAlertSchema) },
            'text/plain': { schema: resolver(OverviewAlertSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Required information could not be found in the request/claims.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'User is not allowed to undo the close.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Internal general error occured.',
        },
      },
      summary: 'Undo the closure of an alert.',
      tags: ['Alerts'],
    }),
    validator('param', v.object({ alertId: v.string() })),
    validator('json', ChangeAlertStatusInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
