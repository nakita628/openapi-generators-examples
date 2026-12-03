import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  TagValueSchema,
  ThrottlingExceptionSchema,
  AccessDeniedExceptionSchema,
  ValidationExceptionSchema,
  ConflictExceptionSchema,
  InternalServerExceptionSchema,
  ActionSchema,
  ChatbotSnsConfigurationSetSchema,
  EmptyChatChannelSchema,
  SsmContactsArnSchema,
  IntegrationSchema,
  ResourceNotFoundExceptionSchema,
  NotificationTargetItemSchema,
  UpdateResponsePlanOutputSchema,
} from '../components'

export const updateResponsePlanHandler = new Hono().post(
  '/updateResponsePlan',
  describeRoute({
    operationId: 'UpdateResponsePlan',
    description: 'Updates the specified response plan.',
    responses: {
      '204': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateResponsePlanOutputSchema) } },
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
      actions: v.optional(
        v.pipe(
          v.pipe(v.array(ActionSchema), v.minLength(0), v.maxLength(1)),
          v.description(
            'The actions that this response plan takes at the beginning of an incident.',
          ),
        ),
      ),
      arn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/),
          v.minCodePoints(0),
          v.maxCodePoints(1000),
        ),
        v.description('The Amazon Resource Name (ARN) of the response plan.'),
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
            'A token ensuring that the operation is called only once with the specified details.',
          ),
        ),
      ),
      displayName: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(200)),
          v.description(
            "The long format name of the response plan. The display name can't contain spaces.",
          ),
        ),
      ),
      engagements: v.optional(
        v.pipe(
          v.pipe(v.array(SsmContactsArnSchema), v.minLength(0), v.maxLength(5)),
          v.description(
            'The Amazon Resource Name (ARN) for the contacts and escalation plans that the response plan engages during an incident.',
          ),
        ),
      ),
      incidentTemplateDedupeString: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000)),
          v.description(
            'The string Incident Manager uses to prevent duplicate incidents from being created by the same incident in the same account.',
          ),
        ),
      ),
      incidentTemplateImpact: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5)),
          v.description(
            '<p>Defines the impact to the customers. Providing an impact overwrites the impact provided by a response plan.</p> <p class="title"> <b>Possible impacts:</b> </p> <ul> <li> <p> <code>5</code> - Severe impact</p> </li> <li> <p> <code>4</code> - High impact</p> </li> <li> <p> <code>3</code> - Medium impact</p> </li> <li> <p> <code>2</code> - Low impact</p> </li> <li> <p> <code>1</code> - No impact</p> </li> </ul>',
          ),
        ),
      ),
      incidentTemplateNotificationTargets: v.optional(
        v.pipe(
          v.pipe(v.array(NotificationTargetItemSchema), v.minLength(0), v.maxLength(10)),
          v.description(
            'The Amazon SNS targets that are notified when updates are made to an incident.',
          ),
        ),
      ),
      incidentTemplateSummary: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(8000)),
          v.description(
            "A brief summary of the incident. This typically contains what has happened, what's currently happening, and next steps.",
          ),
        ),
      ),
      incidentTemplateTags: v.optional(
        v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description(
            'Tags to assign to the template. When the <code>StartIncident</code> API action is called, Incident Manager assigns the tags specified in the template to the incident. To call this action, you must also have permission to call the <code>TagResource</code> API action for the incident record resource.',
          ),
        ),
      ),
      incidentTemplateTitle: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(200)),
          v.description("The short format name of the incident. The title can't contain spaces."),
        ),
      ),
      integrations: v.optional(
        v.pipe(
          v.pipe(v.array(IntegrationSchema), v.minLength(0), v.maxLength(1)),
          v.description(
            'Information about third-party services integrated into the response plan.',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
