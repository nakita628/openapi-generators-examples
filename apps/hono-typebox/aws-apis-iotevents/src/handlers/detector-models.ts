import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { TagSchema, StatesSchema, StateNameSchema } from '../components'

export const detectorModelsHandler = new Hono()
  .get(
    '/detector-models',
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(Type.String()),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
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
    '/detector-models',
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
        detectorModelName: Type.String({
          pattern: '^[a-zA-Z0-9_-]+$',
          minLength: 1,
          maxLength: 128,
          description: 'The name of the detector model.',
        }),
        detectorModelDefinition: Type.Object(
          {
            states: Type.Optional(
              Type.Intersect([
                StatesSchema,
                Type.Any({ description: 'Information about the states of the detector.' }),
              ]),
            ),
            initialStateName: Type.Optional(
              Type.Intersect([
                StateNameSchema,
                Type.Any({
                  description:
                    'The state that is entered at the creation of each detector (instance).',
                }),
              ]),
            ),
          },
          { description: 'Information that defines how a detector operates.' },
        ),
        detectorModelDescription: Type.Optional(
          Type.String({
            maxLength: 128,
            description: 'A brief description of the detector model.',
          }),
        ),
        key: Type.Optional(
          Type.String({
            pattern: '^((`[\\w\\- ]+`)|([\\w\\-]+))(\\.((`[\\w- ]+`)|([\\w\\-]+)))*$',
            minLength: 1,
            maxLength: 128,
            description:
              'The input attribute key used to identify a device or system to create a detector (an instance of the detector model) and then to route each input received to the appropriate detector (instance). This parameter uses a JSON-path expression in the message payload of each input to specify the attribute-value pair that is used to identify the device associated with the input.',
          }),
        ),
        roleArn: Type.String({
          minLength: 1,
          maxLength: 2048,
          description:
            'The ARN of the role that grants permission to AWS IoT Events to perform its operations.',
        }),
        tags: Type.Optional(
          Type.Array(TagSchema, {
            description: 'Metadata that can be used to manage the detector model.',
          }),
        ),
        evaluationMethod: Type.Optional(
          Type.Union([Type.Literal('BATCH'), Type.Literal('SERIAL')], {
            description:
              'Information about the order in which events are evaluated and how actions are executed. ',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/detector-models/:detectorModelName',
    tbValidator(
      'param',
      Type.Object({
        detectorModelName: Type.String({
          pattern: '^[a-zA-Z0-9_-]+$',
          minLength: 1,
          maxLength: 128,
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ version: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })) }),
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
    '/detector-models/:detectorModelName',
    tbValidator(
      'param',
      Type.Object({
        detectorModelName: Type.String({
          pattern: '^[a-zA-Z0-9_-]+$',
          minLength: 1,
          maxLength: 128,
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
    tbValidator(
      'json',
      Type.Object({
        detectorModelDefinition: Type.Object(
          {
            states: Type.Optional(
              Type.Intersect([
                StatesSchema,
                Type.Any({ description: 'Information about the states of the detector.' }),
              ]),
            ),
            initialStateName: Type.Optional(
              Type.Intersect([
                StateNameSchema,
                Type.Any({
                  description:
                    'The state that is entered at the creation of each detector (instance).',
                }),
              ]),
            ),
          },
          { description: 'Information that defines how a detector operates.' },
        ),
        detectorModelDescription: Type.Optional(
          Type.String({
            maxLength: 128,
            description: 'A brief description of the detector model.',
          }),
        ),
        roleArn: Type.String({
          minLength: 1,
          maxLength: 2048,
          description:
            'The ARN of the role that grants permission to AWS IoT Events to perform its operations.',
        }),
        evaluationMethod: Type.Optional(
          Type.Union([Type.Literal('BATCH'), Type.Literal('SERIAL')], {
            description:
              'Information about the order in which events are evaluated and how actions are executed. ',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/detector-models/:detectorModelName',
    tbValidator(
      'param',
      Type.Object({
        detectorModelName: Type.String({
          pattern: '^[a-zA-Z0-9_-]+$',
          minLength: 1,
          maxLength: 128,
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
  .get(
    '/detector-models/:detectorModelName/versions',
    tbValidator(
      'param',
      Type.Object({
        detectorModelName: Type.String({
          pattern: '^[a-zA-Z0-9_-]+$',
          minLength: 1,
          maxLength: 128,
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(Type.String()),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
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
