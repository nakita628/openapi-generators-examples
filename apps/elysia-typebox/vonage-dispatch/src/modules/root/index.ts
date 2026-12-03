import { Elysia } from 'elysia'
import {
  AudioPropertySchema,
  ErrorSchema,
  FailoverPropertySchema,
  FilePropertySchema,
  FromPropertySchema,
  ImagePropertySchema,
  MessagePropertySchema,
  ResponseSchema,
  TemplatePropertySchema,
  ToPropertySchema,
  VideoPropertySchema,
  CreateWorkflowSchema,
  SendMessageSchema,
  SendWithFailoverMessageSchema,
} from '../../components/schemas'
import { RootModel } from './model'

export const root = new Elysia()
  .model({
    AudioProperty: AudioPropertySchema,
    Error: ErrorSchema,
    FailoverProperty: FailoverPropertySchema,
    FileProperty: FilePropertySchema,
    FromProperty: FromPropertySchema,
    ImageProperty: ImagePropertySchema,
    MessageProperty: MessagePropertySchema,
    Response: ResponseSchema,
    TemplateProperty: TemplatePropertySchema,
    ToProperty: ToPropertySchema,
    VideoProperty: VideoPropertySchema,
    CreateWorkflow: CreateWorkflowSchema,
    SendMessage: SendMessageSchema,
    SendWithFailoverMessage: SendWithFailoverMessageSchema,
  })
  .post('/', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateWorkflow',
    response: { 202: 'Response', 400: 'Error' },
    detail: {
      tags: [],
      summary: 'Create a workflow',
      operationId: 'createWorkflow',
      callbacks: {
        'final-report': {
          '{$request.body#/callback}': {
            post: {
              description:
                'The final workflow callback is sent when The condition_status was met within the expiry_time. If we take the example API call above. If we received a delivered status at 300 seconds (within the expiry_time) the workflow would be marked as completed. We would not send an SMS. We would then send the final callback. The final message in the failover is delivered. If the message Errors on the last step we will send the final callback. Please note GET is not currently supported. You will notice we have an href to a resource in some of the callbacks. These will fail to load but we wanted to maintain the same structure so that we can seamlessly integrate GET later.',
              operationId: 'final-report',
              requestBody: {
                content: {
                  'application/json': { schema: { $ref: '#/components/schemas/finalReport' } },
                },
                required: true,
              },
              responses: {
                '200': { description: 'Your server returns this code if it accepts the callback' },
              },
              summary: 'The Final Report',
              'x-example-path': '/webhooks/final-report',
            },
          },
        },
        'message-status': {
          '{$request.body#/callback}': {
            post: {
              description: 'status of the message read or delivered etc.',
              operationId: 'message-status',
              requestBody: {
                content: {
                  'application/json': { schema: { $ref: '#/components/schemas/MessageStatus' } },
                },
                required: true,
              },
              responses: {
                '200': { description: 'Your server returns this code if it accepts the callback' },
              },
              summary: 'Message Status',
              'x-example-path': '/webhooks/message-status',
            },
          },
        },
      },
      security: [{ bearerAuth: [] }, { basicAuth: [] }],
    },
  })
