import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ThrottlingExceptionSchema,
  AccessDeniedExceptionSchema,
  ValidationExceptionSchema,
  ConflictExceptionSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StartIncidentOutputSchema,
  RelatedItemSchema,
  RawDataSchema,
  IncidentSourceSchema,
  TimestampSchema,
  ArnSchema,
} from '../components'

export const startIncidentHandler = new Hono().post(
  '/startIncident',
  describeRoute({
    operationId: 'StartIncident',
    description:
      'Used to start an incident from CloudWatch alarms, EventBridge events, or manually. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(StartIncidentOutputSchema) } },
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  ),
  validator(
    'json',
    z.object({
      clientToken: z
        .string()
        .min(0)
        .max(128)
        .meta({
          description:
            'A token ensuring that the operation is called only once with the specified details.',
        })
        .exactOptional(),
      impact: z
        .int()
        .min(1)
        .max(5)
        .meta({
          description:
            '<p>Defines the impact to the customers. Providing an impact overwrites the impact provided by a response plan.</p> <p class="title"> <b>Possible impacts:</b> </p> <ul> <li> <p> <code>1</code> - Critical impact, this typically relates to full application failure that impacts many to all customers. </p> </li> <li> <p> <code>2</code> - High impact, partial application failure with impact to many customers.</p> </li> <li> <p> <code>3</code> - Medium impact, the application is providing reduced service to customers.</p> </li> <li> <p> <code>4</code> - Low impact, customer might aren\'t impacted by the problem yet.</p> </li> <li> <p> <code>5</code> - No impact, customers aren\'t currently impacted but urgent action is needed to avoid impact.</p> </li> </ul>',
        })
        .exactOptional(),
      relatedItems: z
        .array(RelatedItemSchema)
        .min(0)
        .max(100)
        .meta({
          description:
            'Add related items to the incident for other responders to use. Related items are Amazon Web Services resources, external links, or files uploaded to an Amazon S3 bucket. ',
        })
        .exactOptional(),
      responsePlanArn: z
        .string()
        .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
        .min(0)
        .max(1000)
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the response plan that pre-defines summary, chat channels, Amazon SNS topics, runbooks, title, and impact of the incident. ',
        }),
      title: z
        .string()
        .min(0)
        .max(200)
        .meta({
          description:
            'Provide a title for the incident. Providing a title overwrites the title provided by the response plan. ',
        })
        .exactOptional(),
      triggerDetails: z
        .object({
          rawData: z
            .intersection(
              RawDataSchema,
              z
                .any()
                .meta({
                  description:
                    'Raw data passed from either Amazon EventBridge, Amazon CloudWatch, or Incident Manager when an incident is created.',
                }),
            )
            .exactOptional(),
          source: z
            .intersection(
              IncidentSourceSchema,
              z
                .any()
                .meta({
                  description:
                    'Identifies the service that sourced the event. All events sourced from within Amazon Web Services begin with "<code>aws.</code>" Customer-generated events can have any value here, as long as it doesn\'t begin with "<code>aws.</code>" We recommend the use of Java package-name style reverse domain-name strings. ',
                }),
            )
            .exactOptional(),
          timestamp: z
            .intersection(
              TimestampSchema,
              z.any().meta({ description: 'The time that the incident was detected.' }),
            )
            .exactOptional(),
          triggerArn: z
            .intersection(
              ArnSchema,
              z
                .any()
                .meta({
                  description:
                    'The Amazon Resource Name (ARN) of the source that detected the incident.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description: 'Details about what caused the incident to be created in Incident Manager.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
