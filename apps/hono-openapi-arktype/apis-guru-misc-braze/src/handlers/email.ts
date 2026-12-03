import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const emailHandler = new Hono()
  .get(
    '/email/hard_bounces',
    describeRoute({
      description:
        'This endpoint allows you to pull a list of email addresses that have “hard bounced” your email messages within a certain time frame.\n\n> You must provide an `end_date`, as well as either an `email` or a `start_date`.<br><br>If your date range has more than `limit` number of hard bounces, you will need to make multiple API calls, each time increasing the `offset` until a call returns either fewer than `limit` or zero results.\n\n## Response\n\nEntries are listed in descending order.\n\n```json\nContent-Type: application/json\nAuthorization: Bearer YOUR-REST-API-KEY\n{\n  "emails": [\n    {\n      "email": "example1@braze.com",\n      "hard_bounced_at": "2016-08-25 15:24:32 +0000"\n    },\n    {\n      "email": "example2@braze.com",\n      "hard_bounced_at": "2016-08-24 17:41:58 +0000"\n    },\n    {\n      "email": "example3@braze.com",\n      "hard_bounced_at": "2016-08-24 12:01:13 +0000"\n    }\n  ],\n  "message": "success"\n}\n```',
      operationId: 'queryHardBouncedEmails',
      responses: { '200': { description: '' } },
      summary: 'Query Hard Bounced Emails',
      tags: ['Email Lists & Addresses'],
    }),
    validator(
      'query',
      type({
        'start_date?': 'string',
        'end_date?': 'string',
        'limit?': 'string',
        'offset?': 'string',
        'email?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/email/unsubscribes',
    describeRoute({
      description:
        'Use the /email/unsubscribes endpoint to return emails that have unsubscribed during the time period from `start_date` to `end_date`. You can use this endpoint to set up a bi-directional sync between Braze and other email systems or your own database.\n\n> You must provide either an email or a start_date and an end_date. <br><br>If your date range has more than `limit` number of unsubscribes, you will need to make multiple API calls, each time increasing the `offset` until a call returns either fewer than `limit` or zero results.',
      operationId: 'queryListOfUnsubscribedEmailAddresses',
      responses: { '200': { description: '' } },
      summary: 'Query List of Unsubscribed Email Addresses',
      tags: ['Email Lists & Addresses'],
    }),
    validator(
      'query',
      type({
        'start_date?': 'string',
        'end_date?': 'string',
        'limit?': 'string',
        'offset?': 'string',
        'sort_direction?': 'string',
        'email?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
