import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  RelatedItemSchema,
  RawDataSchema,
  IncidentSourceSchema,
  TimestampSchema,
  ArnSchema,
} from '../components'

export const startIncidentHandler = new Hono().post(
  '/startIncident',
  tbValidator(
    'header',
    Type.Object({
      'x-amz-content-sha256': Type.Optional(Type.String()),
      'x-amz-date': Type.Optional(Type.String()),
      'x-amz-algorithm': Type.Optional(Type.String()),
      'x-amz-credential': Type.Optional(Type.String()),
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-signature': Type.Optional(Type.String()),
      'x-amz-signedheaders': Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'json',
    Type.Object({
      clientToken: Type.Optional(
        Type.String({
          minLength: 0,
          maxLength: 128,
          description:
            'A token ensuring that the operation is called only once with the specified details.',
        }),
      ),
      impact: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 5,
          description:
            '<p>Defines the impact to the customers. Providing an impact overwrites the impact provided by a response plan.</p> <p class="title"> <b>Possible impacts:</b> </p> <ul> <li> <p> <code>1</code> - Critical impact, this typically relates to full application failure that impacts many to all customers. </p> </li> <li> <p> <code>2</code> - High impact, partial application failure with impact to many customers.</p> </li> <li> <p> <code>3</code> - Medium impact, the application is providing reduced service to customers.</p> </li> <li> <p> <code>4</code> - Low impact, customer might aren\'t impacted by the problem yet.</p> </li> <li> <p> <code>5</code> - No impact, customers aren\'t currently impacted but urgent action is needed to avoid impact.</p> </li> </ul>',
        }),
      ),
      relatedItems: Type.Optional(
        Type.Array(RelatedItemSchema, {
          minItems: 0,
          maxItems: 100,
          description:
            'Add related items to the incident for other responders to use. Related items are Amazon Web Services resources, external links, or files uploaded to an Amazon S3 bucket. ',
        }),
      ),
      responsePlanArn: Type.String({
        pattern: '^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$',
        minLength: 0,
        maxLength: 1000,
        description:
          'The Amazon Resource Name (ARN) of the response plan that pre-defines summary, chat channels, Amazon SNS topics, runbooks, title, and impact of the incident. ',
      }),
      title: Type.Optional(
        Type.String({
          minLength: 0,
          maxLength: 200,
          description:
            'Provide a title for the incident. Providing a title overwrites the title provided by the response plan. ',
        }),
      ),
      triggerDetails: Type.Optional(
        Type.Object(
          {
            rawData: Type.Optional(
              Type.Intersect([
                RawDataSchema,
                Type.Any({
                  description:
                    'Raw data passed from either Amazon EventBridge, Amazon CloudWatch, or Incident Manager when an incident is created.',
                }),
              ]),
            ),
            source: Type.Optional(
              Type.Intersect([
                IncidentSourceSchema,
                Type.Any({
                  description:
                    'Identifies the service that sourced the event. All events sourced from within Amazon Web Services begin with "<code>aws.</code>" Customer-generated events can have any value here, as long as it doesn\'t begin with "<code>aws.</code>" We recommend the use of Java package-name style reverse domain-name strings. ',
                }),
              ]),
            ),
            timestamp: Type.Optional(
              Type.Intersect([
                TimestampSchema,
                Type.Any({ description: 'The time that the incident was detected.' }),
              ]),
            ),
            triggerArn: Type.Optional(
              Type.Intersect([
                ArnSchema,
                Type.Any({
                  description:
                    'The Amazon Resource Name (ARN) of the source that detected the incident.',
                }),
              ]),
            ),
          },
          {
            description:
              'Details about what caused the incident to be created in Incident Manager.',
          },
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
