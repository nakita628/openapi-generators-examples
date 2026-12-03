import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { SessionActivityResponseSchema, WebhookActivityResponseSchema } from '../components'

export const activityHandler = new Hono()
  .get(
    '/activity/session',
    describeRoute({
      description:
        "Returns the detailed activity logs for your account. Optional query paramaters will filter the returned results based on a number of options including usernames, activity types, or date ranges. \n\n**NOTE:** Total Results will always return as 0 to avoid quering data you're not using and stay as performant as possible. \n  \n**Operation Types**\nSession activity is logged with an operation type that is different from what is visible through the [activity log interface in the web file manager](/docs/account/10-activity-logs/00-activity-logs). Consult the table below to compare the two:\n\n| File Manager Value | API Value | Notes |\n|-----|----|---|\n| Connect | PASS | |\n| Disconnect | EXIT | |\n| Upload | STOR | |\n| Download | RETR | |\n| Delete | DELE | |\n| Create Folder | MKD | |\n| Rename | RNTO | |\n| Move | MOVE | |\n| Copy | COPY | |\n| Compress | COMPR | |\n| Extract | EXTRACT | |\n| Shared Folders | SHARE | |\n| Send Files | SEND | |\n| Receive Files | RECV | |\n| _N/A_ | EDIT\\_SEND | Update send. Not shown in file manager |\n| Update Share | EDIT\\_SHARE| | \n| Update Receive | EDIT\\_RECV | |\n| Delete Send | DELE\\_SEND | |\n| Delete Receive | DELE\\_RECV | |\n| Delete Share | DELE\\_SHARE | |\n| Create Notification | NOTIFY | |\n| Update Notification | EDIT\\_NTFY| |\n| Delete Notification | DELE\\_NTFY | |\n| Create User | USER | |\n| Update User | EDIT\\_USER | |\n| Delete User | DELE\\_USER | |\n| _N/A_ | DFA | Create direct link. Not shown in file manager |\n| _N/A_ | EDIT\\_DFA | Update direct link options. Not shown in file manager |\n| _N/A_ | DELE\\_DFA | Deactivate direct link. Not shown in file manager|\n",
      operationId: 'getSessionLogs',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    data: [
                      {
                        attributes: {
                          bytesTransferred: 10815676,
                          created: '2019-10-18T06:48:40Z',
                          duration: 5,
                          fileName: '/test2/Cassandra2020The20Definitive20Guide.2030947496.pdf',
                          fileSource: '',
                          ipAddress: '185.223.113.224',
                          operation: 'PASS',
                          protocol: 'web',
                          sessionId: '5da9b4a8bd961dfa0a56fa0dc15aaffe57069271b389e',
                          status: '-',
                          username: 'exavault',
                        },
                        id: 12345,
                        type: 'sessionActivity',
                      },
                    ],
                    responseStatus: 200,
                    returnedResults: 2,
                    totalResults: 2,
                  },
                },
              },
              schema: resolver(SessionActivityResponseSchema),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Get activity logs',
      tags: ['Activity'],
    }),
    validator(
      'query',
      z.object({
        startDate: z.iso.datetime({ offset: true }).exactOptional(),
        endDate: z.iso.datetime({ offset: true }).exactOptional(),
        ipAddress: z.string().exactOptional(),
        username: z.string().exactOptional(),
        path: z.string().exactOptional(),
        type: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-date'] })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'ev-api-key': z.string().meta({ examples: ['exampleaccount-zwSuWUZ8S38h33qPS8v0s'] }),
        'ev-access-token': z
          .string()
          .meta({ examples: ['19853ef63a0bc348024a9e4cfd4a92520d2dfd04e88d8679fb1ed6bc551593d1'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/activity/webhooks',
    describeRoute({
      description:
        "Returns the webhook logs for your account. Use the available query parameters to filter the listing of activity that is returned.\n\n**NOTE:** Total Results will always return as 0 to avoid querying data you're not using and stay as performant as possible. \n\n**Event Types**\n\nWebhooks are triggered by enabled event types for your account, which are configured on the [developer settings page](/docs/account/09-settings/06-developer-settings). Not all event types may be allowed for your account type. These are the valid options for event types:\n\n- resources.upload\n- resources.download\n- resources.delete\n- resources.createFolder\n- resources.rename\n- resources.move\n- resources.copy\n- resources.compress\n- resources.extract\n- shares.formSubmit\n",
      operationId: 'getWebhookLogs',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                data: [
                  {
                    attributes: {
                      attempt: 1,
                      created: '2020-07-30T03:40:35-07:00',
                      endpointUrl: 'https://example.com/api/webhook',
                      event: 'Upload',
                      response: '',
                      responseSize: 0,
                      status: 200,
                    },
                    id: 2602725,
                    type: 'webhookActivity',
                  },
                ],
                responseStatus: 200,
                returnedResults: 1,
                totalResults: 1469,
              },
              schema: resolver(WebhookActivityResponseSchema),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Get webhook logs',
      tags: ['Activity'],
    }),
    validator(
      'query',
      z.object({
        startDate: z.iso.datetime({ offset: true }).exactOptional(),
        endDate: z.iso.datetime({ offset: true }).exactOptional(),
        endpointUrl: z.url().exactOptional(),
        event: z
          .string()
          .meta({ examples: ['resources.upload'] })
          .exactOptional(),
        statusCode: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [200] })
          .exactOptional(),
        resourcePath: z
          .string()
          .meta({ examples: ['/Production'] })
          .exactOptional(),
        username: z
          .string()
          .meta({ examples: ['exampleuser'] })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [100] })
          .exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'ev-api-key': z.string().meta({ examples: ['exampleaccount-zwSuWUZ8S38h33qPS8v0s'] }),
        'ev-access-token': z
          .string()
          .meta({ examples: ['19853ef63a0bc348024a9e4cfd4a92520d2dfd04e88d8679fb1ed6bc551593d1'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
