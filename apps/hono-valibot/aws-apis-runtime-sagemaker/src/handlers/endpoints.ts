import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const endpointsHandler = new Hono()
  .post(
    '/endpoints/:EndpointName/invocations',
    sValidator(
      'param',
      v.object({
        EndpointName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/),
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
          'content-type': v.pipe(v.string(), v.regex(/\p{ASCII}*/u), v.maxCodePoints(1024)),
          accept: v.pipe(v.string(), v.regex(/\p{ASCII}*/u), v.maxCodePoints(1024)),
          'x-amzn-sagemaker-custom-attributes': v.pipe(
            v.string(),
            v.regex(/\p{ASCII}*/u),
            v.maxCodePoints(1024),
          ),
          'x-amzn-sagemaker-target-model': v.pipe(
            v.string(),
            v.regex(/\A\S[\p{Print}]*\z/u),
            v.minCodePoints(1),
            v.maxCodePoints(1024),
          ),
          'x-amzn-sagemaker-target-variant': v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/),
            v.maxCodePoints(63),
          ),
          'x-amzn-sagemaker-target-container-hostname': v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/),
            v.maxCodePoints(63),
          ),
          'x-amzn-sagemaker-inference-id': v.pipe(
            v.string(),
            v.regex(/\A\S[\p{Print}]*\z/u),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          'x-amzn-sagemaker-enable-explanations': v.pipe(
            v.string(),
            v.regex(/.*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        Body: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(6291456)),
          v.description(
            '<p>Provides input data, in the format specified in the <code>ContentType</code> request header. Amazon SageMaker passes all of the data in the body to the model. </p> <p>For information about the format of the request body, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/cdf-inference.html">Common Data Formats-Inference</a>.</p>',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/endpoints/:EndpointName/async-invocations#X-Amzn-SageMaker-InputLocation',
    sValidator(
      'param',
      v.object({
        EndpointName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/),
          v.maxCodePoints(63),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amzn-sagemaker-content-type': v.optional(
          v.pipe(v.string(), v.regex(/\p{ASCII}*/u), v.maxCodePoints(1024)),
        ),
        'x-amzn-sagemaker-accept': v.optional(
          v.pipe(v.string(), v.regex(/\p{ASCII}*/u), v.maxCodePoints(1024)),
        ),
        'x-amzn-sagemaker-custom-attributes': v.optional(
          v.pipe(v.string(), v.regex(/\p{ASCII}*/u), v.maxCodePoints(1024)),
        ),
        'x-amzn-sagemaker-inference-id': v.optional(
          v.pipe(
            v.string(),
            v.regex(/\A\S[\p{Print}]*\z/u),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
        ),
        'x-amzn-sagemaker-inputlocation': v.pipe(
          v.string(),
          v.regex(/^(https|s3):\/\/([^\/]+)\/?(.*)$/),
          v.minCodePoints(1),
          v.maxCodePoints(1024),
        ),
        'x-amzn-sagemaker-requestttlseconds': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 60, maximum: 21600 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(60),
            v.maxValue(21600),
          ),
        ),
        'x-amzn-sagemaker-invocationtimeoutseconds': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 3600 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(3600),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
