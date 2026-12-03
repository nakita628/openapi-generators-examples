import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const deliveryIssuesHandler = new Hono()
  .get(
    '/delivery-issues',
    describeRoute({
      description: '',
      operationId: 'Get Delivery Issues',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      current_page: 1,
                      data: [
                        {
                          client_comments: null,
                          date_added: 1481610495,
                          description: 'this is a test.',
                          email_address: 'test@user.com',
                          issue_id: 1,
                          message_id: 'B388828B-AD46-4366-8AD3-0305FF5E3FE5',
                          resolved: 0,
                          status: null,
                          support_comments: null,
                          type: 'sms',
                          user_id: 3820,
                        },
                        {
                          client_comments: null,
                          date_added: 1481610523,
                          description: 'this is a test.',
                          email_address: 'test@user.com',
                          issue_id: 2,
                          message_id: '90396A38-146B-46C4-A455-675F620C2E05',
                          resolved: 0,
                          status: null,
                          support_comments: null,
                          type: 'sms',
                          user_id: 3820,
                        },
                        {
                          client_comments: null,
                          date_added: 1481611389,
                          description: 'this is a test.',
                          email_address: 'test@user.com',
                          issue_id: 3,
                          message_id: '4ECFB6CB-0300-45EC-96E1-5AB189432AF5',
                          resolved: 0,
                          status: null,
                          support_comments: null,
                          type: 'sms',
                          user_id: 3820,
                        },
                        {
                          client_comments: null,
                          date_added: 1481611467,
                          description: 'this is a test.',
                          email_address: 'test@user.com',
                          issue_id: 4,
                          message_id: 'test',
                          resolved: 0,
                          status: null,
                          support_comments: null,
                          type: 'sms',
                          user_id: 3820,
                        },
                        {
                          client_comments: null,
                          date_added: 1481614516,
                          description: 'this is a test.',
                          email_address: 'test@user.com',
                          issue_id: 5,
                          message_id: 'test',
                          resolved: 0,
                          status: null,
                          support_comments: null,
                          type: 'SMS',
                          user_id: 3820,
                        },
                      ],
                      from: 1,
                      last_page: 1,
                      next_page_url: null,
                      per_page: 15,
                      prev_page_url: null,
                      to: 7,
                      total: 5,
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Here is your result.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get Delivery Issues',
      tags: ['Delivery Issues'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/delivery-issues',
    describeRoute({
      description: '',
      operationId: 'Create Delivery Issue',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      date_added: 1481617579,
                      description: 'this is a test.',
                      email_address: 'john_doe@user.com',
                      issue_id: 9,
                      message_id: 'B388828B-AD46-4366-8AD3-0305FF5E3FE5',
                      type: 'SMS',
                      user_id: 3820,
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Delivery issue has been created.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Create Delivery Issue',
      tags: ['Delivery Issues'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_comments: Schema.optionalKey(
            Schema.String.annotate({ description: "The user's comments." }),
          ),
          description: Schema.String.annotate({ description: 'The description of the message.' }),
          email_address: Schema.String.annotate({ description: "The user's email address." }),
          message_id: Schema.String.annotate({ description: 'The message id of the message.' }),
          type: Schema.String.annotate({
            description:
              'The type of message, must be one of the following values: `SMS`, `MMS`, `VOICE`, `EMAIL_MARKETING`, `EMAIL_TRANSACTIONAL`, `FAX`, `POST`.',
          }),
        }).annotate({
          jsonSchemaExamples: [
            {
              client_comments: 'test',
              description: 'This is a test',
              email_address: 'john_doe@user.com',
              message_id: 'B388828B-AD46-4366-8AD3-0305FF5E3FE5',
              type: 'SMS',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
