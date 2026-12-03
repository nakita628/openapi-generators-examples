import { t, type UnwrapSchema } from 'elysia'
import {
  ArnSchema,
  IncidentSourceSchema,
  RawDataSchema,
  RelatedItemSchema,
  TimestampSchema,
} from '../../components/schemas'

export const StartincidentModel = {
  StartIncidentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartIncidentBody: t.Object({
    clientToken: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 128,
        description:
          'A token ensuring that the operation is called only once with the specified details.',
      }),
    ),
    impact: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 5,
        description:
          '<p>Defines the impact to the customers. Providing an impact overwrites the impact provided by a response plan.</p> <p class="title"> <b>Possible impacts:</b> </p> <ul> <li> <p> <code>1</code> - Critical impact, this typically relates to full application failure that impacts many to all customers. </p> </li> <li> <p> <code>2</code> - High impact, partial application failure with impact to many customers.</p> </li> <li> <p> <code>3</code> - Medium impact, the application is providing reduced service to customers.</p> </li> <li> <p> <code>4</code> - Low impact, customer might aren\'t impacted by the problem yet.</p> </li> <li> <p> <code>5</code> - No impact, customers aren\'t currently impacted but urgent action is needed to avoid impact.</p> </li> </ul>',
      }),
    ),
    relatedItems: t.Optional(
      t.Array(RelatedItemSchema, {
        minItems: 0,
        maxItems: 100,
        description:
          'Add related items to the incident for other responders to use. Related items are Amazon Web Services resources, external links, or files uploaded to an Amazon S3 bucket. ',
      }),
    ),
    responsePlanArn: t.String({
      pattern: '^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$',
      minLength: 0,
      maxLength: 1000,
      description:
        'The Amazon Resource Name (ARN) of the response plan that pre-defines summary, chat channels, Amazon SNS topics, runbooks, title, and impact of the incident. ',
    }),
    title: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 200,
        description:
          'Provide a title for the incident. Providing a title overwrites the title provided by the response plan. ',
      }),
    ),
    triggerDetails: t.Optional(
      t.Object(
        {
          rawData: t.Optional(t.Intersect([RawDataSchema, t.Unknown()])),
          source: t.Optional(t.Intersect([IncidentSourceSchema, t.Unknown()])),
          timestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
          triggerArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
        },
        {
          description: 'Details about what caused the incident to be created in Incident Manager.',
        },
      ),
    ),
  }),
} as const

export type StartincidentModel = {
  [k in keyof typeof StartincidentModel]: UnwrapSchema<(typeof StartincidentModel)[k]>
}
