import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { InputContentSchema, ContentClassifiersSchema } from '../components'

export const humanLoopsHandler = new Hono()
  .get(
    '/human-loops/:HumanLoopName',
    tbValidator(
      'param',
      Type.Object({
        HumanLoopName: Type.String({
          pattern: '^[a-z0-9](-*[a-z0-9])*$',
          minLength: 1,
          maxLength: 63,
        }),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/human-loops/:HumanLoopName',
    tbValidator(
      'param',
      Type.Object({
        HumanLoopName: Type.String({
          pattern: '^[a-z0-9](-*[a-z0-9])*$',
          minLength: 1,
          maxLength: 63,
        }),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/human-loops',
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
        HumanLoopName: Type.String({
          pattern: '^[a-z0-9](-*[a-z0-9])*$',
          minLength: 1,
          maxLength: 63,
          description: 'The name of the human loop.',
        }),
        FlowDefinitionArn: Type.String({
          pattern: 'arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:flow-definition/.*',
          maxLength: 1024,
          description:
            'The Amazon Resource Name (ARN) of the flow definition associated with this human loop.',
        }),
        HumanLoopInput: Type.Object(
          {
            InputContent: Type.Optional(
              Type.Intersect([
                InputContentSchema,
                Type.Any({
                  description:
                    'Serialized input from the human loop. The input must be a string representation of a file in JSON format.',
                }),
              ]),
            ),
          },
          { description: 'An object containing the human loop input in JSON format.' },
        ),
        DataAttributes: Type.Optional(
          Type.Object(
            {
              ContentClassifiers: Type.Optional(
                Type.Intersect([
                  ContentClassifiersSchema,
                  Type.Any({
                    description:
                      '<p>Declares that your content is free of personally identifiable information or adult content.</p> <p>Amazon SageMaker can restrict the Amazon Mechanical Turk workers who can view your task based on this information.</p>',
                  }),
                ]),
              ),
            },
            {
              description:
                'Attributes of the data specified by the customer. Use these to describe the data to be labeled.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/human-loops/stop',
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
        HumanLoopName: Type.String({
          pattern: '^[a-z0-9](-*[a-z0-9])*$',
          minLength: 1,
          maxLength: 63,
          description: 'The name of the human loop that you want to stop.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
