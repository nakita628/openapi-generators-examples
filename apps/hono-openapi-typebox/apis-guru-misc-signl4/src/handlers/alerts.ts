import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const alertsHandler = new Hono()
  .post(
    '/alerts',
    describeRoute({
      description:
        'Triggers a new alert for your team. All team members on duty will receive alert notifications.',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AlertInfoSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(AlertInfoSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(AlertInfoSchema)) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Required information could not be found in the request/claims.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Required entities could not be found in the database.',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Internal general error occured.',
        },
      },
      summary: 'Trigger Alert',
      tags: ['Alerts'],
    }),
    validator('json', toStandardSchemaV1(RaiseAlertInfoSchema)),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Required information could not be found in the request/claims.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Required entities could not be found in the database.',
        },
        '500': { description: 'Internal general error occured.' },
      },
      summary: 'Confirms all visible alerts',
      tags: ['Alerts'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ userId: Type.Optional(Type.String()) }))),
    validator('json', toStandardSchemaV1(ChangeAlertStatusFilterInfoSchema)),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Required information could not be found in the request/claims.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Internal general error occured.',
        },
      },
      summary: 'Acknowlegde multiple alerts',
      tags: ['Alerts'],
    }),
    validator('json', toStandardSchemaV1(ChangeAlertStatusMultipleInfoSchema)),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Required information could not be found in the request/claims.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Required entities could not be found in the database.',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Internal general error occured.',
        },
      },
      summary: 'Close all acknowledged alerts.',
      tags: ['Alerts'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ userId: Type.Optional(Type.String()) }))),
    validator('json', toStandardSchemaV1(ChangeAlertStatusFilterInfoSchema)),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Required information could not be found in the request/claims.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Internal general error occured.',
        },
      },
      summary: 'Close multiple alerts',
      tags: ['Alerts'],
    }),
    validator('json', toStandardSchemaV1(ChangeAlertStatusMultipleInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alerts/paged',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(OverviewAlertPagedResultsPublicSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(OverviewAlertPagedResultsPublicSchema)),
            },
            'text/plain': {
              schema: resolver(toStandardSchemaV1(OverviewAlertPagedResultsPublicSchema)),
            },
          },
          description:
            'Returns a paged result with found alerts and continuation token if more alerts are in the database.',
        },
        '204': { description: 'There were no alerts found for the specified filter.' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Required parameters could not be found in the request/claims.',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Authorization failed',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Internal general error occured.',
        },
      },
      summary: 'Gets alerts paged',
      tags: ['Alerts'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          userId: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AlertFilterPublicSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(AlertReportSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(AlertReportSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(AlertReportSchema)) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Required information could not be found in the request/claims.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Required entities could not be found in the database.',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Internal general error occured.',
        },
      },
      summary: 'Get Alert Report',
      tags: ['Alerts'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ userId: Type.Optional(Type.String()) }))),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Required information could not be found in the request/claims.',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Forbidden',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Internal general error occured.',
        },
      },
      summary: 'Queue undo of multiple acknowledgments.',
      tags: ['Alerts'],
    }),
    validator('json', toStandardSchemaV1(ChangeAlertStatusMultipleInfoSchema)),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Required information could not be found in the request/claims.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Internal general error occured.',
        },
      },
      summary: 'Withdraw closure of multiple alerts',
      tags: ['Alerts'],
    }),
    validator('json', toStandardSchemaV1(ChangeAlertStatusMultipleInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/:alertId',
    describeRoute({
      description: 'Gets an alert by id.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AlertInfoSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(AlertInfoSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(AlertInfoSchema)) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Required information could not be found in the request/claims.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Required entities could not be found in the database.',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Internal general error occured.',
        },
      },
      summary: 'Get Alert',
      tags: ['Alerts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ alertId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alerts/:alertId/acknowledge',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AlertInfoSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(AlertInfoSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(AlertInfoSchema)) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Required information could not be found in the request/claims.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'No alert with id was found.',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description:
            "Alert can't be acknowledged because it is against the defined alert lifecycle.",
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Internal general error occured.',
        },
      },
      summary: 'Acknowledge an alert',
      tags: ['Alerts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ alertId: Type.String() }))),
    validator('json', toStandardSchemaV1(ChangeAlertStatusInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alerts/:alertId/annotate',
    describeRoute({
      description: 'Annotates an alert by given Annotation Info.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AlertAnnotationInfoSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(AlertAnnotationInfoSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(AlertAnnotationInfoSchema)) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Required information could not be found in the request/claims.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Required entities could not be found in the database.',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Internal general error occured.',
        },
      },
      summary: 'Annotate Alert',
      tags: ['Alerts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ alertId: Type.String() }))),
    validator('json', toStandardSchemaV1(AlertAnnotationInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/:alertId/annotations',
    describeRoute({
      description: 'Get annotations of an alert by id.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(AlertAnnotationInfoSchema))),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(AlertAnnotationInfoSchema))),
            },
            'text/plain': {
              schema: resolver(toStandardSchemaV1(Type.Array(AlertAnnotationInfoSchema))),
            },
          },
          description: 'Success',
        },
        '204': { description: 'No annotations were found for the alert.' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Required information could not be found in the request/claims.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Server Error',
        },
      },
      summary: 'Get annotations of an alert',
      tags: ['Alerts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ alertId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/:alertId/attachments',
    describeRoute({
      description: 'Get attachments of an alert by id.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(AlertAttachmentInfoSchema))),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(AlertAttachmentInfoSchema))),
            },
            'text/plain': {
              schema: resolver(toStandardSchemaV1(Type.Array(AlertAttachmentInfoSchema))),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Required information could not be found in the request/claims.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Required entities could not be found in the database.',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Internal general error occured.',
        },
      },
      summary: 'Get attachments of an alert',
      tags: ['Alerts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ alertId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/:alertId/attachments/:attachmentId',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: 'Returns the attachment image with additional meta information.',
        },
        '204': { description: 'The image of the attachment was not uploaded yet.' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'A passed parameter was either empty or invalid.',
        },
        '403': { description: 'Authorization failed.' },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'The attachment image was not found.',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Internal general error occured.',
        },
      },
      summary: 'Gets a specified attachment of a specified alert.',
      tags: ['Alerts'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ alertId: Type.String(), attachmentId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          width: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          height: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          scale: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alerts/:alertId/close',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AlertInfoSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(AlertInfoSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(AlertInfoSchema)) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Required information could not be found in the request/claims.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'No alert with id was found.',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: "Alert can't be closed because it is against the defined alert lifecycle.",
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Internal general error occured.',
        },
      },
      summary: 'Close an alert',
      tags: ['Alerts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ alertId: Type.String() }))),
    validator('json', toStandardSchemaV1(ChangeAlertStatusInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/:alertId/notifications',
    describeRoute({
      description: 'Get notifications of all users by alert id.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(AlertNotificationInfoSchema))),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(AlertNotificationInfoSchema))),
            },
            'text/plain': {
              schema: resolver(toStandardSchemaV1(Type.Array(AlertNotificationInfoSchema))),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Required information could not be found in the request/claims.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Required entities could not be found in the database.',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Internal general error occured.',
        },
      },
      summary: 'Get alert notifications',
      tags: ['Alerts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ alertId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/:alertId/overview',
    describeRoute({
      description: 'Get overview alert by id.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OverviewAlertSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(OverviewAlertSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(OverviewAlertSchema)) },
          },
          description: 'Returns alert with all information attached.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Required information could not be found in the request/claims.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Required entities could not be found in the database.',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Server Error',
        },
      },
      summary: 'Get an overview alert.',
      tags: ['Alerts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ alertId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alerts/:alertId/undoAcknowledge',
    describeRoute({
      description: 'This method tries to undo an alert acknowledgement.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OverviewAlertSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(OverviewAlertSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(OverviewAlertSchema)) },
          },
          description: 'Returns updated alert.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Required information could not be found in the request/claims.',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'User is not allowed to undo the acknowledgement.',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Internal general error occured.',
        },
      },
      summary: 'Undo the acknowledgement of an alert.',
      tags: ['Alerts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ alertId: Type.String() }))),
    validator('json', toStandardSchemaV1(ChangeAlertStatusInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alerts/:alertId/undoClose',
    describeRoute({
      description: 'This method tries to undo an alert close.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OverviewAlertSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(OverviewAlertSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(OverviewAlertSchema)) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Required information could not be found in the request/claims.',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'User is not allowed to undo the close.',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Internal general error occured.',
        },
      },
      summary: 'Undo the closure of an alert.',
      tags: ['Alerts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ alertId: Type.String() }))),
    validator('json', toStandardSchemaV1(ChangeAlertStatusInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
