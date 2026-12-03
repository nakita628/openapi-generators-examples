import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ThrottlingExceptionSchema,
  AccessDeniedExceptionSchema,
  ValidationExceptionSchema,
  ConflictExceptionSchema,
  InternalServerExceptionSchema,
  ChatbotSnsConfigurationSetSchema,
  EmptyChatChannelSchema,
  ResourceNotFoundExceptionSchema,
  UpdateIncidentRecordOutputSchema,
  NotificationTargetItemSchema,
} from '../components'

export const updateIncidentRecordHandler = new Hono().post(
  '/updateIncidentRecord',
  describeRoute({
    operationId: 'UpdateIncidentRecord',
    description:
      'Update the details of an incident record. You can use this operation to update an incident record from the defined chat channel. For more information about using actions in chat channels, see <a href="https://docs.aws.amazon.com/incident-manager/latest/userguide/chat.html#chat-interact">Interacting through chat</a>.',
    responses: {
      '204': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateIncidentRecordOutputSchema) } },
      },
      '480': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '483': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '484': {
        description: 'ConflictException',
        content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
      },
      '485': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  validator(
    'json',
    v.object({
      arn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/),
          v.minCodePoints(0),
          v.maxCodePoints(1000),
        ),
        v.description('The Amazon Resource Name (ARN) of the incident record you are updating.'),
      ),
      chatChannel: v.optional(
        v.pipe(
          v.partial(
            v.object({
              chatbotSns: v.intersect([
                ChatbotSnsConfigurationSetSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The Amazon SNS targets that Chatbot uses to notify the chat channel of updates to an incident. You can also make updates to the incident through the chat channel by using the Amazon SNS topics. ',
                  ),
                ),
              ]),
              empty: v.intersect([
                EmptyChatChannelSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Used to remove the chat channel from an incident record or response plan.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('The Chatbot chat channel used for collaboration during an incident.'),
        ),
      ),
      clientToken: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(128)),
          v.description(
            'A token that ensures that a client calls the operation only once with the specified details.',
          ),
        ),
      ),
      impact: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5)),
          v.description(
            '<p>Defines the impact of the incident to customers and applications. If you provide an impact for an incident, it overwrites the impact provided by the response plan.</p> <p class="title"> <b>Possible impacts:</b> </p> <ul> <li> <p> <code>1</code> - Critical impact, full application failure that impacts many to all customers. </p> </li> <li> <p> <code>2</code> - High impact, partial application failure with impact to many customers.</p> </li> <li> <p> <code>3</code> - Medium impact, the application is providing reduced service to customers.</p> </li> <li> <p> <code>4</code> - Low impact, customer aren\'t impacted by the problem yet.</p> </li> <li> <p> <code>5</code> - No impact, customers aren\'t currently impacted but urgent action is needed to avoid impact.</p> </li> </ul>',
          ),
        ),
      ),
      notificationTargets: v.optional(
        v.pipe(
          v.pipe(v.array(NotificationTargetItemSchema), v.minLength(0), v.maxLength(10)),
          v.description(
            '<p>The Amazon SNS targets that Incident Manager notifies when a client updates an incident.</p> <p>Using multiple SNS topics creates redundancy in the event that a Region is down during the incident.</p>',
          ),
        ),
      ),
      status: v.optional(
        v.pipe(
          v.picklist(['OPEN', 'RESOLVED']),
          v.description(
            'The status of the incident. Possible statuses are <code>Open</code> or <code>Resolved</code>.',
          ),
        ),
      ),
      summary: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(8000)),
          v.description('A longer description of what occurred during the incident.'),
        ),
      ),
      title: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(200)),
          v.description('A brief description of the incident.'),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
