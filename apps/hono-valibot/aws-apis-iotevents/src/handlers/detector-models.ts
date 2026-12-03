import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TagSchema, StatesSchema, StateNameSchema } from '../components'

export const detectorModelsHandler = new Hono()
  .get(
    '/detector-models',
    sValidator(
      'query',
      v.partial(
        v.object({
          nextToken: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        }),
      ),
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
    '/detector-models',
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
        detectorModelName: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]+$/), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('The name of the detector model.'),
        ),
        detectorModelDefinition: v.pipe(
          v.partial(
            v.object({
              states: v.intersect([
                StatesSchema,
                v.pipe(v.any(), v.description('Information about the states of the detector.')),
              ]),
              initialStateName: v.intersect([
                StateNameSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The state that is entered at the creation of each detector (instance).',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Information that defines how a detector operates.'),
        ),
        detectorModelDescription: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.description('A brief description of the detector model.'),
          ),
        ),
        key: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^((`[\w\- ]+`)|([\w\-]+))(\.((`[\w- ]+`)|([\w\-]+)))*$/),
              v.minCodePoints(1),
              v.maxCodePoints(128),
            ),
            v.description(
              'The input attribute key used to identify a device or system to create a detector (an instance of the detector model) and then to route each input received to the appropriate detector (instance). This parameter uses a JSON-path expression in the message payload of each input to specify the attribute-value pair that is used to identify the device associated with the input.',
            ),
          ),
        ),
        roleArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
          v.description(
            'The ARN of the role that grants permission to AWS IoT Events to perform its operations.',
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(TagSchema),
            v.description('Metadata that can be used to manage the detector model.'),
          ),
        ),
        evaluationMethod: v.optional(
          v.pipe(
            v.picklist(['BATCH', 'SERIAL']),
            v.description(
              'Information about the order in which events are evaluated and how actions are executed. ',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/detector-models/:detectorModelName',
    sValidator(
      'param',
      v.object({
        detectorModelName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({ version: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)) }),
      ),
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
    '/detector-models/:detectorModelName',
    sValidator(
      'param',
      v.object({
        detectorModelName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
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
    sValidator(
      'json',
      v.object({
        detectorModelDefinition: v.pipe(
          v.partial(
            v.object({
              states: v.intersect([
                StatesSchema,
                v.pipe(v.any(), v.description('Information about the states of the detector.')),
              ]),
              initialStateName: v.intersect([
                StateNameSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The state that is entered at the creation of each detector (instance).',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Information that defines how a detector operates.'),
        ),
        detectorModelDescription: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.description('A brief description of the detector model.'),
          ),
        ),
        roleArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
          v.description(
            'The ARN of the role that grants permission to AWS IoT Events to perform its operations.',
          ),
        ),
        evaluationMethod: v.optional(
          v.pipe(
            v.picklist(['BATCH', 'SERIAL']),
            v.description(
              'Information about the order in which events are evaluated and how actions are executed. ',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/detector-models/:detectorModelName',
    sValidator(
      'param',
      v.object({
        detectorModelName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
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
  .get(
    '/detector-models/:detectorModelName/versions',
    sValidator(
      'param',
      v.object({
        detectorModelName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          nextToken: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        }),
      ),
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
