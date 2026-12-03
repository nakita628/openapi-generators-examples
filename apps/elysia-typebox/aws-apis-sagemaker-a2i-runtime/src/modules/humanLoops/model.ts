import { t, type UnwrapSchema } from 'elysia'
import { ContentClassifiersSchema, InputContentSchema } from '../../components/schemas'

export const HumanLoopsModel = {
  DescribeHumanLoopParams: t.Object({
    HumanLoopName: t.String({ pattern: '^[a-z0-9](-*[a-z0-9])*$', minLength: 1, maxLength: 63 }),
  }),
  DescribeHumanLoopHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteHumanLoopParams: t.Object({
    HumanLoopName: t.String({ pattern: '^[a-z0-9](-*[a-z0-9])*$', minLength: 1, maxLength: 63 }),
  }),
  DeleteHumanLoopHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartHumanLoopHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartHumanLoopBody: t.Object({
    HumanLoopName: t.String({
      pattern: '^[a-z0-9](-*[a-z0-9])*$',
      minLength: 1,
      maxLength: 63,
      description: 'The name of the human loop.',
    }),
    FlowDefinitionArn: t.String({
      pattern: 'arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:flow-definition/.*',
      maxLength: 1024,
      description:
        'The Amazon Resource Name (ARN) of the flow definition associated with this human loop.',
    }),
    HumanLoopInput: t.Object(
      { InputContent: t.Optional(t.Intersect([InputContentSchema, t.Unknown()])) },
      { description: 'An object containing the human loop input in JSON format.' },
    ),
    DataAttributes: t.Optional(
      t.Object(
        { ContentClassifiers: t.Optional(t.Intersect([ContentClassifiersSchema, t.Unknown()])) },
        {
          description:
            'Attributes of the data specified by the customer. Use these to describe the data to be labeled.',
        },
      ),
    ),
  }),
  StopHumanLoopHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StopHumanLoopBody: t.Object({
    HumanLoopName: t.String({
      pattern: '^[a-z0-9](-*[a-z0-9])*$',
      minLength: 1,
      maxLength: 63,
      description: 'The name of the human loop that you want to stop.',
    }),
  }),
} as const

export type HumanLoopsModel = {
  [k in keyof typeof HumanLoopsModel]: UnwrapSchema<(typeof HumanLoopsModel)[k]>
}
