import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { InputContentSchema, ContentClassifiersSchema } from '../components'

export const humanLoopsHandler = new Hono()
  .get(
    '/human-loops/:HumanLoopName',
    sValidator(
      'param',
      v.object({
        HumanLoopName: v.pipe(
          v.string(),
          v.regex(/^[a-z0-9](-*[a-z0-9])*$/),
          v.minCodePoints(1),
          v.maxCodePoints(63),
        ),
      }),
    ),
    sValidator(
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/human-loops/:HumanLoopName',
    sValidator(
      'param',
      v.object({
        HumanLoopName: v.pipe(
          v.string(),
          v.regex(/^[a-z0-9](-*[a-z0-9])*$/),
          v.minCodePoints(1),
          v.maxCodePoints(63),
        ),
      }),
    ),
    sValidator(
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/human-loops',
    sValidator(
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
    sValidator(
      'json',
      v.object({
        HumanLoopName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-z0-9](-*[a-z0-9])*$/),
            v.minCodePoints(1),
            v.maxCodePoints(63),
          ),
          v.description('The name of the human loop.'),
        ),
        FlowDefinitionArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/arn:aws[a-z\-]*:sagemaker:[a-z0-9\-]*:[0-9]{12}:flow-definition\/.*/),
            v.maxCodePoints(1024),
          ),
          v.description(
            'The Amazon Resource Name (ARN) of the flow definition associated with this human loop.',
          ),
        ),
        HumanLoopInput: v.pipe(
          v.partial(
            v.object({
              InputContent: v.intersect([
                InputContentSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Serialized input from the human loop. The input must be a string representation of a file in JSON format.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('An object containing the human loop input in JSON format.'),
        ),
        DataAttributes: v.optional(
          v.pipe(
            v.partial(
              v.object({
                ContentClassifiers: v.intersect([
                  ContentClassifiersSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>Declares that your content is free of personally identifiable information or adult content.</p> <p>Amazon SageMaker can restrict the Amazon Mechanical Turk workers who can view your task based on this information.</p>',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Attributes of the data specified by the customer. Use these to describe the data to be labeled.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/human-loops/stop',
    sValidator(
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
    sValidator(
      'json',
      v.object({
        HumanLoopName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-z0-9](-*[a-z0-9])*$/),
            v.minCodePoints(1),
            v.maxCodePoints(63),
          ),
          v.description('The name of the human loop that you want to stop.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
